import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'

const TOOLS = [
  { name: 'Perplexity', url: 'https://www.perplexity.ai', desc: 'The leading answer engine: every claim backed by citations, with Deep Research for multi-step reports. Free tier.', tags: ['Citations', 'Research'] },
  { name: 'ChatGPT Search', url: 'https://chatgpt.com', desc: 'Live web search inside ChatGPT with source links and natural follow-up questions. Available on the free plan.', tags: ['Conversational', 'Free tier'] },
  { name: 'Google AI Mode / Gemini', url: 'https://gemini.google.com', desc: 'Google\'s conversational search powered by Gemini, plus AI Overviews right in regular Google Search.', tags: ['Google', 'AI Overviews'] },
  { name: 'Microsoft Copilot (Bing)', url: 'https://www.bing.com/chat', desc: 'Free GPT-powered search and chat with citations, image understanding and voice. No subscription needed.', tags: ['Free', 'GPT-powered'] },
  { name: 'You.com', url: 'https://you.com', desc: 'AI search with Research, Create and Code modes, plus privacy options and custom agents.', tags: ['Modes', 'Privacy'] },
  { name: 'Phind', url: 'https://www.phind.com', desc: 'The developer-focused answer engine: coding answers with runnable examples and sources. Great for debugging.', tags: ['Developers', 'Code'] },
  { name: 'Exa', url: 'https://exa.ai', desc: 'A search API built for AI agents — semantic web search and clean content retrieval for RAG pipelines.', tags: ['API', 'For agents'] },
  { name: 'Andi', url: 'https://andisearch.com', desc: 'Ad-free conversational search that explains answers instead of just listing links. Free to use.', tags: ['Ad-free', 'Free'] },
  { name: 'Kagi', url: 'https://kagi.com', desc: 'Paid, ad-free, privacy-first search with AI summaries (FastGPT) and highly customizable results.', tags: ['Privacy', 'No ads'] },
  { name: 'Genspark', url: 'https://www.genspark.ai', desc: 'AI agent search that generates custom "Sparkpages" — mini research reports assembled from multiple sources.', tags: ['AI agent', 'Reports'] },
]

export default function AiSearchToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🔎 Best AI Search Engines</h1>
          <p className="text-white/60">Perplexity, ChatGPT Search, Phind, Kagi and more — answers with sources</p>
        </header>

        <div className="space-y-3 mb-6">
          {TOOLS.map((t) => (
            <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
              className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all group">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h2 className="text-white font-bold group-hover:text-sky-300 transition-colors">{t.name}</h2>
                <span className="text-sky-300 text-sm shrink-0">Visit →</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-2">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.tags.map((tag) => <span key={tag} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>)}
              </div>
            </a>
          ))}
        </div>

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="Best AI Search Engines" url="/ai-search-tools" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How to choose</h2>
          <p>For everyday research pick Perplexity or ChatGPT Search; for a free option pick Bing Copilot; for coding questions pick Phind; for privacy and zero ads pick Kagi or Andi. New to Perplexity? Read our <a href="/ai/perplexity" className="text-sky-300 underline">Perplexity guide</a>, or compare models in <a href="/ai-compare" className="text-sky-300 underline">AI Compare</a>.</p>
        </div>

        <RelatedTools category="ai-search-tools" />
      </div>
    </div>
  )
}