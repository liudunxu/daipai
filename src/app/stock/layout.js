export const metadata = {
  title: 'AI Finance - Fun AI Stock Prediction | AIWatcher',
  description: 'A fun AI-stock up/down prediction. For entertainment only, not investment advice. Markets carry risk; invest carefully.',
  keywords: ['AI finance','AI stocks','AI stock prediction','AI investing','stock fun prediction'],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://www.zkwatcher.top/stock',
    siteName: 'AIWatcher',
    title: 'AI Finance - Fun AI Stock Prediction',
    description: 'Fun AI-stock prediction, for entertainment only, not investment advice',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Finance - Fun AI Stock Prediction',
    description: 'Fun AI-stock prediction, for entertainment only',
  },
  alternates: {
    canonical: 'https://www.zkwatcher.top/stock',
  },
}

export default function StockLayout({ children }) {
  return children
}
