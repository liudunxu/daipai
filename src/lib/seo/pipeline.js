import { generateSEOArticle, extractMetadata, generateSocialCopy } from './generator'
import { ensureLeadingH1 } from '../articleTitle'
import { pingIndexNow } from '../indexnow'
import { supabase } from '../supabase'
import { redis, isRedisConfigured } from '../redis'

const TABLE_KEYWORDS = 'seo_keywords'
const TABLE_ARTICLES = 'seo_articles'

// 生成短 UUID（时间戳 + 随机）
export function generateShortId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

async function checkImageAccessible(url) {
  // 仅直连 HEAD、短超时；不走慢代理，避免拖垮函数时长
  try {
    const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(3000) })
    return response.ok
  } catch {
    return false
  }
}

function getFallbackImageUrl(keyword, index) {
  const seed = encodeURIComponent(keyword.slice(0, 15) + index)
  return `https://picsum.photos/seed/${seed}/800/400`
}

async function validateAndFixImages(content, keyword) {
  const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g
  const images = []
  let match
  while ((match = imageRegex.exec(content)) !== null) {
    images.push({ fullMatch: match[0], alt: match[1], url: match[2] })
  }
  if (images.length === 0) return content

  // 并行校验，最多取前 6 张，控制总耗时
  const subset = images.slice(0, 6)
  const results = await Promise.all(subset.map(img => checkImageAccessible(img.url)))
  let fixedContent = content
  subset.forEach((img, i) => {
    if (!results[i]) {
      fixedContent = fixedContent.replace(img.fullMatch, `![${img.alt}](${getFallbackImageUrl(keyword, i)})`)
    }
  })
  return fixedContent
}

/**
 * 生成并保存一篇 SEO 文章（generate 路由与每日 Cron 共用）。
 * @returns {{success, keyword, articleId, metadata, contentLength, pagePath}}
 */
export async function generateAndSaveArticle({ keyword, userContent }) {
  let effectiveKeyword = keyword
  if (!effectiveKeyword && userContent) {
    effectiveKeyword = userContent.slice(0, 50).replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, ' ').trim() || '主题文章'
  }
  if (!effectiveKeyword) {
    throw new Error('关键词或内容不能都为空')
  }

  const content = await generateSEOArticle(effectiveKeyword, userContent)
  const fixedContent = await validateAndFixImages(content, effectiveKeyword)
  const metadata = await extractMetadata(fixedContent, effectiveKeyword, userContent)
  // 正文保证有一个规范 H1：模型漏写、或把 H1 写成裸关键词时补/换，页面 H1 与标题保持一致
  const finalContent = ensureLeadingH1(fixedContent, metadata.title, effectiveKeyword)

  const articleId = generateShortId()
  const articlePath = `/article/${articleId}`
  const now = new Date().toISOString()

  // 先落文章、再把关键词标记为完成：文章存失败或函数被强杀时，关键词仍是 pending 明天自动重试，
  // 不会白白吃掉一个关键词。
  const { error: upsertError } = await supabase
    .from(TABLE_ARTICLES)
    .upsert({
      keyword: effectiveKeyword,
      title: metadata.title,
      description: metadata.description,
      content: finalContent,
      page_path: articlePath,
      generated_at: now,
      word_count: finalContent.length,
      article_id: articleId,
    }, { onConflict: 'keyword' })

  if (upsertError) {
    throw new Error(`文章保存失败: ${upsertError.message}`)
  }

  if (keyword) {
    const { error: kwError } = await supabase
      .from(TABLE_KEYWORDS)
      .update({ status: 'done', updated_at: now, generated_at: now, page_path: articlePath, article_id: articleId })
      .eq('keyword', keyword)
    if (kwError) console.error('更新关键词状态失败:', kwError)
  }

  // 社媒文案：文章存好后生成，存 Redis（key=seo:social:<articleId>）。失败不阻塞发布。
  let socialCopy = null
  try {
    const url = `https://www.zkwatcher.top${articlePath}`
    socialCopy = await generateSocialCopy({
      title: metadata.title,
      description: metadata.description,
      keyword: effectiveKeyword,
      url,
    })
    if (isRedisConfigured && socialCopy) {
      await redis.set(`seo:social:${articleId}`, JSON.stringify(socialCopy))
    }
  } catch (e) {
    console.warn('[Pipeline] 社媒文案生成/保存失败(忽略):', e?.message)
  }

  // IndexNow：通知 Bing/Yandex 立即抓取新文章（失败不阻塞）
  await pingIndexNow(`https://www.zkwatcher.top${articlePath}`)

  return {
    success: true,
    keyword: effectiveKeyword,
    articleId,
    metadata,
    contentLength: content.length,
    pagePath: articlePath,
    socialCopy,
  }
}
