// Trending-topic discovery for the ENGLISH AI site.
// Pulls public aggregator feeds, keeps only English AI/tech/finance topics,
// and uses them as keyword inspiration for ORIGINAL articles (never copies source text).
// Chinese hot-search topics are filtered out (site targets English/Google traffic).

const NEWSNOW = 'https://newsnow.busiyi.world/api/s'
const SOURCES = ['github-trending-today', 'ithome', '36kr', 'coolapk', 'wallstreetcn']

// English AI / tech / finance relevance
const RELEVANT = /\bAI\b|artificial intelligence|LLM|GPT|ChatGPT|Claude|Gemini|DeepSeek|Llama|Copilot|agent|chatbot|machine learning|neural|GPU|Nvidia|chip|semiconductor|robot|autonomous|self-driving|open[- ]source|startup| funding|IPO|stock|earnings|Nvidia|Tesla|Apple|Google|Microsoft|Amazon|Meta|OpenAI|Anthropic|coding|developer|programming|Python|model/i
const HAS_CJK = /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/

async function fetchSource(id) {
  const res = await fetch(`${NEWSNOW}?id=${id}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AIWatcher/1.0)' },
    signal: AbortSignal.timeout(6000),
  })
  if (!res.ok) return []
  const data = await res.json()
  return (data.items || []).map(item => ({
    title: (item.title || '').trim(),
    source: id,
    heat: item.extra?.info || '',
  }))
}

/**
 * Fetch and filter trending topics (English only). Parallel; a failing source is skipped.
 */
export async function fetchTrendingTopics({ limit = 25 } = {}) {
  const results = await Promise.allSettled(SOURCES.map(fetchSource))
  const topics = new Map()
  for (const r of results) {
    if (r.status !== 'fulfilled') continue
    for (const item of r.value) {
      const title = item.title
      if (!title || title.length < 6 || title.length > 80) continue
      if (HAS_CJK.test(title)) continue        // English site: skip Chinese topics
      if (!RELEVANT.test(title)) continue
      if (!topics.has(title)) topics.set(title, item)
    }
  }
  return [...topics.values()].slice(0, limit)
}
