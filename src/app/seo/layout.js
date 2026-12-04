export const metadata = {
  title: 'SEO文章管理 - AI观察',
  description: '每日SEO文章自动生成系统，文章主题规划、自动生成高质量SEO文章',
  keywords: 'SEO文章,文章生成,文章主题规划',
  // 内部管理后台，不应被搜索引擎收录
  robots: { index: false, follow: false },
}

export default function SEOLayout({ children }) {
  return children
}