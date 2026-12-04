// 热搜话题发现：从公开聚合器 newsnow 抓取多平台热搜/财经快讯，
// 过滤出 AI/科技/财经相关话题，作为「关键词」供文章 pipeline 生成原创科普内容。
// 合法性：仅用热点「话题/标题」作写作灵感，生成原创文章，不复制任何来源正文。
// 参考 ~/Downloads/news_fetcher.py 的数据源清单。

const NEWSNOW = 'https://newsnow.busiyi.world/api/s'

// 科技/热搜源 + 财经源（均为 newsnow 公开聚合接口）
const SOURCES = [
  'ithome', '36kr', 'github-trending-today', 'coolapk',
  'weibo', 'zhihu', 'baidu', 'toutiao', 'douyin', 'bilibili-hot-search',
  'wallstreetcn', 'cls-hot',
]

// AI / 科技 / AI财经 相关词（命中才入库，避免娱乐八卦跑题）
const RELEVANT = /AI|人工智能|大模型|ChatGPT|GPT|Claude|Gemini|DeepSeek|通义|文心|豆包|Kimi|智能体|Agent|机器人|算力|芯片|英伟达|Nvidia|特斯拉|自动驾驶|开源|算法|科技|互联网|华为|苹果|小米|腾讯|阿里|字节|百度|半导体|光通信|存储|数据中心|iPhone|iPad|Mac|处理器|显卡|新能源|电动|智能|数码|手机|电脑|程序|代码|软件|App|美股|港股|A股|科技股|回购|财报|涨停|股价|上市|融资|市值/i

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
 * 抓取并过滤热搜话题（并行抓取，单源失败不影响整体）。
 * @returns {Promise<Array<{title, source, heat}>>}
 */
export async function fetchTrendingTopics({ limit = 25 } = {}) {
  const results = await Promise.allSettled(SOURCES.map(fetchSource))

  const topics = new Map()
  for (const r of results) {
    if (r.status !== 'fulfilled') continue
    for (const item of r.value) {
      const title = item.title
      if (!title || title.length < 4 || title.length > 40) continue
      if (!RELEVANT.test(title)) continue
      if (!topics.has(title)) topics.set(title, item)
    }
  }

  return [...topics.values()].slice(0, limit)
}
