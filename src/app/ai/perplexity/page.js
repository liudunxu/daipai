export const metadata = {
  title: 'Perplexity AI Guide - Best AI Search Engines in 2026',
  description: 'Perplexity AI alternatives and comparisons: AI search engines accessible in China, including DeepSeek, Metaso AI, and Kimi.',
  keywords: ['Perplexity', 'AI search', 'Perplexity alternatives', 'Metaso AI', 'Kimi', 'AI search engine'],
}

import Link from 'next/link'
import { AdBanner } from '../../../components/Ads'
import { toolUrl } from '../../../lib/offers'

export default function PerplexityPage() {
  const alternatives = [
    { name: 'Metaso AI Search', url: 'https://metaso.cn', desc: 'AI search engine accessible in China', hot: true },
    { name: 'Kimi', url: 'https://kimi.moonshot.cn', desc: 'AI assistant from Moonshot AI', hot: true },
    { name: 'DeepSeek', url: 'https://www.deepseek.com', desc: 'Open-source LLM from China with strong coding skills', hot: true },
    { name: 'Tiangong AI', url: 'https://www.tiangong.cn', desc: 'AI search from Kunlun Tech', hot: false },
    { name: '360 AI Search', url: 'https://ai.360.cn', desc: 'AI search engine from 360', hot: false },
    { name: 'iAsk AI', url: 'https://iask.ai', desc: 'Free AI search engine', hot: false },
  ]

  const comparisons = [
    { feature: 'Chinese language support', perplexity: 'Average', misuo: 'Excellent', kimi: 'Excellent', deepseek: 'Excellent' },
    { feature: 'Free usage', perplexity: 'Limited', misuo: 'Free', kimi: 'Free', deepseek: 'Free & open source' },
    { feature: 'Response speed', perplexity: 'Fast', misuo: 'Fast', kimi: 'Fast', deepseek: 'Fairly fast' },
    { feature: 'Access from China', perplexity: 'VPN required', misuo: 'Direct access', kimi: 'Direct access', deepseek: 'Direct access' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            🔍 Perplexity AI Guide
          </h1>
          <p className="text-white/60">AI search engine comparison and alternatives</p>
        </header>

        {/* 热门推荐 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🔥 Popular AI Search Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {alternatives.map((tool, i) => (
              <a
                key={i}
                href={toolUrl(tool.name, tool.url)}
                target="_blank"
                rel="noopener noreferrer"
                className={`block bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl p-5 transition-all hover:scale-105 ${
                  tool.hot ? 'ring-2 ring-yellow-400/50' : ''
                }`}
              >
                <h3 className="text-white font-bold text-lg mb-1">
                  {tool.hot && <span className="text-red-400 mr-1">🔥</span>}
                  {tool.name}
                </h3>
                <p className="text-white/50 text-sm">{tool.desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* 对比表 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">📊 AI Search Tool Comparison</h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white/10">
                  <tr>
                    <th className="text-white/80 px-4 py-3 text-left">Feature</th>
                    <th className="text-white/80 px-4 py-3 text-center">Perplexity</th>
                    <th className="text-white/80 px-4 py-3 text-center">Metaso AI</th>
                    <th className="text-white/80 px-4 py-3 text-center">Kimi</th>
                    <th className="text-white/80 px-4 py-3 text-center">DeepSeek</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row, i) => (
                    <tr key={i} className="border-t border-white/5">
                      <td className="text-white px-4 py-3">{row.feature}</td>
                      <td className="text-white/70 px-4 py-3 text-center">{row.perplexity}</td>
                      <td className="text-green-400 px-4 py-3 text-center">{row.misuo}</td>
                      <td className="text-green-400 px-4 py-3 text-center">{row.kimi}</td>
                      <td className="text-green-400 px-4 py-3 text-center">{row.deepseek}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 更多工具 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">💡 Why Choose Chinese AI Search Engines</h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span>No VPN needed — direct access on Chinese networks</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span>Stronger Chinese understanding for more accurate results</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span>Mostly free to use, great value</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span>Fast responses and a smooth experience</span>
              </li>
            </ul>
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
