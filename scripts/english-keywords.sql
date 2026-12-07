-- ============================================================
-- English pivot: run in Supabase → SQL Editor
-- 1) Remove Chinese articles & keywords (site now targets English/Google)
-- 2) Seed English AI evergreen keywords for the daily article cron
-- ============================================================

-- 1) Clear Chinese content (articles + keywords). Safe: only affects existing rows.
DELETE FROM seo_articles;
DELETE FROM seo_keywords;

-- 2) Seed English AI keywords (high-volume long-tail). Skips duplicates.
WITH seed(keyword, category) AS (
  VALUES
    ('how to use ChatGPT', 'AI Tools'),
    ('ChatGPT vs Claude', 'AI Tools'),
    ('best AI tools for coding', 'AI Tools'),
    ('how to use Claude AI', 'AI Tools'),
    ('DeepSeek vs ChatGPT', 'AI Tools'),
    ('best AI image generators', 'AI Tools'),
    ('Midjourney prompts guide', 'AI Tools'),
    ('how to write better AI prompts', 'AI Skills'),
    ('prompt engineering guide', 'AI Skills'),
    ('best AI writing tools', 'AI Tools'),
    ('AI tools for students', 'AI Tools'),
    ('how does ChatGPT work', 'AI Explained'),
    ('what is a large language model', 'AI Explained'),
    ('best free AI tools', 'AI Tools'),
    ('will AI take my job', 'AI & Work'),
    ('best AI chatbots', 'AI Tools'),
    ('how to use GitHub Copilot', 'AI Tools'),
    ('Stable Diffusion beginner guide', 'AI Tools'),
    ('best AI video generators', 'AI Tools'),
    ('AI for small business', 'AI & Work'),
    ('how to make money with AI', 'AI & Work'),
    ('ChatGPT prompts for marketing', 'AI Skills'),
    ('what is an AI agent', 'AI Explained'),
    ('Gemini vs ChatGPT', 'AI Tools'),
    ('best AI tools for developers', 'AI Tools'),
    ('AI coding assistants compared', 'AI Tools'),
    ('best AI productivity tools', 'AI Tools'),
    ('how to use AI for writing', 'AI Skills'),
    ('what is RAG in AI', 'AI Explained'),
    ('best AI tools for designers', 'AI Tools'),
    ('Claude vs Gemini', 'AI Tools'),
    ('how to build an AI agent', 'AI Skills'),
    ('best AI research tools', 'AI Tools'),
    ('AI stocks to watch', 'AI Finance'),
    ('Nvidia AI stock analysis', 'AI Finance'),
    ('how to invest in AI', 'AI Finance'),
    ('best AI note taking apps', 'AI Tools'),
    ('how to use AI for SEO', 'AI Skills'),
    ('AI tools for content creators', 'AI Tools'),
    ('what is generative AI', 'AI Explained')
)
INSERT INTO seo_keywords (keyword, category, status, scheduled_date, created_at, updated_at)
SELECT s.keyword, s.category, 'pending', CURRENT_DATE, now(), now()
FROM seed s
WHERE NOT EXISTS (SELECT 1 FROM seo_keywords k WHERE k.keyword = s.keyword);
