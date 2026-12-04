import { generateSEOArticle, extractMetadata } from './generator'
import { supabase } from '../supabase'
import { proxyFetch } from './proxy'

const TABLE_KEYWORDS = 'seo_keywords'
const TABLE_ARTICLES = 'seo_articles'

// 生成短 UUID（时间戳 + 随机）
export function generateShortId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

async function checkImageAccessible(url) {
  try {
    const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) })
    if (response.ok) return true
  } catch {
    // 直接访问失败，尝试代理
  }
  try {
    const proxyResponse = await proxyFetch(url, { method: 'HEAD', signal: AbortSignal.timeout(8000) })
    return proxyResponse.ok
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

  let fixedContent = content
  for (let i = 0; i < images.length; i++) {
    const img = images[i]
    const ok = await checkImageAccessible(img.url)
    if (!ok) {
      fixedContent = fixedContent.replace(img.fullMatch, `![${img.alt}](${getFallbackImageUrl(keyword, i)})`)
    }
  }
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

  const articleId = generateShortId()
  const articlePath = `/article/${articleId}`
  const now = new Date().toISOString()

  if (keyword) {
    const { error: kwError } = await supabase
      .from(TABLE_KEYWORDS)
      .update({ status: 'done', updated_at: now, generated_at: now, page_path: articlePath, article_id: articleId })
      .eq('keyword', keyword)
    if (kwError) console.error('更新关键词状态失败:', kwError)
  }

  const { error: upsertError } = await supabase
    .from(TABLE_ARTICLES)
    .upsert({
      keyword: effectiveKeyword,
      title: metadata.title,
      description: metadata.description,
      content: fixedContent,
      page_path: articlePath,
      generated_at: now,
      word_count: fixedContent.length,
      article_id: articleId,
    }, { onConflict: 'keyword' })

  if (upsertError) {
    throw new Error(`文章保存失败: ${upsertError.message}`)
  }

  return {
    success: true,
    keyword: effectiveKeyword,
    articleId,
    metadata,
    contentLength: content.length,
    pagePath: articlePath,
  }
}
