'use client'

import Link from 'next/link'
import { useTranslation } from './I18nProvider'
import SubscribeForm from './SubscribeForm'

function SiteFooter() {
  const { t, locale } = useTranslation()
  const isZh = locale === 'zh'

  const footerSections = [
    {
      title: t('footer.aiTools'),
      links: [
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
        { name: isZh ? '大模型排行榜' : 'LLM Leaderboard', url: '/llm-leaderboard' },
      ],
    },
    {
      title: isZh ? '工具目录' : 'Directories',
      links: [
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
      title: t('footer.aiFinance'),
      links: [
        { name: isZh ? 'AI财经首页' : 'AI Finance', url: '/stock' },
        { name: isZh ? 'AI概念股预测' : 'AI Stock Predict', url: '/stock/predict' },
        { name: isZh ? 'AI投资持仓' : 'AI Holdings', url: '/guru' },
      ],
    },
    {
      title: t('footer.aiNews'),
      links: [
        { name: isZh ? '腾讯QClaw' : 'Tencent QClaw', url: '/news/openclaw' },
        { name: isZh ? 'Claude Code解析' : 'Claude Code', url: '/claude-code-leak' },
        { name: isZh ? '大模型Harness' : 'AI Harness', url: '/harness' },
        { name: isZh ? '英伟达动态' : 'Nvidia', url: '/nvidia' },
        { name: isZh ? '阿里AI架构' : 'Alibaba AI', url: '/alibaba' },
        { name: isZh ? 'GitHub热榜' : 'GitHub Trending', url: '/github-rank' },
      ],
    },
    {
      title: t('footer.aiGames'),
      links: [
        { name: isZh ? 'AI替代指数测试' : 'AI Replacement Quiz', url: '/ai-quiz' },
        { name: isZh ? '图灵测试挑战' : 'Turing Test', url: '/turing-test' },
        { name: isZh ? 'AI井字棋' : 'AI Tic-Tac-Toe', url: '/ai-tictactoe' },
        { name: isZh ? 'AI决策每日题' : 'AI Decision Puzzle', url: '/ai-decision' },
      ],
    },
  ]

  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-semibold text-sm mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.url}>
                    <Link
                      href={link.url}
                      className="text-gray-400 text-xs hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6">
          <SubscribeForm />
        </div>

        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <p className="text-gray-500 text-xs">
            {t('footer.copyright')}
          </p>
          <div className="flex justify-center gap-4 mt-3">
            <Link href="/about" className="text-gray-500 text-xs hover:text-gray-400">{t('footer.about')}</Link>
            <Link href="/privacy" className="text-gray-500 text-xs hover:text-gray-400">{t('footer.privacy')}</Link>
            <Link href="/terms" className="text-gray-500 text-xs hover:text-gray-400">{t('footer.terms')}</Link>
            <Link href="/contact" className="text-gray-500 text-xs hover:text-gray-400">{t('footer.contact')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
