export const metadata = {
  title: '引流素材 - 社交媒体引流文案生成',
  description: '生成各平台引流文案，微博、知乎、抖音、小红书、微信朋友圈推广文案一键复制。',
  keywords: ['引流素材', '推广文案', '社交媒体文案', '引流话术'],
  // 内部运营素材页，不对外收录
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://www.zkwatcher.top/share',
    siteName: '极客观察',
    title: '引流素材 - 社交媒体引流文案生成',
    description: '各平台引流文案一键复制',
  },
  twitter: {
    card: 'summary',
    title: '引流素材 - 社交媒体引流文案生成',
    description: '社交媒体推广文案',
  },
}

export default function Layout({ children }) {
  return children
}