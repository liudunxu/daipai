import { EXTERNAL_SOURCES } from './sources.js'

// Trending-topic discovery for the ENGLISH AI site.
// Aggregator feeds + Hacker News + arXiv + GDELT + GitHub; headlines inspire ORIGINAL analysis.

const NEWSNOW = 'https://newsnow.busiyi.world/api/s'
const SOURCES = ['github-trending-today', 'ithome', '36kr', 'coolapk', 'wallstreetcn', 'cls-hot', 'cls-telegraph']
const SOURCE_NAMES = {
  wallstreetcn: '华尔街见闻',
  'cls-hot': '财联社',
  'cls-telegraph': '财联社',
}

// Title-level AI relevance: cheap, deterministic, and works for Chinese product announcements too.
const AI_RELEVANT = /\bAI\b|artificial intelligence|\bLLM\b|GPT|ChatGPT|Claude|Gemini|DeepSeek|Llama|Copilot|agent|chatbot|machine learning|neural|world model|GPU|Nvidia|OpenAI|Anthropic|robot|autonomous|self-driving|人工智能|大模型|世界模型|智能体|聊天机器人|机器学习|神经|机器人|自动驾驶|算力|英伟达|混元|通义|千问|文心|豆包|3D生成/i

export function isRelevantTopic(title) {
  return AI_RELEVANT.test(String(title || ''))
}

async function fetchSource(id) {
  const res = await fetch(`${NEWSNOW}?id=${id}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AIWatcher/1.0)' },
    signal: AbortSignal.timeout(6000),
  })
  if (!res.ok) return []
  const data = await res.json()
  return (data.items || []).map(item => ({
    title: (item.title || '').trim(),
    source: SOURCE_NAMES[id] || id,
    url: item.url || item.mobileUrl || '',
    publishedAt: Number(item.extra?.date || item.pubDate) || null,
    heat: item.extra?.info || '',
  }))
}

/**
 * Fetch and filter AI topics. Parallel; a failing source is skipped.
 */
export async function fetchTrendingTopics({ limit = 25 } = {}) {
  const results = await Promise.allSettled([
    ...SOURCES.map(fetchSource),
    ...EXTERNAL_SOURCES.map(fetchTopics => fetchTopics()),
  ])
  const topics = new Map()
  for (const r of results) {
    if (r.status !== 'fulfilled') continue
    for (const item of r.value) {
      const title = item.title
      if (!title || title.length < 6 || title.length > 160) continue
      if (!item.relevant && !isRelevantTopic(title)) continue
      if (!topics.has(title)) topics.set(title, item)
    }
  }
  return [...topics.values()]
    .sort((a, b) => (b.publishedAt || 0) - (a.publishedAt || 0))
    .slice(0, limit)
}
