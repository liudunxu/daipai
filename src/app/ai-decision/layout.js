import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Daily AI Decision Puzzle - Compare AI Model Judgments',
  description: 'Solve a new tic-tac-toe decision puzzle every day, compare free AI decision models, and see their choices, confidence, and probability distributions.',
  keywords: ['AI decision model', 'AI decision puzzle', 'decision model benchmark', 'AI probability', 'tic-tac-toe AI'],
  openGraph: {
    title: 'Daily AI Decision Puzzle',
    description: 'Can AI decision models find the best move? Pick yours and compare their judgments.',
    url: 'https://www.zkwatcher.top/ai-decision',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Daily AI Decision Puzzle')}&desc=${encodeURIComponent('Compare AI choices and confidence')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/ai-decision' },
}

const faqs = [
  { question: 'What is a decision model?', answer: 'A decision model returns structured judgments such as a choice, true-or-false probability, or score instead of conversational text. It can also provide probabilities for each option.' },
  { question: 'How is the best move calculated?', answer: 'A minimax solver explores every legal continuation of the tic-tac-toe board and assumes both players choose optimally. Each daily position has one unique best move.' },
  { question: 'Do models run when I visit the page?', answer: 'No. A scheduled server job queries each model once per day and stores the results in Redis. Visitors can play without making model requests or needing an API key.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
