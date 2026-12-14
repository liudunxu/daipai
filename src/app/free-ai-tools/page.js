import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'

const GROUPS = [
  {
    cat: '💬 Free AI Chatbots',
    tools: [
      { name: 'ChatGPT', url: 'https://chat.openai.com', desc: 'OpenAI\'s popular assistant. The free tier handles writing, brainstorming, coding help and everyday questions.' },
      { name: 'Claude', url: 'https://claude.ai', desc: 'Anthropic\'s assistant, excellent at nuanced writing, long documents and careful analysis. Free tier available.' },
      { name: 'Gemini', url: 'https://gemini.google.com', desc: 'Google\'s assistant, free and tightly integrated with Google search and apps. Good for research and multimodal tasks.' },
      { name: 'DeepSeek', url: 'https://www.deepseek.com', desc: 'Free, open-source-backed assistant that is especially strong at coding, math and reasoning.' },
      { name: 'Microsoft Copilot', url: 'https://copilot.microsoft.com', desc: 'Microsoft\'s free assistant built on OpenAI models, with web search and image creation built in.' },
      { name: 'Perplexity', url: 'https://www.perplexity.ai', desc: 'An AI search engine that answers with cited sources. Great free tool for research and fact-finding.' },
      { name: 'HuggingChat', url: 'https://huggingface.co/chat', desc: 'A free, open-source chatbot from Hugging Face that lets you pick from many open models.' },
    ],
  },
  {
    cat: '🎨 Free AI Image Generators',
    tools: [
      { name: 'Bing Image Creator', url: 'https://www.bing.com/images/create', desc: 'Free image generation powered by DALL·E, built into Bing. Easy to use with a Microsoft account.' },
      { name: 'Leonardo.ai', url: 'https://leonardo.ai', desc: 'A popular image generator with a daily free credit allowance, great for art and game assets.' },
      { name: 'Ideogram', url: 'https://ideogram.ai', desc: 'An image generator especially good at rendering readable text inside images. Has a free tier.' },
    ],
  },
  {
    cat: '✍️ Free AI Writing Tools',
    tools: [
      { name: 'Grammarly', url: 'https://www.grammarly.com', desc: 'Free grammar, spelling and clarity checking, plus AI writing suggestions across your browser and docs.' },
      { name: 'QuillBot', url: 'https://quillbot.com', desc: 'Free paraphrasing and summarizing tool, handy for rewriting and tightening text.' },
    ],
  },
  {
    cat: '💻 Free AI Coding Tools',
    tools: [
      { name: 'GitHub Copilot (free tier)', url: 'https://github.com/features/copilot', desc: 'AI code completion in your editor, now with a free tier for individual developers.' },
      { name: 'Windsurf (Codeium)', url: 'https://windsurf.com', desc: 'A free AI coding assistant and editor with fast autocomplete and chat, generous for individuals.' },
      { name: 'Continue', url: 'https://www.continue.dev', desc: 'An open-source AI code assistant you can plug into VS Code / JetBrains and connect to your own models.' },
    ],
  },
  {
    cat: '🎵 Free AI Audio & Music',
    tools: [
      { name: 'Suno', url: 'https://suno.com', desc: 'Generate full songs (vocals + music) from a text prompt. Offers free daily credits.' },
    ],
  },
]

export default function FreeAiToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🆓 Best Free AI Tools</h1>
          <p className="text-white/60">Genuinely free AI tools for chat, images, writing, coding and music — with what each is good at</p>
        </header>

        {GROUPS.map((g) => (
          <section key={g.cat} className="mb-8">
            <h2 className="text-white font-bold text-xl mb-4">{g.cat}</h2>
            <div className="space-y-3">
              {g.tools.map((t) => (
                <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
                  className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-xl p-4 transition-all group">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <h3 className="text-white font-bold group-hover:text-emerald-300 transition-colors">{t.name}</h3>
                    <span className="text-emerald-300 text-sm shrink-0">Visit →</span>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">{t.desc}</p>
                </a>
              ))}
            </div>
          </section>
        ))}

        <AdBanner className="mb-6" />

        <div className="mb-6">
          <ShareButtons title="Best Free AI Tools - Chat, Image, Writing & Coding" url="/free-ai-tools" />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">A note on "free"</h2>
          <p>Every tool here has a usable free tier, but limits and pricing change often. Free tiers may cap daily usage, speed or features. Always check the official site for current terms, and be mindful of what data you share with any AI service.</p>
        </div>

        <RelatedTools category="free-ai-tools" />
      </div>
    </div>
  )
}
