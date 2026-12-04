import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI替代指数测试 - 你的工作会被AI取代吗？| AI观察',
  description: '8 道题测出你的工作被 AI 取代的概率（AI替代指数）。了解哪些能力更难被自动化，提前规划 AI 时代的职业方向。免费测试，结果可分享。',
  keywords: ['AI替代指数', '工作会被AI取代吗', 'AI职业测试', '人工智能取代工作', 'AI时代职业'],
  openGraph: {
    title: 'AI替代指数测试 - 你的工作会被AI取代吗？',
    description: '8道题测出你的工作被AI取代的概率',
    url: 'https://www.zkwatcher.top/ai-quiz',
    siteName: 'AI观察',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI替代指数测试')}&desc=${encodeURIComponent('你的工作会被AI取代吗')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/ai-quiz' },
}

const faqs = [
  { question: 'AI替代指数是怎么算的？', answer: '基于你工作的重复性、规则化程度、创造性、人际共情、物理操作、临场决策等维度打分，综合估算受 AI 影响的程度。它是趣味参考，不是严谨预测。' },
  { question: '结果准确吗？', answer: '本测试仅供娱乐和启发思考，不构成职业或投资建议。AI 对不同岗位的影响复杂且快速变化，请结合自身情况判断。' },
  { question: '哪些能力更难被 AI 取代？', answer: '通常而言，高度创造性、深度人际共情、复杂物理环境操作、以及应对未知情境的临场决策，是现阶段 AI 较难完全替代的能力。' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
