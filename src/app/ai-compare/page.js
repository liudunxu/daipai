'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

const MODELS = [
  { id: 'chatgpt', name: 'ChatGPT', org: 'OpenAI', open: 'Closed source', cn: 'Good', free: 'Free tier',
    strengths: ['Strong all-rounder', 'Mature ecosystem & plugins', 'Multimodal'], best: ['General chat', 'Writing', 'Coding assistance'] },
  { id: 'claude', name: 'Claude', org: 'Anthropic', open: 'Closed source', cn: 'Good', free: 'Limited free tier',
    strengths: ['Long-text handling', 'Nuanced, natural writing', 'Strong coding'], best: ['Long-form writing', 'Coding', 'Deep analysis'] },
  { id: 'deepseek', name: 'DeepSeek', org: 'DeepSeek', open: 'Open source', cn: 'Excellent', free: 'Free tier',
    strengths: ['Strong reasoning & math', 'Excellent coding', 'Great value'], best: ['Coding', 'Logical reasoning', 'Math'] },
  { id: 'gemini', name: 'Gemini', org: 'Google', open: 'Closed source', cn: 'Good', free: 'Free tier',
    strengths: ['Multimodal', 'Ultra-long context', 'Search integration'], best: ['Multimodal tasks', 'Search-based Q&A', 'Long documents'] },
  { id: 'kimi', name: 'Kimi', org: 'Moonshot AI', open: 'Closed source', cn: 'Excellent', free: 'Free tier',
    strengths: ['Ultra-long context', 'Strong Chinese comprehension'], best: ['Long Chinese documents', 'Research summaries'] },
  { id: 'qwen', name: 'Qwen', org: 'Alibaba', open: 'Open source', cn: 'Excellent', free: 'Free tier',
    strengths: ['Excellent Chinese', 'Multimodal', 'Rich ecosystem'], best: ['Chinese use cases', 'E-commerce & office work'] },
  { id: 'ernie', name: 'ERNIE Bot', org: 'Baidu', open: 'Closed source', cn: 'Excellent', free: 'Free tier',
    strengths: ['Optimized for Chinese', 'Search integration'], best: ['Chinese Q&A', 'Information retrieval'] },
  { id: 'llama', name: 'Llama', org: 'Meta', open: 'Open source', cn: 'Fair', free: 'Free (open source)',
    strengths: ['Open source & self-hostable', 'Community ecosystem'], best: ['Self-hosted deployment', 'Research & fine-tuning'] },
]

const ROWS = [
  { key: 'org', label: 'Developer' },
  { key: 'open', label: 'Open Source' },
  { key: 'cn', label: 'Chinese Support' },
  { key: 'free', label: 'Free Tier' },
]

export default function AiCompare() {
  const [a, setA] = useState('chatgpt')
  const [b, setB] = useState('claude')
  const ma = MODELS.find(m => m.id === a)
  const mb = MODELS.find(m => m.id === b)

  const Select = ({ value, onChange, exclude }) => (
    <select value={value} onChange={e => onChange(e.target.value)}
      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white">
      {MODELS.filter(m => m.id !== exclude).map(m => (
        <option key={m.id} value={m.id} className="bg-slate-800">{m.name}</option>
      ))}
    </select>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-8 px-5">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">⚖️ AI Model Comparison</h1>
          <p className="text-white/60">Pick two models and see which one fits you better</p>
        </header>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <Select value={a} onChange={setA} exclude={b} />
          <Select value={b} onChange={setB} exclude={a} />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden mb-6">
          <div className="grid grid-cols-[72px_1fr_1fr] sm:grid-cols-3 bg-white/10 text-white font-bold text-center py-3">
            <div className="text-white/50 text-sm self-center">Category</div>
            <div>{ma.name}</div>
            <div>{mb.name}</div>
          </div>
          {ROWS.map(r => (
            <div key={r.key} className="grid grid-cols-[72px_1fr_1fr] sm:grid-cols-3 border-t border-white/5 text-center py-3 text-sm">
              <div className="text-white/40">{r.label}</div>
              <div className="text-white/80">{ma[r.key]}</div>
              <div className="text-white/80">{mb[r.key]}</div>
            </div>
          ))}
          <div className="grid grid-cols-[72px_1fr_1fr] sm:grid-cols-3 border-t border-white/5 py-3 text-sm">
            <div className="text-white/40 text-center">Strengths</div>
            <div className="text-white/80 px-2 text-center">{ma.strengths.join(', ')}</div>
            <div className="text-white/80 px-2 text-center">{mb.strengths.join(', ')}</div>
          </div>
          <div className="grid grid-cols-[72px_1fr_1fr] sm:grid-cols-3 border-t border-white/5 py-3 text-sm">
            <div className="text-white/40 text-center">Best For</div>
            <div className="text-cyan-300 px-2 text-center">{ma.best.join(', ')}</div>
            <div className="text-cyan-300 px-2 text-center">{mb.best.join(', ')}</div>
          </div>
        </div>

        <AdBanner className="mb-6" />

        <div className="mb-6">
          <ShareButtons title={`AI Model Comparison: ${ma.name} vs ${mb.name} — which one is right for you?`} url="/ai-compare" />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How to choose?</h2>
          <p>There is no absolute best — only the best fit: for <strong className="text-white/80">writing / long-form</strong>, choose Claude; for <strong className="text-white/80">coding / reasoning</strong>, DeepSeek or ChatGPT; for <strong className="text-white/80">long Chinese documents</strong>, Kimi or Qwen; for <strong className="text-white/80">multimodal</strong>, Gemini; for <strong className="text-white/80">self-hosting</strong>, Llama.</p>
          <p className="text-white/30 text-xs mt-3">⚠️ This page is a general reference. Model capabilities and policies change fast — always check the latest official documentation.</p>
        </div>

        <RelatedTools category="ai-compare" />
      </div>
    </div>
  )
}