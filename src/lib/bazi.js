/**
 * 八字（四柱干支）推算 —— 纯函数，便于单测。
 *
 * 说明：
 * - 日柱用儒略日（JDN）精确推算，公式 (JDN + 49) % 60，甲子=0。
 * - 年柱以立春（约 2/4）为界；月柱以「节」为界（节气日期取近似值）。
 * - 时柱地支按两小时一时辰，天干用「五鼠遁」由日干推出。
 * 节气边界为近似值，专业排盘请以权威万年历为准。本工具仅供娱乐参考。
 */

export const TIANGAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
export const DIZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
// 天干五行（按干序）
export const GAN_WUXING = ['木', '木', '火', '火', '土', '土', '金', '金', '水', '水']
// 地支五行（按支序）
export const ZHI_WUXING = ['水', '土', '木', '木', '土', '火', '火', '土', '金', '金', '土', '水']

/** 公历日期 -> 儒略日数（JDN） */
export function jdn(year, month, day) {
  const a = Math.floor((14 - month) / 12)
  const y = year + 4800 - a
  const m = month + 12 * a - 3
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  )
}

function pillar(ganIdx, zhiIdx) {
  return { gan: TIANGAN[ganIdx], zhi: DIZHI[zhiIdx], ganIdx, zhiIdx }
}

/** 日柱：精确 */
export function dayPillar(year, month, day) {
  const idx = ((jdn(year, month, day) + 49) % 60 + 60) % 60
  return pillar(idx % 10, idx % 12)
}

/** 年柱：立春（约 2/4）前算上一年 */
export function yearPillar(year, month, day) {
  let y = year
  if (month < 2 || (month === 2 && day < 4)) y = year - 1
  const idx = (((y - 4) % 60) + 60) % 60
  return pillar(idx % 10, idx % 12)
}

// 各「节」近似日期 -> 干支月序（0=寅月, 1=卯月 ... 11=丑月）
const MONTH_TERMS = [
  { m: 1, d: 6, order: 11 }, // 小寒 -> 丑月
  { m: 2, d: 4, order: 0 },  // 立春 -> 寅月
  { m: 3, d: 6, order: 1 },  // 惊蛰 -> 卯月
  { m: 4, d: 5, order: 2 },  // 清明 -> 辰月
  { m: 5, d: 6, order: 3 },  // 立夏 -> 巳月
  { m: 6, d: 6, order: 4 },  // 芒种 -> 午月
  { m: 7, d: 7, order: 5 },  // 小暑 -> 未月
  { m: 8, d: 8, order: 6 },  // 立秋 -> 申月
  { m: 9, d: 8, order: 7 },  // 白露 -> 酉月
  { m: 10, d: 8, order: 8 }, // 寒露 -> 戌月
  { m: 11, d: 7, order: 9 }, // 立冬 -> 亥月
  { m: 12, d: 7, order: 10 },// 大雪 -> 子月
]

function monthOrder(month, day) {
  let order = 10 // 1/6 之前仍属子月
  for (const t of MONTH_TERMS) {
    if (month > t.m || (month === t.m && day >= t.d)) order = t.order
  }
  return order
}

/** 月柱：地支按节气，天干用「五虎遁」由年干推出 */
export function monthPillar(year, month, day) {
  const yearGanIdx = yearPillar(year, month, day).ganIdx
  const order = monthOrder(month, day)
  const zhiIdx = (order + 2) % 12 // 寅=2
  const startStem = [2, 4, 6, 8, 0][yearGanIdx % 5] // 甲己丙作首...
  const ganIdx = (startStem + order) % 10
  return pillar(ganIdx, zhiIdx)
}

/** 时柱：地支按两小时一时辰，天干用「五鼠遁」由日干推出 */
export function hourPillar(hour, dayGanIdx) {
  const zhiIdx = Math.floor((hour + 1) / 2) % 12
  const startStem = [0, 2, 4, 6, 8][dayGanIdx % 5] // 甲己还加甲...
  const ganIdx = (startStem + zhiIdx) % 10
  return pillar(ganIdx, zhiIdx)
}

/**
 * 完整四柱 + 日主五行 + 五行统计。
 * @returns {{year,month,day,hour, dayMaster, wuxingCount, baziText}}
 */
export function getBazi(year, month, day, hour) {
  const yP = yearPillar(year, month, day)
  const mP = monthPillar(year, month, day)
  const dP = dayPillar(year, month, day)
  const hP = hourPillar(hour, dP.ganIdx)

  const dayMaster = GAN_WUXING[dP.ganIdx]

  const wuxingCount = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 }
  for (const p of [yP, mP, dP, hP]) {
    wuxingCount[GAN_WUXING[p.ganIdx]] += 1
    wuxingCount[ZHI_WUXING[p.zhiIdx]] += 1
  }

  const baziText = `${yP.gan}${yP.zhi} ${mP.gan}${mP.zhi} ${dP.gan}${dP.zhi} ${hP.gan}${hP.zhi}`

  return { year: yP, month: mP, day: dP, hour: hP, dayMaster, wuxingCount, baziText }
}
