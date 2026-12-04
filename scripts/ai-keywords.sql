-- ============================================================
-- 转向 AI 主题后的关键词重置（在 Supabase → SQL Editor 运行）
-- 1) 清理跑题的 pending 关键词（玄学/心理/生活工具）；不影响已生成的文章
-- 2) 补充 AI 常青关键词；每日 Cron 还会自动抓热搜追加「AI热点」
-- ============================================================

-- 1) 删除跑题的待生成关键词（只删 pending，安全）
DELETE FROM seo_keywords
WHERE status = 'pending'
  AND category IN ('玄学命理', '心理测试', '实用工具');

-- 2) 补充 AI 常青关键词（已存在则跳过）
WITH seed(keyword, category) AS (
  VALUES
    ('ChatGPT怎么用', 'AI工具'),
    ('ChatGPT提示词技巧', 'AI工具'),
    ('Claude和ChatGPT哪个好', 'AI工具'),
    ('DeepSeek怎么用', 'AI工具'),
    ('AI绘画工具推荐', 'AI工具'),
    ('AI写作工具推荐', 'AI工具'),
    ('AI视频生成工具', 'AI工具'),
    ('AI编程工具推荐', 'AI工具'),
    ('Cursor怎么用', 'AI工具'),
    ('Midjourney教程', 'AI工具'),
    ('Stable Diffusion入门', 'AI工具'),
    ('开源大模型推荐', 'AI工具'),
    ('什么是大语言模型', 'AI科普'),
    ('大语言模型原理', 'AI科普'),
    ('什么是AI智能体', 'AI科普'),
    ('AI Agent是什么', 'AI科普'),
    ('提示词工程是什么', 'AI科普'),
    ('RAG是什么', 'AI科普'),
    ('什么是算力', 'AI科普'),
    ('AI芯片是什么', 'AI科普'),
    ('英伟达为什么重要', 'AI科普'),
    ('如何学习人工智能', 'AI科普'),
    ('人工智能会取代哪些工作', 'AI科普'),
    ('AI如何影响就业', 'AI科普'),
    ('AI概念股有哪些', 'AI财经'),
    ('AI炒股靠谱吗', 'AI财经'),
    ('特斯拉机器人进展', 'AI财经'),
    ('自动驾驶技术现状', 'AI财经'),
    ('AI医疗应用', 'AI应用'),
    ('AI教育应用', 'AI应用')
)
INSERT INTO seo_keywords (keyword, category, status, scheduled_date, created_at, updated_at)
SELECT s.keyword, s.category, 'pending', CURRENT_DATE, now(), now()
FROM seed s
WHERE NOT EXISTS (
  SELECT 1 FROM seo_keywords k WHERE k.keyword = s.keyword
);
