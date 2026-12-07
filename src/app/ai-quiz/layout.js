import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI Replacement Index Quiz - Will AI Replace Your Job? | AIWatcher',
  description: 'Take this 8-question quiz to find out how likely AI is to replace your job (your AI Replacement Index). Learn which skills are hardest to automate and plan your career for the AI era. Free, with shareable results.',
  keywords: ['AI replacement index', 'will AI replace my job', 'AI career quiz', 'AI job automation', 'jobs safe from AI', 'future of work AI'],
  openGraph: {
    title: 'AI Replacement Index Quiz - Will AI Replace Your Job?',
    description: '8 questions to find out how likely AI is to replace your job',
    url: 'https://www.zkwatcher.top/ai-quiz',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI Replacement Index Quiz')}&desc=${encodeURIComponent('Will AI Replace Your Job?')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/ai-quiz' },
}

const faqs = [
  { question: 'How is the AI Replacement Index calculated?', answer: 'It scores your job across dimensions like repetitiveness, rule-based structure, creativity, interpersonal empathy, physical work, and on-the-spot decision-making, then combines them into an estimate of how much AI could affect your role. It is a fun reference, not a rigorous prediction.' },
  { question: 'Are the results accurate?', answer: 'This quiz is for entertainment and reflection only — it is not career or investment advice. AI\'s impact on different jobs is complex and changes fast, so use your own judgment for your situation.' },
  { question: 'Which skills are hardest for AI to replace?', answer: 'In general, highly creative work, deep interpersonal empathy, operating in complex physical environments, and making decisions in unfamiliar situations are the abilities AI currently struggles to fully replace.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}