import { NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabase'
import { redis } from '../../../lib/redis'
import { getAdminClient } from '../../../lib/supabase-admin'
import { sendDigest } from '../../../lib/newsletter'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

/**
 * 每周 newsletter（vercel.json：周一 09:00 UTC，在当日文章生成之后）。
 * 把近 7 天文章摘要发给订阅者，沉淀回访流量。
 * 护栏：CRON_SECRET 鉴权；Resend/service-role 未配置直接跳过不发；
 * 6 天内不重复发（?force=1 供配置完成后手动测试）；无订阅者/无新文章不发空邮件。
 */
export async function GET(request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.NEWSLETTER_FROM
  const admin = getAdminClient()
  const missing = [!apiKey && 'RESEND_API_KEY', !from && 'NEWSLETTER_FROM', !admin && 'SUPABASE_SERVICE_ROLE_KEY'].filter(Boolean)
  if (missing.length) return finish({ skipped: 'not-configured', missing })

  const force = new URL(request.url).searchParams.get('force') === '1'
  try {
    const last = await redis.get('newsletter:lastsend')
    if (!force && last && Date.now() - new Date(last).getTime() < 6 * 86400000) {
      return finish({ skipped: 'already-sent-this-week', lastsend: last })
    }
  } catch (e) { /* Redis 故障放行，与 seo cron 一致 */ }

  const { data: subs, error: subErr } = await admin.from('subscribers').select('email')
  if (subErr) return finish({ skipped: 'db-error', error: subErr.message }, 500)
  if (!subs || subs.length === 0) return finish({ skipped: 'no-subscribers' })

  const since = new Date(Date.now() - 7 * 86400000).toISOString()
  const { data: articles, error: artErr } = await supabase
    .from('seo_articles')
    .select('title, description, page_path, article_id, generated_at')
    .gte('generated_at', since)
    .order('generated_at', { ascending: false })
    .limit(10)
  if (artErr) return finish({ skipped: 'db-error', error: artErr.message }, 500)
  if (!articles || articles.length === 0) return finish({ skipped: 'no-articles-this-week' })

  const result = await sendDigest({ articles, subscribers: subs, from, apiKey })
  if (result.sent > 0) {
    try { await redis.set('newsletter:lastsend', new Date().toISOString()) } catch (e) { /* 忽略 */ }
  }
  return finish({ ...result, articles: articles.length, subscribers: subs.length })
}

// 运行摘要写 Redis，由 /api/health 的 lastNewsletter 暴露，巡检不用翻日志
async function finish(summary, status = 200) {
  try {
    await redis.set('newsletter:last', JSON.stringify({ time: new Date().toISOString(), ...summary }))
  } catch (e) { /* 忽略 */ }
  return NextResponse.json({ success: status === 200 && !summary.failed, ...summary }, { status })
}
