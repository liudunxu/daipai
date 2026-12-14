// 文章标题的纯函数：生成链路（generator/pipeline）与渲染链路（文章页/首页/元数据）共用。
// 不依赖 supabase / marked，方便单测，也避免两边各写一套判断导致不一致。

// 关键词兜底标题的定语：保证任何情况下页面都不会出现「裸关键词」当标题。
const KEYWORD_TITLE_SUFFIX = ' — A Plain-English Guide'

/** 清理标题：去 HTML 标签、markdown 强调符号、首尾引号、尾部标点、多余空白 */
export function cleanTitle(raw) {
  if (!raw) return ''
  let t = String(raw)
    .replace(/<[^>]+>/g, '')
    .replace(/[*_`#]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  t = t.replace(/^["'“”‘’]+/, '').replace(/["'“”‘’]+$/, '').trim()
  return t.replace(/[.:;,\-–—]+$/, '').trim()
}

/** 从正文（markdown 或 HTML）取第一个 H1 的文本；没有则返回空串 */
export function firstH1(content) {
  if (!content) return ''
  const text = String(content)
  const md = text.match(/^[ \t]*#\s+(.+)$/m)
  if (md) return cleanTitle(md[1])
  const html = text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  if (html) return cleanTitle(html[1])
  return ''
}

/** 标题是否只是裸关键词（模型没写标题时 extractMetadata 的退化结果） */
export function isBareKeyword(text, keyword) {
  const a = cleanTitle(text).toLowerCase()
  const b = String(keyword || '').trim().toLowerCase()
  return !!b && a === b
}

/** 关键词兜底标题：首字母大写 + 站内定语，避免裸关键词直接当标题 */
export function keywordTitle(keyword) {
  const kw = String(keyword || '').trim()
  if (!kw) return ''
  return kw.charAt(0).toUpperCase() + kw.slice(1) + KEYWORD_TITLE_SUFFIX
}

/**
 * 文章展示标题：DB title → 正文 H1 → 关键词兜底。
 * title 为空、或只是裸关键词时视为「缺失」，继续往正文 H1 找；都没有再用关键词兜底。
 * @param {{title?: string, keyword?: string, content?: string}} article
 */
export function resolveArticleTitle({ title, keyword, content } = {}) {
  const t = cleanTitle(title)
  if (t && !isBareKeyword(t, keyword)) return t
  const h1 = firstH1(content)
  if (h1 && !isBareKeyword(h1, keyword)) return h1
  return keywordTitle(keyword) || t || 'AI Guide'
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * 保证正文有一个规范 H1（页面 H1 与标题一致）：
 * - 没有 H1：在最前面补一个
 * - H1 退化成裸关键词：换成规范标题
 * - 已有规范 H1：原样返回
 */
export function ensureLeadingH1(content, title, keyword) {
  const text = String(content || '')
  const t = cleanTitle(title)
  if (!t) return text

  const mdMatch = text.match(/^[ \t]*#\s+(.+)$/m)
  if (mdMatch) {
    const current = cleanTitle(mdMatch[1])
    if (current && !isBareKeyword(current, keyword)) return text
    return text.replace(mdMatch[0], () => `# ${t}`)
  }

  const htmlMatch = text.match(/<h1[^>]*>[\s\S]*?<\/h1>/i)
  if (htmlMatch) {
    const current = cleanTitle(htmlMatch[0])
    if (current && !isBareKeyword(current, keyword)) return text
    return text.replace(htmlMatch[0], () => `<h1>${escapeHtml(t)}</h1>`)
  }

  return `# ${t}\n\n${text}`
}
