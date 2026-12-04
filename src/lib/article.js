import { supabase } from './supabase'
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
  return data || null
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

/** Markdown -> 带样式的 HTML（与服务端渲染共用） */
export function renderArticleHtml(md) {
  if (!md) return ''
  let html = marked.parse(md)
  html = html.replace(/<img([^>]*)>/gi, (match, attrs) => {
    if (attrs.includes('class=')) return match
    return `<img class="rounded-xl w-full max-w-2xl mx-auto my-8 shadow-lg" loading="lazy"${attrs}>`
  })
  html = html.replace(/<p>\s*<\/p>/gi, '')
  return sanitize(html)
}

/** 从 HTML 中提取第一张图，用作 og:image */
export function firstImage(html) {
  const m = html ? html.match(/<img[^>]+src=["']([^"']+)["']/i) : null
  return m ? m[1] : ''
}
