/**
 * 文章 → 相关目录页（纯函数，便于单测）。
 *
 * 目的：把文章流量导向有返佣位和广告位的目录页。每日文章是未来主要的流量入口，
 * 但文章页本身只有广告，没有工具外链；按关键词匹配出 2-3 个最相关的目录页放在文末，
 * 既多一次页面浏览（广告），也把高意图读者送到工具外链（返佣）。
 * 匹配不到时回落到通用入口，保证每篇文章都有内链。
 */

const DIRECTORIES = [
  { href: '/ai-coding-tools', emoji: '💻', name: 'AI Coding Tools', match: /\b(code|coding|program(ming)?|developer|copilot|cursor|ide|git|software|debug)\b/i },
  { href: '/ai-art-tools', emoji: '🎨', name: 'AI Art & Image Tools', match: /\b(image|images|art|draw|drawing|paint|midjourney|stable diffusion|flux|dall-?e|design|logo)\b/i },
  { href: '/ai-video-tools', emoji: '🎬', name: 'AI Video Tools', match: /\b(video|videos|movie|clip|animation|runway|sora|kling|pika|avatar)\b/i },
  { href: '/ai-voice-tools', emoji: '🎙️', name: 'AI Voice & Audio Tools', match: /\b(voice|audio|speech|tts|music|podcast|elevenlabs|voiceover)\b/i },
  { href: '/ai-search-tools', emoji: '🔎', name: 'AI Search Engines', match: /\b(search|perplexity|phind|kagi|research)\b/i },
  { href: '/ai-productivity-tools', emoji: '📊', name: 'AI Productivity Tools', match: /\b(productivity|office|writing|write|email|meeting|meetings|notes?|presentation|slides?|spreadsheet|notion|excel|ppt)\b/i },
  { href: '/ai-compare', emoji: '⚖️', name: 'AI Model Comparison', match: /\b(vs|versus|compare|comparison|difference)\b/i },
  { href: '/ai-assistants', emoji: '🤖', name: 'AI Personal Assistants', match: /\b(chatgpt|claude|gemini|assistant|assistants)\b/i },
  { href: '/chinese-ai', emoji: '🇨🇳', name: 'Chinese Open-Source AI', match: /\b(deepseek|qwen|glm|kimi|zhipu|moonshot|ernie|baidu)\b/i },
  { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard', match: /\b(llm|large language model|benchmark|leaderboard)\b/i },
  { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools', match: /\bfree\b/i },
  { href: '/prompt', emoji: '💬', name: 'Prompt Library', match: /\bprompts?\b/i },
]

const FALLBACK = [
  { href: '/ai', emoji: '🤖', name: 'AI Tools Directory' },
  { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools' },
  { href: '/ai-compare', emoji: '⚖️', name: 'AI Model Comparison' },
]

/**
 * 按关键词挑出最相关的目录页（命中优先，不足用通用入口补齐，去重）。
 * @param {string} keyword 文章关键词
 * @param {number} limit 返回条数
 * @returns {{href:string, emoji:string, name:string}[]}
 */
export function relatedDirectories(keyword, limit = 3) {
  const text = String(keyword || '')
  const picked = []
  const seen = new Set()

  for (const dir of DIRECTORIES) {
    if (picked.length >= limit) break
    if (dir.match.test(text) && !seen.has(dir.href)) {
      seen.add(dir.href)
      picked.push({ href: dir.href, emoji: dir.emoji, name: dir.name })
    }
  }
  for (const item of FALLBACK) {
    if (picked.length >= limit) break
    if (!seen.has(item.href)) {
      seen.add(item.href)
      picked.push(item)
    }
  }
  return picked
}
