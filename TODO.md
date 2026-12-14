# TODO / 下一步行动清单

> 「下次运行直接照做」清单。站点是**英文 AI 站（AIWatcher）**，面向 Google 海外高 CPC 流量。
> 现状：内容引擎全自动（每日 3 篇）、广告上线、移动端适配、关键词已跑、引流已发。**代码侧与引流侧基本就绪，唯一卡住返佣的是「真实推广链接」。**

---

## 🤖 已全自动 / 已完成（勿重复做）
- **内容引擎**：每天 07:00 UTC 主跑 + 08:00 UTC 补位 `/api/seo/cron`，合计**每日 3 篇**英文文章（`SEO_DAILY_COUNT` 可调；按「今天已发布篇数」扣减目标，补位只补缺口；Redis 并发锁防撞车；**自适应时间预算**按本次实测单篇耗时决定能否再开一篇，不超 300s 函数上限；单篇失败由备用关键词补位，连续失败 2 次即停；免费模型按本次实测表现排序，成功过的优先），自动发布+sitemap+SSR；每篇自动配 X/Reddit/HN 社媒文案存 Redis（文章页管理栏一键复制）
- **运行摘要**：`/api/health` 的 `lastCronSummary` 直接给出上次 cron 的生成篇数 / **当日累计 `dailyTotal`** / 跳过原因（`time-budget`·`consecutive-failures`·`keywords-exhausted`·`no-pending-keywords`·`daily-target-met`·`already-running`）/ 关键词余量 `pendingTotal` / 模型表现（ok·fail·short），巡检不用翻 Vercel 日志
- **文章质量**：提示词强制首行 H1 标题 + 正文 600–900 词（每节 ≥150 词）；正文低于 500 词视为偏短，自动换下一个免费模型重试（都不达标取最长）；单请求超时 25s→40s，避免长文被误杀
- **关键词燃料**：`english-keywords.sql` + `english-keywords-2.sql`（~100 个英文长尾）已在 Supabase 执行
- **引流**：已发 Reddit / X / Hacker News
- **云服务保活**：每日 06:00 UTC `/api/health`，报告 `lastCronRun`；**已验证在跑**（lastCronResult=authed）
- **每日巡检**：07:30 UTC 检查文章数/云服务/广告位/Cron，异常才提醒
- **广告**：AdSense 4 广告位 + Auto Ads，`ads.txt` 正确
- **英文化**：全站页面/新闻源（TechCrunch/Verge/VentureBeat 等）/文章/404/RSS/内链，默认 locale=en
- **9 个 SEO 目录页**：`/chinese-ai` `/free-ai-tools` `/ai-art-tools` `/ai-coding-tools` `/ai-assistants` `/ai-voice-tools` `/ai-video-tools` `/ai-productivity-tools` `/ai-search-tools`
- **7 个互动页**：AI 替代指数/图灵测试/AI 井字棋/提示词生成器/大模型对比/绘画提示词库/周报生成器
- **邮件订阅**：`subscribers.sql` 已跑，页脚表单可用
- **移动端**：防横向溢出/图片自适应/触控优化
- 环境变量已配：`CRON_SECRET`、`OPENROUTER_API_KEY`；文章用 OpenRouter **动态选当前可用免费模型**（勿写死模型名）

---

## 🔴 唯一剩余动作（决定返佣能否收到钱，必须用户本人）
- [ ] **注册返佣账号并拿推广链接**（身份/收款/KYC 须本人，AI 无法代注册）：
  1. **DigitalOcean**（digitalocean.com/affiliates）— 月消费 10% × 12 个月，算力受众对口
  2. **Semrush**（semrush.com/partners）— $200/成交，SEO/AI 内容站对口
  3. （备选）Vultr（$35/推荐）、ElevenLabs（22%×12月）、Jasper/Copy.ai/Surfer（30–45% 循环）
- [ ] **填链接**：把推广链接贴进 `src/lib/offers.js` 对应 `url` 并把 `enabled` 改 `true`：
  - `cloud-gpu`（DO/Vultr）、`ai-tool-referral`（Semrush/ElevenLabs 等）、`stock-open-account`（暂不开，英文券商合规复杂）
  - 书籍位（`ai-book`/`llm-book`/`prompt-book`）现为裸京东链接，开京东联盟后换跟踪链接才有佣金
- [ ] **查 AdSense 后台**：确认曝光/收入、网站「就绪」。收入数字只在 AdSense 后台，代码看不到。

> 拿到链接发我，我填好、构建、上线、验证。

## 🟡 观察 / 等待
- [ ] 每日巡检看 `lastCronSummary.dailyTotal` = 3（07:00 主跑 + 08:00 补位合计；Vercel cron 可能浮动几十分钟，正常）；没跑满先看 `skipped`
- [ ] 关键词池余量看 `lastCronSummary.pendingTotal`（12/14 余 112）：第二批已执行，低于 30 再准备下一批关键词
- [ ] 12/14 实测：质量规则生效（`models.short` 空、新文规范 H1 + ~800 词），但单篇含重试 ~126s，300s 内只落 2 篇（`time-budget` 正确拒第 3 篇）。已加 **08:00 UTC 补位 cron**（按当日已发布扣减 + 并发锁）。**今天补位跑完验证 `dailyTotal=3`**；若补位撞锁被跳过（`already-running`），把补位挪到 08:30
- [x] 存量 14 篇重写：`rewrite-thin-articles.sql` 已于 12/14 在 Supabase 执行，当天已重写 2 篇（ChatGPT vs Claude / best AI tools for coding）。按 keyword upsert 覆盖旧文、换新 URL、旧链接 404（未被收录，损失小）。进度看 `lastCronSummary.results`
- [ ] **再跑 `scripts/prioritize-rewrite-keywords.sql`**：第一批关键词 created_at 全相同，14 个重写词与 26 个未消耗词打平、顺序随机；回填 created_at 后才能保证约 5 天重写完（12/18–12/19）。应显示 UPDATE 14
- [ ] 等 Google 收录英文内容（约 2–4 周起量）
- [ ] GA4 把 `affiliate_click` / `lead_open` 设为转化

## ⏳ 规模期再做（收益低/风险高，延后）
- [ ] 根布局静态化渲染（日 UV 上千后再做）
- [ ] `/guru` 接真实 13F 数据（SEC），可做付费订阅
- [ ] 文章开放用户投稿时换 DOMPurify 完备 sanitizer

## ⚠️ 边界（勿越界）
- 不代注册账号；不机器自动发帖到 Reddit/X/HN（只生成文案人工发，防封号）
- 财经内容保留「不构成投资建议」；热搜仅作灵感写**原创**；不热链外部图片
- `NEXT_PUBLIC_*` 环境变量改动须**重新构建**（不是 redeploy）
