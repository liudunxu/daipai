# TODO / 下一步行动清单

> 本文件是「下次运行直接照做」的行动清单。站点已是**英文 AI 站（AIWatcher）**，面向 Google 海外高 CPC 流量。
> 现状：内容引擎全自动、广告已上线、移动端已适配。**代码侧基建基本到顶，瓶颈是流量与账号侧配置。**

---

## 🤖 已全自动（无需人工，勿重复做）
- **写文章 + 发文章**：每天 07:00 UTC `/api/seo/cron` 抓热点→生成英文文章→自动发布+sitemap+SSR。**每日 3 篇**（`SEO_DAILY_COUNT` 可调，上限 5；超 210s 时间预算自动停）
- **每篇文章自动配社媒文案**：发布时生成 X/Reddit/HN 文案存 Redis；文章页管理栏「社媒文案」按钮可复制即发（旧文章按需生成）
- **云服务保活**：每天 06:00 UTC `/api/health`（防 Supabase 闲置暂停），并报告 `lastCronRun`
- **每日巡检**：07:30 UTC 自动检查文章数/云服务/广告位/Cron 是否真在跑，异常才提醒
- **广告**：AdSense 4 广告位 + Auto Ads 已上线，`ads.txt` 正确
- 依赖环境变量：`CRON_SECRET`、`OPENROUTER_API_KEY`（已配）；文章用 OpenRouter **动态选当前可用免费模型**（勿写死模型名）

---

## 🔴 P0 · 必须用户本人做（代码替代不了）
- [ ] **注册返佣账号**：京东联盟/淘宝客、云厂商（阿里云/腾讯云/火山）、AI 工具返佣。需本人身份/收款/KYC，AI 无法代注册。
- [ ] **填跟踪链接**：拿到推广链接后改 `src/lib/offers.js` 对应条目 `url`（书籍/云算力/AI 工具/券商开户）。
- [ ] **推广引流**：把工具/文章发到 Reddit / X / Hacker News / Product Hunt。**勿机器自动发帖**（易封号）；文章页管理栏「社媒文案」已备好可复制文案。
- [ ] **查 AdSense 后台**：确认曝光/收入、网站状态「就绪」。收入数字只在 AdSense 后台，代码看不到。
- [ ] **跑关键词脚本**：在 Supabase SQL Editor 执行 `scripts/english-keywords-2.sql`（新增 ~65 个英文长尾，供每日 3 篇消耗；去重安全）。

## 🟠 P1 · 代码可做（进一步压低人工 / 提流量）
- [x] **提高内容产量**：每日 1 篇 → 3 篇（`SEO_DAILY_COUNT` 可调，时间预算护栏防超时）。
- [x] **每篇文章配社媒文案**：发布时自动生成 X/Reddit/HN 文案（LLM+模板兜底），文章页管理栏一键复制。
- [x] **更多 SEO 目录页**：新增 `/ai-video-tools` `/ai-productivity-tools` `/ai-search-tools`（共 9 个目录页）。
- [ ] **英文关键词补充**：脚本已备好（见 P0），跑完后可再补下一批。

## 🟡 P2 · 观察 / 等待
- [ ] 等 Google 收录英文文章与目录页（约 2–4 周起量）。
- [ ] 观察巡检：文章数是否每日 +3、`lastCronRun` 是否为当天 07:00（否则查 Vercel Cron）。
- [ ] GA4 把 `affiliate_click` / `lead_open` 设为转化，衡量返佣/线索。

---

## ✅ 已完成（代码侧，勿重复）
- [x] 整站英文化：页面/新闻源（TechCrunch/Verge/VentureBeat 等）/文章/404/RSS/内链，默认 locale=en
- [x] 删除玄学/娱乐/生活工具等无关页；清理死代码/死链/无用依赖/过时文档
- [x] 9 个 AI 工具 SEO 目录页：`/chinese-ai` `/free-ai-tools` `/ai-art-tools` `/ai-coding-tools` `/ai-assistants` `/ai-voice-tools` `/ai-video-tools` `/ai-productivity-tools` `/ai-search-tools`
- [x] 7 个互动页：AI 替代指数/图灵测试/AI 井字棋/提示词生成器/大模型对比/绘画提示词库/周报生成器
- [x] 文章引擎英文化 + 动态免费模型；修复免费模型轮换下线导致的生成失败
- [x] 分享组件改 X/Reddit/HN/Facebook；邮件订阅（`scripts/subscribers.sql` 已跑）
- [x] 移动端适配：防横向溢出/图片自适应/触控优化
- [x] 变现：AdSense 广告位+Auto Ads、`offers.js` 返佣位、`ads.txt`

## ⏳ 规模期再做（现在收益低/风险高，刻意延后）
- [ ] 根布局静态化渲染（日 UV 上千后再做，省 serverless+提速）
- [ ] `/guru` 接真实 13F 数据（SEC/WhaleWisdom），可做付费订阅
- [ ] 文章正文若开放用户投稿，换 DOMPurify 完备 sanitizer

---

## ⚠️ 边界（勿越界）
- **不代注册账号**（身份/收款/KYC/协议须本人）。
- **不机器自动发帖到 Reddit/X/HN**（反垃圾严，易封号）；只生成文案供人工发。
- 财经内容保留「不构成投资建议」免责；热搜仅作灵感写**原创**，不复制来源正文；不热链外部图片。
