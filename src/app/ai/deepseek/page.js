export const metadata = {
  title: 'DeepSeek Guide - Open-Source AI Models from China',
  description: 'DeepSeek tutorials: API usage, open-source model downloads, and V3 vs R1 comparison. A practical guide to DeepSeek AI models.',
  keywords: ['DeepSeek', 'DeepSeek AI', 'open source LLM', 'R1 model', 'V3 model', 'API'],
}

import Link from 'next/link'
import { AdBanner } from '../../../components/Ads'

export default function DeepSeekPage() {
  const features = [
    { name: 'DeepSeek V3', desc: 'Latest flagship model, strong across many tasks', badge: 'Flagship' },
    { name: 'DeepSeek R1', desc: 'Reasoning model with exceptional math and coding skills', badge: 'Reasoning King' },
    { name: 'DeepSeek Coder', desc: 'A model built for code generation', badge: 'Coding Powerhouse' },
    { name: 'DeepSeek Chat', desc: 'Chat model for everyday use', badge: 'Free to Use' },
  ]

  const useCases = [
    { title: 'Code Generation', desc: 'Write code, debug, optimize algorithms', emoji: '💻' },
    { title: 'Math Reasoning', desc: 'Solve math problems, prove theorems', emoji: '🔢' },
    { title: 'Writing', desc: 'Copywriting, summaries, translation', emoji: '✍️' },
    { title: 'Q&A', desc: 'Answer questions, explain concepts', emoji: '💡' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            🧠 DeepSeek Guide
          </h1>
          <p className="text-white/60">Open-source LLMs with strong coding and math skills</p>
        </header>

        {/* 核心优势 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">✨ Key Strengths</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-5">
              <h3 className="text-green-400 font-bold text-lg mb-2">🌍 Fully Open Source</h3>
              <p className="text-white/70">Download model weights, deploy locally, use commercially</p>
            </div>
            <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-2xl p-5">
              <h3 className="text-blue-400 font-bold text-lg mb-2">💰 Low Cost</h3>
              <p className="text-white/70">API pricing around 1/10 of GPT-4 — exceptional value</p>
            </div>
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-5">
              <h3 className="text-purple-400 font-bold text-lg mb-2">🇨🇳 Chinese-Optimized</h3>
              <p className="text-white/70">Strong Chinese understanding, ideal for Chinese-language users</p>
            </div>
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-5">
              <h3 className="text-yellow-400 font-bold text-lg mb-2">⚡ Strong Performance</h3>
              <p className="text-white/70">Coding and math performance on par with GPT-4</p>
            </div>
          </div>
        </section>

        {/* 模型版本 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">📦 Model Lineup</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((model, i) => (
              <div key={i} className="bg-white/10 border border-white/10 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-bold text-lg">{model.name}</h3>
                  <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                    {model.badge}
                  </span>
                </div>
                <p className="text-white/50 text-sm">{model.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 使用场景 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🎯 Use Cases</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {useCases.map((useCase, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">{useCase.emoji}</div>
                <h3 className="text-white font-bold text-sm mb-1">{useCase.title}</h3>
                <p className="text-white/40 text-xs">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 官方链接 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🔗 Official Links</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.deepseek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-colors"
            >
              🌐 Website
            </a>
            <a
              href="https://platform.deepseek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl transition-colors"
            >
              🔑 API Platform
            </a>
            <a
              href="https://github.com/deepseek-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-xl transition-colors"
            >
              📂 GitHub
            </a>
          </div>
        </section>

        {/* 导航 */}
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
