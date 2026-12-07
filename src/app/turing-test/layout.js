import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Turing Test Challenge - Can You Tell AI from Human? | AIWatcher',
  description: 'A fun Turing Test game: each round shows two paragraphs — one AI-style, one human. Can you tell them apart? Test your radar for AI writing. Free and shareable.',
  keywords: ['Turing test', 'AI or human', 'spot AI writing', 'human or AI quiz', 'Turing test game', 'AI writing detection'],
  openGraph: {
    title: 'Turing Test Challenge - Can You Tell AI from Human?',
    description: 'A fun Turing Test — how good is your radar for AI writing?',
    url: 'https://www.zkwatcher.top/turing-test',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Turing Test Challenge')}&desc=${encodeURIComponent('Can You Tell AI from Human?')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/turing-test' },
}

const faqs = [
  { question: 'What is the Turing Test?', answer: 'Proposed by Alan Turing: if a machine\'s responses cannot be reliably distinguished from a human\'s, it can be said to exhibit intelligence. This game is a fun, simplified version of that idea.' },
  { question: 'What does AI-written text look like?', answer: 'AI text is often more polished, formulaic, and comprehensive but vague; human writing tends to be more casual, with specific details and emotion. These are tendencies, not absolute rules.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}