-- 邮件订阅表（在 Supabase → SQL Editor 运行一次）
-- 用于页脚订阅表单 /api/subscribe，沉淀回访流量
CREATE TABLE IF NOT EXISTS subscribers (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 匿名可插入（订阅），但不可读取他人邮箱（保护隐私）
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_insert_subscribers" ON subscribers;
CREATE POLICY "anon_insert_subscribers" ON subscribers
  FOR INSERT TO anon WITH CHECK (true);
