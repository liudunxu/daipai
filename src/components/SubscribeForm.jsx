'use client'

import { useState } from 'react'

export default function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | loading | ok | err
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setState('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (data.success) { setState('ok'); setMsg('Subscribed — thanks for following!'); setEmail('') }
      else { setState('err'); setMsg(data.error || 'Subscription failed') }
    } catch {
      setState('err'); setMsg('Network error, please try again')
    }
  }

  return (
    <div className="max-w-md mx-auto text-center">
      <p className="text-gray-400 text-sm mb-3">📬 Subscribe to AIWatcher for the latest AI news & tools</p>
      {state === 'ok' ? (
        <p className="text-green-400 text-sm">{msg}</p>
      ) : (
        <form onSubmit={submit} className="flex gap-2">
          <input
            type="email" required value={email} onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-500"
          />
          <button type="submit" disabled={state === 'loading'}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm rounded-lg font-medium disabled:opacity-50">
            {state === 'loading' ? '…' : 'Subscribe'}
          </button>
        </form>
      )}
      {state === 'err' && <p className="text-red-400 text-xs mt-2">{msg}</p>}
    </div>
  )
}
