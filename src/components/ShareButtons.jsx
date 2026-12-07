'use client'

import { useState } from 'react'

export default function ShareButtons({ title, url }) {
  const [copied, setCopied] = useState(false)

  const shareUrl = typeof window !== 'undefined' ? window.location.href : `https://www.zkwatcher.top${url}`
  const shareTitle = title || 'AIWatcher'

  const shareLinks = {
    x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
    reddit: `https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareTitle)}`,
    hn: `https://news.ycombinator.com/submitlink?u=${encodeURIComponent(shareUrl)}&t=${encodeURIComponent(shareTitle)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      alert('Copy failed — please copy the link manually')
    }
  }

  const btn = 'px-4 py-2 text-white rounded-lg text-sm font-medium transition-colors'

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <p className="text-white/60 text-sm text-center mb-3">Enjoying this? Share it</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href={shareLinks.x} target="_blank" rel="noopener noreferrer" className={`${btn} bg-slate-600 hover:bg-slate-500`}>
          Share on X
        </a>
        <a href={shareLinks.reddit} target="_blank" rel="noopener noreferrer" className={`${btn} bg-orange-600 hover:bg-orange-500`}>
          Reddit
        </a>
        <a href={shareLinks.hn} target="_blank" rel="noopener noreferrer" className={`${btn} bg-amber-600 hover:bg-amber-500`}>
          Hacker News
        </a>
        <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className={`${btn} bg-blue-600 hover:bg-blue-500`}>
          Facebook
        </a>
        <button onClick={handleCopy} className={`${btn} bg-green-600 hover:bg-green-500`}>
          {copied ? '✓ Copied' : 'Copy link'}
        </button>
      </div>
    </div>
  )
}
