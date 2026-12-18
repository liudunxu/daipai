# AIWatcher (ai_watcher_web)

> **AIWatcher** — plain-English AI guides, tool directories and interactive AI explainers, published daily.
> Live site: **https://www.zkwatcher.top** · [Latest guides](https://www.zkwatcher.top) · [All tools](https://www.zkwatcher.top/nav)

> 聚焦人工智能的技术、工具与财经资讯平台。

**线上**: https://www.zkwatcher.top

## 是什么
- **AI 资讯**：大模型动态、AI 科技新闻（每日自动抓取热搜生成原创文章）
- **AI 工具**：AI 工具导航、提示词库/生成器、大模型对比、绘画提示词库、周报生成器
- **AI 财经**：AI 概念股动态与趣味预测
- **AI 互动**：AI 替代指数测试、图灵测试、AI 井字棋、每日 AI 决策题

## 技术栈
Next.js 14 (App Router) · Tailwind CSS · Supabase · Upstash Redis · OpenRouter（免费模型）· Vercel

## 快速开始
```bash
npm install
cp .env.example .env.local   # 可选：按需填值，页面空值可跑
npm run dev      # 本地开发
npm run check    # 离线自检（不联网不碰 DB）
npm run build    # 生产构建
```

## 自动化
- **文章引擎**：每日 07:00 + 08:00 UTC 双跑（`/api/seo/cron`）→ 每日 3 篇 AI 原创文章（热点最多 1 篇，其余为搜索意图长尾词）；选题来自 Google News RSS、中文 AI 媒体、Hacker News、arXiv、GDELT、GitHub，Tavily 提供实时检索与搜索意图探测，发布即推 IndexNow
- **API 持久化**：Redis 保存模型评分快照与账号冷却；Supabase `api_call_logs` 保存脱敏调用记录并支持近 7 天历史排序。首次启用先执行 `scripts/api-call-logs.sql` 并配置服务端 `SUPABASE_SERVICE_ROLE_KEY`；未配置时 Redis 调度仍可用
- **每周 newsletter**：周一 09:00 UTC（`/api/newsletter`）→ 近 7 天文章摘要发给订阅者（Resend，未配 key 自动跳过）
- **每日决策题**：06:30 UTC（`/api/decision/daily`，在文章生成前运行）→ 两个免费决策模型解答同一道题，结果存 Redis 供 `/ai-decision` 展示
- **云服务保活**：每日 06:00 UTC（`/api/health`）
- **每日巡检**：09:15 UTC 检查文章/云服务/广告位

## 关键文档
- [MONETIZATION.md](MONETIZATION.md) — 变现接入清单（广告/返佣/订阅）
- [TODO.md](TODO.md) — 待办与已完成
- [AGENTS.md](AGENTS.md) — 开发规范（单一事实来源，CLAUDE.md 引用它）

## 变现配置
- 广告位：`src/lib/monetization.js`（AdSense）
- 返佣链接：`src/lib/offers.js`（含 `AMAZON_TAG` / `TOOL_AFFILIATE`）
- 周报邮件：`src/lib/newsletter.js`（Resend）
- 已停用（中文时代渠道）：`src/lib/baidu-slots.js`（百度联盟）、`src/lib/lead.js`（微信群/星球）
