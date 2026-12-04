/**
 * 联盟 / 带货链接配置中心（AI 主题）。
 *
 * 现状：书籍类是「裸京东搜索页」，无跟踪参数 = 0 佣金。
 * 开通京东联盟/淘宝客后，把 url 换成带跟踪的推广链接即可，全站引用自动生效。
 * 云厂商/AI 工具返佣单价更高，拿到真实推广链接后把 enabled 改 true。
 *
 * enabled: false 或 url 为空的条目不渲染（避免误导性文案）。
 */
export const OFFERS = {
  // —— AI 学习书籍（京东联盟可返佣）——
  'ai-book': {
    label: '人工智能入门书',
    url: 'https://search.jd.com/Search?keyword=人工智能入门',
    platform: 'jingdong',
    enabled: true,
  },
  'llm-book': {
    label: '大模型/深度学习书',
    url: 'https://search.jd.com/Search?keyword=深度学习',
    platform: 'jingdong',
    enabled: true,
  },
  'prompt-book': {
    label: '提示词工程书',
    url: 'https://search.jd.com/Search?keyword=提示词工程',
    platform: 'jingdong',
    enabled: true,
  },

  // —— 预留：拿到真实推广渠道后启用（单价高于书籍）——
  'cloud-gpu': {
    label: '云服务器/GPU 算力',
    url: '',
    platform: 'web',
    enabled: false,
  },
  'ai-tool-referral': {
    label: 'AI 工具返佣',
    url: '',
    platform: 'app',
    enabled: false,
  },
  // 券商开户 CPA 单价高，但必须用真实合规开户链接
  'stock-open-account': {
    label: '低佣金开户',
    url: '',
    platform: 'app',
    enabled: false,
  },
}

export function getOffer(id) {
  const offer = OFFERS[id]
  if (!offer || !offer.enabled || !offer.url) return null
  return { id, ...offer }
}
