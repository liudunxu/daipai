/**
 * SEO 引擎自检：node scripts/seo-selfcheck.js
 * 不联网、不碰 DB：验证时间预算 / 标题兜底 / 模型质量 / 多 Key / API 持久化 / 免费 API 解析 / 实时检索 / 搜索型选题 / 每日配比 / 返佣守卫 / 文章配图 / 决策评审 / 每日决策题。
 */
import assert from 'node:assert'

// 即使终端已导出云服务变量，自检也不能访问真实存储。
const storageEnvNames = [
  'NEXT_PUBLIC_SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY',
  'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN',
]
const originalStorageEnv = Object.fromEntries(storageEnvNames.map(name => [name, process.env[name]]))
for (const name of storageEnvNames) delete process.env[name]

// 1) 时间预算：估算取平均但有下限；已用+估算+收尾余量 不超上限才开新篇
const { estimateArticleMs, canStartAnother, MIN_ESTIMATE_MS, DEFAULT_ESTIMATE_MS } =
  await import('../src/lib/seo/budget.js')
assert.equal(estimateArticleMs([]), DEFAULT_ESTIMATE_MS)
assert.equal(estimateArticleMs(null), DEFAULT_ESTIMATE_MS)
assert.equal(estimateArticleMs([10_000, 20_000]), MIN_ESTIMATE_MS) // 平均低于下限 → 取下限
assert.equal(estimateArticleMs([120_000, 180_000]), 150_000)
assert.ok(canStartAnother({ elapsedMs: 0, durations: [], maxDurationMs: 300_000 }))
assert.ok(!canStartAnother({ elapsedMs: 200_000, durations: [120_000], maxDurationMs: 300_000 }))
// 边界：恰好压线允许，超 1ms 拒绝
assert.ok(canStartAnother({ elapsedMs: 180_000, durations: [90_000], maxDurationMs: 300_000 }))
assert.ok(!canStartAnother({ elapsedMs: 180_001, durations: [90_000], maxDurationMs: 300_000 }))

// 2) 标题兜底链：DB title → 正文 H1 → 关键词兜底，任何情况不出裸关键词
const { cleanTitle, firstH1, resolveArticleTitle, ensureLeadingH1, keywordTitle } =
  await import('../src/lib/articleTitle.js')
assert.equal(cleanTitle('  <b>"Hello World."</b>  '), 'Hello World')
assert.equal(firstH1('# Real Title\n\nbody'), 'Real Title')
assert.equal(firstH1('<h1 class="x">Html Title</h1>'), 'Html Title')
assert.equal(firstH1('no heading'), '')
const kw = 'best free ai tools'
assert.equal(resolveArticleTitle({ title: 'DB Title', keyword: kw, content: '# H1 Title' }), 'DB Title')
assert.equal(resolveArticleTitle({ title: kw, keyword: kw, content: '# H1 Title' }), 'H1 Title')
assert.equal(resolveArticleTitle({ keyword: kw }), keywordTitle(kw))
assert.ok(resolveArticleTitle({ keyword: kw }).endsWith('— A Plain-English Guide'))
assert.equal(resolveArticleTitle({}), 'AI Guide')
// ensureLeadingH1：缺 H1 补 / 裸关键词 H1 换 / 规范 H1 保留 / HTML 转义
assert.equal(ensureLeadingH1('body only', 'T', kw), '# T\n\nbody only')
assert.equal(ensureLeadingH1(`# ${kw}\n\nbody`, 'Real T', kw), '# Real T\n\nbody')
assert.equal(ensureLeadingH1('# Good\n\nbody', 'Other', kw), '# Good\n\nbody')
assert.equal(ensureLeadingH1(`<h1>${kw}</h1>x`, 'A & B', kw), '<h1>A &amp; B</h1>x')

// 3) 模型与账号：质量/实测表现排序；Key 去重；仅账号限制触发换 Key
const { orderModels, scoreArticleQuality, getOpenRouterApiKeys, shouldSwitchAccount, generateSEOArticle, getAccountRunStats, buildMetaDescription } =
  await import('../src/lib/seo/generator.js')
const available = ['plain/model', 'qwen/qwen-72b']
const empty = { ok: {}, fail: {}, short: {} }
assert.deepEqual(orderModels(available, empty), ['qwen/qwen-72b', 'plain/model'])
assert.equal(orderModels(available, { ok: { 'plain/model': 1 }, fail: {}, short: {} })[0], 'plain/model')
assert.deepEqual(orderModels(available, { ok: {}, fail: { 'qwen/qwen-72b': 1 }, short: {} }), ['plain/model', 'qwen/qwen-72b'])
const qualityStats = {
  ok: { 'plain/model': 1, 'qwen/qwen-72b': 1 }, fail: {}, short: {},
  quality: { 'plain/model': 4, 'qwen/qwen-72b': 1 },
}
assert.equal(orderModels(available, qualityStats)[0], 'plain/model')
const qualityArticle = `# Good Title\n\n## One\n${Array(600).fill('word').join(' ')}\n\n## Two\n\n## Three`
assert.equal(scoreArticleQuality(qualityArticle), 4)
assert.equal(scoreArticleQuality('short'), 0)
// meta description：不在半个词/半个句子上硬切；首段缺失用英文兜底
assert.equal(buildMetaDescription('Short intro that fits.', 'kw'), 'Short intro that fits.')
assert.equal(buildMetaDescription('', 'best free ai tools'), 'best free ai tools — a plain-English guide')
const longIntro = 'Learning how to use Claude AI takes minutes, but mastering its nuances unlocks a powerful thinking partner for work and creativity. The second sentence keeps going well past the limit so it has to be cut somewhere sensible.'
const sentenceCut = buildMetaDescription(longIntro, 'kw')
assert.ok(sentenceCut.length <= 156)
assert.ok(sentenceCut.endsWith('.')) // 在句末收尾
assert.ok(!sentenceCut.includes('second sentence'))
const wordCut = buildMetaDescription('word '.repeat(60).trim(), 'kw')
assert.ok(wordCut.length <= 156)
assert.ok(wordCut.endsWith('…')) // 没有句末可收时退到词边界
assert.ok(!wordCut.includes('word word word word word word word word word word word word word word word word word word word word word word word word word word word word word word word word'))
assert.deepEqual(getOpenRouterApiKeys({
  OPENROUTER_API_KEY: ' primary ',
  OPENROUTER_API_KEYS: 'second,primary\nthird',
}), ['primary', 'second', 'third'])
assert.equal(shouldSwitchAccount({ status: 401 }), true)
assert.equal(shouldSwitchAccount({ status: 402 }), true)
assert.equal(shouldSwitchAccount({ status: 403, error: { metadata: { limit_source: 'openrouter_key_limit' } } }), true)
assert.equal(shouldSwitchAccount({ status: 403 }), false)
assert.equal(shouldSwitchAccount({ status: 429, headers: new Headers({ 'X-RateLimit-Limit': '50' }) }), true)
assert.equal(shouldSwitchAccount({ status: 429 }), false)
assert.equal(shouldSwitchAccount({ status: 500 }), false)
process.env.OPENROUTER_MODEL = 'plain/model'
assert.equal(orderModels(available, empty)[0], 'plain/model')
delete process.env.OPENROUTER_MODEL

// 4) API 持久化：历史评分聚合、脱敏日志、Redis 缓存、账号 TTL 冷却与故障降级
const {
  getAccountCooldownSeconds, getAccountCooldowns, loadModelStats, recordApiCall,
  sanitizeApiError, setAccountCooldown,
} = await import('../src/lib/seo/telemetry.js')
const redisData = new Map()
const fakeRedis = {
  async get(key) { return redisData.get(key) ?? null },
  async set(key, value, options) { redisData.set(key, { value, options }) },
}
// 模拟 Upstash 自动反序列化字符串；保留冷却时间的原始字符串。
const redisClient = {
  async get(key) {
    const item = await fakeRedis.get(key)
    if (!item) return null
    return key.startsWith('seo:model:stats') ? JSON.parse(item.value) : item.value
  },
  async set(key, value, options) { await fakeRedis.set(key, value, options) },
}
const historyRows = [
  { model: 'plain/model', outcome: 'success', quality_score: 4 },
  { model: 'plain/model', outcome: 'short', quality_score: 0 },
  { model: 'qwen/qwen-72b', outcome: 'error', quality_score: 0 },
]
const insertedLogs = []
const fakeAdmin = {
  from(table) {
    assert.equal(table, 'api_call_logs')
    return {
      select() { return this },
      eq(field, value) { assert.equal(field, 'provider'); assert.equal(value, 'openrouter'); return this },
      gte(field, value) { assert.equal(field, 'created_at'); assert.ok(!Number.isNaN(Date.parse(value))); return this },
      order() { return this },
      async limit(count) { return { data: historyRows.slice(0, count), error: null } },
      async insert(row) { insertedLogs.push(row); return { error: null } },
    }
  },
}
const now = new Date('2026-12-16T08:00:00.000Z')
const historicalStats = await loadModelStats({ redisClient, adminClient: fakeAdmin, now })
assert.equal(historicalStats.ok['plain/model'], 1)
assert.equal(historicalStats.quality['plain/model'], 4)
assert.equal(historicalStats.short['plain/model'], 1)
assert.equal(historicalStats.fail['qwen/qwen-72b'], 1)
assert.equal(orderModels(available, historicalStats)[0], 'plain/model')
assert.equal(redisData.get('seo:model:stats').options.ex, 7 * 86400)
await recordApiCall({
  accountSlot: 'account-1', model: 'plain/model', outcome: 'error', httpStatus: 402,
  error: 'Bearer sk-or-v1-testsecretvalue', latencyMs: 1234,
}, { redisClient, adminClient: fakeAdmin })
assert.equal(insertedLogs.length, 1)
assert.equal(insertedLogs[0].http_status, 402)
assert.equal(insertedLogs[0].latency_ms, 1234)
assert.ok(!insertedLogs[0].error.includes('testsecretvalue'))
assert.ok(!sanitizeApiError('sk-or-v1-testsecretvalue').includes('testsecretvalue'))
assert.equal((await loadModelStats({ redisClient, adminClient: fakeAdmin, now })).fail['plain/model'], 1)
assert.equal(getAccountCooldownSeconds({ status: 402 }), 86400)
assert.equal(getAccountCooldownSeconds({ status: 429, headers: new Headers({ 'Retry-After': '120' }) }), 120)
assert.equal(getAccountCooldownSeconds({ status: 500 }), 0)
await setAccountCooldown('account-1', { status: 402 }, { redisClient, now: now.getTime() })
const cooledDown = await getAccountCooldowns(['account-1', 'account-2'], { redisClient, now: now.getTime() })
assert.ok(cooledDown.has('account-1'))
assert.ok(!cooledDown.has('account-2'))
assert.equal((await getAccountCooldowns(['account-1'], {
  redisClient, now: now.getTime() + 86401_000,
})).size, 0)
const originalWarn = console.warn
console.warn = () => {}
try {
  const degraded = await loadModelStats({
    redisClient: { async get() { throw new Error('Redis unavailable') } }, adminClient: null,
  })
  assert.deepEqual(degraded, { ok: {}, fail: {}, short: {}, quality: {} })
  await recordApiCall({ model: 'plain/model', outcome: 'success' }, {
    redisClient: null,
    adminClient: { from() { return { async insert() { return { error: new Error('Supabase unavailable') } } } } },
  })
} finally {
  console.warn = originalWarn
}

// 5) AI 新闻筛选：中文产品发布不能漏掉，普通公司/财经新闻不能混入
const { isRelevantTopic } = await import('../src/lib/seo/trends.js')
assert.equal(isRelevantTopic('阿里发布世界模型HappyOyster1.5'), true)
assert.equal(isRelevantTopic('字节Seed3D 3.0上线：AI 3D生成再提速'), true)
assert.equal(isRelevantTopic('Alibaba unveils a new world model'), true)
assert.equal(isRelevantTopic('斥资6亿元 阿里在杭州拿下5幅地'), false)
assert.equal(isRelevantTopic('Global stock markets close higher'), false)

// 6) 免费内容 API：解析 HN / arXiv / GDELT / GitHub，过滤非法研究链接
const { parseArxivFeed, normalizeHackerNews, normalizeGdelt, parseGdeltDate } =
  await import('../src/lib/seo/sources.js')
const papers = parseArxivFeed(`<feed><entry><title>A &amp; B</title><id>http://arxiv.org/abs/1234.5678</id><published>2026-12-15T00:00:00Z</published><summary>A &lt; B &amp; C</summary></entry></feed>`)
assert.equal(papers.length, 1)
assert.equal(papers[0].title, 'A & B')
assert.equal(papers[0].url, 'https://arxiv.org/abs/1234.5678')
assert.equal(papers[0].summary, 'A < B & C')
assert.equal(papers[0].relevant, true)
const hn = normalizeHackerNews({ hits: [{ title: 'OpenAI releases a model', objectID: '42', points: 100, num_comments: 20, created_at: '2026-12-16T00:00:00.000Z' }] })
assert.equal(hn[0].url, 'https://news.ycombinator.com/item?id=42')
assert.equal(hn[0].heat, '100 points · 20 comments')
const gdelt = normalizeGdelt({ articles: [{ title: 'AI news', domain: 'example.com', url: 'https://example.com/news', seendate: '20261216T071500Z' }] })
assert.equal(gdelt[0].publishedAt, Date.UTC(2026, 11, 16, 7, 15, 0))
assert.equal(parseGdeltDate('invalid'), null)
const { formatResearchResults } = await import('../src/lib/seo/research.js')
const research = formatResearchResults([
  { title: 'Report', url: 'https://example.com/report', content: 'Useful snippet' },
  { title: 'Unsafe', url: 'javascript:alert(1)', content: 'discard' },
])
assert.ok(research.includes('https://example.com/report'))
assert.ok(research.includes('Useful snippet'))
assert.ok(!research.includes('javascript:'))
const { mapGithubRepository, buildGithubRanking } = await import('../src/lib/github.js')
const repos = [mapGithubRepository({
  full_name: 'acme/agent', html_url: 'https://github.com/acme/agent', description: 'AI agent',
  stargazers_count: 12345, language: 'TypeScript', created_at: '2026-12-01T00:00:00Z',
})]
const ranking = buildGithubRanking(repos, new Date('2026-12-16T00:00:00Z'))
assert.equal(repos[0].owner, 'acme')
assert.equal(ranking.top3[0].repo, 'agent')
assert.equal(ranking.top3[0].stars, '12.3K')
assert.equal(ranking.top3[0].weeklyGrowth, null)
assert.ok(ranking.period.includes('Nov 16, 2026'))

// 7) 返佣守卫：未启用/空链接/不存在 → null（不渲染空按钮）；工具覆盖表换链
const { OFFERS, getOffer, toolUrl, TOOL_AFFILIATE } = await import('../src/lib/offers.js')
assert.equal(getOffer('cloud-gpu'), null)
assert.equal(getOffer('no-such-id'), null)
assert.ok(getOffer('ai-book').url.includes('amazon.com/s'))
OFFERS['cloud-gpu'].enabled = true // enabled 但 url 仍为空 → 依然不渲染
try { assert.equal(getOffer('cloud-gpu'), null) } finally { OFFERS['cloud-gpu'].enabled = false }
assert.equal(toolUrl('Runway', 'https://runwayml.com'), 'https://runwayml.com')
TOOL_AFFILIATE['Runway'] = 'https://runwayml.com/?via=test'
try { assert.equal(toolUrl('Runway', 'https://runwayml.com'), 'https://runwayml.com/?via=test') }
finally { delete TOOL_AFFILIATE['Runway'] }

// 8) 检索 + 多 Key 端到端（mock fetch）：Tavily 资料进入提示词，主 Key 402 后换 Key 成功
const originalFetch = globalThis.fetch
const originalPrimaryKey = process.env.OPENROUTER_API_KEY
const originalExtraKeys = process.env.OPENROUTER_API_KEYS
const originalTavilyKey = process.env.TAVILY_API_KEY
const completionKeys = []
const tavilyQueries = []
let completionPrompt = ''
process.env.OPENROUTER_API_KEY = 'test-primary'
process.env.OPENROUTER_API_KEYS = 'test-secondary'
process.env.TAVILY_API_KEY = 'test-tavily'
globalThis.fetch = async (input, init) => {
  const url = input instanceof Request ? input.url : String(input)
  if (url === 'https://api.tavily.com/search') {
    assert.equal(new Headers(init?.headers).get('authorization'), 'Bearer test-tavily')
    const body = JSON.parse(init.body)
    assert.equal(body.search_depth, 'basic')
    assert.equal(body.auto_parameters, false)
    tavilyQueries.push(body.query)
    return Response.json({ results: [{ title: 'Live research', url: 'https://example.com/report', content: 'Tavily research snippet' }] })
  }
  if (url === 'https://openrouter.ai/api/v1/models') {
    return Response.json({ data: [{ id: 'qwen/qwen-72b', pricing: { prompt: '0', completion: '0' } }] })
  }
  if (url === 'https://openrouter.ai/api/v1/chat/completions') {
    const key = new Headers(init?.headers).get('authorization')?.replace('Bearer ', '')
    completionKeys.push(key)
    completionPrompt = JSON.parse(init.body).messages[0].content
    if (key === 'test-primary') {
      return Response.json({ error: { code: 402, message: 'Insufficient credits' } }, { status: 402 })
    }
    return Response.json({
      id: 'chatcmpl-test', object: 'chat.completion', created: 0, model: 'qwen/qwen-72b',
      choices: [{ index: 0, message: { role: 'assistant', content: qualityArticle }, finish_reason: 'stop' }],
    })
  }
  throw new Error(`unexpected fetch: ${url}`)
}
try {
  assert.equal(await generateSEOArticle('quality test'), qualityArticle)
  assert.deepEqual(completionKeys, ['test-primary', 'test-secondary'])
  assert.ok(completionPrompt.includes('Current web research'))
  assert.ok(completionPrompt.includes('Tavily research snippet'))
  const accounts = getAccountRunStats()
  assert.equal(accounts.limited['account-1'], 402)
  assert.equal(accounts.ok['account-2'], 1)

  // 搜索型选题：意图检索走 targetQuery，提示词点明「读者搜的是什么」
  assert.deepEqual(tavilyQueries, ['quality test'])
  assert.equal(await generateSEOArticle('OpenAI launches GPT-5.2 with a new reasoning mode', '', { targetQuery: 'GPT-5.2' }), qualityArticle)
  assert.deepEqual(tavilyQueries, ['quality test', 'OpenAI launches GPT-5.2 with a new reasoning mode', 'GPT-5.2'])
  assert.ok(completionPrompt.includes('Target search query'))
  assert.ok(completionPrompt.includes('GPT-5.2'))
  // 没有搜索型短语、关键词又是整句英文标题：只当话题，不要求整句重复 5-8 次
  assert.equal(await generateSEOArticle('Google launches a brand new AI model that writes code better than humans'), qualityArticle)
  assert.ok(completionPrompt.includes('never a phrase to repeat verbatim'))
  assert.ok(!completionPrompt.includes('naturally 5-8 times'))
  // 配图：提示词只教占位符，不再让模型编造真实图片 URL
  assert.ok(completionPrompt.includes('(gen:1)'))
  assert.ok(completionPrompt.includes('<!-- titles: First | Second | Third -->'))
  assert.ok(!completionPrompt.includes('Unsplash'))
} finally {
  globalThis.fetch = originalFetch
  if (originalPrimaryKey === undefined) delete process.env.OPENROUTER_API_KEY
  else process.env.OPENROUTER_API_KEY = originalPrimaryKey
  if (originalExtraKeys === undefined) delete process.env.OPENROUTER_API_KEYS
  else process.env.OPENROUTER_API_KEYS = originalExtraKeys
  if (originalTavilyKey === undefined) delete process.env.TAVILY_API_KEY
  else process.env.TAVILY_API_KEY = originalTavilyKey
}

// 9) 英文搜索侧选题：Google News RSS 解析、搜索型短语、来源轮转、每日配比
const { parseGoogleNewsFeed } = await import('../src/lib/seo/sources.js')
const gn = parseGoogleNewsFeed(`<rss><channel><title>Google News</title><item><title>OpenAI ships GPT-5.2 &amp; a new agent - The Verge</title><link>https://news.google.com/rss/articles/ABC</link><pubDate>Tue, 16 Dec 2026 08:00:00 GMT</pubDate><source url="https://theverge.com">The Verge</source></item></rss>`)
assert.equal(gn.length, 1)
assert.equal(gn[0].title, 'OpenAI ships GPT-5.2 & a new agent') // 去掉「 - 媒体名」后缀并解实体
assert.equal(gn[0].source, 'The Verge')
assert.equal(gn[0].group, 'Google News')
assert.equal(gn[0].url, 'https://news.google.com/rss/articles/ABC')
assert.equal(gn[0].publishedAt, Date.parse('Tue, 16 Dec 2026 08:00:00 GMT'))
assert.equal(parseGoogleNewsFeed('').length, 0)
assert.equal(parseGoogleNewsFeed('<item><title>Bare headline</title><link>https://x.test/a</link></item>')[0].title, 'Bare headline')

const { toSearchPhrase } = await import('../src/lib/seo/intent.js')
assert.equal(toSearchPhrase('OpenAI launches GPT-5.2 with a new reasoning mode'), 'GPT-5.2')
assert.equal(toSearchPhrase("Anthropic's Claude 4.5 Sonnet beats GPT-5 on coding"), 'Claude 4.5 Sonnet')
assert.equal(toSearchPhrase('Google unveils Gemini 3 for developers'), 'Gemini 3')
assert.equal(toSearchPhrase('OpenAI hires a new CFO'), 'OpenAI')
assert.equal(toSearchPhrase('阿里发布世界模型HappyOyster1.5'), 'HappyOyster1.5')
assert.equal(toSearchPhrase('Why AI agents are overhyped'), '') // 抽不出实体就别硬凑
assert.equal(toSearchPhrase(''), '')

const { interleaveBySource, parseNewsnowTime } = await import('../src/lib/seo/trends.js')
assert.equal(parseNewsnowTime({ pubDate: 1797417785000 }), 1797417785000) // 毫秒数字（财联社）
assert.equal(parseNewsnowTime({ pubDate: '2026-12-16 18:35:19' }), Date.parse('2026-12-16 18:35:19')) // 字符串（IT之家）
assert.equal(parseNewsnowTime({ extra: { date: 1797417785000 } }), 1797417785000)
assert.equal(parseNewsnowTime({}), null) // GitHub 榜单本身没有日期
const mixed = interleaveBySource([
  { title: 'a1', source: 'A', publishedAt: 5 },
  { title: 'a2', source: 'A', publishedAt: 4 },
  { title: 'a3', source: 'A', publishedAt: 2 },
  { title: 'b1', source: 'The Verge', group: 'Google News', publishedAt: 3 },
], 3)
assert.deepEqual(mixed.map(item => item.title), ['a1', 'b1', 'a2']) // 量大的一方不能把别人挤掉
assert.deepEqual(interleaveBySource([{ title: 'x', source: 'A' }], 5).map(item => item.title), ['x'])

const { dailyNewsQuota, buildDailyQueue } = await import('../src/lib/seo/mix.js')
assert.equal(dailyNewsQuota({ perDay: 1, doneToday: 0, remaining: 3 }), 1)
assert.equal(dailyNewsQuota({ perDay: 1, doneToday: 1, remaining: 2 }), 0)
assert.equal(dailyNewsQuota({ perDay: 2, doneToday: 1, remaining: 1 }), 1)
assert.equal(dailyNewsQuota({ perDay: 1, doneToday: 0, remaining: 0 }), 0)
const queue = buildDailyQueue({
  newsCandidates: [{ keyword: 'news1' }, { keyword: 'news2' }],
  pending: [{ keyword: 'kw1' }, { keyword: 'news1' }, { keyword: 'kw2' }],
  newsQuota: 1, remaining: 3, spare: 1,
})
assert.deepEqual(queue.map(row => row.keyword), ['news1', 'kw1', 'kw2']) // 配额外的热点不进队，重复的只进一次

// 11) 文章配图：占位符/外链解析、提示词、生成请求、失败回落 picsum、绝不残留外链或 gen: 标记
const {
  applyArticleImages, buildImagePath, buildImagePrompt, generateImage, getFallbackImageUrl,
  isImageGenerationEnabled, isUsableAlt, parseArticleImages,
} = await import('../src/lib/seo/images.js')
const imgEnv = {
  CF_ACCOUNT_ID: 'acct-test', CF_API_TOKEN: 'cf-token-test',
  NEXT_PUBLIC_SUPABASE_URL: 'https://test.supabase.co', SUPABASE_SERVICE_ROLE_KEY: 'service-role-test',
}
assert.equal(isImageGenerationEnabled({}), false)
assert.equal(isImageGenerationEnabled({ CF_ACCOUNT_ID: 'a', CF_API_TOKEN: 't' }), false) // 缺 Storage 凭证同样不发请求
assert.equal(isImageGenerationEnabled(imgEnv), true)
const parsed = parseArticleImages('# T\n\n![A robot sorting a messy inbox into neat folders](gen:1)\n\n![cover](https://images.unsplash.com/photo-1?w=800 "Source: Unsplash")\n')
assert.equal(parsed.length, 2)
assert.equal(parsed[0].isPlaceholder, true)
assert.equal(parsed[1].isPlaceholder, false)
assert.equal(parsed[1].url, 'https://images.unsplash.com/photo-1?w=800')
assert.equal(isUsableAlt('A robot sorting a messy inbox into neat folders'), true)
assert.equal(isUsableAlt('cover'), false)
const imagePrompt = buildImagePrompt('A robot sorting a messy inbox into neat folders')
assert.ok(imagePrompt.startsWith('A robot sorting a messy inbox into neat folders, '))
assert.ok(imagePrompt.includes('no text'))
assert.equal(buildImagePath('mxr97syg491w', 2), 'mxr97syg491w-2.jpg')
assert.equal(buildImagePath('../etc/passwd', 1), 'etcpasswd-1.jpg')
let cfCall = null
const fakeBytes = Buffer.from('fake-jpeg-bytes')
const cfBytes = await generateImage('a cat', {
  env: { ...imgEnv, CF_IMAGE_STEPS: '6', CF_IMAGE_WIDTH: '1280', CF_IMAGE_HEIGHT: '720' },
  fetchImpl: async (url, init) => {
    cfCall = { url, init, body: JSON.parse(init.body) }
    return Response.json({ success: true, result: { image: fakeBytes.toString('base64') } })
  },
})
assert.ok(cfCall.url.startsWith('https://api.cloudflare.com/client/v4/accounts/acct-test/ai/run/@cf/black-forest-labs/flux-1-schnell'))
assert.equal(new Headers(cfCall.init.headers).get('authorization'), 'Bearer cf-token-test')
assert.deepEqual(cfCall.body, { prompt: 'a cat', steps: 6, width: 1280, height: 720 })
assert.ok(cfBytes.equals(fakeBytes))
await assert.rejects(() => generateImage('a cat', {
  env: imgEnv,
  fetchImpl: async () => Response.json({ success: false, errors: [{ message: 'daily neurons exceeded' }] }, { status: 429 }),
}), /429/)

// 回填：占位符与外链都换成自有 Storage 链接；生成失败的那张回落 picsum
const uploaded = []
const fakeUpload = async (buffer, path) => {
  uploaded.push(path)
  return `https://test.supabase.co/storage/v1/object/public/article-images/${path}`
}
const articleWithImages = [
  '# How To Use ChatGPT',
  '',
  'Intro paragraph that stays.',
  '',
  '![A robot sorting a messy inbox into neat folders](gen:1)',
  '',
  '## 1. One',
  '',
  'Body.',
  '',
  '![A person comparing two laptop screens side by side](gen:2)',
  '',
  '![cover](https://images.unsplash.com/photo-1?w=800)',
  '',
].join('\n')
const originalWarn2 = console.warn
console.warn = () => {}
let illustrated
try {
  illustrated = await applyArticleImages(articleWithImages, {
    keyword: 'how to use ChatGPT',
    title: 'How To Use ChatGPT',
    articleId: 'abc123',
    env: imgEnv,
    generate: async (p) => {
      if (p.includes('laptop')) throw new Error('neurons exhausted')
      return fakeBytes
    },
    upload: fakeUpload,
  })
} finally {
  console.warn = originalWarn2
}
assert.deepEqual([...uploaded].sort(), ['abc123-1.jpg', 'abc123-3.jpg'])
assert.ok(illustrated.includes('![A robot sorting a messy inbox into neat folders](https://test.supabase.co/storage/v1/object/public/article-images/abc123-1.jpg)'))
assert.ok(illustrated.includes(`![A person comparing two laptop screens side by side](${getFallbackImageUrl('how to use ChatGPT', 2)})`))
assert.ok(!illustrated.includes('unsplash'))
assert.ok(!illustrated.includes('gen:'))
assert.ok(illustrated.includes('Intro paragraph that stays.'))

// 未配置凭证：不发任何请求，图位全部回落 picsum
let generateCalled = false
const disabled = await applyArticleImages(articleWithImages, {
  keyword: 'kw', title: 'T', articleId: 'abc', env: {},
  generate: async () => { generateCalled = true; return fakeBytes },
  upload: fakeUpload,
})
assert.equal(generateCalled, false)
assert.ok(!disabled.includes('unsplash') && !disabled.includes('gen:'))
assert.equal((disabled.match(/picsum\.photos/g) || []).length, 3)
// 一个图位都没有：按标题补一张 hero，插在 H1 之后
const hero = await applyArticleImages('# Title Here\n\nIntro paragraph.', {
  keyword: 'kw', title: 'Title Here', articleId: 'abc', env: imgEnv,
  generate: async () => fakeBytes, upload: fakeUpload,
})
assert.equal(hero, '# Title Here\n\n![Illustration for Title Here](https://test.supabase.co/storage/v1/object/public/article-images/abc-1.jpg)\n\nIntro paragraph.')
// 超过上限的图位直接删掉；写坏的 gen: 标记也不会残留
const many = Array.from({ length: 8 }, (_, i) => `![Illustration number ${i} of a robot at work](gen:${i + 1})`).join('\n\n')
const capped = await applyArticleImages(many + '\n\n![broken marker](gen: 1)', {
  keyword: 'kw', title: 'T', articleId: 'abc', env: {}, generate: async () => fakeBytes, upload: fakeUpload, maxImages: 6,
})
assert.equal((capped.match(/picsum\.photos/g) || []).length, 6)
assert.ok(!capped.includes('gen:'))

// 12) 决策模型：请求格式、额度预留、候选标题清理、一次多问评审与失败降级
const { askDecisions, canSpendFreeQuota, getDecisionKey, getFreeQuota } = await import('../src/lib/decision.js')
const {
  applyReview, buildReviewQuestions, parseReviewAnswers, parseTitleCandidates, reviewArticle,
} = await import('../src/lib/seo/review.js')
assert.equal(getDecisionKey({ OPENROUTER_API_KEY: ' primary ', OPENROUTER_API_KEYS: 'secondary' }), 'primary')
assert.equal(getDecisionKey({ OPENROUTER_API_KEYS: 'secondary, third' }), 'secondary')
assert.equal(getDecisionKey({}), '')
assert.equal(canSpendFreeQuota(null, 20), true) // 额度接口不可用时放行，由调用方处理真实 API 错误
assert.equal(canSpendFreeQuota({ remaining: 20 }, 20), false)
assert.equal(canSpendFreeQuota({ remaining: 21 }, 20), true)
assert.deepEqual(await getFreeQuota({
  env: { OPENROUTER_API_KEY: 'test-key' },
  fetchImpl: async () => Response.json({ data: { free_model_daily_requests: { used: 30, limit: 50 } } }),
}), { used: 30, limit: 50, remaining: 20 })
let decisionBody = null
const decisionResult = await askDecisions({
  model: 'test/decider', state: 'state', questions: { ok: { type: 'noul' } },
  env: { OPENROUTER_API_KEY: 'test-key' },
  fetchImpl: async (url, init) => {
    assert.equal(url, 'https://openrouter.ai/api/v1/decisions')
    assert.equal(new Headers(init.headers).get('authorization'), 'Bearer test-key')
    decisionBody = JSON.parse(init.body)
    return Response.json({ model: 'test/decider', answers: { ok: { type: 'noul', noul: 0.9 } } })
  },
})
assert.deepEqual(decisionBody, { model: 'test/decider', state: 'state', questions: { ok: { type: 'noul' } } })
assert.equal(decisionResult.answers.ok.noul, 0.9)
await assert.rejects(() => askDecisions({ model: 'm', state: 's', questions: {}, env: {} }), /not configured/)

const reviewSource = '# Original Title\n\nArticle body.\n\n<!-- titles: Original Title | Better Title | Third Title -->'
const parsedTitles = parseTitleCandidates(reviewSource)
assert.deepEqual(parsedTitles.titles, ['Original Title', 'Better Title', 'Third Title'])
assert.ok(!parsedTitles.content.includes('<!--'))
const reviewQuestions = buildReviewQuestions({ titles: parsedTitles.titles, keyword: 'AI tools' })
assert.equal(reviewQuestions.title_pick.type, 'choice')
assert.ok(Array.isArray(reviewQuestions.commercial_intent.criteria))
const parsedReview = parseReviewAnswers({
  title_pick: { type: 'choice', choice: 't2' },
  invented_claims: { type: 'noul', noul: 0.12345 },
  offer_fit: { type: 'choice', choice: 'ai-book' },
  commercial_intent: { type: 'score', score: 1.234 },
}, { titles: parsedTitles.titles })
assert.deepEqual(parsedReview, { title: 'Better Title', inventedRisk: 0.123, offer: 'ai-book', commercialIntent: 1.23 })
const reviewedContent = applyReview('# Original Title\n\nBody.\n<!-- offer: prompt-book -->', parsedReview)
assert.ok(reviewedContent.startsWith('# Better Title'))
assert.ok(reviewedContent.includes('<!-- offer: ai-book -->'))
assert.ok(!reviewedContent.includes('prompt-book'))
assert.ok(!applyReview('# Title\n\nBody', { offer: 'none' }).includes('offer:'))

let reviewCalls = 0
const reviewed = await reviewArticle({
  keyword: 'AI tools', content: parsedTitles.content, titles: parsedTitles.titles, userContent: 'Source facts',
}, {
  env: { OPENROUTER_API_KEY: 'test-key' },
  fetchImpl: async (url, init) => {
    if (url.endsWith('/key')) return Response.json({ data: { free_model_daily_requests: { remaining: 40, limit: 50 } } })
    assert.equal(url, 'https://openrouter.ai/api/v1/decisions')
    reviewCalls++
    assert.equal(JSON.parse(init.body).questions.title_pick.type, 'choice')
    return Response.json({ answers: {
      title_pick: { type: 'choice', choice: 't2' },
      invented_claims: { type: 'noul', noul: 0.1 },
      offer_fit: { type: 'choice', choice: 'none' },
      commercial_intent: { type: 'score', score: 1 },
    } })
  },
})
assert.equal(reviewCalls, 1)
assert.equal(reviewed.title, 'Better Title')
assert.equal(reviewed.offer, 'none')
const quotaSkipped = await reviewArticle({ keyword: 'AI tools', content: '# Title\n\nBody' }, {
  env: { OPENROUTER_API_KEY: 'test-key' },
  fetchImpl: async () => Response.json({ data: { free_model_daily_requests: { remaining: 15, limit: 50 } } }),
})
assert.equal(quotaSkipped.skipped, 'quota-reserve')
const originalWarn3 = console.warn
console.warn = () => {}
try {
  const failedReview = await reviewArticle({ keyword: 'AI tools', content: '# Title\n\nBody' }, {
    env: { OPENROUTER_API_KEY: 'test-key' },
    fetchImpl: async url => url.endsWith('/key')
      ? Response.json({ data: { free_model_daily_requests: { remaining: 40, limit: 50 } } })
      : Response.json({}, { status: 500 }),
  })
  assert.equal(failedReview.skipped, 'error')
} finally {
  console.warn = originalWarn3
}

// 13) 每日决策题：确定性、唯一最优解、答案归一化、每日两模型与 Redis 历史
const {
  SQUARE_NAMES, generatePuzzle, loadPuzzle, loadRecentPuzzles, normalizeModelAnswer,
  rankMoves, runDailyPuzzle, savePuzzle, todayUtc, winner,
} = await import('../src/lib/decisionPuzzle.js')
assert.equal(todayUtc(new Date('2026-12-18T15:00:00.000Z')), '2026-12-18')
assert.equal(winner(['X', 'X', 'X', null, 'O', 'O', null, null, null]), 'X')
assert.equal(winner(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']), 'draw')
for (const date of ['2026-12-18', '2026-12-19', '2026-12-20']) {
  const puzzle = generatePuzzle(date)
  assert.deepEqual(generatePuzzle(date), puzzle)
  const ranked = rankMoves(puzzle.board)
  assert.equal(ranked[0].index, puzzle.best)
  assert.ok(ranked[0].score > ranked[1].score)
  assert.deepEqual(puzzle.options, puzzle.options.slice().sort((a, b) => a - b)) // 不按答案质量排序，避免向模型泄题
  assert.equal(puzzle.board.filter(cell => !cell).length, puzzle.options.length)
  const normalized = normalizeModelAnswer({
    type: 'choice', choice: SQUARE_NAMES[puzzle.best], confidence: 0.98765,
    probabilities: { [SQUARE_NAMES[puzzle.best]]: 0.98765 },
  }, puzzle)
  assert.equal(normalized.correct, true)
  assert.equal(normalized.confidence, 0.9877)
  const occupied = puzzle.board.findIndex(Boolean)
  assert.equal(normalizeModelAnswer({ type: 'choice', choice: SQUARE_NAMES[occupied] }, puzzle), null)
}
const puzzle = generatePuzzle('2026-12-18')
let puzzleDecisionCalls = 0
const daily = await runDailyPuzzle('2026-12-18', {
  env: { OPENROUTER_API_KEY: 'test-key' }, models: ['test/model-a', 'test/model-b'], reserve: 20,
  fetchImpl: async (url, init) => {
    if (url.endsWith('/key')) return Response.json({ data: { free_model_daily_requests: { remaining: 40, limit: 50 } } })
    puzzleDecisionCalls++
    const body = JSON.parse(init.body)
    const choice = body.model === 'test/model-a' ? puzzle.best : puzzle.options.find(index => index !== puzzle.best)
    return Response.json({ answers: { best_move: {
      type: 'choice', choice: SQUARE_NAMES[choice], confidence: 0.9,
      probabilities: { [SQUARE_NAMES[choice]]: 0.9 },
    } } })
  },
})
assert.equal(puzzleDecisionCalls, 2)
assert.deepEqual(daily.models.map(model => model.correct), [true, false])
const puzzleQuotaSkipped = await runDailyPuzzle('2026-12-18', {
  env: { OPENROUTER_API_KEY: 'test-key' },
  fetchImpl: async () => Response.json({ data: { free_model_daily_requests: { remaining: 20, limit: 50 } } }),
})
assert.equal(puzzleQuotaSkipped.skipped, 'quota-reserve')
assert.equal(puzzleQuotaSkipped.models.length, 0)
const puzzleValues = new Map()
const puzzleRedis = {
  async set(key, value, options) { puzzleValues.set(key, { value, options }) },
  async get(key) { return puzzleValues.get(key)?.value ?? null },
  async mget(...keys) { return keys.map(key => puzzleValues.get(key)?.value ?? null) },
}
await savePuzzle(puzzleRedis, daily)
await savePuzzle(puzzleRedis, { ...daily, date: '2026-12-17' })
assert.equal(puzzleValues.get('decision:daily:2026-12-18').options.ex, 90 * 86400)
assert.equal((await loadPuzzle(puzzleRedis, '2026-12-18')).best, puzzle.best)
assert.deepEqual((await loadRecentPuzzles(puzzleRedis, '2026-12-18')).map(record => record.date), ['2026-12-18', '2026-12-17'])

for (const name of storageEnvNames) {
  if (originalStorageEnv[name] === undefined) delete process.env[name]
  else process.env[name] = originalStorageEnv[name]
}

console.log('✅ seo self-check passed (budget / title / model quality / account failover / API persistence / free APIs / research / search intent / mix / offers / article images / decisions)')
