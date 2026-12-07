import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Best Free AI Tools - Chat, Image, Writing & Coding',
  description: 'A curated directory of the best free AI tools: free chatbots (ChatGPT, Claude, Gemini, DeepSeek), free image generators, writing and coding assistants. Plain-English descriptions and direct links.',
  keywords: ['free AI tools', 'best free AI', 'free AI chatbot', 'free AI image generator', 'free AI writing tools', 'free AI coding tools'],
  alternates: { canonical: 'https://www.zkwatcher.top/free-ai-tools' },
  openGraph: {
    title: 'Best Free AI Tools - Chat, Image, Writing & Coding',
    description: 'Curated free AI tools with plain-English descriptions and direct links.',
    url: 'https://www.zkwatcher.top/free-ai-tools',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Best Free AI Tools')}&desc=${encodeURIComponent('Chat, image, writing & coding')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'Are these AI tools really free?', answer: 'All listed tools have a genuinely usable free tier. Some offer paid plans for heavier use, but the free tier is enough for most everyday tasks. Limits and terms change, so check each site.' },
  { question: 'Which free AI chatbot is best?', answer: 'For general use, ChatGPT, Claude, Gemini and DeepSeek all have strong free tiers. DeepSeek is great for coding/reasoning; Gemini integrates with Google; Claude is strong at writing.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
