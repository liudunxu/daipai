'use client'

import { useEffect, useRef } from 'react'
import { useTranslation } from '../I18nProvider'
import { ADSENSE_CLIENT, AD_SLOTS, AD_FORMATS } from '../../lib/monetization'
import { BAIDU_SLOTS } from '../../lib/baidu-slots'

/**
 * 执行百度联盟的 HTML 代码片段。
 * 用 <template> 解析后重建 <script>，否则 innerHTML 里的脚本不会执行。
 */
function injectSnippet(container, html) {
  if (!container || !html) return

  if (/document\.write/.test(html)) {
    console.warn('[ads] 百度联盟代码含 document.write，请在后台复制「异步加载」代码')
    return
  }

  container.innerHTML = ''
  const tpl = document.createElement('template')
  tpl.innerHTML = html
  tpl.content.querySelectorAll('script').forEach((old) => {
    const script = document.createElement('script')
    for (const { name, value } of old.attributes) script.setAttribute(name, value)
    script.textContent = old.textContent
    old.replaceWith(script)
  })
  container.appendChild(tpl.content)
}

/**
 * 广告位统一实现（AdBanner / AdSidebar / InFeedAd 都走这里）。
 *
 * 填充顺序：中文用户优先百度联盟代码位（若已粘贴代码）→ AdSense 单元（若已配置 slot）→ 不渲染。
 * 没配置就渲染空白，不出占位灰块。
 */
export default function AdUnit({ placement = 'banner', className = '' }) {
  const { locale } = useTranslation()
  const containerRef = useRef(null)

  const format = AD_FORMATS[placement] || AD_FORMATS.banner
  const baiduCode = locale === 'zh' ? BAIDU_SLOTS[placement] : ''
  const adsenseSlot = AD_SLOTS[placement] || ''
  const useBaidu = Boolean(baiduCode)
  const useAdsense = !useBaidu && Boolean(ADSENSE_CLIENT && adsenseSlot)

  useEffect(() => {
    if (useBaidu) {
      injectSnippet(containerRef.current, baiduCode)
      return
    }
    if (useAdsense) {
      try {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch (err) {
        console.warn('[ads] AdSense 单元加载失败', err)
      }
    }
  }, [useBaidu, useAdsense, baiduCode])

  if (!useBaidu && !useAdsense) return null

  return (
    <div className={`my-4 ${className}`} style={{ minHeight: format.minHeight }}>
      <span className="block text-center text-[10px] leading-none text-gray-400 mb-1">广告</span>
      {useBaidu ? (
        <div ref={containerRef} />
      ) : (
        <ins
          className="adsbygoogle"
          style={format.style}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={adsenseSlot}
          data-ad-format={format.format}
          data-ad-layout-key={format.layoutKey}
          data-full-width-responsive={format.responsive ? 'true' : undefined}
        />
      )}
    </div>
  )
}
