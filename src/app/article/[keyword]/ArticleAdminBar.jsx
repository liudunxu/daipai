'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

function getToken() {
  if (typeof window === 'undefined') return null
  return sessionStorage.getItem('seo_token') || localStorage.getItem('seo_token')
}

/** 文章页的管理员工具栏（登录后可重新生成 / 同步公众号）。内容本体由服务端渲染。 */
export default function ArticleAdminBar({ articleId, keyword }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [regenerating, setRegenerating] = useState(false)
  const [syncingWechat, setSyncingWechat] = useState(false)

  useEffect(() => {
    setIsLoggedIn(!!getToken())
  }, [])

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
    </div>
  )
}
