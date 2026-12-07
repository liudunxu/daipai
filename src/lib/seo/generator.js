import OpenAI from 'openai'

// 免费模型在 OpenRouter 上轮换频繁（会随时下线），不能写死：
// 生成时动态拉取当前可用的免费模型，再按「中文能力强」优先排序尝试。
// 排除图像/音频/视觉类，只保留文本模型。
const NON_TEXT = /lyria|whisper|tts|audio|vision|-vl\b|omni|embed|image/i
const PREFER_CN = /baidu|ernie|qwen|deepseek|glm|zhipu|moonshot|kimi|gemma|llama|nemotron|mistral|yi-/i

async function getAvailableFreeModels() {
  try {
    const res = await fetch('https://openrouter.ai/api/v1/models', { signal: AbortSignal.timeout(8000) })
    const json = await res.json()
    return (json.data || [])
      .filter(m => m.pricing && Number(m.pricing.prompt) === 0 && Number(m.pricing.completion) === 0)
      .map(m => m.id)
      .filter(id => !NON_TEXT.test(id))
  } catch (e) {
    console.warn('[Generator] 获取模型列表失败:', e?.message)
    return []
  }
}

// 懒加载客户端：缺少 API key 时不在模块加载期 new OpenAI()，
// 否则 build / serverless 冷启动会因 "Missing credentials" 直接崩溃。
let openrouterClient

function getOpenRouterClient() {
  if (!process.env.OPENROUTER_API_KEY) return null
  if (!openrouterClient) {
    openrouterClient = new OpenAI({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: 'https://openrouter.ai/api/v1',
      timeout: 25000,   // 单请求 25s 超时，避免慢模型拖垮整个函数
      maxRetries: 0,    // 关 SDK 自动重试，交由下方多模型兜底
      defaultHeaders: {
        'HTTP-Referer': 'https://www.zkwatcher.top',
        // HTTP 头只能是 ASCII，不能含中文（否则 ByteString 报错）
        'X-Title': 'AIWatcher SEO Article Generator',
      },
    })
  }
  return openrouterClient
}

// 依次尝试当前可用的免费模型（中文强的优先），返回首个成功结果；全部失败则抛出真实错误。
async function callOpenRouter(prompt, maxTokens) {
  const client = getOpenRouterClient()
  if (!client) return null
  const available = await getAvailableFreeModels()
  if (available.length === 0) throw new Error('OpenRouter 当前无可用免费模型')
  // 排序：中文能力强的优先
  let models = [...available].sort((a, b) => (PREFER_CN.test(b) ? 1 : 0) - (PREFER_CN.test(a) ? 1 : 0))
  const preferred = process.env.OPENROUTER_MODEL
  if (preferred && available.includes(preferred)) models = [preferred, ...models.filter(m => m !== preferred)]
  let lastErr
  for (const model of models.slice(0, 3)) {
    try {
      const completion = await client.chat.completions.create({
        model,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: maxTokens,
      })
      const text = completion.choices?.[0]?.message?.content
      if (text) {
        console.log('[Generator] OpenRouter 成功:', model)
        return text
      }
    } catch (e) {
      lastErr = e
      console.warn('[Generator] 模型失败:', model, e?.message)
    }
  }
  throw new Error(`OpenRouter 免费模型均失败: ${lastErr?.message || 'unknown'}`)
}

/**
 * 生成 SEO 文章：OpenRouter 免费模型依次兜底。
 */
export async function generateSEOArticle(keyword, userContent) {
  const prompt = buildGeneratePrompt(keyword, userContent)
  const text = await callOpenRouter(prompt, 3000)
  if (text) return text
  throw new Error('未配置 OPENROUTER_API_KEY，无法生成文章')
}

/**
 * 构建生成提示词
 */
function buildGeneratePrompt(keyword, userContent) {
  const userMaterialSection = userContent
    ? `\n## 用户提供的素材\n${userContent}\n\n请基于以上素材，生成一篇 SEO 文章。如果素材中有明确的网站标题/主题，优先使用素材中的核心内容。\n`
    : ''

  return `你是一个科普作家，写一篇关于"${keyword}"的通俗易懂的文章。${userMaterialSection}

## 风格：罗永浩式表达

### 语气特征
- **有温度**：像跟朋友喝咖啡聊天，不是上课
- **有观点**：敢说真话，不和稀泥
- **有幽默**：自嘲、反讽、意外比喻信手拈来
- **有感染力**：让人想一口气读完
- **工匠精神**：对文字讲究，但不失亲切

### 口头禅（可选使用）
- "说白了"、"说人话就是"
- "你想想看"、"这么一说你可能就明白了"
- "有意思的是"、"有意思的是，这事儿"
- "某种程度上"、"怎么说呢"

### 绝对禁止
- 不要东北话/雨姐语气
- 不要术语堆砌（必须用术语时要立刻解释）
- 不要官话套话
- 不要空洞的"其实很重要"
- 禁止emoji

### 避免AI痕迹
- **不要用"首先"、"其次"、"最后"这种僵硬的过渡词**，用"接下来"、"然后"、"再说"等自然过渡
- **不要用"值得注意的是"、"毋庸置疑"这种套话**
- **不要每段开头都用"实际上"、"其实"**
- **句子要长短相间**，不要全是长句或短句
- **避免重复相同的句式结构**
- **减少机械的列点式输出**，能用自然段落就不用列表

## 内容风格：费曼学习法

### 核心原则
1. **先给结论**：开头就用一句话告诉读者这个东西是什么
2. **类比生活**：用每个人都熟悉的事物来解释陌生概念
3. **拆解本质**：把复杂的东西拆成几个简单部分，逐一解释
4. **澄清误区**：告诉读者常见的错误理解

### 具体写法
- 每介绍一个新概念，先问"为什么需要知道这个？"
- 用"就像...一样"、"相当于..."、"比如..."等句式
- 遇到专业术语必须立即用大白话解释
- 段落控制在3行以内
- 用 **加粗** 强调金句和核心概念

## 结构要求（简洁有力，层次分明）

### 标题
- 引发好奇或给出承诺
- 如："XX是什么？看完这篇你就懂了"、"5分钟了解一下XX"

### 开头（80字内）
- 一句话抛出核心观点
- 直接告诉读者能获得什么
- **重要：这段话将作为微信公众号摘要，务必控制在80字以内！**
- **开头段落与正文之间用空行分隔，形成独立段落**

### 正文（3-4个小节）
- **每节结构：标题 → 核心句(加粗) → 要点列表 → 图片**
- H2标题：数字编号 + 核心问题（如 "## 1. 什么是XX？"）
- H3标题：简短问句
- 段落：每段不超过3行
- **用无序列表列出2-4个要点**，每点一句话，突出重点
- **每节插入一张相关图片**，紧跟文字，不要堆在结尾
- 示例节奏：
  \`\`\`
  ## 1. 什么是AI？

  **AI就是让机器具有人类智能的技术。**

  核心要点：
  - 让机器能"学习"和"思考"
  - 能识别图像、语音、文字
  - 能自主决策和生成内容

  ![AI相关](URL)
  \`\`\`

### 图片要求（重要！）
- **3-4张图片必须分散在文章各处**
- 图片要紧跟相关文字段落
- 格式：![图片描述](图片URL)
- 图片必须来自 Pexels/Pixabay/Unsplash/Wikipedia 等免费图源，必须是可访问的真实URL（不要用占位符或本地路径）
- 必须在图片链接后标注来源，格式：![描述](URL "图片来源: xxx")

### 结尾
- 核心观点总结（3条加粗金句）
- 一句话行动建议
- 不要废话
- **结尾段落与正文之间用空行分隔，形成独立段落**

## SEO要求

1. **字数**: 1000-1400字（内容充实有利于搜索排名）
2. **关键词密度**: "${keyword}"自然出现5-8次，核心关键词放标题、前100字、小标题
3. **准确性**: 基础定义必须与参考的Wikipedia/百度百科一致
4. **图片**: 3-5张，必须是真实可访问的URL（不要占位符）
   - **优先使用 Pexels/Pixabay/Unsplash/Wikipedia 等免费图源**
   - 格式：![图片描述](图片URL "图片来源: xxx")
   - 图片要紧跟相关段落，不要堆在一起

## 格式

- Markdown格式
- H2: "## "
- H3: "### "
- 加粗: **内容**
- 图片: 标准Markdown语法
- **段落之间用空行分隔，特别是开头段、结尾段与正文之间必须有明显间隔**

## 输出

直接输出文章，不要任何说明。文章末尾用一行标注封面图URL，格式：![cover](图片URL)，这张图将用于社交分享展示。`
}

/**
 * 提取文章元数据（生成吸引人的标题和摘要）
 */
export async function extractMetadata(content, keyword, userContent) {
  // 直接从正文解析标题/摘要（不再额外调 LLM，省时且稳定；正文已含 # 标题）
  const titleMatch = content.match(/^#\s+(.+)$/m)
  const firstParagraph = content.match(/^[^#\n]+$/m)
  const title = (titleMatch?.[1] || keyword).trim()
  const description = (firstParagraph?.[0] || `${keyword}专业解读`).replace(/[#*`]/g, '').trim().slice(0, 120)
  return {
    title,
    description,
    keyword,
    generatedAt: new Date().toISOString()
  }
}

