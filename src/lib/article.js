import { supabase } from './supabase'
import { resolveArticleTitle } from './articleTitle'
import { marked } from 'marked'

marked.setOptions({ gfm: true, breaks: true })

/** 按 article_id 读取文章（服务端直连 Supabase，避免回环 fetch 多一次函数调用） */
export async function getArticleById(articleId) {
  if (!articleId) return null
  const { data, error } = await supabase
    .from('seo_articles')
    .select('*')
    .eq('article_id', articleId)
    .single()
  if (error && error.code !== 'PGRST116') {
    console.error('读取文章失败:', error.message)
  }
  if (!data) return null
  // 存量文章 title 可能是裸关键词（模型漏写 H1 时的退化值）：统一解析后再交给页面
  return { ...data, title: resolveArticleTitle(data) }
}

/**
 * 最新文章列表（首页「Latest guides」区块用）。
 * 文章此前只出现在 sitemap/RSS 里，公开页面没有任何内链；这里给首页提供数据。
 * 失败返回空数组，不阻塞页面。
 */
export async function getLatestArticles(limit = 6) {
  try {
    const { data, error } = await supabase
      .from('seo_articles')
      .select('article_id, keyword, title, description, generated_at, page_path, content')
      .order('generated_at', { ascending: false })
      .limit(limit)
    if (error) {
      console.error('读取最新文章失败:', error.message)
      return []
    }
    return (data || [])
      .filter((a) => a.page_path || a.article_id)
      // 标题同样走解析（要读正文里的 H1）；content 只用于解析，不往下传
      .map(({ content, ...rest }) => ({ ...rest, title: resolveArticleTitle({ ...rest, content }) }))
  } catch (e) {
    console.error('读取最新文章异常:', e?.message)
    return []
  }
}

/**
 * 基础 XSS 清理：内容为 LLM/管理端生成，仍剥离脚本/iframe/事件属性/javascript: 协议。
 * 注：这是保守过滤，非完备 sanitizer；若未来开放用户投稿，应换 DOMPurify。
 */
function sanitize(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*\/?>/gi, '')
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
    .replace(/<iframe\b[^>]*\/?>/gi, '')
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
    .replace(/(href|src)\s*=\s*(['"])\s*javascript:[^'"]*\2/gi, '$1=$2#$2')
}

/**
 * 自有 Storage 里的生成配图：包成 figure + 「AI 生成插画」说明，
 * 首张（hero）eager + 高优先级，其余 lazy；外链兜底图（picsum）保持原样。
 */
function decorateGeneratedImages(html) {
  const marker = `/storage/v1/object/public/${process.env.ARTICLE_IMAGE_BUCKET || 'article-images'}/`
  let first = true
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (!tag.includes(marker)) return tag
    const src = /src="([^"]*)"/i.exec(tag)?.[1] || ''
    const alt = /alt="([^"]*)"/i.exec(tag)?.[1] || ''
    const loading = first ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'
    first = false
    return `<figure class="gen-figure"><img class="gen-image" src="${src}" alt="${alt}" ${loading} decoding="async"><figcaption>AI-generated illustration</figcaption></figure>`
  })
}

/** Markdown -> 带样式的 HTML（与服务端渲染共用） */
export function renderArticleHtml(md) {
  if (!md) return ''
  let html = marked.parse(md)
  html = html.replace(/<img([^>]*)>/gi, (match, attrs) => {
    if (attrs.includes('class=')) return match
    return `<img class="rounded-xl w-full max-w-2xl mx-auto my-8 shadow-lg" loading="lazy"${attrs}>`
  })
  html = html.replace(/<p>\s*<\/p>/gi, '')
  return sanitize(decorateGeneratedImages(html))
}

/** 从 HTML 中提取第一张图，用作 og:image */
export function firstImage(html) {
  const m = html ? html.match(/<img[^>]+src=["']([^"']+)["']/i) : null
  return m ? m[1] : ''
}
