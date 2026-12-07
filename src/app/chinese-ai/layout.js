import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Chinese Open-Source AI Tools - International Sites Directory | AIWatcher',
  description: 'A directory of Chinese open-source AI projects and their international (English) sites: DeepSeek, Qwen, GLM, Kimi, MiniMax, 01.AI, StepFun and more. Plain-English descriptions and direct links.',
  keywords: ['Chinese AI models', 'DeepSeek', 'Qwen', 'GLM', 'Zhipu AI', 'Kimi', 'MiniMax', 'open source LLM', 'Chinese AI tools', 'AI model directory'],
  alternates: { canonical: 'https://www.zkwatcher.top/chinese-ai' },
  openGraph: {
    title: 'Chinese Open-Source AI Tools - International Sites',
    description: 'Directory of Chinese open-source AI projects with English sites and plain-English descriptions.',
    url: 'https://www.zkwatcher.top/chinese-ai',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Chinese Open-Source AI')}&desc=${encodeURIComponent('International sites directory')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'Are these AI models open source?', answer: 'Most of them open-source their model weights (e.g. DeepSeek, Qwen, GLM, 01.AI Yi), often under permissive licenses. Check each project for its exact license and terms.' },
  { question: 'Can I use the international sites from outside China?', answer: 'Yes — these are the international/English sites and are generally accessible worldwide. Some features may still require an account.' },
  { question: 'Which is best for coding?', answer: 'DeepSeek and Qwen are especially strong for coding and reasoning, and both offer generous free tiers.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
