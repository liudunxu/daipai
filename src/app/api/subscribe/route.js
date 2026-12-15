import { NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabase'

export const dynamic = 'force-dynamic'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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
