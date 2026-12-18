import { askDecisions, canSpendFreeQuota, getFreeQuota } from '../decision.js'

export const DEFAULT_REVIEW_MODEL = 'perplexity/pplx-decider-v1.3:free'
export const DEFAULT_QUOTA_RESERVE = 15

const STATE_MAX = 12_000
const TITLES_RE = /^[ \t]*<!--\s*titles:\s*(.+?)\s*-->[ \t]*$/im
const H1_RE = /^#\s+\S.*$/m
const OFFER_KEYS = ['cloud-gpu', 'ai-tool-referral', 'ai-book', 'llm-book', 'prompt-book', 'none']

export function parseTitleCandidates(content) {
  const text = String(content || '')
  const match = TITLES_RE.exec(text)
  if (!match) return { titles: [], content: text }
  const titles = match[1]
    .split('|')
    .map(title => title.replace(/[#*"]/g, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .slice(0, 4)
  return { titles, content: text.replace(match[0], '').replace(/\n{3,}/g, '\n\n').trim() }
}

export function firstH1Title(content) {
  const match = H1_RE.exec(String(content || ''))
  return match ? match[0].replace(/^#\s+/, '').trim() : ''
}

export function buildReviewQuestions({ titles, keyword }) {
  const questions = {
    invented_claims: {
      type: 'noul',
      instructions: 'True if the article states specific numbers, prices, benchmark results, dates, availability, or quotes that the source material does not support and that look invented.',
      criteria: {
        true: 'The article presents unsupported specifics as facts.',
        false: 'Every specific claim is either supported by the source material or clearly hedged.',
      },
    },
    offer_fit: {
      type: 'choice',
      instructions: 'Which monetization placement best fits this article?',
      criteria: {
        'cloud-gpu': 'Cloud GPU or compute hosting for training, fine-tuning, or running models',
        'ai-tool-referral': 'A specific AI software tool the reader would want to try',
        'ai-book': 'A beginner-friendly book about artificial intelligence',
        'llm-book': 'A book about deep learning or large language models',
        'prompt-book': 'A book about prompt engineering',
        none: 'None of these placements fits the article',
      },
    },
    commercial_intent: {
      type: 'score',
      instructions: 'How close is the reader of this article to buying or signing up for something?',
      criteria: [
        'Informational: the reader only wants to understand or learn',
        'Consideration: the reader is comparing options, tools, or prices',
        'Transactional: the reader wants to sign up, buy, or subscribe now',
      ],
    },
  }
  if (titles.length >= 2) {
    questions.title_pick = {
      type: 'choice',
      instructions: `Which headline would earn the most clicks from someone searching Google for "${keyword}"?`,
      criteria: Object.fromEntries(titles.map((title, index) => [`t${index + 1}`, title])),
    }
  }
  return questions
}

export function parseReviewAnswers(answers, { titles = [] } = {}) {
  if (!answers || typeof answers !== 'object') return null
  const result = {}
  const pick = answers.title_pick
  if (pick?.type === 'choice' && typeof pick.choice === 'string') {
    const index = Number(pick.choice.replace(/^t/, '')) - 1
    if (Number.isInteger(index) && titles[index]) result.title = titles[index]
  }
  const invented = answers.invented_claims
  if (invented?.type === 'noul' && typeof invented.noul === 'number') {
    result.inventedRisk = Number(invented.noul.toFixed(3))
  }
  const offer = answers.offer_fit
  if (offer?.type === 'choice' && OFFER_KEYS.includes(offer.choice)) result.offer = offer.choice
  const intent = answers.commercial_intent
  if (intent?.type === 'score' && typeof intent.score === 'number') {
    result.commercialIntent = Number(intent.score.toFixed(2))
  }
  return Object.keys(result).length ? result : null
}

export async function reviewArticle({ keyword, content, titles = [], userContent = '' }, {
  env = process.env,
  fetchImpl = fetch,
  model = env.DECISION_REVIEW_MODEL || DEFAULT_REVIEW_MODEL,
  reserve = Number(env.DECISION_QUOTA_RESERVE ?? DEFAULT_QUOTA_RESERVE),
} = {}) {
  try {
    const parsed = parseTitleCandidates(content)
    const body = parsed.content
    const candidates = [...new Set([firstH1Title(body), ...titles, ...parsed.titles].filter(Boolean))].slice(0, 4)
    const quota = await getFreeQuota({ env, fetchImpl })
    if (!canSpendFreeQuota(quota, reserve)) return { skipped: 'quota-reserve', model }
    const { answers } = await askDecisions({
      model,
      state: JSON.stringify({
        keyword,
        sourceMaterial: String(userContent || '').slice(0, 3000) || null,
        article: body.slice(0, STATE_MAX),
      }),
      questions: buildReviewQuestions({ titles: candidates, keyword }),
      env,
      fetchImpl,
    })
    const review = parseReviewAnswers(answers, { titles: candidates })
    return review ? { model, ...review } : { skipped: 'no-answers', model }
  } catch (error) {
    console.warn('[Review] 决策评审失败(忽略):', error?.message)
    return { skipped: 'error', error: String(error?.message || 'unknown').slice(0, 120) }
  }
}

export function applyReview(content, review) {
  let result = String(content || '').replace(/<!--\s*offer:[^>]*-->/g, '')
  if (review?.title && H1_RE.test(result)) result = result.replace(H1_RE, `# ${review.title}`)
  if (review?.offer && OFFER_KEYS.includes(review.offer) && review.offer !== 'none') {
    result = `${result.trim()}\n\n<!-- offer: ${review.offer} -->\n`
  }
  return result
}
