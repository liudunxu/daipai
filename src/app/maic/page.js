import Link from 'next/link'
import { AdBanner } from '../../components/Ads'
import FAQSchema from '../../components/FAQSchema'

const features = [
  {
    icon: '🎓',
    title: 'One-Click Classrooms',
    desc: 'Describe a topic or upload materials, and AI builds a complete interactive classroom in minutes',
  },
  {
    icon: '👥',
    title: 'Multi-Agent Interaction',
    desc: 'An AI teacher and agent classmates teach, discuss, and answer questions in real time',
  },
  {
    icon: '📊',
    title: 'Rich Scenario Types',
    desc: 'Slide lectures, interactive quizzes, HTML simulations, and project-based learning',
  },
  {
    icon: '🎨',
    title: 'Whiteboard Drawing',
    desc: 'Agents draw diagrams and write formulas in real time, with voice narration',
  },
  {
    icon: '📥',
    title: 'Flexible Export',
    desc: 'Download editable PPT slides or interactive HTML pages',
  },
  {
    icon: '💬',
    title: 'Multi-Platform Integration',
    desc: 'Works with Feishu (Lark), Slack, Telegram, and 20+ chat apps',
  },
]

const scenarios = [
  { name: 'Slide Lectures', desc: 'An AI teacher presents with spotlight and laser pointer, narrated by voice', icon: '🎤' },
  { name: 'Interactive Quizzes', desc: 'Single choice, multiple choice, and short answer — graded with real-time AI feedback', icon: '📝' },
  { name: 'HTML Simulations', desc: 'Visual, interactive experiments for hands-on learning', icon: '🔬' },
  { name: 'Project-Based Learning', desc: 'Complete structured projects together with AI agents', icon: '🏗️' },
]

const techStack = [
  'Next.js 16',
  'React 19',
  'TypeScript',
  'LangGraph',
  'Zustand',
  'Tailwind CSS',
  'shadcn/ui',
]

const maicFAQs = [
  {
    question: 'What is OpenMAIC?',
    answer: 'OpenMAIC is an open-source AI interactive classroom platform from Tsinghua University. It turns a PDF or a topic into a multi-agent immersive learning experience in one click.',
  },
  {
    question: 'Is OpenMAIC free?',
    answer: 'Yes. OpenMAIC is free and open source under the MIT license — anyone can use and deploy it at no cost.',
  },
  {
    question: 'Do I need coding skills?',
    answer: 'Not at all! Use it online at open.maic.chat, or generate classrooms through OpenClaw on Feishu, WeChat, and other platforms.',
  },
]

export const metadata = {
  title: 'OpenMAIC - Open-Source AI Interactive Classroom | AIWatcher',
  description: 'OpenMAIC is an open-source AI interactive classroom platform from Tsinghua University. Turn any document or topic into a multi-agent immersive learning experience, with PPT generation, quizzes, and project-based learning.',
  keywords: ['OpenMAIC', 'AI classroom', 'multi-agent', 'open source', 'Tsinghua University', 'AI teaching', 'PPT generation', 'AI agents'],
  openGraph: {
    type: 'article',
    locale: 'en_US',
    url: 'https://www.zkwatcher.top/maic',
    siteName: 'AIWatcher',
    title: 'OpenMAIC - Open-Source AI Interactive Classroom',
    description: 'An open-source AI interactive classroom from Tsinghua University — generate a multi-agent immersive learning experience in one click',
  },
}

export default function MaicPage() {
  return (
    <>
      <FAQSchema faqs={maicFAQs} />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
        <div className="max-w-4xl mx-auto">
          {/* 头部 */}
          <header className="text-center mb-10">
            <div className="inline-block px-4 py-1 bg-green-500/20 text-green-400 rounded-full text-sm mb-4">
              🔥 Open-Source Hit · 7.5k+ Stars
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-4">
              OpenMAIC
            </h1>
            <p className="text-xl text-white/80 mb-2">
              Open-Source AI Interactive Classroom Platform
            </p>
            <p className="text-white/50 mb-6">
              From Tsinghua University · Turn any document into a multi-agent immersive learning experience
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://open.maic.chat/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all hover:scale-105"
              >
                Try It Now →
              </a>
              <a
                href="https://github.com/THU-MAIC/OpenMAIC"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all"
              >
                GitHub ⭐
              </a>
            </div>
          </header>

          {/* 简介 */}
          <section className="mb-10">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">🎯 What Can It Do?</h2>
              <p className="text-white/70 leading-relaxed">
                Folks, OpenMAIC is seriously good! Toss in your PDFs, lecture notes — whatever
                you&apos;ve got — and it turns them into a full-blown interactive AI classroom!
                An AI teacher leads a crew of agent classmates through an immersive learning experience!
                Whether you&apos;re learning to code, sorting out taxes, digging into science, or just picking up something fun — it handles it all!
              </p>
            </div>
          </section>

          {/* 核心功能 */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">✨ Core Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all">
                  <div className="text-3xl mb-3">{f.icon}</div>
                  <h3 className="text-white font-bold text-lg mb-1">{f.title}</h3>
                  <p className="text-white/50 text-sm">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 课堂场景 */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">🎪 Classroom Scenarios</h2>
            <div className="grid grid-cols-2 gap-4">
              {scenarios.map((s, i) => (
                <div key={i} className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10 rounded-2xl p-5 text-center">
                  <div className="text-4xl mb-3">{s.icon}</div>
                  <h3 className="text-white font-bold mb-1">{s.name}</h3>
                  <p className="text-white/50 text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 使用方法 */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">🚀 Quick Start</h2>
            <div className="bg-black/30 border border-white/10 rounded-2xl p-6">
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">1</span>
                  <div>
                    <p className="text-white font-medium">Requirements</p>
                    <p className="text-white/50">Node.js v20+ · pnpm v10+</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">2</span>
                  <div className="flex-1">
                    <p className="text-white font-medium mb-2">Clone &amp; Install</p>
                    <pre className="bg-white/5 rounded-lg p-3 text-white/70 overflow-x-auto">
{`git clone https://github.com/THU-MAIC/OpenMAIC.git
cd OpenMAIC
pnpm install`}
                    </pre>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">3</span>
                  <div className="flex-1">
                    <p className="text-white font-medium mb-2">Configure Environment Variables</p>
                    <pre className="bg-white/5 rounded-lg p-3 text-white/70 overflow-x-auto">
{`cp .env.example .env.local
# Add your API key (OpenAI / Anthropic / Gemini / DeepSeek)`}
                    </pre>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">4</span>
                  <div>
                    <p className="text-white font-medium">Start &amp; Open</p>
                    <p className="text-white/50">pnpm dev → http://localhost:3000</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 技术栈 */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">🛠️ Tech Stack</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {techStack.map((t, i) => (
                <span key={i} className="px-3 py-1 bg-white/10 text-white/70 rounded-full text-sm">
                  {t}
                </span>
              ))}
            </div>
          </section>

          {/* 开源信息 */}
          <section className="mb-10">
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 rounded-2xl p-6 text-center">
              <h2 className="text-xl font-bold text-white mb-3">📚 Free &amp; Open Source · MIT License</h2>
              <p className="text-white/60 text-sm mb-4">
                7.5k+ GitHub Stars · Paper published in JCST 2026
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://github.com/THU-MAIC/OpenMAIC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-sm"
                >
                  View on GitHub
                </a>
                <a
                  href="https://open.maic.chat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-sm"
                >
                  Try It Online
                </a>
                <a
                  href="mailto:thu_maic@tsinghua.edu.cn"
                  className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-sm"
                >
                  Business Inquiries
                </a>
              </div>
            </div>
          </section>

          {/* 导航 */}
          <AdBanner className="my-6" />
        <div className="text-center">
            <Link href="/nav" className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
              ← More Tools
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
