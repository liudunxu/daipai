import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Best AI Productivity & Office Tools - Notion AI, Copilot, Otter',
  description: 'A directory of the best AI productivity and office tools: Notion AI, Microsoft 365 Copilot, Gemini for Workspace, Grammarly, Otter.ai, Fireflies, Motion, Reclaim, Superhuman and Zapier. Direct links.',
  keywords: ['AI productivity tools', 'AI office tools', 'Notion AI', 'Microsoft Copilot', 'AI meeting notes', 'AI scheduling', 'AI email'],
  alternates: { canonical: 'https://www.zkwatcher.top/ai-productivity-tools' },
  openGraph: {
    title: 'Best AI Productivity & Office Tools',
    description: 'Notion AI, Copilot, Gemini, Otter, Motion and more — what each is best at.',
    url: 'https://www.zkwatcher.top/ai-productivity-tools',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Best AI Productivity Tools')}&desc=${encodeURIComponent('Notion AI, Copilot, Otter, Motion')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'What are the best AI productivity tools?', answer: 'Notion AI for notes and workspace Q&A, Microsoft 365 Copilot or Gemini for office suites, Otter.ai / Fireflies for meeting notes, Motion / Reclaim for scheduling, and Zapier for automation.' },
  { question: 'Can AI take meeting notes automatically?', answer: 'Yes — Otter.ai and Fireflies.ai join your Zoom / Meet / Teams calls, transcribe them in real time and produce summaries with action items. Both have free tiers.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}