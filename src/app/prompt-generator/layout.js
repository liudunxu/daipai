import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI Prompt Generator - High-Quality Prompts in One Click | AIWatcher',
  description: 'Free online AI prompt generator: pick a scenario (writing, coding, marketing, learning, AI art and more), enter your task, and get a structured, high-quality prompt ready to paste into ChatGPT, Claude or DeepSeek.',
  keywords: ['AI prompt generator', 'prompt generator', 'ChatGPT prompts', 'AI prompts', 'prompt engineering tool', 'AI writing prompts'],
  openGraph: {
    title: 'AI Prompt Generator - High-Quality Prompts in One Click',
    description: 'Pick a scenario, enter your task, get a structured prompt',
    url: 'https://www.zkwatcher.top/prompt-generator',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI Prompt Generator')}&desc=${encodeURIComponent('High-Quality Prompts in One Click')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/prompt-generator' },
}

const faqs = [
  { question: 'How do I use the generated prompt?', answer: 'Click copy, paste it into ChatGPT, Claude, DeepSeek, Kimi or any AI chat, and tweak it as needed for more professional, predictable answers.' },
  { question: 'Why do structured prompts work better?', answer: 'A clear "role + task + context + requirements + output format" greatly reduces ambiguity, so the output matches your needs more closely. This is the core method of prompt engineering.' },
  { question: 'Is this tool free?', answer: 'Completely free, no sign-up required. Everything is generated locally in your browser — your input is never uploaded.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}