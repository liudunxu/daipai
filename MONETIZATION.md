# AIWatcher · 变现清单（目标：赚钱）

英文 AI 站，面向 Google/Bing 海外高 CPC 流量。代码侧管道已全通：广告在线、返佣位预留、点击埋点已接、新文章 IndexNow 自动推送。
**剩余全是账号侧动作**（须本人注册）。按「来钱快慢 + 费力程度」排序。

> 配置集中在几个文件，改一处全站生效：
> - 返佣链接：`src/lib/offers.js`（含 `AMAZON_TAG`、`TOOL_AFFILIATE` 工具覆盖表）
> - 广告位：`src/lib/monetization.js`（AdSense）
> - 埋点：`src/lib/track.js`（GA4 `affiliate_click` / `lead_open`，记得在 GA4 里设为转化）

---

## 0. 流量先行（没流量一切为零）
- [x] **Google Search Console**：DNS 验证 + sitemap 提交完成（12/14）。后台看收录状态，新文章可手动 Request Indexing 加速。
- [x] **IndexNow**：新文章发布自动推 Bing/Yandex（ChatGPT 搜索用 Bing 索引）；存量 URL 跑一次 `node scripts/indexnow-push.js`。
- [ ] **人工社媒**：`/seo` 后台文章列表「社媒文案」按钮 → 按需生成 X/Reddit/HN 文案 → 一键复制，每天挑 1 篇发（不自动发帖，防封号）。
- [ ] **第三批关键词**：`scripts/english-keywords-3.sql`（~93 商业意图词：pricing/vs/alternatives/best-for/GPU cloud），Supabase 执行后按序消耗——商业意图词排名后 CPC 与返佣转化更好。

## 1. Amazon Associates（最快的第一个美元，申请 ~5 分钟）
affiliate-program.amazon.com → 注册（填站点 URL 即可，无复杂 KYC）→ 拿 tracking ID（形如 `aiwatcher-20`）→ 填进 `src/lib/offers.js` 的 `AMAZON_TAG`。
`/ai` 页 3 个书籍位**立即带佣**（图书佣金 ~4–8%，意图流量转化好）。后续 AI 硬件/外设/书籍都可挂 Amazon 链接。

## 2. 高单价返佣（并行注册，KYC 需数天）
拿到链接贴进 `src/lib/offers.js` 对应 `url` 并 `enabled: true`：
- **DigitalOcean**（digitalocean.com/affiliates）：月消费 10% × 12 个月，算力受众对口 → `cloud-gpu`
- **Semrush**（semrush.com/partners）：$200/成交，SEO/AI 内容站对口 → `ai-tool-referral`
- 备选：Vultr（$35/推荐）、ElevenLabs（22% × 12 月）、Jasper/Copy.ai/Surfer（30–45% 循环）
- 拿到某工具专属 affiliate 链接：`TOOL_AFFILIATE` 加一行，全站同名工具卡片自动换链，不用翻页面。

## 3. AdSense（✅ 已在线，被动收入）
4 广告单元 + Auto Ads，`ads.txt` 正确。收入数字只在 AdSense 后台，确认站点状态「就绪」、曝光/点击正常。

## 4. 每周 newsletter（✅ 代码已就绪，只差 Resend key）
`/api/newsletter` 每周一 09:00 UTC 把近 7 天文章摘要发给订阅者（Resend 免费 3000 封/月），每封带退订链接——把一次性 SEO 流量变成可反复变现的回访。
启用三步：resend.com 注册 + 验证 `zkwatcher.top` 域名 → Vercel 配 `RESEND_API_KEY` / `NEWSLETTER_FROM` / `SUPABASE_SERVICE_ROLE_KEY`（Supabase Settings→API 的 service_role key，读订阅列表用）→ `?force=1` 手动测试。详见 TODO.md。

## 已不适用（中文时代渠道，英文转型后放弃）
- 百度联盟 / 京东联盟 / 微信群 / 知识星球：`baidu-slots.js`、`lead.js` 保留但不再投入。
- 券商开户 CPA：英文券商合规复杂，暂不开（`stock-open-account` 保持 false）。

## 规模期再做（现在收益低/风险高）
- 根布局静态化（日 UV 上千后）；`/guru` 真实 13F + 付费订阅。
