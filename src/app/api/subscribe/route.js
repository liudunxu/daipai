import { NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabase'
import { getAdminClient } from '../../../lib/supabase-admin'
import { verifyUnsubscribeToken } from '../../../lib/newsletter'

export const dynamic = 'force-dynamic'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// GET 退订（newsletter 页脚链接）：HMAC 校验通过后删除订阅行。
// anon 在 RLS 下无删除权限，必须走 service-role；删行而非标记，重新订阅仍可 POST。
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const email = (searchParams.get('email') || '').trim().toLowerCase()
  const token = searchParams.get('token') || ''
  const page = (msg, status) => new Response(
    `<!doctype html><meta charset="utf-8"><title>AIWatcher</title><body style="font-family:sans-serif;text-align:center;padding:60px 20px"><p>${msg}</p><p><a href="/">Back to AIWatcher</a></p></body>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  )
  if (!email || !verifyUnsubscribeToken(email, token)) {
    return page('Invalid unsubscribe link.', 400)
  }
  const admin = getAdminClient()
  if (!admin) return page('Unsubscribe is temporarily unavailable, please try again later.', 503)
  const { error } = await admin.from('subscribers').delete().eq('email', email)
  if (error) return page('Unsubscribe failed, please try again later.', 500)
  return page('You have been unsubscribed. Sorry to see you go!', 200)
}

// POST 订阅邮件（沉淀回访流量）。需先在 Supabase 建 subscribers 表（见 scripts/subscribers.sql）
export async function POST(request) {
  try {
    const { email } = await request.json()
    const clean = (email || '').trim().toLowerCase()
    if (!EMAIL_RE.test(clean)) {
      return NextResponse.json({ success: false, error: 'Invalid email address' }, { status: 400 })
    }

    const { error } = await supabase
      .from('subscribers')
      .insert({ email: clean, created_at: new Date().toISOString() })

    // 23505 = unique_violation（已订阅），视为成功
    if (error && error.code !== '23505') {
      console.error('订阅失败:', error.message)
      return NextResponse.json({ success: false, error: 'Subscription failed, please try again' }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: 'Subscribed' })
  } catch (e) {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 })
  }
}
