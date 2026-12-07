import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Best AI Personal Assistants - ChatGPT, Claude, Gemini, Copilot',
  description: 'A directory of the best AI personal assistants: ChatGPT, Claude, Gemini, Microsoft Copilot, Perplexity, Pi, Grok and more. What each is best at, with direct links.',
  keywords: ['AI personal assistant', 'AI assistant', 'ChatGPT', 'Claude', 'Gemini', 'Copilot', 'best AI assistant', 'AI chatbot'],
  alternates: { canonical: 'https://www.zkwatcher.top/ai-assistants' },
  openGraph: {
    title: 'Best AI Personal Assistants',
    description: 'ChatGPT, Claude, Gemini, Copilot and more — what each is best at.',
    url: 'https://www.zkwatcher.top/ai-assistants',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Best AI Personal Assistants')}&desc=${encodeURIComponent('ChatGPT, Claude, Gemini')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'Which AI assistant is best for everyday use?', answer: 'ChatGPT, Claude and Gemini are all strong general assistants. Pick Claude for writing, Gemini for Google integration and research, ChatGPT for versatility, and Perplexity for cited research.' },
  { question: 'Are AI personal assistants free?', answer: 'Most have a capable free tier (ChatGPT, Claude, Gemini, Copilot, DeepSeek). Paid plans unlock stronger models and higher limits.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
