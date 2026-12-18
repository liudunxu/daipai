import { askDecisions, canSpendFreeQuota, getFreeQuota } from './decision.js'

export const DEFAULT_PUZZLE_MODELS = [
  'perplexity/pplx-decider-flash-v1.3:free',
  'nvidia/nemotron-3.5-decision-8b:free',
]
export const DEFAULT_PUZZLE_RESERVE = 20
export const SQUARE_NAMES = [
  'top-left', 'top-middle', 'top-right',
  'middle-left', 'center', 'middle-right',
  'bottom-left', 'bottom-middle', 'bottom-right',
]

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]
const PUZZLE_TTL_SECONDS = 90 * 24 * 3600

export function winner(board) {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]
  }
  return board.every(Boolean) ? 'draw' : null
}

function minimax(board, turn, depth) {
  const result = winner(board)
  if (result === 'X') return 10 - depth
  if (result === 'O') return depth - 10
  if (result === 'draw') return 0
  let best = turn === 'X' ? -Infinity : Infinity
  for (let index = 0; index < 9; index++) {
    if (board[index]) continue
    board[index] = turn
    const score = minimax(board, turn === 'X' ? 'O' : 'X', depth + 1)
    board[index] = null
    if (turn === 'X' ? score > best : score < best) best = score
  }
  return best
}

export function rankMoves(board, turn = 'X') {
  const moves = []
  for (let index = 0; index < 9; index++) {
    if (board[index]) continue
    const next = [...board]
    next[index] = turn
    moves.push({ index, score: minimax(next, turn === 'X' ? 'O' : 'X', 1) })
  }
  return moves.sort((a, b) => turn === 'X' ? b.score - a.score : a.score - b.score)
}

function hashString(value) {
  let hash = 2166136261
  for (let index = 0; index < value.length; index++) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function seededRandom(seed) {
  return () => {
    seed |= 0
    seed = seed + 0x6D2B79F5 | 0
    let value = Math.imul(seed ^ seed >>> 15, 1 | seed)
    value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value
    return ((value ^ value >>> 14) >>> 0) / 4294967296
  }
}

function winsImmediately(board, mark, index) {
  if (index !== undefined) {
    if (board[index]) return false
    const next = [...board]
    next[index] = mark
    return winner(next) === mark
  }
  return board.some((cell, cellIndex) => {
    if (cell) return false
    const next = [...board]
    next[cellIndex] = mark
    return winner(next) === mark
  })
}

export function generatePuzzle(date) {
  const random = seededRandom(hashString(`ai-decision-${date}`))
  for (let attempt = 0; attempt < 500; attempt++) {
    const board = Array(9).fill(null)
    let turn = 'X'
    const plies = 4 + Math.floor(random() * 3)
    for (let ply = 0; ply < plies; ply++) {
      const empty = board.map((cell, index) => cell ? -1 : index).filter(index => index >= 0)
      if (!empty.length) break
      board[empty[Math.floor(random() * empty.length)]] = turn
      turn = turn === 'X' ? 'O' : 'X'
      if (winner(board)) break
    }
    if (turn !== 'X' || winner(board) || board.filter(cell => !cell).length < 3) continue
    const ranked = rankMoves(board)
    if (ranked.length < 2 || ranked[0].score === ranked[1].score || ranked[0].score < 0) continue
    const best = ranked[0].index
    const kind = winsImmediately(board, 'X', best) ? 'win' : winsImmediately(board, 'O') ? 'block' : null
    if (!kind) continue
    return { date, board, toMove: 'X', best, kind, options: board.map((cell, index) => cell ? -1 : index).filter(index => index >= 0) }
  }
  return {
    date,
    board: ['X', 'X', null, 'O', 'O', null, null, null, null],
    toMove: 'X',
    best: 2,
    kind: 'win',
    options: [2, 5, 6, 7, 8],
  }
}

export function buildPuzzleQuestions(puzzle) {
  return {
    best_move: {
      type: 'choice',
      instructions: `It is ${puzzle.toMove}'s turn. Which square should ${puzzle.toMove} play to get the best result?`,
      criteria: Object.fromEntries(puzzle.options.map(index => [
        SQUARE_NAMES[index],
        `the empty square in the ${['top', 'middle', 'bottom'][Math.floor(index / 3)]} row, ${['left', 'middle', 'right'][index % 3]} column`,
      ])),
    },
  }
}

export function normalizeModelAnswer(answer, puzzle) {
  if (answer?.type !== 'choice' || typeof answer.choice !== 'string') return null
  const index = SQUARE_NAMES.indexOf(answer.choice)
  if (index < 0 || puzzle.board[index]) return null
  const probabilities = {}
  for (const [name, value] of Object.entries(answer.probabilities || {})) {
    const square = SQUARE_NAMES.indexOf(name)
    if (square >= 0 && typeof value === 'number') probabilities[square] = Number(value.toFixed(4))
  }
  return {
    index,
    confidence: typeof answer.confidence === 'number' ? Number(answer.confidence.toFixed(4)) : null,
    probabilities,
    correct: index === puzzle.best,
  }
}

export async function runDailyPuzzle(date, {
  env = process.env,
  fetchImpl = fetch,
  models = String(env.DECISION_PUZZLE_MODELS || '').split(/[\s,]+/).filter(Boolean).length
    ? String(env.DECISION_PUZZLE_MODELS).split(/[\s,]+/).filter(Boolean)
    : DEFAULT_PUZZLE_MODELS,
  reserve = Number(env.DECISION_PUZZLE_RESERVE ?? DEFAULT_PUZZLE_RESERVE),
} = {}) {
  const puzzle = generatePuzzle(date)
  const record = { ...puzzle, models: [], skipped: null, generatedAt: new Date().toISOString() }
  const quota = await getFreeQuota({ env, fetchImpl })
  if (!canSpendFreeQuota(quota, reserve)) {
    record.skipped = 'quota-reserve'
    return record
  }
  for (const model of models) {
    const startedAt = Date.now()
    try {
      const { answers } = await askDecisions({
        model,
        state: JSON.stringify({
          game: 'tic-tac-toe',
          board: [0, 1, 2].map(row => puzzle.board.slice(row * 3, row * 3 + 3)),
          toMove: puzzle.toMove,
          rows: 'top to bottom, columns left to right',
          note: 'X or O wins with three in a row; a full board is a draw.',
        }),
        questions: buildPuzzleQuestions(puzzle),
        env,
        fetchImpl,
        timeoutMs: 20_000,
      })
      const answer = normalizeModelAnswer(answers.best_move, puzzle)
      record.models.push(answer
        ? { model, ...answer, latencyMs: Date.now() - startedAt }
        : { model, error: 'no-answer', latencyMs: Date.now() - startedAt })
    } catch (error) {
      record.models.push({
        model,
        error: String(error?.message || 'unknown').slice(0, 80),
        latencyMs: Date.now() - startedAt,
      })
    }
  }
  return record
}

export async function loadPuzzle(redisClient, date) {
  try {
    const value = await redisClient.get(`decision:daily:${date}`)
    return value && typeof value === 'object' ? value : typeof value === 'string' ? JSON.parse(value) : null
  } catch {
    return null
  }
}

export async function savePuzzle(redisClient, record) {
  await redisClient.set(`decision:daily:${record.date}`, JSON.stringify(record), { ex: PUZZLE_TTL_SECONDS })
}

export async function loadRecentPuzzles(redisClient, today, days = 14) {
  try {
    const dates = Array.from({ length: days }, (_, index) => {
      const date = new Date(`${today}T00:00:00.000Z`)
      date.setUTCDate(date.getUTCDate() - index)
      return date.toISOString().slice(0, 10)
    })
    const values = await redisClient.mget(...dates.map(date => `decision:daily:${date}`))
    return values.map(value => value && typeof value === 'object' ? value : typeof value === 'string' ? JSON.parse(value) : null)
      .filter(record => record?.date && Array.isArray(record.board))
      .sort((a, b) => b.date.localeCompare(a.date))
  } catch {
    return []
  }
}

export function todayUtc(now = new Date()) {
  return now.toISOString().slice(0, 10)
}
