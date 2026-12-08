import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Best AI Search Engines - Perplexity, ChatGPT Search, Phind, Kagi',
  description: 'A directory of the best AI search engines and answer engines: Perplexity, ChatGPT Search, Google AI Mode, Bing Copilot, You.com, Phind, Exa, Andi, Kagi and Genspark. Direct links.',
  keywords: ['AI search engine', 'answer engine', 'Perplexity', 'ChatGPT search', 'Phind', 'Kagi', 'AI research tools'],
  alternates: { canonical: 'https://www.zkwatcher.top/ai-search-tools' },
  openGraph: {
    title: 'Best AI Search Engines',
    description: 'Perplexity, ChatGPT Search, Phind, Kagi and more — what each is best at.',
    url: 'https://www.zkwatcher.top/ai-search-tools',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Best AI Search Engines')}&desc=${encodeURIComponent('Perplexity, ChatGPT Search, Phind, Kagi')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'What is the best AI search engine?', answer: 'Perplexity for cited research, ChatGPT Search for conversational follow-ups, Bing Copilot for free GPT-powered answers, Phind for coding questions, and Kagi for ad-free, privacy-first search.' },
  { question: 'Are AI search engines free?', answer: 'Perplexity, ChatGPT Search, Bing Copilot, You.com and Andi all have free tiers. Kagi is subscription-based (no ads), and Exa is a paid API aimed at developers.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}