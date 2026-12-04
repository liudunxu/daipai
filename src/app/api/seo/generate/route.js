import { NextResponse } from 'next/server'
import { verifyRequest } from '../../../../lib/seo/auth'
import { generateAndSaveArticle } from '../../../../lib/seo/pipeline'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// 验证token
async function authCheck(request) {
  const result = await verifyRequest(request)
  if (!result.valid) {
    return { error: result.error, response: NextResponse.json({ error: result.error }, { status: 401 }) }
  }
  return { user: result.payload }
}

// POST 生成文章
export async function POST(request) {
  const auth = await authCheck(request)
  if (auth.error) return auth.response

  try {
    const { keyword, content: userContent } = await request.json()
    const result = await generateAndSaveArticle({ keyword, userContent })
    return NextResponse.json({ ...result, message: '文章生成成功' })
  } catch (error) {
    console.error('文章生成失败:', error)
    return NextResponse.json({ success: false, error: `生成失败: ${error.message}` }, { status: 500 })
  }
}
