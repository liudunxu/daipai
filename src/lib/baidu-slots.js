/**
 * 百度联盟（百青藤）代码位。
 *
 * 用法：登录 union.baidu.com → 代码位 → 复制【异步加载】代码，原样粘贴到对应位置。
 *
 * ⚠️ 必须用异步代码。同步代码里的 document.write 在页面加载完成后执行会把整个文档清空，
 *    AdUnit 组件检测到 document.write 会拒绝执行并打印警告。
 *
 * 留空 = 该位置不投放百度广告（中文用户会回退到 AdSense）。
 */
export const BAIDU_SLOTS = {
  banner: '',
  sidebar: '',
  feed: '',
  article: '',
}

export const hasBaiduSlots = Object.values(BAIDU_SLOTS).some(Boolean)
