const DECISIONS_URL = 'https://openrouter.ai/api/v1/decisions'
const KEY_URL = 'https://openrouter.ai/api/v1/key'

export function getDecisionKey(env = process.env) {
  return [env.OPENROUTER_API_KEY, ...String(env.OPENROUTER_API_KEYS || '').split(/[\s,]+/)]
    .map(key => key?.trim()).find(Boolean) || ''
}

export async function askDecisions({ model, state, questions, env = process.env, fetchImpl = fetch, timeoutMs = 30_000 }) {
  const key = getDecisionKey(env)
  if (!key) throw new Error('OPENROUTER_API_KEY is not configured')
  const response = await fetchImpl(DECISIONS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://www.zkwatcher.top',
      'X-Title': 'AIWatcher Decisions',
    },
    body: JSON.stringify({ model, state, questions }),
    signal: AbortSignal.timeout(timeoutMs),
  })
  if (!response.ok) throw new Error(`Decisions API returned ${response.status}`)
  const json = await response.json()
  if (!json?.answers || typeof json.answers !== 'object') throw new Error('Decisions API returned no answers')
  return { model: json.model || model, answers: json.answers }
}

export async function getFreeQuota({ env = process.env, fetchImpl = fetch, timeoutMs = 10_000 } = {}) {
  const key = getDecisionKey(env)
  if (!key) return null
  try {
    const response = await fetchImpl(KEY_URL, {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(timeoutMs),
    })
    if (!response.ok) return null
    const quota = (await response.json())?.data?.free_model_daily_requests
    if (!quota || typeof quota.limit !== 'number') return null
    return {
      used: quota.used ?? null,
      limit: quota.limit,
      remaining: quota.remaining ?? (quota.limit - (quota.used || 0)),
    }
  } catch {
    return null
  }
}

export function canSpendFreeQuota(quota, reserve = 0) {
  if (!quota || typeof quota.remaining !== 'number') return true
  return quota.remaining > reserve
}
