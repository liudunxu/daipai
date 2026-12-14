-- ============================================================
-- 重写优先级修复（在 Supabase → SQL Editor 执行，幂等可重复跑）。
--
-- 原因：第一批关键词由单条 INSERT 写入，created_at 全部相同（now()）。
-- rewrite-thin-articles.sql 重置的 14 个关键词与另外 26 个未消耗的第一批
-- 关键词时间戳打平，cron 取用顺序随机，重写可能被拖到 10 天以上。
-- 把这 14 个的 created_at 回填到更早，恢复「每天 3 篇、约 5 天重写完」。
--
-- 执行后应显示 UPDATE 14；若少于 14，说明有关键词没匹配上，需核对拼写。
-- ============================================================

UPDATE seo_keywords
SET created_at = '2026-12-01T00:00:00Z'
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
