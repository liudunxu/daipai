'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function winner(b) {
  for (const [a, c, d] of LINES) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]
  }
  return b.every(Boolean) ? 'draw' : null
}

// Minimax: AI = O, player = X, AI is unbeatable
function minimax(b, isAI) {
  const w = winner(b)
  if (w === 'O') return { score: 1 }
  if (w === 'X') return { score: -1 }
  if (w === 'draw') return { score: 0 }

  let best = isAI ? { score: -Infinity } : { score: Infinity }
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue
    b[i] = isAI ? 'O' : 'X'
    const { score } = minimax(b, !isAI)
    b[i] = null
    if (isAI ? score > best.score : score < best.score) best = { score, index: i }
  }
  return best
}

export default function AiTictactoe() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [thinking, setThinking] = useState(false)
  const [record, setRecord] = useState({ win: 0, lose: 0, draw: 0 })

  const result = winner(board)

  const aiMove = (b) => {
    const { index } = minimax([...b], true)
    if (index === undefined) return b
    const next = [...b]
    next[index] = 'O'
    return next
  }

  const play = (i) => {
    if (board[i] || result || thinking) return
    const afterPlayer = [...board]
    afterPlayer[i] = 'X'
    if (winner(afterPlayer)) {
      setBoard(afterPlayer)
      setRecord(r => ({ ...r, win: r.win + 1 }))
      return
    }
    setThinking(true)
    setBoard(afterPlayer)
    setTimeout(() => {
      const afterAI = aiMove(afterPlayer)
      setBoard(afterAI)
      setThinking(false)
      const w = winner(afterAI)
      if (w === 'O') setRecord(r => ({ ...r, lose: r.lose + 1 }))
      else if (w === 'draw') setRecord(r => ({ ...r, draw: r.draw + 1 }))
    }, 300)
  }

  const reset = () => setBoard(Array(9).fill(null))

  const status = result === 'X' ? '🎉 You won?! Impossible…'
    : result === 'O' ? '🤖 AI wins'
    : result === 'draw' ? '🤝 Draw! You played perfectly'
    : thinking ? '🤖 AI is thinking…' : 'Your turn (X)'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 py-8 px-5">
      <div className="max-w-xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">⭕ AI Tic-Tac-Toe</h1>
          <p className="text-white/60">Your opponent is a minimax AI — theoretically unbeatable. Can you force a draw?</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
          <div className="text-center text-white font-bold mb-4">{status}</div>
          <div className="grid grid-cols-3 gap-2 max-w-[280px] mx-auto">
            {board.map((cell, i) => (
              <button
                key={i}
                onClick={() => play(i)}
                disabled={!!cell || !!result || thinking}
                className="aspect-square bg-white/10 hover:bg-white/20 rounded-xl text-4xl font-black flex items-center justify-center transition-colors disabled:cursor-default"
              >
                <span className={cell === 'X' ? 'text-cyan-400' : 'text-rose-400'}>{cell}</span>
              </button>
            ))}
          </div>
          <div className="flex justify-center gap-6 mt-5 text-sm text-white/60">
            <span>Wins {record.win}</span><span>Losses {record.lose}</span><span>Draws {record.draw}</span>
          </div>
          <button onClick={reset} className="mt-4 w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:opacity-90">
            Restart
          </button>
        </div>

        <AdBanner className="mb-6" />

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">Why is the AI unbeatable?</h2>
          <p>The AI uses the <strong className="text-white/80">minimax algorithm</strong>, recursively exploring every possible move while assuming you also play optimally, then picking the move that is best for itself. Tic-tac-toe has a tiny state space, so the AI can compute every outcome — when neither side makes a mistake, the game must end in a draw. It is a classic example of game theory and early artificial intelligence.</p>
        </div>

        <ShareButtons title="AI Tic-Tac-Toe - Beat the Unbeatable AI" url="/ai-tictactoe" />
        <RelatedTools category="ai-tictactoe" />
      </div>
    </div>
  )
}