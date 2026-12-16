import { getAdminClient } from '../supabase-admin.js'
import { isRedisConfigured, redis } from '../redis.js'

const MODEL_STATS_KEY = 'seo:model:stats'
const ACCOUNT_COOLDOWN_PREFIX = 'seo:account:cooldown:'
const STATS_TTL_SECONDS = 7 * 86400
const HISTORY_DAYS = 7
const MAX_HISTORY_ROWS = 5000

function emptyStats() {
  return { ok: {}, fail: {}, short: {}, quality: {} }
}

export function mergeModelStats(...sources) {
  const merged = emptyStats()
  for (const stats of sources) {
    for (const field of Object.keys(merged)) {
      for (const [model, value] of Object.entries(stats?.[field] || {})) {
        merged[field][model] = (merged[field][model] || 0) + (Number(value) || 0)
      }
    }
  }
  return merged
}

export function summarizeApiCalls(rows) {
  const stats = emptyStats()
  for (const row of rows || []) {
    if (!row.model) continue
    if (row.outcome === 'success') {
      stats.ok[row.model] = (stats.ok[row.model] || 0) + 1
      stats.quality[row.model] = (stats.quality[row.model] || 0) + (Number(row.quality_score) || 0)
    } else if (row.outcome === 'short') {
      stats.short[row.model] = (stats.short[row.model] || 0) + 1
    } else {
      stats.fail[row.model] = (stats.fail[row.model] || 0) + 1
    }
  }
  return stats
}

export function sanitizeApiError(error) {
  return String(error || '')
    .replace(/sk-[A-Za-z0-9_-]{8,}/g, '[redacted]')
    .replace(/Bearer\s+\S+/gi, 'Bearer [redacted]')
    .slice(0, 200) || null
}

function normalizeApiCall(entry) {
  const status = Number(entry.httpStatus)
  return {
    provider: String(entry.provider || 'openrouter').slice(0, 50),
    account_slot: String(entry.accountSlot || '').slice(0, 50),
    model: String(entry.model || '').slice(0, 200),
    outcome: ['success', 'short'].includes(entry.outcome) ? entry.outcome : 'error',
    http_status: Number.isInteger(status) && status >= 100 && status <= 599 ? status : null,
    quality_score: Math.min(Math.max(Number(entry.qualityScore) || 0, 0), 4),
    latency_ms: Math.max(Math.round(Number(entry.latencyMs) || 0), 0),
    error: sanitizeApiError(entry.error),
  }
}

function warnStorage(action, error) {
  console.warn(`[API 持久化] ${action}失败(忽略):`, String(error?.message || error).slice(0, 160))
}

function defaultAdminClient() {
  try {
    return getAdminClient()
  } catch (error) {
    warnStorage('初始化 Supabase', error)
    return null
  }
}

async function readCachedStats(redisClient) {
  const cached = await redisClient.get(MODEL_STATS_KEY)
  if (!cached) return null
  return mergeModelStats(typeof cached === 'string' ? JSON.parse(cached) : cached)
}

export async function loadModelStats({
  redisClient = isRedisConfigured ? redis : null,
  adminClient = defaultAdminClient(),
  now = new Date(),
} = {}) {
  if (redisClient) {
    try {
      const cached = await readCachedStats(redisClient)
      if (cached) return cached
    } catch (error) {
      warnStorage('读取模型评分', error)
    }
  }
  if (!adminClient) return emptyStats()

  try {
    const since = new Date(now.getTime() - HISTORY_DAYS * 86400000).toISOString()
    const { data, error } = await adminClient.from('api_call_logs')
      .select('model,outcome,quality_score')
      .eq('provider', 'openrouter')
      .gte('created_at', since)
      .order('created_at', { ascending: false })
      .limit(MAX_HISTORY_ROWS)
    if (error) throw error
    const stats = summarizeApiCalls(data)
    if (redisClient) {
      try {
        await redisClient.set(MODEL_STATS_KEY, JSON.stringify(stats), { ex: STATS_TTL_SECONDS })
      } catch (cacheError) {
        warnStorage('缓存模型评分', cacheError)
      }
    }
    return stats
  } catch (error) {
    warnStorage('读取调用历史', error)
    return emptyStats()
  }
}

export async function recordApiCall(entry, {
  redisClient = isRedisConfigured ? redis : null,
  adminClient = defaultAdminClient(),
} = {}) {
  const row = normalizeApiCall(entry)
  if (redisClient) {
    try {
      const current = await loadModelStats({ redisClient, adminClient })
      const updated = mergeModelStats(current, summarizeApiCalls([row]))
      await redisClient.set(MODEL_STATS_KEY, JSON.stringify(updated), { ex: STATS_TTL_SECONDS })
    } catch (error) {
      warnStorage('更新模型评分', error)
    }
  }
  if (!adminClient) return
  try {
    const { error } = await adminClient.from('api_call_logs').insert(row)
    if (error) throw error
  } catch (error) {
    warnStorage('保存调用日志', error)
  }
}

function retryAfterSeconds(error, now) {
  const headers = error?.headers
  const value = typeof headers?.get === 'function'
    ? headers.get('retry-after')
    : headers?.['retry-after']
  if (!value) return 0
  const seconds = Number(value)
  if (Number.isFinite(seconds)) return Math.max(Math.ceil(seconds), 0)
  const date = Date.parse(value)
  return Number.isFinite(date) ? Math.max(Math.ceil((date - now) / 1000), 0) : 0
}

export function getAccountCooldownSeconds(error, now = Date.now()) {
  const status = Number(error?.status || error?.error?.code)
  if (![401, 402, 403, 429].includes(status)) return 0
  if (status === 402) return 86400
  if (status === 401) return 21600
  if (status === 429 && retryAfterSeconds(error, now)) {
    return Math.min(Math.max(retryAfterSeconds(error, now), 60), 86400)
  }
  return 3600
}

export async function setAccountCooldown(accountId, error, {
  redisClient = isRedisConfigured ? redis : null,
  now = Date.now(),
} = {}) {
  const seconds = getAccountCooldownSeconds(error, now)
  if (!redisClient || !seconds) return
  try {
    const until = new Date(now + seconds * 1000).toISOString()
    await redisClient.set(`${ACCOUNT_COOLDOWN_PREFIX}${accountId}`, until, { ex: seconds })
  } catch (storageError) {
    warnStorage('保存账号冷却', storageError)
  }
}

export async function getAccountCooldowns(accountIds, {
  redisClient = isRedisConfigured ? redis : null,
  now = Date.now(),
} = {}) {
  if (!redisClient || !accountIds.length) return new Map()
  try {
    const values = await Promise.all(accountIds.map(id => redisClient.get(`${ACCOUNT_COOLDOWN_PREFIX}${id}`)))
    return new Map(accountIds.map((id, index) => [id, Date.parse(values[index])])
      .filter(([, until]) => Number.isFinite(until) && until > now))
  } catch (error) {
    warnStorage('读取账号冷却', error)
    return new Map()
  }
}

let persistentStatePromise

export function getPersistentApiState(accountIds) {
  if (!persistentStatePromise) {
    persistentStatePromise = Promise.all([
      loadModelStats(),
      getAccountCooldowns(accountIds),
    ]).then(([stats, limitedAccounts]) => ({ stats, limitedAccounts }))
  }
  return persistentStatePromise
}
