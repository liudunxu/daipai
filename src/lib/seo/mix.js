// 每日选题配比（纯函数，无副作用，便于自检）。
// 热点文章设每日上限，其余用存量「搜索意图」长尾关键词补齐：
// 新闻带来时效，长尾词带来搜索流量与更高广告单价，两者都要但不能被新闻挤掉。

// 今天还能发几篇热点文章：按「今日已发布热点数」扣减，且不超过本次剩余篇数。
export function dailyNewsQuota({ perDay = 1, doneToday = 0, remaining = 0 } = {}) {
  return Math.max(0, Math.min(perDay - (doneToday || 0), remaining || 0))
}

// 生成队列：热点候选在前（受配额限制），存量 pending 关键词按原有顺序补位；同一条只进一次。
// 热点候选带 userContent（来源材料），存量关键词只有 keyword。
export function buildDailyQueue({ newsCandidates = [], pending = [], newsQuota = 0, remaining = 0, spare = 0 } = {}) {
  const queue = []
  const seen = new Set()
  const push = row => {
    if (!row?.keyword || seen.has(row.keyword)) return
    seen.add(row.keyword)
    queue.push(row)
  }
  newsCandidates.slice(0, Math.max(0, newsQuota)).forEach(push)
  pending.slice(0, Math.max(0, (remaining || 0) + (spare || 0))).forEach(push)
  return queue
}
