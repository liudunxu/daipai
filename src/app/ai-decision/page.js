import Link from 'next/link'
import { redis, isRedisConfigured } from '../../lib/redis'
import { generatePuzzle, loadPuzzle, loadRecentPuzzles, SQUARE_NAMES, todayUtc } from '../../lib/decisionPuzzle'
import DecisionPuzzle from '../../components/DecisionPuzzle'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

export const dynamic = 'force-dynamic'

function buildScoreboard(history) {
  const scores = {}
  for (const record of history) {
    for (const model of record.models || []) {
      if (typeof model.index !== 'number') continue
      const score = scores[model.model] ||= { model: model.model, correct: 0, total: 0 }
      score.total++
      if (model.correct) score.correct++
    }
  }
  return Object.values(scores).sort((a, b) => b.correct / b.total - a.correct / a.total)
}

export default async function AiDecisionPage({ searchParams }) {
  const today = todayUtc()
  const requested = typeof searchParams?.date === 'string' ? searchParams.date : ''
  const date = /^\d{4}-\d{2}-\d{2}$/.test(requested) ? requested : today
  const [stored, history] = await Promise.all([
    isRedisConfigured ? loadPuzzle(redis, date) : null,
    isRedisConfigured ? loadRecentPuzzles(redis, today) : [],
  ])
  const puzzle = stored?.board ? stored : { ...generatePuzzle(date), models: [], skipped: 'not-generated' }
  const scoreboard = buildScoreboard(history)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-8 px-5">
      <main className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <p className="text-indigo-300 text-sm font-medium mb-2">{date} · X to move</p>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">Daily AI Decision Puzzle</h1>
          <p className="text-white/60 max-w-2xl mx-auto">A new tic-tac-toe position every day. Pick the best move, then see whether AI decision models agree and how confident they are.</p>
        </header>

        <section className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-7 mb-6">
          <DecisionPuzzle puzzle={puzzle} squareNames={SQUARE_NAMES} />
        </section>

        <AdBanner className="mb-6" />

        <section className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-white/60 text-sm leading-relaxed">
            <h2 className="text-white text-lg font-bold mb-3">What is a decision model?</h2>
            <p className="mb-3">A decision model returns a typed judgment, such as a choice or a score, instead of writing a conversational answer. It also reports probabilities, making uncertainty visible.</p>
            <p>This page sends the same board to two free decision models once per day. A minimax solver checks every possible continuation to establish the best move. Model calls happen on the server, so playing never exposes an API key.</p>
            <a href="https://openrouter.ai/docs/guides/features/decisions" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-indigo-300 hover:text-indigo-200">Read the Decisions API guide →</a>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-white text-lg font-bold mb-3">14-day model scoreboard</h2>
            {scoreboard.length === 0 ? (
              <p className="text-white/50 text-sm">Scores will appear after the first daily results are stored.</p>
            ) : (
              <div className="space-y-3">
                {scoreboard.map(score => (
                  <div key={score.model} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-white/70 break-all">{score.model.split('/')[1]?.split(':')[0] || score.model}</span>
                    <span className="text-white shrink-0">{score.correct} / {score.total} best moves</span>
                  </div>
                ))}
              </div>
            )}
            {history.length > 0 && (
              <div className="mt-5 pt-4 border-t border-white/10">
                <h3 className="text-white/70 text-xs font-bold uppercase tracking-wide mb-2">Recent puzzles</h3>
                <div className="flex flex-wrap gap-2">
                  {history.map(record => (
                    <Link key={record.date} href={`/ai-decision?date=${record.date}`} className={`text-xs px-2.5 py-1 rounded-full ${record.date === date ? 'bg-indigo-500 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}>
                      {record.date.slice(5)}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <ShareButtons title="Can you find the best move before the AI decision models?" url="/ai-decision" />
        <RelatedTools category="ai-decision" />
      </main>
    </div>
  )
}
