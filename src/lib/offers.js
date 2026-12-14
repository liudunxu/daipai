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
/**
 * Amazon 联盟 tracking ID（拿到 Amazon Associates 的 tag 后填这里，例如 'aiwatcher-20'）。
 * 留空时书籍链接只是普通搜索链接，没有佣金。
 */
export const AMAZON_TAG = ''

function amazonSearch(keyword) {
  const q = encodeURIComponent(keyword)
  return AMAZON_TAG
    ? `https://www.amazon.com/s?k=${q}&tag=${encodeURIComponent(AMAZON_TAG)}`
    : `https://www.amazon.com/s?k=${q}`
}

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

  // ===== AI 学习书籍（Amazon 联盟：填好上面的 AMAZON_TAG 才有佣金）=====
  'ai-book': {
    label: 'AI for Beginners (book)',
    url: amazonSearch('AI for beginners'),
    platform: 'amazon',
    enabled: true,
  },
  'llm-book': {
    label: 'Deep Learning (book)',
    url: amazonSearch('deep learning'),
    platform: 'amazon',
    enabled: true,
  },
  'prompt-book': {
    label: 'Prompt Engineering (book)',
    url: amazonSearch('prompt engineering'),
    platform: 'amazon',
    enabled: true,
  },
}

export function getOffer(id) {
  const offer = OFFERS[id]
  if (!offer || !offer.enabled || !offer.url) return null
  return { id, ...offer }
}

/**
 * 工具外链的返佣覆盖表。
 * 目录页/导航页的工具卡片都走 toolUrl(工具名, 官网地址)：这里登记了同名工具就自动换成返佣链接，
 * 没登记的仍跳官网。拿到某家工具的 affiliate 链接后加一行即可，不用翻页面。
 * 键必须和页面上显示的工具名完全一致（如 'Runway'、'Sora (OpenAI)'）。
 */
export const TOOL_AFFILIATE = {
  // 'Runway': 'https://runwayml.com/?via=your-id',
}

export function toolUrl(name, fallbackUrl) {
  return TOOL_AFFILIATE[name] || fallbackUrl
}
