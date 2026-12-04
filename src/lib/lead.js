/**
 * 线索入口配置（微信群 / 知识星球 / 公众号）。
 *
 * 二维码图片放到 public/ 下，然后把路径填进 Vercel 环境变量即可，代码不用动：
 *   NEXT_PUBLIC_WECHAT_GROUP_QR=/wechat-group.png
 *   NEXT_PUBLIC_PLANET_QR=/planet.png
 * 没配置二维码的入口不会渲染 —— 避免出现「扫码加入」但没有码的死路。
 */
const RAW_LEADS = [
  {
    id: 'wechat-group',
    title: '加入微信群',
    description: '扫码加入粉丝群，获取更多资讯',
    qrCode: process.env.NEXT_PUBLIC_WECHAT_GROUP_QR || '',
    planet: false,
  },
  {
    id: 'knowledge-planet',
    title: '加入知识星球',
    description: '加入付费社群，获取更多干货',
    qrCode: process.env.NEXT_PUBLIC_PLANET_QR || '',
    planet: true,
  },
]

export const LEADS = RAW_LEADS.filter((lead) => lead.qrCode)
