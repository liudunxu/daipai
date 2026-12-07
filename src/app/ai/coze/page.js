export const metadata = {
  title: 'Coze Guide - Build AI Agents Without Code',
  description: 'Learn how to use Coze to build AI agents: workflow setup, plugins, and publishing. The AI agent platform from ByteDance.',
  keywords: ['Coze', 'AI agent', 'Coze tutorial', 'ByteDance', 'AI agent builder', 'workflow'],
}

import Link from 'next/link'
import { AdBanner } from '../../../components/Ads'

export default function CozePage() {
  const features = [
    { name: 'No Code Needed', desc: 'Build agents with visual drag-and-drop', icon: '🎨' },
    { name: 'Workflows', desc: 'Flexibly configure AI processing pipelines', icon: '🔄' },
    { name: 'Rich Plugins', desc: 'Integrate many third-party services', icon: '🔌' },
    { name: 'Multi-Platform Publishing', desc: 'Deploy to multiple channels in one click', icon: '📱' },
  ]

  const steps = [
    { step: '1', title: 'Sign Up', desc: 'Create an account at coze.com' },
    { step: '2', title: 'Create an Agent', desc: 'Pick a template or start from scratch' },
    { step: '3', title: 'Configure the Prompt', desc: 'Write the persona and instructions for your agent' },
    { step: '4', title: 'Add Plugins', desc: 'Choose the skill plugins you need' },
    { step: '5', title: 'Publish', desc: 'Publish to the platforms you need' },
  ]

  const plugins = [
    'GPT-4V / GPT-4o vision understanding',
    'DALL·E 3 image generation',
    'Google Search',
    'Browser automation',
    'Code interpreter',
    'Database operations',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            ⚡ Coze Guide
          </h1>
          <p className="text-white/60">The AI agent platform from ByteDance</p>
        </header>

        {/* 核心特点 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">✨ Key Features</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <div key={i} className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">{f.icon}</div>
                <h3 className="text-white font-bold text-sm mb-1">{f.name}</h3>
                <p className="text-white/40 text-xs">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 使用步骤 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">📝 Getting Started</h2>
          <div className="space-y-3">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {s.step}
                </div>
                <div>
                  <h3 className="text-white font-bold">{s.title}</h3>
                  <p className="text-white/50 text-sm">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 可用插件 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🔌 Available Plugins</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {plugins.map((p, i) => (
              <div key={i} className="bg-white/10 border border-white/10 rounded-xl p-3 flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span className="text-white/70">{p}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 适用场景 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🎯 Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🤖</div>
              <h3 className="text-white font-bold text-sm">Customer Support Bots</h3>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">📝</div>
              <h3 className="text-white font-bold text-sm">Content Creation</h3>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">📊</div>
              <h3 className="text-white font-bold text-sm">Data Analysis</h3>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🎓</div>
              <h3 className="text-white font-bold text-sm">Education Assistants</h3>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">💼</div>
              <h3 className="text-white font-bold text-sm">Office Automation</h3>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🎮</div>
              <h3 className="text-white font-bold text-sm">Game NPCs</h3>
            </div>
          </div>
        </section>

        {/* 官方链接 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🔗 Official Links</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.coze.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-xl transition-colors"
            >
              🌐 Coze (Global)
            </a>
            <a
              href="https://www.coze.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold rounded-xl transition-colors"
            >
              🌐 Coze (China)
            </a>
          </div>
        </section>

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
