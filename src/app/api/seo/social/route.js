import { NextResponse } from 'next/server'
import { verifyRequest } from '../../../../lib/seo/auth'
import { redis, isRedisConfigured } from '../../../../lib/redis'
import { getArticleById } from '../../../../lib/article'
import { generateSocialCopy } from '../../../../lib/seo/generator'

export const dynamic = 'force-dynamic'
// 最多 3 次模型尝试 × 40s 超时 + 余量；账号受限会换 Key，限流响应通常即时返回
export const maxDuration = 150

async function authCheck(request) {
  const result = await verifyRequest(request)
  if (!result.valid) {
    return { error: result.error, response: NextResponse.json({ error: result.error }, { status: 401 }) }
  }
  return { user: result.payload }
}

// GET 读取已生成的社媒文案（文章发布时自动存 Redis）
export async function GET(request) {
  const auth = await authCheck(request)
  if (auth.error) return auth.response

  const articleId = new URL(request.url).searchParams.get('articleId')
  if (!articleId) {
    return NextResponse.json({ success: false, error: '缺少 articleId' }, { status: 400 })
  }
  if (!isRedisConfigured) {
    return NextResponse.json({ success: true, copy: null })
  }
  try {
    const raw = await redis.get(`seo:social:${articleId}`)
    const copy = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : null
    return NextResponse.json({ success: true, copy })
  } catch (e) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 })
  }
}

// POST 为指定文章按需生成社媒文案（旧文章无缓存时用）
export async function POST(request) {
  const auth = await authCheck(request)
  if (auth.error) return auth.response

  try {
    const { articleId } = await request.json()
    if (!articleId) {
      return NextResponse.json({ success: false, error: '缺少 articleId' }, { status: 400 })
    }
    const article = await getArticleById(articleId)
    if (!article) {
      return NextResponse.json({ success: false, error: '文章不存在' }, { status: 404 })
    }
    const url = `https://www.zkwatcher.top${article.page_path || `/article/${articleId}`}`
    const copy = await generateSocialCopy({
      title: article.title || article.keyword,
      description: article.description || '',
      keyword: article.keyword,
      url,
    })
    if (isRedisConfigured) {
      try { await redis.set(`seo:social:${articleId}`, JSON.stringify(copy)) } catch (e) { /* 忽略 */ }
    }
    return NextResponse.json({ success: true, copy })
  } catch (e) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 })
  }
}