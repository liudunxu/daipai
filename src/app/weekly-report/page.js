'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

function lines(t) { return t.split('\n').map(s => s.trim()).filter(Boolean) }

function buildReport(done, plan, risk, name) {
  const now = new Date()
  const start = new Date(now); start.setDate(now.getDate() - now.getDay() + 1)
  const fmt = d => `${d.getMonth() + 1}/${d.getDate()}`
  const out = []
  out.push(`# Weekly Work Report (${fmt(start)} - ${fmt(now)})`)
  if (name.trim()) out.push(`Prepared by: ${name.trim()}`)
  out.push('', '## 1. This Week\'s Summary')
  if (done.length) done.forEach((d, i) => out.push(`${i + 1}. ${d}`))
  else out.push('(Add your key work items for this week)')
  out.push('', '## 2. Next Week\'s Plan')
  if (plan.length) plan.forEach((p, i) => out.push(`${i + 1}. ${p}`))
  else out.push('1. Continue outstanding items from this week and deliver on schedule')
  out.push('', '## 3. Issues & Risks')
  if (risk.length) risk.forEach(r => out.push(`- ${r}`))
  else out.push('- No major risks at this time')
  out.push('', '## 4. Support Needed')
  out.push('- (Add any cross-team collaboration or resources you need here)')
  return out.join('\n')
}

export default function WeeklyReport() {
  const [done, setDone] = useState('')
  const [plan, setPlan] = useState('')
  const [risk, setRisk] = useState('')
  const [name, setName] = useState('')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    if (!done.trim()) { alert('Please add at least one work item for this week'); return }
    setResult(buildReport(lines(done), lines(plan), lines(risk), name))
    setCopied(false)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000) }
    catch { alert('Copy failed. Please select the text and copy it manually') }
  }

  const ta = 'w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 resize-none text-sm'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 py-8 px-5">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">📝 AI Weekly Report Generator</h1>
          <p className="text-white/60">Enter your key updates and generate a well-structured weekly report in one click</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4">
          <div>
            <div className="text-white/60 text-sm mb-1">This week's work items <span className="text-red-400">*</span> (one per line)</div>
            <textarea value={done} onChange={e => setDone(e.target.value)} rows={4} className={ta}
              placeholder={'Completed the user module and integration testing\nImproved homepage load speed by 30%\nDrafted the Q3 operations plan'} />
          </div>
          <div>
            <div className="text-white/40 text-xs mb-1">Next week's plan (optional, one per line)</div>
            <textarea value={plan} onChange={e => setPlan(e.target.value)} rows={2} className={ta} placeholder={'Launch the user module with a gradual rollout\nMove the operations plan through review'} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="text-white/40 text-xs mb-1">Issues & risks (optional)</div>
              <textarea value={risk} onChange={e => setRisk(e.target.value)} rows={2} className={ta} placeholder={'Third-party API is unstable; contacted the vendor'} />
            </div>
            <div>
              <div className="text-white/40 text-xs mb-1">Report author (optional)</div>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm" placeholder="Jane Doe · Engineering" />
            </div>
          </div>
          <button onClick={generate} className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl hover:opacity-90">⚡ Generate Report</button>
        </div>

        {result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-white font-bold">✅ Report Draft</span>
              <button onClick={copy} className={`px-4 py-1.5 rounded-lg text-sm font-medium ${copied ? 'bg-green-500 text-white' : 'bg-emerald-500 text-white hover:bg-emerald-600'}`}>{copied ? '✓ Copied' : '📋 Copy'}</button>
            </div>
            <pre className="whitespace-pre-wrap text-white/80 text-sm bg-black/30 rounded-xl p-4 leading-relaxed">{result}</pre>
            <p className="text-white/30 text-xs mt-3">Add specific metrics and results before submitting</p>
          </div>
        )}

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="AI Weekly Report Generator - Work Reports in One Click" url="/weekly-report" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">Tips for a great weekly report</h2>
          <p>Describe your work as <strong className="text-white/80">results + metrics + impact</strong>, not a list of activities. For example, turn "did some optimization" into "cut homepage load time by 30% and bounce rate by 5%". Make next week's plan measurable, and pair every issue or risk with your mitigation plan.</p>
        </div>

        <RelatedTools category="weekly-report" />
      </div>
    </div>
  )
}