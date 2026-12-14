import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'

const TOOLS = [
  { name: 'Notion AI', url: 'https://www.notion.com/product/ai', desc: 'AI built into your workspace: ask questions across all your notes, draft docs and autofill databases.', tags: ['Notes', 'Workspace Q&A'] },
  { name: 'Microsoft 365 Copilot', url: 'https://www.microsoft.com/microsoft-365/copilot', desc: 'Copilot inside Word, Excel, PowerPoint, Outlook and Teams — draft, analyze and summarize where you already work.', tags: ['Office suite', 'Enterprise'] },
  { name: 'Gemini for Google Workspace', url: 'https://workspace.google.com/solutions/ai/', desc: 'Help me write in Docs and Gmail, generate tables in Sheets and catch up on Meet calls with Gemini.', tags: ['Google Docs', 'Gmail'] },
  { name: 'Grammarly', url: 'https://www.grammarly.com', desc: 'Grammar, clarity and tone fixes everywhere you type, plus AI rewriting. Solid free tier.', tags: ['Writing', 'Free tier'] },
  { name: 'Otter.ai', url: 'https://otter.ai', desc: 'Real-time meeting transcription and summaries for Zoom, Meet and Teams. Has a free tier.', tags: ['Meeting notes', 'Free tier'] },
  { name: 'Fireflies.ai', url: 'https://fireflies.ai', desc: 'AI meeting recorder that transcribes, summarizes and makes every call searchable across your team.', tags: ['Meeting notes', 'Search'] },
  { name: 'Motion', url: 'https://www.usemotion.com', desc: 'AI project manager that auto-schedules your tasks into your calendar and reshuffles when plans change.', tags: ['Scheduling', 'Projects'] },
  { name: 'Reclaim.ai', url: 'https://reclaim.ai', desc: 'Defends focus time, habits and buffer time on your Google Calendar automatically. Free tier available.', tags: ['Calendar', 'Focus time'] },
  { name: 'Superhuman', url: 'https://superhuman.com', desc: 'The fastest email client, now with AI triage, instant replies and auto-summaries for busy inboxes.', tags: ['Email', 'Speed'] },
  { name: 'Zapier', url: 'https://zapier.com', desc: 'Connect 7,000+ apps with AI-powered automation; describe a workflow in plain English and Copilot builds it.', tags: ['Automation', 'No-code'] },
]

export default function AiProductivityToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">📊 Best AI Productivity & Office Tools</h1>
          <p className="text-white/60">Notion AI, Copilot, Gemini, Otter, Motion and more — work smarter</p>
        </header>

        <div className="space-y-3 mb-6">
          {TOOLS.map((t) => (
            <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
              className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all group">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h2 className="text-white font-bold group-hover:text-teal-300 transition-colors">{t.name}</h2>
                <span className="text-teal-300 text-sm shrink-0">Visit →</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-2">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.tags.map((tag) => <span key={tag} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>)}
              </div>
            </a>
          ))}
        </div>

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="Best AI Productivity & Office Tools" url="/ai-productivity-tools" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How to choose</h2>
          <p>For notes pick Notion AI; for office suites pick Copilot (Microsoft) or Gemini (Google); for meeting notes pick Otter or Fireflies; for calendar automation pick Motion or Reclaim. Need a work summary fast? Try our free <a href="/weekly-report" className="text-teal-300 underline">AI weekly report generator</a>.</p>
        </div>

        <RelatedTools category="ai-productivity-tools" />
      </div>
    </div>
  )
}