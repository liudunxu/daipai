import { generateSEOArticle, extractMetadata } from './generator'
import { applyArticleImages } from './images'
import { applyReview, parseTitleCandidates, reviewArticle } from './review'
import { ensureLeadingH1, resolveArticleTitle } from '../articleTitle'
import { pingIndexNow } from '../indexnow'
import { supabase } from '../supabase'

const TABLE_KEYWORDS = 'seo_keywords'
const TABLE_ARTICLES = 'seo_articles'

// 生成短 UUID（时间戳 + 随机）
export function generateShortId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

// 配图逻辑见 ./images.js：按占位符生成插画并托管到自有 Storage，失败回落 picsum。

/**
 * 生成并保存一篇 SEO 文章（generate 路由与每日 Cron 共用）。
 * @returns {{success, keyword, articleId, metadata, review, contentLength, pagePath}}
 */
export async function generateAndSaveArticle({ keyword, userContent, targetQuery }) {
  let effectiveKeyword = keyword
  if (!effectiveKeyword && userContent) {
    effectiveKeyword = userContent.slice(0, 50).replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, ' ').trim() || '主题文章'
  }
  if (!effectiveKeyword) {
    throw new Error('关键词或内容不能都为空')
  }

  const content = await generateSEOArticle(effectiveKeyword, userContent, { targetQuery })
  // 配图：按正文里的 gen:N 占位符生成插画并托管到自有 Storage；失败回落 picsum，不阻塞发布
  const articleId = generateShortId()
  const illustrated = await applyArticleImages(content, {
    keyword: effectiveKeyword,
    title: resolveArticleTitle({ keyword: effectiveKeyword, content }),
    articleId,
  })
  const { titles, content: withoutTitles } = parseTitleCandidates(illustrated)
  const review = await reviewArticle({ keyword: effectiveKeyword, content: withoutTitles, titles, userContent })
  const fixedContent = applyReview(withoutTitles, review)
  const metadata = await extractMetadata(fixedContent, effectiveKeyword, userContent)
  // 正文保证有一个规范 H1：模型漏写、或把 H1 写成裸关键词时补/换，页面 H1 与标题保持一致
  const finalContent = ensureLeadingH1(fixedContent, metadata.title, effectiveKeyword)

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

  // 社媒文案改为按需生成（/seo 后台「社媒文案」按钮 → /api/seo/social POST），
  // 不再占用 cron 时间预算——免费模型上社媒调用失败率高，白烧重试时间。

  // IndexNow：通知 Bing/Yandex 立即抓取新文章（失败不阻塞）
  await pingIndexNow(`https://www.zkwatcher.top${articlePath}`)

  return {
    success: true,
    keyword: effectiveKeyword,
    articleId,
    metadata,
    review,
    contentLength: content.length,
    pagePath: articlePath,
  }
}
