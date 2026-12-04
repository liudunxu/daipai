'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

const MODELS = [
  { id: 'chatgpt', name: 'ChatGPT', org: 'OpenAI', open: '闭源', cn: '好', free: '有免费额度',
    strengths: ['综合能力强', '生态与插件完善', '多模态'], best: ['通用对话', '写作', '编程辅助'] },
  { id: 'claude', name: 'Claude', org: 'Anthropic', open: '闭源', cn: '好', free: '有限免费',
    strengths: ['长文本处理', '写作细腻自然', '代码能力突出'], best: ['长文写作', '代码', '深度分析'] },
  { id: 'deepseek', name: 'DeepSeek', org: '深度求索', open: '开源', cn: '优秀', free: '有免费额度',
    strengths: ['推理/数学强', '代码出色', '性价比高'], best: ['编程', '逻辑推理', '数学'] },
  { id: 'gemini', name: 'Gemini', org: 'Google', open: '闭源', cn: '好', free: '有免费额度',
    strengths: ['多模态', '超长上下文', '搜索整合'], best: ['多模态', '检索问答', '长文档'] },
  { id: 'kimi', name: 'Kimi', org: '月之暗面', open: '闭源', cn: '优秀', free: '有免费额度',
    strengths: ['超长上下文', '中文理解好'], best: ['中文长文档', '资料总结'] },
  { id: 'qwen', name: '通义千问', org: '阿里', open: '开源', cn: '优秀', free: '有免费额度',
    strengths: ['中文优秀', '多模态', '生态丰富'], best: ['中文场景', '电商/办公'] },
  { id: 'ernie', name: '文心一言', org: '百度', open: '闭源', cn: '优秀', free: '有免费额度',
    strengths: ['中文优化', '搜索结合'], best: ['中文问答', '检索'] },
  { id: 'llama', name: 'Llama', org: 'Meta', open: '开源', cn: '一般', free: '开源免费',
    strengths: ['开源可私有部署', '社区生态'], best: ['私有化部署', '研究微调'] },
]

const ROWS = [
  { key: 'org', label: '开发方' },
  { key: 'open', label: '开源情况' },
  { key: 'cn', label: '中文能力' },
  { key: 'free', label: '免费使用' },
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
          <h1 className="text-3xl font-black text-white mb-2">⚖️ AI 大模型对比</h1>
          <p className="text-white/60">选两个模型，看看哪个更适合你</p>
        </header>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <Select value={a} onChange={setA} exclude={b} />
          <Select value={b} onChange={setB} exclude={a} />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden mb-6">
          <div className="grid grid-cols-3 bg-white/10 text-white font-bold text-center py-3">
            <div className="text-white/50 text-sm self-center">对比项</div>
            <div>{ma.name}</div>
            <div>{mb.name}</div>
          </div>
          {ROWS.map(r => (
            <div key={r.key} className="grid grid-cols-3 border-t border-white/5 text-center py-3 text-sm">
              <div className="text-white/40">{r.label}</div>
              <div className="text-white/80">{ma[r.key]}</div>
              <div className="text-white/80">{mb[r.key]}</div>
            </div>
          ))}
          <div className="grid grid-cols-3 border-t border-white/5 py-3 text-sm">
            <div className="text-white/40 text-center">强项</div>
            <div className="text-white/80 px-2 text-center">{ma.strengths.join('、')}</div>
            <div className="text-white/80 px-2 text-center">{mb.strengths.join('、')}</div>
          </div>
          <div className="grid grid-cols-3 border-t border-white/5 py-3 text-sm">
            <div className="text-white/40 text-center">适合场景</div>
            <div className="text-cyan-300 px-2 text-center">{ma.best.join('、')}</div>
            <div className="text-cyan-300 px-2 text-center">{mb.best.join('、')}</div>
          </div>
        </div>

        <AdBanner className="mb-6" />

        <div className="mb-6">
          <ShareButtons title={`AI大模型对比：${ma.name} vs ${mb.name}，哪个更适合你？`} url="/ai-compare" />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">怎么选？</h2>
          <p>没有绝对最好，只有最合适：<strong className="text-white/80">写作/长文</strong>看 Claude，<strong className="text-white/80">编程/推理</strong>看 DeepSeek 或 ChatGPT，<strong className="text-white/80">中文长文档</strong>看 Kimi/通义，<strong className="text-white/80">多模态</strong>看 Gemini，<strong className="text-white/80">私有部署</strong>看 Llama。</p>
          <p className="text-white/30 text-xs mt-3">⚠️ 本页为一般性参考，模型能力与政策更新快，具体以各官方最新说明为准。</p>
        </div>

        <RelatedTools category="ai-compare" />
      </div>
    </div>
  )
}
