'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import { AdBanner } from '../../components/Ads'
import RelatedTools from '../../components/RelatedTools'

// Key takeaways from the keynote
const speechContent = [
  {
    title: 'The Inference Era Arrives',
    icon: '🚀',
    points: [
      'AI has fully shifted from the "training era" to the "inference era"',
      'Inference compute demand will grow 100x over the next 18 months',
      'Falling token costs are fueling an explosion of AI applications',
      'AI compute demand will reach at least $1 trillion by 2027'
    ]
  },
  {
    title: 'Blackwell & Rubin Order Boom',
    icon: '📊',
    points: [
      'Blackwell and Rubin purchase orders have reached $500 billion',
      'Total orders are expected to top $1 trillion before 2027',
      'The Vera Rubin platform is in full production',
      '350x more compute than the previous generation'
    ]
  },
  {
    title: 'Token Factory Economics',
    icon: '🏭',
    points: [
      'Every company will become an AI factory',
      'Tokens will become the new "electricity"',
      'The CUDA flywheel keeps getting stronger',
      'AI factories will consume enormous amounts of power and chips'
    ]
  },
  {
    title: 'The Agent Revolution',
    icon: '🤖',
    points: [
      'AI agents will reshape the future workplace',
      '80% of SaaS applications will be replaced by agents',
      'OpenClaw is becoming the agent operating system',
      'The "lobster" is the new operating system'
    ]
  },
  {
    title: 'Physical AI & Robotics',
    icon: '🦾',
    points: [
      'Physical AI understands the real physical world',
      'Self-driving will become standard in cars (within 5-10 years)',
      'Humanoid robot commercialization is accelerating',
      'Training AI on synthetic data is going mainstream'
    ]
  },
  {
    title: 'The Data Center Transformation',
    icon: '🏢',
    points: [
      'Shifting from a chip company to AI infrastructure',
      'The new Feynman architecture was unveiled',
      'A full-stack, vertically integrated computing platform',
      'GPU clusters are the heart of AI factories'
    ]
  }
]

// Key technologies and products
const products = [
  { name: 'Vera Rubin', desc: 'Next-gen AI supercomputer with 350x more compute', year: '2026' },
  { name: 'Blackwell', desc: 'Current flagship GPU, with $500B in orders', year: '2024' },
  { name: 'OpenClaw', desc: 'Agent operating system; open-source AI agent framework', year: '2025' },
  { name: 'Feynman', desc: 'Next-gen GPU architecture, expected in 2027', year: '2027' },
  { name: 'CUDA', desc: 'GPU computing platform and core of the developer ecosystem', year: '2006' },
]

export default function NvidiaPage() {
  const [expandedSection, setExpandedSection] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <div className="inline-block px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm mb-4">
            📅 March 16, 2026 · GTC
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4">
            Jensen Huang GTC 2026
            <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"> Keynote Recap</span>
          </h1>
          <p className="text-white/60">
            The key takeaways from Nvidia's CEO keynote — the future of AI, explained in one read
          </p>
        </header>

        {/* Key stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-2xl p-4 text-center border border-green-500/30">
            <div className="text-3xl font-black text-green-400">$1T</div>
            <div className="text-white/60 text-sm">Compute demand by 2027</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-4 text-center border border-purple-500/30">
            <div className="text-3xl font-black text-purple-400">$500B</div>
            <div className="text-white/60 text-sm">Blackwell orders</div>
          </div>
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-4 text-center border border-blue-500/30">
            <div className="text-3xl font-black text-blue-400">350x</div>
            <div className="text-white/60 text-sm">Rubin compute gain</div>
          </div>
          <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl p-4 text-center border border-orange-500/30">
            <div className="text-3xl font-black text-orange-400">80%</div>
            <div className="text-white/60 text-sm">Of SaaS to be replaced</div>
          </div>
        </div>

        {/* Six key takeaways */}
        <div className="space-y-4 mb-10">
          {speechContent.map((section, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedSection(expandedSection === index ? -1 : index)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-2xl">{section.icon}</span>
                <span className="flex-1 text-white font-bold text-lg">{section.title}</span>
                <span className={`text-white/40 transition-transform ${expandedSection === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {expandedSection === index && (
                <div className="px-5 pb-5">
                  <ul className="space-y-3">
                    {section.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-white/70">
                        <span className="text-green-400 mt-1">✓</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Key technologies and products */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10">
          <h2 className="text-xl font-bold text-white mb-4 text-center">🔬 Key Technologies & Products</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {products.map((product, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                  {product.year}
                </div>
                <div>
                  <div className="text-white font-bold">{product.name}</div>
                  <div className="text-white/50 text-xs">{product.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source links */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-white mb-4 text-center">📖 Related Coverage</h2>
          <div className="space-y-3">
            <a href="https://finance.sina.com.cn/wm/2026-03-18/doc-inhrikrn3817740.shtml" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
              <span className="text-green-400">📰</span>
              <span className="text-white/80 text-sm">Sina Finance: The inference era is here — at least $1 trillion in revenue by 2027</span>
            </a>
            <a href="https://www.infoq.cn/article/MSc2PuVcBuYd1afpAGC1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
              <span className="text-blue-400">📰</span>
              <span className="text-white/80 text-sm">InfoQ: Every SaaS company will disappear</span>
            </a>
            <a href="https://zhuanlan.zhihu.com/p/2017120836344100825" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
              <span className="text-purple-400">📰</span>
              <span className="text-white/80 text-sm">Zhihu: The complete GTC 2026 recap</span>
            </a>
          </div>
        </div>

        {/* Ad */}
        <div className="mb-8">
          <AdBanner />
        </div>

        {/* Share */}
        <ShareButtons title="Jensen Huang GTC 2026 Keynote Recap - Nvidia AI News" url="/nvidia" />

        {/* Related */}
        <RelatedTools category="nvidia" />

        {/* Footer */}
        <footer className="mt-8 text-center">
          <a href="/nav" className="text-white/40 hover:text-white/60 text-sm">
            ← More tools
          </a>
        </footer>
      </div>
    </div>
  )
}
