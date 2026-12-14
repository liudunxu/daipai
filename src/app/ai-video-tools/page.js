import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'

const TOOLS = [
  { name: 'Runway', url: 'https://runwayml.com', desc: 'Professional-grade text/image-to-video (Gen-4) with motion brush and camera controls. A favorite of filmmakers and ad creators.', tags: ['Cinematic', 'Pro controls'] },
  { name: 'Sora (OpenAI)', url: 'https://sora.com', desc: 'OpenAI\'s video model with storyboard, remix and blend tools. Included with ChatGPT Plus/Pro plans.', tags: ['Storyboard', 'ChatGPT plans'] },
  { name: 'Google Veo / Flow', url: 'https://deepmind.google/technologies/veo/', desc: 'Google\'s flagship video model with native audio generation. Use it via the Gemini app or the Flow filmmaking tool.', tags: ['Native audio', 'Filmmaking'] },
  { name: 'Kling AI', url: 'https://klingai.com', desc: 'Kuaishou\'s model, known for realistic human motion and longer clips. Generous free daily credits.', tags: ['Realistic motion', 'Free credits'] },
  { name: 'Pika', url: 'https://pika.art', desc: 'Fast, fun text/image-to-video with viral effects (Pikaffects). Great for quick social clips; has a free tier.', tags: ['Social clips', 'Free tier'] },
  { name: 'Luma Dream Machine', url: 'https://lumalabs.ai/dream-machine', desc: 'Fast, realistic generation with keyframe control between start and end images. Has a free tier.', tags: ['Keyframes', 'Free tier'] },
  { name: 'HeyGen', url: 'https://www.heygen.com', desc: 'AI avatar spokesperson videos with video translation and lip-sync. Ideal for marketing and explainer videos.', tags: ['Avatars', 'Translation'] },
  { name: 'Synthesia', url: 'https://www.synthesia.io', desc: 'Enterprise training and how-to videos with AI avatars in 140+ languages. No camera or crew needed.', tags: ['Training', 'Enterprise'] },
  { name: 'OpusClip', url: 'https://www.opus.pro', desc: 'Turns long videos into short viral clips with auto captions and virality scoring. Has a free plan.', tags: ['Repurposing', 'Auto captions'] },
  { name: 'Descript', url: 'https://www.descript.com', desc: 'Edit video by editing the transcript text. Studio Sound cleanup and filler-word removal built in. Free tier.', tags: ['Text-based editing', 'Podcast'] },
]

export default function AiVideoToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🎬 Best AI Video Generators & Editors</h1>
          <p className="text-white/60">Runway, Sora, Veo, Kling, Pika and more — what each is best at</p>
        </header>

        <div className="space-y-3 mb-6">
          {TOOLS.map((t) => (
            <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
              className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all group">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h2 className="text-white font-bold group-hover:text-red-300 transition-colors">{t.name}</h2>
                <span className="text-red-300 text-sm shrink-0">Visit →</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-2">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.tags.map((tag) => <span key={tag} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>)}
              </div>
            </a>
          ))}
        </div>

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="Best AI Video Generators & Editors" url="/ai-video-tools" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How to choose</h2>
          <p>For cinematic shots pick Runway or Veo; for realistic motion pick Kling; for quick social fun pick Pika; for talking-head videos pick HeyGen or Synthesia; for clipping long videos pick OpusClip. Need visuals or voiceover too? See our <a href="/ai-art-tools" className="text-red-300 underline">AI art tools</a> and <a href="/ai-voice-tools" className="text-red-300 underline">AI voice tools</a> directories.</p>
        </div>

        <RelatedTools category="ai-video-tools" />
      </div>
    </div>
  )
}