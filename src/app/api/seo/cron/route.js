import { NextResponse } from 'next/server'
import { supabase } from '../../../../lib/supabase'
import { redis } from '../../../../lib/redis'
import { generateAndSaveArticle } from '../../../../lib/seo/pipeline'
import { fetchTrendingTopics } from '../../../../lib/seo/trends'

export const dynamic = 'force-dynamic'
export const maxDuration = 300

// 每日生成篇数：默认 3，可用 SEO_DAILY_COUNT 覆盖（上限 5，防函数超时/费用失控）
const DAILY_COUNT = Math.min(Math.max(parseInt(process.env.SEO_DAILY_COUNT || '3', 10) || 3, 1), 5)
// 时间预算：maxDuration=300s，超过 210s 不再开新篇，留余量给收尾
const TIME_BUDGET_MS = 210_000

/**
 * 每日 SEO 文章自动生成（由 vercel.json 的 cron 触发）。
 *
 * 流程：抓热搜 → 过滤 AI/科技/财经话题 → 去重补进关键词队列 → 生成最多 DAILY_COUNT 篇原创科普文。
 * 成本与安全护栏：
 * - 仅当配置 CRON_SECRET 且请求携带正确 Bearer 才执行。
 * - 没配 LLM key 直接跳过，不产生费用；单篇失败即停，避免连环失败拖垮函数。
 * - 热搜仅作为「话题灵感」，生成原创内容，不复制来源正文。
 */
export async function GET(request) {
  // 先记录"被调用"时间（鉴权前），用于区分 Vercel 没调用 vs 调用了但鉴权失败
  try { await redis.set('seo:cron:lastattempt', new Date().toISOString()) } catch (e) { /* 忽略 */ }

  const secret = process.env.CRON_SECRET
  const auth = request.headers.get('authorization')
  if (!secret || auth !== `Bearer ${secret}`) {
    try { await redis.set('seo:cron:lastresult', 'unauthorized') } catch (e) { /* 忽略 */ }
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  // 记录本次运行时间，便于巡检确认定时任务是否真的在跑
  try { await redis.set('seo:cron:lastrun', new Date().toISOString()); await redis.set('seo:cron:lastresult', 'authed') } catch (e) { /* 忽略 */ }

  if (!process.env.OPENROUTER_API_KEY) {
    return NextResponse.json({ success: true, skipped: 'no OPENROUTER_API_KEY configured' })
  }

  const now = new Date().toISOString()
  const today = now.split('T')[0]

  try {
    // 1) 热搜发现：补充 AI 相关热点关键词（去重、每次最多 5 个，失败不阻塞）
    let addedTrends = 0
    let trendDiag = ''
    try {
      const trends = await fetchTrendingTopics({ limit: 20 })
      if (trends.length) {
        const { data: existing } = await supabase.from('seo_keywords').select('keyword')
        const existingSet = new Set((existing || []).map(k => k.keyword))
        const fresh = trends.filter(t => !existingSet.has(t.title)).slice(0, 5)
        if (fresh.length) {
          const { error: insErr } = await supabase.from('seo_keywords').insert(
            fresh.map(t => ({
              keyword: t.title,
              category: 'AI热点',
              status: 'pending',
              scheduled_date: today,
              created_at: now,
              updated_at: now,
            }))
          )
          if (!insErr) addedTrends = fresh.length
          else trendDiag = `insert失败: ${insErr.message}`
        } else {
          trendDiag = `抓到${trends.length}个热搜但全部已存在`
        }
      } else {
        trendDiag = '未抓到相关热搜'
      }
    } catch (e) {
      console.warn('[SEO Cron] 热搜发现失败(忽略):', e?.message)
      trendDiag = `异常: ${e?.message}`
    }

    // 2) 取最早的若干 pending 关键词，逐篇生成（默认 3 篇/天）
    const { data: pending, error } = await supabase
      .from('seo_keywords')
      .select('keyword')
      .eq('status', 'pending')
      .order('created_at', { ascending: true })
      .limit(DAILY_COUNT)

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
    if (!pending || pending.length === 0) {
      return NextResponse.json({ success: true, skipped: 'no pending keywords', addedTrends })
    }

    const startedAt = Date.now()
    const results = []
    for (const row of pending) {
      if (Date.now() - startedAt > TIME_BUDGET_MS) {
        console.warn('[SEO Cron] 时间预算用尽，剩余关键词留到明天')
        break
      }
      try {
        console.log('[SEO Cron] 开始生成:', row.keyword)
        const result = await generateAndSaveArticle({ keyword: row.keyword })
        console.log('[SEO Cron] 生成完成:', result.pagePath)
        results.push(result)
      } catch (e) {
        console.error('[SEO Cron] 生成失败(停止后续):', row.keyword, e?.message)
        results.push({ success: false, keyword: row.keyword, error: e?.message })
        break
      }
    }

    const generated = results.filter(r => r.success).length
    return NextResponse.json({ success: generated > 0, generated, target: DAILY_COUNT, addedTrends, trendDiag, results })
  } catch (error) {
    console.error('[SEO Cron] 生成失败:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
