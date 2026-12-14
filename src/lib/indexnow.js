// IndexNow：新文章发布即推送 Bing/Yandex（ChatGPT 搜索也用 Bing 索引），收录从数周缩到数小时。
// key 文件在 public/<key>.txt（协议要求公开可访问）。推送失败不阻塞发布。
const KEY = '6de014488b8fd70abc131e0a5ccf4c27'

export async function pingIndexNow(url) {
  try {
    await fetch(`https://api.indexnow.org/indexnow?url=${encodeURIComponent(url)}&key=${KEY}`, { signal: AbortSignal.timeout(3000) })
  } catch (e) { /* 忽略 */ }
}
