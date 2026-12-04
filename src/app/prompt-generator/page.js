'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

const CATEGORIES = [
  { id: 'write', emoji: '✍️', name: '写作创作', role: '资深内容创作专家',
    reqs: ['观点鲜明、有信息增量，不堆砌套话', '结构清晰，开头 3 句内抓住读者', '语言自然，避免 AI 腔和空泛形容词'],
    format: '用 Markdown 输出，含标题与分段' },
  { id: 'code', emoji: '💻', name: '编程开发', role: '资深软件工程师',
    reqs: ['给出可直接运行的完整代码', '关键逻辑加注释，说明思路', '考虑边界情况与错误处理', '简述复杂度与可优化点'],
    format: '先代码块，后要点说明' },
  { id: 'market', emoji: '📣', name: '市场营销', role: '资深营销策略专家',
    reqs: ['直击目标用户痛点', '突出差异化卖点', '包含明确的行动号召(CTA)', '语气贴合投放平台'],
    format: '给出 2-3 个可选版本' },
  { id: 'learn', emoji: '📚', name: '学习教育', role: '耐心且善于启发的学科导师',
    reqs: ['由浅入深，先给结论再展开', '用生活化类比解释抽象概念', '举具体例子', '最后给 2-3 个自测问题'],
    format: '分步骤讲解，适合初学者' },
  { id: 'draw', emoji: '🎨', name: 'AI绘画', role: 'AI 绘画提示词专家',
    reqs: ['明确主体、风格、光影、构图', '补充画质与细节修饰词', '给出负面提示词建议'],
    format: '输出英文 prompt，附中文释义' },
  { id: 'office', emoji: '🗂️', name: '办公效率', role: '高效办公助理',
    reqs: ['简洁、可直接执行', '结构化分点', '突出关键信息与截止时间'],
    format: '用列表或表格输出' },
  { id: 'life', emoji: '🌱', name: '生活咨询', role: '贴心务实的生活顾问',
    reqs: ['建议实用、可落地', '分点说明', '结合实际情况给出取舍'],
    format: '分点给出建议与注意事项' },
]

function buildPrompt(cat, task, audience, style) {
  const lines = [
    `# 角色`,
    `你是一位${cat.role}，经验丰富、输出专业可靠。`,
    ``,
    `# 任务`,
    task.trim(),
    ``,
  ]
  if (audience.trim()) lines.push(`# 目标受众`, audience.trim(), ``)
  lines.push(`# 要求`, ...cat.reqs.map(r => `- ${r}`))
  if (style.trim()) lines.push(`- 风格/语气：${style.trim()}`)
  lines.push(``, `# 输出格式`, cat.format, ``, `请先确认理解任务，再直接给出结果，不要输出多余寒暄。`)
  return lines.join('\n')
}

export default function PromptGenerator() {
  const [catId, setCatId] = useState('write')
  const [task, setTask] = useState('')
  const [audience, setAudience] = useState('')
  const [style, setStyle] = useState('')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const cat = CATEGORIES.find(c => c.id === catId)

  const generate = () => {
    if (!task.trim()) { alert('请先填写你的任务/主题'); return }
    setResult(buildPrompt(cat, task, audience, style))
    setCopied(false)
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000) }
    catch { alert('复制失败，请手动选择文本复制') }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900 py-8 px-5">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">⚡ AI 提示词生成器</h1>
          <p className="text-white/60">选场景 + 填任务，一键生成结构化高质量 Prompt</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
          <div className="text-white/60 text-sm mb-2">1️⃣ 选择场景</div>
          <div className="flex flex-wrap gap-2 mb-5">
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={() => setCatId(c.id)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${catId === c.id ? 'bg-cyan-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}>
                {c.emoji} {c.name}
              </button>
            ))}
          </div>

          <div className="text-white/60 text-sm mb-2">2️⃣ 你的任务 / 主题 <span className="text-red-400">*</span></div>
          <textarea value={task} onChange={e => setTask(e.target.value)} rows={3}
            placeholder={`例如：${catId === 'code' ? '用 Python 写一个批量重命名文件的脚本' : catId === 'draw' ? '一只在月光下奔跑的白狼' : '写一篇关于 AI 如何改变教育的短文'}`}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 mb-4 resize-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
            <div>
              <div className="text-white/40 text-xs mb-1">目标受众（可选）</div>
              <input value={audience} onChange={e => setAudience(e.target.value)} placeholder="如：零基础新手"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm" />
            </div>
            <div>
              <div className="text-white/40 text-xs mb-1">风格/语气（可选）</div>
              <input value={style} onChange={e => setStyle(e.target.value)} placeholder="如：幽默、正式"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm" />
            </div>
          </div>

          <button onClick={generate} className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:opacity-90">
            ⚡ 生成提示词
          </button>
        </div>

        {result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-white font-bold">✅ 生成结果</span>
              <button onClick={copy} className={`px-4 py-1.5 rounded-lg text-sm font-medium ${copied ? 'bg-green-500 text-white' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}>
                {copied ? '✓ 已复制' : '📋 复制'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-white/80 text-sm bg-black/30 rounded-xl p-4 leading-relaxed">{result}</pre>
            <p className="text-white/30 text-xs mt-3">粘贴到 ChatGPT / Claude / DeepSeek / Kimi 即可使用</p>
          </div>
        )}

        <AdBanner className="mb-6" />

        <div className="mb-6">
          <ShareButtons title="AI提示词生成器 - 一键生成高质量Prompt" url="/prompt-generator" />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">为什么这样写提示词更有效？</h2>
          <p>给 AI 明确的<strong className="text-white/80">「角色 + 任务 + 背景 + 要求 + 输出格式」</strong>，能大幅减少歧义，让回答更专业、更可控。这是提示词工程（Prompt Engineering）的核心方法。生成后可按需微调，效果更佳。</p>
        </div>

        <RelatedTools category="prompt-generator" />
      </div>
    </div>
  )
}
