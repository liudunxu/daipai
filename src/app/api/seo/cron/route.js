import { NextResponse } from 'next/server'
import { supabase } from '../../../../lib/supabase'
import { generateAndSaveArticle } from '../../../../lib/seo/pipeline'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

/**
 * 每日 SEO 文章自动生成（由 vercel.json 的 cron 触发）。
 *
 * 成本与安全护栏：
 * - 仅当配置了 CRON_SECRET 且请求携带正确 Bearer 时才执行（Vercel Cron 会自动带上）。
 * - 每次最多生成 1 篇；没有 pending 关键词或没配 LLM key 时直接跳过，不产生费用。
 * - 失败时关键词保持 pending，次日自动重试。
 */
export async function GET(request) {
  const secret = process.env.CRON_SECRET
  const auth = request.headers.get('authorization')
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  // 没配 LLM key 就不跑，避免空转/报错
  if (!process.env.OPENROUTER_API_KEY && !process.env.MINIMAX_API_KEY) {
    return NextResponse.json({ success: true, skipped: 'no LLM API key configured' })
  }

  try {
    // 取最早的一个 pending 关键词
    const { data: pending, error } = await supabase
      .from('seo_keywords')
      .select('keyword')
      .eq('status', 'pending')
      .order('created_at', { ascending: true })
      .limit(1)

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
    if (!pending || pending.length === 0) {
      return NextResponse.json({ success: true, skipped: 'no pending keywords' })
    }

    const keyword = pending[0].keyword
    console.log('[SEO Cron] 开始生成:', keyword)
    const result = await generateAndSaveArticle({ keyword })
    console.log('[SEO Cron] 生成完成:', result.pagePath)

    return NextResponse.json({ success: true, generated: 1, ...result })
  } catch (error) {
    console.error('[SEO Cron] 生成失败:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
