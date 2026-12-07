'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

const CATEGORIES = [
  { id: 'write', emoji: '✍️', name: 'Writing', role: 'seasoned content creator',
    reqs: ['Take a clear stance and add real insight — no filler or clichés', 'Keep the structure clear and hook the reader within the first 3 sentences', 'Use natural language; avoid an AI-sounding tone and vague adjectives'],
    format: 'Output in Markdown with a title and sections' },
  { id: 'code', emoji: '💻', name: 'Coding', role: 'senior software engineer',
    reqs: ['Provide complete, ready-to-run code', 'Comment the key logic and explain the approach', 'Handle edge cases and errors', 'Briefly note complexity and possible optimizations'],
    format: 'Code block first, then key points' },
  { id: 'market', emoji: '📣', name: 'Marketing', role: 'senior marketing strategist',
    reqs: ['Speak directly to the pain points of your target audience', 'Highlight what makes the offer stand out', 'Include a clear call to action (CTA)', 'Match the tone to the platform'],
    format: 'Provide 2-3 alternative versions' },
  { id: 'learn', emoji: '📚', name: 'Learning', role: 'patient and inspiring tutor',
    reqs: ['Progress from simple to advanced; give the conclusion first, then expand', 'Explain abstract concepts with everyday analogies', 'Use concrete examples', 'End with 2-3 self-check questions'],
    format: 'Step-by-step explanation suitable for beginners' },
  { id: 'draw', emoji: '🎨', name: 'AI Art', role: 'professional AI art prompt expert',
    reqs: ['Specify the subject, style, lighting and composition', 'Add quality and detail modifiers', 'Suggest negative prompts'],
    format: 'Output an English prompt with a brief explanation' },
  { id: 'office', emoji: '🗂️', name: 'Productivity', role: 'efficient office assistant',
    reqs: ['Keep it concise and immediately actionable', 'Use structured bullet points', 'Highlight key information and deadlines'],
    format: 'Output as a list or table' },
  { id: 'life', emoji: '🌱', name: 'Life Advice', role: 'caring and practical life advisor',
    reqs: ['Give practical, actionable advice', 'Organize it in bullet points', 'Weigh trade-offs based on the real situation'],
    format: 'Bullet-point advice with things to watch out for' },
]

function buildPrompt(cat, task, audience, style) {
  const lines = [
    `# Role`,
    `You are a ${cat.role} — experienced, professional and reliable.`,
    ``,
    `# Task`,
    task.trim(),
    ``,
  ]
  if (audience.trim()) lines.push(`# Target Audience`, audience.trim(), ``)
  lines.push(`# Requirements`, ...cat.reqs.map(r => `- ${r}`))
  if (style.trim()) lines.push(`- Style/tone: ${style.trim()}`)
  lines.push(``, `# Output Format`, cat.format, ``, `First confirm that you understand the task, then give the result directly — no unnecessary pleasantries.`)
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
    if (!task.trim()) { alert('Please describe your task or topic first'); return }
    setResult(buildPrompt(cat, task, audience, style))
    setCopied(false)
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000) }
    catch { alert('Copy failed. Please select the text and copy it manually') }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900 py-8 px-5">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">⚡ AI Prompt Generator</h1>
          <p className="text-white/60">Pick a scenario, describe your task, and generate a structured, high-quality prompt in one click</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
          <div className="text-white/60 text-sm mb-2">1️⃣ Choose a scenario</div>
          <div className="flex flex-wrap gap-2 mb-5">
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={() => setCatId(c.id)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${catId === c.id ? 'bg-cyan-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}>
                {c.emoji} {c.name}
              </button>
            ))}
          </div>

          <div className="text-white/60 text-sm mb-2">2️⃣ Your task / topic <span className="text-red-400">*</span></div>
          <textarea value={task} onChange={e => setTask(e.target.value)} rows={3}
            placeholder={`e.g. ${catId === 'code' ? 'Write a Python script that batch-renames files' : catId === 'draw' ? 'A white wolf running under the moonlight' : 'Write a short article about how AI is changing education'}`}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 mb-4 resize-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
            <div>
              <div className="text-white/40 text-xs mb-1">Target audience (optional)</div>
              <input value={audience} onChange={e => setAudience(e.target.value)} placeholder="e.g. complete beginners"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm" />
            </div>
            <div>
              <div className="text-white/40 text-xs mb-1">Style / tone (optional)</div>
              <input value={style} onChange={e => setStyle(e.target.value)} placeholder="e.g. humorous, formal"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm" />
            </div>
          </div>

          <button onClick={generate} className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:opacity-90">
            ⚡ Generate Prompt
          </button>
        </div>

        {result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-white font-bold">✅ Generated Prompt</span>
              <button onClick={copy} className={`px-4 py-1.5 rounded-lg text-sm font-medium ${copied ? 'bg-green-500 text-white' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}>
                {copied ? '✓ Copied' : '📋 Copy'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-white/80 text-sm bg-black/30 rounded-xl p-4 leading-relaxed">{result}</pre>
            <p className="text-white/30 text-xs mt-3">Paste it into ChatGPT / Claude / DeepSeek / Kimi and you are ready to go</p>
          </div>
        )}

        <AdBanner className="mb-6" />

        <div className="mb-6">
          <ShareButtons title="AI Prompt Generator - High-Quality Prompts in One Click" url="/prompt-generator" />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">Why does this prompt structure work better?</h2>
          <p>Giving the AI a clear <strong className="text-white/80">"role + task + context + requirements + output format"</strong> dramatically reduces ambiguity and makes answers more professional and predictable. This is the core method of prompt engineering. Fine-tune the generated prompt as needed for even better results.</p>
        </div>

        <RelatedTools category="prompt-generator" />
      </div>
    </div>
  )
}