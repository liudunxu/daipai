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
 * AdSense 广告单元 ID（公开标识，非密钥）。默认值已在 AdSense 后台创建，
 * 部署即投放；如需换单元，可用同名 Vercel 环境变量覆盖。留空 = 该位置不投放。
 */
export const AD_SLOTS = {
  banner: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BANNER || '7770070889',
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || '1214691819',
  feed: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FEED || '8901610146',
  article: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE || '4385273927',
}

/** 各广告位的版式。minHeight 用来预留高度，避免广告加载时页面跳动（CLS）。 */
// 全部使用「展示广告」单元（最稳妥，后台建 4 个展示广告单元即可）。
// 之后想提收益，可把 feed/article 换成信息流/文章内广告单元并改这里的 format。
export const AD_FORMATS = {
  banner: {
    format: 'auto',
    responsive: true,
    minHeight: 60,
    style: { display: 'block', textAlign: 'center' },
  },
  sidebar: {
    format: 'auto',
    responsive: true,
    minHeight: 250,
    style: { display: 'inline-block', width: '300px', height: '250px' },
  },
  feed: {
    format: 'auto',
    responsive: true,
    minHeight: 100,
    style: { display: 'block', textAlign: 'center' },
  },
  article: {
    format: 'auto',
    responsive: true,
    minHeight: 100,
    style: { display: 'block', textAlign: 'center' },
  },
}
