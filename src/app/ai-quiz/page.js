'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

// Higher option score = more likely to be replaced by AI
const QUESTIONS = [
  { q: 'How repetitive is your work?', opts: [['Very — the same tasks over and over', 3], ['Somewhat repetitive', 2], ['Not very repetitive', 1], ['Almost no repetition', 0]] },
  { q: 'Does your work follow fixed rules and procedures?', opts: [['Completely', 3], ['Mostly', 2], ['Partly', 1], ['Rarely', 0]] },
  { q: 'Does your job require creativity or original thinking?', opts: [['Almost never', 3], ['Occasionally', 2], ['Often', 1], ['Creativity is the core', 0]] },
  { q: 'Does it require deep communication or empathy with people?', opts: [['Almost never', 3], ['Occasionally', 2], ['Often', 1], ['The core of my job', 0]] },
  { q: 'Do you work in complex or unpredictable physical environments?', opts: [['Never', 3], ['Occasionally', 2], ['Often', 1], ['The core of my job', 0]] },
  { q: 'Can your work be written down as a clear, standard procedure?', opts: [['Completely', 3], ['Mostly', 2], ['Partly', 1], ['Hardly at all', 0]] },
  { q: 'Do you handle unexpected situations and make decisions on the fly?', opts: [['Almost never', 3], ['Occasionally', 2], ['Often', 1], ['The core of my job', 0]] },
  { q: 'Is your output mainly information processing (text, data, or code)?', opts: [['Entirely', 3], ['Mostly', 2], ['Partly', 1], ['Not at all', 0]] },
]

function tier(pct) {
  if (pct <= 30) return { label: 'Low Risk', color: 'text-green-400', emoji: '🛡️', advice: 'AI is more of a tool for you than a replacement. Use it to amplify your creativity and people skills, and you\'ll go even further.' }
  if (pct <= 55) return { label: 'Low-Moderate Risk', color: 'text-cyan-400', emoji: '🌤️', advice: 'Some of your tasks will be assisted or taken over by AI. Bring AI into your workflow proactively and focus on higher-value judgment and creative work.' }
  if (pct <= 75) return { label: 'Moderate-High Risk', color: 'text-orange-400', emoji: '⚠️', advice: 'A large share of your tasks can be automated. Learn AI tools early and shift toward creative, decision-making, or people-focused work to stay ahead.' }
  return { label: 'High Risk', color: 'text-red-400', emoji: '🔥', advice: 'Your role is highly replaceable. Don\'t panic — embrace AI now, reskill, and turn "being replaced" into a chance to master AI.' }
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
          <h1 className="text-3xl font-black text-white mb-2">🧪 AI Replacement Index Quiz</h1>
          <p className="text-white/60">8 questions to find out how likely AI is to replace your job</p>
        </header>

        {!done ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex justify-between text-white/40 text-xs mb-3">
              <span>Question {step + 1} of {QUESTIONS.length}</span>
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
            <div className="text-white/60 text-sm mb-2">Your AI Replacement Index</div>
            <div className={`text-6xl font-black mb-2 ${t.color}`}>{pct}%</div>
            <div className={`text-xl font-bold mb-4 ${t.color}`}>{t.emoji} {t.label}</div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">{t.advice}</p>
            <button onClick={restart} className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm">
              Take the Quiz Again
            </button>
            <p className="text-white/30 text-xs mt-4">For entertainment and reflection only — not career advice</p>
          </div>
        )}

        <AdBanner className="mb-6" />

        {done && (
          <div className="mb-6">
            <ShareButtons title={`My AI Replacement Index is ${pct}% (${t.label})! Take the quiz and find yours`} url="/ai-quiz" />
          </div>
        )}

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">Which skills are worth more in the AI era?</h2>
          <p>Repetitive, rule-based work that can be clearly described is the easiest for AI to automate. <strong className="text-white/80">Creativity, deep empathy, complex physical work, and on-the-spot decisions</strong> are much harder to replace for now. Instead of worrying about being replaced, treat AI as leverage to amplify the parts of you that are irreplaceable.</p>
        </div>

        <RelatedTools category="ai-quiz" />
      </div>
    </div>
  )
}