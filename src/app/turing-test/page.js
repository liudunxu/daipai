'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

// Each round has two texts: one AI-style (polished/formulaic), one human (casual/specific/emotional).
// aiIs marks which one is AI-style. Texts are fun examples, not generated live.
const ROUNDS = [
  { topic: 'Describe a trip', aiIs: 'A',
    A: 'This trip offered a profound appreciation of natural beauty and cultural charm. The itinerary was well-paced and enriching, featuring majestic mountains and quaint historic streets — a truly memorable experience.',
    B: 'Dead tired but SO worth it. Hiked for four hours, legs shaking like jelly, and the instant noodles at the summit were honestly the best meal of my life.' },
  { topic: 'Review a movie', aiIs: 'B',
    A: 'Almost fell asleep in the first half, then cried my eyes out in the second. Director, you owe me a box of tissues.',
    B: 'The film features a coherent narrative structure, mature audiovisual language, and commendable performances. Overall, it is a well-executed commercial genre film.' },
  { topic: 'Recommend a restaurant', aiIs: 'A',
    A: 'This restaurant offers an elegant atmosphere, attentive service, and consistently well-prepared dishes at a reasonable price. It is well suited for casual gatherings with friends or family dining.',
    B: 'Hidden deep in an alley. The owner is grumpy as hell but the braised pork is unreal, and they sell out if you come late. Took me three tries to finally get a table.' },
  { topic: 'Working overtime', aiIs: 'B',
    A: 'Worked till 10 again and missed the last train. Now I have to tape receipts to a form to get my cab reimbursed. What am I even doing with my life.',
    B: 'Overtime is relatively common in the modern workplace. It is advisable to manage time effectively, improve efficiency, and maintain a healthy balance between work and rest.' },
  { topic: 'Life with a cat', aiIs: 'A',
    A: 'Cats provide emotional companionship and can help relieve stress. They require regular feeding, litter box maintenance, and attention to their health — a choice that combines responsibility with joy.',
    B: 'My cat walks across my face at 4am, but then I watch him sleep and think it\'s all worth it. Is something wrong with me.' },
  { topic: 'The impact of AI', aiIs: 'B',
    A: 'Honestly I\'m a little scared — AI produces in one second what takes me hours to design. But I also secretly use it to slack off, so... I can\'t even be mad.',
    B: 'Artificial intelligence is profoundly transforming how we work and live. We should actively embrace this technological shift while remaining mindful of the ethical and employment challenges it brings.' },
]

export default function TuringTest() {
  const [step, setStep] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [picked, setPicked] = useState(null)
  const [done, setDone] = useState(false)

  const round = ROUNDS[step]

  const pick = (choice) => {
    if (picked) return
    setPicked(choice)
    if (choice === round.aiIs) setCorrect(c => c + 1)
  }

  const next = () => {
    if (step + 1 >= ROUNDS.length) {
      setDone(true)
    } else {
      setStep(step + 1)
      setPicked(null)
    }
  }

  const restart = () => { setStep(0); setCorrect(0); setPicked(null); setDone(false) }

  const verdict = correct >= 5 ? '🕵️ Eagle eyes — no AI slips past you'
    : correct >= 3 ? '👀 Decent radar, but AI is getting better at faking it'
    : '🤖 Like most people, you can\'t tell anymore'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 py-8 px-5">
      <div className="max-w-xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🕵️ Turing Test Challenge</h1>
          <p className="text-white/60">Which paragraph sounds more like AI? Test your radar</p>
        </header>

        {!done ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex justify-between text-white/40 text-xs mb-4">
              <span>Round {step + 1} of {ROUNDS.length} · {round.topic}</span>
              <span>Correct: {correct}</span>
            </div>
            {['A', 'B'].map(k => {
              const isAI = round.aiIs === k
              const isPicked = picked === k
              let cls = 'bg-white/10 hover:bg-white/20 border-white/10'
              if (picked) {
                cls = isAI ? 'bg-green-500/20 border-green-500/40' : (isPicked ? 'bg-red-500/20 border-red-500/40' : 'bg-white/5 border-white/10 opacity-60')
              }
              return (
                <button key={k} onClick={() => pick(k)} disabled={!!picked}
                  className={`w-full text-left p-4 rounded-xl border mb-3 transition-colors ${cls}`}>
                  <div className="text-white/40 text-xs mb-1">Paragraph {k}{picked && isAI ? ' · 🤖 AI style' : ''}</div>
                  <p className="text-white text-sm leading-relaxed">{round[k]}</p>
                </button>
              )
            })}
            {picked && (
              <div className="text-center mt-2">
                <p className={`text-sm mb-3 ${picked === round.aiIs ? 'text-green-400' : 'text-red-400'}`}>
                  {picked === round.aiIs ? '✅ Correct!' : '❌ That one was the AI'}
                </p>
                <button onClick={next} className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-full">
                  {step + 1 >= ROUNDS.length ? 'See Results' : 'Next Round'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-6 text-center">
            <div className="text-white/60 text-sm mb-2">You got</div>
            <div className="text-5xl font-black text-emerald-400 mb-2">{correct} / {ROUNDS.length}</div>
            <div className="text-white font-bold mb-4">{verdict}</div>
            <button onClick={restart} className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm">Play Again</button>
            <p className="text-white/30 text-xs mt-4">Fun sample texts — for entertainment only</p>
          </div>
        )}

        <AdBanner className="mb-6" />

        {done && (
          <div className="mb-6">
            <ShareButtons title={`I got ${correct}/${ROUNDS.length} on the Turing Test! Can you tell AI from human?`} url="/turing-test" />
          </div>
        )}

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How do you spot AI writing?</h2>
          <p>AI text tends to be <strong className="text-white/80">polished, comprehensive, and formulaic</strong>; human writing is more casual, with specific details and real emotion. But as models improve, the line keeps blurring — which is exactly what the Turing Test is about.</p>
        </div>

        <RelatedTools category="turing-test" />
      </div>
    </div>
  )
}