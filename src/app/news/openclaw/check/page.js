'use client'

import { useState, useEffect, useRef } from 'react'
import html2canvas from 'html2canvas'
import { QRCodeSVG } from 'qrcode.react'

// Share to social platforms
const handleShare = async (platform, resultTitle) => {
  const url = encodeURIComponent(pageUrl)
  const title = encodeURIComponent('I took the OpenClaw fit quiz and got: ' + resultTitle + '! Try it and see how you match~')
  const shareText = 'I took the OpenClaw fit quiz and got: ' + resultTitle + '! Try it and see how you match~\n' + pageUrl

  const shareUrls = {
    // Chinese platforms
    qq: `http://connect.qq.com/widget/shareqq/index.html?url=${url}&title=${title}`,
    qzone: `https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare.php?url=${url}&title=${title}`,
    douban: `https://www.douban.com/share/service?url=${url}&name=${title}`,
    weibo: `https://service.weibo.com/share/share.php?url=${url}&title=${title}`,
    // International platforms
    twitter: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
    // Copy link (for WeChat)
    copy: shareText,
  }

  if (platform === 'copy') {
    try {
      await navigator.clipboard.writeText(shareUrls.copy)
      alert('✅ Link copied!\n\nPaste it in WeChat/QQ to share with friends~')
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input')
      input.value = shareUrls.copy
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      alert('✅ Link copied!\n\nPaste it in WeChat/QQ to share with friends~')
    }
  } else if (shareUrls[platform]) {
    window.open(shareUrls[platform], '_blank', 'width=600,height=400')
  }
}

const questions = [
  {
    id: 1,
    question: 'How fast does your computer boot?',
    options: [
      { text: 'Boots in about ten seconds — blazing fast ⚡', score: 3 },
      { text: 'Around 30 seconds — tolerable', score: 2 },
      { text: 'Long enough to grab a coffee and come back', score: 1 },
      { text: 'Boot? I usually just go to sleep 💤', score: 0 },
    ],
  },
  {
    id: 2,
    question: 'When you hear "environment variables", your first reaction is?',
    options: [
      { text: 'PATH, JAVA_HOME — piece of cake', score: 3 },
      { text: 'I have seen that somewhere... vaguely familiar', score: 2 },
      { text: 'What is that? Is it edible? 🤔', score: 1 },
    ],
  },
  {
    id: 3,
    question: 'When your computer breaks down, you usually...',
    options: [
      { text: 'Look it up on Baidu/Google — I can usually fix it', score: 3 },
      { text: 'Ask a tech-savvy friend for help', score: 2 },
      { text: 'Reinstall the OS — or just buy a new one', score: 1 },
      { text: 'Pray it fixes itself 🙏', score: 0 },
    ],
  },
  {
    id: 4,
    question: 'A friend asks you to install some software. You...',
    options: [
      { text: 'Download from the official site -> Next -> Next -> Done ✅', score: 3 },
      { text: 'Search for a tutorial and follow the steps', score: 2 },
      { text: 'Tell them to ask someone else — I cannot do it', score: 1 },
    ],
  },
  {
    id: 5,
    question: 'Do you know what CLI, GUI, and TUI stand for?',
    options: [
      { text: 'All of them — I am a veteran 🚗', score: 3 },
      { text: 'I have heard of GUI, not sure about the rest', score: 2 },
      { text: 'What? Alien language? 👽', score: 1 },
    ],
  },
  {
    id: 6,
    question: 'If you had to run 5 apps at once, you would...',
    options: [
      { text: 'No problem at all — easy 💪', score: 3 },
      { text: 'It might lag; I would do them one at a time', score: 2 },
      { text: 'No way — it would crash 🔥', score: 0 },
      { text: 'I only run one app; I do not dare open more', score: 1 },
    ],
  },
  {
    id: 7,
    question: 'How much time are you willing to spend setting up a tool?',
    options: [
      { text: 'A whole afternoon if needed — until it works', score: 3 },
      { text: 'As long as it is done in 1-2 hours', score: 2 },
      { text: 'Ideally one click and it is installed — no manual work', score: 1 },
      { text: 'Do not make me configure anything — just let me use it!', score: 0 },
    ],
  },
]

function getResult(score, totalQuestions) {
  const maxScore = totalQuestions * 3
  if (score >= maxScore * 0.7) {
    return {
      title: '⭐ Great fit!',
      desc: 'Your computer and setup are a great match for OpenClaw! It can automate lots of work for you — organizing files, writing reports, researching, and more. Spend about an hour on setup and you will experience the power of AI automation!',
      color: 'bg-green-500',
      emoji: '🎉',
    }
  } else if (score >= maxScore * 0.5) {
    return {
      title: '👍 Good fit',
      desc: 'Your computer can basically run OpenClaw. Check the official tutorial first and spend some time on setup. If you hit problems, ask a friend who knows how to install it. You can also try the online version first.',
      color: 'bg-blue-500',
      emoji: '💪',
    }
  } else if (score >= maxScore * 0.35) {
    return {
      title: '⚠️ Worth a try',
      desc: 'Your computer may need an upgrade, or you may need help with installation. Learn a bit more first, or ask a tech-savvy friend to take a look. You can also try the online version first.',
      color: 'bg-yellow-500',
      emoji: '🤔',
    }
  } else {
    return {
      title: '❌ Not recommended yet',
      desc: 'Right now your computer may not be a good fit for installing OpenClaw yourself. Consider upgrading it (e.g., adding RAM) or trying online AI tools first. Come back to installation once you are ready.',
      color: 'bg-red-500',
      emoji: '😅',
    }
  }
}

export default function OpenClawCheckPage() {
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analyzeStep, setAnalyzeStep] = useState(0)
  const [isSaving, setIsSaving] = useState(false)
  const resultRef = useRef(null)

  const pageUrl = 'https://www.zkwatcher.top/news/openclaw/check'

  const handleSaveImage = async () => {
    const captureArea = resultRef.current
    if (!captureArea || isSaving) return

    setIsSaving(true)
    try {
      // Screenshot
      const canvas = await html2canvas(captureArea, {
        backgroundColor: '#0f172a',
        scale: 2,
        useCORS: true,
        logging: false,
      })

      const link = document.createElement('a')
      link.download = `openclaw-test-result-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (error) {
      console.error('Failed to save image:', error)
      alert('Save failed, please try again')
    } finally {
      setIsSaving(false)
    }
  }

  // AI analysis animation
  const analyzeSteps = [
    'Analyzing your computer setup...',
    'Evaluating your technical experience...',
    'Calculating your compatibility score...',
    'Generating expert recommendations...',
  ]

  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setAnalyzeStep((prev) => {
          if (prev < analyzeSteps.length - 1) {
            return prev + 1
          }
          return prev
        })
      }, 600)

      const timeout = setTimeout(() => {
        setIsAnalyzing(false)
        setShowResult(true)
      }, 3000)

      return () => {
        clearInterval(interval)
        clearTimeout(timeout)
      }
    }
  }, [isAnalyzing])

  const handleAnswer = (score) => {
    const newAnswers = [...answers, score]
    setAnswers(newAnswers)

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1)
    } else {
      setIsAnalyzing(true)
      setAnalyzeStep(0)
    }
  }

  const resetTest = () => {
    setCurrentQ(0)
    setAnswers([])
    setShowResult(false)
  }

  const totalScore = answers.reduce((a, b) => a + b, 0)
  const result = getResult(totalScore, questions.length)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <span className="text-2xl">🦞</span>
            <span className="text-white font-medium">OpenClaw Fit Quiz</span>
          </div>
          <h1 className="text-3xl font-black text-white mb-2">
            Should You Install OpenClaw?
          </h1>
          <p className="text-white/60">
            Answer {questions.length} questions to find your match with OpenClaw
          </p>
        </div>

        {isAnalyzing ? (
          /* AI analyzing */
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
            <div className="relative mb-8">
              {/* AI scanning animation */}
              <div className="w-32 h-32 mx-auto relative">
                <div className="absolute inset-0 border-4 border-purple-500/30 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
                <div className="absolute inset-4 border-4 border-transparent border-t-cyan-500 rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}></div>
                <div className="absolute inset-8 border-4 border-transparent border-t-pink-500 rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl">🤖</span>
                </div>
              </div>
              {/* Scan line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-pulse"></div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-4">
              🧠 AI is analyzing...
            </h2>

            <div className="space-y-2 mb-6">
              {analyzeSteps.map((step, idx) => (
                <p
                  key={idx}
                  className={`text-sm transition-all duration-300 ${
                    idx === analyzeStep
                      ? 'text-purple-400 font-medium scale-105'
                      : idx < analyzeStep
                      ? 'text-green-400'
                      : 'text-white/30'
                  }`}
                >
                  {idx < analyzeStep ? '✓ ' : idx === analyzeStep ? '▸ ' : '○ '}
                  {step}
                </p>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 text-white/50">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </span>
              <span className="text-sm ml-2">AI is thinking</span>
            </div>
          </div>
        ) : !showResult ? (
          /* Quiz questions */
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            {/* Progress bar */}
            <div className="flex items-center gap-2 mb-6">
              {questions.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    idx <= currentQ ? 'bg-purple-500' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
            <p className="text-white/40 text-sm mb-4">
              Question {currentQ + 1} of {questions.length}
            </p>

            <h2 className="text-xl font-bold text-white mb-6">
              {questions[currentQ].question}
            </h2>

            <div className="space-y-3">
              {questions[currentQ].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option.score)}
                  className="w-full text-left p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:scale-[1.01] text-white"
                >
                  {option.text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Quiz result */
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
            {/* Screenshot capture area */}
            <div ref={resultRef} className="capture-area">
              <div className="flex items-center gap-4">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{result.emoji}</span>
                    <h2 className="text-xl font-black text-white">
                      {result.title}
                    </h2>
                  </div>
                  <p className="text-white/70 text-xs leading-relaxed mb-4">
                    {result.desc}
                  </p>
                  <div className="bg-white/10 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-xs">Fit score</p>
                      <p className="text-xl font-black text-white">{Math.round(totalScore / (questions.length * 3) * 100)}%</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-1 rounded-lg">
                  <QRCodeSVG value={pageUrl} size={70} />
                </div>
              </div>
            </div>

            {/* Buttons - kept outside the capture area */}
            <div className="space-y-3 mt-6">
              <div className="flex gap-3">
                <button
                  onClick={handleSaveImage}
                  disabled={isSaving}
                  className="flex-1 px-4 py-3 bg-green-500 text-white font-bold rounded-full hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {isSaving ? '⏳ Generating...' : '📸 Save image'}
                </button>
                <button
                  onClick={resetTest}
                  className="flex-1 px-4 py-3 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-colors text-sm"
                >
                  🔄 Retake quiz
                </button>
              </div>

              {/* Share buttons */}
              <div className="pt-2">
                <p className="text-white/40 text-xs mb-2">Share with friends and let them try</p>
                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => handleShare('qq', result.title)}
                    className="px-2 py-2 bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 font-medium rounded-lg transition-colors text-xs"
                  >
                    💬 QQ
                  </button>
                  <button
                    onClick={() => handleShare('qzone', result.title)}
                    className="px-2 py-2 bg-yellow-500/30 hover:bg-yellow-500/50 text-yellow-200 font-medium rounded-lg transition-colors text-xs"
                  >
                    ⭐ QZ
                  </button>
                  <button
                    onClick={() => handleShare('weibo', result.title)}
                    className="px-2 py-2 bg-red-500/30 hover:bg-red-500/50 text-red-200 font-medium rounded-lg transition-colors text-xs"
                  >
                    📱 Weibo
                  </button>
                  <button
                    onClick={() => handleShare('copy', result.title)}
                    className="px-2 py-2 bg-green-500/30 hover:bg-green-500/50 text-green-200 font-medium rounded-lg transition-colors text-xs"
                  >
                    🔗 WeChat
                  </button>
                </div>
              </div>

              <a
                href="/news/openclaw"
                className="block w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-full hover:scale-105 transition-transform text-sm"
              >
                📰 Learn more
              </a>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-white/30 text-sm">
            This quiz is for reference only — your actual experience may vary
          </p>
        </div>
      </div>
    </div>
  )
}
