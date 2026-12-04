'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

const CATS = ['全部', '人物', '风景', '国风', '科幻', '动物', '产品']

const PROMPTS = [
  { cat: '人物', title: '电影感人像', en: 'cinematic portrait of a young woman, soft rim lighting, shallow depth of field, 85mm lens, film grain, highly detailed, 8k' },
  { cat: '人物', title: '赛博朋克角色', en: 'cyberpunk character, neon-lit city background, glowing implants, leather jacket, dramatic lighting, ultra detailed, concept art' },
  { cat: '人物', title: '水彩少女', en: 'watercolor illustration of a girl reading under a tree, soft pastel colors, loose brush strokes, dreamy atmosphere, white background' },
  { cat: '人物', title: '职场商务照', en: 'professional business portrait, confident smile, studio lighting, neutral background, sharp focus, corporate headshot, 4k' },
  { cat: '风景', title: '日照金山', en: 'majestic snow mountain at sunrise, golden light on peaks, sea of clouds below, epic landscape, wide angle, highly detailed, 8k' },
  { cat: '风景', title: '海边日落', en: 'serene beach at sunset, warm orange and pink sky, gentle waves, long exposure, reflections on wet sand, tranquil, photorealistic' },
  { cat: '风景', title: '森林晨雾', en: 'misty forest at dawn, sun rays through trees, volumetric fog, mossy ground, atmospheric, nature photography, ultra detailed' },
  { cat: '风景', title: '星空银河', en: 'milky way over a mountain lake, starry night, long exposure, reflection on water, astrophotography, vivid colors, 8k' },
  { cat: '国风', title: '水墨山水', en: 'traditional Chinese ink wash painting, mountains and rivers, minimalist, negative space, rice paper texture, elegant, song dynasty style' },
  { cat: '国风', title: '敦煌飞天', en: 'Dunhuang flying apsara, flowing ribbons, mural art style, rich mineral pigments, graceful pose, ancient Chinese art, highly detailed' },
  { cat: '国风', title: '古风庭院', en: 'ancient Chinese courtyard, pavilion, lotus pond, lanterns, mist, guofeng illustration, soft colors, intricate architecture, serene' },
  { cat: '国风', title: '青花瓷韵', en: 'blue and white porcelain pattern, elegant floral motifs, cobalt blue on white, traditional Chinese ceramic art, symmetrical, detailed' },
  { cat: '科幻', title: '未来城市', en: 'futuristic megacity, flying vehicles, towering skyscrapers, neon holograms, rain-slicked streets, blade runner style, cinematic, 8k' },
  { cat: '科幻', title: '太空站', en: 'massive space station orbiting Earth, solar panels, stars, realistic sci-fi, hard surface detail, dramatic lighting, concept art' },
  { cat: '科幻', title: '机甲战士', en: 'giant mecha robot, battle-worn armor, glowing core, dynamic pose, industrial background, mecha anime style, ultra detailed' },
  { cat: '科幻', title: '外星生态', en: 'alien planet landscape, bioluminescent plants, twin moons, exotic flora, surreal atmosphere, sci-fi concept art, vivid colors' },
  { cat: '动物', title: '威严雄狮', en: 'majestic lion portrait, golden mane, intense gaze, savanna at dusk, wildlife photography, shallow depth of field, highly detailed' },
  { cat: '动物', title: '雪中狐狸', en: 'red fox in snowy forest, falling snow, soft light, fluffy fur detail, wildlife photography, serene winter scene, 8k' },
  { cat: '动物', title: '深海鲸鱼', en: 'giant whale in deep ocean, sun rays from surface, tiny diver for scale, bioluminescence, awe-inspiring, underwater photography' },
  { cat: '动物', title: '可爱猫咪插画', en: 'cute fluffy cat illustration, big eyes, cozy sweater, warm colors, children book style, soft lighting, adorable' },
  { cat: '产品', title: '香水瓶广告', en: 'luxury perfume bottle, studio product photography, soft gradient background, water splashes, elegant lighting, commercial shot, 8k' },
  { cat: '产品', title: '运动鞋特写', en: 'sneaker product shot, dynamic angle, floating, vibrant gradient background, studio lighting, commercial advertising, ultra detailed' },
  { cat: '产品', title: '美食摄影', en: 'gourmet burger, fresh ingredients, dramatic lighting, dark background, food photography, steam, appetizing, macro detail' },
  { cat: '产品', title: '科技耳机', en: 'wireless headphones, minimalist product render, matte finish, soft studio light, clean background, tech advertising, 3d render' },
]

export default function DrawPrompts() {
  const [cat, setCat] = useState('全部')
  const [q, setQ] = useState('')
  const [copiedIdx, setCopiedIdx] = useState(null)

  const list = PROMPTS.filter(p =>
    (cat === '全部' || p.cat === cat) &&
    (!q.trim() || p.title.includes(q.trim()) || p.en.toLowerCase().includes(q.trim().toLowerCase()))
  )

  const copy = async (text, idx) => {
    try { await navigator.clipboard.writeText(text); setCopiedIdx(idx); setTimeout(() => setCopiedIdx(null), 1500) }
    catch { alert('复制失败，请手动选择复制') }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-fuchsia-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🎨 AI 绘画提示词库</h1>
          <p className="text-white/60">精选 Midjourney / Stable Diffusion 提示词，一键复制即用</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 搜索提示词（如：日落 / 国风 / 机甲）"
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
                  {copiedIdx === i ? '✓ 已复制' : '复制'}
                </button>
              </div>
              <p className="text-white/60 text-xs font-mono leading-relaxed break-words">{p.en}</p>
            </div>
          ))}
          {list.length === 0 && <p className="text-white/40 text-center py-8">没有匹配的提示词</p>}
        </div>

        <AdBanner className="mb-6" />

        <div className="mb-6"><ShareButtons title="AI绘画提示词库 - Midjourney/SD 提示词大全" url="/draw-prompts" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">提示词怎么写更好？</h2>
          <p>按「<strong className="text-white/80">主体 + 风格 + 光影 + 构图 + 画质词</strong>」组织，越具体越可控。常用画质词：<code className="text-fuchsia-300">8k, highly detailed, masterpiece, cinematic lighting</code>。想要某风格可加 <code className="text-fuchsia-300">watercolor / ink wash / cyberpunk / concept art</code> 等。</p>
        </div>

        <RelatedTools category="draw-prompts" />
      </div>
    </div>
  )
}
