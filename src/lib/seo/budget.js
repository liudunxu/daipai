/**
 * 每日 cron 的时间预算策略（纯函数，无副作用，便于单测）。
 *
 * 目标：在函数上限 maxDuration 内尽量跑满每日篇数，且绝不跑到超时被平台强杀
 * （被强杀会丢掉正在生成的那篇，还可能留下「关键词已标记完成但文章没存」的脏状态）。
 */

/** 单篇耗时估算下限：已跑篇目都很快时也别盲目开新篇 */
export const MIN_ESTIMATE_MS = 60_000
/** 还没有任何样本时的默认单篇估算 */
export const DEFAULT_ESTIMATE_MS = 90_000
/** 收尾余量：写 Redis 摘要/模型记忆等收尾操作 */
export const RESERVE_MS = 30_000

/** 按本次已跑完的篇目估算下一篇耗时（取平均，避免被单次抖动带偏） */
export function estimateArticleMs(durations, { minMs = MIN_ESTIMATE_MS, defaultMs = DEFAULT_ESTIMATE_MS } = {}) {
  if (!durations || durations.length === 0) return defaultMs
  const avg = durations.reduce((sum, ms) => sum + ms, 0) / durations.length
  return Math.max(avg, minMs)
}

/**
 * 还能不能再开一篇：已用时间 + 估算耗时 + 收尾余量 不超过函数上限。
 * @param {{elapsedMs:number, durations:number[], maxDurationMs:number, reserveMs?:number, minMs?:number, defaultMs?:number}} p
 */
export function canStartAnother({ elapsedMs, durations, maxDurationMs, reserveMs = RESERVE_MS, minMs, defaultMs }) {
  const estimate = estimateArticleMs(durations, { minMs, defaultMs })
  return elapsedMs + estimate + reserveMs <= maxDurationMs
}
