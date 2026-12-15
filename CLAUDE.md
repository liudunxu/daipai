# 项目规范

## 项目概述
Next.js 14 + Tailwind CSS 的 **AI 主题资讯/工具站「AIWatcher」**（repo: `ai_watcher_web`）。
**网址**: https://www.zkwatcher.top

内容聚焦人工智能：AI 资讯（每日自动生成）、AI 工具（导航/提示词/对比/绘画/周报）、AI 财经、AI 互动游戏。
**已删除**玄学命理/娱乐/生活工具等无关内容，勿再新增此类页面。

## 技术栈
Next.js 14 (App Router) · Tailwind CSS 3.4 · Supabase · Upstash Redis · OpenRouter · Vercel

## 目录结构
```
src/
├── app/
│   ├── page.js            # 首页
│   ├── nav/               # 导航页（所有页面入口）
│   ├── ai/ ai-compare/ prompt/ prompt-generator/ draw-prompts/ weekly-report/ maic/ llm-leaderboard/
│   ├── ai-quiz/ turing-test/ ai-tictactoe/   # AI 互动
│   ├── stock/ guru/       # AI 财经
│   ├── nvidia/ alibaba/ harness/ claude-code-leak/ news/openclaw/ github-rank/  # AI 资讯
│   ├── article/[keyword]/ # SEO 文章（SSR）
│   ├── seo/               # 文章管理后台（noindex）
│   └── api/               # news/seo/stock/subscribe/health/og-image
├── components/            # Ads/ AffiliateLink/ RelatedTools/ SiteHeader/ SiteFooter/ SubscribeForm 等
└── lib/                   # supabase/ redis/ i18n/ monetization/ offers/ lead/ track/ seo/ wechat/
```

## 开发规范
- **新增/删除页面必须同步更新 `/nav`**（及首页/页头页脚/relatedTools/sitemap）。
- 组件 PascalCase，放 `src/components/`；页面用 Tailwind。
- **改完自动 git commit**（`feat/fix/refactor/docs/perf:` 前缀）。
- **push 前必须 `npm run build` 通过**。
- 变现配置集中在 `lib/monetization.js`、`lib/offers.js`、`lib/lead.js`、`lib/baidu-slots.js`。

## 自动化（Vercel Cron，见 vercel.json）
- `/api/seo/cron` 每日 07:00 UTC：抓热搜→生成 AI 文章（需 `CRON_SECRET`、`OPENROUTER_API_KEY`）
- `/api/health` 每日 06:00 UTC：云服务保活 + 报告 `lastCronRun`
- 文章生成用 OpenRouter **动态选取当前可用免费模型**（免费模型会轮换下线，勿写死）。

## 合规
- 财经内容须带"不构成投资建议"免责；热搜仅作灵感写**原创**，不复制来源正文；不热链外部图片。
