# 项目规范

> 所有 AI coding agent（OpenCode / Claude Code / Codex 等）的**单一事实来源**。
> CLAUDE.md 通过 `@AGENTS.md` 引用本文件，只维护这一份，勿在两处重复写规则。

## 项目概述
Next.js 14 + Tailwind CSS 的**英文 AI 站「AIWatcher」**（repo: `ai_watcher_web`）。
**网址**: https://www.zkwatcher.top

面向 Google/Bing 海外高 CPC 流量：AI 资讯（每日自动生成）、AI 工具目录/提示词/对比/绘画/周报、AI 财经、AI 互动游戏。
已从中文转型英文（默认 locale=en，middleware 强制）。**勿新增**玄学命理/娱乐/生活工具类页面；中文时代渠道（百度联盟/微信群/知识星球）代码保留但不再投入。

## 技术栈
Next.js 14 (App Router) · Tailwind CSS 3.4 · Supabase · Upstash Redis · OpenRouter（免费模型）· Resend（周报，待配 key）· Vercel

## 目录结构
```
src/
├── app/
│   ├── page.js            # 首页
│   ├── nav/               # 导航页（所有页面入口）
│   ├── ai/ prompt/ ai-compare/ draw-prompts/ prompt-generator/ weekly-report/ maic/ llm-leaderboard/
│   ├── ai-quiz/ turing-test/ ai-tictactoe/ ai-decision/   # AI 互动
│   ├── stock/ guru/       # AI 财经
│   ├── nvidia/ alibaba/ harness/ claude-code-leak/ news/openclaw/ github-rank/  # AI 资讯
│   ├── chinese-ai/ free-ai-tools/ ai-art-tools/ ai-coding-tools/ ai-assistants/
│   │   ai-voice-tools/ ai-video-tools/ ai-productivity-tools/ ai-search-tools/  # 9 个 SEO 目录页
│   ├── article/[keyword]/ # SEO 文章（SSR）
│   ├── seo/               # 文章管理后台（noindex，含社媒文案按需生成）
│   ├── about/ contact/ features/ privacy/ terms/ share/  # 静态页
│   ├── feed.xml/ sitemap.js robots.txt       # RSS / SEO
│   └── api/               # news/ seo/ stock/ subscribe/ newsletter/ health/ og-image
├── components/            # SiteHeader/ SiteFooter/ RelatedTools/ Ads/ SubscribeForm/ ShareButtons 等
└── lib/                   # supabase/ redis/ i18n/ offers/ monetization/ track/ newsletter/ indexnow/ github/
                           # decision/ decisionPuzzle（决策模型）· seo/（auth/budget/generator/pipeline/review/trends/sources/research/telemetry）· wechat/（遗留）
```

## 开发规范
- **新增/删除页面必须同步更新 `/nav`**（及首页/页头页脚/relatedTools/sitemap）。
- 组件 PascalCase，放 `src/components/`；页面用 Tailwind。
- **改完自动 git commit**（`feat/fix/refactor/docs/perf:` 前缀）。
- **push 前必须 `npm run build` 通过**。
- `NEXT_PUBLIC_*` 环境变量改动须**重新构建**（不是 redeploy）；纯服务端变量即时生效。
- `service_role` key 只放服务端环境变量，**绝不放前端/NEXT_PUBLIC**；密钥/.env.local 绝不提交。
- 依赖升级须 lint+check+build 全过；**勿升 Next 大版本、勿跑 `npm audit fix --force`**（破坏性升级）。
- `seo_keywords`/`seo_articles` 是生产数据：SQL 只用 `scripts/*.sql` 的追加/去重安全脚本，**禁止 DELETE/TRUNCATE**。

## 验证命令（改完必跑，全过才算完成）
- `npm run lint` — ESLint（next/core-web-vitals）
- `npm run check` — 离线自检：newsletter + SEO 引擎（时间预算/标题兜底/模型质量/多 Key/API 持久化/免费 API 解析/实时检索/返佣守卫），不联网不碰 DB
- `npm run build` — push 前必须通过
- CI（`.github/workflows/ci.yml`）在 push/PR 自动跑以上全部
- 新增非平凡逻辑：往对应 `scripts/*-selfcheck.js` 补断言（纯 node:assert，不引测试框架）
- 环境变量模板见 `.env.example`（本地复制为 `.env.local`）

## 本地开发与线上操作
- 本地：`npm install` → `npm run dev`；env 可全空（页面有降级），需要时复制 `.env.example` 为 `.env.local` 填值。
- 看线上状态（公开接口）：`curl https://www.zkwatcher.top/api/health` → supabase/redis 状态 + `lastCronSummary` / `lastNewsletter`。
- 手动触发 cron（**仅用户要求时**）：`curl -H "Authorization: Bearer $CRON_SECRET" https://www.zkwatcher.top/api/seo/cron`；安全——Redis 锁 + `daily-target-met` 自动跳过。newsletter 同理 `/api/newsletter?force=1`。
- **线上触发会写真实数据**（发文章/发邮件）：agent 默认只在本地跑 lint/check/build，不擅自操作生产。

## 内容引擎（/api/seo/cron）
- 每日 07:00 主跑 + 08:00 补位，合计**每日 3 篇**（`SEO_DAILY_COUNT` 可调），其中热点文章最多 1 篇（`SEO_NEWS_PER_DAY` 可调，0 = 关闭热点）；补位按「当日已发布」扣减目标，Redis 并发锁防撞车，自适应时间预算（不超 300s 函数上限）。
- 免费选题源：Google News RSS（按 AI 实体查英文新闻 = 英文搜索侧信号）+ 中文 AI 媒体（IT之家/36氪/财联社电报）+ Hacker News / arXiv / GDELT / GitHub，均无需新 Key；单源失败自动跳过，**按来源轮转取题**（量大的一方不会挤掉其他来源）；论文摘要/仓库描述仅作原创写作参考。Tavily Basic 复用 `TAVILY_API_KEY` 为文章补实时来源（每次 1 credit，免费 1000/月）；`/github-rank` 用 GitHub Search API 小时级刷新，`GITHUB_TOKEN` 可选。
- OpenRouter **动态选取当前可用免费模型，勿写死模型名**（免费模型会轮换下线）；按历史与本次成功次数及 H1/篇幅/结构质量分排序，成功且质量高的优先。
- API 持久化：`seo/telemetry.js` 用 Redis 保存模型评分快照（7 天 TTL）和账号冷却（按错误类型自动过期）；Supabase `api_call_logs` 保存脱敏调用记录，调度读取近 7 天历史。存储失败自动降级，不存密钥、提示词或正文；首次启用执行 `scripts/api-call-logs.sql` 并配置 `SUPABASE_SERVICE_ROLE_KEY`，未配置时仅 Redis 生效。
- 多 Key：`OPENROUTER_API_KEY` 保留主 Key，可选 `OPENROUTER_API_KEYS` 配置额外已有 Key（逗号/空白分隔）；401/402、预算 403、OpenRouter 平台 429 自动换 Key并记录冷却，模型自身错误换模型；健康摘要 `accounts` 只暴露账号序号。
- 搜索型选题：新闻类选题先抽「读者会搜的实体词」（`lib/seo/intent.js`，如 GPT-5.2 / Claude 4.5 Sonnet）作为写作焦点，并按该词加一次 Tavily 意图检索（3 条短摘要，1 credit），提示词点明「读者搜的是什么」；抽不出实体就退回「标题即话题」，整句英文标题不再要求重复 5-8 次。热点每日上限按「当日已发布热点数」扣减（`lib/seo/mix.js`），配额用完不再抓热点。
- 质量：首行 H1 标题 + 正文 600–900 词；低于 500 词视为偏短，自动换模型重试。
- 决策评审：`seo/review.js` 每篇调用一次 OpenRouter Decisions API，同时评审候选标题、无来源具体数据的风险、商业意图与返佣位；选中的标题写回 H1，返佣位写入 `offer` 标记，其余进入 cron 摘要。`DECISION_REVIEW_MODEL` / `DECISION_QUOTA_RESERVE` 可调，失败或剩余额度不足时跳过，不阻塞发布。
- 发布即推 IndexNow（Bing/Yandex）+ sitemap + SSR。
- 配图：Cloudflare Workers AI（`CF_ACCOUNT_ID`/`CF_API_TOKEN`，每日 1 万 Neurons 免费）按正文 `![alt](gen:N)` 占位符生成插画，上传 Supabase Storage 公开 bucket `article-images`（先执行 `scripts/article-images-bucket.sql`，上传需 `SUPABASE_SERVICE_ROLE_KEY`）；生图/上传失败或未配置时回落 picsum。**不热链外部图片**（模型写出的 Unsplash/Pexels 链接一律替换）。
- 社媒文案（X/Reddit/HN）在 `/seo` 后台按需生成 + 一键复制，**人工发布，不自动发帖**（防封号）。
- 可观测性：`/api/health` 的 `lastCronSummary`（`dailyTotal` / `skipped` 原因 / `pendingTotal` 关键词余量 / 模型表现），巡检不用翻 Vercel 日志。

## 自动化（Vercel Cron，见 vercel.json）
- `/api/health` 每日 06:00 UTC：云服务保活 + 报告 `lastCronRun` / `lastCronSummary` / `lastNewsletter`
- `/api/seo/cron` 每日 07:00 + 08:00 UTC：见上节
- `/api/newsletter` 每周一 09:00 UTC：近 7 天文章摘要发订阅者（Resend，未配 key 自动跳过）
- `/api/decision/daily` 每日 06:30 UTC（在文章生成前运行）：生成一道唯一最优解井字棋题，两个免费决策模型各投票一次，结果存 Redis 90 天；`/ai-decision` 展示概率与近 14 天成绩，访客操作不调用模型。`DECISION_PUZZLE_MODELS` / `DECISION_PUZZLE_RESERVE` 可调。
- 外部定时巡检 09:15 UTC：检查文章/云服务/广告位，异常才提醒（非 Vercel cron）
- 环境变量：`CRON_SECRET`、`OPENROUTER_API_KEY`、`TAVILY_API_KEY`、`SUPABASE_SERVICE_ROLE_KEY` 已配，`OPENROUTER_API_KEYS`、`GITHUB_TOKEN`、决策模型与额度预留配置可选；API 历史日志与 newsletter 共用 service-role，newsletter 还需 `RESEND_API_KEY`、`NEWSLETTER_FROM`

## 变现（详见 MONETIZATION.md）
- 返佣链接：`lib/offers.js`（`AMAZON_TAG` / `TOOL_AFFILIATE` 工具覆盖表，改一处全站生效）
- 广告位：`lib/monetization.js`（AdSense）；埋点：`lib/track.js`（GA4 `affiliate_click` / `lead_open`）
- 周报邮件：`lib/newsletter.js`（Resend）
- 已停用：`lib/baidu-slots.js`、`lib/lead.js`（中文时代渠道，保留不投入）

## 合规与边界
- 财经内容须带"不构成投资建议"免责；热搜仅作灵感写**原创**，不复制来源正文；不热链外部图片。
- 不代用户注册账号（返佣/收款/KYC 须本人）；不机器自动发帖到 Reddit/X/HN。

## 关键文档
- `README.md` — 项目简介与快速开始
- `MONETIZATION.md` — 变现接入清单（按来钱快慢排序）
- `TODO.md` — 「下次运行直接照做」行动清单（含已全自动项，勿重复做）
