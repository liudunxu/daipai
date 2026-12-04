import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI井字棋 - 挑战不可战胜的AI | AI观察',
  description: '在线 AI 井字棋小游戏，对手是采用极小极大算法的 AI，理论上不可战胜。你能逼平它吗？免费、无需下载，锻炼策略思维。',
  keywords: ['AI井字棋', '井字棋', 'tic tac toe', 'AI小游戏', '极小极大算法', '人机对战'],
  openGraph: {
    title: 'AI井字棋 - 挑战不可战胜的AI',
    description: '对手是极小极大算法AI，你能逼平它吗？',
    url: 'https://www.zkwatcher.top/ai-tictactoe',
    siteName: 'AI观察',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI井字棋')}&desc=${encodeURIComponent('挑战不可战胜的AI')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/ai-tictactoe' },
}

const faqs = [
  { question: 'AI 井字棋能赢吗？', answer: 'AI 采用极小极大（Minimax）算法，会遍历所有可能走法，理论上不可战胜。双方都最优时结果必然是平局。你的目标是不犯错、逼平 AI。' },
  { question: '什么是极小极大算法？', answer: '极小极大是博弈论中的经典决策算法：AI 假设对手也走最优步，递归评估每种走法的最终结果，选择对自己最有利的那一步。它是很多棋类 AI 的基础。' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
