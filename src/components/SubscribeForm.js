'use client'

import { useState } from 'react'

// 邮件订阅：把一次性 SEO 访客沉淀为回访流量（邮件发送需另配邮件服务，见 TODO）
export default function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('') // '' | loading | done | error
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('done')
        setMessage('Thanks! You are on the list.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Subscription failed, please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error, please try again.')
    }
  }

  if (status === 'done') return <p className="text-sm text-green-700">{message}</p>

  return (
    <div>
      <p className="text-xs text-gray-500 mb-1">Weekly AI digest — no spam, unsubscribe anytime.</p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
          className="flex-1 px-3 py-2 rounded-lg border border-[#ddd] text-sm text-[#333]"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="px-4 py-2 rounded-lg bg-[#576b95] text-white text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
        </button>
        {status === 'error' && <p className="text-xs text-red-600 sm:basis-full">{message}</p>}
      </form>
    </div>
  )
}
