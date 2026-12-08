import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Best AI Video Generators - Runway, Sora, Pika, Kling, Veo',
  description: 'A directory of the best AI video generators and editors: Runway, Sora, Pika, Kling, Luma, Google Veo, HeyGen, Synthesia, OpusClip and Descript. What each is best at, with direct links.',
  keywords: ['AI video generator', 'text to video', 'Runway', 'Sora', 'Pika', 'Kling AI', 'Veo', 'AI video editing', 'AI avatar video'],
  alternates: { canonical: 'https://www.zkwatcher.top/ai-video-tools' },
  openGraph: {
    title: 'Best AI Video Generators',
    description: 'Runway, Sora, Pika, Kling, Veo and more — what each is best at.',
    url: 'https://www.zkwatcher.top/ai-video-tools',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Best AI Video Generators')}&desc=${encodeURIComponent('Runway, Sora, Pika, Kling, Veo')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'Which AI video generator is best?', answer: 'For cinematic quality pick Runway or Google Veo; for realistic motion pick Kling; for quick, fun social clips pick Pika; for talking-avatar videos pick HeyGen or Synthesia; for turning long videos into shorts pick OpusClip.' },
  { question: 'Are there free AI video generators?', answer: 'Yes — Pika, Kling, Luma Dream Machine and Runway offer free credits or tiers, and OpusClip has a free plan. Sora is included with paid ChatGPT plans.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}