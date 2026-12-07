export const metadata = {
  title: 'Superinvestor Holdings - Buffett & Cathie Wood',
  description: 'Track the US-stock holdings of top investors like Buffett and Cathie Wood, based on SEC 13F filings. Sample data for reference.',
  keywords: ['superinvestor holdings','Buffett holdings','13F filings','ARK holdings','institutional holdings','US stock holdings'],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://www.zkwatcher.top/guru',
    siteName: 'AIWatcher',
    title: 'Superinvestor Holdings - Buffett & Cathie Wood',
    description: 'Track top investors’ US-stock holdings',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Superinvestor Holdings - Buffett & Cathie Wood',
    description: 'Track top investors’ holdings',
  },
  alternates: {
    canonical: 'https://www.zkwatcher.top/guru',
  },
}

export default function Layout({ children }) {
  return children
}
