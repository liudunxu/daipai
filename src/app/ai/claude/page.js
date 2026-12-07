export const metadata = {
  title: 'Claude AI Guide - How to Use Anthropic Claude',
  description: 'Learn how to use Claude AI by Anthropic: getting started, Claude 3.5/4 model comparison, and using the Claude Code terminal tool.',
  keywords: ['Claude', 'Claude AI', 'Anthropic', 'Claude tutorial', 'Claude sign up', 'AI assistant'],
}

import Link from 'next/link'
import AffiliateLink from '../../../components/AffiliateLink'
import { AdBanner } from '../../../components/Ads'

export default function ClaudePage() {
  const versions = [
    { name: 'Claude 4 Opus', desc: 'Latest flagship model with top performance', status: 'New' },
    { name: 'Claude 4 Sonnet', desc: 'Balances performance and price', status: 'Recommended' },
    { name: 'Claude 3.5 Sonnet', desc: 'Great value, stable and reliable', status: 'Popular' },
    { name: 'Claude 3 Haiku', desc: 'Fastest responses, lowest price', status: 'Fast' },
  ]

  const features = [
    { title: 'Long Context', desc: '200K-token context window', icon: '📚' },
    { title: 'Coding', desc: 'Coding, debugging, code review', icon: '💻' },
    { title: 'Safe & Reliable', desc: 'Refuses harmful content for safer use', icon: '🛡️' },
    { title: 'Multilingual', desc: 'Supports Chinese, English, and more', icon: '🌍' },
  ]

  const tips = [
    'Use clear, specific prompts for better results',
    'Upload files and let Claude analyze them',
    'Claude Code is a command-line tool for developers',
    'Claude 3.5 offers the best value for most use cases',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            🎭 Claude AI Guide
          </h1>
          <p className="text-white/60">The AI assistant built by Anthropic</p>
        </header>

        {/* 特点 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">✨ Why Claude</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <div key={i} className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">{f.icon}</div>
                <h3 className="text-white font-bold text-sm mb-1">{f.title}</h3>
                <p className="text-white/40 text-xs">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 版本对比 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">📊 Model Comparison</h2>
          <div className="space-y-3">
            {versions.map((v, i) => (
              <div key={i} className="bg-white/10 border border-white/10 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold">{v.name}</h3>
                  <p className="text-white/50 text-sm">{v.desc}</p>
                </div>
                <span className={`px-3 py-1 text-xs rounded-full ${
                  v.status === 'New' ? 'bg-red-500/20 text-red-400' :
                  v.status === 'Recommended' ? 'bg-green-500/20 text-green-400' :
                  v.status === 'Popular' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {v.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 使用技巧 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">💡 Tips & Tricks</h2>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <ul className="space-y-3">
              {tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-white/70">
                  <span className="text-yellow-400">▸</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 官方链接 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🔗 Official Links</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://claude.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors"
            >
              🌐 Claude AI
            </a>
            <a
              href="https://claude.com/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-xl transition-colors"
            >
              💻 Claude Code
            </a>
          </div>
        </section>

        {/* Claude Code 介绍 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🖥️ Claude Code</h2>
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-5 border border-gray-600">
            <p className="text-white/80 mb-3">
              Claude Code is a command-line AI tool from Anthropic that lives in your terminal. It supports:
            </p>
            <ul className="text-white/60 text-sm space-y-2">
              <li>• Chat with Claude directly in your terminal</li>
              <li>• Code review and writing assistance</li>
              <li>• Explain error messages and logs</li>
              <li>• Multimodal file analysis</li>
            </ul>
          </div>
        </section>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 my-6">
          <h2 className="text-white font-bold mb-3 text-center">📚 Want to master AI?</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <AffiliateLink offer="ai-book" />
            <AffiliateLink offer="llm-book" />
          </div>
        </div>

        <AdBanner className="my-6" />
        <div className="text-center">
          <Link href="/nav" className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
            ← More Tools
          </Link>
        </div>
      </div>
    </div>
  )
}
