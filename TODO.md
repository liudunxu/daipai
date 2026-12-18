# TODO / 下一步行动清单

> 「下次运行直接照做」清单。站点是**英文 AI 站（AIWatcher）**，面向 Google 海外高 CPC 流量。
> 现状：内容引擎全自动（每日 3 篇）、广告上线、移动端适配、关键词已跑、引流已发。**代码侧与引流侧基本就绪，唯一卡住返佣的是「真实推广链接」。**

---

## 🤖 已全自动 / 已完成（勿重复做）
- **内容引擎**：每天 07:00 UTC 主跑 + 08:00 UTC 补位 `/api/seo/cron`，合计**每日 3 篇**英文文章（`SEO_DAILY_COUNT` 可调；按「今天已发布篇数」扣减目标，补位只补缺口；Redis 并发锁防撞车；**自适应时间预算**按本次实测单篇耗时决定能否再开一篇，不超 300s 函数上限；单篇失败由备用关键词补位，连续失败 2 次即停；免费模型按历史与本次实测成功次数及 H1/篇幅/结构质量分排序，成功且质量高的优先；`OPENROUTER_API_KEYS` 可配额外 Key，额度/平台限流自动切换），自动发布+sitemap+SSR+IndexNow 推送；X/Reddit/HN 社媒文案在 `/seo` 后台「社媒文案」按钮按需生成+一键复制（不占 cron 预算）
- **运行摘要**：`/api/health` 的 `lastCronSummary` 直接给出上次 cron 的生成篇数 / **当日累计 `dailyTotal`** / 跳过原因（`time-budget`·`consecutive-failures`·`keywords-exhausted`·`no-pending-keywords`·`daily-target-met`·`already-running`）/ 关键词余量 `pendingTotal` / 模型表现（ok·fail·short·quality）/ 账号切换（accounts，仅序号），巡检不用翻 Vercel 日志
- **API 持久化代码**：Redis 保存 7 天模型评分快照和按错误类型过期的账号冷却；Supabase `api_call_logs` 保存脱敏调用记录，调度读取近 7 天历史；存储失败自动降级，不保存密钥、提示词或正文。service-role 与建表已配置
- **文章质量**：提示词强制首行 H1 标题 + 正文 600–900 词（每节 ≥150 词）；正文低于 500 词视为偏短，自动换下一个免费模型重试（都不达标取最长）；单请求超时 25s→40s，避免长文被误杀
- **免费内容 API**：Google News RSS（按 AI 实体查英文新闻，英文搜索侧信号）/ Hacker News / arXiv / GDELT / GitHub 无需新 Key，已接入每日选题并按来源轮转取题；GitHub 热榜改为 API 实时新 AI 项目榜（静态旧榜仅作降级）；Tavily Basic 复用现有 Key，为每篇生成补充实时来源（约 90 credits/月，免费额度 1000/月）
- **搜索型选题 + 每日配比**：热点文章每日最多 1 篇（`SEO_NEWS_PER_DAY`，0 = 关闭），其余发存量搜索意图关键词；新闻选题先抽「读者会搜的实体词」，再按该词加一次 Tavily 意图检索，提示词点明读者搜的是什么。抽不出实体就退回「标题即话题」，整句英文标题不再要求重复 5-8 次
- **决策模型**：每篇文章一次多问发布前评审（候选标题/编造风险/商业意图/返佣位），额度不足或失败自动跳过；`/ai-decision` 每日 06:30 UTC（在文章生成前运行）生成一道唯一最优解井字棋题并保存两个免费决策模型的投票与概率，页面展示近 14 天成绩
- **关键词燃料**：`english-keywords.sql` + `english-keywords-2.sql`（~100 个英文长尾）已在 Supabase 执行
- **引流**：已发 Reddit / X / Hacker News
- **云服务保活**：每日 06:00 UTC `/api/health`，报告 `lastCronRun`；**已验证在跑**（lastCronResult=authed）
- **每日巡检**：09:15 UTC 检查文章数/云服务/广告位/Cron，异常才提醒
- **广告**：AdSense 4 广告位 + Auto Ads，`ads.txt` 正确
- **英文化**：全站页面/新闻源（TechCrunch/Verge/VentureBeat 等）/文章/404/RSS/内链，默认 locale=en
- **IndexNow 加速收录**：新文章发布自动推 Bing/Yandex（ChatGPT 搜索用 Bing 索引）；存量已推 `scripts/indexnow-push.js`
- **9 个 SEO 目录页**：`/chinese-ai` `/free-ai-tools` `/ai-art-tools` `/ai-coding-tools` `/ai-assistants` `/ai-voice-tools` `/ai-video-tools` `/ai-productivity-tools` `/ai-search-tools`
- **8 个互动页**：AI 替代指数/图灵测试/AI 井字棋/AI 决策每日题/提示词生成器/大模型对比/绘画提示词库/周报生成器
- **邮件订阅**：`subscribers.sql` 已跑；文章页订阅表单已上线（12/15 补，此前只有 API 没有入口）；**周报代码已就绪**（`/api/newsletter` 每周一 09:00 UTC 发近 7 天文章摘要，含退订链接；未配 key 自动跳过不发），待配 Resend 启用（service-role 已配）
- **移动端**：防横向溢出/图片自适应/触控优化
- 环境变量已配：`CRON_SECRET`、`OPENROUTER_API_KEY`、`TAVILY_API_KEY`；可选 `OPENROUTER_API_KEYS` 配额外 Key、`GITHUB_TOKEN` 提高 GitHub 限额；文章用 OpenRouter **动态选当前可用免费模型**（勿写死模型名）

---

## 🔴 返佣剩余动作（决定返佣能否收到钱，必须用户本人）
- [ ] **注册返佣账号并拿推广链接**（身份/收款/KYC 须本人，AI 无法代注册），按来钱快慢：
  1. **Amazon Associates**（affiliate-program.amazon.com）— 最快，~5 分钟申请无复杂 KYC；拿 tracking ID 填 `offers.js` 的 `AMAZON_TAG`，3 个书籍位立即带佣
  2. **DigitalOcean**（digitalocean.com/affiliates）— 月消费 10% × 12 个月，算力受众对口
  3. **Semrush**（semrush.com/partners）— $200/成交，SEO/AI 内容站对口
  4. （备选）Vultr（$35/推荐）、ElevenLabs（22%×12月）、Jasper/Copy.ai/Surfer（30–45% 循环）
- [ ] **填链接**：把推广链接贴进 `src/lib/offers.js` 对应 `url` 并把 `enabled` 改 `true`：
  - `cloud-gpu`（DO/Vultr）、`ai-tool-referral`（Semrush/ElevenLabs 等）、`stock-open-account`（暂不开，英文券商合规复杂）
  - 书籍位（`ai-book`/`llm-book`/`prompt-book`）现为 Amazon 搜索链接，填 `AMAZON_TAG` 即带佣
- [ ] **查 AdSense 后台**：确认曝光/收入、网站「就绪」。收入数字只在 AdSense 后台，代码看不到。
- [ ] **执行第三批关键词 SQL**：`scripts/english-keywords-3.sql`（~93 个**商业意图**词：pricing / vs / alternatives / best-for / GPU cloud），Supabase → SQL Editor 粘贴执行，去重安全。这类词排名后广告单价/返佣转化远高于资讯词。
- [ ] **启用每周 newsletter**（代码已就绪，只差 key）：
  1. resend.com 注册（免费 3000 封/月）→ Domains 验证 `zkwatcher.top`（按提示加 DNS 记录）→ 创建 API Key
  2. Vercel 加 2 个环境变量：`RESEND_API_KEY`、`NEWSLETTER_FROM`（如 `AIWatcher <weekly@zkwatcher.top>`）；`SUPABASE_SERVICE_ROLE_KEY` 已配，无需重复添加
  3. 手动测试：`curl -H "Authorization: Bearer $CRON_SECRET" "https://www.zkwatcher.top/api/newsletter?force=1"`；此后每周一 09:00 UTC 自动发，`/api/health` 的 `lastNewsletter` 看发送数/跳过原因

> 拿到链接发我，我填好、构建、上线、验证。

## 🟡 观察 / 等待
- [ ] 每日巡检看 `lastCronSummary.dailyTotal` = 3（07:00 主跑 + 08:00 补位合计；Vercel cron 可能浮动几十分钟，正常）；没跑满先看 `skipped`
- [ ] 关键词池余量看 `lastCronSummary.pendingTotal`（12/14 余 112）：第二批已执行；**第三批 ~93 商业意图词 SQL 已生成待执行**（`scripts/english-keywords-3.sql`），执行后约再续 30 天燃料
- [x] 12/14 补位验证通过（端到端）：手动触发补位跑 `doneBefore:2 → generated:1 → dailyTotal:3`，关键词正是回填后的 `how to use ChatGPT`（重写优先级生效，12/18 左右 14 篇重写完）。**08:00 定时补位也自动触发**（08:56 UTC，漂移 ~56 分钟），正确报 `daily-target-met` 跳过——Vercel 双 cron 注册、扣减、去重全部验证。失败原因已可见：gemma 系 `429 Provider returned error`（共享免费池限流，多模型兜底已覆盖）、nemotron 系偶发 `empty content`。社媒文案仍走模板兜底，max_tokens 已提到 3000 观察明天是否恢复 LLM 文案
- [x] 存量 14 篇重写：`rewrite-thin-articles.sql` 已于 12/14 在 Supabase 执行，当天已重写 2 篇（ChatGPT vs Claude / best AI tools for coding）。按 keyword upsert 覆盖旧文、换新 URL、旧链接 404（未被收录，损失小）。进度看 `lastCronSummary.results`
- [x] 重写优先级回填 SQL 已执行并验证：12/14 补位跑取到的正是 `how to use ChatGPT`，14 篇约 12/18 重写完
- [x] **Google Search Console**：DNS 验证完成（TXT 记录已确认）+ sitemap 已提交（12/14）。旧中文页全 404、索引残留数周内自清；新英文页等收录起量，GSC 后台可看收录状态/覆盖错误，重点页可手动 Request Indexing
- [ ] GA4 把 `affiliate_click` / `lead_open` 设为转化
- [ ] 文章配图（Cloudflare Workers AI）待启用：把 `CF_ACCOUNT_ID`/`CF_API_TOKEN`（Workers AI Read+Edit）配到 Vercel 与 .env.local，并在 Supabase 执行 `scripts/article-images-bucket.sql`；未配时新文章回落 picsum 随机图

## ⏳ 规模期再做（收益低/风险高，延后）
- [ ] 根布局静态化渲染（日 UV 上千后再做）
- [ ] `/guru` 接真实 13F 数据（SEC），可做付费订阅
- [ ] 文章开放用户投稿时换 DOMPurify 完备 sanitizer

## ⚠️ 边界（勿越界）
- 不代注册账号；不机器自动发帖到 Reddit/X/HN（只生成文案人工发，防封号）
- 财经内容保留「不构成投资建议」；热搜仅作灵感写**原创**；不热链外部图片
- `NEXT_PUBLIC_*` 环境变量改动须**重新构建**（不是 redeploy）
