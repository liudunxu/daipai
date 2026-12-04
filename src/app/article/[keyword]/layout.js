import { getArticleById, renderArticleHtml, firstImage } from '../../../lib/article'

// metadata 放在 [keyword] 段内才能拿到 params；直连 Supabase，避免回环 fetch 多一次函数调用。
export async function generateMetadata({ params }) {
  const articleId = params?.keyword || ''
  const article = await getArticleById(articleId)

  const title = article?.title || decodeURIComponent(articleId)
  const description = article?.description || '专业解读文章'
  const canonicalUrl = `https://www.zkwatcher.top/article/${encodeURIComponent(articleId)}`
  const image = article ? firstImage(renderArticleHtml(article.content)) : ''

  return {
    title: `${title} - 极客观察`,
    description,
    keywords: article?.keyword || '',
    openGraph: {
      title: `${title} - 极客观察`,
      description,
      url: canonicalUrl,
      type: 'article',
      siteName: '极客观察',
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: `${title} - 极客观察`,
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
