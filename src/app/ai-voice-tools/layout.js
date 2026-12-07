import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Best AI Voice & Dubbing Tools - ElevenLabs, Murf, Play.ht',
  description: 'A directory of the best AI voice, text-to-speech and dubbing tools: ElevenLabs, Murf, Play.ht, Speechify, Lovo, Descript and more. What each is best at, with direct links.',
  keywords: ['AI voice generator', 'AI dubbing', 'text to speech', 'ElevenLabs', 'AI voiceover', 'Murf', 'Play.ht', 'AI voice cloning'],
  alternates: { canonical: 'https://www.zkwatcher.top/ai-voice-tools' },
  openGraph: {
    title: 'Best AI Voice & Dubbing Tools',
    description: 'ElevenLabs, Murf, Play.ht and more — what each is best at.',
    url: 'https://www.zkwatcher.top/ai-voice-tools',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Best AI Voice & Dubbing Tools')}&desc=${encodeURIComponent('ElevenLabs, Murf, Play.ht')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'What is the best AI voice generator?', answer: 'ElevenLabs is widely regarded as the most natural-sounding for text-to-speech and voice cloning. Murf and Play.ht are strong for studio-style voiceovers, and Speechify is great for reading text aloud.' },
  { question: 'Can AI dub videos into other languages?', answer: 'Yes — tools like ElevenLabs, HeyGen and Rask can translate and dub video into other languages, often preserving the original voice. Check each tool for supported languages.' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
