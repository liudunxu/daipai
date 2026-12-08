'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

function getToken() {
  if (typeof window === 'undefined') return null
  return sessionStorage.getItem('seo_token') || localStorage.getItem('seo_token')
}

/** 文章页的管理员工具栏（登录后可重新生成 / 同步公众号 / 查看社媒文案）。内容本体由服务端渲染。 */
export default function ArticleAdminBar({ articleId, keyword }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [regenerating, setRegenerating] = useState(false)
  const [syncingWechat, setSyncingWechat] = useState(false)
  const [loadingCopy, setLoadingCopy] = useState(false)
  const [socialCopy, setSocialCopy] = useState(null)
  const [showCopyModal, setShowCopyModal] = useState(false)
  const [copiedKey, setCopiedKey] = useState('')

  useEffect(() => {
    setIsLoggedIn(!!getToken())
  }, [])

  async function handleShowSocialCopy() {
    if (!isLoggedIn) {
      alert('请先在SEO管理页面登录后再试')
      return
    }
    setLoadingCopy(true)
    try {
      const headers = { 'Authorization': `Bearer ${getToken()}` }
      let res = await fetch(`/api/seo/social?articleId=${encodeURIComponent(articleId)}`, { headers })
      let data = await res.json()
      if (res.status === 401) {
        alert('登录已过期，请重新登录')
        return
      }
      let copy = data.copy
      if (!copy) {
        res = await fetch('/api/seo/social', {
          method: 'POST',
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ articleId }),
        })
        data = await res.json()
        if (!data.success) {
          alert('社媒文案生成失败: ' + (data.error || '未知错误'))
          return
        }
        copy = data.copy
      }
      setSocialCopy(copy)
      setShowCopyModal(true)
    } catch (e) {
      alert('获取社媒文案失败，请重试')
    } finally {
      setLoadingCopy(false)
    }
  }

  async function copyText(key, text) {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(''), 1500)
  }

  async function handleRegenerate() {
    if (!isLoggedIn) {
      alert('请先在SEO管理页面登录后再试')
      return
    }
    if (!confirm('确定要重新生成这篇文章吗？')) return

    setRegenerating(true)
    try {
      const res = await fetch('/api/seo/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
        body: JSON.stringify({ keyword: decodeURIComponent(keyword || articleId) }),
      })
      const data = await res.json()
      if (data.success) {
        alert('文章重新生成成功！')
        window.location.reload()
      } else {
        alert('重新生成失败: ' + (data.error || '未知错误'))
      }
    } catch (e) {
      alert('重新生成失败，请重试')
    } finally {
      setRegenerating(false)
    }
  }

  async function handleSyncToWechat() {
    if (!isLoggedIn) {
      alert('请先在SEO管理页面登录后再试')
      return
    }
    setSyncingWechat(true)
    try {
      const res = await fetch('/api/seo/wechat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
        body: JSON.stringify({ articleId: decodeURIComponent(articleId) }),
      })
      const data = await res.json()
      if (data.success) {
        alert('同步到微信公众号草稿箱成功！')
      } else {
        alert('同步失败: ' + (data.error || '未知错误'))
      }
    } catch (e) {
      alert('同步失败，请重试')
    } finally {
      setSyncingWechat(false)
    }
  }

  const copyBlocks = socialCopy ? [
    { key: 'x', label: 'X / Twitter', text: socialCopy.x },
    { key: 'reddit', label: 'Reddit（标题+正文）', text: `${socialCopy.redditTitle}\n\n${socialCopy.redditBody}` },
    { key: 'hn', label: 'Hacker News（标题）', text: socialCopy.hnTitle },
  ] : []

  return (
    <div className="mt-6 flex justify-center gap-3 flex-wrap">
      {isLoggedIn && (
        <>
          <button
            onClick={handleRegenerate}
            disabled={regenerating}
            className="px-5 py-2 bg-[#4CAF50] text-white text-sm rounded-md hover:bg-[#45a049] disabled:opacity-50 transition-colors"
          >
            {regenerating ? '重新生成中...' : '重新生成'}
          </button>
          <button
            onClick={handleShowSocialCopy}
            disabled={loadingCopy}
            className="px-5 py-2 bg-[#1d9bf0] text-white text-sm rounded-md hover:bg-[#1a8cd8] disabled:opacity-50 transition-colors"
          >
            {loadingCopy ? '文案生成中...' : '社媒文案'}
          </button>
          <button
            onClick={handleSyncToWechat}
            disabled={syncingWechat}
            className="px-5 py-2 bg-[#07C160] text-white text-sm rounded-md hover:bg-[#06ad56] disabled:opacity-50 transition-colors"
          >
            {syncingWechat ? '同步中...' : '同步到微信公众号'}
          </button>
        </>
      )}
      <Link href="/seo" className="text-[#576b95] hover:underline">
        ← 返回SEO管理页面
      </Link>

      {showCopyModal && socialCopy && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4" onClick={() => setShowCopyModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center px-5 py-4 border-b border-[#eee]">
              <h3 className="font-bold text-[#333]">社媒推广文案（复制后人工发布）</h3>
              <button onClick={() => setShowCopyModal(false)} className="text-[#999] hover:text-[#333] text-2xl leading-none">×</button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {copyBlocks.map(b => (
                <div key={b.key} className="border border-[#eee] rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-[#576b95]">{b.label}</span>
                    <button
                      onClick={() => copyText(b.key, b.text)}
                      className="px-3 py-1 bg-[#576b95] text-white text-xs rounded hover:opacity-90"
                    >
                      {copiedKey === b.key ? '已复制 ✓' : '复制'}
                    </button>
                  </div>
                  <pre className="text-sm text-[#3e3e3e] whitespace-pre-wrap break-words font-sans leading-relaxed">{b.text}</pre>
                </div>
              ))}
              <p className="text-xs text-[#999]">提示：Reddit/HN 请用真实账号人工发布，勿机器刷屏。</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
