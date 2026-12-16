import { NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabase'
import { redis, isRedisConfigured } from '../../../lib/redis'

export const dynamic = 'force-dynamic'

/**
 * 云服务健康探针 + 保活。
 * - Supabase 免费版约 7 天无活动会自动暂停；每天由 Vercel Cron 打一次本接口即可保活。
 * - 注意：已经暂停的 Supabase 项目无法靠请求唤醒，必须先在 Supabase 控制台手动 Restore。
 * 返回各服务状态，便于排查「冻结」。不返回任何敏感数据。
 */
export async function GET() {
  const result = {
    time: new Date().toISOString(),
    supabase: 'unknown',
    redis: 'unknown',
  }

  // Supabase：轻量查询探测连通性
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    result.supabase = 'unconfigured'
  } else {
    try {
      const { error } = await supabase.from('seo_keywords').select('keyword').limit(1)
      result.supabase = error ? `error: ${error.message}` : 'ok'
    } catch (e) {
      // 暂停/不可达时 supabase-js 底层 fetch 会抛错
      result.supabase = `unreachable: ${e?.message || 'fetch failed'}（可能已暂停，需在控制台 Restore）`
    }
  }

  // Redis：PING 探测
  if (!isRedisConfigured) {
    result.redis = 'unconfigured'
  } else {
    try {
      const pong = await redis.ping()
      result.redis = pong === 'PONG' ? 'ok' : `unexpected: ${pong}`
    } catch (e) {
      result.redis = `unreachable: ${e?.message || 'ping failed'}`
    }
  }

  // 定时任务最后运行时间（判断 SEO cron 是否真的在跑）
  try {
    result.lastCronRun = (await redis.get('seo:cron:lastrun')) || null
    result.lastCronAttempt = (await redis.get('seo:cron:lastattempt')) || null
    result.lastCronResult = (await redis.get('seo:cron:lastresult')) || null
  } catch (e) {
    result.lastCronRun = null
  }

  // 最近一次 cron 的运行摘要（生成篇数/跳过原因/关键词余量/模型质量/账号切换），巡检看这里即可，不用翻 Vercel 日志
  try {
    const summary = await redis.get('seo:cron:lastsummary')
    // Upstash 客户端会自动反序列化 JSON，这里两种形态都兼容
    result.lastCronSummary = typeof summary === 'string' ? JSON.parse(summary) : (summary || null)
  } catch (e) {
    result.lastCronSummary = null
  }

  // 每周 newsletter 运行摘要（发送数/跳过原因），同上
  try {
    const nl = await redis.get('newsletter:last')
    result.lastNewsletter = typeof nl === 'string' ? JSON.parse(nl) : (nl || null)
  } catch (e) {
    result.lastNewsletter = null
  }

  const healthy = result.supabase === 'ok' && result.redis === 'ok'
  return NextResponse.json(result, {
    status: healthy ? 200 : 503,
    headers: { 'Cache-Control': 'no-store' },
  })
}
