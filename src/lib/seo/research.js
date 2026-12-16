function safeUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : ''
  } catch {
    return ''
  }
}

export function formatResearchResults(results, { limit = 5, snippetChars = 700 } = {}) {
  return (results || []).slice(0, limit).map(result => {
    const url = safeUrl(result?.url)
    const title = String(result?.title || '').replace(/\s+/g, ' ').trim().slice(0, 200)
    const snippet = String(result?.content || '').replace(/\s+/g, ' ').trim().slice(0, snippetChars)
    if (!url || !title) return ''
    return `${title}\nURL: ${url}\nSnippet: ${snippet}`
  }).filter(Boolean).join('\n\n')
}

export async function searchTavily(query, { maxResults = 5, snippetChars = 700 } = {}) {
  const apiKey = process.env.TAVILY_API_KEY
  if (!apiKey || !String(query || '').trim()) return ''
  try {
    const res = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: String(query).slice(0, 400),
        search_depth: 'basic',
        auto_parameters: false,
        max_results: maxResults,
        include_answer: false,
        include_raw_content: false,
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) {
      console.warn('[Research] Tavily 搜索失败:', res.status)
      return ''
    }
    const data = await res.json()
    return formatResearchResults(data.results, { limit: maxResults, snippetChars })
  } catch (error) {
    console.warn('[Research] Tavily 搜索失败(忽略):', error?.message)
    return ''
  }
}
