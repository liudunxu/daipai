-- ============================================================
-- English keywords batch 3: run in Supabase → SQL Editor
-- ~93 COMMERCIAL-INTENT keywords (pricing / vs / alternatives /
-- best-for / GPU cloud). These convert better than informational
-- queries once ranked: higher ad CPC + affiliate buyer intent.
-- Safe: skips duplicates, deletes nothing. Consumed after the
-- existing pending pool (created_at ordering).
-- ============================================================

WITH seed(keyword, category) AS (
  VALUES
    -- Pricing / is-it-free (buyer intent)
    ('ChatGPT Plus vs Pro', 'AI Tools'),
    ('ChatGPT Plus pricing', 'AI Tools'),
    ('Claude Pro pricing', 'AI Tools'),
    ('Cursor pricing', 'AI Tools'),
    ('GitHub Copilot pricing', 'AI Tools'),
    ('Midjourney pricing', 'AI Tools'),
    ('ElevenLabs pricing', 'AI Tools'),
    ('Runway ML pricing', 'AI Tools'),
    ('HeyGen pricing', 'AI Tools'),
    ('Synthesia pricing', 'AI Tools'),
    ('Jasper AI pricing', 'AI Tools'),
    ('Perplexity Pro review', 'AI Tools'),
    ('Notion AI pricing', 'AI Tools'),
    ('is Midjourney free', 'AI Tools'),
    ('is Claude AI free', 'AI Tools'),
    ('is Cursor AI free', 'AI Tools'),
    ('is GitHub Copilot free', 'AI Tools'),
    ('free alternatives to Midjourney', 'AI Tools'),
    ('free alternatives to ChatGPT Plus', 'AI Tools'),
    ('free alternatives to ElevenLabs', 'AI Tools'),
    ('free alternatives to Grammarly', 'AI Tools'),
    ('free alternatives to Notion AI', 'AI Tools'),
    ('open source alternatives to ChatGPT', 'AI Tools'),
    ('best free AI image generators', 'AI Tools'),
    ('best free AI video generators', 'AI Tools'),
    ('best free AI coding assistants', 'AI Tools'),
    ('best free AI voice generators', 'AI Tools'),
    -- Versus (fresh pairs, high commercial intent)
    ('Claude vs ChatGPT for coding', 'AI Tools'),
    ('Cursor vs Windsurf', 'AI Tools'),
    ('Windsurf vs GitHub Copilot', 'AI Tools'),
    ('Claude Code vs Cursor', 'AI Tools'),
    ('Midjourney vs DALL-E 3', 'AI Tools'),
    ('Midjourney vs Stable Diffusion', 'AI Tools'),
    ('Flux vs Midjourney', 'AI Tools'),
    ('Leonardo AI vs Midjourney', 'AI Tools'),
    ('Ideogram vs Midjourney', 'AI Tools'),
    ('Runway vs Kling AI', 'AI Tools'),
    ('Sora vs Runway', 'AI Tools'),
    ('Luma Dream Machine vs Runway', 'AI Tools'),
    ('Pika vs Kling AI', 'AI Tools'),
    ('ElevenLabs vs Murf', 'AI Tools'),
    ('ElevenLabs vs PlayHT', 'AI Tools'),
    ('Descript vs Riverside', 'AI Tools'),
    ('Grammarly vs QuillBot', 'AI Tools'),
    ('Jasper vs Copy.ai', 'AI Tools'),
    ('Writesonic vs Jasper', 'AI Tools'),
    ('Surfer SEO vs Clearscope', 'AI Tools'),
    ('Semrush vs Ahrefs', 'AI Tools'),
    ('Notion AI vs Mem', 'AI Tools'),
    ('Reclaim ai vs Motion', 'AI Tools'),
    ('Bolt.new vs Lovable', 'AI Tools'),
    ('v0 vs Bolt.new', 'AI Tools'),
    ('Replit Agent vs Cursor', 'AI Tools'),
    ('Stable Diffusion vs Flux', 'AI Tools'),
    ('ChatGPT vs Perplexity for research', 'AI Tools'),
    -- Best-for (commercial, matches directory pages)
    ('best AI tools for small business owners', 'AI Tools'),
    ('best AI tools for startups', 'AI Tools'),
    ('best AI writing tools for bloggers', 'AI Tools'),
    ('best AI tools for YouTube creators', 'AI Tools'),
    ('best AI tools for podcast editing', 'AI Tools'),
    ('best AI tools for online courses', 'AI Tools'),
    ('best AI PDF readers', 'AI Tools'),
    ('best AI spreadsheet tools', 'AI Tools'),
    ('best AI scheduling assistants', 'AI Tools'),
    ('best AI website builders', 'AI Tools'),
    ('best AI app builders', 'AI Tools'),
    ('best AI chatbots for websites', 'AI Tools'),
    ('best AI tools for digital marketing', 'AI Tools'),
    ('best AI SEO tools', 'AI Tools'),
    ('best AI keyword research tools', 'AI Tools'),
    ('best AI tools for affiliate marketing', 'AI Tools'),
    ('best AI tools for bookkeeping', 'AI Tools'),
    ('best AI voice agents for business', 'AI Tools'),
    ('best AI tools for recruiting', 'AI Tools'),
    ('best AI interview prep tools', 'AI Tools'),
    ('best AI tools for learning languages', 'AI Tools'),
    ('best AI flashcard apps', 'AI Tools'),
    ('best AI detectors for teachers', 'AI Tools'),
    ('best AI humanizer tools', 'AI Tools'),
    ('best AI tools for email marketing', 'AI Tools'),
    ('best AI social media post generators', 'AI Tools'),
    -- GPU cloud / hosting (matches cloud-gpu affiliate slot)
    ('best GPU cloud for AI', 'AI Tools'),
    ('cheapest GPU cloud for AI training', 'AI Tools'),
    ('RunPod vs Vast.ai', 'AI Tools'),
    ('Lambda Labs vs CoreWeave', 'AI Tools'),
    ('DigitalOcean vs Vultr', 'AI Tools'),
    ('best cloud hosting for AI apps', 'AI Tools'),
    -- Finance / money
    ('best AI stock analysis tools', 'AI Finance'),
    ('best AI crypto trading bots', 'AI Finance'),
    ('how to sell AI art online', 'AI & Work'),
    ('how to make money with AI agents', 'AI & Work'),
    ('how to start an AI newsletter', 'AI & Work'),
    ('AI automation agency pricing', 'AI & Work')
)
INSERT INTO seo_keywords (keyword, category, status, scheduled_date, created_at, updated_at)
SELECT s.keyword, s.category, 'pending', CURRENT_DATE, now(), now()
FROM seed s
WHERE NOT EXISTS (SELECT 1 FROM seo_keywords k WHERE k.keyword = s.keyword);
