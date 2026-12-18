// Related-tools component - internal linking for the AI site (all links point to kept pages)

const AI_TOOLS = [
  { href: '/ai', emoji: '🤖', name: 'AI Tools' },
  { href: '/prompt', emoji: '💬', name: 'Prompt Library' },
  { href: '/maic', emoji: '🎓', name: 'AI Classroom' },
  { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard' },
]
const AI_NEWS = [
  { href: '/news/openclaw', emoji: '🦞', name: 'Tencent QClaw' },
  { href: '/claude-code-leak', emoji: '📦', name: 'Claude Code Leak' },
  { href: '/harness', emoji: '🐴', name: 'AI Harness' },
  { href: '/nvidia', emoji: '🟩', name: 'Nvidia AI' },
  { href: '/alibaba', emoji: '🐱', name: 'Alibaba AI' },
]
const AI_GAMES = [
  { href: '/ai-quiz', emoji: '🧪', name: 'AI Replacement Quiz' },
  { href: '/turing-test', emoji: '🕵️', name: 'Turing Test' },
  { href: '/ai-tictactoe', emoji: '⭕', name: 'AI Tic-Tac-Toe' },
  { href: '/ai-decision', emoji: '🧠', name: 'AI Decision Puzzle' },
]
const AI_FINANCE = [
  { href: '/stock', emoji: '📈', name: 'AI Finance' },
  { href: '/stock/predict', emoji: '💹', name: 'AI Stock Prediction' },
  { href: '/guru', emoji: '🎯', name: 'AI Investor Holdings' },
]

const relatedTools = {
  ai: [...AI_TOOLS.slice(1), { href: '/github-rank', emoji: '⭐', name: 'GitHub Trending' }],
  'ai/claude': [
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek Guide' },
    { href: '/ai/coze', emoji: '🧩', name: 'Coze Guide' },
    { href: '/prompt', emoji: '💬', name: 'Prompt Library' },
    { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard' },
  ],
  'ai/deepseek': [
    { href: '/ai/claude', emoji: '🧠', name: 'Claude Guide' },
    { href: '/ai/coze', emoji: '🧩', name: 'Coze Guide' },
    { href: '/prompt', emoji: '💬', name: 'Prompt Library' },
    { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard' },
  ],
  'ai/coze': [
    { href: '/ai/claude', emoji: '🧠', name: 'Claude Guide' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek Guide' },
    { href: '/maic', emoji: '🎓', name: 'AI Classroom' },
    { href: '/prompt', emoji: '💬', name: 'Prompt Library' },
  ],
  'ai/perplexity': [
    { href: '/ai/claude', emoji: '🧠', name: 'Claude Guide' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek Guide' },
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
    { href: '/prompt', emoji: '💬', name: 'Prompt Library' },
  ],
  prompt: [...AI_TOOLS.filter(t => t.href !== '/prompt'), { href: '/prompt-generator', emoji: '⚡', name: 'Prompt Generator' }],
  'prompt-generator': [
    { href: '/prompt', emoji: '💬', name: 'Prompt Library' },
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
    { href: '/ai-quiz', emoji: '🧪', name: 'AI Replacement Quiz' },
    { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard' },
  ],
  'ai-compare': [
    { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard' },
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
    { href: '/chinese-ai', emoji: '🇨🇳', name: 'Chinese Open-Source AI' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek Guide' },
  ],
  'chinese-ai': [
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
    { href: '/ai-compare', emoji: '⚖️', name: 'AI Model Comparison' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek Guide' },
    { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard' },
  ],
  'free-ai-tools': [
    { href: '/ai-assistants', emoji: '🤖', name: 'AI Assistants' },
    { href: '/ai-art-tools', emoji: '🎨', name: 'AI Art Tools' },
    { href: '/ai-coding-tools', emoji: '💻', name: 'AI Coding Tools' },
    { href: '/ai-video-tools', emoji: '🎬', name: 'AI Video Tools' },
    { href: '/ai-search-tools', emoji: '🔎', name: 'AI Search Tools' },
    { href: '/ai', emoji: '🧭', name: 'AI Tools' },
  ],
  'ai-art-tools': [
    { href: '/draw-prompts', emoji: '✍️', name: 'AI Art Prompts' },
    { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools' },
    { href: '/ai-voice-tools', emoji: '🎙️', name: 'AI Voice Tools' },
    { href: '/ai', emoji: '🧭', name: 'AI Tools' },
  ],
  'ai-coding-tools': [
    { href: '/ai', emoji: '🧭', name: 'AI Tools' },
    { href: '/ai-compare', emoji: '⚖️', name: 'AI Model Comparison' },
    { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools' },
    { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard' },
  ],
  'ai-assistants': [
    { href: '/ai-compare', emoji: '⚖️', name: 'AI Model Comparison' },
    { href: '/ai', emoji: '🧭', name: 'AI Tools' },
    { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools' },
    { href: '/chinese-ai', emoji: '🇨🇳', name: 'Chinese Open-Source AI' },
  ],
  'ai-voice-tools': [
    { href: '/ai-art-tools', emoji: '🎨', name: 'AI Art Tools' },
    { href: '/ai-video-tools', emoji: '🎬', name: 'AI Video Tools' },
    { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools' },
    { href: '/ai', emoji: '🧭', name: 'AI Tools' },
  ],
  'ai-video-tools': [
    { href: '/ai-art-tools', emoji: '🎨', name: 'AI Art Tools' },
    { href: '/ai-voice-tools', emoji: '🎙️', name: 'AI Voice Tools' },
    { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools' },
    { href: '/ai', emoji: '🧭', name: 'AI Tools' },
  ],
  'ai-productivity-tools': [
    { href: '/weekly-report', emoji: '📝', name: 'Weekly Report Generator' },
    { href: '/ai-assistants', emoji: '🤖', name: 'AI Assistants' },
    { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools' },
    { href: '/ai', emoji: '🧭', name: 'AI Tools' },
  ],
  'ai-search-tools': [
    { href: '/ai/perplexity', emoji: '🔎', name: 'Perplexity Guide' },
    { href: '/ai-assistants', emoji: '🤖', name: 'AI Assistants' },
    { href: '/ai-compare', emoji: '⚖️', name: 'AI Model Comparison' },
    { href: '/free-ai-tools', emoji: '🆓', name: 'Free AI Tools' },
  ],
  'draw-prompts': [
    { href: '/prompt-generator', emoji: '⚡', name: 'Prompt Generator' },
    { href: '/prompt', emoji: '💬', name: 'Prompt Library' },
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
    { href: '/ai-compare', emoji: '⚖️', name: 'AI Model Comparison' },
  ],
  'weekly-report': [
    { href: '/prompt-generator', emoji: '⚡', name: 'Prompt Generator' },
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
    { href: '/ai-quiz', emoji: '🧪', name: 'AI Replacement Quiz' },
    { href: '/nav', emoji: '🧭', name: 'More Tools' },
  ],
  maic: [...AI_TOOLS.filter(t => t.href !== '/maic'), { href: '/turing-test', emoji: '🕵️', name: 'Turing Test' }],
  'llm-leaderboard': [
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
    { href: '/ai/claude', emoji: '🧠', name: 'Claude Guide' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek Guide' },
    { href: '/github-rank', emoji: '⭐', name: 'GitHub Trending' },
  ],
  'github-rank': [
    { href: '/llm-leaderboard', emoji: '🏆', name: 'LLM Leaderboard' },
    { href: '/claude-code-leak', emoji: '📦', name: 'Claude Code Leak' },
    { href: '/harness', emoji: '🐴', name: 'AI Harness' },
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
  ],

  nvidia: [...AI_NEWS.filter(t => t.href !== '/nvidia'), { href: '/stock', emoji: '📈', name: 'AI Finance' }],
  alibaba: [...AI_NEWS.filter(t => t.href !== '/alibaba'), { href: '/stock', emoji: '📈', name: 'AI Finance' }],
  'claude-code-leak': [...AI_NEWS.filter(t => t.href !== '/claude-code-leak'), { href: '/ai/claude', emoji: '🧠', name: 'Claude Guide' }],
  harness: [...AI_NEWS.filter(t => t.href !== '/harness'), { href: '/ai', emoji: '🤖', name: 'AI Tools' }],
  'news/openclaw': [...AI_NEWS.filter(t => t.href !== '/news/openclaw'), { href: '/maic', emoji: '🎓', name: 'AI Classroom' }],

  stock: [...AI_FINANCE.filter(t => t.href !== '/stock'), { href: '/nvidia', emoji: '🟩', name: 'Nvidia AI' }],
  'stock/predict': [...AI_FINANCE.filter(t => t.href !== '/stock/predict'), { href: '/nvidia', emoji: '🟩', name: 'Nvidia AI' }],
  'stock/hk-predict': [...AI_FINANCE.filter(t => t.href !== '/stock/hk-predict'), { href: '/stock', emoji: '📈', name: 'AI Finance' }],
  'stock/us-predict': [...AI_FINANCE.filter(t => t.href !== '/stock/us-predict'), { href: '/stock', emoji: '📈', name: 'AI Finance' }],
  guru: [...AI_FINANCE.filter(t => t.href !== '/guru'), { href: '/nvidia', emoji: '🟩', name: 'Nvidia AI' }],

  'ai-quiz': [...AI_GAMES.filter(t => t.href !== '/ai-quiz'), { href: '/ai', emoji: '🤖', name: 'AI Tools' }],
  'turing-test': [...AI_GAMES.filter(t => t.href !== '/turing-test'), { href: '/ai', emoji: '🤖', name: 'AI Tools' }],
  'ai-tictactoe': [...AI_GAMES.filter(t => t.href !== '/ai-tictactoe'), { href: '/ai', emoji: '🤖', name: 'AI Tools' }],
  'ai-decision': [...AI_GAMES.filter(t => t.href !== '/ai-decision'), { href: '/ai', emoji: '🤖', name: 'AI Tools' }],

  default: [
    { href: '/ai', emoji: '🤖', name: 'AI Tools' },
    { href: '/ai-quiz', emoji: '🧪', name: 'AI Replacement Quiz' },
    { href: '/stock', emoji: '📈', name: 'AI Finance' },
    { href: '/nav', emoji: '🧭', name: 'All Tools' },
  ],
}

export default function RelatedTools({ category }) {
  const tools = relatedTools[category] || relatedTools['default']

  return (
    <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
      <h2 className="text-lg font-bold text-white mb-4 text-center">🔗 Related</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {tools.map((tool) => (
          <a
            key={tool.href}
            href={tool.href}
            className="flex items-center gap-2 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
          >
            <span className="text-xl">{tool.emoji}</span>
            <span className="text-white text-sm font-medium">{tool.name}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
