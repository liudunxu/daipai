import { cookies } from 'next/headers'
import ShareButtons from '../components/ShareButtons'
import FAQSchema, { homePageFAQs } from '../components/FAQSchema'
import { CollectionPageSchema, PageContentSummary } from '../components/RAGTools'
import { popularTools } from '../lib/relatedTools'
import HomeNews from '../components/HomeNews'
import { getLatestArticles } from '../lib/article'
import { AdBanner } from '../components/Ads'
import { t } from '../lib/i18n'

export async function generateMetadata() {
  const cookieStore = cookies()
  const locale = cookieStore.get('locale')?.value || 'en'
  const isZh = locale === 'zh'

  return {
    title: isZh
      ? 'AI观察 - AI技术·财经·资讯 | 大模型动态、AI工具、AI投资'
      : 'AIWatcher - AI Tech, Finance & News | LLMs, AI Tools, AI Investing',
    description: isZh
      ? 'AI观察聚焦人工智能：大模型动态、AI工具教程、AI财经与投资资讯，另有 AI 互动体验。每日更新，帮你在 AI 时代保持领先。'
      : 'AIWatcher focuses on artificial intelligence: LLM updates, AI tool guides, AI finance and investing news, plus interactive AI experiences. Updated daily.',
    keywords: isZh
      ? ['AI观察', '人工智能', 'AI资讯', '大模型', 'AI工具', 'AI财经', 'ChatGPT', 'Claude', 'AI投资']
      : ['AIWatcher', 'AI News', 'LLM', 'AI Tools', 'AI Finance', 'Artificial Intelligence', 'AI Investing'],
    openGraph: {
      type: 'website',
      locale: isZh ? 'zh_CN' : 'en_US',
      url: 'https://www.zkwatcher.top',
      siteName: isZh ? 'AI观察' : 'AIWatcher',
      title: isZh ? 'AI观察 - AI技术·财经·资讯' : 'AIWatcher - AI Tech, Finance & News',
      description: isZh ? '聚焦人工智能的技术、工具与财经资讯' : 'AI tech, tools and finance news',
    },
    twitter: {
      card: 'summary_large_image',
      title: isZh ? 'AI观察 - AI技术·财经·资讯' : 'AIWatcher - AI Tech, Finance & News',
      description: isZh ? '聚焦人工智能的技术、工具与财经资讯' : 'AI tech, tools and finance news',
    },
    alternates: { canonical: 'https://www.zkwatcher.top' },
  }
}

export default async function Home() {
  const cookieStore = cookies()
  const locale = cookieStore.get('locale')?.value || 'en'
  const isZh = locale === 'zh'

  const toolCategories = [
    {
      title: t('nav.aiTools', locale),
      tools: [
        { href: '/ai', emoji: '🤖', name: isZh ? 'AI工具导航' : 'AI Tools', desc: isZh ? '主流 AI 工具一站直达' : 'All major AI tools in one place' },
        { href: '/prompt', emoji: '💬', name: isZh ? '提示词库' : 'Prompt Library', desc: isZh ? '高质量 ChatGPT 提示词' : 'High-quality ChatGPT prompts' },
        { href: '/prompt-generator', emoji: '⚡', name: isZh ? '提示词生成器' : 'Prompt Generator', desc: isZh ? '一键生成高质量 Prompt' : 'Generate quality prompts' },
        { href: '/ai-compare', emoji: '⚖️', name: isZh ? 'AI大模型对比' : 'AI Compare', desc: isZh ? '选对适合你的 AI' : 'Pick the right AI' },
        { href: '/chinese-ai', emoji: '🇨🇳', name: isZh ? '中国开源AI国际站' : 'Chinese Open-Source AI', desc: isZh ? 'DeepSeek/Qwen/GLM 国际站导航' : 'DeepSeek, Qwen, GLM & more' },
        { href: '/draw-prompts', emoji: '🎨', name: isZh ? 'AI绘画提示词库' : 'Draw Prompts', desc: isZh ? 'Midjourney/SD 提示词' : 'Midjourney/SD prompts' },
        { href: '/weekly-report', emoji: '📝', name: isZh ? 'AI周报生成器' : 'Weekly Report', desc: isZh ? '一键生成工作周报' : 'Generate work reports' },
        { href: '/maic', emoji: '🎓', name: isZh ? 'AI课堂' : 'AI Classroom', desc: isZh ? 'AI 一键生成互动课堂' : 'AI-generated interactive lessons' },
        { href: '/llm-leaderboard', emoji: '🏆', name: isZh ? '大模型排行榜' : 'LLM Leaderboard', desc: isZh ? 'AI 编程能力排行' : 'AI coding capability ranking' },
        { href: '/ai/claude', emoji: '🧠', name: 'Claude', desc: isZh ? 'Claude 使用教程' : 'Claude guide' },
        { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek', desc: isZh ? 'DeepSeek 使用教程' : 'DeepSeek guide' },
        { href: '/ai/coze', emoji: '🧩', name: 'Coze', desc: isZh ? 'Coze 智能体搭建' : 'Coze agent builder' },
        { href: '/ai/perplexity', emoji: '🔎', name: 'Perplexity', desc: isZh ? 'AI 搜索引擎' : 'AI search engine' },
      ],
    },
    {
      title: isZh ? '🧭 AI 工具目录' : '🧭 AI Tool Directories',
      tools: [
        { href: '/free-ai-tools', emoji: '🆓', name: isZh ? '免费AI工具' : 'Free AI Tools', desc: isZh ? '真正免费的 AI 工具精选' : 'Genuinely free AI tools' },
        { href: '/ai-art-tools', emoji: '🎨', name: isZh ? 'AI绘画工具' : 'AI Art Tools', desc: isZh ? 'Midjourney/SD/Flux 等' : 'Midjourney, SD, Flux & more' },
        { href: '/ai-coding-tools', emoji: '💻', name: isZh ? 'AI编程工具' : 'AI Coding Tools', desc: isZh ? 'Copilot/Cursor/Claude Code' : 'Copilot, Cursor, Claude Code' },
        { href: '/ai-assistants', emoji: '🤖', name: isZh ? 'AI个人助理' : 'AI Assistants', desc: isZh ? 'ChatGPT/Claude/Gemini' : 'ChatGPT, Claude, Gemini' },
        { href: '/ai-voice-tools', emoji: '🎙️', name: isZh ? 'AI配音工具' : 'AI Voice Tools', desc: isZh ? 'ElevenLabs/Murf 等' : 'ElevenLabs, Murf & more' },
        { href: '/ai-video-tools', emoji: '🎬', name: isZh ? 'AI视频工具' : 'AI Video Tools', desc: isZh ? 'Runway/Sora/Pika/Kling' : 'Runway, Sora, Pika, Kling' },
        { href: '/ai-productivity-tools', emoji: '📊', name: isZh ? 'AI办公工具' : 'AI Productivity Tools', desc: isZh ? 'Notion AI/Copilot/Otter' : 'Notion AI, Copilot, Otter' },
        { href: '/ai-search-tools', emoji: '🔎', name: isZh ? 'AI搜索工具' : 'AI Search Tools', desc: isZh ? 'Perplexity/Phind/Kagi' : 'Perplexity, Phind, Kagi' },
        { href: '/chinese-ai', emoji: '🇨🇳', name: isZh ? '中国开源AI国际站' : 'Chinese Open-Source AI', desc: isZh ? 'DeepSeek/Qwen/GLM 国际站' : 'DeepSeek, Qwen, GLM & more' },
      ],
    },
    {
      title: t('nav.aiFinance', locale),
      tools: [
        { href: '/stock', emoji: '📈', name: isZh ? 'AI财经首页' : 'AI Finance', desc: isZh ? 'AI 概念股与投资动态' : 'AI stocks & investing' },
        { href: '/stock/predict', emoji: '💹', name: isZh ? 'AI概念股预测' : 'AI Stock Predict', desc: isZh ? 'AI 概念股走势预测' : 'AI stock trend prediction' },
        { href: '/guru', emoji: '🎯', name: isZh ? 'AI投资持仓' : 'AI Holdings', desc: isZh ? '投资大佬的 AI 持仓' : 'Gurus\u2019 AI holdings' },
      ],
    },
    {
      title: t('nav.aiNews', locale),
      tools: [
        { href: '/news/openclaw', emoji: '🦞', name: isZh ? '腾讯QClaw' : 'Tencent QClaw', desc: isZh ? '微信一句话操控电脑' : 'WeChat AI agent' },
        { href: '/claude-code-leak', emoji: '📦', name: isZh ? 'Claude Code解析' : 'Claude Code', desc: isZh ? '源码泄漏事件解读' : 'Source leak analysis' },
        { href: '/harness', emoji: '🐴', name: isZh ? '大模型Harness' : 'AI Harness', desc: isZh ? 'AI Agent 的缰绳与马鞍' : 'AI agent harness explained' },
        { href: '/nvidia', emoji: '🟩', name: isZh ? '英伟达动态' : 'Nvidia', desc: isZh ? '推理时代到来' : 'The inference era' },
        { href: '/alibaba', emoji: '🐱', name: isZh ? '阿里AI架构' : 'Alibaba AI', desc: isZh ? 'ATH 事业群成立' : 'ATH business group' },
        { href: '/github-rank', emoji: '⭐', name: isZh ? 'GitHub热榜' : 'GitHub Trending', desc: isZh ? '热门开源 AI 项目' : 'Trending open-source AI' },
      ],
    },
    {
      title: t('nav.aiGames', locale),
      tools: [
        { href: '/ai-quiz', emoji: '🧪', name: isZh ? 'AI替代指数测试' : 'AI Replacement Quiz', desc: isZh ? '你的工作会被 AI 取代吗' : 'Will AI replace your job?' },
        { href: '/turing-test', emoji: '🕵️', name: isZh ? '图灵测试挑战' : 'Turing Test', desc: isZh ? '你能分辨 AI 和人类吗' : 'Can you tell AI from human?' },
        { href: '/ai-tictactoe', emoji: '⭕', name: isZh ? 'AI井字棋' : 'AI Tic-Tac-Toe', desc: isZh ? '挑战不可战胜的 AI' : 'Beat the unbeatable AI' },
        { href: '/ai-decision', emoji: '🧠', name: isZh ? 'AI决策每日题' : 'AI Decision Puzzle', desc: isZh ? '决策模型每天解一题' : 'Daily decision-model puzzle' },
      ],
    },
  ]

  const latestArticles = await getLatestArticles(6)

  const siteName = t('site.name', locale)
  const tagline = t('site.tagline', locale)
  const heroTags = isZh
    ? ['大模型动态', 'AI工具', 'AI财经', '提示词库', 'AI互动', '开源热榜']
    : ['LLM Updates', 'AI Tools', 'AI Finance', 'Prompts', 'AI Games', 'Open Source']

  return (
    <>
      <CollectionPageSchema
        name={`${siteName} - ${tagline}`}
        description={t('site.about', locale)}
        items={popularTools.map(tool => ({
          name: tool.name,
          description: `${tool.name}`,
          url: `https://www.zkwatcher.top${tool.href}`
        }))}
      />
      <PageContentSummary
        title={`${siteName} - ${tagline}`}
        description={t('site.about', locale)}
        category={isZh ? 'AI 资讯与工具平台' : 'AI News & Tools Platform'}
        features={isZh
          ? ['AI资讯', '大模型', 'AI工具', 'AI财经', '提示词', 'AI互动']
          : ['AI News', 'LLM', 'AI Tools', 'AI Finance', 'Prompts', 'AI Games']
        }
      />
      <FAQSchema faqs={homePageFAQs} />

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <header className="py-12 px-5 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="text-xl">🤖</span>
              <span className="text-white font-medium">{siteName}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
              {t('home.title', locale)}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"> {t('home.subtitle', locale)}</span>
            </h1>
            <p className="text-lg text-white/70 mb-8">
              {t('home.description', locale)}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {heroTags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full text-xs">{tag}</span>
              ))}
            </div>
          </div>
        </header>

        <HomeNews />

        {latestArticles.length > 0 && (
          <section className="py-8 px-5">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-xl font-bold text-white mb-6 text-center">
                {isZh ? '最新文章' : 'Latest Guides'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {latestArticles.map((a) => (
                  <a
                    key={a.page_path || a.article_id}
                    href={a.page_path || `/article/${a.article_id}`}
                    className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all"
                  >
                    <h3 className="text-white font-semibold text-sm mb-1">{a.title || a.keyword}</h3>
                    {a.description && (
                      <p className="text-white/50 text-xs line-clamp-2">{a.description}</p>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-8 px-5 bg-white/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold text-white mb-6 text-center">
              {t('home.hotTools', locale)}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {popularTools.map((tool) => (
                <a key={tool.href} href={tool.href} className="bg-white/10 hover:bg-white/20 rounded-xl p-4 transition-colors text-center group">
                  <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{tool.emoji}</div>
                  <div className="text-white font-medium text-sm">{tool.name}</div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-2 px-5">
          <div className="max-w-4xl mx-auto">
            <AdBanner />
          </div>
        </section>

        <section className="py-8 px-5">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold text-white mb-6 text-center">
              {t('home.allTools', locale)}
            </h2>
            <div className="space-y-8">
              {toolCategories.map((category) => (
                <div key={category.title}>
                  <h3 className="text-white font-bold text-lg mb-3">{category.title}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {category.tools.map((tool) => (
                      <a
                        key={tool.href}
                        href={tool.href}
                        className="bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-3 transition-all group"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg group-hover:scale-110 transition-transform">{tool.emoji}</span>
                          <span className="text-white font-medium text-sm">{tool.name}</span>
                        </div>
                        <p className="text-white/40 text-xs">{tool.desc}</p>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <a href="/nav" className="inline-block px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-medium transition-colors">
                {t('home.viewAll', locale)}
              </a>
            </div>
          </div>
        </section>

        <section className="py-8 px-5 bg-white/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold text-white mb-4 text-center">
              {t('home.faq', locale)}
            </h2>
            <div className="space-y-4">
              {homePageFAQs.map((faq, index) => (
                <details key={index} className="bg-white/5 border border-white/10 rounded-xl group">
                  <summary className="p-4 text-white font-medium cursor-pointer flex justify-between items-center hover:bg-white/5 rounded-xl transition-colors">
                    {faq.question}
                    <span className="text-white/40 group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <div className="px-4 pb-4 text-white/60 text-sm">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 px-5">
          <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-3 text-center">
              {t('home.about', locale)}
            </h2>
            <div className="text-white/60 text-sm leading-relaxed space-y-3">
              <p>{t('site.about', locale)}</p>
              <p>{t('site.newsDescription', locale)}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {heroTags.map((tag, i) => (
                  <span key={i} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="py-8 px-5 text-center border-t border-white/10">
          <div className="max-w-4xl mx-auto mb-6">
            <ShareButtons title={`${siteName} - ${tagline}`} url="/" />
          </div>
          <p className="text-white/40 text-sm">
            {t('home.footer', locale)}
          </p>
          <p className="text-white/30 text-xs mt-2">
            {t('home.dataSource', locale)}
          </p>
        </footer>
      </div>
    </>
  )
}
