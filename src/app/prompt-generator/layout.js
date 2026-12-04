import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI提示词生成器 - 一键生成高质量Prompt | AI观察',
  description: '免费在线 AI 提示词生成器：选择写作/编程/营销/学习/AI绘画等场景，输入任务，一键生成结构化高质量 Prompt，可直接粘贴到 ChatGPT、Claude、DeepSeek 使用。',
  keywords: ['提示词生成器', 'prompt生成器', 'AI提示词', 'ChatGPT提示词', 'Prompt工具', 'AI写作提示词'],
  openGraph: {
    title: 'AI提示词生成器 - 一键生成高质量Prompt',
    description: '选场景+填任务，生成结构化Prompt',
    url: 'https://www.zkwatcher.top/prompt-generator',
    siteName: 'AI观察',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI提示词生成器')}&desc=${encodeURIComponent('一键生成高质量Prompt')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/prompt-generator' },
}

const faqs = [
  { question: '生成的提示词怎么用？', answer: '点击复制，粘贴到 ChatGPT、Claude、DeepSeek、Kimi 等任意 AI 对话框，按需微调后即可得到更专业、更可控的回答。' },
  { question: '为什么结构化提示词效果更好？', answer: '明确「角色 + 任务 + 背景 + 要求 + 输出格式」能大幅减少 AI 的歧义理解，让输出更贴合你的需求，这是提示词工程的核心方法。' },
  { question: '这个工具收费吗？', answer: '完全免费，无需注册，在浏览器本地生成，不上传你的输入内容。' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
