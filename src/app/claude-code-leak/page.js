import { AdBanner } from '../../components/Ads'

export const metadata = {
  title: 'Claude Code Source Leak Explained - What 510,000 Lines of Code Revealed',
  description: 'On March 31, 2026, Claude Code\'s source code leaked — 510,000 lines of TypeScript exposed. A deep dive into how it happened, the architecture revealed, the security concerns, and the impact on the AI coding assistant industry, explained in plain English.',
  keywords: ['Claude Code source leak', 'Claude Code leak', 'Anthropic source code', 'AI coding assistant security', 'Claude Code architecture', 'instructkr/claw-code', 'AI security', 'source code analysis'],
  openGraph: {
    type: 'article',
    locale: 'en_US',
    url: 'https://www.zkwatcher.top/claude-code-leak',
    siteName: 'AIWatcher',
    title: 'Claude Code Source Leak Explained',
    description: 'What did 510,000 lines of code reveal? A deep dive into the Claude Code source leak, explained in plain English.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Claude Code source leak analysis',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Claude Code Source Leak Explained',
    description: 'What did 510,000 lines of code reveal? A deep dive into the Claude Code source leak.',
  },
  alternates: {
    canonical: 'https://www.zkwatcher.top/claude-code-leak',
  },
}

export default function ClaudeCodeLeakPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <header className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-red-500/20 border border-red-500/40 rounded-full text-red-400 text-sm mb-6">
            🔥 Breaking · March 31, 2026
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Claude Code Source Leak
          </h1>
          <p className="text-xl text-white/60 mb-6">
            510,000 lines of TypeScript accidentally exposed — an earthquake for the AI coding assistant industry
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="px-3 py-1 bg-white/10 rounded-full text-white/60">
              📅 2026.03.31
            </span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-white/60">
              📊 510k lines of code
            </span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-white/60">
              🏢 Anthropic
            </span>
          </div>
        </header>

        {/* TL;DR quick summary */}
        <section className="mb-10 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-amber-400 mb-4 flex items-center gap-2">
            ⚡ The Incident in 5 Minutes
          </h2>
          <div className="space-y-3 text-white/80">
            <p>
              <strong className="text-amber-400">What happened?</strong>
              When Anthropic published its coding assistant Claude Code to npm, it accidentally shipped the source map files (.map) in the package — anyone could download and read the full source code.
            </p>
            <p>
              <strong className="text-amber-400">What leaked?</strong>
              Roughly 510,000 lines of TypeScript, including Claude Code's complete client architecture, agent logic, and permission management.
            </p>
            <p>
              <strong className="text-amber-400">What did not leak?</strong>
              Model weights, training data, user privacy data, API keys — all of these are safe.
            </p>
            <p>
              <strong className="text-amber-400">How big is the impact?</strong>
              It is like publishing the blueprints of a precision instrument: competitors can study the architecture, and attackers can hunt for vulnerabilities.
            </p>
          </div>
        </section>

        {/* The full story */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            📖 The Full Story (Feynman-Style)
          </h2>

          <div className="space-y-6">
            {/* What is Claude Code */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-purple-400 mb-3">
                🧒 Feynman-Style: What Is Claude Code?
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                Imagine a super-smart coding assistant living inside your computer. You say "write me a user login feature" and it writes the code for you, automatically. Claude Code is exactly that kind of AI coding assistant, built by Anthropic.
              </p>
              <p className="text-white/70 leading-relaxed">
                It is like having an experienced programmer sitting next to you: it reads your project, understands what you are trying to do, then writes code, debugs, and can even handle entire projects. By 2026 it was hugely popular, earning 2.5x the revenue of OpenAI's comparable product, Codex.
              </p>
            </div>

            {/* How the leak happened */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-purple-400 mb-3">
                💥 How Did the Leak Happen?
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                It was a classic developer blunder. When publishing the software to npm (a package registry), the developers accidentally included the source map files (.map) used for debugging.
              </p>
              <div className="bg-slate-800/50 rounded-xl p-4 text-sm font-mono">
                <p className="text-green-400"># An analogy:</p>
                <p className="text-white/60 mt-2">
                  It is like a factory shipping a product with an "internal schematic" taped to the outside of the box — the buyer scans it with a phone and can see every part inside and how it is assembled.
                </p>
              </div>
            </div>

            {/* What leaked */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-purple-400 mb-3">
                📦 What Exactly Leaked?
              </h3>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-start gap-2">
                  <span className="text-red-400">❌</span>
                  <span>The complete front-end/client TypeScript source (~510,000 lines)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">❌</span>
                  <span>Claude Code's agent architecture (how the AI thinks and makes decisions)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">❌</span>
                  <span>Permission management logic (what the AI can and cannot do)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">❌</span>
                  <span>The task scheduling system (how the AI plans complex tasks)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Model weights and training data (these did NOT leak)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>User privacy and API keys (these are safe too)</span>
                </li>
              </ul>
            </div>

            {/* Silver lining */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-purple-400 mb-3">
                🎁 Silver Lining: The Community Is Already Digging In
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                Within hours of the leak, mirror repositories appeared on GitHub. The most famous, <strong>instructkr/claw-code</strong>, gained over 66,000 stars. Developers are collectively studying the internals of this once-mysterious AI coding assistant.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-2xl font-bold text-yellow-400">66k+</div>
                  <div className="text-white/50 text-xs">Stars</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-2xl font-bold text-blue-400">67k+</div>
                  <div className="text-white/50 text-xs">Forks</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-2xl font-bold text-purple-400">88%</div>
                  <div className="text-white/50 text-xs">Rust</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-2xl font-bold text-green-400">Python</div>
                  <div className="text-white/50 text-xs">12%</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture breakdown */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            🔬 The Architecture Revealed (Beginner-Friendly)
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h3 className="text-lg font-bold text-cyan-400 mb-3">🧠 Agent Architecture</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Like a super-assistant's "brain": it understands your request, plans the steps, and decides what to do next. Claude Code's agent system is considered one of the most advanced code-handling AIs available.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h3 className="text-lg font-bold text-cyan-400 mb-3">🔒 Permission Management</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                The safety mechanism defining what the AI "can do" and "cannot do" — for example, blocking deletion of important files or access to certain directories. That system is now fully public.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h3 className="text-lg font-bold text-cyan-400 mb-3">⚙️ Task Scheduling</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Breaks big, complex tasks into small steps executed one by one. "Build a website" becomes: design the UI → write HTML → write CSS → write JavaScript → test.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <h3 className="text-lg font-bold text-cyan-400 mb-3">📡 API Communication</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                The "conversation protocol" between Claude Code and Anthropic's servers. Now fully public, meaning anyone can replicate this communication protocol.
              </p>
            </div>
          </div>
        </section>

        {/* Security concerns */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            ⚠️ What Does This Mean for You?
          </h2>

          <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-red-400 mb-4">😨 Should Regular Users Worry?</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🛡️</span>
                <div>
                  <p className="text-white font-medium">Your code is safe</p>
                  <p className="text-white/50 text-sm">Anthropic's official statement: no user data or private information was leaked</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-2xl">💰</span>
                <div>
                  <p className="text-white font-medium">Your wallet is safe</p>
                  <p className="text-white/50 text-sm">API keys were not leaked and remain secure</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <p className="text-white font-medium">But watch out for knockoffs</p>
                  <p className="text-white/50 text-sm">Malicious modified versions of Claude Code could appear, stealing data or planting backdoors</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-bold text-yellow-400 mb-4">💡 Safety Tips</h3>
            <ul className="space-y-2 text-white/70">
              <li>✅ Only download Claude Code from official channels</li>
              <li>✅ Avoid "modified" or "optimized" versions from unknown sources</li>
              <li>✅ Never hard-code API keys in your code</li>
              <li>✅ Grant AI the minimum permissions it needs — do not let it do everything</li>
              <li>✅ Enterprises should audit how AI tools are used</li>
            </ul>
          </div>
        </section>

        {/* Industry impact */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            🌍 The Broader Industry Impact
          </h2>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🏢</span>
                <h3 className="text-lg font-bold text-white">For Anthropic</h3>
              </div>
              <p className="text-white/60 text-sm">
                Competitors can study Claude Code's architecture, but the model itself — the core AI capability — remains secret. This leak exposed "blueprints", not "production capability".
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🚀</span>
                <h3 className="text-lg font-bold text-white">For the Developer Community</h3>
              </div>
              <p className="text-white/60 text-sm">
                The open-source community is actively studying the code, and a Python port (claw-code) has already appeared. This could have a positive effect on learning AI system design and improving AI coding tools.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🔐</span>
                <h3 className="text-lg font-bold text-white">For AI Security</h3>
              </div>
              <p className="text-white/60 text-sm">
                This incident is a wake-up call: AI supply-chain security is critical. More attacks targeting AI tools are likely, and enterprises need stronger security audits of their AI usage.
              </p>
            </div>
          </div>
        </section>

        {/* Key timeline */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            📅 Key Timeline
          </h2>

          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-transparent" />
            <div className="space-y-4 pl-12">
              <div className="relative">
                <div className="absolute -left-12 w-4 h-4 rounded-full bg-purple-500 border-4 border-slate-900" />
                <p className="text-white/40 text-sm">March 31, 2026 · Morning</p>
                <p className="text-white font-medium">Security researcher Chaofan Shou discovers source map files in the npm package</p>
              </div>
              <div className="relative">
                <div className="absolute -left-12 w-4 h-4 rounded-full bg-purple-500 border-4 border-slate-900" />
                <p className="text-white/40 text-sm">March 31, 2026 · Afternoon</p>
                <p className="text-white font-medium">Code mirrors appear on GitHub, spreading at remarkable speed</p>
              </div>
              <div className="relative">
                <div className="absolute -left-12 w-4 h-4 rounded-full bg-purple-500 border-4 border-slate-900" />
                <p className="text-white/40 text-sm">March 31, 2026 · Evening</p>
                <p className="text-white font-medium">instructkr/claude-code passes 10k+ stars</p>
              </div>
              <div className="relative">
                <div className="absolute -left-12 w-4 h-4 rounded-full bg-amber-500 border-4 border-slate-900" />
                <p className="text-white/40 text-sm">April 1, 2026</p>
                <p className="text-white font-medium">Anthropic officially confirms the incident, calling it human error</p>
              </div>
              <div className="relative">
                <div className="absolute -left-12 w-4 h-4 rounded-full bg-amber-500 border-4 border-slate-900" />
                <p className="text-white/40 text-sm">April 1, 2026</p>
                <p className="text-white font-medium">Media outlets including 36Kr and Tencent Cloud cover the story as it keeps unfolding</p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="mb-10">
          <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 rounded-2xl p-6 text-center">
            <h2 className="text-xl font-bold text-white mb-4">
              🎯 In One Sentence
            </h2>
            <p className="text-white/70 leading-relaxed max-w-2xl mx-auto">
              The leak exposed Claude Code's "instruction manual" (the code), not its "manufacturing process" (the model weights). The impact on regular users is limited, but the whole AI industry should learn the lesson: AI supply-chain security cannot be ignored.
            </p>
          </div>
        </section>

        {/* Related links */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4">🔗 Related Resources</h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/instructkr/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-lg text-white/70 hover:bg-white/20 transition-all text-sm"
            >
              📂 instructkr/claude-code (community mirror)
            </a>
            <a
              href="https://github.com/anthropics/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-lg text-white/70 hover:bg-white/20 transition-all text-sm"
            >
              🔵 Official Claude Code repository
            </a>
            <a
              href="https://www.anthropic.com/news"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 rounded-lg text-white/70 hover:bg-white/20 transition-all text-sm"
            >
              🌐 Anthropic official announcements
            </a>
          </div>
        </section>

        {/* Ad slot */}
        <section className="mb-10">
          <AdBanner className="mx-auto max-w-2xl" />
        </section>

        {/* Back */}
        <footer className="mt-8 text-center">
          <div className="flex justify-center gap-4 mb-2">
            <a href="/nav" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              ← Navigation
            </a>
            <a href="/" className="text-white/30 hover:text-white/60 text-sm transition-colors">
              ← Home
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
