import { supabase } from '../../lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET() {
  const baseUrl = 'https://www.zkwatcher.top'

  const staticItems = [
    { title: 'AI Tools Directory', url: '/ai', desc: 'Curated AI tools and guides' },
    { title: 'AI Prompt Generator', url: '/prompt-generator', desc: 'Generate high-quality prompts in one click' },
    { title: 'AI Model Comparison', url: '/ai-compare', desc: 'ChatGPT vs Claude vs DeepSeek vs Gemini' },
    { title: 'AI Art Prompt Library', url: '/draw-prompts', desc: 'Midjourney & Stable Diffusion prompts' },
    { title: 'LLM Coding Leaderboard', url: '/llm-leaderboard', desc: 'AI coding capability rankings' },
    { title: 'AI Replacement Index Quiz', url: '/ai-quiz', desc: 'Will AI replace your job?' },
    { title: 'Turing Test Challenge', url: '/turing-test', desc: 'Can you tell AI from human?' },
    { title: 'AI Tic-Tac-Toe', url: '/ai-tictactoe', desc: 'Beat the unbeatable AI' },
    { title: 'Daily AI Decision Puzzle', url: '/ai-decision', desc: 'Compare AI decision-model choices and confidence' },
    { title: 'AI Weekly Report Generator', url: '/weekly-report', desc: 'Generate a work report in one click' },
    { title: 'GitHub Trending', url: '/github-rank', desc: 'Trending open-source AI projects' },
  ]

  let articleItems = []
  try {
    const { data: articles } = await supabase
      .from('seo_articles')
      .select('article_id, keyword, title, description, generated_at, page_path')
      .order('generated_at', { ascending: false })
      .limit(50)

    if (articles && articles.length > 0) {
      articleItems = articles
        .filter(a => a.page_path || a.article_id)
        .map(a => ({
          title: a.title || a.keyword,
          url: a.page_path || `/article/${a.article_id}`,
          desc: a.description || `A plain-English guide to ${a.keyword}`,
          pubDate: a.generated_at ? new Date(a.generated_at).toUTCString() : new Date().toUTCString(),
        }))
    }
  } catch (e) {
    // ignore
  }

  const allItems = [
    ...staticItems.map(item => ({ ...item, pubDate: new Date().toUTCString() })),
    ...articleItems,
  ]

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AIWatcher - AI Tech, Tools &amp; Finance</title>
    <link>${baseUrl}</link>
    <description>AIWatcher - AI news, tools, prompts, finance and interactive experiences.</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <copyright>Copyright ${new Date().getFullYear()} AIWatcher</copyright>
    <managingEditor>contact@zkwatcher.top (AIWatcher)</managingEditor>
    <webMaster>contact@zkwatcher.top (AIWatcher)</webMaster>
    ${allItems.map(item => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${baseUrl}${item.url}</link>
      <description><![CDATA[${item.desc}]]></description>
      <pubDate>${item.pubDate}</pubDate>
      <guid>${baseUrl}${item.url}</guid>
    </item>`).join('')}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
