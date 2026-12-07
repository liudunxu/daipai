import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI Tic-Tac-Toe - Beat the Unbeatable AI | AIWatcher',
  description: 'Play tic-tac-toe online against a minimax AI that is theoretically unbeatable. Can you force a draw? Free, no download required — a quick workout for your strategic thinking.',
  keywords: ['AI tic-tac-toe', 'tic tac toe', 'unbeatable AI', 'minimax algorithm', 'tic tac toe against AI', 'AI mini game'],
  openGraph: {
    title: 'AI Tic-Tac-Toe - Beat the Unbeatable AI',
    description: 'Your opponent is a minimax AI. Can you force a draw?',
    url: 'https://www.zkwatcher.top/ai-tictactoe',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI Tic-Tac-Toe')}&desc=${encodeURIComponent('Beat the Unbeatable AI')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/ai-tictactoe' },
}

const faqs = [
  { question: 'Can you beat the AI at tic-tac-toe?', answer: 'The AI uses the minimax algorithm and explores every possible move, so it is theoretically unbeatable. With perfect play from both sides, the result is always a draw. Your goal: make no mistakes and force a draw against the AI.' },
  { question: 'What is the minimax algorithm?', answer: 'Minimax is a classic decision-making algorithm from game theory: the AI assumes its opponent also plays optimally, recursively evaluates the final outcome of every move, and picks the one most favorable to itself. It is the foundation of many board-game AIs.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}