import AdUnit from './AdUnit'

/** 信息流广告（列表中间插入） */
export default function InFeedAd({ placement = 'feed', className = '' }) {
  return <AdUnit placement={placement} className={className} />
}
