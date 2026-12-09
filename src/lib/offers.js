/**
 * 联盟 / 返佣链接配置中心（英文 AI 站）。
 *
 * 你只需做两步：
 *   1) 注册返佣账号，拿到带跟踪的推广链接（详见 MONETIZATION.md）
 *   2) 把链接贴到对应条目的 url，并把 enabled 改为 true
 *
 * enabled:false 或 url 为空 = 该位置不渲染（不会出现空按钮）。
 * 拿到哪个渠道的链接就启用哪个，不用全开。
 */
export const OFFERS = {
  // ===== 云厂商 / 算力返佣（英文受众、单价高，优先）=====
  'cloud-gpu': {
    label: 'Cloud GPU / compute',
    url: '',            // ← 粘贴云厂商(阿里云/腾讯云/Vultr/DigitalOcean等)推广链接
    platform: 'web',
    enabled: false,     // ← 填好链接后改成 true
  },

  // ===== AI 工具返佣（海外 AI 工具大多有 affiliate program）=====
  'ai-tool-referral': {
    label: 'Top AI tools (affiliate)',
    url: '',            // ← 粘贴某个 AI 工具的推荐链接
    platform: 'app',
    enabled: false,
  },

  // ===== 券商开户 CPA（单价最高，需真实合规开户链接）=====
  'stock-open-account': {
    label: 'Brokerage sign-up',
    url: '',
    platform: 'app',
    enabled: false,
  },

  // ===== AI 学习书籍（京东联盟，目前为裸搜索链接，开通后替换为跟踪链接）=====
  'ai-book': {
    label: 'AI for Beginners (book)',
    url: 'https://search.jd.com/Search?keyword=人工智能入门',
    platform: 'jingdong',
    enabled: true,      // ← 拿到京东联盟跟踪链接后替换 url 才有佣金
  },
  'llm-book': {
    label: 'Deep Learning (book)',
    url: 'https://search.jd.com/Search?keyword=深度学习',
    platform: 'jingdong',
    enabled: true,
  },
  'prompt-book': {
    label: 'Prompt Engineering (book)',
    url: 'https://search.jd.com/Search?keyword=提示词工程',
    platform: 'jingdong',
    enabled: true,
  },
}

export function getOffer(id) {
  const offer = OFFERS[id]
  if (!offer || !offer.enabled || !offer.url) return null
  return { id, ...offer }
}
