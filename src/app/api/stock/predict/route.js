import { NextResponse } from 'next/server'
import { redis, isRedisConfigured } from '../../../../lib/redis'

export const dynamic = 'force-dynamic'

// 预测后端是付费算力，单次最长 5 分钟。必须缓存 + 限流，否则任何人都能刷爆账单。
const CACHE_TTL = 600 // 同一只股票 10 分钟内复用结果
const RATE_LIMIT = 10 // 每个 IP 每分钟最多 10 次
const RATE_WINDOW = 60

function getClientIp(request) {
  const fwd = request.headers.get('x-forwarded-for') || ''
  return fwd.split(',')[0].trim() || 'unknown'
}

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const stock = searchParams.get('stock')

  if (!stock) {
    return NextResponse.json({ error: '缺少股票参数' }, { status: 400 })
  }

  // 限流（仅在 Redis 可用时生效，避免未配置时误伤）
  if (isRedisConfigured) {
    try {
      const ip = getClientIp(request)
      const key = `ratelimit:predict:${ip}`
      const count = await redis.incr(key)
      if (count === 1) await redis.expire(key, RATE_WINDOW)
      if (count > RATE_LIMIT) {
        return NextResponse.json({ error: '请求过于频繁，请稍后再试' }, { status: 429 })
      }
    } catch (e) {
      console.warn('预测限流失败（忽略）:', e?.message)
    }

    // 命中缓存直接返回，不打付费后端
    try {
      const cached = await redis.get(`stock:predict:${stock}`)
      if (cached) {
        return NextResponse.json(typeof cached === 'string' ? JSON.parse(cached) : cached)
      }
    } catch (e) {
      console.warn('预测缓存读取失败（忽略）:', e?.message)
    }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 295000)

  try {
    const url = `https://stock-prediction-api.liudunxu2.workers.dev/predict?stock=${encodeURIComponent(stock)}`
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${process.env.PREDICTION_API_SECRET || ''}`,
      },
      cache: 'no-store',
      signal: controller.signal,
    })

    if (!response.ok) {
      return NextResponse.json({ error: '获取预测失败', status: response.status }, { status: response.status })
    }

    const data = await response.json()

    if (isRedisConfigured) {
      try {
        await redis.set(`stock:predict:${stock}`, JSON.stringify(data), { ex: CACHE_TTL })
      } catch (e) {
        console.warn('预测缓存写入失败（忽略）:', e?.message)
      }
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('预测API错误:', error)
    return NextResponse.json({ error: '服务器内部错误' }, { status: 500 })
  } finally {
    clearTimeout(timeout)
  }
}
