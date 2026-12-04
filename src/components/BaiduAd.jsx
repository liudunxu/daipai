'use client'

import Script from 'next/script'
import { hasBaiduSlots } from '../lib/baidu-slots'

/**
 * 百度联盟（百青藤）SDK 加载器，全站只需加载一次。
 * 代码位本身在 src/lib/baidu-slots.js 里配置，由 Ads/AdUnit.jsx 负责渲染。
 * 没粘贴任何代码位时不加载，避免无意义的第三方请求。
 */
export default function BaiduUnionScript() {
  if (!hasBaiduSlots) return null

  return <Script src="//cpro.baidustatic.com/cpro/ui/cm.js" strategy="afterInteractive" />
}
