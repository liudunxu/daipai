import AdUnit from './AdUnit'

/**
 * 通栏广告（页头 / 内容中 / 页脚）。
 * placement: banner | sidebar | feed | article，对应 src/lib/monetization.js 里的广告位配置。
 */
export default function AdBanner({ placement = 'banner', className = '' }) {
  return <AdUnit placement={placement} className={className} />
}
