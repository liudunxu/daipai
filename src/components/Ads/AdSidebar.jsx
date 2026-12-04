import AdUnit from './AdUnit'

/** 侧边栏矩形广告（300x250） */
export default function AdSidebar({ placement = 'sidebar', className = '' }) {
  return <AdUnit placement={placement} className={className} />
}
