/**
 * SEO 引擎自检：node scripts/seo-selfcheck.js
 * 不联网、不碰 DB：验证时间预算 / 标题兜底链 / 模型排序 / AI 新闻筛选 / 返佣配置守卫。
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

// 3) 模型排序：中文能力优先 → 实测成功加权 → 失败/偏短降权 → 环境变量指定最优先
const { orderModels } = await import('../src/lib/seo/generator.js')
const available = ['plain/model', 'qwen/qwen-72b']
const empty = { ok: {}, fail: {}, short: {} }
assert.deepEqual(orderModels(available, empty), ['qwen/qwen-72b', 'plain/model'])
assert.equal(orderModels(available, { ok: { 'plain/model': 1 }, fail: {}, short: {} })[0], 'plain/model')
assert.deepEqual(orderModels(available, { ok: {}, fail: { 'qwen/qwen-72b': 1 }, short: {} }), ['plain/model', 'qwen/qwen-72b'])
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

console.log('✅ seo self-check passed (budget / title / model order / AI news filter / offers)')
