import ShareButtons from '../../components/ShareButtons'
import RelatedTools from '../../components/RelatedTools'
import { AdBanner } from '../../components/Ads'
import { toolUrl } from '../../lib/offers'

const TOOLS = [
  {
    name: 'DeepSeek',
    org: 'DeepSeek (深度求索)',
    url: 'https://www.deepseek.com',
    desc: 'An open-source AI lab known for strong reasoning and coding models at very low cost. Great for coding, math and logic, with a generous free web app and API.',
    tags: ['Open weights', 'Coding', 'Reasoning', 'Free tier'],
  },
  {
    name: 'Qwen',
    org: 'Alibaba Cloud (通义千问)',
    url: 'https://chat.qwen.ai',
    desc: 'Alibaba\'s open-source model family, strong at multilingual tasks, coding and long documents. Offers a free chat app and open weights in many sizes.',
    tags: ['Open weights', 'Multilingual', 'Coding', 'Free tier'],
  },
  {
    name: 'GLM / Z.ai',
    org: 'Zhipu AI (智谱)',
    url: 'https://z.ai',
    desc: 'Zhipu\'s GLM model family, a leading Chinese open-source LLM. Strong at Chinese and English, with open weights and an international chat app.',
    tags: ['Open weights', 'Chinese + English', 'Agents'],
  },
  {
    name: 'Kimi',
    org: 'Moonshot AI (月之暗面)',
    url: 'https://kimi.ai',
    desc: 'An AI assistant famous for very long context, letting you upload and analyze long documents, PDFs and web pages. Great for research and summarization.',
    tags: ['Long context', 'Document analysis', 'Free tier'],
  },
  {
    name: 'MiniMax',
    org: 'MiniMax',
    url: 'https://www.minimaxi.com',
    desc: 'A multimodal AI company offering text, speech and video models (Hailuo video). Known for high-quality voice and video generation and open models.',
    tags: ['Multimodal', 'Speech', 'Video', 'Open weights'],
  },
  {
    name: '01.AI (Yi)',
    org: '01.AI (零一万物)',
    url: 'https://01.ai',
    desc: 'Founded by Kai-Fu Lee, 01.AI builds the Yi family of open-source models with strong performance in both Chinese and English.',
    tags: ['Open weights', 'Bilingual'],
  },
  {
    name: 'StepFun',
    org: 'StepFun (阶跃星辰)',
    url: 'https://www.stepfun.com',
    desc: 'A Chinese AI lab building the Step series of models, focused on strong reasoning and multimodal understanding, with open releases.',
    tags: ['Open weights', 'Multimodal', 'Reasoning'],
  },
  {
    name: 'Baichuan',
    org: 'Baichuan AI (百川智能)',
    url: 'https://www.baichuan-ai.com',
    desc: 'A Chinese AI company building the Baichuan open-source model family, with a focus on medical and general-purpose language models.',
    tags: ['Open weights', 'Healthcare AI'],
  },
  {
    name: 'Tencent Hunyuan',
    org: 'Tencent (腾讯混元)',
    url: 'https://hunyuan.tencent.com',
    desc: 'Tencent\'s Hunyuan model family, including open-source image and video generation models and a capable multilingual LLM.',
    tags: ['Open weights', 'Image', 'Video'],
  },
  {
    name: 'InternLM',
    org: 'Shanghai AI Lab (书生·浦语)',
    url: 'https://internlm.intern-ai.org.cn',
    desc: 'An open-source model family from Shanghai AI Laboratory, with strong tool-use, agent and long-context capabilities and fully open training.',
    tags: ['Open weights', 'Agents', 'Research'],
  },
]

export default function ChineseAiPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">🇨🇳 Chinese Open-Source AI — International Sites</h1>
          <p className="text-white/60">A directory of Chinese open-source AI projects, with their English sites and what each is good at</p>
        </header>

        <div className="space-y-4 mb-6">
          {TOOLS.map((t) => (
            <a key={t.name} href={toolUrl(t.name, t.url)} target="_blank" rel="noopener noreferrer nofollow"
              className="block bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded-2xl p-5 transition-all group">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h2 className="text-white font-bold text-lg group-hover:text-rose-300 transition-colors">{t.name}</h2>
                  <p className="text-white/40 text-xs">{t.org}</p>
                </div>
                <span className="text-rose-300 text-sm shrink-0">Visit →</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-3">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-white/10 text-white/50 rounded text-xs">{tag}</span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <AdBanner className="mb-6" />

        <div className="mb-6">
          <ShareButtons title="Chinese Open-Source AI - International Sites Directory" url="/chinese-ai" />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 text-white/60 text-sm leading-relaxed">
          <h2 className="text-white font-bold mb-2">Why these matter</h2>
          <p>Chinese AI labs have open-sourced some of the most capable and cost-effective models available — especially for coding, reasoning and multilingual work. Many offer free web apps and cheap APIs, making them a great addition to your AI toolkit. Model capabilities and terms change fast, so always check each project's official site.</p>
        </div>

        <RelatedTools category="chinese-ai" />
      </div>
    </div>
  )
}
