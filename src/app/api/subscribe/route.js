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
      return NextResponse.json({ success: false, error: '邮箱格式不正确' }, { status: 400 })
    }

    const { error } = await supabase
      .from('subscribers')
      .insert({ email: clean, created_at: new Date().toISOString() })

    // 23505 = unique_violation（已订阅），视为成功
    if (error && error.code !== '23505') {
      console.error('订阅失败:', error.message)
      return NextResponse.json({ success: false, error: '订阅失败，请稍后再试' }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: '订阅成功' })
  } catch (e) {
    return NextResponse.json({ success: false, error: '请求无效' }, { status: 400 })
  }
}
