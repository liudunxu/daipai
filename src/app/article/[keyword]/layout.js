import { getArticleById, renderArticleHtml, firstImage } from '../../../lib/article'

// metadata 放在 [keyword] 段内才能拿到 params；直连 Supabase，避免回环 fetch 多一次函数调用。
export async function generateMetadata({ params }) {
  const articleId = params?.keyword || ''
  const article = await getArticleById(articleId)

  // getArticleById 已解析过标题（DB title → 正文 H1 → 关键词兜底）；文章不存在时给中性标题，不暴露 articleId
  const title = article?.title || 'AI Guide'
  const description = article?.description || 'A plain-English guide'
  const canonicalUrl = `https://www.zkwatcher.top/article/${encodeURIComponent(articleId)}`
  const image = article ? firstImage(renderArticleHtml(article.content)) : ''

  return {
    title: `${title}`,
    description,
    keywords: article?.keyword || '',
    openGraph: {
      title: `${title}`,
      description,
      url: canonicalUrl,
      type: 'article',
      siteName: 'AIWatcher',
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: `${title}`,
      description,
      ...(image ? { images: [image] } : {}),
    },
    alternates: {
      canonical: canonicalUrl,
    },
  }
}

export default function ArticleSegmentLayout({ children }) {
  return children
}
