import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'

const TOOLS = [
  { name: 'ChatGPT', url: 'https://chat.openai.com', desc: 'OpenAI\'s versatile assistant for writing, brainstorming, coding, analysis and everyday tasks. The most widely used AI assistant.', tags: ['General', 'Free tier'] },
  { name: 'Claude', url: 'https://claude.ai', desc: 'Anthropic\'s assistant, excellent at nuanced writing, long documents and careful, thoughtful analysis.', tags: ['Writing', 'Long docs'] },
  { name: 'Gemini', url: 'https://gemini.google.com', desc: 'Google\'s assistant, integrated with Google search and apps. Great for research, multimodal tasks and Workspace.', tags: ['Google', 'Research'] },
  { name: 'Microsoft Copilot', url: 'https://copilot.microsoft.com', desc: 'Microsoft\'s free assistant with web search and image creation, integrated across Windows and Microsoft 365.', tags: ['Free', 'Microsoft 365'] },
  { name: 'Perplexity', url: 'https://www.perplexity.ai', desc: 'An AI answer engine that cites its sources — ideal for research and fact-finding you can verify.', tags: ['Cited research'] },
  { name: 'DeepSeek', url: 'https://www.deepseek.com', desc: 'A free, open-source-backed assistant especially strong at coding, math and logical reasoning.', tags: ['Coding', 'Free'] },
  { name: 'Grok', url: 'https://grok.com', desc: 'xAI\'s assistant with real-time knowledge from X and a witty style, strong at current events.', tags: ['Real-time', 'X'] },
  { name: 'Pi', url: 'https://pi.ai', desc: 'Inflection\'s assistant designed to be a supportive, conversational companion — good for talking things through.', tags: ['Conversational'] },
  { name: 'Meta AI', url: 'https://www.meta.ai', desc: 'Meta\'s assistant built on Llama, available across WhatsApp, Instagram and the web.', tags: ['Llama', 'Social'] },
  { name: 'Kimi', url: 'https://kimi.ai', desc: 'Moonshot AI\'s assistant with very long context, great for reading and summarizing long documents.', tags: ['Long context'] },
]

export default function AiAssistantsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🤖 Best AI Personal Assistants</h1>
          <p className="text-white/60">ChatGPT, Claude, Gemini, Copilot and more — what each is best at</p>
        </header>

        <div className="space-y-3 mb-6">
          {TOOLS.map((t) => (
            <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
              className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all group">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h2 className="text-white font-bold group-hover:text-indigo-300 transition-colors">{t.name}</h2>
                <span className="text-indigo-300 text-sm shrink-0">Visit →</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-2">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.tags.map((tag) => <span key={tag} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>)}
              </div>
            </a>
          ))}
        </div>

        <AdBanner className="mb-6" />
        <div className="mb-6"><ShareButtons title="Best AI Personal Assistants" url="/ai-assistants" /></div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">How to choose</h2>
          <p>For writing pick Claude; for Google integration and research pick Gemini; for cited research pick Perplexity; for coding/reasoning pick DeepSeek; for an all-rounder pick ChatGPT. Not sure how they compare? Try our <a href="/ai-compare" className="text-indigo-300 underline">AI model comparison</a>.</p>
        </div>

        <RelatedTools category="ai-assistants" />
      </div>
    </div>
  )
}
