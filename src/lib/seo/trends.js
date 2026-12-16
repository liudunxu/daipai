import { EXTERNAL_SOURCES } from './sources.js'

// Trending-topic discovery for the ENGLISH AI site.
// Google News (English search-side signal) + Chinese AI media + Hacker News + arXiv + GDELT + GitHub;
// headlines inspire ORIGINAL analysis.

const NEWSNOW = 'https://newsnow.busiyi.world/api/s'
// 中文源只留 AI 产品/技术密度高的几个；酷安（数码社区）、华尔街见闻与财联社热门（财经）已移除：
// 与英文搜索需求关系最远、噪音高，留着只会挤掉更对口的选题。
const SOURCES = ['github-trending-today', 'ithome', '36kr', 'cls-telegraph']
const SOURCE_NAMES = {
  'cls-telegraph': '财联社',
}

// Title-level AI relevance: cheap, deterministic, and works for Chinese product announcements too.
const AI_RELEVANT = /\bAI\b|artificial intelligence|\bLLM\b|GPT|ChatGPT|Claude|Gemini|DeepSeek|Llama|Copilot|agent|chatbot|machine learning|neural|world model|GPU|Nvidia|OpenAI|Anthropic|robot|autonomous|self-driving|人工智能|大模型|世界模型|智能体|聊天机器人|机器学习|神经|机器人|自动驾驶|算力|英伟达|混元|通义|千问|文心|豆包|3D生成/i

export function isRelevantTopic(title) {
  return AI_RELEVANT.test(String(title || ''))
}

/**
 * newsnow 的时间字段有两种形态：毫秒数字（财联社）与 "2026-12-16 18:35:19" 字符串（IT之家）。
 * 只用 Number() 会把字符串判成 NaN、只用 Date.parse() 会把数字判成 NaN，两种都得兼容；
 * 都没有（如 GitHub 榜单）返回 null。
 */
export function parseNewsnowTime(item) {
  return Number(item?.extra?.date ?? item?.pubDate) || Date.parse(item?.pubDate) || null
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
    publishedAt: parseNewsnowTime(item),
    heat: item.extra?.info || '',
  }))
}

const normalizeTitle = title => String(title || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

/**
 * 按来源轮转取题：先各取自己最新的一条，再取第二条……避免量大的一方（Google News / GDELT）
 * 靠时间戳把其他来源整体挤掉。来源之间按「各自最新一条的时间」排序，越新越靠前。
 */
export function interleaveBySource(items, limit = items.length) {
  const groups = new Map()
  for (const item of items) {
    const key = item.group || item.source || 'unknown'
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(item)
  }
  for (const list of groups.values()) list.sort((a, b) => (b.publishedAt || 0) - (a.publishedAt || 0))
  const ordered = [...groups.values()].sort((a, b) => (b[0].publishedAt || 0) - (a[0].publishedAt || 0))
  const out = []
  for (let round = 0; out.length < limit; round++) {
    let added = false
    for (const list of ordered) {
      if (round >= list.length) continue
      out.push(list[round])
      added = true
      if (out.length >= limit) break
    }
    if (!added) break
  }
  return out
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
      // 同一条新闻常被多家媒体转发：按归一化标题去重，保留先到的一条
      const key = normalizeTitle(title)
      if (!key || topics.has(key)) continue
      topics.set(key, item)
    }
  }
  return interleaveBySource([...topics.values()], limit)
}
