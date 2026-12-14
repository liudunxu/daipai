import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'

const TOOLS = [
  { name: 'ElevenLabs', url: 'https://elevenlabs.io', desc: 'Widely regarded as the most natural AI voice: text-to-speech, voice cloning and dubbing in many languages. Has a free tier.', tags: ['Most natural', 'Voice cloning', 'Free tier'] },
  { name: 'Murf', url: 'https://murf.ai', desc: 'Studio-quality AI voiceovers for videos, presentations and ads, with a large voice library and fine control over tone.', tags: ['Voiceover', 'Studio'] },
  { name: 'Play.ht', url: 'https://play.ht', desc: 'Realistic text-to-speech and voice cloning with a wide range of voices and languages, suited to long-form audio.', tags: ['TTS', 'Voice cloning'] },
  { name: 'Speechify', url: 'https://speechify.com', desc: 'Turns any text into audio so you can listen to articles, PDFs and books. Great for reading on the go.', tags: ['Read aloud', 'Productivity'] },
  { name: 'Lovo (Genny)', url: 'https://www.lovo.ai', desc: 'AI voiceover and video tool with expressive voices, aimed at creators and marketing teams.', tags: ['Voiceover', 'Creators'] },
  { name: 'Descript', url: 'https://www.descript.com', desc: 'Edit audio/video by editing text, with "Overdub" voice cloning to fix or generate speech in your own voice.', tags: ['Editing', 'Overdub'] },
  { name: 'Resemble AI', url: 'https://www.resemble.ai', desc: 'Voice cloning and real-time speech-to-speech, focused on custom voices and localization.', tags: ['Voice cloning', 'Localization'] },
  { name: 'WellSaid Labs', url: 'https://wellsaidlabs.com', desc: 'High-quality, ethically-sourced AI voices for professional voiceovers and e-learning.', tags: ['Professional', 'E-learning'] },
  { name: 'Fish Audio', url: 'https://fish.audio', desc: 'Open, fast text-to-speech and voice cloning with a community voice library, popular for multilingual use.', tags: ['Open', 'Multilingual'] },
  { name: 'Azure AI Speech', url: 'https://azure.microsoft.com/products/ai-services/ai-speech', desc: 'Microsoft\'s enterprise text-to-speech and speech recognition, with many languages and neural voices.', tags: ['Enterprise', 'API'] },
]

export default function AiVoiceToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-amber-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🎙️ Best AI Voice & Dubbing Tools</h1>
          <p className="text-white/60">ElevenLabs, Murf, Play.ht and more — natural voices, voiceovers and dubbing</p>
        </header>

        <div className="space-y-3 mb-6">
          {TOOLS.map((t) => (
            <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
              className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all group">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h2 className="text-white font-bold group-hover:text-amber-300 transition-colors">{t.name}</h2>
                <span className="text-amber-300 text-sm shrink-0">Visit →</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-2">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.tags.map((tag) => <span key={tag} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>)}
              </div>
            </a>
          ))}
        </div>

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="Best AI Voice & Dubbing Tools" url="/ai-voice-tools" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">A note on voice cloning</h2>
          <p>Only clone voices you have the rights to (your own, or with consent). Many platforms require consent for cloning, and misuse can violate their terms and the law. Use these tools responsibly.</p>
        </div>

        <RelatedTools category="ai-voice-tools" />
      </div>
    </div>
  )
}
