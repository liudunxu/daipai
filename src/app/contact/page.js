'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      alert('Please fill in all fields')
      return
    }
    // 通过邮件客户端真实送达，避免线索被静默丢弃
    const subject = encodeURIComponent(`[AIWatcher Message] From ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:contact@zkwatcher.top?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            Contact
          </h1>
          <p className="text-white/60">Questions or suggestions? We&apos;d love to hear from you</p>
        </header>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <div className="mb-6">
              <label className="block text-white/80 mb-2 font-medium">Your Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40"
              />
            </div>

            <div className="mb-6">
              <label className="block text-white/80 mb-2 font-medium">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40"
              />
            </div>

            <div className="mb-6">
              <label className="block text-white/80 mb-2 font-medium">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your question or suggestion..."
                rows={5}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-white mb-2">We&apos;ve opened your email client</h2>
            <p className="text-white/60 mb-6">Just hit send — we&apos;ll reply as soon as we receive your message.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
            >
              Send Another Message
            </button>
          </div>
        )}

        {/* 其他联系方式 */}
        <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-4 text-center">Other Ways to Reach Us</h2>
          <div className="space-y-3 text-white/70">
            <p>📧 Email: contact@zkwatcher.top</p>
            <p>💬 WeChat group: <a href="/nav" className="text-purple-400 hover:text-purple-300 underline">see &quot;Join Us&quot; on the navigation page</a></p>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="/nav" className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
            ← Back to Navigation
          </a>
        </div>
      </div>
    </div>
  )
}
