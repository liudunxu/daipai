import { NextResponse } from 'next/server'
import { redis, isRedisConfigured } from '../../../../lib/redis'
import { loadPuzzle, runDailyPuzzle, savePuzzle, todayUtc } from '../../../../lib/decisionPuzzle'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function GET(request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  if (!isRedisConfigured) return NextResponse.json({ success: true, skipped: 'redis-not-configured' })

  const requested = new URL(request.url).searchParams.get('date') || ''
  const date = /^\d{4}-\d{2}-\d{2}$/.test(requested) ? requested : todayUtc()
  const existing = await loadPuzzle(redis, date)
  if (existing?.models?.length) {
    return NextResponse.json({ success: true, skipped: 'already-generated', date, models: existing.models.length })
  }

  const record = await runDailyPuzzle(date)
  try {
    await savePuzzle(redis, record)
  } catch (error) {
    console.warn('[Decision Daily] 保存失败:', error?.message)
    return NextResponse.json({ success: false, error: 'store-failed' }, { status: 500 })
  }
  return NextResponse.json({
    success: true,
    date,
    best: record.best,
    skipped: record.skipped,
    models: record.models.map(model => ({ model: model.model, correct: model.correct ?? false, error: model.error })),
  })
}
