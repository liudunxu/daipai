import Link from 'next/link'
import { getArticleById, renderArticleHtml, firstImage } from '../../../lib/article'
import { ensureLeadingH1 } from '../../../lib/articleTitle'
import { relatedDirectories } from '../../../lib/articleLinks'
import { getOffer } from '../../../lib/offers'
import { AdBanner } from '../../../components/Ads'
import SubscribeForm from '../../../components/SubscribeForm'
import AffiliateLink from '../../../components/AffiliateLink'
import ArticleAdminBar from './ArticleAdminBar'

// ISR：正文服务端渲染，爬虫可直接读到内容（此前是 'use client' + useEffect，正文对爬虫为空）
export const revalidate = 3600

const ARTICLE_CSS = `
  .article-content h1 { font-size: 21px; font-weight: bold; color: #333; margin: 20px 0 15px; line-height: 1.4; }
  .article-content h2 { font-size: 18px; font-weight: bold; color: #333; margin: 28px 0 14px; line-height: 1.5; padding-top: 10px; border-top: 1px solid #eee; }
  .article-content h2:first-child { margin-top: 0; padding-top: 0; border-top: none; }
  .article-content h3 { font-size: 16px; font-weight: bold; color: #333; margin: 22px 0 12px; line-height: 1.5; }
  .article-content p { margin: 18px 0; line-height: 1.9; text-align: justify; }
  .article-content p:first-child { margin-top: 0; }
  .article-content p:last-child { margin-bottom: 0; }
  .article-content img { max-width: 100%; height: auto; margin: 15px 0; border-radius: 4px; }
  .article-content figure.gen-figure { margin: 22px 0; }
  .article-content img.gen-image { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; margin: 0; border-radius: 8px; }
  .article-content figure.gen-figure figcaption { margin-top: 8px; font-size: 12px; color: #999; text-align: center; }
  .article-content ul, .article-content ol { margin: 18px 0; padding-left: 28px; }
  .article-content li { margin: 8px 0; line-height: 1.8; }
  .article-content blockquote { margin: 15px 0; padding: 10px 15px; background: #f8f8f8; border-left: 3px solid #ccc; color: #666; }
  .article-content pre { margin: 15px 0; padding: 12px; background: #f8f8f8; border-radius: 4px; overflow-x: auto; font-size: 14px; }
  .article-content code { font-family: "SF Mono", Monaco, Consolas, monospace; background: #f5f5f5; padding: 2px 5px; border-radius: 3px; font-size: 14px; }
  .article-content a { color: #576b95; text-decoration: none; }
  .article-content a:hover { text-decoration: underline; }
  .article-content hr { margin: 20px 0; border: none; border-top: 1px solid #eee; }
  .article-content table { width: 100%; margin: 15px 0; border-collapse: collapse; font-size: 14px; }
  .article-content th, .article-content td { padding: 8px 12px; border: 1px solid #eee; text-align: left; }
  .article-content th { background: #f8f8f8; font-weight: bold; }
`

export default async function ArticlePage({ params }) {
  const articleId = params?.keyword || ''
  const article = await getArticleById(articleId)

  if (!article || !article.content) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] py-12 px-4">
        <article className="max-w-[680px] mx-auto">
          <div className="bg-white rounded-lg p-8 text-center shadow-sm">
            <h1 className="text-2xl font-bold text-[#333] mb-4">Article not found</h1>
            <p className="text-[#999] mb-6">This article doesn’t exist or hasn’t been generated yet</p>
            <Link href="/seo" className="text-[#576b95] hover:underline">Back to SEO admin →</Link>
          </div>
        </article>
      </div>
    )
  }

  // 正文保证有且只有一个规范 H1：老文章缺 H1、或 H1 退化成裸关键词时按解析后的标题补/换
  const html = renderArticleHtml(ensureLeadingH1(article.content, article.title, article.keyword))
  // 兜底：万一正文仍无 H1（标题为空等极端情况），用 JSX 再补一个
  const hasH1 = /<h1[\s>]/i.test(html)
  const related = relatedDirectories(article.keyword)
  const offerId = /<!--\s*offer:\s*([a-z-]+)\s*-->/.exec(article.content || '')?.[1]
  const offer = getOffer(offerId)
  // Article 结构化数据：让文章页有资格出富媒体搜索结果（此前只有 canonical/OG/Twitter）
  const canonicalUrl = `https://www.zkwatcher.top/article/${encodeURIComponent(articleId)}`
  const coverImage = firstImage(html)
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description || '',
    // 老文章可能没有 generated_at，缺日期时不下发该字段，避免结构化数据报「缺少 datePublished」
    ...(article.generated_at
      ? { datePublished: article.generated_at, dateModified: article.generated_at }
      : {}),
    author: { '@type': 'Organization', name: 'AIWatcher', url: 'https://www.zkwatcher.top' },
    publisher: {
      '@type': 'Organization',
      name: 'AIWatcher',
      logo: { '@type': 'ImageObject', url: 'https://www.zkwatcher.top/logo.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
    keywords: article.keyword,
    ...(coverImage ? { image: [coverImage] } : {}),
  }
  // 标题/摘要来自 LLM，转义 < 防止 JSON 里出现 </script> 截断脚本
  const articleSchemaJson = JSON.stringify(articleSchema).replace(/</g, '\\u003c')
  const dateText = article.generated_at
    ? new Date(article.generated_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : ''

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-8 px-4">
      <style>{ARTICLE_CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleSchemaJson }} />
      <article className="max-w-[680px] mx-auto">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-5">
            {!hasH1 && (
              <h1 className="text-[21px] font-bold text-[#333] mb-4 leading-[1.4]">{article.title}</h1>
            )}
            <div
              className="article-content text-[#3e3e3e] text-[16px] leading-[1.8]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
          <div className="px-6 py-4 border-t border-[#eee]">
            <div className="flex justify-between items-center text-xs text-[#999]">
              <span>AIWatcher · Original article</span>
              <span>{dateText}</span>
            </div>
          </div>
        </div>

        <section className="mt-6 bg-white rounded-lg shadow-sm p-5">
          <h2 className="text-sm font-bold text-[#333] mb-1">Get new AI guides by email</h2>
          <p className="text-xs text-[#999] mb-3">Join the list and never miss a new plain-English guide.</p>
          <SubscribeForm />
        </section>

        {offer && (
          <section className="mt-6 bg-white rounded-lg shadow-sm p-5">
            <h2 className="text-sm font-bold text-[#333] mb-2">Recommended next step</h2>
            <AffiliateLink offer={offer.id} />
          </section>
        )}

        <AdBanner placement="article" className="mt-6" />

        <nav aria-label="Related directories" className="mt-6 bg-white rounded-lg shadow-sm p-5">
          <h2 className="text-sm font-bold text-[#333] mb-3">Explore more AI tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {related.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 p-3 rounded-lg border border-[#eee] hover:border-[#576b95] text-sm text-[#333] transition-colors"
              >
                <span>{item.emoji}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </div>
        </nav>

        <ArticleAdminBar articleId={articleId} keyword={article.keyword} />
      </article>
    </div>
  )
}
