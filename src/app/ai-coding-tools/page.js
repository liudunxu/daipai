import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'
import AffiliateLink from '../../components/AffiliateLink'

const TOOLS = [
  { name: 'GitHub Copilot', url: 'https://github.com/features/copilot', desc: 'The most widely used AI pair-programmer: autocomplete and chat inside VS Code, JetBrains and more. Now has a free tier.', tags: ['Autocomplete', 'Free tier'] },
  { name: 'Cursor', url: 'https://cursor.com', desc: 'An AI-first code editor (VS Code fork) built around chat, inline edits and multi-file agent changes. Very popular for AI-driven development.', tags: ['AI editor', 'Agent'] },
  { name: 'Claude Code', url: 'https://claude.com/product/claude-code', desc: 'Anthropic\'s agentic coding tool that runs in your terminal, understands your whole codebase and makes multi-file changes.', tags: ['Agentic', 'Terminal'] },
  { name: 'Windsurf', url: 'https://windsurf.com', desc: 'An AI editor (from Codeium) with fast autocomplete and "Cascade" agent flows. Generous free tier for individuals.', tags: ['AI editor', 'Free tier'] },
  { name: 'Tabnine', url: 'https://www.tabnine.com', desc: 'An AI code-completion tool focused on privacy, with options to run models on your own infrastructure.', tags: ['Privacy', 'Self-host'] },
  { name: 'Amazon Q Developer', url: 'https://aws.amazon.com/q/developer', desc: 'AWS\'s AI coding assistant, strong for AWS-heavy workloads, code transformation and security scanning.', tags: ['AWS', 'Free tier'] },
  { name: 'Sourcegraph Cody', url: 'https://sourcegraph.com/cody', desc: 'An AI assistant with deep codebase context via Sourcegraph, great for large repositories and code search.', tags: ['Codebase context'] },
  { name: 'Continue', url: 'https://www.continue.dev', desc: 'An open-source AI code assistant for VS Code / JetBrains that you can connect to any model, including local ones.', tags: ['Open source', 'BYO model'] },
  { name: 'Aider', url: 'https://aider.chat', desc: 'An open-source terminal pair-programmer that edits code in your local git repo, works with many LLMs.', tags: ['Open source', 'Terminal'] },
  { name: 'Gemini Code Assist', url: 'https://codeassist.google', desc: 'Google\'s AI coding assistant with a large context window, integrated into popular IDEs.', tags: ['Google', 'Free tier'] },
  { name: 'Replit AI', url: 'https://replit.com', desc: 'Browser-based coding with an AI agent that can build and deploy whole apps from a prompt.', tags: ['Browser', 'App builder'] },
]

export default function AiCodingToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">💻 Best AI Coding Tools</h1>
          <p className="text-white/60">Copilot, Cursor, Claude Code, Windsurf and more — what each is best at</p>
        </header>

        <div className="space-y-3 mb-6">
          {TOOLS.map((t) => (
            <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
              className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all group">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h2 className="text-white font-bold group-hover:text-cyan-300 transition-colors">{t.name}</h2>
                <span className="text-cyan-300 text-sm shrink-0">Visit →</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-2">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.tags.map((tag) => <span key={tag} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>)}
              </div>
            </a>
          ))}
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
          <h2 className="text-white font-bold mb-3 text-center">💰 Deals for developers</h2>
          <p className="text-white/50 text-sm mb-4 text-center">Cloud compute, AI tools &amp; a book to level up</p>
          <div className="flex flex-wrap justify-center gap-3">
            <AffiliateLink offer="cloud-gpu" />
            <AffiliateLink offer="ai-tool-referral" />
            <AffiliateLink offer="llm-book" />
          </div>
        </div>

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="Best AI Coding Tools & Assistants" url="/ai-coding-tools" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How to choose</h2>
          <p>Want autocomplete in your current editor? Start with GitHub Copilot or Windsurf. Want an AI-first editor? Try Cursor. Want an agent that works across your whole repo from the terminal? Try Claude Code or Aider. Prefer open source / your own models? Continue and Aider.</p>
        </div>

        <RelatedTools category="ai-coding-tools" />
      </div>
    </div>
  )
}
