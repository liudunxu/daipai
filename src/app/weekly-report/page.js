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
  out.push(`# 工作周报（${fmt(start)} - ${fmt(now)}）`)
  if (name.trim()) out.push(`汇报人：${name.trim()}`)
  out.push('', '## 一、本周工作总结')
  if (done.length) done.forEach((d, i) => out.push(`${i + 1}. ${d}`))
  else out.push('（请填写本周工作要点）')
  out.push('', '## 二、下周工作计划')
  if (plan.length) plan.forEach((p, i) => out.push(`${i + 1}. ${p}`))
  else out.push('1. 持续推进本周未尽事项，确保按期交付')
  out.push('', '## 三、问题与风险')
  if (risk.length) risk.forEach(r => out.push(`- ${r}`))
  else out.push('- 暂无重大风险')
  out.push('', '## 四、需要的支持')
  out.push('- （如需跨部门协作 / 资源支持，请在此补充）')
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
    if (!done.trim()) { alert('请至少填写一条本周工作要点'); return }
    setResult(buildReport(lines(done), lines(plan), lines(risk), name))
    setCopied(false)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000) }
    catch { alert('复制失败，请手动选择复制') }
  }

  const ta = 'w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 resize-none text-sm'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 py-8 px-5">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">📝 AI 周报生成器</h1>
          <p className="text-white/60">填工作要点，一键生成结构清晰的周报</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4">
          <div>
            <div className="text-white/60 text-sm mb-1">本周工作要点 <span className="text-red-400">*</span>（每行一条）</div>
            <textarea value={done} onChange={e => setDone(e.target.value)} rows={4} className={ta}
              placeholder={'完成用户模块开发并联调\n优化首页加载速度提升 30%\n输出 Q3 运营方案初稿'} />
          </div>
          <div>
            <div className="text-white/40 text-xs mb-1">下周计划（可选，每行一条）</div>
            <textarea value={plan} onChange={e => setPlan(e.target.value)} rows={2} className={ta} placeholder={'上线用户模块并灰度\n推进运营方案评审'} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="text-white/40 text-xs mb-1">问题与风险（可选）</div>
              <textarea value={risk} onChange={e => setRisk(e.target.value)} rows={2} className={ta} placeholder={'第三方接口不稳定，已联系供应商'} />
            </div>
            <div>
              <div className="text-white/40 text-xs mb-1">汇报人（可选）</div>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm" placeholder="张三 · 研发部" />
            </div>
          </div>
          <button onClick={generate} className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl hover:opacity-90">⚡ 生成周报</button>
        </div>

        {result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-white font-bold">✅ 周报草稿</span>
              <button onClick={copy} className={`px-4 py-1.5 rounded-lg text-sm font-medium ${copied ? 'bg-green-500 text-white' : 'bg-emerald-500 text-white hover:bg-emerald-600'}`}>{copied ? '✓ 已复制' : '📋 复制'}</button>
            </div>
            <pre className="whitespace-pre-wrap text-white/80 text-sm bg-black/30 rounded-xl p-4 leading-relaxed">{result}</pre>
            <p className="text-white/30 text-xs mt-3">建议补充具体数据/成果后提交</p>
          </div>
        )}

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="AI周报生成器 - 一键生成工作周报" url="/weekly-report" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">写好周报的小技巧</h2>
          <p>用「<strong className="text-white/80">成果 + 数据 + 价值</strong>」描述工作，而不是罗列动作。比如把"做了优化"写成"首页加载提速 30%，跳出率下降 5%"。下周计划要可衡量，问题风险附上你的应对思路。</p>
        </div>

        <RelatedTools category="weekly-report" />
      </div>
    </div>
  )
}
