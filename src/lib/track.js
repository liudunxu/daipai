/**
 * 转化埋点。GA4 + 百度统计双写，缺哪个用哪个。
 * 目前全站只有页面浏览，没有任何事件 —— 联盟点击、CTA 点击全部无法衡量。
 */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return

  const { category = 'monetization', label = '', value } = params

  if (typeof window.gtag === 'function') {
    window.gtag('event', name, { ...params })
  }

  if (Array.isArray(window._hmt)) {
    window._hmt.push(['_trackEvent', category, name, label, value])
  }
}
