import Link from 'next/link'
import { AdBanner } from '../../components/Ads'
import { buildGithubRanking, fetchTrendingAiRepos } from '../../lib/github'

export const revalidate = 3600

export const metadata = {
  title: 'GitHub AI Trends - New Open Source Projects',
  description: 'Discover new AI repositories on GitHub, ranked by stars with live data from the GitHub Search API.',
  keywords: ['GitHub trending', 'open source projects', 'AI repositories', 'LLM projects', 'AI agents', 'open source software'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.zkwatcher.top/github-rank',
    siteName: 'AIWatcher',
    title: 'GitHub New AI Projects',
    description: 'Live AI repository rankings from the GitHub Search API.',
  },
  twitter: {
    card: 'summary',
    title: 'GitHub New AI Projects',
    description: 'Discover new AI repositories and open-source projects on GitHub.',
  },
}

// GitHub API 不可用时的静态兜底，保留原周期与来源，避免伪装成实时数据。
const RANKING_DATA = {
  fileName: '20260330.md',
  title: 'GitHub Weekly Open Source Rankings',
  period: '2026.03.24-2026.03.29',
  top3: [
    {
      rank: 1,
      owner: 'bytedance',
      repo: 'deer-flow',
      stars: '52.4k',
      weeklyGrowth: 13621,
      description: 'An open-source SuperAgent harness that researches, codes, and creates.',
      url: 'https://github.com/bytedance/deer-flow',
    },
    {
      rank: 2,
      owner: 'mvanhorn',
      repo: 'last30days-skill',
      stars: '15.1k',
      weeklyGrowth: 9725,
      description: 'AI agent skill that researches topics across Reddit, X, YouTube, HN, Polymarket.',
      url: 'https://github.com/mvanhorn/last30days-skill',
    },
    {
      rank: 3,
      owner: 'shareAI-lab',
      repo: 'learn-claude-code',
      stars: '42.6k',
      weeklyGrowth: 5621,
      description: 'Learn Claude Code is an educational project that systematically covers Claude\'s practices in code generation, understanding, and debugging.',
      url: 'https://github.com/shareAI-lab/learn-claude-code',
    },
  ],
  rankings: [
    { rank: 1, owner: 'bytedance', repo: 'deer-flow', stars: '52.4k', weeklyGrowth: '+13,621', url: 'https://github.com/bytedance/deer-flow' },
    { rank: 2, owner: 'mvanhorn', repo: 'last30days-skill', stars: '15.1k', weeklyGrowth: '+9,725', url: 'https://github.com/mvanhorn/last30days-skill' },
    { rank: 3, owner: 'shareAI-lab', repo: 'learn-claude-code', stars: '42.6k', weeklyGrowth: '+5,621', url: 'https://github.com/shareAI-lab/learn-claude-code' },
    { rank: 4, owner: 'NousResearch', repo: 'hermes-agent', stars: '16.3k', weeklyGrowth: '+5,020', url: 'https://github.com/NousResearch/hermes-agent' },
    { rank: 5, owner: 'msitarzewski', repo: 'agency-agents', stars: '65.5k', weeklyGrowth: '+4,910', url: 'https://github.com/msitarzewski/agency-agents' },
    { rank: 6, owner: 'TauricResearch', repo: 'TradingAgents', stars: '43.9k', weeklyGrowth: '+4,886', url: 'https://github.com/TauricResearch/TradingAgents' },
    { rank: 7, owner: 'gsd-build', repo: 'get-shit-done', stars: '44.5k', weeklyGrowth: '+4,832', url: 'https://github.com/gsd-build/get-shit-done' },
    { rank: 8, owner: 'hacksider', repo: 'Deep-Live-Cam', stars: '85.1k', weeklyGrowth: '+4,828', url: 'https://github.com/hacksider/Deep-Live-Cam' },
    { rank: 9, owner: '666ghj', repo: 'MiroFish', stars: '45.4k', weeklyGrowth: '+4,703', url: 'https://github.com/666ghj/MiroFish' },
    { rank: 10, owner: 'FujiwaraChoki', repo: 'MoneyPrinterV2', stars: '27.2k', weeklyGrowth: '+4,693', url: 'https://github.com/FujiwaraChoki/MoneyPrinterV2' },
    { rank: 11, owner: 'ruvnet', repo: 'claude-flow', stars: '28.3k', weeklyGrowth: '+4,606', url: 'https://github.com/ruvnet/claude-flow' },
    { rank: 12, owner: 'ruvnet', repo: 'wifi-densepose', stars: '44.4k', weeklyGrowth: '+4,275', url: 'https://github.com/ruvnet/wifi-densepose' },
    { rank: 13, owner: 'Yeachan-Heo', repo: 'oh-my-claudecode', stars: '15.8k', weeklyGrowth: '+3,364', url: 'https://github.com/Yeachan-Heo/oh-my-claudecode' },
    { rank: 14, owner: 'agentscope-ai', repo: 'agentscope', stars: '22k', weeklyGrowth: '+3,170', url: 'https://github.com/agentscope-ai/agentscope' },
    { rank: 15, owner: 'shanraisshan', repo: 'claude-code-best-practice', stars: '24.2k', weeklyGrowth: '+3,156', url: 'https://github.com/shanraisshan/claude-code-best-practice' },
    { rank: 16, owner: 'hesreallyhim', repo: 'awesome-claude-code', stars: '34k', weeklyGrowth: '+3,137', url: 'https://github.com/hesreallyhim/awesome-claude-code' },
    { rank: 17, owner: 'pascalorg', repo: 'editor', stars: '8.1k', weeklyGrowth: '+3,108', url: 'https://github.com/pascalorg/editor' },
    { rank: 18, owner: 'jarrodwatts', repo: 'claude-hud', stars: '14.9k', weeklyGrowth: '+3,055', url: 'https://github.com/jarrodwatts/claude-hud' },
    { rank: 19, owner: 'farion1231', repo: 'cc-switch', stars: '35.1k', weeklyGrowth: '+2,833', url: 'https://github.com/farion1231/cc-switch' },
    { rank: 20, owner: 'microsoft', repo: 'VibeVoice', stars: '26.8k', weeklyGrowth: '+2,810', url: 'https://github.com/microsoft/VibeVoice' },
  ],
  lastUpdated: '2026-03-30',
}

export default async function GitHubRankPage() {
  const repos = await fetchTrendingAiRepos()
  const data = repos.length ? buildGithubRanking(repos) : RANKING_DATA

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            🏆 {data.dynamic ? 'GitHub New AI Projects' : 'GitHub Weekly Trending'}
          </h1>
          <p className="text-white/60">
            {data.dynamic ? 'New AI repositories ranked by current GitHub stars' : 'Track the most popular open-source projects on GitHub each week'}
          </p>
          <p className="text-white/40 text-sm mt-2">
            📅 {data.period}
          </p>
        </header>

        {/* Top 3 展示 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            🏅 {data.dynamic ? 'Top 3 New AI Repositories' : 'Top 3 Stars of the Week'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.top3.map((project) => (
              <a
                key={project.rank}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`block bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all hover:scale-105 ${
                  project.rank === 1 ? 'md:order-1 ring-2 ring-yellow-400/50' : ''
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">
                    {project.rank === 1 ? '👑' : project.rank === 2 ? '🥈' : '🥉'}
                  </span>
                  <span className="text-white/40 text-sm">#{project.rank}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-1">
                  {project.repo}
                </h3>
                <p className="text-white/60 text-sm mb-2">
                  {project.owner}
                </p>
                <div className="flex items-center gap-4 text-sm mb-3">
                  <span className="text-yellow-400">⭐ {project.stars}</span>
                  {project.weeklyGrowth === null
                    ? <span className="text-sky-300">{project.language}</span>
                    : <span className="text-green-400">+{project.weeklyGrowth.toLocaleString()}</span>}
                </div>
                <p className="text-white/50 text-xs line-clamp-2">
                  {project.description}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* 完整排名列表 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden">
          <div className="p-4 border-b border-white/10">
            <h2 className="text-lg font-bold text-white">
              📊 {data.dynamic ? 'Top 20 New AI Repositories' : 'Full Top 20 Rankings'}
            </h2>
          </div>
          <div className="divide-y divide-white/5">
            {data.rankings.map((project) => (
              <a
                key={project.rank}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors"
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  project.rank <= 3
                    ? project.rank === 1 ? 'bg-yellow-500/20 text-yellow-400'
                      : project.rank === 2 ? 'bg-gray-400/20 text-gray-300'
                      : 'bg-amber-600/20 text-amber-500'
                    : 'bg-white/10 text-white/40'
                }`}>
                  {project.rank}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium truncate">
                      {project.repo}
                    </span>
                    <span className="text-white/40 text-sm">
                      / {project.owner}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-yellow-400 whitespace-nowrap">
                    ⭐ {project.stars}
                  </span>
                  {project.weeklyGrowth === null
                    ? <span className="text-sky-300 whitespace-nowrap">{project.language}</span>
                    : <span className="text-green-400 whitespace-nowrap">{project.weeklyGrowth}</span>}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 数据来源 */}
        <div className="mt-8 text-center">
          <p className="text-white/40 text-sm mb-2">
            Data Sources
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://docs.github.com/en/rest/search/search#search-repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-lg text-white/60 hover:bg-white/20 transition-all text-sm"
            >
              🐙 GitHub Search API
            </a>
            <a
              href="https://github.com/OpenGithubs/github-weekly-rank"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-lg text-white/60 hover:bg-white/20 transition-all text-sm"
            >
              📂 OpenGithubs/github-weekly-rank
            </a>
            <a
              href="https://github.com/trending"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-lg text-white/60 hover:bg-white/20 transition-all text-sm"
            >
              🔥 GitHub Trending
            </a>
          </div>
        </div>

        {/* 提示 */}
        <div className="mt-6 p-4 bg-white/5 rounded-xl text-center">
          <p className="text-white/50 text-xs">
            💡 {data.dynamic ? 'Repositories created in the last 30 days, ranked by total stars' : 'Rankings combine total star counts and weekly star growth'}
          </p>
          <p className="text-white/30 text-xs mt-1">
            {data.dynamic ? 'Refreshed hourly' : 'Updated every Monday'} · Last updated: {data.lastUpdated.slice(0, 10)}
          </p>
        </div>

        {/* 返回 */}
        <AdBanner className="my-6" />
        <footer className="mt-8 text-center">
          <div className="flex justify-center gap-4 mb-2">
            <Link href="/nav" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              ← Navigation
            </Link>
            <Link href="/" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              ← Home
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
