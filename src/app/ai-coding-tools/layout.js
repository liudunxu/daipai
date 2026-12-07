import FAQSchema from '../../components/FAQSchema'

export const metadata = {
  title: 'Best AI Coding Tools & Assistants - Copilot, Cursor, Claude Code',
  description: 'A directory of the best AI coding tools: GitHub Copilot, Cursor, Claude Code, Windsurf, Tabnine, Amazon Q, Cody, Aider and more. What each is best at, with direct links.',
  keywords: ['AI coding tools', 'AI coding assistant', 'GitHub Copilot', 'Cursor', 'Claude Code', 'Windsurf', 'AI code completion', 'best AI for coding'],
  alternates: { canonical: 'https://www.zkwatcher.top/ai-coding-tools' },
  openGraph: {
    title: 'Best AI Coding Tools & Assistants',
    description: 'Copilot, Cursor, Claude Code, Windsurf and more — what each is best at.',
    url: 'https://www.zkwatcher.top/ai-coding-tools',
    siteName: 'AIWatcher',
    images: [{ url: `https://www.zkwatcher.top/api/og-image?title=${encodeURIComponent('Best AI Coding Tools')}&desc=${encodeURIComponent('Copilot, Cursor, Claude Code')}`, width: 1200, height: 630 }],
  },
}

const faqs = [
  { question: 'What is the best AI coding assistant?', answer: 'For in-editor autocomplete, GitHub Copilot and Windsurf are popular; for an AI-first editor, Cursor; for agentic terminal coding, Claude Code and Aider. The best fit depends on your workflow.' },
  { question: 'Are there free AI coding tools?', answer: 'Yes — GitHub Copilot has a free tier, Windsurf/Codeium is generous for individuals, and Continue and Aider are open source (bring your own model/API key).' },
]

export default function Layout({ children }) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      {children}
    </>
  )
}
