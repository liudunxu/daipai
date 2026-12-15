export const metadata = {
  title: 'About AIWatcher',
  description: 'Learn about AIWatcher — your daily source for AI news, tools, and hands-on guides.',
}

export default function AboutPage() {
  // 统计数据（真实口径：每日3篇/9个目录页/7个互动页，见 TODO.md）
  const stats = [
    { label: 'New Guides Daily', value: '3', icon: '📰' },
    { label: 'Tool Directories', value: '9', icon: '🗂️' },
    { label: 'Interactive Tools', value: '7', icon: '🎮' },
    { label: 'Weekly Newsletter', value: 'Free', icon: '📬' },
  ]

  // 联系方式
  const contactMethods = [
    {
      name: 'Email',
      value: 'contact@zkwatcher.top',
      icon: '📧',
      href: 'mailto:contact@zkwatcher.top',
    },
    {
      name: 'GitHub',
      value: 'ai_watcher_web',
      icon: '🐙',
      href: 'https://github.com/liudunxu/ai_watcher_web',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            About AIWatcher
          </h1>
          <p className="text-white/60">The story behind the site</p>
        </header>

        {/* 统计数据 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 transition-colors"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/50 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">🎯 Our Mission</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            We&apos;re on a mission to make AI useful for everyone — tracking the latest AI news, curating the best tools, and turning cutting-edge technology into everyday wins.
          </p>

          <h2 className="text-xl font-bold text-white mb-4">✨ What We Offer</h2>
          <ul className="space-y-3 text-white/70 mb-6">
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              <span>Daily AI news: fresh coverage of the latest AI breakthroughs, generated every day</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              <span>AI tool directory: guides and tutorials for all the mainstream AI tools</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              <span>Prompts &amp; comparisons: prompt libraries, model comparisons, and one-click generators</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              <span>AI finance &amp; games: market insights and interactive AI challenges</span>
            </li>
          </ul>

          <h2 className="text-xl font-bold text-white mb-4">📈 Our Journey</h2>
          <div className="space-y-4 text-white/70">
            <div className="flex gap-4">
              <span className="text-yellow-400 font-bold">2024</span>
              <span>The site officially launched with our first set of online tools</span>
            </div>
            <div className="flex gap-4">
              <span className="text-yellow-400 font-bold">2025</span>
              <span>Expanded into daily AI news coverage and interactive tools</span>
            </div>
            <div className="flex gap-4">
              <span className="text-yellow-400 font-bold">2026</span>
              <span>Launched the AI tool directory and kept refining the experience</span>
            </div>
          </div>
        </div>

        {/* 联系方式 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">📮 Get in Touch</h2>
          <div className="space-y-4">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group"
              >
                <span className="text-2xl">{method.icon}</span>
                <div>
                  <div className="text-white/50 text-sm">{method.name}</div>
                  <div className="text-white font-medium group-hover:text-yellow-400 transition-colors">
                    {method.value}
                  </div>
                </div>
              </a>
            ))}
          </div>
          <p className="text-white/50 text-sm mt-4">
            We reply within 24 hours on business days
          </p>
        </div>

        {/* 底部链接 */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href="/nav"
            className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
          >
            ← Back to Navigation
          </a>
          <a
            href="/privacy"
            className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white/70 hover:text-white rounded-xl transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white/70 hover:text-white rounded-xl transition-colors"
          >
            Terms of Service
          </a>
        </div>

        {/* 版权信息 */}
        <div className="text-center text-white/30 text-sm">
          <p>© 2024-2026 AIWatcher. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}