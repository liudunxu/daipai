import { fetchTrendingAiRepos } from '../github.js'

const USER_AGENT = 'AIWatcher/1.0 (+https://www.zkwatcher.top)'

function cleanText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim()
}

function decodeXml(value) {
  return String(value || '')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
}

function xmlTag(entry, tag) {
  return entry.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`))?.[1] || ''
}

export function parseArxivFeed(xml) {
  return String(xml || '').split(/<entry(?:\s[^>]*)?>/).slice(1).map(entry => ({
    title: cleanText(decodeXml(xmlTag(entry, 'title'))),
    source: 'arXiv',
    url: cleanText(xmlTag(entry, 'id')).replace(/^http:/, 'https:'),
    publishedAt: Date.parse(xmlTag(entry, 'published')) || null,
    summary: cleanText(decodeXml(xmlTag(entry, 'summary'))).slice(0, 1600),
    heat: 'arXiv preprint',
    relevant: true,
  })).filter(item => item.title && item.url)
}

export function normalizeHackerNews(data) {
  return (data?.hits || []).map(hit => ({
    title: cleanText(hit.title),
    source: 'Hacker News',
    url: hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
    publishedAt: Date.parse(hit.created_at) || null,
    heat: `${Number(hit.points) || 0} points · ${Number(hit.num_comments) || 0} comments`,
  })).filter(item => item.title)
}

export function parseGdeltDate(value) {
  const match = String(value || '').match(/^(\d{4})(\d{2})(\d{2})T?(\d{2})(\d{2})(\d{2})Z?$/)
  if (match) return Date.UTC(...match.slice(1).map((part, index) => Number(part) - (index === 1 ? 1 : 0)))
  return Date.parse(value) || null
}

export function normalizeGdelt(data) {
  return (data?.articles || []).map(article => ({
    title: cleanText(article.title),
    source: cleanText(article.domain) || 'GDELT',
    // group 用于来源轮转：GDELT 每条来自不同域名，按域名分桶会把它拆成几十个「来源」而挤掉别人
    group: 'GDELT',
    url: String(article.url || ''),
    publishedAt: parseGdeltDate(article.seendate),
    heat: 'via GDELT',
    relevant: true,
  })).filter(item => item.title && item.url)
}

async function fetchHackerNewsTopics() {
  const res = await fetch('https://hn.algolia.com/api/v1/search?tags=front_page', {
    headers: { 'User-Agent': USER_AGENT },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(6000),
  })
  if (!res.ok) return []
  return normalizeHackerNews(await res.json())
}

async function fetchArxivTopics() {
  const params = new URLSearchParams({
    search_query: '(cat:cs.AI OR cat:cs.LG OR cat:cs.CL)',
    sortBy: 'submittedDate', sortOrder: 'descending', start: '0', max_results: '6',
  })
  const res = await fetch(`https://export.arxiv.org/api/query?${params}`, {
    headers: { 'User-Agent': USER_AGENT },
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(12000),
  })
  if (!res.ok) return []
  return parseArxivFeed(await res.text())
}

async function fetchGdeltTopics() {
  const params = new URLSearchParams({
    query: '("artificial intelligence" OR OpenAI OR Anthropic) sourcelang:english',
    mode: 'artlist', format: 'json', maxrecords: '15', timespan: '24h', sort: 'datedesc',
  })
  const res = await fetch(`https://api.gdeltproject.org/api/v2/doc/doc?${params}`, {
    headers: { 'User-Agent': USER_AGENT },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) return []
  return normalizeGdelt(await res.json())
}

async function fetchGithubTopics() {
  const repos = await fetchTrendingAiRepos({ limit: 8 })
  return repos.map(repo => ({
    title: `${repo.fullName}: ${repo.description || 'open-source AI project'}`.slice(0, 160),
    source: 'GitHub',
    url: repo.url,
    publishedAt: Date.parse(repo.createdAt) || null,
    summary: repo.description,
    heat: `${repo.stars.toLocaleString('en-US')} stars`,
    relevant: true,
  }))
}

// Google News RSS：按 AI 实体查英文新闻，反映「英文世界正在聊什么」，比中文热榜更贴近本站受众。
// 公开 RSS、无需 Key；查询词必须按实体写——实测泛词（artificial intelligence）返回的多是同行评审、高校、网络安全类泛科普。
const GOOGLE_NEWS_QUERIES = [
  'ChatGPT OR OpenAI when:2d',
  'Anthropic OR Claude when:2d',
  'Gemini OR "Google AI" when:2d',
  '"AI agent" OR "AI coding" when:2d',
]

export function parseGoogleNewsFeed(xml) {
  return String(xml || '').split(/<item(?:\s[^>]*)?>/).slice(1).map(item => {
    const rawTitle = cleanText(decodeXml(xmlTag(item, 'title')))
    const publisher = cleanText(decodeXml(xmlTag(item, 'source')))
    // Google News 标题固定以「 - 媒体名」结尾，去掉后才是干净标题
    const title = publisher && rawTitle.endsWith(' - ' + publisher)
      ? rawTitle.slice(0, -(publisher.length + 3)).trim()
      : rawTitle
    return {
      title,
      source: publisher || 'Google News',
      // 同一来源的几十条来自不同媒体，分组名固定，轮转时才算一个来源
      group: 'Google News',
      url: cleanText(decodeXml(xmlTag(item, 'link'))),
      publishedAt: Date.parse(xmlTag(item, 'pubDate')) || null,
      heat: 'via Google News',
    }
  }).filter(item => item.title && item.url)
}

async function fetchGoogleNewsTopics() {
  const feeds = await Promise.allSettled(GOOGLE_NEWS_QUERIES.map(async query => {
    const params = new URLSearchParams({ q: query, hl: 'en-US', gl: 'US', ceid: 'US:en' })
    const res = await fetch('https://news.google.com/rss/search?' + params, {
      headers: { 'User-Agent': USER_AGENT },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return []
    return parseGoogleNewsFeed(await res.text())
  }))
  return feeds.flatMap(feed => (feed.status === 'fulfilled' ? feed.value : []))
}

export const EXTERNAL_SOURCES = [fetchHackerNewsTopics, fetchArxivTopics, fetchGdeltTopics, fetchGithubTopics, fetchGoogleNewsTopics]
