import { supabase } from '../lib/supabase'

// 动态渲染：实时查 Supabase。避免构建时 Supabase 恰好暂停/无数据，把空文章列表烤进静态 sitemap。
export const dynamic = 'force-dynamic'

export default async function sitemap() {
  const baseUrl = 'https://www.zkwatcher.top'

  const now = new Date()
  const weekly = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  const monthly = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  const staticPages = [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/nav`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.9 },

    // AI 工具
    { url: `${baseUrl}/ai`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/ai/deepseek`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai/claude`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai/coze`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai/perplexity`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/prompt`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/prompt-generator`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-compare`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/chinese-ai`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/free-ai-tools`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-art-tools`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-coding-tools`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-assistants`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-voice-tools`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-video-tools`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-productivity-tools`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-search-tools`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/draw-prompts`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/weekly-report`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/maic`, lastModified: monthly, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/llm-leaderboard`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.6 },

    // AI 财经
    { url: `${baseUrl}/stock`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/stock/predict`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/stock/hk-predict`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    { url: `${baseUrl}/stock/us-predict`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    { url: `${baseUrl}/guru`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },

    // AI 资讯
    { url: `${baseUrl}/nvidia`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/alibaba`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/news/openclaw`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/github-rank`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/claude-code-leak`, lastModified: monthly, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/harness`, lastModified: monthly, changeFrequency: 'monthly', priority: 0.7 },

    // AI 互动
    { url: `${baseUrl}/ai-quiz`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/turing-test`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-tictactoe`, lastModified: weekly, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/ai-decision`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },

    // 静态页面
    { url: `${baseUrl}/features`, lastModified: monthly, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/about`, lastModified: monthly, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/contact`, lastModified: monthly, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, lastModified: monthly, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: monthly, changeFrequency: 'monthly', priority: 0.3 },
  ]

  let articlePages = []
  try {
    const { data: articles } = await supabase
      .from('seo_articles')
      .select('article_id, keyword, generated_at, page_path')
      .order('generated_at', { ascending: false })
      .limit(200)

    if (articles && articles.length > 0) {
      articlePages = articles
        .filter(a => a.page_path || a.article_id)
        .map(article => ({
          // 文章路由按 article_id 解析，URL 必须用 page_path（/article/<id>），不能用 keyword
          url: `${baseUrl}${article.page_path || `/article/${article.article_id}`}`,
          lastModified: article.generated_at ? new Date(article.generated_at) : weekly,
          changeFrequency: 'weekly',
          priority: 0.6,
        }))
    }
  } catch (error) {
    console.error('Sitemap: 获取文章列表失败', error)
  }

  return [...staticPages, ...articlePages]
}