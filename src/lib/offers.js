/**
 * 联盟 / 带货链接配置中心。
 *
 * 现状：这些链接目前都是「裸搜索页 / 裸首页」，没有任何跟踪参数 = 0 佣金。
 * 开通京东联盟、淘宝客、多多进宝之后，只需要把这里的 url 换成带跟踪的推广链接，
 * 全站所有引用自动生效，不用再翻页面改代码。
 *
 * enabled: false 的条目不会渲染（避免出现「扫码享福利」但没有码这类误导性文案）。
 */
export const OFFERS = {
  // —— 命理 / 玄学 ——
  'bazi-yijing': {
    label: '《易经》入门',
    url: 'https://search.jd.com/Search?keyword=易经入门',
    platform: 'jingdong',
    enabled: true,
  },
  'bazi-fengshui': {
    label: '风水摆件',
    url: 'https://search.jd.com/Search?keyword=风水摆件',
    platform: 'jingdong',
    enabled: true,
  },
  'tarot-deck': {
    label: '韦特塔罗牌',
    url: 'https://search.jd.com/Search?keyword=韦特塔罗牌',
    platform: 'jingdong',
    enabled: true,
  },
  'tarot-book': {
    label: '塔罗牌入门书',
    url: 'https://search.jd.com/Search?keyword=塔罗牌入门',
    platform: 'jingdong',
    enabled: true,
  },

  // —— 生活好物 ——
  'sleep-eye-mask': {
    label: '蒸汽眼罩',
    url: 'https://search.jd.com/Search?keyword=蒸汽眼罩',
    platform: 'jingdong',
    enabled: true,
  },
  'lucky-bracelet': {
    label: '转运珠手链',
    url: 'https://search.jd.com/Search?keyword=转运珠手链',
    platform: 'jingdong',
    enabled: true,
  },
  'lucky-ornament': {
    label: '招财摆件',
    url: 'https://search.jd.com/Search?keyword=招财摆件',
    platform: 'jingdong',
    enabled: true,
  },

  // —— 预留：拿到真实推广渠道后把 enabled 改成 true 并填推广链接 ——
  // 券商开户 CPA 单价高，但必须用真实合规的开户链接，不能再写「扫码享专属福利」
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
