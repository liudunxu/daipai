// 把新闻标题变成「搜索型短语」：读者真正会搜的实体词，而不是整句标题。
// 纯函数、不联网，便于自检；抽不出可信实体时返回空串，调用方退回「标题即话题」的旧行为。

// 已知 AI 产品/公司。长词排前面，避免 GPT 抢走 ChatGPT、Copilot 抢走 GitHub Copilot。
// 刻意不收 Nova / Phi / Ernie 这类歧义词，避免把无关标题硬绑到一个词上。
const ENTITIES = [
  'ChatGPT', 'GitHub Copilot', 'Microsoft Copilot', 'Apple Intelligence', 'Stable Diffusion',
  'Google AI', 'Meta AI', 'Command R', 'Hugging Face', 'Mistral Large',
  'OpenAI', 'Anthropic', 'DeepSeek', 'Midjourney', 'ElevenLabs', 'Perplexity', 'Moonshot',
  'SambaNova', 'Windsurf', 'Hunyuan', 'MiniMax', 'Cohere', 'Alibaba', 'Zhipu', 'Hailuo',
  'Claude', 'Gemini', 'Copilot', 'Llama', 'Mistral', 'Qwen', 'Kimi', 'Grok', 'xAI', 'Nvidia',
  'Sora', 'Runway', 'Cursor', 'Devin', 'Codex', 'Whisper', 'Gemma', 'Doubao', 'GLM',
  'Kling', 'Veo', 'Imagen', 'Baidu', 'Ollama', 'vLLM', 'LangChain', 'Dify', 'Coze', 'GPT',
].sort((a, b) => b.length - a.length)

const CANONICAL = new Map(ENTITIES.map(name => [name.toLowerCase(), name]))

const escapeRe = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const ENTITY_RE = new RegExp('\\b(?:' + ENTITIES.map(escapeRe).join('|') + ')\\b', 'gi')
// 版本号：1-2 位主版本 + 可选小数（GPT-5.2 / Claude 4.5 / Gemini 3）；4 位年份不算版本号。
const VERSION_RE = /^[-\s]?(?:v?\d{1,2}(?:\.\d+)*|v\d+)(?:[a-z])?\b/i
const FAMILY_RE = /^(?:[\s-](?:pro|max|ultra|mini|turbo|plus|flash|sonnet|opus|haiku|thinking|codex|preview|beta))\b/i
// 没有已知实体时，兜底认「字母+数字」的产品名（HappyOyster1.5 / Seed3D）。
const PRODUCT_RE = /\b[A-Z][A-Za-z]{2,}\d+(?:\.\d+)*\b/

function clamp(phrase) {
  const clean = String(phrase || '').replace(/\s+/g, ' ').trim()
  return clean.length >= 2 && clean.length <= 40 ? clean : ''
}

// 从标题里抽搜索型短语。
// 优先级：带版本号的已知实体 > 已知实体 > 带数字的产品名 > 空串（抽不出就别硬凑）。
export function toSearchPhrase(headline) {
  const text = String(headline || '')
  if (!text) return ''
  let fallback = ''
  for (const match of text.matchAll(ENTITY_RE)) {
    const canonical = CANONICAL.get(match[0].toLowerCase()) || match[0]
    const rest = text.slice(match.index + match[0].length)
    const version = rest.match(VERSION_RE)?.[0] || ''
    const family = version ? rest.slice(version.length).match(FAMILY_RE)?.[0] || '' : ''
    const phrase = clamp(canonical + version + family)
    if (version && phrase) return phrase
    if (!fallback && phrase) fallback = phrase
  }
  if (fallback) return fallback
  return clamp(text.match(PRODUCT_RE)?.[0] || '')
}
