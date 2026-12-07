import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'

export const metadata = {
  title: 'LLM Coding Leaderboard 2026 - AI Model Comparison | AIWatcher',
  description: 'The 2026 LLM coding leaderboard: coding scores for Claude, GPT-5, Gemini, Qwen, GLM and more, including Zhipu GLM, Alibaba Qwen, Moonshot Kimi and MiniMax.',
  keywords: [
    'LLM Coding Leaderboard',
    'AI coding models',
    'Claude coding',
    'GPT coding',
    'AI code generation',
    'LLM comparison',
    'coding model benchmark',
    'Chinese AI models',
    'Qwen coding',
    'GLM coding',
    'Kimi coding',
    'LLM ranking',
    '2026 AI models',
    'Claude Opus',
    'GPT-5',
    'Gemini coding',
    'AI coder ranking',
    'coding AI benchmark',
    'Arena AI',
    'LMArena',
    'MiniMax coding',
  ],
  authors: [{ name: 'AIWatcher' }],
  creator: 'AIWatcher',
  publisher: 'AIWatcher',
  metadataBase: new URL('https://www.zkwatcher.top'),
  alternates: {
    canonical: 'https://www.zkwatcher.top/llm-leaderboard',
    languages: {
      'zh-CN': 'https://www.zkwatcher.top/llm-leaderboard',
      'zh-TW': 'https://www.zkwatcher.top/llm-leaderboard',
      'en-US': 'https://www.zkwatcher.top/llm-leaderboard',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://www.zkwatcher.top/llm-leaderboard',
    siteName: 'AIWatcher',
    title: 'LLM Coding Leaderboard 2026 - AI Coding Model Comparison',
    description: 'The 2026 LLM coding leaderboard, featuring Zhipu GLM, Alibaba Qwen and Moonshot Kimi.',
    images: [{
      url: 'https://www.zkwatcher.top/og-image.png',
      width: 1200,
      height: 630,
      alt: 'LLM Coding Leaderboard 2026',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LLM Coding Leaderboard 2026 - AI Coding Model Comparison',
    description: 'The 2026 LLM coding leaderboard, featuring Zhipu GLM and Alibaba Qwen.',
    images: ['https://www.zkwatcher.top/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
    yandex: false,
    baiduspider: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    baidu: 'your-baidu-verification-code',
  },
}

// JSON-LD 结构化数据
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'LLM Coding Leaderboard 2026',
  description: 'The 2026 LLM coding leaderboard — AI coding capability comparison',
  url: 'https://www.zkwatcher.top/llm-leaderboard',
  inLanguage: 'zh-CN',
  isPartOf: {
    '@type': 'WebSite',
    name: 'AIWatcher',
    url: 'https://www.zkwatcher.top',
  },
  about: {
    '@type': 'Thing',
    name: 'AI Coding Model Benchmark',
    description: 'Arena AI Leaderboard LLM Coding Leaderboard',
  },
  mainEntity: {
    '@type': 'ItemList',
    name: 'LLM Coding Leaderboard Top 30',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'claude-opus-4-6-thinking', url: 'https://www.zkwatcher.top/llm-leaderboard#model-1' },
      { '@type': 'ListItem', position: 2, name: 'claude-opus-4-6', url: 'https://www.zkwatcher.top/llm-leaderboard#model-2' },
      { '@type': 'ListItem', position: 3, name: 'claude-sonnet-4-6', url: 'https://www.zkwatcher.top/llm-leaderboard#model-3' },
    ],
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zkwatcher.top' },
      { '@type': 'ListItem', position: 2, name: 'AI Tools', item: 'https://www.zkwatcher.top/ai' },
      { '@type': 'ListItem', position: 3, name: 'LLM Coding Leaderboard', item: 'https://www.zkwatcher.top/llm-leaderboard' },
    ],
  },
}

// LLM Coding Leaderboard数据 - 来源: Arena AI (2026年4月1日)
const models = [
  {
    rank: 1,
    name: 'claude-opus-4-6-thinking',
    provider: 'Anthropic',
    score: 1546,
    votes: 3698,
    price: '$5/$25',
    context: '1M',
    isDomestic: false,
    description: 'Claude Opus 4.6 (thinking): Anthropic’s strongest coding model, built for complex code reasoning — excellent at generation, debugging and architecture.',
  },
  {
    rank: 2,
    name: 'claude-opus-4-6',
    provider: 'Anthropic',
    score: 1543,
    votes: 4479,
    price: '$5/$25',
    context: '1M',
    isDomestic: false,
    description: 'Claude Opus 4.6: Anthropic’s flagship — understands complex codebases, generates high-quality code, fixes bugs and suggests optimizations.',
  },
  {
    rank: 3,
    name: 'claude-sonnet-4-6',
    provider: 'Anthropic',
    score: 1521,
    votes: 7086,
    price: '$3/$15',
    context: '1M',
    isDomestic: false,
    description: 'Claude Sonnet 4.6: great value coding model, near-Opus performance at a friendlier price — a favorite among developers.',
  },
  {
    rank: 4,
    name: 'claude-opus-4-5-thinking-32k',
    provider: 'Anthropic',
    score: 1491,
    votes: 13254,
    price: '$5/$25',
    context: '200K',
    isDomestic: false,
    description: 'Claude Opus 4.5 (thinking): focused on deep code reasoning, ideal for tasks needing complex analysis and multi-step thought.',
  },
  {
    rank: 5,
    name: 'claude-opus-4-5',
    provider: 'Anthropic',
    score: 1465,
    votes: 14248,
    price: '$5/$25',
    context: '200K',
    isDomestic: false,
    description: 'Claude Opus 4.5: 200K-token context handles large code files — well suited to refactoring and migrating big projects.',
  },
  {
    rank: 6,
    name: 'gpt-5.4-high',
    provider: 'OpenAI',
    score: 1457,
    votes: 1495,
    price: 'N/A',
    context: 'N/A',
    isDomestic: false,
    description: 'GPT-5.4 High: OpenAI’s latest premium coding model, with markedly better code generation and understanding, especially complex logic.',
  },
  {
    rank: 7,
    name: 'gemini-3.1-pro-preview',
    provider: 'Google',
    score: 1456,
    votes: 5467,
    price: '$2/$12',
    context: '1M',
    isDomestic: false,
    description: 'Gemini 3.1 Pro: Google’s strongest coding model, with very long context and tight Google-ecosystem integration.',
  },
  {
    rank: 8,
    name: 'qwen3.6-plus-preview',
    provider: 'Alibaba Cloud',
    score: 1454,
    votes: 1125,
    price: 'N/A',
    context: 'N/A',
    isDomestic: true,
    description: 'Qwen 3.6: Alibaba Cloud’s flagship coding model — impressive at complex code understanding and generation, approaching top closed models.',
  },
  {
    rank: 9,
    name: 'glm-5',
    provider: 'Zhipu AI',
    score: 1441,
    votes: 4536,
    price: '$1/$3.20',
    context: '202.8K',
    isDomestic: true,
    description: 'GLM-5: Zhipu’s leading LLM, built by a Tsinghua-affiliated team — strong at code completion and bug fixing, especially in Chinese contexts.',
  },
  {
    rank: 10,
    name: 'glm-4.7',
    provider: 'Zhipu AI',
    score: 1439,
    votes: 4876,
    price: '$0.39/$1.75',
    context: '202.8K',
    isDomestic: true,
    description: 'GLM-4.7: Zhipu’s value coding model — affordable yet capable, a solid pick for budget-conscious developers.',
  },
  {
    rank: 11,
    name: 'gemini-3-pro',
    provider: 'Google',
    score: 1438,
    votes: 17165,
    price: '$2/$12',
    context: '1M',
    isDomestic: false,
    description: 'Gemini 3 Pro: Google’s workhorse coding model with a million-token context — strong on large-project code analysis.',
  },
  {
    rank: 12,
    name: 'gemini-3-flash',
    provider: 'Google',
    score: 1436,
    votes: 13282,
    price: '$0.50/$3',
    context: '1M',
    isDomestic: false,
    description: 'Gemini 3 Flash: Google’s lightweight, fast coding model — good for everyday completion and simple tasks.',
  },
  {
    rank: 13,
    name: 'mimo-v2-pro',
    provider: 'Xiaomi',
    score: 1433,
    votes: 2903,
    price: '$1/$3',
    context: '1M',
    isDomestic: true,
    description: 'Xiaomi MIMO V2: a coding model from Xiaomi’s AI lab, with unique strengths in mobile-side code development.',
  },
  {
    rank: 14,
    name: 'kimi-k2.5-thinking',
    provider: 'Moonshot AI',
    score: 1429,
    votes: 6694,
    price: '$0.60/$3',
    context: 'N/A',
    isDomestic: true,
    description: 'Kimi K2.5 (thinking): Moonshot AI’s model with very long context — strong at code understanding and reasoning.',
  },
  {
    rank: 15,
    name: 'minimax-m2.7',
    provider: 'MiniMax',
    score: 1428,
    votes: 2716,
    price: '$0.30/$1.20',
    context: '204.8K',
    isDomestic: true,
    description: 'MiniMax M2.7: a high-value coding model — very low price with solid performance, great for startups and solo devs on a budget.',
  },
  {
    rank: 16,
    name: 'gpt-5.4-medium',
    provider: 'OpenAI',
    score: 1427,
    votes: 1579,
    price: 'N/A',
    context: 'N/A',
    isDomestic: false,
    description: 'GPT-5.4 Medium: OpenAI’s mid-tier coding model, balancing code quality and cost.',
  },
  {
    rank: 17,
    name: 'kimi-k2.5-instant',
    provider: 'Moonshot AI',
    score: 1408,
    votes: 3610,
    price: '$0.38/$1.91',
    context: '262.1K',
    isDomestic: true,
    description: 'Kimi K2.5 (fast): Moonshot AI’s quick-response coding model — good for everyday completion and simple Q&A.',
  },
  {
    rank: 18,
    name: 'gpt-5.3-codex',
    provider: 'OpenAI',
    score: 1407,
    votes: 2974,
    price: '$1.75/$14',
    context: '400K',
    isDomestic: false,
    description: 'GPT-5.3 Codex: OpenAI’s dedicated coding model; 400K context suits mid-sized code projects.',
  },
  {
    rank: 19,
    name: 'gpt-5.2',
    provider: 'OpenAI',
    score: 1403,
    votes: 1460,
    price: '$1.75/$14',
    context: '400K',
    isDomestic: false,
    description: 'GPT-5.2: OpenAI’s mainstream coding model — well rounded across development scenarios.',
  },
  {
    rank: 20,
    name: 'minimax-m2.5',
    provider: 'MiniMax',
    score: 1396,
    votes: 6716,
    price: '$0.12/$1',
    context: '196.6K',
    isDomestic: true,
    description: 'MiniMax M2.5: ultra-low-cost model at just $0.12 per million tokens — for developers who need reliable coding help on a tight budget.',
  },
  {
    rank: 21,
    name: 'gpt-5-medium',
    provider: 'OpenAI',
    score: 1392,
    votes: 3753,
    price: '$1.25/$10',
    context: '400K',
    isDomestic: false,
    description: 'GPT-5 Medium: OpenAI’s mid-tier workhorse, steady at code completion and simple tasks.',
  },
  {
    rank: 22,
    name: 'minimax-m2.1-preview',
    provider: 'MiniMax',
    score: 1391,
    votes: 9275,
    price: '$0.27/$0.95',
    context: '196.6K',
    isDomestic: true,
    description: 'MiniMax M2.1 (preview): a well-liked value model — high vote counts signal strong user approval; a budget pick for solo devs.',
  },
  {
    rank: 23,
    name: 'gemini-3-flash-thinking',
    provider: 'Google',
    score: 1391,
    votes: 12208,
    price: '$0.50/$3',
    context: '1M',
    isDomestic: false,
    description: 'Gemini 3 Flash (thinking): Google’s lightweight reasoning model — suited to coding tasks that need a bit of thought.',
  },
  {
    rank: 24,
    name: 'gpt-5.1-medium',
    provider: 'OpenAI',
    score: 1390,
    votes: 6124,
    price: '$1.25/$10',
    context: '400K',
    isDomestic: false,
    description: 'GPT-5.1 Medium: OpenAI’s mature, stable release, refined over many iterations — reliable coding ability.',
  },
  {
    rank: 25,
    name: 'claude-sonnet-4-5-thinking-32k',
    provider: 'Anthropic',
    score: 1388,
    votes: 15916,
    price: '$3/$15',
    context: '200K',
    isDomestic: false,
    description: 'Claude Sonnet 4.5 (thinking): a value Claude coding model for complex tasks that need deep reasoning.',
  },
  {
    rank: 26,
    name: 'qwen3.5-397b-a17b',
    provider: 'Alibaba Cloud',
    score: 1386,
    votes: 5559,
    price: '$0.39/$2.34',
    context: '262.1K',
    isDomestic: true,
    description: 'Qwen 3.5 (max): a 397B-parameter open-source giant from Alibaba Cloud — excellent coding ability.',
  },
  {
    rank: 27,
    name: 'claude-sonnet-4-5',
    provider: 'Anthropic',
    score: 1386,
    votes: 18512,
    price: '$3/$15',
    context: '200K',
    isDomestic: false,
    description: 'Claude Sonnet 4.5: Anthropic’s most popular coding model — the highest vote count reflects the widest usage.',
  },
  {
    rank: 28,
    name: 'grok-4.20-beta-reasoning',
    provider: 'xAI',
    score: 1386,
    votes: 3030,
    price: '$2/$6',
    context: '2M',
    isDomestic: false,
    description: 'Grok 4.20: xAI’s coding model with a 2M-token context — strong at complex code analysis.',
  },
  {
    rank: 29,
    name: 'gpt-5.4-mini-high',
    provider: 'OpenAI',
    score: 1385,
    votes: 1198,
    price: '$0.75/$4.50',
    context: '400K',
    isDomestic: false,
    description: 'GPT-5.4 Mini High: OpenAI’s lightweight premium model — good value for everyday coding assistance.',
  },
  {
    rank: 30,
    name: 'claude-opus-4-1',
    provider: 'Anthropic',
    score: 1384,
    votes: 8570,
    price: '$15/$75',
    context: '200K',
    isDomestic: false,
    description: 'Claude Opus 4.1: an earlier flagship — pricier, but still strong at coding.',
  },
]

export default function LLMLeaderboardPage() {
  const domesticModels = models.filter(m => m.isDomestic)
  const internationalModels = models.filter(m => !m.isDomestic)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-8 px-4">
      {/* JSON-LD 结构化数据 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-6xl mx-auto">
        {/* 头部 */}
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4">
            LLM Coding Leaderboard
            <span className="text-blue-400 ml-2">2026</span>
          </h1>
          <p className="text-white/60 text-lg mb-2">
            Real-world AI coding capability benchmark
          </p>
          <p className="text-white/40 text-sm">
            Source: Arena AI Leaderboard · 224,709 votes · 59 models
          </p>
          <p className="text-white/30 text-xs mt-1">
            Updated: April 1, 2026
          </p>
        </header>

        {/* ChineseModel亮点 */}
        <div className="bg-gradient-to-r from-red-600/20 via-orange-500/20 to-yellow-500/20 rounded-2xl p-6 mb-8 border border-red-500/30">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-2xl">🇨🇳</span>
            Chinese models are rising! They hold {domesticModels.length} of the Top 30 spots
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {domesticModels.slice(0, 8).map((model) => (
              <a
                key={model.rank}
                href={`#model-${model.rank}`}
                className="bg-white/10 rounded-xl p-3 hover:bg-white/20 transition-colors border border-white/10"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                    #{model.rank}
                  </span>
                  <span className="text-yellow-400 text-sm font-semibold">{model.score}</span>
                </div>
                <div className="text-white font-semibold text-sm">{model.name}</div>
                <div className="text-white/50 text-xs">{model.provider}</div>
              </a>
            ))}
          </div>
        </div>

        {/* 说明卡片 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/10">
          <h2 className="text-white font-bold text-lg mb-3">📊 About the Arena AI Leaderboard</h2>
          <p className="text-white/70 leading-relaxed mb-3">
            Arena AI is an independent model-comparison platform where developers pick the better of two AI answers via<strong className="text-white">blind voting</strong>.
            Rankings use an <strong className="text-white">ELO rating system</strong>, reflecting real coding performance. Higher score = stronger coding ability.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs px-3 py-1 bg-red-500/30 text-red-300 rounded-full">
              🇨🇳 Chinese models
            </span>
            <span className="text-xs px-3 py-1 bg-white/20 text-white/70 rounded-full">
              🌍 International models
            </span>
          </div>
        </div>

        {/* 排行榜表格 */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-white/10 border-b border-white/10">
                  <th className="text-left py-4 px-4 text-white/80 font-semibold">Rank</th>
                  <th className="text-left py-4 px-4 text-white/80 font-semibold">Model</th>
                  <th className="text-left py-4 px-4 text-white/80 font-semibold hidden md:table-cell">Provider</th>
                  <th className="text-right py-4 px-4 text-white/80 font-semibold">Score</th>
                  <th className="text-right py-4 px-4 text-white/80 font-semibold hidden sm:table-cell">Votes</th>
                  <th className="text-right py-4 px-4 text-white/80 font-semibold hidden lg:table-cell">Price</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model) => (
                  <tr
                    id={`model-${model.rank}`}
                    key={model.rank}
                    className={`border-b border-white/5 hover:bg-white/5 transition-colors ${
                      model.isDomestic ? 'bg-red-500/5' : ''
                    }`}
                  >
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                          model.rank === 1
                            ? 'bg-yellow-500 text-black'
                            : model.rank === 2
                            ? 'bg-gray-400 text-black'
                            : model.rank === 3
                            ? 'bg-amber-600 text-white'
                            : model.isDomestic
                            ? 'bg-red-500 text-white'
                            : 'bg-white/20 text-white/80'
                        }`}
                      >
                        {model.rank}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-bold text-white flex items-center gap-2">
                        {model.name}
                        {model.isDomestic && (
                          <span className="text-xs px-2 py-0.5 bg-red-500/30 text-red-300 rounded-full border border-red-500/50">
                            Chinese
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4 hidden md:table-cell">
                      <span className={model.isDomestic ? 'text-red-400' : 'text-white/70'}>
                        {model.provider}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-xl font-bold text-blue-400">{model.score}</span>
                    </td>
                    <td className="py-4 px-4 text-right text-white/50 hidden sm:table-cell">
                      {model.votes ? model.votes.toLocaleString() : '-'}
                    </td>
                    <td className="py-4 px-4 text-right text-white/50 hidden lg:table-cell">
                      {model.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Model详细介绍 - Chinese优先 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            🏆 Top Coding Models in Detail
          </h2>

          {/* ChineseModel */}
          <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
            <span>🇨🇳</span> ChineseModel
          </h3>
          <div className="space-y-4 mb-8">
            {domesticModels.map((model) => (
              <div
                key={model.rank}
                className="bg-gradient-to-r from-red-900/20 to-transparent backdrop-blur-sm rounded-xl p-6 border border-red-500/20 hover:border-red-500/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full font-bold bg-red-500 text-white">
                    {model.rank}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {model.name}
                      <span className="text-red-400 text-sm ml-2">({model.provider})</span>
                      <span className="ml-2 text-xs px-2 py-0.5 bg-red-500/30 text-red-300 rounded-full">Chinese</span>
                    </h3>
                    <p className="text-blue-400 text-sm mb-2">
                      Score: {model.score} 
                      {model.votes && ` · ${model.votes.toLocaleString()} votes`}
                      {model.price !== 'N/A' && ` · ${model.price}/M tokens`}
                      {model.context !== 'N/A' && ` · ${model.context} context`}
                    </p>
                    <p className="text-white/70 leading-relaxed">{model.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 国际Model */}
          <h3 className="text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
            <span>🌍</span> 国际Model
          </h3>
          <div className="space-y-4">
            {internationalModels.map((model) => (
              <div
                key={model.rank}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex-shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full font-bold ${
                      model.rank === 1
                        ? 'bg-yellow-500 text-black'
                        : model.rank === 2
                        ? 'bg-gray-400 text-black'
                        : model.rank === 3
                        ? 'bg-amber-600 text-white'
                        : 'bg-white/20 text-white/80'
                    }`}
                  >
                    {model.rank}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {model.name}
                      <span className="text-white/40 text-sm ml-2">({model.provider})</span>
                    </h3>
                    <p className="text-blue-400 text-sm mb-2">
                      Score: {model.score} 
                      {model.votes && ` · ${model.votes.toLocaleString()} votes`}
                      {model.price !== 'N/A' && ` · ${model.price}/M tokens`}
                      {model.context !== 'N/A' && ` · ${model.context} context`}
                    </p>
                    <p className="text-white/70 leading-relaxed">{model.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 选购建议 */}
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-6 mb-8 border border-blue-500/20">
          <h2 className="text-xl font-bold text-white mb-4">💡 如何选择编程Model？</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2">🤑 Budget first</h3>
              <p className="text-white/60 text-sm">
                ChineseModel如 MiniMax M2.5 ($0.12/$1)、GLM-4.7 ($0.39/$1.75) 性价比最高，适合个人开发者和创业团队。
              </p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2">🚀 Performance first</h3>
              <p className="text-white/60 text-sm">
                The Claude Opus 4.6 line leads on coding — best for complex enterprise codebases and mission-critical systems.
              </p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2">🇨🇳 Chinese偏好</h3>
              <p className="text-white/60 text-sm">
                智谱GLM、阿里Qwen、Moonshot AIKimi 对中文语境理解更好，代码注释和文档生成更符合国内习惯。
              </p>
            </div>
          </div>
        </div>

        {/* 相关页面 */}
        <RelatedTools category="llm-leaderboard" />

        {/* 底部 */}
        <AdBanner className="my-6" />
        <footer className="mt-12 text-center">
          <div className="flex justify-center gap-4 mb-2">
            <a href="/nav" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              ← All tools
            </a>
            <a href="/" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              ← Home
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
