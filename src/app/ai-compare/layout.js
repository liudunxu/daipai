import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI大模型对比 - ChatGPT/Claude/DeepSeek/Gemini 哪个好 | AI观察',
  description: '免费在线 AI 大模型对比工具：选择 ChatGPT、Claude、DeepSeek、Gemini、Kimi、通义千问等，侧边对比强项、适用场景、中文能力与开源情况，帮你选对 AI 工具。',
  keywords: ['AI大模型对比', 'ChatGPT和Claude哪个好', 'DeepSeek对比', 'AI工具对比', '大模型选择', 'Gemini对比'],
  openGraph: {
    title: 'AI大模型对比 - ChatGPT/Claude/DeepSeek 哪个好',
    description: '选两个模型侧边对比，帮你选对AI',
    url: 'https://www.zkwatcher.top/ai-compare',
    siteName: 'AI观察',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI大模型对比')}&desc=${encodeURIComponent('ChatGPT/Claude/DeepSeek哪个好')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/ai-compare' },
}

const faqs = [
  { question: '怎么选适合自己的 AI 大模型？', answer: '看你的核心场景：写作/长文可选 Claude，编程/推理可选 DeepSeek 或 ChatGPT，中文长文档可选 Kimi/通义，多模态可选 Gemini。没有绝对最好，只有最合适。' },
  { question: '对比信息准确吗？', answer: '本页为一般性参考，模型能力与政策更新很快，具体请以各官方最新说明为准。' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
