'use client'

import { useState } from 'react'
import ShareButtons from '../../components/ShareButtons'
import { AdBanner } from '../../components/Ads'
import RelatedTools from '../../components/RelatedTools'

// Alibaba organizational restructuring data
const adjustments = [
  {
    title: 'ATH Business Group Established',
    date: 'March 16, 2026',
    icon: '🎯',
    points: [
      'Alibaba officially established the Alibaba Token Hub (ATH) business group',
      'It stands alongside the E-commerce and Cloud Intelligence groups as a peer',
      'CEO Eddie Wu leads it personally, with five major fronts advancing at once',
      'Consolidates AI businesses including the Tongyi Lab',
      'Business model shifts to "selling tokens / selling services"'
    ]
  },
  {
    title: '1+6+N Framework Adjusted',
    date: '2025',
    icon: '🔄',
    points: [
      'Halted the Alibaba Cloud spin-off',
      'Joe Tsai and Eddie Wu recentralized authority',
      'Jiang Fan joined the core leadership circle',
      'E-commerce business group formed, led by Jiang Fan',
      'Shifted from the aggressive spin-offs of the Daniel Zhang era back to centralization'
    ]
  },
  {
    title: 'AI Strategy Upgraded',
    date: '2025-2026',
    icon: '🤖',
    points: [
      'AI is a "historic opportunity"',
      'AI investment will increase over the next three years',
      'AI + Cloud becomes the core strategy',
      'Jack Ma, Joe Tsai, and Eddie Wu all rallied around AI',
      'Unwavering commitment to expanding AI infrastructure investment'
    ]
  },
  {
    title: 'Leadership Changes',
    date: '2025-2026',
    icon: '👥',
    points: [
      'Joe Tsai also took the chairman role at Cainiao Network',
      'Eddie Wu also took the chairman role at Alibaba Cloud',
      'Jiang Fan was promoted to the Partnership Committee',
      'Wu Jia moved from Taobao & Tmall to Alibaba Cloud',
      'Partnership trimmed from 26 members down to 17'
    ]
  },
  {
    title: 'Leadership Statements',
    date: '2026',
    icon: '💬',
    points: [
      'Joe Tsai: full-stack companies will stand out',
      'Eddie Wu: AI is the biggest growth driver of the next decade',
      'Jack Ma: focus on the challenges and opportunities AI brings',
      'Jiang Fan: leads the consolidated e-commerce business group',
      'AI has become the core engine of business growth'
    ]
  }
]

// Key figures
const keyData = [
  { value: '3', label: 'Major business groups', desc: 'E-commerce, Alibaba Cloud, ATH' },
  { value: '3 yrs', label: 'AI investment plan', desc: 'Stepping up infrastructure spend' },
  { value: '17', label: 'Partners', desc: 'Trimmed from 26 down to 17' },
  { value: 'CEO', label: 'Eddie Wu in charge', desc: 'Leads ATH personally' },
]

export default function AlibabaPage() {
  const [expandedSection, setExpandedSection] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <div className="inline-block px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full text-sm mb-4">
            📅 2025-2026 Organizational Shift
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4">
            Alibaba
            <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent"> Organizational Restructuring</span>
          </h1>
          <p className="text-white/60">
            From "1+6+N" to the ATH business group — Alibaba's AI transformation, explained in one read
          </p>
        </header>

        {/* Key figures */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {keyData.map((item, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
              <div className="text-2xl font-black text-orange-400">{item.value}</div>
              <div className="text-white font-bold text-sm">{item.label}</div>
              <div className="text-white/50 text-xs">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* Five key adjustments */}
        <div className="space-y-4 mb-10">
          {adjustments.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedSection(expandedSection === index ? -1 : index)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1">
                  <div className="text-white font-bold text-lg">{item.title}</div>
                  <div className="text-orange-400 text-xs">{item.date}</div>
                </div>
                <span className={`text-white/40 transition-transform ${expandedSection === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {expandedSection === index && (
                <div className="px-5 pb-5">
                  <ul className="space-y-3">
                    {item.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-white/70">
                        <span className="text-orange-400 mt-1">✓</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Org chart */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10">
          <h2 className="text-xl font-bold text-white mb-4 text-center">🏗️ Current Org Structure</h2>
          <div className="flex flex-col items-center gap-3">
            <div className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl text-white font-bold">
              Alibaba Group
            </div>
            <div className="text-white/30 text-2xl">▼</div>
            <div className="grid md:grid-cols-3 gap-3 w-full">
              <div className="p-4 bg-blue-500/20 border border-blue-500/30 rounded-xl text-center">
                <div className="text-white font-bold">E-commerce Group</div>
                <div className="text-blue-400 text-xs">Led by Jiang Fan</div>
              </div>
              <div className="p-4 bg-purple-500/20 border border-purple-500/30 rounded-xl text-center">
                <div className="text-white font-bold">Alibaba Cloud</div>
                <div className="text-purple-400 text-xs">Chaired by Eddie Wu</div>
              </div>
              <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-xl text-center">
                <div className="text-white font-bold">ATH</div>
                <div className="text-green-400 text-xs">Directly led by Eddie Wu</div>
              </div>
            </div>
          </div>
        </div>

        {/* Source links */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-white mb-4 text-center">📰 Related Coverage</h2>
          <div className="space-y-3">
            <a href="https://www.huxiu.com/article/4842795.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
              <span className="text-orange-400">📰</span>
              <span className="text-white/80 text-sm">Huxiu: The CEO steps in — Alibaba goes all in on tokens</span>
            </a>
            <a href="https://finance.sina.com.cn/roll/2026-03-17/doc-inhrieiq3836047.shtml" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
              <span className="text-red-400">📰</span>
              <span className="text-white/80 text-sm">Sina: Saying goodbye to Lin Junyang — Alibaba reshapes its AI around ATH</span>
            </a>
            <a href="https://www.guancha.cn/economy/2026_03_17_810416.shtml" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
              <span className="text-blue-400">📰</span>
              <span className="text-white/80 text-sm">Guancha: Alibaba's AI reshuffle refocuses on Qwen</span>
            </a>
          </div>
        </div>

        {/* Ad */}
        <div className="mb-8">
          <AdBanner />
        </div>

        {/* Share */}
        <ShareButtons title="Alibaba AI Restructuring - Latest Organizational Changes 2025-2026" url="/alibaba" />

        {/* Related */}
        <RelatedTools category="alibaba" />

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
