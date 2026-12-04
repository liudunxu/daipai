'use client'

import { useState } from 'react'
import { getBazi } from '../lib/bazi'

const years = Array.from({ length: 100 }, (_, i) => 1950 + i)
const months = Array.from({ length: 12 }, (_, i) => i + 1)
const hours = Array.from({ length: 24 }, (_, i) => i)

const wuxingAnalysis = {
  '木': '日主属木，木主仁，个性温和善良，有生发之气，宜舒展条达。',
  '火': '日主属火，火主礼，热情开朗，精力充沛，宜光明磊落。',
  '土': '日主属土，土主信，为人稳重，诚实可靠，宜厚德载物。',
  '金': '日主属金，金主义，性格刚毅，有决断力，宜刚柔并济。',
  '水': '日主属水，水主智，聪明灵活，富有创造力，宜顺势而为。',
}

const wuxingColor = {
  '木': 'bg-green-500',
  '火': 'bg-red-500',
  '土': 'bg-yellow-600',
  '金': 'bg-gray-300',
  '水': 'bg-blue-500',
}

function Pillar({ label, pillar, isDay }) {
  return (
    <div className={`text-center rounded-xl p-3 ${isDay ? 'bg-yellow-400/10 border border-yellow-400/30' : 'bg-white/5'}`}>
      <div className="text-white/40 text-xs mb-1">{label}{isDay ? '（日主）' : ''}</div>
      <div className={`text-2xl font-black ${isDay ? 'text-yellow-400' : 'text-white'}`}>
        {pillar.gan}{pillar.zhi}
      </div>
    </div>
  )
}

export default function BaziCalculator() {
  const [birth, setBirth] = useState({ year: 2000, month: 1, day: 1, hour: 12 })
  const [result, setResult] = useState(null)

  const daysInMonth = new Date(birth.year, birth.month, 0).getDate()
  const dayOptions = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const calculate = () => {
    const day = Math.min(birth.day, daysInMonth)
    const bazi = getBazi(birth.year, birth.month, day, birth.hour)
    const missing = Object.entries(bazi.wuxingCount).filter(([, n]) => n === 0).map(([k]) => k)
    setResult({
      ...bazi,
      desc: wuxingAnalysis[bazi.dayMaster],
      missingText: missing.length ? `五行缺 ${missing.join('、')}` : '五行俱全',
    })
  }

  return (
    <>
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-white/60 text-sm">年份</label>
            <select
              value={birth.year}
              onChange={(e) => setBirth({ ...birth, year: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
            >
              {years.map(y => <option key={y} value={y}>{y}年</option>)}
            </select>
          </div>
          <div>
            <label className="text-white/60 text-sm">月份</label>
            <select
              value={birth.month}
              onChange={(e) => setBirth({ ...birth, month: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
            >
              {months.map(m => <option key={m} value={m}>{m}月</option>)}
            </select>
          </div>
          <div>
            <label className="text-white/60 text-sm">日期</label>
            <select
              value={Math.min(birth.day, daysInMonth)}
              onChange={(e) => setBirth({ ...birth, day: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
            >
              {dayOptions.map(d => <option key={d} value={d}>{d}日</option>)}
            </select>
          </div>
          <div>
            <label className="text-white/60 text-sm">时辰</label>
            <select
              value={birth.hour}
              onChange={(e) => setBirth({ ...birth, hour: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
            >
              {hours.map(h => <option key={h} value={h}>{h}时</option>)}
            </select>
          </div>
        </div>
        <button
          onClick={calculate}
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity"
        >
          开始排盘
        </button>
        <p className="text-white/30 text-xs text-center mt-3">按公历输入，年柱以立春为界、月柱以节气为界（近似）</p>
      </div>

      {result && (
        <div className="bg-white/10 border border-white/20 rounded-2xl p-6 mb-6">
          <div className="text-center mb-6">
            <div className="text-white/60 text-sm mb-3">你的生辰八字（四柱）</div>
            <div className="grid grid-cols-4 gap-2">
              <Pillar label="年柱" pillar={result.year} />
              <Pillar label="月柱" pillar={result.month} />
              <Pillar label="日柱" pillar={result.day} isDay />
              <Pillar label="时柱" pillar={result.hour} />
            </div>
            <div className="text-purple-400 mt-3">日主五行属 {result.dayMaster} · {result.missingText}</div>
          </div>

          <div className="mb-6">
            <h3 className="text-white font-bold mb-3 text-sm">五行分布</h3>
            <div className="space-y-2">
              {Object.entries(result.wuxingCount).map(([wx, n]) => (
                <div key={wx} className="flex items-center gap-3">
                  <span className="text-white/60 text-sm w-6">{wx}</span>
                  <div className="flex-1 bg-white/5 rounded-full h-3 overflow-hidden">
                    <div className={`h-full ${wuxingColor[wx]}`} style={{ width: `${(n / 8) * 100}%` }} />
                  </div>
                  <span className="text-white/40 text-xs w-4">{n}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-4">
            <h3 className="text-white font-bold mb-2">日主解读</h3>
            <p className="text-white/70 text-sm">{result.desc}</p>
          </div>
          <p className="text-white/30 text-xs text-center mt-4">纯属娱乐，仅供消遣；节气边界为近似值，专业排盘请以权威万年历为准</p>
        </div>
      )}
    </>
  )
}
