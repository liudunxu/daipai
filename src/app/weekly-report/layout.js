import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI Weekly Report Generator - One-Click Weekly & Daily Work Reports | AIWatcher',
  description: 'Free online weekly report generator: enter this week\'s key work items and get a clearly structured work report with a weekly summary, next week\'s plan, and issues & risks — ready to copy and submit.',
  keywords: ['weekly report generator', 'daily report generator', 'work report template', 'weekly status report', 'AI report writer', 'work summary'],
  openGraph: {
    title: 'AI Weekly Report Generator - Work Reports in One Click',
    description: 'Enter your key updates, get a structured weekly report',
    url: 'https://www.zkwatcher.top/weekly-report',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI Weekly Report Generator')}&desc=${encodeURIComponent('Work Reports in One Click')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/weekly-report' },
}

const faqs = [
  { question: 'Can I use the generated report as is?', answer: 'It generates a structured draft. Add specific metrics and results before submitting for the best outcome. Everything is generated locally — your content is never uploaded.' },
  { question: 'How do I write a good weekly report?', answer: 'Describe work as "results + metrics + impact" rather than listing activities. Make next week\'s plan measurable, and pair every issue or risk with your mitigation plan.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}