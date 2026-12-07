import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'AI Art Prompt Library - Midjourney & Stable Diffusion Prompts | AIWatcher',
  description: 'Free AI art prompt library: hand-picked, high-quality Midjourney / Stable Diffusion prompts for portraits, landscapes, Chinese style, sci-fi, animals and products. One-click copy, ready to use.',
  keywords: ['AI art prompts', 'Midjourney prompts', 'Stable Diffusion prompts', 'AI image prompts', 'art prompt library', 'AI art keywords'],
  openGraph: {
    title: 'AI Art Prompt Library - Midjourney & Stable Diffusion Prompts',
    description: 'Hand-picked art prompts, one-click copy',
    url: 'https://www.zkwatcher.top/draw-prompts',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('AI Art Prompt Library')}&desc=${encodeURIComponent('Midjourney & Stable Diffusion Prompts')}`, width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.zkwatcher.top/draw-prompts' },
}

const faqs = [
  { question: 'How do I use these prompts?', answer: 'Click to copy the English prompt and paste it into Midjourney, Stable Diffusion, DALL·E or similar tools. Swap the subject or style words to fit your needs.' },
  { question: 'What makes a good prompt structure?', answer: 'Organize it as "subject + style + lighting + composition + quality modifiers" — the more specific, the more control. Quality modifiers like 8k, highly detailed and masterpiece improve the finish.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}