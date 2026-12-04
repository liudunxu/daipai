// 相关推荐组件 - AI 主题内部链接优化（所有链接均指向站内保留页面）

const AI_TOOLS = [
  { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
  { href: '/prompt', emoji: '💬', name: '提示词库' },
  { href: '/maic', emoji: '🎓', name: 'AI课堂' },
  { href: '/llm-leaderboard', emoji: '🏆', name: '大模型排行榜' },
]
const AI_NEWS = [
  { href: '/news/openclaw', emoji: '🦞', name: '腾讯QClaw' },
  { href: '/claude-code-leak', emoji: '📦', name: 'Claude Code解析' },
  { href: '/harness', emoji: '🐴', name: '大模型Harness' },
  { href: '/nvidia', emoji: '🟩', name: '英伟达动态' },
  { href: '/alibaba', emoji: '🐱', name: '阿里AI架构' },
]
const AI_GAMES = [
  { href: '/ai-quiz', emoji: '🧪', name: 'AI替代指数测试' },
  { href: '/turing-test', emoji: '🕵️', name: '图灵测试挑战' },
  { href: '/ai-tictactoe', emoji: '⭕', name: 'AI井字棋' },
]
const AI_FINANCE = [
  { href: '/stock', emoji: '📈', name: 'AI财经' },
  { href: '/stock/predict', emoji: '💹', name: 'AI概念股预测' },
  { href: '/guru', emoji: '🎯', name: 'AI投资持仓' },
]

const relatedTools = {
  // AI 工具
  ai: [...AI_TOOLS.slice(1), { href: '/github-rank', emoji: '⭐', name: 'GitHub热榜' }],
  'ai/claude': [
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek教程' },
    { href: '/ai/coze', emoji: '🧩', name: 'Coze教程' },
    { href: '/prompt', emoji: '💬', name: '提示词库' },
    { href: '/llm-leaderboard', emoji: '🏆', name: '大模型排行榜' },
  ],
  'ai/deepseek': [
    { href: '/ai/claude', emoji: '🧠', name: 'Claude教程' },
    { href: '/ai/coze', emoji: '🧩', name: 'Coze教程' },
    { href: '/prompt', emoji: '💬', name: '提示词库' },
    { href: '/llm-leaderboard', emoji: '🏆', name: '大模型排行榜' },
  ],
  'ai/coze': [
    { href: '/ai/claude', emoji: '🧠', name: 'Claude教程' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek教程' },
    { href: '/maic', emoji: '🎓', name: 'AI课堂' },
    { href: '/prompt', emoji: '💬', name: '提示词库' },
  ],
  'ai/perplexity': [
    { href: '/ai/claude', emoji: '🧠', name: 'Claude教程' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek教程' },
    { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
    { href: '/prompt', emoji: '💬', name: '提示词库' },
  ],
  prompt: [...AI_TOOLS.filter(t => t.href !== '/prompt'), { href: '/prompt-generator', emoji: '⚡', name: '提示词生成器' }],
  'prompt-generator': [
    { href: '/prompt', emoji: '💬', name: '提示词库' },
    { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
    { href: '/ai-quiz', emoji: '🧪', name: 'AI替代指数测试' },
    { href: '/llm-leaderboard', emoji: '🏆', name: '大模型排行榜' },
  ],
  'ai-compare': [
    { href: '/llm-leaderboard', emoji: '🏆', name: '大模型排行榜' },
    { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
    { href: '/prompt-generator', emoji: '⚡', name: '提示词生成器' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek教程' },
  ],
  'draw-prompts': [
    { href: '/prompt-generator', emoji: '⚡', name: '提示词生成器' },
    { href: '/prompt', emoji: '💬', name: '提示词库' },
    { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
    { href: '/ai-compare', emoji: '⚖️', name: 'AI大模型对比' },
  ],
  'weekly-report': [
    { href: '/prompt-generator', emoji: '⚡', name: '提示词生成器' },
    { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
    { href: '/ai-quiz', emoji: '🧪', name: 'AI替代指数测试' },
    { href: '/nav', emoji: '🧭', name: '更多工具' },
  ],
  maic: [...AI_TOOLS.filter(t => t.href !== '/maic'), { href: '/turing-test', emoji: '🕵️', name: '图灵测试挑战' }],
  'llm-leaderboard': [
    { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
    { href: '/ai/claude', emoji: '🧠', name: 'Claude教程' },
    { href: '/ai/deepseek', emoji: '🔍', name: 'DeepSeek教程' },
    { href: '/github-rank', emoji: '⭐', name: 'GitHub热榜' },
  ],
  'github-rank': [
    { href: '/llm-leaderboard', emoji: '🏆', name: '大模型排行榜' },
    { href: '/claude-code-leak', emoji: '📦', name: 'Claude Code解析' },
    { href: '/harness', emoji: '🐴', name: '大模型Harness' },
    { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
  ],

  // AI 资讯
  nvidia: [...AI_NEWS.filter(t => t.href !== '/nvidia'), { href: '/stock', emoji: '📈', name: 'AI财经' }],
  alibaba: [...AI_NEWS.filter(t => t.href !== '/alibaba'), { href: '/stock', emoji: '📈', name: 'AI财经' }],
  'claude-code-leak': [...AI_NEWS.filter(t => t.href !== '/claude-code-leak'), { href: '/ai/claude', emoji: '🧠', name: 'Claude教程' }],
  harness: [...AI_NEWS.filter(t => t.href !== '/harness'), { href: '/ai', emoji: '🤖', name: 'AI工具导航' }],
  'news/openclaw': [...AI_NEWS.filter(t => t.href !== '/news/openclaw'), { href: '/maic', emoji: '🎓', name: 'AI课堂' }],

  // AI 财经
  stock: [...AI_FINANCE.filter(t => t.href !== '/stock'), { href: '/nvidia', emoji: '🟩', name: '英伟达动态' }],
  'stock/predict': [...AI_FINANCE.filter(t => t.href !== '/stock/predict'), { href: '/nvidia', emoji: '🟩', name: '英伟达动态' }],
  'stock/hk-predict': [...AI_FINANCE.filter(t => t.href !== '/stock/hk-predict'), { href: '/stock', emoji: '📈', name: 'AI财经' }],
  'stock/us-predict': [...AI_FINANCE.filter(t => t.href !== '/stock/us-predict'), { href: '/stock', emoji: '📈', name: 'AI财经' }],
  guru: [...AI_FINANCE.filter(t => t.href !== '/guru'), { href: '/nvidia', emoji: '🟩', name: '英伟达动态' }],

  // AI 互动
  'ai-quiz': [...AI_GAMES.filter(t => t.href !== '/ai-quiz'), { href: '/ai', emoji: '🤖', name: 'AI工具导航' }],
  'turing-test': [...AI_GAMES.filter(t => t.href !== '/turing-test'), { href: '/ai', emoji: '🤖', name: 'AI工具导航' }],
  'ai-tictactoe': [...AI_GAMES.filter(t => t.href !== '/ai-tictactoe'), { href: '/ai', emoji: '🤖', name: 'AI工具导航' }],

  // 默认
  default: [
    { href: '/ai', emoji: '🤖', name: 'AI工具导航' },
    { href: '/ai-quiz', emoji: '🧪', name: 'AI替代指数测试' },
    { href: '/stock', emoji: '📈', name: 'AI财经' },
    { href: '/nav', emoji: '🧭', name: '导航页' },
  ],
}

export default function RelatedTools({ category }) {
  const tools = relatedTools[category] || relatedTools['default']

  return (
    <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
      <h2 className="text-lg font-bold text-white mb-4 text-center">🔗 相关推荐</h2>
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
