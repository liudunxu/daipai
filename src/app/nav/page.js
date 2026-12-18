import { cookies } from 'next/headers'
import Link from 'next/link'
import { AdBanner } from '../../components/Ads'
import WechatGroup from '../../components/WechatGroup'
import { LEADS } from '../../lib/lead'
import { t } from '../../lib/i18n'

export async function generateMetadata() {
  const cookieStore = cookies()
  const locale = cookieStore.get('locale')?.value || 'en'
  const isZh = locale === 'zh'
  
  return {
    title: isZh ? '导航页 - 实用工具集合 - AI观察' : 'Navigation - All Tools - AIWatcher',
    description: isZh 
      ? '汇集各种实用工具和资讯页面，包括摇骰子、股市预测、姓名大全、热搜榜、星座运势、塔罗牌测试等。AI观察工具箱一触即达。'
      : 'Collection of useful tools and news pages. AIWatcher toolbox at your fingertips.',
    keywords: isZh
      ? ['导航', '工具箱', '实用工具', '在线工具', '运势查询', '算命工具', 'AI工具']
      : ['Navigation', 'Tools', 'Toolbox', 'Online Tools', 'AI Tools'],
    openGraph: {
      type: 'website',
      locale: isZh ? 'zh_CN' : 'en_US',
      url: 'https://www.zkwatcher.top/nav',
      siteName: isZh ? 'AI观察' : 'AIWatcher',
      title: isZh ? '导航页 - 实用工具集合' : 'Navigation - All Tools',
      description: isZh ? '汇集各种实用工具和资讯页面。' : 'Collection of useful tools and pages.',
    },
    twitter: {
      card: 'summary',
      title: isZh ? '导航页 - 实用工具集合' : 'Navigation - All Tools',
      description: isZh ? '汇集各种实用工具和资讯页面' : 'Collection of useful tools and pages',
    },
    alternates: {
      canonical: 'https://www.zkwatcher.top/nav',
    },
  }
}

export default function NavPage() {
  const cookieStore = cookies()
  const locale = cookieStore.get('locale')?.value || 'en'
  const isZh = locale === 'zh'

  const navGroups = [
    {
      title: t('navPage.quickAccess', locale),
      items: [
        { name: t('nav.home', locale), url: '/', desc: isZh ? '回到首页' : 'Back to home' },
      ],
    },
    {
      title: t('navPage.aiTools', locale),
      items: [
        { name: isZh ? 'AI工具导航' : 'AI Tools', url: '/ai', desc: isZh ? '主流 AI 工具一站直达' : 'All major AI tools' },
        { name: isZh ? '提示词库' : 'Prompts', url: '/prompt', desc: isZh ? '高质量 ChatGPT 提示词' : 'ChatGPT prompts' },
        { name: isZh ? '提示词生成器' : 'Prompt Generator', url: '/prompt-generator', desc: isZh ? '一键生成高质量 Prompt' : 'Generate quality prompts' },
        { name: isZh ? 'AI大模型对比' : 'AI Compare', url: '/ai-compare', desc: isZh ? 'ChatGPT/Claude/DeepSeek 对比' : 'Compare AI models' },
        { name: isZh ? '中国开源AI国际站' : 'Chinese Open-Source AI', url: '/chinese-ai', desc: isZh ? 'DeepSeek/Qwen/GLM 等国际站导航' : 'DeepSeek, Qwen, GLM & more' },
        { name: isZh ? 'AI绘画提示词库' : 'Draw Prompts', url: '/draw-prompts', desc: isZh ? 'Midjourney/SD 提示词大全' : 'Midjourney/SD prompts' },
        { name: isZh ? 'AI周报生成器' : 'Weekly Report', url: '/weekly-report', desc: isZh ? '一键生成工作周报' : 'Generate work reports' },
        { name: isZh ? 'AI课堂' : 'AI Classroom', url: '/maic', desc: isZh ? 'AI 一键生成互动课堂' : 'AI-generated lessons' },
        { name: isZh ? '大模型排行榜' : 'LLM Leaderboard', url: '/llm-leaderboard', desc: isZh ? 'AI 编程能力排行' : 'AI coding ranking' },
        { name: 'Claude', url: '/ai/claude', desc: isZh ? 'Claude 使用教程' : 'Claude guide' },
        { name: 'DeepSeek', url: '/ai/deepseek', desc: isZh ? 'DeepSeek 使用教程' : 'DeepSeek guide' },
        { name: 'Coze', url: '/ai/coze', desc: isZh ? 'Coze 智能体搭建' : 'Coze agent builder' },
        { name: 'Perplexity', url: '/ai/perplexity', desc: isZh ? 'AI 搜索引擎' : 'AI search engine' },
      ],
    },
    {
      title: isZh ? '🧭 AI 工具目录' : '🧭 AI Tool Directories',
      items: [
        { name: isZh ? '免费AI工具' : 'Free AI Tools', url: '/free-ai-tools', desc: isZh ? '真正免费的 AI 工具精选' : 'Genuinely free AI tools' },
        { name: isZh ? 'AI绘画工具' : 'AI Art Tools', url: '/ai-art-tools', desc: isZh ? 'Midjourney/SD/Flux 等' : 'Midjourney, SD, Flux & more' },
        { name: isZh ? 'AI编程工具' : 'AI Coding Tools', url: '/ai-coding-tools', desc: isZh ? 'Copilot/Cursor/Claude Code' : 'Copilot, Cursor, Claude Code' },
        { name: isZh ? 'AI个人助理' : 'AI Assistants', url: '/ai-assistants', desc: isZh ? 'ChatGPT/Claude/Gemini' : 'ChatGPT, Claude, Gemini' },
        { name: isZh ? 'AI配音工具' : 'AI Voice Tools', url: '/ai-voice-tools', desc: isZh ? 'ElevenLabs/Murf 等' : 'ElevenLabs, Murf & more' },
        { name: isZh ? 'AI视频工具' : 'AI Video Tools', url: '/ai-video-tools', desc: isZh ? 'Runway/Sora/Pika/Kling 等' : 'Runway, Sora, Pika, Kling & more' },
        { name: isZh ? 'AI办公工具' : 'AI Productivity Tools', url: '/ai-productivity-tools', desc: isZh ? 'Notion AI/Copilot/Otter 等' : 'Notion AI, Copilot, Otter & more' },
        { name: isZh ? 'AI搜索工具' : 'AI Search Tools', url: '/ai-search-tools', desc: isZh ? 'Perplexity/Phind/Kagi 等' : 'Perplexity, Phind, Kagi & more' },
        { name: isZh ? '中国开源AI国际站' : 'Chinese Open-Source AI', url: '/chinese-ai', desc: isZh ? 'DeepSeek/Qwen/GLM 国际站' : 'DeepSeek, Qwen, GLM & more' },
      ],
    },
    {
      title: t('navPage.aiFinance', locale),
      items: [
        { name: isZh ? 'AI财经首页' : 'AI Finance', url: '/stock', desc: isZh ? 'AI 概念股与投资动态' : 'AI stocks & investing' },
        { name: isZh ? 'AI概念股预测' : 'AI Stock Predict', url: '/stock/predict', desc: isZh ? 'AI 概念股走势预测' : 'AI stock prediction' },
        { name: isZh ? '港股AI预测' : 'HK AI Predict', url: '/stock/hk-predict', desc: isZh ? '港股走势预测' : 'HK stock prediction' },
        { name: isZh ? '美股AI预测' : 'US AI Predict', url: '/stock/us-predict', desc: isZh ? '美股走势预测' : 'US stock prediction' },
        { name: isZh ? 'AI投资持仓' : 'AI Holdings', url: '/guru', desc: isZh ? '投资大佬的 AI 持仓' : 'Gurus\u2019 AI holdings' },
      ],
    },
    {
      title: t('navPage.aiNews', locale),
      items: [
        { name: isZh ? '腾讯QClaw' : 'Tencent QClaw', url: '/news/openclaw', desc: isZh ? '微信一句话操控电脑' : 'WeChat AI agent' },
        { name: isZh ? 'Claude Code解析' : 'Claude Code', url: '/claude-code-leak', desc: isZh ? '源码泄漏事件解读' : 'Source leak analysis' },
        { name: isZh ? '大模型Harness' : 'AI Harness', url: '/harness', desc: isZh ? 'AI Agent 的缰绳与马鞍' : 'AI agent harness' },
        { name: isZh ? '英伟达动态' : 'Nvidia', url: '/nvidia', desc: isZh ? '推理时代到来' : 'The inference era' },
        { name: isZh ? '阿里AI架构' : 'Alibaba AI', url: '/alibaba', desc: isZh ? 'ATH 事业群成立' : 'ATH business group' },
        { name: isZh ? 'GitHub热榜' : 'GitHub Trending', url: '/github-rank', desc: isZh ? '热门开源 AI 项目' : 'Trending open-source AI' },
      ],
    },
    {
      title: t('navPage.aiGames', locale),
      items: [
        { name: isZh ? 'AI替代指数测试' : 'AI Replacement Quiz', url: '/ai-quiz', desc: isZh ? '你的工作会被 AI 取代吗' : 'Will AI replace your job?' },
        { name: isZh ? '图灵测试挑战' : 'Turing Test', url: '/turing-test', desc: isZh ? '你能分辨 AI 和人类吗' : 'AI or human?' },
        { name: isZh ? 'AI井字棋' : 'AI Tic-Tac-Toe', url: '/ai-tictactoe', desc: isZh ? '挑战不可战胜的 AI' : 'Beat the unbeatable AI' },
        { name: isZh ? 'AI决策每日题' : 'AI Decision Puzzle', url: '/ai-decision', desc: isZh ? '决策模型每天解一题' : 'Daily decision-model puzzle' },
      ],
    },
    {
      title: t('navPage.others', locale),
      items: [
        { name: 'Features', url: '/features', desc: isZh ? '网站功能一览' : 'Site features overview' },
        { name: t('footer.about', locale), url: '/about', desc: isZh ? '关于我们' : 'About us' },
        { name: t('footer.contact', locale), url: '/contact', desc: isZh ? '联系我们' : 'Contact us' },
        { name: t('footer.privacy', locale), url: '/privacy', desc: isZh ? '隐私政策说明' : 'Privacy policy' },
        { name: t('footer.terms', locale), url: '/terms', desc: isZh ? '用户服务协议' : 'Terms of service' },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            {t('navPage.title', locale)}
          </h1>
          <p className="text-white/60">
            {t('navPage.subtitle', locale)}
          </p>
        </header>

        {/* 分组导航 */}
        {navGroups.map((group, groupIndex) => (
          <section key={groupIndex} className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              {group.title}
              <span className="text-white/30 text-sm font-normal">({group.items.length})</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {group.items.map((item, itemIndex) => (
                <Link
                  key={itemIndex}
                  href={item.url}
                  className="group bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg border border-white/10"
                >
                  <h3 className="text-white font-bold mb-1 group-hover:text-yellow-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-white/50 text-xs">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}

        {/* 广告位 */}
        <div className="mt-8">
          <AdBanner className="mx-auto max-w-2xl" />
        </div>

        {/* 社群入口 - 仅中文且已配置二维码时显示（见 src/lib/lead.js） */}
        {isZh && LEADS.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-white mb-4 text-center">{t('navPage.joinUs', locale)}</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {LEADS.map((lead) => (
                <WechatGroup key={lead.id} {...lead} />
              ))}
            </div>
          </section>
        )}

        {/* 外部链接 */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-white mb-4 text-center">{t('navPage.commonSites', locale)}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://github.com/openclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-full text-white/70 hover:bg-white/20 hover:text-white transition-colors text-sm"
            >
              {t('navPage.github', locale)}
            </a>
            <a
              href="https://openclaw.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-full text-white/70 hover:bg-white/20 hover:text-white transition-colors text-sm"
            >
              {t('navPage.openclaw', locale)}
            </a>
            <a
              href="https://claw.guanjia.qq.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-full text-white/70 hover:bg-white/20 hover:text-white transition-colors text-sm"
            >
              {t('navPage.qclaw', locale)}
            </a>
            {isZh && (
              <>
                <a
                  href="https://weibo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/10 rounded-full text-white/70 hover:bg-white/20 hover:text-white transition-colors text-sm"
                >
                  {t('navPage.weibo', locale)}
                </a>
                <a
                  href="https://zhihu.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/10 rounded-full text-white/70 hover:bg-white/20 hover:text-white transition-colors text-sm"
                >
                  {t('navPage.zhihu', locale)}
                </a>
              </>
            )}
          </div>
        </section>

        {/* 底部 */}
        <footer className="mt-12 text-center">
          <Link href="/" className="text-white/30 hover:text-white/60 text-sm transition-colors">
            {t('navPage.backHome', locale)}
          </Link>
        </footer>
      </div>
    </div>
  )
}
