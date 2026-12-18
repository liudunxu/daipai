import { getAdminClient } from '../supabase-admin.js'

/**
 * 文章配图：Cloudflare Workers AI 生图 → Supabase Storage 托管 → 回填正文。
 *
 * 规则：
 * - 不热链外部图片：模型若仍写出 Unsplash/Pexels 等真实 URL，一律换成生成图。
 * - 不阻塞发布：生图或上传失败（含未配置凭证、每日免费 Neurons 用尽）时回落到 picsum 随机图。
 *   picsum 与内容无关且是外链，只作兜底，避免文章出现无图空档。
 */

const DEFAULT_MODEL = '@cf/black-forest-labs/flux-1-schnell'
const DEFAULT_BUCKET = 'article-images'
// 最多处理前 6 张（与改造前一致）；提示词只要求 3 张，多出的标记直接删掉
const MAX_IMAGES = 6
const GEN_TIMEOUT_MS = 25_000
const STYLE_SUFFIX = 'wide landscape composition, subject centered, editorial flat vector illustration, clean minimal shapes, soft cohesive color palette, no text, no letters, no numbers, no logos, no watermark, no real people'

/** picsum 兜底图：与内容无关的随机图，仅在生图不可用时使用 */
export function getFallbackImageUrl(keyword, index) {
  const seed = encodeURIComponent(String(keyword || 'ai').slice(0, 15) + index)
  return `https://picsum.photos/seed/${seed}/800/400`
}

/** 生图链路是否可用：缺任一凭证都不发请求，直接走兜底 */
export function isImageGenerationEnabled(env = process.env) {
  return Boolean(env.CF_ACCOUNT_ID && env.CF_API_TOKEN && env.NEXT_PUBLIC_SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY)
}

/**
 * 解析正文里的 markdown 图片：gen:N 占位符与外部 URL 都算一个「图位」。
 * @returns {{fullMatch: string, alt: string, url: string, isPlaceholder: boolean}[]}
 */
export function parseArticleImages(content) {
  const re = /!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+"[^"]*")?\s*\)/g
  const slots = []
  let match
  while ((match = re.exec(String(content || ''))) !== null) {
    slots.push({ fullMatch: match[0], alt: match[1].trim(), url: match[2], isPlaceholder: /^gen:\d+$/i.test(match[2]) })
  }
  return slots
}

/** 画面描述太短或只是 cover/image 之类的词时，不足以当提示词 */
export function isUsableAlt(alt) {
  return String(alt || '').trim().split(/\s+/).length >= 4
}

/** 生图提示词：画面描述 + 统一插画风格（不要文字/商标/真人，降低乱画与误导风险） */
export function buildImagePrompt(alt) {
  const subject = String(alt || '').replace(/[#*`[\]()]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 400)
  return `${subject || 'an abstract AI concept'}, ${STYLE_SUFFIX}`
}

/** Storage 对象名：<articleId>-<序号>.jpg */
export function buildImagePath(articleId, index) {
  const id = String(articleId || '').replace(/[^a-zA-Z0-9_-]/g, '') || 'article'
  return `${id}-${index}.jpg`
}

/**
 * 调 Cloudflare Workers AI REST 接口生图，返回图片字节。
 * 只发 prompt；steps/width/height 仅在显式配置时附带（并非每个模型都接受这些参数）。
 */
export async function generateImage(prompt, { env = process.env, fetchImpl = fetch, timeoutMs = GEN_TIMEOUT_MS } = {}) {
  const accountId = env.CF_ACCOUNT_ID
  const token = env.CF_API_TOKEN
  if (!accountId || !token) throw new Error('未配置 CF_ACCOUNT_ID / CF_API_TOKEN')
  const model = env.CF_IMAGE_MODEL || DEFAULT_MODEL
  const body = { prompt }
  const steps = parseInt(env.CF_IMAGE_STEPS || '', 10)
  if (Number.isInteger(steps) && steps > 0) body.steps = steps
  const width = parseInt(env.CF_IMAGE_WIDTH || '', 10)
  const height = parseInt(env.CF_IMAGE_HEIGHT || '', 10)
  if (width > 0 && height > 0) {
    body.width = width
    body.height = height
  }
  const res = await fetchImpl(`https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  })
  if (!res.ok) throw new Error(`Cloudflare AI 返回 ${res.status}`)
  const base64 = (await res.json())?.result?.image
  if (!base64) throw new Error('Cloudflare AI 未返回图片')
  return Buffer.from(base64, 'base64')
}

/** 上传到 Supabase Storage 公开 bucket，返回公开链接（图片走自有存储，不热链） */
export async function uploadArticleImage(buffer, path, { env = process.env, adminClient = getAdminClient() } = {}) {
  if (!adminClient) throw new Error('未配置 SUPABASE_SERVICE_ROLE_KEY，无法上传配图')
  const bucket = env.ARTICLE_IMAGE_BUCKET || DEFAULT_BUCKET
  const { error } = await adminClient.storage.from(bucket).upload(path, buffer, {
    contentType: 'image/jpeg',
    upsert: true,
    cacheControl: '31536000',
  })
  if (error) throw new Error(`上传配图失败: ${error.message}`)
  const { data } = adminClient.storage.from(bucket).getPublicUrl(path)
  if (!data?.publicUrl) throw new Error('无法获取配图公开链接')
  return data.publicUrl
}

async function resolveImage({ alt, index, keyword, articleId, env, generate, upload }) {
  if (isImageGenerationEnabled(env)) {
    try {
      const buffer = await generate(buildImagePrompt(alt), { env })
      return await upload(buffer, buildImagePath(articleId, index), { env })
    } catch (e) {
      console.warn(`[Images] 第 ${index} 张生成失败，回落 picsum:`, e?.message)
    }
  }
  return getFallbackImageUrl(keyword, index)
}

function insertAfterH1(content, imageLine) {
  const lines = content.split('\n')
  const h1 = lines.findIndex(line => /^#\s+\S/.test(line))
  if (h1 === -1) return `${imageLine}\n\n${content}`.trim()
  lines.splice(h1 + 1, 0, '', imageLine)
  return lines.join('\n')
}

function cleanup(content) {
  return content.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
}

/**
 * 把正文里的图位换成最终图片链接。
 * - 占位符 gen:N 与模型写出的外部 URL 都算图位，最多处理 maxImages 个，超出的直接删掉；
 * - 一个图位都没有时按标题补一张 hero；
 * - 每个图位：优先生成并托管，失败回落 picsum。
 */
export async function applyArticleImages(content, {
  keyword = '',
  title = '',
  articleId = '',
  env = process.env,
  generate = generateImage,
  upload = uploadArticleImage,
  maxImages = MAX_IMAGES,
} = {}) {
  let out = String(content || '')
  const all = parseArticleImages(out)
  for (const slot of all.slice(maxImages)) out = out.replaceAll(slot.fullMatch, '')
  const slots = all.slice(0, maxImages)
  const fallbackAlt = `Illustration for ${title || keyword || 'this guide'}`
  const altOf = slot => (isUsableAlt(slot.alt) ? slot.alt : fallbackAlt)

  let result
  if (slots.length === 0) {
    const url = await resolveImage({ alt: fallbackAlt, index: 1, keyword, articleId, env, generate, upload })
    result = insertAfterH1(cleanup(out), `![${fallbackAlt}](${url})`)
  } else {
    const urls = await Promise.all(slots.map((slot, i) => resolveImage({
      alt: altOf(slot),
      index: i + 1,
      keyword,
      articleId,
      env,
      generate,
      upload,
    })))
    slots.forEach((slot, i) => {
      out = out.replaceAll(slot.fullMatch, `![${altOf(slot)}](${urls[i]})`)
    })
    result = cleanup(out)
  }
  // 兜底：清掉格式写坏、没被解析到的 gen: 残留标记，避免渲染成坏图
  return result.replace(/!\[[^\]\n]*\]\(\s*gen:[^)\n(]*\)/gi, '').replace(/\n{3,}/g, '\n\n')
}
