// 动态 metadata 必须放在 [keyword] 段内：父级 /article/layout.js 拿不到子段的 params。
// 路由参数其实是 article_id（生成时写入 page_path=/article/<id>）。
export async function generateMetadata({ params }) {
  const articleId = params?.keyword || ''
  let title = decodeURIComponent(articleId)
  let description = '专业解读文章'
  let articleKeyword = ''

  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.zkwatcher.top'
    const res = await fetch(`${baseUrl}/api/seo/article?id=${encodeURIComponent(articleId)}`, { next: { revalidate: 3600 } })
    if (res.ok) {
      const data = await res.json()
      if (data.title) title = data.title
      if (data.description) description = data.description
      if (data.keyword) articleKeyword = data.keyword
    }
  } catch (e) {
    // fallback to defaults
  }

  // canonical / og:url 用真实路由（article_id），否则指向 404
  const canonicalUrl = `https://www.zkwatcher.top/article/${encodeURIComponent(articleId)}`

  return {
    title: `${title} - 极客观察`,
    description,
    keywords: articleKeyword,
    openGraph: {
      title: `${title} - 极客观察`,
      description,
      url: canonicalUrl,
      type: 'article',
      siteName: '极客观察',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} - 极客观察`,
      description,
    },
    alternates: {
      canonical: canonicalUrl,
    },
  }
}

export default function ArticleSegmentLayout({ children }) {
  return children
}
