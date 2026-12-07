import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Best AI Art & Image Generators - Midjourney, DALL-E, Stable Diffusion',
  description: 'A directory of the best AI art and image generators: Midjourney, DALL-E, Stable Diffusion, Flux, Leonardo, Ideogram, Adobe Firefly and more. What each is best at, with direct links.',
  keywords: ['AI art generator', 'AI image generator', 'Midjourney', 'DALL-E', 'Stable Diffusion', 'Flux', 'AI drawing tools', 'text to image'],
  alternates: { canonical: 'https://www.zkwatcher.top/ai-art-tools' },
  openGraph: {
    title: 'Best AI Art & Image Generators',
    description: 'Midjourney, DALL-E, Stable Diffusion, Flux and more — what each is best at.',
    url: 'https://www.zkwatcher.top/ai-art-tools',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Best AI Art Generators')}&desc=${encodeURIComponent('Midjourney, DALL-E, SD, Flux')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'Which AI image generator is best?', answer: 'It depends on your goal: Midjourney for artistic quality, DALL-E for ease and prompt-following, Stable Diffusion / Flux for open-source control, Ideogram for readable text in images.' },
  { question: 'Are there free AI image generators?', answer: 'Yes — Bing Image Creator (DALL-E), Leonardo.ai and Ideogram offer free tiers, and Stable Diffusion / Flux can be run locally for free.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
