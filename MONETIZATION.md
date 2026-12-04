# AI观察 · 变现接入清单（最终目标：赚钱）

站点已转向 AI 主题（AI观察 / AIWatcher）。代码侧变现管道已修通并验证，**广告已在线**。
剩下主要是「账号侧」配置——推广链接 / 二维码 / 返佣账号，这些代码替代不了。按「来钱快慢 + 单价」排序。

> 配置集中在几个文件，改一处全站生效：
> - 广告位：`src/lib/monetization.js`（AdSense）+ `src/lib/baidu-slots.js`（百度联盟）
> - 返佣链接：`src/lib/offers.js`
> - 微信群/知识星球：`src/lib/lead.js`

---

## 1. Google AdSense（✅ 已在线，最快见钱）
4 个广告单元 ID 已写入默认值，`ads.txt` 正确，广告已铺到主要内容页 / 文章页 / 互动页。

**✅ Auto Ads 已开启**（推荐配置，兼顾收入与体验）：
- 自动广告总开关：开
- 意向驱动/广告意向：**关**（避免把正文词改成广告链接，伤 AI 技术文的专业感）
- 锚定广告：开，仅限底部；侧边栏广告：先关；穿插广告：开，频次 1 分钟
- 页内：横幅 + 多重广告开；数量上限中；最小间距 ~400–530px；文章页找更多位置开；允许 Google 优化现有广告开
- Auto Ads 与手动广告位一起跑，不冲突；无需改代码。

## 2. 高单价返佣（单价远高于展示广告，重点）
`src/lib/offers.js` 已预留，拿到真实推广链接后把 `enabled` 改 `true`：
- **`cloud-gpu` 云服务器/GPU 算力**：阿里云/腾讯云/火山引擎返佣，AI 站长受众精准，单价高。
- **`ai-tool-referral` AI 工具返佣**：部分 AI 工具有推荐计划。
- **`stock-open-account` 券商开户 CPA**：单价最高，但必须真实合规开户链接。
- **AI 书籍**（`ai-book`/`llm-book`/`prompt-book`）：已挂 `/ai` 页，开通京东联盟后把裸搜索链接换成带跟踪的推广链接即可返佣。

> 点击已埋点（GA4 `affiliate_click` + 百度统计），可衡量转化。

## 3. 百度联盟（中文流量补充，bdunion.txt 已验证）
1. union.baidu.com → 代码位 → 复制**异步**代码（含 `document.write` 的同步代码会被拒绝）。
2. 粘贴到 `src/lib/baidu-slots.js` 对应字段。中文用户优先出百度广告，未配置回退 AdSense。

## 4. 微信群 / 知识星球（付费服务线索）
1. 二维码放 `public/`，Vercel 设 `NEXT_PUBLIC_WECHAT_GROUP_QR` / `NEXT_PUBLIC_PLANET_QR`。
2. `/nav` 自动出现入口，打开埋点 `lead_open`。

---

## 流量引擎（✅ 已自动运转）
- **每日文章 Cron**（07:00 UTC）：抓 12 源热搜 → 过滤 AI/科技/财经 → 补关键词 → OpenRouter 免费模型写 1 篇原创文（带广告位）→ 进 sitemap（SSR）。
- **云服务保活**（06:00 UTC）+ **每日巡检**（07:30 UTC，异常才提醒）。
- 依赖：`CRON_SECRET`、`OPENROUTER_API_KEY`（已配）。

## 转化埋点（已接好）
`src/lib/track.js` 双写 GA4 + 百度统计：`affiliate_click`、`lead_open`。在统计里设为转化即可衡量。

---

## 规模期再做（现在收益低/风险高）
- **静态化渲染**：根布局 `cookies()` 让页面全动态；日 UV 上千后再改，省成本 + 提速。
- **真实 13F 数据**：`/guru` 目前示例数据（已诚实标注），接 SEC/WhaleWisdom 后可做付费订阅。
- **邮件订阅 / 推送**：沉淀回访流量，长期变现。
