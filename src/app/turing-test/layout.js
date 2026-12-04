import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: '图灵测试挑战 - 你能分辨AI和人类吗？| AI观察',
  description: '趣味图灵测试小游戏：每轮两段文字，一段是 AI 风格、一段是人类写的，你能分辨出来吗？测测你对 AI 味道的敏感度。免费、可分享。',
  keywords: ['图灵测试', 'AI还是人类', '分辨AI', 'AI写作', '图灵测试游戏'],
  openGraph: {
    title: '图灵测试挑战 - 你能分辨AI和人类吗？',
    description: '趣味图灵测试，测测你对AI味道的敏感度',
    url: 'https://www.zkwatcher.top/turing-test',
    siteName: 'AI观察',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('图灵测试挑战')}&desc=${encodeURIComponent('你能分辨AI和人类吗')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/turing-test' },
}

const faqs = [
  { question: '什么是图灵测试？', answer: '图灵测试由艾伦·图灵提出：如果一台机器的表达让人类无法可靠地与真人区分，就可认为它表现出智能。本游戏是它的趣味简化版。' },
  { question: 'AI 写的文字有什么特征？', answer: 'AI 文本常更工整、模板化、面面俱到但偏空泛；人类表达往往更口语、有具体细节和情绪。但这只是倾向，并非绝对。' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
