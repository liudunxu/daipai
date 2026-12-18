'use client'

import { useState } from 'react'

function shortName(model) {
  return String(model || '').split('/')[1]?.split(':')[0] || model
}

function percent(value) {
  return typeof value === 'number' ? `${Math.round(value * 100)}%` : '—'
}

function topProbabilities(model) {
  return Object.entries(model.probabilities || {})
    .map(([index, value]) => [Number(index), value])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
}

export default function DecisionPuzzle({ puzzle, squareNames }) {
  const [picked, setPicked] = useState(null)
  const { board, best, toMove, kind, models = [], skipped } = puzzle
  const answered = picked !== null
  const votes = {}
  for (const model of models) {
    if (typeof model.index === 'number') (votes[model.index] ||= []).push(model)
  }
  const prompt = kind === 'win'
    ? `${toMove} can win right now.`
    : kind === 'block'
      ? `O threatens to win next move, so ${toMove} must block.`
      : `${toMove} to move.`

  return (
    <div className="grid md:grid-cols-2 gap-6 items-start">
      <div>
        <p className="text-white/70 text-sm mb-3 text-center">{prompt}</p>
        <div className="grid grid-cols-3 gap-2 w-full max-w-[280px] mx-auto">
          {board.map((cell, index) => {
            const isBest = answered && index === best
            const isPicked = picked === index
            const squareVotes = answered ? votes[index] || [] : []
            const tone = cell
              ? 'bg-white/10 border-white/10 text-white'
              : isBest
                ? 'bg-emerald-500/30 border-emerald-400 text-white'
                : isPicked
                  ? 'bg-rose-500/30 border-rose-400 text-white'
                  : answered
                    ? 'bg-white/5 border-white/10 text-white/30'
                    : 'bg-white/5 border-white/20 text-white/40 hover:bg-white/15'
            return (
              <button
                key={index}
                type="button"
                disabled={Boolean(cell) || answered}
                onClick={() => setPicked(index)}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center text-3xl font-black border transition-colors disabled:cursor-default ${tone}`}
                aria-label={squareNames[index]}
              >
                <span>{cell || (isBest ? toMove : '')}</span>
                {squareVotes.length > 0 && (
                  <span className="text-[10px] font-medium text-white/70 mt-1 leading-none text-center px-1">
                    {squareVotes.map(model => shortName(model.model)).join(', ')}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div className="text-center text-white/60 text-sm mt-4 min-h-5">
          {!answered
            ? `Pick a square for ${toMove} to reveal the answer and model votes.`
            : picked === best
              ? 'You found the best move.'
              : `The best move is ${squareNames[best]}.`}
        </div>
        {answered && (
          <div className="text-center mt-3">
            <button type="button" onClick={() => setPicked(null)} className="text-sm text-indigo-300 hover:text-indigo-200">
              Try again
            </button>
          </div>
        )}
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 min-h-[260px]">
        <h2 className="text-white font-bold mb-3">How the decision models voted</h2>
        {!answered ? (
          <p className="text-white/60 text-sm">Make your pick first. The answer and model probability distributions will appear here.</p>
        ) : models.length === 0 ? (
          <p className="text-white/60 text-sm">
            {skipped === 'quota-reserve'
              ? 'Model votes were skipped today to preserve the shared free quota for article generation. You can still solve the puzzle above.'
              : 'Today\'s model votes have not been generated yet. The daily job runs at 06:30 UTC; you can still solve the puzzle above.'}
          </p>
        ) : (
          <ul className="space-y-5">
            {models.map(model => (
              <li key={model.model}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white font-medium break-all">{shortName(model.model)}</span>
                  {typeof model.index === 'number' && (
                    <span className={model.correct ? 'text-emerald-400 shrink-0' : 'text-rose-400 shrink-0'}>
                      {model.correct ? 'Best move' : 'Missed'}
                    </span>
                  )}
                </div>
                {typeof model.index === 'number' ? (
                  <>
                    <p className="text-white/60 text-xs mt-1">
                      Chose {squareNames[model.index]} · confidence {percent(model.confidence)} · {model.latencyMs} ms
                    </p>
                    <div className="mt-2 space-y-1">
                      {topProbabilities(model).map(([index, probability]) => (
                        <div key={index} className="flex items-center gap-2 text-xs">
                          <span className="w-28 text-white/60 truncate">{squareNames[index]}</span>
                          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-400" style={{ width: `${Math.round(probability * 100)}%` }} />
                          </div>
                          <span className="w-10 text-right text-white/70">{percent(probability)}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-white/50 text-xs mt-1">No answer was returned for today&apos;s puzzle.</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
