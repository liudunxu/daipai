import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'

const TOOLS = [
  { name: 'Midjourney', url: 'https://www.midjourney.com', desc: 'Widely regarded as the best for artistic, stylized images. Produces striking, painterly results; paid, runs via web/Discord.', tags: ['Artistic', 'Paid'] },
  { name: 'DALL-E (ChatGPT / Bing)', url: 'https://openai.com/dall-e-3', desc: 'OpenAI\'s image model, great at following prompts precisely. Use it inside ChatGPT or free via Bing Image Creator.', tags: ['Easy', 'Free via Bing'] },
  { name: 'Stable Diffusion', url: 'https://stability.ai', desc: 'The leading open-source image model. Run it locally for free and full control, with a huge ecosystem of models and LoRAs.', tags: ['Open source', 'Free locally'] },
  { name: 'Flux (Black Forest Labs)', url: 'https://blackforestlabs.ai', desc: 'A newer open-weight model family known for excellent prompt adherence and realism, from the original Stable Diffusion team.', tags: ['Open weights', 'Realistic'] },
  { name: 'Leonardo.ai', url: 'https://leonardo.ai', desc: 'A popular generator with fine-tuned models and a daily free credit allowance. Great for game assets and concept art.', tags: ['Free tier', 'Game art'] },
  { name: 'Ideogram', url: 'https://ideogram.ai', desc: 'Especially good at rendering readable text inside images — ideal for logos, posters and typography. Has a free tier.', tags: ['Text in images', 'Free tier'] },
  { name: 'Adobe Firefly', url: 'https://firefly.adobe.com', desc: 'Adobe\'s generator, trained on licensed content and integrated with Photoshop. Good for commercially-safe assets.', tags: ['Commercial-safe', 'Photoshop'] },
  { name: 'Recraft', url: 'https://www.recraft.ai', desc: 'Focused on design-grade output: vector art, icons and illustrations with consistent style control. Has a free tier.', tags: ['Vector', 'Design'] },
  { name: 'Krea', url: 'https://www.krea.ai', desc: 'Real-time generation and enhancement, great for rapid iteration, upscaling and live canvas workflows.', tags: ['Real-time', 'Upscale'] },
  { name: 'Bing Image Creator', url: 'https://www.bing.com/images/create', desc: 'Free DALL-E-powered image generation built into Bing. The easiest way to start making AI images for free.', tags: ['Free', 'Easy'] },
]

export default function AiArtToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-fuchsia-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🎨 Best AI Art & Image Generators</h1>
          <p className="text-white/60">Midjourney, DALL-E, Stable Diffusion, Flux and more — what each is best at</p>
        </header>

        <div className="space-y-3 mb-6">
          {TOOLS.map((t) => (
            <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
              className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all group">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h2 className="text-white font-bold group-hover:text-fuchsia-300 transition-colors">{t.name}</h2>
                <span className="text-fuchsia-300 text-sm shrink-0">Visit →</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-2">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.tags.map((tag) => <span key={tag} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>)}
              </div>
            </a>
          ))}
        </div>

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="Best AI Art & Image Generators" url="/ai-art-tools" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How to choose</h2>
          <p>For artistic quality pick Midjourney; for ease and prompt-following pick DALL-E; for free, full control pick Stable Diffusion or Flux; for readable text in images pick Ideogram. Want ready-made prompts? Try our <a href="/draw-prompts" className="text-fuchsia-300 underline">AI art prompt library</a>.</p>
        </div>

        <RelatedTools category="ai-art-tools" />
      </div>
    </div>
  )
}
