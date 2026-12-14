'use client'

import { useEffect } from 'react'
import { trackEvent } from '../lib/track'

/**
 * 全站外链点击埋点（挂在根布局，一次覆盖所有页面）。
 *
 * 目录页/导航页有近百个工具外链，此前既不追踪也不返佣：不知道用户点得最多的是哪家工具，
 * 也就没法判断该优先开哪家的 affiliate。埋点后可在 GA4 按 link_domain / link_text 看热度，
 * 用数据决定返佣账号的优先级。已配置返佣的链接带 data-offer-id，由 AffiliateLink 自己上报
 * affiliate_click，这里不重复计数。
 */
export default function OutboundTracker() {
  useEffect(() => {
    const onClick = (event) => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (!anchor) return
      const href = anchor.getAttribute('href') || ''
      if (!/^https?:\/\//i.test(href)) return
      if (anchor.dataset.offerId) return

      let url
      try {
        url = new URL(href)
      } catch {
        return
      }
      if (url.hostname === window.location.hostname) return

      trackEvent('outbound_click', {
        category: 'outbound',
        label: url.hostname,
        link_domain: url.hostname,
        link_url: href,
        link_text: (anchor.textContent || '').trim().slice(0, 80),
        page_path: window.location.pathname,
      })
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
