/**
 * SEO 引擎自检：node scripts/seo-selfcheck.js
 * 不联网、不碰 DB：验证时间预算 / 标题兜底链 / 模型质量排序 / 多 Key 切换 / AI 新闻筛选 / 返佣配置守卫。
 */
import assert from 'node:assert'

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
const { orderModels, scoreArticleQuality, getOpenRouterApiKeys, shouldSwitchAccount, generateSEOArticle, getAccountRunStats } =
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

// 4) AI 新闻筛选：中文产品发布不能漏掉，普通公司/财经新闻不能混入
const { isRelevantTopic } = await import('../src/lib/seo/trends.js')
assert.equal(isRelevantTopic('阿里发布世界模型HappyOyster1.5'), true)
assert.equal(isRelevantTopic('字节Seed3D 3.0上线：AI 3D生成再提速'), true)
assert.equal(isRelevantTopic('Alibaba unveils a new world model'), true)
assert.equal(isRelevantTopic('斥资6亿元 阿里在杭州拿下5幅地'), false)
assert.equal(isRelevantTopic('Global stock markets close higher'), false)

// 5) 返佣守卫：未启用/空链接/不存在 → null（不渲染空按钮）；工具覆盖表换链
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

// 6) 多 Key 端到端（mock fetch，不联网）：主 Key 402 → 同模型换第二个 Key → 成功返回
const originalFetch = globalThis.fetch
const originalPrimaryKey = process.env.OPENROUTER_API_KEY
const originalExtraKeys = process.env.OPENROUTER_API_KEYS
const completionKeys = []
process.env.OPENROUTER_API_KEY = 'test-primary'
process.env.OPENROUTER_API_KEYS = 'test-secondary'
globalThis.fetch = async (input, init) => {
  const url = input instanceof Request ? input.url : String(input)
  if (url === 'https://openrouter.ai/api/v1/models') {
    return Response.json({ data: [{ id: 'qwen/qwen-72b', pricing: { prompt: '0', completion: '0' } }] })
  }
  if (url === 'https://openrouter.ai/api/v1/chat/completions') {
    const key = new Headers(init?.headers).get('authorization')?.replace('Bearer ', '')
    completionKeys.push(key)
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
  const accounts = getAccountRunStats()
  assert.equal(accounts.limited['account-1'], 402)
  assert.equal(accounts.ok['account-2'], 1)
} finally {
  globalThis.fetch = originalFetch
  if (originalPrimaryKey === undefined) delete process.env.OPENROUTER_API_KEY
  else process.env.OPENROUTER_API_KEY = originalPrimaryKey
  if (originalExtraKeys === undefined) delete process.env.OPENROUTER_API_KEYS
  else process.env.OPENROUTER_API_KEYS = originalExtraKeys
}

console.log('✅ seo self-check passed (budget / title / model quality / account failover / AI news filter / offers)')
