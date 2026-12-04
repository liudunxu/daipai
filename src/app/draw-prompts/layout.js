import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI绘画提示词库 - Midjourney/Stable Diffusion 提示词大全 | AI观察',
  description: '免费 AI 绘画提示词库：精选人物、风景、国风、科幻、动物、产品等高质量 Midjourney / Stable Diffusion 提示词，中英文对照，一键复制即用。',
  keywords: ['AI绘画提示词', 'Midjourney提示词', 'Stable Diffusion提示词', 'AI画图咒语', '绘画prompt', 'AI绘画关键词'],
  openGraph: {
    title: 'AI绘画提示词库 - Midjourney/SD 提示词大全',
    description: '精选绘画提示词，中英对照一键复制',
    url: 'https://www.zkwatcher.top/draw-prompts',
    siteName: 'AI观察',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI绘画提示词库')}&desc=${encodeURIComponent('Midjourney/SD提示词大全')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/draw-prompts' },
}

const faqs = [
  { question: '这些提示词怎么用？', answer: '点击复制英文 prompt，粘贴到 Midjourney、Stable Diffusion、DALL·E 等工具即可。可按需替换主体、风格词。' },
  { question: '提示词结构有什么讲究？', answer: '一般按「主体 + 风格 + 光影 + 构图 + 画质词」组织，越具体越可控。画质词如 8k, highly detailed, masterpiece 能提升质感。' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
