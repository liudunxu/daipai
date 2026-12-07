// 资讯API - 获取经济、科技/AI资讯
import { NextResponse } from 'next/server'
import { redis } from '../../../lib/redis'

// RSS转JSON的服务
const RSS2JSON_API = 'https://api.rss2json.com/v1/api.json'

// Redis缓存键名
const CACHE_KEY = 'geekwatch:news'

// English AI / tech news sources (native English, no translation needed)
const NEWS_SOURCES = [
  { name: 'TechCrunch AI', tag: 'AI', color: 'green', feedUrl: 'https://techcrunch.com/category/artificial-intelligence/feed/' },
  { name: 'The Verge AI', tag: 'AI', color: 'purple', feedUrl: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml' },
  { name: 'VentureBeat AI', tag: 'AI', color: 'orange', feedUrl: 'https://venturebeat.com/category/ai/feed/' },
  { name: 'MIT Tech Review', tag: 'AI', color: 'red', feedUrl: 'https://www.technologyreview.com/feed/' },
  { name: 'Wired AI', tag: 'AI', color: 'cyan', feedUrl: 'https://www.wired.com/feed/tag/ai/latest/rss' },
  { name: 'The Guardian AI', tag: 'AI', color: 'blue', feedUrl: 'https://www.theguardian.com/technology/artificialintelligenceai/rss' },
  { name: 'Ars Technica', tag: 'Tech', color: 'indigo', feedUrl: 'https://feeds.arstechnica.com/arstechnica/technology-lab' },
  { name: 'BBC Tech', tag: 'Tech', color: 'pink', feedUrl: 'https://feeds.bbci.co.uk/news/technology/rss.xml' },
]

// 缓存时间（秒）- 10分钟
const CACHE_TTL = 900

// 解析日期
function parseDate(dateStr) {
  if (!dateStr) return new Date(0)
  try {
    const date = new Date(dateStr)
    return isNaN(date.getTime()) ? new Date(0) : date
  } catch {
    return new Date(0)
  }
}

// 获取RSS数据
async function fetchRSSNews(source) {
  try {
    const res = await fetch(`${RSS2JSON_API}?rss_url=${encodeURIComponent(source.feedUrl)}`, {
      next: { revalidate: CACHE_TTL }
    })
    if (!res.ok) return []
    const data = await res.json()
    if (data.status === 'ok' && data.items) {
      return data.items.slice(0, 10).map((item, idx) => ({
        id: item.guid || item.link || `${source.name}-${idx}`,
        title: item.title,
        desc: item.description ? item.description.replace(/<[^>]*>/g, '').slice(0, 100) : item.title,
        url: item.link,
        date: item.pubDate,
        source: source.name,
        tag: source.tag,
        color: source.color
      }))
    }
    return []
  } catch (error) {
    console.error(`Error fetching ${source.name}:`, error)
    return []
  }
}

// 获取财联社API数据
async function fetchCLSNews(source) {
  try {
    const res = await fetch(source.feedUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      next: { revalidate: CACHE_TTL }
    })
    if (!res.ok) return []
    const data = await res.json()
    if (data.items && Array.isArray(data.items)) {
      return data.items.slice(0, 15).map((item) => ({
        id: item.id || item.url,
        title: item.title,
        desc: item.title,
        url: item.url,
        date: new Date(item.pubDate).toISOString(),
        source: source.name,
        tag: source.tag,
        color: source.color
      }))
    }
    return []
  } catch (error) {
    console.error(`Error fetching ${source.name}:`, error)
    return []
  }
}

// 交错排列资讯，确保经济科技交叉展示
function interleaveNews(news) {
  if (news.length <= 2) return news

  // 按日期排序
  news.sort((a, b) => parseDate(b.date) - parseDate(a.date))

  // Group by tag (English sources: Tech / AI)
  const economy = news.filter(n => n.tag === 'Tech')
  const tech = news.filter(n => n.tag === 'AI')

  // 按来源再细分，每个来源取最新的一条轮询
  const econBySource = {}
  economy.forEach(item => {
    if (!econBySource[item.source]) econBySource[item.source] = []
    econBySource[item.source].push(item)
  })

  const techBySource = {}
  tech.forEach(item => {
    if (!techBySource[item.source]) techBySource[item.source] = []
    techBySource[item.source].push(item)
  })

  const econSources = Object.keys(econBySource)
  const techSources = Object.keys(techBySource)

  const result = []
  let eIdx = Array(econSources.length).fill(0)
  let tIdx = Array(techSources.length).fill(0)

  let eTotal = economy.length
  let tTotal = tech.length

  // 经济:科技 = 1:3 交替
  while (eTotal > 0 || tTotal > 0) {
    // 取1条经济
    for (let i = 0; i < 1 && eTotal > 0; i++) {
      for (let j = 0; j < econSources.length && eTotal > 0; j++) {
        if (eIdx[j] < econBySource[econSources[j]].length) {
          result.push(econBySource[econSources[j]][eIdx[j]++])
          eTotal--
        }
      }
    }
    // 取3条科技
    for (let i = 0; i < 3 && tTotal > 0; i++) {
      for (let j = 0; j < techSources.length && tTotal > 0; j++) {
        if (tIdx[j] < techBySource[techSources[j]].length) {
          result.push(techBySource[techSources[j]][tIdx[j]++])
          tTotal--
        }
      }
    }
  }

  return result
}

// 获取所有资讯 - 使用受控并发避免限流
async function fetchAllNews() {
  const CONCURRENCY_LIMIT = 3  // 最多同时请求3个源
  const results = []

  // 分批处理，每批最多 CONCURRENCY_LIMIT 个并行
  for (let i = 0; i < NEWS_SOURCES.length; i += CONCURRENCY_LIMIT) {
    const batch = NEWS_SOURCES.slice(i, i + CONCURRENCY_LIMIT)
    const batchResults = await Promise.all(
      batch.map(async (source) => {
        try {
          if (source.type === 'api') {
            return await fetchCLSNews(source)
          } else {
            return await fetchRSSNews(source)
          }
        } catch (error) {
          console.error(`Error fetching ${source.name}:`, error)
          return []
        }
      })
    )
    results.push(...batchResults)

    // 批次之间增加延迟，避免触发限流
    if (i + CONCURRENCY_LIMIT < NEWS_SOURCES.length) {
      await new Promise(resolve => setTimeout(resolve, 200))
    }
  }

  // 合并所有资讯
  const allNews = results.flat()

  // 交错排列
  return interleaveNews(allNews)
}

export async function POST(request) {
  // 刷新缓存会触发 9 次外部抓取，需鉴权防止被匿名刷（复用 CRON_SECRET）
  const secret = process.env.CRON_SECRET
  const auth = request.headers.get('authorization')
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ success: false, error: 'unauthorized' }, { status: 401 })
  }

  try {
    // 强制刷新缓存：先删除缓存，再重新获取
    await redis.del(CACHE_KEY)

    // 获取最新资讯
    const news = await fetchAllNews()

    // 存入Redis缓存
    if (news.length > 0) {
      await redis.set(CACHE_KEY, news, { ex: CACHE_TTL })
    }

    return NextResponse.json({
      success: true,
      message: '缓存已刷新',
      data: news,
      count: news.length
    })
  } catch (error) {
    console.error('Error refreshing news cache:', error)
    return NextResponse.json({
      success: false,
      error: '刷新缓存失败'
    }, { status: 500 })
  }
}

export async function GET() {
  try {
    // 尝试从Redis获取缓存
    const cached = await redis.get(CACHE_KEY)
    if (cached) {
      let data = cached
      // 如果是字符串，尝试解析
      if (typeof cached === 'string') {
        try {
          data = JSON.parse(cached)
        } catch {
          // 解析失败，忽略缓存
          data = null
        }
      }
      if (data && Array.isArray(data)) {
        return NextResponse.json({
          success: true,
          data: data,
          count: data.length,
          cached: true
        }, {
          headers: {
            'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=300'
          }
        })
      }
    }

    // 获取最新资讯
    const news = await fetchAllNews()

    // 存入Redis缓存（不转JSON，Upstash会自动处理）
    if (news.length > 0) {
      await redis.set(CACHE_KEY, news, { ex: CACHE_TTL })
    }

    return NextResponse.json({
      success: true,
      data: news,
      count: news.length,
      cached: false
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=300'
      }
    })
  } catch (error) {
    console.error('Error fetching news:', error)
    return NextResponse.json({
      success: false,
      error: '获取资讯失败',
      data: []
    }, { status: 500 })
  }
}
