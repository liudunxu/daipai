'use client'

import Head from 'next/head'
import { useState, useEffect } from 'react'

const seoData = {
  title: 'SEO文章管理 - AI观察',
  description: '每日SEO文章自动生成系统，文章主题规划、自动生成高质量SEO文章',
  keywords: 'SEO,文章生成,文章主题规划',
  url: 'https://www.zkwatcher.top/seo'
}

export default function SEOManagePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [authError, setAuthError] = useState(false)
  const [keywords, setKeywords] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('list')
  const [contentInput, setContentInput] = useState('')
  const [generatingKeyword, setGeneratingKeyword] = useState('')
  const [syncingKeyword, setSyncingKeyword] = useState('')
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [successData, setSuccessData] = useState({})
  const [showContentModal, setShowContentModal] = useState(false)
  const [contentModalData, setContentModalData] = useState({ title: '', content: '' })
  const [socialKeyword, setSocialKeyword] = useState('')
  const [socialModal, setSocialModal] = useState(null)
  const [copiedLabel, setCopiedLabel] = useState('')

  // 获取存储的token
  const getToken = () => {
    return sessionStorage.getItem('seo_token') || localStorage.getItem('seo_token')
  }

  useEffect(() => {
    // 检查是否已验证 (sessionStorage 或 localStorage)
    const sessionAuth = sessionStorage.getItem('seo_auth')
    const localAuth = localStorage.getItem('seo_auth')
    const savedAuth = sessionAuth || localAuth

    if (savedAuth === 'true' && getToken()) {
      setIsAuthenticated(true)
    }
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      fetchKeywords()
    }
  }, [isAuthenticated])

  async function handleLogin() {
    if (!username.trim() || !password.trim()) {
      setAuthError(true)
      return
    }

    try {
      const res = await fetch('/api/seo/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, remember })
      })
      const data = await res.json()
      if (data.success) {
        setIsAuthenticated(true)
        setAuthError(false)
        // 存储token和验证状态
        if (remember) {
          localStorage.setItem('seo_token', data.token)
          localStorage.setItem('seo_auth', 'true')
          localStorage.setItem('seo_username', username)
          sessionStorage.removeItem('seo_token')
          sessionStorage.removeItem('seo_auth')
        } else {
          sessionStorage.setItem('seo_token', data.token)
          sessionStorage.setItem('seo_auth', 'true')
          localStorage.removeItem('seo_token')
          localStorage.removeItem('seo_auth')
          localStorage.removeItem('seo_username')
        }
      } else {
        setAuthError(true)
      }
    } catch {
      setAuthError(true)
    }
  }

  function handleLogout() {
    setIsAuthenticated(false)
    sessionStorage.removeItem('seo_auth')
    sessionStorage.removeItem('seo_token')
    localStorage.removeItem('seo_auth')
    localStorage.removeItem('seo_token')
  }

  // 带token的fetch封装
  function fetchWithToken(url, options = {}) {
    const token = getToken()
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    }
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    return fetch(url, { ...options, headers })
  }

  async function fetchKeywords() {
    try {
      const res = await fetchWithToken('/api/seo/keywords')
      const data = await res.json()
      if (data.success) {
        setKeywords(data.data)
      }
    } catch (error) {
      console.error('获取关键词失败:', error)
    } finally {
      setLoading(false)
    }
  }

  async function addKeyword() {
    if (!contentInput.trim()) {
      alert('请输入内容')
      return
    }
    const token = getToken()
    if (!token) {
      alert('请先登录')
      return
    }
    try {
      const res = await fetchWithToken('/api/seo/keywords', {
        method: 'POST',
        body: JSON.stringify({
          keyword: contentInput
        })
      })
      const data = await res.json()
      if (data.success) {
        setContentInput('')
        setActiveTab('list')
        fetchKeywords()
        alert('添加成功！')
      } else {
        alert('添加失败: ' + (data.error || '未知错误'))
      }
    } catch (error) {
      console.error('添加关键词失败:', error)
      alert('添加失败，请检查网络')
    }
  }

  async function generateArticle(keyword) {
    setGeneratingKeyword(keyword)
    try {
      const res = await fetchWithToken('/api/seo/generate', {
        method: 'POST',
        body: JSON.stringify({ keyword })
      })
      if (res.status === 401) {
        alert('登录已过期，请重新登录')
        handleLogout()
        return
      }
      const data = await res.json()
      if (data.success) {
        setSuccessData({ pagePath: data.pagePath, keyword: data.keyword })
        setShowSuccessModal(true)
        fetchKeywords()
      } else {
        alert('生成失败: ' + (data.error || '未知错误'))
      }
    } catch (error) {
      console.error('生成失败:', error)
      alert('网络错误，请检查网络连接')
    } finally {
      setGeneratingKeyword('')
    }
  }

  async function syncToWechat(keyword) {
    setSyncingKeyword(keyword)
    try {
      const res = await fetchWithToken('/api/seo/wechat', {
        method: 'POST',
        body: JSON.stringify({ keyword })
      })
      if (res.status === 401) {
        alert('登录已过期，请重新登录')
        handleLogout()
        return
      }
      const data = await res.json()
      if (data.success) {
        alert('同步到微信草稿箱成功！')
      } else {
        alert(`同步失败: ${data.error}`)
      }
    } catch (error) {
      console.error('同步失败:', error)
      alert('网络错误，同步失败')
    } finally {
      setSyncingKeyword('')
    }
  }

  async function deleteKeyword(id) {
    if (!confirm('确定删除？')) return
    try {
      const res = await fetchWithToken(`/api/seo/keywords?id=${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        fetchKeywords()
      }
    } catch (error) {
      console.error('删除失败:', error)
    }
  }

  // 查看原始输入内容
  function viewArticleContent(kw) {
    setContentModalData({
      title: '原始输入内容',
      content: kw.keyword
    })
    setShowContentModal(true)
  }

  // 社媒文案：按需生成（X/Reddit/HN），弹窗一键复制供人工发帖
  async function openSocialCopy(kw) {
    const articleId = kw.pagePath && kw.pagePath.split('/').pop()
    if (!articleId) {
      alert('该文章还没有链接')
      return
    }
    setSocialKeyword(kw.keyword)
    try {
      const res = await fetchWithToken('/api/seo/social', {
        method: 'POST',
        body: JSON.stringify({ articleId })
      })
      if (res.status === 401) {
        alert('登录已过期，请重新登录')
        handleLogout()
        return
      }
      const data = await res.json()
      if (data.success && data.copy) {
        setCopiedLabel('')
        setSocialModal({ keyword: kw.keyword, copy: data.copy })
      } else {
        alert('生成失败: ' + (data.error || '未知错误'))
      }
    } catch (error) {
      console.error('社媒文案生成失败:', error)
      alert('网络错误，请重试')
    } finally {
      setSocialKeyword('')
    }
  }

  function copyText(label, text) {
    navigator.clipboard.writeText(text).then(() => setCopiedLabel(label)).catch(() => alert('复制失败，请手动选择文本复制'))
  }

  const statusColors = {
    pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    done: 'bg-green-500/20 text-green-400 border-green-500/30'
  }

  const statusLabels = {
    pending: '待处理',
    done: '已完成'
  }

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <link rel="canonical" href={seoData.url} />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* 未登录 - 显示登录表单 */}
          {!isAuthenticated ? (
            <div className="max-w-md mx-auto mt-20">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h1 className="text-2xl font-bold text-white mb-6 text-center">SEO管理后台</h1>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/60 mb-2">用户名</label>
                    <input
                      type="text"
                      value={username}
                      onChange={e => setUsername(e.target.value)}
                      placeholder="请输入用户名"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 mb-2">密码</label>
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleLogin()}
                      placeholder="请输入密码"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={remember}
                      onChange={e => setRemember(e.target.checked)}
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500"
                    />
                    <label htmlFor="remember" className="text-white/60 text-sm">记住登录状态</label>
                  </div>
                  {authError && (
                    <p className="text-red-400 text-sm">用户名或密码错误，请重试</p>
                  )}
                  <button
                    onClick={handleLogin}
                    className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity"
                  >
                    进入后台
                  </button>
                </div>
              </div>
            </div>
          ) : (
          /* 已登录 - 显示管理界面 */
          <>
            {/* 顶部导航 */}
            <div className="flex justify-between items-center mb-8">
              <div className="text-center flex-1">
                <h1 className="text-4xl font-bold text-white mb-2">文章生成助手</h1>
                <p className="text-white/60">老铁们，这是雨姐整的贼啦牛X的SEO自动整活系统！</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-white/5 text-white/60 hover:bg-white/10 rounded-lg text-sm"
              >
                退出登录
              </button>
            </div>

          {/* Tab导航 */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setActiveTab('add')}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                activeTab === 'add'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              新建文章
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                activeTab === 'list'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              文章列表
            </button>
          </div>

          {/* 文章列表 */}
          {activeTab === 'list' && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6">文章列表</h2>

              {loading ? (
                <div className="text-center text-white/60 py-8">加载中...</div>
              ) : keywords.length === 0 ? (
                <div className="text-center text-white/60 py-8">
                  还没有文章，老铁整一个呗！
                </div>
              ) : (
                <div className="space-y-3">
                  {keywords.map(kw => (
                    <div key={kw.id} className="bg-white/5 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-white font-bold text-lg truncate max-w-md" title={kw.keyword}>{kw.keyword.length > 30 ? kw.keyword.slice(0, 30) + '...' : kw.keyword}</span>
                          <span className={`px-3 py-1 rounded-full text-sm border ${statusColors[kw.status] || statusColors.pending}`}>
                            {statusLabels[kw.status] || '未知'}
                          </span>
                        </div>
                        <div className="text-white/40 text-sm">
                          计划日期: {kw.scheduledDate}
                          {kw.generatedAt && ` | 生成时间: ${new Date(kw.generatedAt).toLocaleString('zh-CN')}`}
                        </div>
                        {kw.pagePath && (
                          <a href={kw.pagePath} target="_blank" className="text-blue-400 text-sm hover:underline">
                            查看文章 →
                          </a>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {kw.status !== 'done' && (
                          <button
                            onClick={() => generateArticle(kw.keyword)}
                            disabled={!!generatingKeyword}
                            className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 disabled:opacity-50"
                          >
                            {generatingKeyword === kw.keyword ? '生成中...' : '生成'}
                          </button>
                        )}
                        {kw.status === 'done' && (
                          <>
                            <button
                              onClick={() => viewArticleContent(kw)}
                              className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30"
                            >
                              查看内容
                            </button>
                            <button
                              onClick={() => openSocialCopy(kw)}
                              disabled={!!socialKeyword || !!generatingKeyword}
                              className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 disabled:opacity-50"
                            >
                              {socialKeyword === kw.keyword ? '生成中...' : '社媒文案'}
                            </button>
                            <button
                              onClick={() => generateArticle(kw.keyword)}
                              disabled={!!generatingKeyword}
                              className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 disabled:opacity-50"
                            >
                              {generatingKeyword === kw.keyword ? '生成中...' : '重新生成'}
                            </button>
                            <button
                              onClick={() => syncToWechat(kw.keyword)}
                              disabled={syncingKeyword === kw.keyword || kw.wechatSynced || !!generatingKeyword}
                              className={`px-4 py-2 rounded-lg disabled:opacity-50 ${
                                kw.wechatSynced
                                  ? 'bg-gray-500/20 text-gray-400 cursor-default'
                                  : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                              }`}
                            >
                              {kw.wechatSynced ? '已同步' : (syncingKeyword === kw.keyword ? '同步中...' : '同步微信')}
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => deleteKeyword(kw.id)}
                          className="px-4 py-2 bg-red-500/10 text-red-400/70 rounded-lg hover:bg-red-500/20 hover:text-red-400"
                        >
                          删除
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 新建文章 */}
          {activeTab === 'add' && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6">输入内容生成文章</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/60 mb-2">内容（网站、主题、描述等，支持几百字）</label>
                  <textarea
                    value={contentInput}
                    onChange={e => setContentInput(e.target.value)}
                    placeholder="整点内容进去... 可以输入网站标题、业务描述、想写的文章主题等"
                    rows={6}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 resize-y"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={addKeyword}
                    className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity"
                  >
                    保存到文章库
                  </button>
                </div>
              </div>
            </div>
          )}

          </>
          )}
        </div>
      </div>

      {/* 成功弹窗 */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setShowSuccessModal(false)}>
          <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">文章生成成功！</h3>
              <p className="text-white/60 text-sm mb-4">关键词：{successData.keyword}</p>
              <div className="flex flex-col gap-3">
                <a
                  href={successData.pagePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity text-center"
                >
                  查看文章 →
                </a>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full py-2 bg-white/5 text-white/60 hover:bg-white/10 rounded-xl transition-colors text-sm"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 内容预览弹窗 */}
      {showContentModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setShowContentModal(false)}>
          <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6 max-w-2xl w-full mx-4 shadow-2xl max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">{contentModalData.title}</h3>
              <button
                onClick={() => setShowContentModal(false)}
                className="text-white/60 hover:text-white text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <pre className="text-white/80 text-sm whitespace-pre-wrap break-words font-mono leading-relaxed bg-white/5 rounded-xl p-4">
                {contentModalData.content}
              </pre>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setShowContentModal(false)}
                className="px-6 py-2 bg-white/10 text-white/80 hover:bg-white/20 rounded-lg transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
      {/* 社媒文案弹窗：X/Reddit/HN 一键复制，人工发帖引流 */}
      {socialModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setSocialModal(null)}>
          <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6 max-w-2xl w-full mx-4 shadow-2xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">社媒文案 · {socialModal.keyword}</h3>
              <button
                onClick={() => setSocialModal(null)}
                className="text-white/60 hover:text-white text-2xl leading-none"
              >
                ×
              </button>
            </div>
            {[
              ['X / Twitter', socialModal.copy.x],
              ['Reddit 标题', socialModal.copy.redditTitle],
              ['Reddit 正文', socialModal.copy.redditBody],
              ['Hacker News', socialModal.copy.hnTitle],
            ].map(([label, text]) => (
              <div key={label} className="mb-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-white/60 text-sm">{label}</span>
                  <button
                    onClick={() => copyText(label, text)}
                    className="px-3 py-1 bg-white/10 text-white/80 hover:bg-white/20 rounded-lg text-sm"
                  >
                    {copiedLabel === label ? '已复制 ✓' : '复制'}
                  </button>
                </div>
                <pre className="text-white/80 text-sm whitespace-pre-wrap break-words font-mono bg-white/5 rounded-xl p-3">{text}</pre>
              </div>
            ))}
            <p className="text-white/40 text-xs">人工发布到对应平台（不自动发帖，防封号）。文案不满意可关闭后重新点击生成。</p>
          </div>
        </div>
      )}
    </>
  )
}
