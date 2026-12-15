/**
 * newsletter 自检：node scripts/newsletter-selfcheck.js
 * 不联网、不碰 DB：stub fetch 验证批量分片、每收件人退订链接、失败计数。
 */
import assert from 'node:assert'

process.env.CRON_SECRET = 'selfcheck-secret'
const { unsubscribeToken, verifyUnsubscribeToken, unsubscribeUrl, buildDigest, sendDigest } =
  await import('../src/lib/newsletter.js')

// 1) 退订签名：往返通过、大小写不敏感、错 token/错邮箱/空 token 拒绝
const email = 'Reader@Example.com'
const token = unsubscribeToken(email)
assert.ok(verifyUnsubscribeToken(email, token))
assert.ok(verifyUnsubscribeToken('reader@example.com', token))
assert.ok(!verifyUnsubscribeToken(email, 'f'.repeat(64)))
assert.ok(!verifyUnsubscribeToken('other@example.com', token))
assert.ok(!verifyUnsubscribeToken(email, ''))
assert.ok(unsubscribeUrl(email).includes('reader%40example.com'))
assert.ok(unsubscribeUrl(email).includes(token))
// 无 CRON_SECRET 时不可伪造
delete process.env.CRON_SECRET
assert.ok(!verifyUnsubscribeToken(email, token))
process.env.CRON_SECRET = 'selfcheck-secret'

// 2) 摘要构建：链接齐全、HTML 转义、退订占位符
const articles = [
  { title: 'A <script>alert(1)</script>', description: 'd1', page_path: '/article/aaa', article_id: 'aaa' },
  { title: 'B guide', description: 'd2', page_path: '/article/bbb', article_id: 'bbb' },
]
const { subject, html } = buildDigest(articles)
assert.ok(subject.includes('A <script>alert(1)</script>'))
assert.ok(subject.includes('+ 1 more'))
assert.ok(html.includes('https://www.zkwatcher.top/article/aaa'))
assert.ok(html.includes('https://www.zkwatcher.top/article/bbb'))
assert.ok(html.includes('&lt;script&gt;'))
assert.ok(!html.includes('<script>'))
assert.ok(html.includes('{{UNSUBSCRIBE}}'))

// 3) 发送：150 人 → 2 批(100+50)，每封退订链接按收件人替换，无效邮箱过滤
const realFetch = globalThis.fetch
const calls = []
globalThis.fetch = async (url, opts) => {
  calls.push({ url, payload: JSON.parse(opts.body), auth: opts.headers.Authorization })
  return { ok: true }
}
try {
  const subscribers = Array.from({ length: 150 }, (_, i) => ({ email: `u${i}@example.com` }))
  subscribers.push({ email: 'not-an-email' })
  const res = await sendDigest({ articles, subscribers, from: 'AIWatcher <w@zkwatcher.top>', apiKey: 'k' })
  assert.equal(res.sent, 150)
  assert.equal(res.failed, 0)
  assert.equal(calls.length, 2)
  assert.equal(calls[0].url, 'https://api.resend.com/emails/batch')
  assert.equal(calls[0].auth, 'Bearer k')
  assert.equal(calls[0].payload.length, 100)
  assert.equal(calls[1].payload.length, 50)
  const first = calls[0].payload[0]
  assert.deepEqual(first.to, ['u0@example.com'])
  assert.ok(!first.html.includes('{{UNSUBSCRIBE}}'))
  assert.ok(first.html.includes(unsubscribeUrl('u0@example.com').replace(/&/g, '&amp;')))
  assert.ok(first.headers['List-Unsubscribe'].includes(unsubscribeUrl('u0@example.com')))
  assert.ok(calls[0].payload.every(m => !m.html.includes('{{UNSUBSCRIBE}}')))

  // 4) 失败路径：HTTP 429 → 全部计失败，不抛错
  calls.length = 0
  globalThis.fetch = async () => ({ ok: false, status: 429, text: async () => 'rate limited' })
  const bad = await sendDigest({ articles, subscribers: [{ email: 'a@b.com' }], from: 'f', apiKey: 'k' })
  assert.equal(bad.sent, 0)
  assert.equal(bad.failed, 1)
  assert.equal(bad.errors.length, 1)
  assert.ok(bad.errors[0].includes('429'))
} finally {
  globalThis.fetch = realFetch
}

console.log('✅ newsletter self-check passed (token / digest / batch / failure paths)')
