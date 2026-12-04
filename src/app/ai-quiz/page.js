'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

// 每题选项分值越高 = 越容易被 AI 替代
const QUESTIONS = [
  { q: '你的工作重复性如何？', opts: [['很高，大量重复', 3], ['中等', 2], ['较低', 1], ['几乎没有重复', 0]] },
  { q: '工作是否依赖固定规则和流程？', opts: [['完全是', 3], ['大部分是', 2], ['部分是', 1], ['很少', 0]] },
  { q: '需要创造性 / 原创思维吗？', opts: [['几乎不需要', 3], ['偶尔需要', 2], ['经常需要', 1], ['核心就是创造', 0]] },
  { q: '需要深度人际沟通 / 共情吗？', opts: [['几乎不需要', 3], ['偶尔', 2], ['经常', 1], ['这是核心', 0]] },
  { q: '需要在复杂 / 不可预测的物理环境操作吗？', opts: [['不需要', 3], ['偶尔', 2], ['经常', 1], ['这是核心', 0]] },
  { q: '工作内容能否被清晰写成标准流程？', opts: [['完全可以', 3], ['大部分可以', 2], ['部分可以', 1], ['很难', 0]] },
  { q: '需要应对突发 / 未知情境并临场决策吗？', opts: [['几乎不需要', 3], ['偶尔', 2], ['经常', 1], ['这是核心', 0]] },
  { q: '你的产出主要是信息处理（文字/数据/代码）吗？', opts: [['完全是', 3], ['大部分是', 2], ['部分是', 1], ['不是', 0]] },
]

function tier(pct) {
  if (pct <= 30) return { label: '低风险', color: 'text-green-400', emoji: '🛡️', advice: 'AI 更像是你的工具而非替代者。善用 AI 放大你的创造力与人际优势，会更上一层楼。' }
  if (pct <= 55) return { label: '中低风险', color: 'text-cyan-400', emoji: '🌤️', advice: '部分任务会被 AI 辅助或接管。主动把 AI 纳入工作流，聚焦更高价值的判断与创意环节。' }
  if (pct <= 75) return { label: '中高风险', color: 'text-orange-400', emoji: '⚠️', advice: '较多任务可被自动化。建议尽早学习 AI 工具、向创意 / 决策 / 人际方向转型，抢占先机。' }
  return { label: '高风险', color: 'text-red-400', emoji: '🔥', advice: '岗位高度可替代。别慌——现在就拥抱 AI、重塑技能，把「被替代」变成「驾驭 AI」的机会。' }
}

export default function AiQuiz() {
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const max = QUESTIONS.length * 3
  const pct = Math.round((score / max) * 100)
  const t = tier(pct)

  const choose = (val) => {
    const next = score + val
    if (step + 1 >= QUESTIONS.length) {
      setScore(next)
      setDone(true)
    } else {
      setScore(next)
      setStep(step + 1)
    }
  }

  const restart = () => { setStep(0); setScore(0); setDone(false) }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🧪 AI 替代指数测试</h1>
          <p className="text-white/60">8 道题，测测你的工作被 AI 取代的概率</p>
        </header>

        {!done ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex justify-between text-white/40 text-xs mb-3">
              <span>第 {step + 1} / {QUESTIONS.length} 题</span>
              <span>{Math.round((step / QUESTIONS.length) * 100)}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full mb-6 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
            </div>
            <h2 className="text-white font-bold text-lg mb-5">{QUESTIONS[step].q}</h2>
            <div className="space-y-3">
              {QUESTIONS[step].opts.map(([label, val]) => (
                <button
                  key={label}
                  onClick={() => choose(val)}
                  className="w-full text-left px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-white transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-6 text-center">
            <div className="text-white/60 text-sm mb-2">你的 AI 替代指数</div>
            <div className={`text-6xl font-black mb-2 ${t.color}`}>{pct}%</div>
            <div className={`text-xl font-bold mb-4 ${t.color}`}>{t.emoji} {t.label}</div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">{t.advice}</p>
            <button onClick={restart} className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm">
              再测一次
            </button>
            <p className="text-white/30 text-xs mt-4">仅供娱乐与启发思考，不构成职业建议</p>
          </div>
        )}

        <AdBanner className="mb-6" />

        {done && (
          <div className="mb-6">
            <ShareButtons title={`我的AI替代指数是 ${pct}%（${t.label}）！来测测你的`} url="/ai-quiz" />
          </div>
        )}

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">AI 时代，什么能力更值钱？</h2>
          <p>重复、规则化、可被清晰描述的工作最容易被 AI 自动化；而<strong className="text-white/80">创造力、深度共情、复杂物理操作、临场决策</strong>现阶段更难被替代。与其担心被取代，不如把 AI 当成杠杆，放大你不可替代的部分。</p>
        </div>

        <RelatedTools category="ai-quiz" />
      </div>
    </div>
  )
}
