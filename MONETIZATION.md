# 变现接入清单（怎么开始真正收到钱）

代码侧的变现管道已经修通，但**广告位 ID / 推广链接 / 二维码这些「账号侧」的东西必须由你填**，否则一律不渲染（不再出现占位灰块）。下面按「来钱快慢」排序。

> 原则：所有变现配置集中在 3 个文件 + 几个环境变量，改一处全站生效。
> - 广告位：`src/lib/monetization.js`（AdSense）+ `src/lib/baidu-slots.js`（百度联盟）
> - 带货/返佣链接：`src/lib/offers.js`
> - 微信群/知识星球：`src/lib/lead.js`

---

## 1. Google AdSense（已过审，最快见钱）

现状：脚本已加载、`public/ads.txt` 已补上，但**广告单元 slot 全是空的**，所以一条广告都出不来。

二选一：

**方案 A（推荐，收益更高）：建 4 个广告单元**
1. AdSense 后台 → 广告 → 按广告单元 → 创建 4 个「展示广告」单元：
   - `banner`（通栏，自适应）
   - `sidebar`（300×250）
   - `feed`（信息流，fluid）
   - `article`（文章内，fluid）
2. 把每个单元的 **数字 ID** 填进 Vercel 环境变量：
   ```
   NEXT_PUBLIC_ADSENSE_SLOT_BANNER=1234567890
   NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR=...
   NEXT_PUBLIC_ADSENSE_SLOT_FEED=...
   NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE=...
   ```
3. **重新构建部署**（`NEXT_PUBLIC_*` 是构建期内联，改环境变量必须 rebuild，不是 redeploy）。

**方案 B（最省事）：开 Auto Ads**
- AdSense 后台 → 广告 → 摘要 → 打开「自动广告」。脚本已在 `layout.js` 全站加载，无需 slot。
- 缺点：位置不可控，收益通常低于手动单元。

> `ads.txt` 里的发布商 ID 是 `pub-3026287523849223`（来自线上 `NEXT_PUBLIC_GOOGLE_ADSENSE_ID`）。换账号时同步改 `public/ads.txt`。

## 2. 百度联盟（bdunion.txt 已验证）

现状：旧组件是坏的（用的是 AdSense 标签 + 百度 SEO push 脚本），已重写。

1. 登录 union.baidu.com → 代码位 → 新建代码位（通栏/侧栏/信息流）。
2. 复制**异步加载**代码（⚠️ 必须是异步；含 `document.write` 的同步代码会在加载后清空页面，组件会拒绝执行）。
3. 原样粘贴到 `src/lib/baidu-slots.js` 对应字段：
   ```js
   export const BAIDU_SLOTS = {
     banner: `<这里粘贴百度给的异步代码>`,
     sidebar: '', feed: '', article: '',
   }
   ```
4. 中文用户优先出百度广告，未配置则回退 AdSense。

## 3. 联盟带货 / 返佣（开通账号后替换链接）

现状：`src/lib/offers.js` 里的链接都是**裸京东搜索页/裸首页，0 佣金**。

1. 开通京东联盟 / 淘宝客 / 多多进宝，拿到带跟踪的推广链接。
2. 只改 `src/lib/offers.js` 里对应条目的 `url`，全站自动生效。
3. 点击已埋点（GA4 `affiliate_click` + 百度统计），可在统计里看转化。
4. 预留了 `stock-open-account`（券商开户 CPA，单价高）——拿到**真实合规开户链接**后把 `enabled` 改 `true`。别再写「扫码享专属福利」却没有码。

## 4. 微信群 / 知识星球（付费服务线索）

现状：入口组件已就绪，但没二维码就不渲染。

1. 把二维码图片放进 `public/`（如 `public/wechat-group.png`）。
2. Vercel 环境变量：
   ```
   NEXT_PUBLIC_WECHAT_GROUP_QR=/wechat-group.png
   NEXT_PUBLIC_PLANET_QR=/planet.png
   ```
3. `/nav` 会自动出现对应入口；打开已埋点 `lead_open`。

---

## 转化埋点（已接好）

`src/lib/track.js` 双写 GA4 + 百度统计：
- `affiliate_click`：带货/返佣链接点击
- `lead_open`：微信群/星球入口打开

在 GA4 / 百度统计里把这些事件设为转化，就能衡量每条变现路径。

## 5. 每日 SEO 文章自动增长（流量杠杆）

已接好 Vercel Cron：每天 07:00 UTC 打 `/api/seo/cron`，自动挑 1 个 `pending` 关键词生成文章。

**要让它跑起来，需在 Vercel 环境变量设置：**
```
CRON_SECRET=<随便一个强随机串>
```
- Vercel Cron 会自动把 `CRON_SECRET` 作为 Bearer 头发给该接口；未配置或不匹配一律 401，防止被外部刷 LLM 费用。
- 护栏：每次最多 1 篇；没有 pending 关键词、或没配 `OPENROUTER_API_KEY`/`MINIMAX_API_KEY` 时直接跳过，不产生费用；失败次日自动重试。
- 关键词在 `/seo` 后台维护（`seo_keywords` 表，status=pending 的会被依次生成）。

> 成本：约 1 篇/天，LLM 费用很低；文章进入 sitemap + SSR 正文，持续累积长尾流量。

---

## 还没接、但值得做的（见 ROADMAP）

- **券商开户 CPA / AI 工具返佣**：单价远高于展示广告，适合 `/stock`、`/ai/*`。
- **真实 13F 持仓数据**：`/guru` 目前是示例数据（已诚实标注），接 WhaleWisdom/SEC 后可做付费订阅。
- **静态化渲染**：根布局 `cookies()` 让 72 页全动态。流量上规模后再改，省 serverless 成本 + 提速。
