export const translations = {
  zh: {
    site: {
      name: 'AI观察',
      tagline: 'AI 技术 · 财经 · 资讯',
      description: 'AI观察 - 聚焦人工智能的技术、工具与财经资讯，大模型动态、AI 应用、AI 投资一站获取',
      about: 'AI观察是一个聚焦人工智能的资讯与工具平台，覆盖大模型动态、AI 工具教程、AI 财经与互动体验，帮助你在 AI 时代保持领先。',
      newsDescription: '资讯板块聚合 AI 与科技媒体的最新报道，聚焦大模型、AI 应用与 AI 财经，每日更新。',
    },
    nav: {
      home: '首页',
      nav: '导航',
      aiTools: 'AI工具',
      aiFinance: 'AI财经',
      aiNews: 'AI资讯',
      aiGames: 'AI互动',
      aiRank: 'AI排行',
      news: '资讯',
      menu: '菜单',
    },
    home: {
      title: 'AI 技术 · 财经',
      subtitle: '资讯',
      description: '聚焦人工智能 · 大模型动态 · AI 工具 · AI 财经 · 每日更新',
      hotTools: '🔥 热门 AI 工具',
      allTools: '🧭 AI 工具与互动',
      games: '🎮 AI 互动体验',
      viewAll: '查看全部 →',
      faq: '❓ 常见问题',
      about: '📌 关于 AI观察',
      latestNews: '📰 最新 AI 资讯',
      loadError: '网络错误，请稍后重试',
      retry: '点击重试',
      noData: '暂无资讯数据',
      viewMore: '查看更多资讯 →',
      footer: 'AI观察 · AI 技术 财经 资讯',
      dataSource: '数据来源：AI/科技媒体 · 每日更新 · 仅供参考',
    },
    navPage: {
      title: '🧭 导航页',
      subtitle: 'AI 工具、资讯与互动，一触即达',
      quickAccess: '🏠 快捷入口',
      aiTools: '🤖 AI工具',
      aiFinance: '📊 AI财经',
      aiNews: '📰 AI资讯',
      aiGames: '🎮 AI互动',
      aiRank: '🏆 AI排行',
      others: '💼 其他',
      joinUs: '🎉 加入我们',
      wechatGroup: '微信群',
      wechatDesc: '扫码加入粉丝群，获取最新 AI 资讯',
      knowledgePlanet: '知识星球',
      planetDesc: '加入付费社群，获取更多干货',
      commonSites: '🔗 常用网站',
      backHome: '← 返回首页',
      github: 'GitHub',
      openclaw: 'OpenClaw官网',
      qclaw: 'QClaw',
    },
    footer: {
      aiTools: 'AI工具',
      aiFinance: 'AI财经',
      aiNews: 'AI资讯',
      aiGames: 'AI互动',
      copyright: 'AI观察 - 聚焦人工智能的技术与财经资讯 | 内容仅供参考，不构成任何投资建议',
      about: '关于我们',
      privacy: '隐私政策',
      terms: '服务条款',
      contact: '联系我们',
    },
  },
  en: {
    site: {
      name: 'AIWatcher',
      tagline: 'AI Tech · Finance · News',
      description: 'AIWatcher - Focused on artificial intelligence: tech, tools and finance news. LLM updates, AI apps and AI investing in one place.',
      about: 'AIWatcher is an AI-focused news and tools platform covering LLM updates, AI tool guides, AI finance and interactive experiences.',
      newsDescription: 'Our news section aggregates the latest AI and tech reports, focused on LLMs, AI apps and AI finance, updated daily.',
    },
    nav: {
      home: 'Home',
      nav: 'Navigate',
      aiTools: 'AI Tools',
      aiFinance: 'AI Finance',
      aiNews: 'AI News',
      aiGames: 'AI Games',
      aiRank: 'AI Ranking',
      news: 'News',
      menu: 'Menu',
    },
    home: {
      title: 'AI Tech · Finance',
      subtitle: 'News',
      description: 'Focused on AI · LLM updates · AI tools · AI finance · Daily updates',
      hotTools: '🔥 Popular AI Tools',
      allTools: '🧭 AI Tools & Games',
      games: '🎮 AI Experiences',
      viewAll: 'View All →',
      faq: '❓ FAQ',
      about: '📌 About AIWatcher',
      latestNews: '📰 Latest AI News',
      loadError: 'Network error, please try again later',
      retry: 'Retry',
      noData: 'No news data available',
      viewMore: 'View More News →',
      footer: 'AIWatcher · AI Tech Finance News',
      dataSource: 'Sources: AI/tech media · Daily updates · For reference only',
    },
    navPage: {
      title: '🧭 Navigation',
      subtitle: 'AI tools, news and games at your fingertips',
      quickAccess: '🏠 Quick Access',
      aiTools: '🤖 AI Tools',
      aiFinance: '📊 AI Finance',
      aiNews: '📰 AI News',
      aiGames: '🎮 AI Games',
      aiRank: '🏆 AI Ranking',
      others: '💼 Others',
      joinUs: '🎉 Join Us',
      wechatGroup: 'WeChat Group',
      wechatDesc: 'Scan QR code to join our community',
      knowledgePlanet: 'Community',
      planetDesc: 'Join our premium community',
      commonSites: '🔗 Common Links',
      backHome: '← Back to Home',
      github: 'GitHub',
      openclaw: 'OpenClaw',
      qclaw: 'QClaw',
    },
    footer: {
      aiTools: 'AI Tools',
      aiFinance: 'AI Finance',
      aiNews: 'AI News',
      aiGames: 'AI Games',
      copyright: 'AIWatcher - AI Tech & Finance News | Content is for reference only, not investment advice',
      about: 'About',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
    },
  },
}

export function getLocale(request) {
  if (request?.cookies) {
    return request.cookies.get('locale')?.value || 'en'
  }
  return 'en'
}

export function t(key, locale = 'en') {
  const keys = key.split('.')
  let value = translations[locale] || translations.en

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k]
    } else {
      value = translations.en
      for (const fk of keys) {
        if (value && typeof value === 'object' && fk in value) {
          value = value[fk]
        } else {
          return key
        }
      }
      return value
    }
  }

  return value
}

export function getMetadata(locale = 'en') {
  const isZh = locale === 'zh'
  const name = isZh ? 'AI观察' : 'AIWatcher'
  const title = isZh ? 'AI观察 - AI技术·财经·资讯' : 'AIWatcher - AI Tech, Finance & News'
  const desc = isZh ? '聚焦人工智能的技术、工具与财经资讯' : 'AI tech, tools and finance news'

  return {
    metadataBase: new URL('https://www.zkwatcher.top'),
    title: {
      default: title,
      template: isZh ? `%s - AI观察` : `%s - AIWatcher`,
    },
    description: t('site.description', locale),
    keywords: isZh
      ? ['AI观察', '人工智能', 'AI资讯', '大模型', 'AI工具', 'AI财经', 'ChatGPT', 'Claude', 'AI新闻']
      : ['AIWatcher', 'AI', 'Artificial Intelligence', 'LLM', 'AI Tools', 'AI Finance', 'AI News'],
    authors: [{ name }],
    creator: name,
    publisher: name,
    formatDetection: { email: false, address: false, telephone: false },
    openGraph: {
      type: 'website',
      locale: isZh ? 'zh_CN' : 'en_US',
      url: 'https://www.zkwatcher.top',
      siteName: name,
      title,
      description: desc,
      images: [{ url: `/api/og-image?title=${name}&desc=${desc}`, width: 1200, height: 630, alt: name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: desc,
      images: [`/api/og-image?title=${name}&desc=${desc}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: ['index', 'follow', 'max-video-preview: -1', 'max-image-preview: large', 'max-snippet: -1'],
      baiduspider: ['index', 'follow'],
    },
    alternates: {
      canonical: 'https://www.zkwatcher.top',
      languages: { 'zh-CN': 'https://www.zkwatcher.top', 'en-US': 'https://www.zkwatcher.top' },
    },
  }
}
