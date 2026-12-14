-- ============================================================
-- 重写 12/7–12/13 生成的 14 篇偏短文章（正文 270–450 词、多数没有 H1）。
-- 在 Supabase → SQL Editor 执行。
--
-- 原理：把对应关键词重置为 pending，每日 cron（07:00 UTC）会按新规则
-- （首行 H1 + 600–900 词，低于 500 词换模型重试）重新生成并覆盖旧文章。
-- 这些关键词会被优先取用，约 5 天重写完（每天 3 篇），期间新关键词顺延。
-- 注意：第一批关键词 created_at 全部相同（单条 INSERT），需再跑
-- prioritize-rewrite-keywords.sql 回填 created_at，优先级才真正生效。
--
-- 注意：重写后文章 URL 会变，旧链接 404。这些页面目前未被 Google 收录，损失很小。
-- 进度看 /api/health 的 lastCronSummary（generated / skipped / models.short）。
-- ============================================================

UPDATE seo_keywords
SET status = 'pending', updated_at = now()
WHERE keyword IN (
  'how to use ChatGPT',
  'ChatGPT vs Claude',
  'best AI tools for coding',
  'how to use Claude AI',
  'DeepSeek vs ChatGPT',
  'best AI image generators',
  'Midjourney prompts guide',
  'how to write better AI prompts',
  'prompt engineering guide',
  'best AI writing tools',
  'AI tools for students',
  'how does ChatGPT work',
  'what is a large language model',
  'best free AI tools'
);
