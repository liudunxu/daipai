/**
 * 每周 newsletter：把近 7 天文章摘要发给订阅者（Resend 免费 3000 封/月）。
 * 纯逻辑放这里，scripts/newsletter-selfcheck.js 可直接断言；
 * 取数与 cron 编排在 /api/newsletter，退订入口在 /api/subscribe GET。
 */
import { createHmac, timingSafeEqual } from 'node:crypto'

export const SITE_URL = 'https://www.zkwatcher.top'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// 退订签名复用 CRON_SECRET：少配一个密钥。轮换它会使旧退订链接失效（可接受，邮件里每周都有新链接）。
export function unsubscribeToken(email) {
  return createHmac('sha256', process.env.CRON_SECRET || '').update(email.trim().toLowerCase()).digest('hex')
}

export function verifyUnsubscribeToken(email, token) {
  if (!process.env.CRON_SECRET || !email || !token) return false
  const expected = unsubscribeToken(email)
  if (token.length !== expected.length) return false
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected))
}

export function unsubscribeUrl(email) {
  return `${SITE_URL}/api/subscribe?email=${encodeURIComponent(email.trim().toLowerCase())}&token=${unsubscribeToken(email)}`
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
}

/**
 * articles: [{title, description, page_path, article_id}] → {subject, html}
 * html 里的 {{UNSUBSCRIBE}} 占位符由发送方按收件人替换（每人的退订签名不同）。
 */
export function buildDigest(articles) {
  const items = articles.slice(0, 10)
  const subject = items.length > 1 ? `${items[0].title} + ${items.length - 1} more AI guides` : items[0].title
  const rows = items.map(a => {
    const url = `${SITE_URL}${a.page_path || `/article/${a.article_id}`}`
    return `<tr><td style="padding:12px 0;border-bottom:1px solid #eee">
      <a href="${url}" style="font-size:16px;font-weight:600;color:#1a1a1a;text-decoration:none">${escapeHtml(a.title)}</a>
      <p style="margin:6px 0 0;font-size:13px;color:#666;line-height:1.5">${escapeHtml(a.description)}</p>
    </td></tr>`
  }).join('')
  const html = `<div style="max-width:600px;margin:0 auto;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1a1a1a">
  <h1 style="font-size:20px;margin:0 0 4px">AIWatcher Weekly</h1>
  <p style="font-size:13px;color:#666;margin:0 0 16px">The best new AI guides from zkwatcher.top this week.</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
  <p style="font-size:12px;color:#999;margin-top:24px">You subscribed at <a href="${SITE_URL}" style="color:#999">zkwatcher.top</a>. <a href="{{UNSUBSCRIBE}}" style="color:#999">Unsubscribe</a></p>
</div>`
  return { subject, html }
}

/**
 * Resend 批量发送（/emails/batch 单次最多 100 封）。
 * 每封带各自的退订链接 + List-Unsubscribe 头（利于送达率）。失败不抛错，返回计数供摘要。
 */
export async function sendDigest({ articles, subscribers, from, apiKey }) {
  const { subject, html } = buildDigest(articles)
  const emails = [...new Set(subscribers.map(s => (s.email || '').trim().toLowerCase()).filter(e => EMAIL_RE.test(e)))]
  let sent = 0
  const errors = []
  for (let i = 0; i < emails.length; i += 100) {
    const chunk = emails.slice(i, i + 100)
    const payload = chunk.map(email => {
      const unsub = unsubscribeUrl(email)
      return {
        from,
        to: [email],
        subject,
        html: html.replaceAll('{{UNSUBSCRIBE}}', escapeHtml(unsub)),
        headers: { 'List-Unsubscribe': `<${unsub}>` },
      }
    })
    try {
      const res = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) sent += chunk.length
      else errors.push(`batch ${i / 100 + 1}: HTTP ${res.status} ${(await res.text()).slice(0, 150)}`)
    } catch (e) {
      errors.push(`batch ${i / 100 + 1}: ${e?.message || 'fetch failed'}`)
    }
    // Resend 限速 2 请求/秒，批次之间留间隔
    if (i + 100 < emails.length) await new Promise(r => setTimeout(r, 600))
  }
  return { sent, failed: emails.length - sent, errors }
}
