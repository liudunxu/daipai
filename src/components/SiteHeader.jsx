'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslation } from './I18nProvider'

function SiteHeader() {
  const { t, locale } = useTranslation()
  const isZh = locale === 'zh'
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const navItems = [
    { name: t('nav.home'), url: '/' },
    { name: t('nav.nav'), url: '/nav' },
    {
      name: t('nav.aiTools'),
      children: [
        { name: isZh ? 'AI工具导航' : 'AI Tools', url: '/ai' },
        { name: isZh ? '提示词库' : 'Prompts', url: '/prompt' },
        { name: isZh ? '提示词生成器' : 'Prompt Gen', url: '/prompt-generator' },
        { name: isZh ? 'AI大模型对比' : 'AI Compare', url: '/ai-compare' },
        { name: isZh ? '中国开源AI国际站' : 'Chinese AI', url: '/chinese-ai' },
        { name: isZh ? 'AI绘画提示词库' : 'Draw Prompts', url: '/draw-prompts' },
        { name: isZh ? 'AI周报生成器' : 'Weekly Report', url: '/weekly-report' },
        { name: isZh ? 'AI课堂' : 'AI Classroom', url: '/maic' },
        { name: 'Claude', url: '/ai/claude' },
        { name: 'DeepSeek', url: '/ai/deepseek' },
        { name: 'Coze', url: '/ai/coze' },
      ],
    },
    {
      name: isZh ? '工具目录' : 'Directories',
      children: [
        { name: isZh ? '免费AI工具' : 'Free AI Tools', url: '/free-ai-tools' },
        { name: isZh ? 'AI绘画工具' : 'AI Art Tools', url: '/ai-art-tools' },
        { name: isZh ? 'AI编程工具' : 'AI Coding Tools', url: '/ai-coding-tools' },
        { name: isZh ? 'AI个人助理' : 'AI Assistants', url: '/ai-assistants' },
        { name: isZh ? 'AI配音工具' : 'AI Voice Tools', url: '/ai-voice-tools' },
        { name: isZh ? 'AI视频工具' : 'AI Video Tools', url: '/ai-video-tools' },
        { name: isZh ? 'AI办公工具' : 'AI Productivity', url: '/ai-productivity-tools' },
        { name: isZh ? 'AI搜索工具' : 'AI Search Tools', url: '/ai-search-tools' },
        { name: isZh ? '中国开源AI国际站' : 'Chinese AI', url: '/chinese-ai' },
      ],
    },
    {
      name: t('nav.aiFinance'),
      children: [
        { name: isZh ? 'AI财经首页' : 'AI Finance', url: '/stock' },
        { name: isZh ? 'AI概念股预测' : 'AI Stock Predict', url: '/stock/predict' },
        { name: isZh ? 'AI投资持仓' : 'AI Holdings', url: '/guru' },
      ],
    },
    {
      name: t('nav.aiNews'),
      children: [
        { name: isZh ? '腾讯QClaw' : 'Tencent QClaw', url: '/news/openclaw' },
        { name: isZh ? 'Claude Code解析' : 'Claude Code', url: '/claude-code-leak' },
        { name: isZh ? '大模型Harness' : 'AI Harness', url: '/harness' },
        { name: isZh ? '英伟达动态' : 'Nvidia', url: '/nvidia' },
        { name: isZh ? '阿里AI架构' : 'Alibaba AI', url: '/alibaba' },
      ],
    },
    {
      name: t('nav.aiGames'),
      children: [
        { name: isZh ? 'AI替代指数测试' : 'AI Replacement Quiz', url: '/ai-quiz' },
        { name: isZh ? '图灵测试挑战' : 'Turing Test', url: '/turing-test' },
        { name: isZh ? 'AI井字棋' : 'AI Tic-Tac-Toe', url: '/ai-tictactoe' },
        { name: isZh ? 'AI决策每日题' : 'AI Decision Puzzle', url: '/ai-decision' },
      ],
    },
    {
      name: t('nav.aiRank'),
      children: [
        { name: isZh ? '大模型排行榜' : 'LLM Leaderboard', url: '/llm-leaderboard' },
        { name: isZh ? 'GitHub热榜' : 'GitHub Trending', url: '/github-rank' },
      ],
    },
  ]

  return (
    <header className="sticky top-0 z-40 bg-gray-900/95 backdrop-blur border-b border-gray-800">
      <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-white font-bold text-lg shrink-0">
          {t('site.name')}
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="px-3 py-2 text-sm text-gray-300 hover:text-white transition-colors">
                  {item.name}
                </button>
                {openDropdown === item.name && (
                  <div className="absolute top-full left-0 bg-gray-800 rounded-lg shadow-xl border border-gray-700 py-2 min-w-[140px]">
                    {item.children.map((child) => (
                      <Link
                        key={child.url}
                        href={child.url}
                        className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.url}
                href={item.url}
                className="px-3 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                {item.name}
              </Link>
            )
          )}
        </div>

        <button
          className="md:hidden text-white text-xl p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={t('nav.menu')}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.name}>
                <div className="px-4 py-3 text-sm text-gray-400 font-medium border-b border-gray-700">
                  {item.name}
                </div>
                {item.children.map((child) => (
                  <Link
                    key={child.url}
                    href={child.url}
                    className="block px-6 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-gray-700"
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={item.url}
                href={item.url}
                className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-700 border-b border-gray-700"
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </Link>
            )
          )}
        </div>
      )}
    </header>
  )
}

export default SiteHeader
