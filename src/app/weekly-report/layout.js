import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI周报生成器 - 一键生成工作周报/日报 | AI观察',
  description: '免费在线周报生成器：输入本周工作要点，一键生成结构清晰的工作周报/日报，含本周总结、下周计划、问题风险，可直接复制提交。',
  keywords: ['周报生成器', '日报生成器', '工作周报', '周报模板', 'AI写周报', '工作总结'],
  openGraph: {
    title: 'AI周报生成器 - 一键生成工作周报',
    description: '填工作要点，生成结构清晰的周报',
    url: 'https://www.zkwatcher.top/weekly-report',
    siteName: 'AI观察',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI周报生成器')}&desc=${encodeURIComponent('一键生成工作周报')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/weekly-report' },
}

const faqs = [
  { question: '生成的周报能直接用吗？', answer: '生成的是结构化草稿，建议补充具体数据/成果后提交，效果更佳。工具在本地生成，不上传你的内容。' },
  { question: '怎么写好周报？', answer: '用「成果 + 数据 + 价值」描述工作，而非罗列动作；下周计划要可衡量；问题风险附上你的应对思路。' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
