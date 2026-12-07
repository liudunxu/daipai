export const metadata = {
  title: 'Features - AIWatcher',
  description: 'Explore everything AIWatcher offers: daily AI news, an AI tool directory, prompts, model comparisons, AI finance, and interactive games.',
}

export default function FeaturesPage() {
  const features = [
    {
      category: '🤖 AI Tools',
      items: [
        { name: 'AI Tools Directory', desc: 'All major AI tools in one place' },
        { name: 'Prompt Library', desc: 'High-quality ChatGPT prompts' },
        { name: 'Prompt Generator', desc: 'Generate quality prompts in one click' },
        { name: 'AI Compare', desc: 'ChatGPT vs Claude vs DeepSeek' },
        { name: 'Draw Prompts', desc: 'Midjourney & Stable Diffusion prompt library' },
        { name: 'Weekly Report', desc: 'Generate work reports in one click' },
        { name: 'AI Classroom', desc: 'AI-generated interactive lessons' },
        { name: 'LLM Leaderboard', desc: 'AI coding capability rankings' },
      ]
    },
    {
      category: '📰 AI News',
      items: [
        { name: 'GitHub Trending', desc: 'Weekly top open-source AI projects' },
        { name: 'Tencent QClaw', desc: 'Control your PC from WeChat' },
        { name: 'Claude Code Analysis', desc: 'Inside the source leak' },
        { name: 'AI Harness', desc: 'The reins and saddle of AI agents' },
        { name: 'Nvidia Watch', desc: 'The inference era arrives' },
        { name: 'Alibaba AI', desc: 'The ATH business group' },
      ]
    },
    {
      category: '💹 AI Finance',
      items: [
        { name: 'AI Finance', desc: 'AI stocks & investing news' },
        { name: 'AI Stock Predict', desc: 'AI concept stock forecasts' },
        { name: 'HK AI Predict', desc: 'HK stock trend predictions' },
        { name: 'US AI Predict', desc: 'US stock trend predictions' },
        { name: 'AI Holdings', desc: 'Gurus’ AI portfolios' },
      ]
    },
    {
      category: '🎮 AI Games',
      items: [
        { name: 'AI Replacement Quiz', desc: 'Will AI replace your job?' },
        { name: 'Turing Test', desc: 'Can you tell AI from human?' },
        { name: 'AI Tic-Tac-Toe', desc: 'Challenge the unbeatable AI' },
      ]
    },
    {
      category: '📚 Guides & Tutorials',
      items: [
        { name: 'Claude Guide', desc: 'How to use Anthropic’s Claude' },
        { name: 'DeepSeek Guide', desc: 'Guide to the open-source LLM' },
        { name: 'Coze', desc: 'Build AI agents' },
        { name: 'Perplexity', desc: 'AI search engine guide' },
      ]
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            Features
          </h1>
          <p className="text-white/60">Explore everything we offer</p>
        </header>

        {features.map((category, i) => (
          <section key={i} className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">{category.category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {category.items.map((item, j) => (
                <div key={j} className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <h3 className="text-white font-bold mb-1">{item.name}</h3>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="text-center mt-10">
          <a href="/nav" className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
            ← Back to Navigation
          </a>
        </div>
      </div>
    </div>
  )
}