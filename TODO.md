# 待办清单（按来钱快慢排序）

代码侧基建已全部就绪（见下方「已完成」）。下面都是**账号侧配置**——代码替代不了，逐项勾选即可。
详细说明见 [`MONETIZATION.md`](./MONETIZATION.md)。

> ⚠️ 所有 `NEXT_PUBLIC_*` 环境变量改完必须**重新构建部署**（构建期内联），不是简单 redeploy。

---

## P0 · 立刻见钱：AdSense 广告位（已过审）✅ 已完成
- [x] AdSense 后台建 4 个「展示广告」单元：banner / sidebar / feed / article
- [x] 广告位 ID 已写入代码默认值（`src/lib/monetization.js`），**无需环境变量**，部署即投放
  - banner=7770070889 · sidebar=1214691819 · feed=8901610146 · article=4385273927
- [x] 已部署并线上验证：`/today` banner、文章页 article 广告位正常请求，ads.txt 正确
- [ ] 观察 1 小时内广告是否真正显示；若空白，查 AdSense「网站」状态是否「就绪」
- [ ] （可选）想换单元时用同名 `NEXT_PUBLIC_ADSENSE_SLOT_*` 环境变量覆盖即可

## P1 · 流量自动增长：每日 SEO 文章
- [ ] Vercel 设置 `CRON_SECRET=<强随机串>`（Cron 鉴权，防被刷 LLM 费用）
- [ ] 确认已配 `OPENROUTER_API_KEY`（或 `MINIMAX_API_KEY`）
- [ ] `/seo` 后台往 `seo_keywords` 补充 `pending` 关键词（越多长尾覆盖越广）
- [ ] 次日检查 `sitemap.xml` 文章数 +1、`/api/health` 正常

## P2 · 带货 / 返佣（单价高于展示广告）
- [ ] 开通京东联盟 / 淘宝客 / 多多进宝
- [ ] 把 `src/lib/offers.js` 里对应条目的 `url` 换成带跟踪的推广链接
- [ ] （高单价）拿到真实合规券商开户链接后，启用 `stock-open-account`
- [ ] 在 GA4 / 百度统计把 `affiliate_click` 设为转化，观察点击

## P3 · 付费社群 / 线索
- [ ] 微信群 / 知识星球二维码图片放进 `public/`
- [ ] Vercel 设置 `NEXT_PUBLIC_WECHAT_GROUP_QR` / `NEXT_PUBLIC_PLANET_QR`
- [ ] `/nav` 出现入口，`lead_open` 埋点可在统计里看

## P4 · 百度联盟（中文流量补充）
- [ ] union.baidu.com 建代码位，复制**异步**代码
- [ ] 粘贴到 `src/lib/baidu-slots.js` 对应字段（含 `document.write` 的同步代码会被拒绝）

---

## ✅ 已完成（代码侧，无需再做）
- [x] 变现管道：`ads.txt`、广告位配置驱动、百度联盟组件重写、联盟链接集中+埋点、线索入口配置驱动
- [x] 删除假打赏/假 VIP/假付费墙/误导性文案、`/daipai` 遗留页
- [x] SEO 文章链路：sitemap/RSS/canonical 404 修复、正文 SSR、title/og:image 齐全
- [x] 每日文章自动生成 Cron（`/api/seo/cron`，鉴权+控成本）
- [x] 云服务保活：`/api/health` + 每日 Cron，Supabase 不再 7 天闲置暂停
- [x] 成本/安全：付费预测 API 缓存+限流、Redis token 过期修复、LLM 客户端懒加载
- [x] 正确性：真实八字四柱、塔罗牌面/洗牌、`/guru` 诚实标注、乱码清理
- [x] 瘦身：移除 5 个无用依赖 + ~2000 行死代码

## ⏳ 规模期再做（现在收益低 / 风险高，刻意延后）
- [ ] 根布局静态化渲染（日 UV 上千后再做，省 serverless + 提速）
- [ ] `/guru` 接真实 13F 数据（WhaleWisdom/SEC），可做付费订阅
- [ ] `/api/stock/portfolio` 按用户隔离（当前是全局共享账户）
- [ ] 文章正文若开放用户投稿，换 DOMPurify 完备 sanitizer
