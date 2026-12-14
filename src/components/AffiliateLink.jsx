'use client'

import { getOffer } from '../lib/offers'
import { trackEvent } from '../lib/track'

const platformStyles = {
  default: 'bg-blue-500 hover:bg-blue-600',
  amazon: 'bg-orange-500 hover:bg-orange-600',
  jingdong: 'bg-red-500 hover:bg-red-600',
  taobao: 'bg-orange-500 hover:bg-orange-600',
  tmall: 'bg-cyan-500 hover:bg-cyan-600',
  pinduoduo: 'bg-rose-500 hover:bg-rose-600',
  xianyu: 'bg-pink-500 hover:bg-pink-600',
  app: 'bg-purple-500 hover:bg-purple-600',
  web: 'bg-slate-600 hover:bg-slate-700',
}

const platformNames = {
  default: '直达',
  amazon: 'Amazon',
  jingdong: '京东',
  taobao: '淘宝',
  tmall: '天猫',
  pinduoduo: '拼多多',
  xianyu: '闲鱼',
  app: 'APP',
  web: '官网',
}

/**
 * 联盟链接。链接地址统一在 src/lib/offers.js 配置（方便集中替换成带跟踪的推广链接）。
 * 未配置或已禁用的 offer 不渲染任何东西。
 * 点击会同时上报 GA4 和百度统计。
 */
export default function AffiliateLink({ offer, className = '', children }) {
  const data = getOffer(offer)

  if (!data) return null

  return (
    <a
      href={data.url}
      data-offer-id={data.id}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      onClick={() =>
        trackEvent('affiliate_click', {
          category: 'affiliate',
          label: data.id,
          offer_id: data.id,
          platform: data.platform,
        })
      }
      className={`inline-flex items-center gap-2 ${platformStyles[data.platform] || platformStyles.default} text-white px-4 py-2 rounded-lg transition-colors ${className}`}
    >
      {children || (
        <>
          <span>{data.label}</span>
          <span className="text-xs opacity-80">({platformNames[data.platform] || '直达'})</span>
        </>
      )}
    </a>
  )
}
