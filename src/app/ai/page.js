export const metadata = {
  title: 'AI Tools Directory - Best AI Models & Tools in 2026',
  description: 'A directory of leading AI tools and large language models, with guides and alternatives for DeepSeek, Claude, ChatGPT, Perplexity, Coze, and more.',
  keywords: ['AI tools directory', 'AI tools', 'large language models', 'ChatGPT', 'Claude guide', 'DeepSeek', 'AI tool recommendations'],
}

import Link from 'next/link'
import { AdBanner } from '../../components/Ads'
import AffiliateLink from '../../components/AffiliateLink'
import { toolUrl } from '../../lib/offers'

export default function AINavPage() {
  const categories = [
    {
      title: '🔍 AI Search Engines',
      items: [
        { name: 'Perplexity Alternatives', url: '/ai/perplexity', desc: 'AI search tool comparison' },
        { name: 'Metaso AI', url: 'https://metaso.cn', desc: 'Chinese AI search', external: true },
        { name: 'Kimi', url: 'https://kimi.moonshot.cn', desc: 'AI assistant', external: true },
      ]
    },
    {
      title: '💬 Conversational AI',
      items: [
        { name: 'DeepSeek Guide', url: '/ai/deepseek', desc: 'Open-source LLM from China' },
        { name: 'Claude Guide', url: '/ai/claude', desc: 'Anthropic AI' },
        { name: 'ChatGPT', url: 'https://chat.openai.com', desc: 'OpenAI', external: true },
      ]
    },
    {
      title: '⚡ AI Agent Platforms',
      items: [
        { name: 'Coze Guide', url: '/ai/coze', desc: 'ByteDance AI agents' },
        { name: 'Dify', url: 'https://dify.ai', desc: 'Open-source AI workflows', external: true },
        { name: 'LangChain', url: 'https://python.langchain.com', desc: 'AI development framework', external: true },
      ]
    },
    {
      title: '🎨 AI Image Generators',
      items: [
        { name: 'Midjourney', url: 'https://www.midjourney.com', desc: 'AI art', external: true },
        { name: 'DALL·E', url: 'https://openai.com/dall-e-3', desc: 'Image generation by OpenAI', external: true },
        { name: 'Stable Diffusion', url: 'https://stability.ai', desc: 'Open-source AI art', external: true },
      ]
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            🤖 AI Tools Directory
          </h1>
          <p className="text-white/60">Guides and recommendations for leading AI models</p>
        </header>

        {/* 热门推荐 */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🔥 Popular Picks</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/ai/deepseek"
              className="block bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 hover:border-green-500/50 rounded-2xl p-5 transition-all hover:scale-105"
            >
              <h3 className="text-green-400 font-bold text-lg mb-2">DeepSeek</h3>
              <p className="text-white/60 text-sm">Open-source LLM with unbeatable value</p>
            </Link>
            <Link
              href="/ai/claude"
              className="block bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 hover:border-orange-500/50 rounded-2xl p-5 transition-all hover:scale-105"
            >
              <h3 className="text-orange-400 font-bold text-lg mb-2">Claude</h3>
              <p className="text-white/60 text-sm">Anthropic AI with exceptional coding skills</p>
            </Link>
            <Link
              href="/ai/coze"
              className="block bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 hover:border-blue-500/50 rounded-2xl p-5 transition-all hover:scale-105"
            >
              <h3 className="text-blue-400 font-bold text-lg mb-2">Coze</h3>
              <p className="text-white/60 text-sm">Build your own AI agents</p>
            </Link>
          </div>
        </section>

        {/* 分类导航 */}
        {categories.map((cat, i) => (
          <section key={i} className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">{cat.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {cat.items.map((item, j) => (
                item.external ? (
                  <a
                    key={j}
                    href={toolUrl(item.name, item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl p-4 transition-all hover:scale-105"
                  >
                    <h3 className="text-white font-bold">{item.name}</h3>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </a>
                ) : (
                  <Link
                    key={j}
                    href={item.url}
                    className="block bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl p-4 transition-all hover:scale-105"
                  >
                    <h3 className="text-white font-bold">{item.name}</h3>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </Link>
                )
              ))}
            </div>
          </section>
        ))}

        {/* AI 学习资源（联盟返佣位） */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
          <h2 className="text-white font-bold mb-3 text-center">📚 AI Learning Resources</h2>
          <p className="text-white/50 text-sm mb-4 text-center">Want a solid introduction to AI? These books are worth reading</p>
          <div className="flex flex-wrap justify-center gap-3">
            <AffiliateLink offer="ai-book" />
            <AffiliateLink offer="llm-book" />
            <AffiliateLink offer="prompt-book" />
          </div>
        </div>

        {/* 提示 */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-8">
          <p className="text-yellow-400 text-sm text-center">
            💡 Note: Some tools may require a VPN depending on your region — consider the alternatives listed here
          </p>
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
