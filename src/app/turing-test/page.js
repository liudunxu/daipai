'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

// 每轮两段文字：一段偏 AI 风格（工整/模板化），一段偏人类（口语/细节/情绪）。
// aiIs 指明哪段是 AI 风格。文本为趣味示例，非实时生成。
const ROUNDS = [
  { topic: '描述一次旅行', aiIs: 'A',
    A: '这次旅行让我深刻体会到自然之美与人文之韵。行程紧凑而充实，既有壮丽的山川，也有古朴的街巷，令人流连忘返。',
    B: '累死了但值！爬了四个小时山，腿都在抖，结果山顶那碗泡面是我这辈子吃过最香的。' },
  { topic: '评价一部电影', aiIs: 'B',
    A: '前面差点睡着，后面哭成狗。导演你赔我纸巾。',
    B: '影片叙事结构完整，视听语言成熟，演员表演可圈可点，整体是一部完成度较高的商业类型片。' },
  { topic: '推荐一家餐厅', aiIs: 'A',
    A: '该餐厅环境优雅，服务周到，菜品口味稳定，性价比适中，适合朋友小聚或家庭用餐。',
    B: '藏在巷子深处，老板脾气臭但红烧肉绝了，去晚了还卖完，我排了三次才吃上。' },
  { topic: '谈论加班', aiIs: 'B',
    A: '又加班到十点，地铁都没了。打车报销还要贴票，我图啥啊。',
    B: '加班在现代职场中较为普遍，建议合理安排时间，提升效率，同时注重劳逸结合与身心健康。' },
  { topic: '描述养猫', aiIs: 'A',
    A: '养猫能带来情感陪伴，缓解压力。需定期喂食、清理猫砂并关注健康，是一种责任与乐趣并存的选择。',
    B: '我家猫主子凌晨四点踩我脸，但看它睡着的样子我又觉得一切都值了，我是不是有病。' },
  { topic: '谈论 AI 的影响', aiIs: 'B',
    A: '说实话我有点慌，我做的图 AI 一秒就出，但我又偷偷用它偷懒，真香。',
    B: '人工智能正深刻改变生产与生活方式，我们应积极拥抱技术变革，同时关注其带来的伦理与就业挑战。' },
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

  const verdict = correct >= 5 ? '🕵️ 火眼金睛，AI 逃不过你的眼'
    : correct >= 3 ? '👀 有点感觉，但 AI 越来越会装了'
    : '🤖 你和大多数人一样，已经分不清了'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 py-8 px-5">
      <div className="max-w-xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🕵️ 图灵测试挑战</h1>
          <p className="text-white/60">哪段更有「AI 味」？测测你的辨识度</p>
        </header>

        {!done ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex justify-between text-white/40 text-xs mb-4">
              <span>第 {step + 1} / {ROUNDS.length} 轮 · {round.topic}</span>
              <span>已答对 {correct}</span>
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
                  <div className="text-white/40 text-xs mb-1">段落 {k}{picked && isAI ? ' · 🤖 AI 风格' : ''}</div>
                  <p className="text-white text-sm leading-relaxed">{round[k]}</p>
                </button>
              )
            })}
            {picked && (
              <div className="text-center mt-2">
                <p className={`text-sm mb-3 ${picked === round.aiIs ? 'text-green-400' : 'text-red-400'}`}>
                  {picked === round.aiIs ? '✅ 答对了！' : '❌ 那段才是 AI 风格'}
                </p>
                <button onClick={next} className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-full">
                  {step + 1 >= ROUNDS.length ? '查看结果' : '下一轮'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-6 text-center">
            <div className="text-white/60 text-sm mb-2">你答对了</div>
            <div className="text-5xl font-black text-emerald-400 mb-2">{correct} / {ROUNDS.length}</div>
            <div className="text-white font-bold mb-4">{verdict}</div>
            <button onClick={restart} className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm">再玩一次</button>
            <p className="text-white/30 text-xs mt-4">文本为趣味示例，仅供娱乐</p>
          </div>
        )}

        <AdBanner className="mb-6" />

        {done && (
          <div className="mb-6">
            <ShareButtons title={`图灵测试我答对 ${correct}/${ROUNDS.length}！你能分辨AI和人类吗`} url="/turing-test" />
          </div>
        )}

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">怎么识别「AI 味」？</h2>
          <p>AI 文本往往<strong className="text-white/80">工整、面面俱到、偏模板化</strong>；人类表达更口语、有具体细节和真实情绪。但随着模型进步，界限正越来越模糊——这也正是图灵测试的意义。</p>
        </div>

        <RelatedTools category="turing-test" />
      </div>
    </div>
  )
}
