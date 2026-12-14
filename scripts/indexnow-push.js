/**
 * IndexNow 批量推送：把 sitemap 全部 URL 一次性提交给 Bing/Yandex（ChatGPT 搜索用 Bing 索引）。
 * 用法：node scripts/indexnow-push.js（部署后跑一次即可；此后新文章由 pipeline 自动推送）
 */
const KEY = '6de014488b8fd70abc131e0a5ccf4c27'
const HOST = 'www.zkwatcher.top'

async function main() {
  const sm = await fetch(`https://${HOST}/sitemap.xml`).then(r => r.text())
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
  })
  const ok = res.status === 200 || res.status === 202
  console.log(`推送 ${urls.length} 个 URL → HTTP ${res.status}`, ok ? '✅' : '❌ ' + (await res.text()))
  if (!ok) process.exit(1)
}

main().catch(e => { console.error(e); process.exit(1) })
