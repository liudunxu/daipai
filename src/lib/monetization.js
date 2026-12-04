/**
 * 变现配置中心 —— 所有广告位的唯一配置来源。
 *
 * 设计原则：
 * 1. 没配置就不渲染，绝不渲染「待配置」占位块（灰块会掉信任，也白占页面高度）。
 * 2. 广告单元 ID 走环境变量，代码里不写死；换账号/加广告位只改 Vercel 环境变量。
 * 3. 百度联盟代码位在 src/lib/baidu-slots.js 里粘贴（联盟代码是 HTML 片段，不适合放环境变量）。
 */

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID || ''

/** AdSense 发布商 ID（去掉 ca- 前缀），用于 ads.txt 校验 */
export const ADSENSE_PUB_ID = ADSENSE_CLIENT.replace(/^ca-/, '')

/**
 * AdSense 广告单元 ID：在 AdSense 后台「广告 → 广告单元」创建，
 * 然后把单元 ID（纯数字）填进 Vercel 环境变量。
 * 留空 = 该位置不投放。
 */
export const AD_SLOTS = {
  banner: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BANNER || '',
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || '',
  feed: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FEED || '',
  article: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE || '',
}

/** 各广告位的版式。minHeight 用来预留高度，避免广告加载时页面跳动（CLS）。 */
export const AD_FORMATS = {
  banner: {
    format: 'auto',
    responsive: true,
    minHeight: 60,
    style: { display: 'block', textAlign: 'center' },
  },
  sidebar: {
    minHeight: 250,
    style: { display: 'inline-block', width: '300px', height: '250px' },
  },
  feed: {
    format: 'fluid',
    layoutKey: '-fb+5w+4e-db+86',
    minHeight: 100,
    style: { display: 'block', textAlign: 'center' },
  },
  article: {
    format: 'fluid',
    layoutKey: '-fb+5w+4e-db+86',
    minHeight: 100,
    style: { display: 'block', textAlign: 'center' },
  },
}
