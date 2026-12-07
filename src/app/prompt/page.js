'use client'

import { useState } from 'react'
import { AdBanner } from '../../components/Ads'

const promptCategories = [
  {
    name: '📝 Writing Assistant',
    icon: '✍️',
    color: 'from-blue-500 to-cyan-500',
    prompts: [
      { title: 'Article Polishing', prompt: 'Please polish the following article to make it more fluent and professional:\n\n[Paste your article here]' },
      { title: 'Headline Generator', prompt: 'Please generate 5 catchy headlines for the following content:\n\n[Describe your content here]' },
      { title: 'Continue Writing', prompt: 'Please continue the following story/article opening:\n\n[Enter your opening here]' },
      { title: 'Copywriting', prompt: 'Please write promotional copy for [product/event]. Requirements: [style/word count]' },
    ]
  },
  {
    name: '💻 Coding & Development',
    icon: '👨‍💻',
    color: 'from-green-500 to-emerald-500',
    prompts: [
      { title: 'Code Explainer', prompt: 'Please explain what the following code does and how it works:\n\n```\n[Paste your code here]\n```' },
      { title: 'Bug Fixer', prompt: 'Please find and fix the issues in the following code:\n\n```\n[Paste your code here]\n```' },
      { title: 'Code Optimization', prompt: 'Please optimize the following code for better performance and readability:\n\n```\n[Paste your code here]\n```' },
      { title: 'Technical Docs', prompt: 'Please generate technical documentation for the following project/feature:\n\n[Describe your project]' },
    ]
  },
  {
    name: '📚 Learning & Education',
    icon: '📖',
    color: 'from-purple-500 to-pink-500',
    prompts: [
      { title: 'Concept Explainer', prompt: 'Please explain the following concept in plain, easy-to-understand language:\n\n[Enter a concept]' },
      { title: 'Study Plan', prompt: 'Please create a study plan for [subject/skill]. Requirements: [timeframe/goals]' },
      { title: 'Key Takeaways', prompt: 'Please summarize the key points of the following material:\n\n[Enter your study material]' },
      { title: 'Practice Questions', prompt: 'Please create 5 practice questions based on the following topic:\n\n[Enter a topic]' },
    ]
  },
  {
    name: '💼 Work & Office',
    icon: '📊',
    color: 'from-orange-500 to-red-500',
    prompts: [
      { title: 'Weekly Report', prompt: 'Please help me write a weekly work report covering:\n- This week\'s work:\n- Progress and results:\n- Next week\'s plan:' },
      { title: 'Email Writer', prompt: 'Please help me write a [type] email. Details:\n- Recipient:\n- Subject:\n- Main points:' },
      { title: 'Meeting Minutes', prompt: 'Please generate meeting minutes from the following notes:\n\n[Enter your meeting notes]' },
      { title: 'Slide Outline', prompt: 'Please create a presentation outline for the following topic:\n\n[Enter a topic]' },
    ]
  },
  {
    name: '🎨 Creative Design',
    icon: '🎨',
    color: 'from-pink-500 to-rose-500',
    prompts: [
      { title: 'Poster Copy', prompt: 'Please generate catchy poster copy and a slogan for [event/product]:\n\n[Describe your needs]' },
      { title: 'Short Video Script', prompt: 'Please write a 60-second short video script on the following topic:\n\n[Enter a topic]' },
      { title: 'Product Description', prompt: 'Please write an engaging product description for the following product:\n\n[Enter product details]' },
      { title: 'Brand Story', prompt: 'Please help me craft a brand story. Background:\n\n[Enter your brand background]' },
    ]
  },
  {
    name: '🧠 Thinking Skills',
    icon: '💡',
    color: 'from-yellow-500 to-amber-500',
    prompts: [
      { title: 'Mind Map', prompt: 'Please generate a mind map structure for the following topic:\n\n[Enter a topic]' },
      { title: 'Problem Analysis', prompt: 'Please analyze the following problem using the 5 Whys method:\n\n[Enter a problem]' },
      { title: 'Decision Advice', prompt: 'Please help me weigh the pros and cons of the following decision:\n\n[Describe the decision]' },
      { title: 'Brainstorming', prompt: 'Please come up with 10 creative solutions to the following problem:\n\n[Enter a problem]' },
    ]
  },
]

function PromptCard({ category }) {
  const copyPrompt = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      alert('✅ Prompt copied to clipboard!')
    } catch {
      alert('Copy failed. Please try again.')
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">{category.icon}</span>
        <h2 className={`text-xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
          {category.name}
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {category.prompts.map((item, qIdx) => (
          <div
            key={qIdx}
            onClick={() => copyPrompt(item.prompt)}
            className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 cursor-pointer transition-all hover:scale-[1.01] group"
          >
            <p className="text-white font-medium mb-2 group-hover:text-green-400 transition-colors">{item.title}</p>
            <p className="text-white/40 text-xs line-clamp-2">{item.prompt}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PromptPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <span className="text-2xl">🤖</span>
            <span className="text-white font-medium">AI Tools</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            AI <span className="bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent">Prompt</span> Library
          </h1>
          <p className="text-white/60">
            A collection of AI prompt templates to get more out of ChatGPT, Claude, and more
          </p>
        </header>

        <div className="space-y-6">
          {promptCategories.map((category, idx) => (
            <PromptCard key={idx} category={category} />
          ))}
        </div>

        <div className="mt-8 bg-green-500/20 border border-green-500/50 rounded-2xl p-6">
          <h3 className="text-green-300 font-bold mb-3">💡 How to Use</h3>
          <ol className="text-white/70 text-sm space-y-2">
            <li>1. Click any prompt card to copy it</li>
            <li>2. Open ChatGPT, Claude, or your favorite AI tool</li>
            <li>3. Paste the prompt and fill in the placeholders</li>
            <li>4. Get a high-quality AI response</li>
          </ol>
        </div>

        <AdBanner className="my-6" />
        <footer className="text-center py-6 border-t border-white/10 mt-8">
          <p className="text-white/30 text-sm">
            AI Prompt Library · Updated regularly · Contributions welcome
          </p>
        </footer>
      </div>
    </div>
  )
}
