'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

const CATS = ['All', 'People', 'Landscape', 'Chinese Style', 'Sci-Fi', 'Animals', 'Products']

const PROMPTS = [
  { cat: 'People', title: 'Cinematic Portrait', en: 'cinematic portrait of a young woman, soft rim lighting, shallow depth of field, 85mm lens, film grain, highly detailed, 8k' },
  { cat: 'People', title: 'Cyberpunk Character', en: 'cyberpunk character, neon-lit city background, glowing implants, leather jacket, dramatic lighting, ultra detailed, concept art' },
  { cat: 'People', title: 'Watercolor Girl', en: 'watercolor illustration of a girl reading under a tree, soft pastel colors, loose brush strokes, dreamy atmosphere, white background' },
  { cat: 'People', title: 'Business Headshot', en: 'professional business portrait, confident smile, studio lighting, neutral background, sharp focus, corporate headshot, 4k' },
  { cat: 'Landscape', title: 'Golden Mountain Sunrise', en: 'majestic snow mountain at sunrise, golden light on peaks, sea of clouds below, epic landscape, wide angle, highly detailed, 8k' },
  { cat: 'Landscape', title: 'Beach Sunset', en: 'serene beach at sunset, warm orange and pink sky, gentle waves, long exposure, reflections on wet sand, tranquil, photorealistic' },
  { cat: 'Landscape', title: 'Misty Forest Dawn', en: 'misty forest at dawn, sun rays through trees, volumetric fog, mossy ground, atmospheric, nature photography, ultra detailed' },
  { cat: 'Landscape', title: 'Milky Way Night Sky', en: 'milky way over a mountain lake, starry night, long exposure, reflection on water, astrophotography, vivid colors, 8k' },
  { cat: 'Chinese Style', title: 'Ink Wash Landscape', en: 'traditional Chinese ink wash painting, mountains and rivers, minimalist, negative space, rice paper texture, elegant, song dynasty style' },
  { cat: 'Chinese Style', title: 'Dunhuang Flying Apsara', en: 'Dunhuang flying apsara, flowing ribbons, mural art style, rich mineral pigments, graceful pose, ancient Chinese art, highly detailed' },
  { cat: 'Chinese Style', title: 'Ancient Chinese Courtyard', en: 'ancient Chinese courtyard, pavilion, lotus pond, lanterns, mist, guofeng illustration, soft colors, intricate architecture, serene' },
  { cat: 'Chinese Style', title: 'Blue & White Porcelain', en: 'blue and white porcelain pattern, elegant floral motifs, cobalt blue on white, traditional Chinese ceramic art, symmetrical, detailed' },
  { cat: 'Sci-Fi', title: 'Futuristic City', en: 'futuristic megacity, flying vehicles, towering skyscrapers, neon holograms, rain-slicked streets, blade runner style, cinematic, 8k' },
  { cat: 'Sci-Fi', title: 'Space Station', en: 'massive space station orbiting Earth, solar panels, stars, realistic sci-fi, hard surface detail, dramatic lighting, concept art' },
  { cat: 'Sci-Fi', title: 'Mecha Warrior', en: 'giant mecha robot, battle-worn armor, glowing core, dynamic pose, industrial background, mecha anime style, ultra detailed' },
  { cat: 'Sci-Fi', title: 'Alien Ecosystem', en: 'alien planet landscape, bioluminescent plants, twin moons, exotic flora, surreal atmosphere, sci-fi concept art, vivid colors' },
  { cat: 'Animals', title: 'Majestic Lion', en: 'majestic lion portrait, golden mane, intense gaze, savanna at dusk, wildlife photography, shallow depth of field, highly detailed' },
  { cat: 'Animals', title: 'Fox in the Snow', en: 'red fox in snowy forest, falling snow, soft light, fluffy fur detail, wildlife photography, serene winter scene, 8k' },
  { cat: 'Animals', title: 'Deep-Sea Whale', en: 'giant whale in deep ocean, sun rays from surface, tiny diver for scale, bioluminescence, awe-inspiring, underwater photography' },
  { cat: 'Animals', title: 'Cute Cat Illustration', en: 'cute fluffy cat illustration, big eyes, cozy sweater, warm colors, children book style, soft lighting, adorable' },
  { cat: 'Products', title: 'Perfume Bottle Ad', en: 'luxury perfume bottle, studio product photography, soft gradient background, water splashes, elegant lighting, commercial shot, 8k' },
  { cat: 'Products', title: 'Sneaker Close-Up', en: 'sneaker product shot, dynamic angle, floating, vibrant gradient background, studio lighting, commercial advertising, ultra detailed' },
  { cat: 'Products', title: 'Food Photography', en: 'gourmet burger, fresh ingredients, dramatic lighting, dark background, food photography, steam, appetizing, macro detail' },
  { cat: 'Products', title: 'Wireless Headphones', en: 'wireless headphones, minimalist product render, matte finish, soft studio light, clean background, tech advertising, 3d render' },
]

export default function DrawPrompts() {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [copiedIdx, setCopiedIdx] = useState(null)

  const list = PROMPTS.filter(p =>
    (cat === 'All' || p.cat === cat) &&
    (!q.trim() || p.title.includes(q.trim()) || p.en.toLowerCase().includes(q.trim().toLowerCase()))
  )

  const copy = async (text, idx) => {
    try { await navigator.clipboard.writeText(text); setCopiedIdx(idx); setTimeout(() => setCopiedIdx(null), 1500) }
    catch { alert('Copy failed. Please select the text and copy it manually') }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-fuchsia-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🎨 AI Art Prompt Library</h1>
          <p className="text-white/60">Hand-picked Midjourney / Stable Diffusion prompts — copy and use in one click</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 Search prompts (e.g. sunset / Chinese style / mecha)"
            className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 mb-3" />
          <div className="flex flex-wrap gap-2">
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-3 py-1 rounded-full text-sm ${cat === c ? 'bg-fuchsia-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          {list.map((p, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-bold text-sm">{p.title} <span className="text-white/30 text-xs">· {p.cat}</span></span>
                <button onClick={() => copy(p.en, i)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium ${copiedIdx === i ? 'bg-green-500 text-white' : 'bg-fuchsia-500 text-white hover:bg-fuchsia-600'}`}>
                  {copiedIdx === i ? '✓ Copied' : 'Copy'}
                </button>
              </div>
              <p className="text-white/60 text-xs font-mono leading-relaxed break-words">{p.en}</p>
            </div>
          ))}
          {list.length === 0 && <p className="text-white/40 text-center py-8">No matching prompts</p>}
        </div>

        <AdBanner className="mb-6" />

        <div className="mb-6"><ShareButtons title="AI Art Prompt Library - Midjourney & Stable Diffusion Prompts" url="/draw-prompts" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How to write better prompts</h2>
          <p>Organize them as <strong className="text-white/80">subject + style + lighting + composition + quality modifiers</strong> — the more specific, the more control. Common quality modifiers: <code className="text-fuchsia-300">8k, highly detailed, masterpiece, cinematic lighting</code>. For a specific style, add <code className="text-fuchsia-300">watercolor / ink wash / cyberpunk / concept art</code> and similar.</p>
        </div>

        <RelatedTools category="draw-prompts" />
      </div>
    </div>
  )
}