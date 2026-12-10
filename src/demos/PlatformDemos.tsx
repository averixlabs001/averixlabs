import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, BookOpen, Calendar, CheckCircle2, Cpu, FileText, Home, Layers, MapPin, MessageSquare, Play, Send, Sparkles, Star, Zap } from 'lucide-react'

export function MyBuddyDemo() {
  const [view, setView] = useState<'overview' | 'pipeline'>('overview')
  const steps = ['API Gateway', 'RabbitMQ', 'Worker Pod', 'Redis Lock', 'Settled']
  const [activeStep, setActiveStep] = useState(4)
  const [running, setRunning] = useState(false)
  const [jobs, setJobs] = useState(1428)
  const [logs, setLogs] = useState([
    { id: 'JOB-8821', type: 'Electricity Autopay', queue: 'billing.priority', latency: '14 ms', status: 'Settled' },
    { id: 'JOB-8820', type: 'Broadband Recurring', queue: 'billing.default', latency: '11 ms', status: 'Settled' },
    { id: 'JOB-8819', type: 'Water Utility Sync', queue: 'billing.default', latency: '13 ms', status: 'Settled' },
  ])

  useEffect(() => {
    if (!running) return
    if (activeStep >= steps.length - 1) {
      setRunning(false)
      setJobs(j => j + 1)
      setLogs(prev => [
        { id: `JOB-${8822 + prev.length}`, type: 'Utility Autopay Batch', queue: 'billing.priority', latency: '12 ms', status: 'Settled' },
        ...prev.slice(0, 3),
      ])
      return
    }
    const id = window.setTimeout(() => setActiveStep(s => s + 1), 300)
    return () => window.clearTimeout(id)
  }, [running, activeStep, steps.length])

  return (
    <div className="clone-shell is-dark">
      <aside className="clone-sidebar is-dark">
        <div>
          <div className="clone-brand mb-4">
            <Cpu size={16} className="text-[#858cff]" />
            <span>MyBuddy</span>
          </div>
          <nav className="clone-nav" aria-label="MyBuddy sections">
            <button type="button" className="clone-nav-btn" aria-pressed={view === 'overview'} onClick={() => setView('overview')}>
              <Zap size={14} /><span>Automation Hub</span>
            </button>
            <button type="button" className="clone-nav-btn" aria-pressed={view === 'pipeline'} onClick={() => setView('pipeline')}>
              <Play size={14} /><span>Autopay Pipeline</span>
            </button>
          </nav>
        </div>
        <div className="clone-sidebar-metrics">
          <div><span>Uptime SLA</span><strong className="text-[#83e7ba]">99.99%</strong></div>
          <div><span>Jobs Settled</span><strong>{jobs.toLocaleString('en-IN')}</strong></div>
          <div><span>Queue Workers</span><strong>06 Healthy</strong></div>
        </div>
        <div className="clone-sidebar-foot">
          <span>Redis + RabbitMQ</span>
          <small>Kubernetes Cluster</small>
        </div>
      </aside>

      <div className="clone-main is-dark">
        <div className="clone-topbar is-dark">
          <span className="font-mono text-xs text-slate-300">MYBUDDY · {view === 'overview' ? 'INTELLIGENT AUTOMATION' : 'LIVE K8S PIPELINE'}</span>
          <button type="button" className="button button-cobalt" onClick={() => { setView('pipeline'); setActiveStep(0); setRunning(true) }} disabled={running}>
            <Play size={14} /> {running ? 'Running…' : 'Trigger Autopay Job'}
          </button>
        </div>

        <div className="clone-body">
          {view === 'overview' ? (
            <>
              <div className="rounded-xl border border-white/10 bg-gradient-to-br from-[#16122b] to-[#0e1526] p-5 text-center grid gap-2">
                <h3 className="text-2xl font-extrabold tracking-tight text-[#d8dcff]">Automate Your Life</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  From utility bill payments to recurring service bookings, let MyBuddy handle the repetitive work automatically.
                </p>
                <div className="pt-1">
                  <button type="button" className="rounded-md bg-gradient-to-r from-[#7c5cff] to-[#e040fb] px-4 py-2 text-xs font-semibold text-white" onClick={() => setView('pipeline')}>
                    Start Automating Now
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  ['⚡ Smart Billing', 'Automatically fetch and pay utility bills on time without manual intervention.'],
                  ['📅 Auto Booking', 'Set up recurring service bookings for cleaning, maintenance, and deliveries.'],
                  ['📊 Deep Analytics', 'Get AI-driven insights into monthly spending and automation savings.'],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-lg border border-[#263650] bg-[#0e192c] p-3">
                    <strong className="block text-xs font-bold text-[#858cff] mb-1">{title}</strong>
                    <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="pipeline-nodes is-dark">
                {steps.map((step, i) => (
                  <div key={step} className={`pipeline-node is-dark ${i <= activeStep ? 'is-active' : ''}`}>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="clone-table-wrap is-dark">
                <table className="demo-table is-dark">
                  <thead>
                    <tr><th>Job ID</th><th>Workflow</th><th>Queue</th><th>Latency</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {logs.map(log => (
                      <tr key={log.id}>
                        <td className="font-mono text-xs text-[#a2a8ff]">{log.id}</td>
                        <td className="text-xs">{log.type}</td>
                        <td className="font-mono text-xs text-slate-400">{log.queue}</td>
                        <td className="font-mono text-xs">{log.latency}</td>
                        <td><span className="demo-live-badge">{log.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function StudyAIDemo() {
  const [screen, setScreen] = useState<'home' | 'ask' | 'flashcards' | 'quiz' | 'mindmap' | 'mock' | 'summary'>('home')
  const [flipped, setFlipped] = useState(false)
  const [cardIdx, setCardIdx] = useState(0)
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('The main topics in this PDF are arrays in the C programming language. It focuses on one-dimensional arrays, including their definition, memory allocation, accessing elements, and practical applications such as calculating averages and finding the largest or smallest elements.')
  const [quizIdx, setQuizIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [mockCounts, setMockCounts] = useState<Record<number, number>>({ 10: 3, 5: 4, 3: 10, 2: 5, 1: 10 })
  const [mockGenerated, setMockGenerated] = useState(false)

  const cards = [
    { q: 'What is an array in C programming?', a: 'An array is a collection of data storage locations that hold elements of the same data type and name, stored in contiguous memory.' },
    { q: 'How do you calculate the address of arr[i]?', a: 'base_address + (i × sizeof(element_type)).' },
    { q: 'Why does C not perform bounds checking on arrays?', a: 'For zero-overhead performance; out-of-bounds access leads to undefined behavior.' },
  ]

  const quizQuestions = [
    { q: 'What is the correct syntax to declare an array of 5 integers in C?', opts: ['int arr[5];', 'int arr(5);', 'int arr = [5];', 'int arr = new int[5];'], correct: 0 },
    { q: 'What is the index of the first element in a C array?', opts: ['1', '0', '-1', 'Depends on compiler'], correct: 1 },
    { q: 'How are elements of an array stored in memory in C?', opts: ['Linked nodes', 'Random heap blocks', 'Contiguous memory locations', 'Hash buckets'], correct: 2 },
  ]

  const totalMockMarks = Object.entries(mockCounts).reduce((s, [m, c]) => s + Number(m) * c, 0)
  const quizScore = quizQuestions.filter((q, i) => answers[i] === q.correct).length

  function askQuestion(text: string) {
    if (!text.trim()) return
    setAnswer(`The main topics related to "${text}" in this PDF cover C arrays: contiguous memory allocation, zero-based indexing, loop traversal, and practical problem solving.`)
    setQuestion('')
  }

  return (
    <div className="clone-shell">
      <aside className="clone-sidebar">
        <div>
          <div className="clone-brand mb-4">
            <BookOpen size={16} className="text-[#5488ff]" />
            <span>StudyAI · AITution</span>
          </div>
          <nav className="clone-nav" aria-label="StudyAI sections">
            {[
              ['home', 'Home'],
              ['ask', 'Ask Questions'],
              ['flashcards', 'Flashcards'],
              ['quiz', 'Quiz (15 Qs)'],
              ['mindmap', 'Mind Map'],
              ['mock', 'Mock Test Builder'],
            ].map(([id, label]) => (
              <button key={id} type="button" className="clone-nav-btn" aria-pressed={screen === id} onClick={() => setScreen(id as typeof screen)}>
                <Layers size={14} /><span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="clone-sidebar-metrics">
          <div><span>Quizzes</span><strong>73</strong></div>
          <div><span>Accuracy</span><strong className="text-[#83e7ba]">31.49%</strong></div>
          <div><span>Documents</span><strong>33 PDFs</strong></div>
        </div>
        <div className="clone-sidebar-foot">
          <span>Sourav Sarkar (1).pdf</span>
          <small>Gemini OCR Pipeline</small>
        </div>
      </aside>

      <div className="clone-main bg-[#eef1f8] items-center justify-center py-5 px-4">
        {/* Full-proportioned iPhone 16 Pro Frame (~1:2 aspect ratio) */}
        <div className="relative">
          {/* Side Hardware Buttons */}
          <span className="hidden sm:block absolute -left-[4px] top-24 h-7 w-[3px] rounded-l bg-slate-700" aria-hidden="true" />
          <span className="hidden sm:block absolute -left-[4px] top-36 h-11 w-[3px] rounded-l bg-slate-700" aria-hidden="true" />
          <span className="hidden sm:block absolute -left-[4px] top-50 h-11 w-[3px] rounded-l bg-slate-700" aria-hidden="true" />
          <span className="hidden sm:block absolute -right-[4px] top-36 h-14 w-[3px] rounded-r bg-slate-700" aria-hidden="true" />

          <div className="w-[304px] h-[612px] rounded-[46px] border-[7px] border-[#0f172a] ring-2 ring-slate-300/70 bg-[#f7f8fc] shadow-2xl overflow-hidden flex flex-col">
            {/* iOS Status Bar + Dynamic Island */}
            <div className="bg-white px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold text-slate-900 shrink-0">
              <span>21:02</span>
              <span className="h-[20px] w-[86px] rounded-full bg-[#090d16] flex items-center justify-end pr-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1e293b] ring-1 ring-[#334155]" />
              </span>
              <span>5G · 43%</span>
            </div>

            {/* iOS App Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 shrink-0">
              {screen === 'home' ? (
                <strong className="text-sm font-extrabold text-slate-900">StudyAI</strong>
              ) : (
                <button type="button" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800" onClick={() => setScreen('home')}>
                  <ArrowLeft size={14} />
                  <span>{screen === 'ask' ? 'Ask Questions' : screen === 'flashcards' ? 'Flashcards' : screen === 'quiz' ? 'Quiz' : screen === 'mindmap' ? 'Mind Map' : screen === 'mock' ? 'Mock Test' : 'Summary'}</span>
                </button>
              )}
              <span className="rounded-full bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1d4ed8]">iOS</span>
            </div>

            {/* Animated Screen Viewport */}
            <div className="flex-1 overflow-y-auto p-3.5 no-scrollbar">
              <AnimatePresence mode="wait">
                <motion.div
                  key={screen}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="grid gap-3"
                >
                  {screen === 'home' && (
                    <>
                      <div className="rounded-2xl bg-[#1d4ed8] p-3.5 text-white grid gap-2.5">
                        <div>
                          <strong className="block text-xs">Hey, sourav.sarkar.1201199 👋</strong>
                          <span className="text-[10px] text-blue-100">Ready to boost your learning?</span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {[['73', 'Quizzes'], ['31.49%', 'Accuracy'], ['33', 'Docs']].map(([val, lbl]) => (
                            <div key={lbl} className="rounded-xl bg-white/15 px-2 py-1.5 text-center">
                              <strong className="block text-xs font-bold">{val}</strong>
                              <span className="text-[9px] text-blue-100">{lbl}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 flex items-center justify-between text-[11px]">
                        <span className="flex items-center gap-1.5 font-medium text-slate-700 truncate"><FileText size={13} className="text-[#16a34a] shrink-0" /> Sourav Sarkar (1).pdf</span>
                        <span className="table-status text-[10px]">Ready</span>
                      </div>

                      <div className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#db2777] px-3.5 py-2.5 text-white flex items-center justify-between">
                        <div>
                          <strong className="block text-xs">User Dashboard</strong>
                          <span className="text-[10px] text-white/85">View full stats &amp; insights</span>
                        </div>
                        <Sparkles size={15} />
                      </div>

                      <div>
                        <span className="block text-[11px] font-bold text-slate-800 mb-2">Quick Actions</span>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            ['Summary', 'summary', 'bg-blue-100 text-blue-700'],
                            ['Flashcards', 'flashcards', 'bg-purple-100 text-purple-700'],
                            ['Quiz', 'quiz', 'bg-emerald-100 text-emerald-700'],
                            ['Revision', 'flashcards', 'bg-rose-100 text-rose-700'],
                            ['Mind Map', 'mindmap', 'bg-orange-100 text-orange-700'],
                            ['Questions', 'ask', 'bg-pink-100 text-pink-700'],
                            ['Videos', 'summary', 'bg-red-100 text-red-700'],
                            ['Mock Test', 'mock', 'bg-teal-100 text-teal-700'],
                            ['Dashboard', 'home', 'bg-sky-100 text-sky-700'],
                          ].map(([title, target, badge]) => (
                            <motion.button
                              key={title}
                              type="button"
                              whileTap={{ scale: 0.94 }}
                              className="rounded-xl border border-slate-200 bg-white p-2 text-center hover:border-[#4f46e5] transition-colors flex flex-col items-center gap-1"
                              onClick={() => setScreen(target as typeof screen)}
                            >
                              <span className={`grid place-items-center w-7 h-7 rounded-lg ${badge}`}><Layers size={13} /></span>
                              <span className="text-[10px] font-semibold text-slate-800">{title}</span>
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-1.5 pt-1">
                        <span className="text-[11px] font-bold text-slate-800">Recent Activity</span>
                        <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 flex items-center justify-between text-[11px]">
                          <span className="truncate font-medium text-slate-700">Program Schedule 2.pdf</span>
                          <span className="font-mono text-[#1d4ed8] font-bold">86%</span>
                        </div>
                      </div>
                    </>
                  )}

                  {screen === 'ask' && (
                    <div className="grid gap-2.5">
                      <p className="text-[11px] text-slate-600">Ask anything about your PDF and get instant answers.</p>
                      <div className="flex gap-1.5">
                        <input type="text" className="demo-select flex-1 text-[11px]" placeholder="Ask about your PDF..." value={question} onChange={e => setQuestion(e.target.value)} />
                        <motion.button whileTap={{ scale: 0.95 }} type="button" className="button button-cobalt px-2.5 py-1.5 text-[11px]" onClick={() => askQuestion(question)}><Send size={12} /></motion.button>
                      </div>
                      <motion.div key={answer} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl overflow-hidden border border-emerald-600 bg-white">
                        <div className="bg-[#16a34a] px-2.5 py-1.5 text-[11px] font-bold text-white flex items-center gap-1"><CheckCircle2 size={12} /> Answer</div>
                        <p className="p-2.5 text-[11px] text-slate-700 leading-relaxed">{answer}</p>
                      </motion.div>
                      <div className="grid gap-1.5">
                        <span className="text-[10px] font-bold text-slate-600">Suggested Questions:</span>
                        {['What are the main topics in this PDF?', 'Summarize this document in simple terms.', 'Can you explain scalability?'].map(q => (
                          <motion.button whileTap={{ scale: 0.97 }} key={q} type="button" className="rounded-full bg-[#1d4ed8] px-3 py-2 text-left text-[10px] font-medium text-white" onClick={() => askQuestion(q)}>
                            ⚡ {q}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {screen === 'flashcards' && (
                    <div className="grid gap-3 pt-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <strong className="text-[#4f46e5] text-sm">Flashcards</strong>
                        <span className="text-slate-500">Card {cardIdx + 1} of {cards.length}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <motion.div className="h-full bg-[#4f46e5]" animate={{ width: `${((cardIdx + 1) / cards.length) * 100}%` }} transition={{ duration: 0.3 }} />
                      </div>
                      <motion.button
                        key={`${cardIdx}-${flipped}`}
                        type="button"
                        initial={{ rotateY: 16, opacity: 0.7 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        transition={{ duration: 0.25 }}
                        className={`min-h-56 rounded-2xl border p-5 text-left shadow-md flex flex-col justify-between ${flipped ? 'bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-white border-transparent' : 'bg-white border-slate-200 text-slate-900'}`}
                        onClick={() => setFlipped(f => !f)}
                      >
                        <span className={`inline-block w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold ${flipped ? 'bg-white/20 text-white' : 'bg-indigo-50 text-[#4f46e5]'}`}>
                          Flashcard {cardIdx + 1} · {flipped ? 'ANSWER' : 'QUESTION'}
                        </span>
                        <strong className="text-sm leading-snug">{flipped ? cards[cardIdx].a : cards[cardIdx].q}</strong>
                        <span className={`text-center text-[10px] ${flipped ? 'text-white/80' : 'text-slate-400'}`}>
                          Tap to show {flipped ? 'question' : 'answer'}
                        </span>
                      </motion.button>
                      <div className="flex justify-between gap-2 pt-2">
                        <motion.button whileTap={{ scale: 0.95 }} type="button" className="demo-pill flex-1 justify-center py-2" onClick={() => { setCardIdx(i => (i - 1 + cards.length) % cards.length); setFlipped(false) }}>◀ Previous</motion.button>
                        <motion.button whileTap={{ scale: 0.95 }} type="button" className="flex-1 rounded-lg bg-[#4f46e5] px-3 py-2 text-xs font-semibold text-white" onClick={() => { setCardIdx(i => (i + 1) % cards.length); setFlipped(false) }}>Next ▶</motion.button>
                      </div>
                    </div>
                  )}

                  {screen === 'quiz' && (
                    <div className="grid gap-3">
                      <div className="rounded-xl border border-slate-200 bg-white p-3.5 grid gap-2.5">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                          <span className="grid place-items-center w-6 h-6 rounded-full bg-[#1d4ed8] text-white font-bold">{quizIdx + 1}</span>
                          <span>Question {quizIdx + 1} of {quizQuestions.length}</span>
                        </div>
                        <strong className="text-xs text-slate-900 leading-snug">{quizQuestions[quizIdx].q}</strong>
                        <div className="grid gap-1.5">
                          {quizQuestions[quizIdx].opts.map((opt, i) => {
                            const letter = ['A', 'B', 'C', 'D'][i]
                            const selected = answers[quizIdx] === i
                            return (
                              <motion.button
                                whileTap={{ scale: 0.97 }}
                                key={opt}
                                type="button"
                                onClick={() => setAnswers(a => ({ ...a, [quizIdx]: i }))}
                                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-[11px] font-medium ${selected ? 'border-[#4f46e5] bg-indigo-50 text-[#4f46e5]' : 'border-slate-200 bg-slate-50 text-slate-700'}`}
                              >
                                <span className={`grid place-items-center w-5 h-5 rounded-full border text-[10px] font-bold ${selected ? 'bg-[#4f46e5] text-white border-[#4f46e5]' : 'bg-white border-slate-300'}`}>{letter}</span>
                                <span>{opt}</span>
                              </motion.button>
                            )
                          })}
                        </div>
                      </div>
                      <div className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] px-3.5 py-2.5 text-white flex items-center justify-between text-[11px]">
                        <span>{Object.keys(answers).length}/{quizQuestions.length} answered</span>
                        <div className="flex gap-1.5">
                          <button type="button" className="rounded bg-white/20 px-2.5 py-1 font-semibold" onClick={() => setQuizIdx(i => (i + 1) % quizQuestions.length)}>Next</button>
                          <button type="button" className="rounded bg-white text-[#4f46e5] px-2.5 py-1 font-bold" onClick={() => setQuizSubmitted(true)}>Submit</button>
                        </div>
                      </div>
                      {quizSubmitted && <p className="form-status form-status-success m-0 py-1.5 text-[11px]">Score: {quizScore} / {quizQuestions.length}</p>}
                    </div>
                  )}

                  {screen === 'mindmap' && (
                    <div className="grid gap-2.5">
                      <div className="rounded-xl border border-slate-200 bg-white p-3">
                        <strong className="block text-xs text-slate-900">Definition of Arrays</strong>
                        <span className="text-[10px] text-slate-500">Visual overview of key ideas</span>
                        <svg viewBox="0 0 360 120" className="w-full h-32 mt-2" aria-hidden="true">
                          <rect x="4" y="48" width="96" height="22" rx="4" fill="#1d4ed8" />
                          <text x="52" y="62" textAnchor="middle" fontSize="8.5" fill="#fff" fontWeight="bold">Arrays in C</text>
                          {[
                            [12, '1D Arrays'],
                            [38, 'Multidimensional'],
                            [64, 'Indexing & Access'],
                            [90, 'Memory Layout'],
                          ].map(([y, lbl], idx) => (
                            <motion.g key={lbl as string} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.08 }}>
                              <path d={`M100,59 C130,59 135,${Number(y) + 9} 165,${Number(y) + 9}`} fill="none" stroke="#64748b" strokeWidth="1.1" />
                              <rect x="165" y={Number(y)} width="180" height="18" rx="4" fill="#dbeafe" stroke="#93c5fd" />
                              <text x="175" y={Number(y) + 12} fontSize="8.5" fill="#1e3a8a" fontWeight="600">{lbl as string}</text>
                            </motion.g>
                          ))}
                        </svg>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-white p-3 text-[11px] text-slate-600">
                        <strong className="block text-slate-900 mb-1">Definition of Arrays</strong>
                        Stores multiple elements of the same data type in contiguous memory locations.
                      </div>
                    </div>
                  )}

                  {screen === 'mock' && (
                    <div className="rounded-xl border border-slate-200 bg-white p-3.5 grid gap-2.5">
                      <div>
                        <strong className="block text-xs text-slate-900">Mock Test Builder</strong>
                        <span className="text-[10px] text-slate-500">Customize questions per mark category.</span>
                      </div>
                      <div className="grid gap-2 text-[11px]">
                        {[10, 5, 3, 2, 1].map(marks => (
                          <div key={marks} className="grid grid-cols-3 items-center gap-2 border-b border-slate-100 pb-1.5">
                            <span className="font-semibold text-slate-700">{marks} Marks</span>
                            <input
                              type="number"
                              min={0}
                              max={20}
                              className="demo-select w-14 font-mono text-center py-0.5"
                              value={mockCounts[marks]}
                              onChange={e => setMockCounts(c => ({ ...c, [marks]: Math.max(0, Number(e.target.value)) }))}
                            />
                            <span className="text-right font-mono text-slate-600">{marks * mockCounts[marks]}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <strong className="text-xs">Total Marks: <span className="text-[#1d4ed8] font-mono">{totalMockMarks}</span></strong>
                        <motion.button whileTap={{ scale: 0.95 }} type="button" className="button button-cobalt py-1.5 px-3 text-[11px]" onClick={() => setMockGenerated(true)}>Generate</motion.button>
                      </div>
                      {mockGenerated && <p className="form-status form-status-success m-0 py-1 text-[10px]">Generated {totalMockMarks}-mark paper.</p>}
                    </div>
                  )}

                  {screen === 'summary' && (
                    <div className="grid gap-2 text-[11px] text-slate-700">
                      <p className="rounded-xl bg-white border border-slate-200 p-3">• <strong>Definition of Arrays:</strong> Contiguous memory allocation with O(1) index lookup.</p>
                      <p className="rounded-xl bg-white border border-slate-200 p-3">• <strong>Operations:</strong> Traversal, min/max calculation, and pointer arithmetic.</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* iOS Home Indicator */}
            <div className="bg-white py-2.5 flex justify-center shrink-0">
              <span className="h-1 w-28 rounded-full bg-slate-800/80" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function RentEasyDemo() {
  const [city, setCity] = useState('All Cities')
  const [type, setType] = useState('All Types')
  const [maxRent, setMaxRent] = useState(8000)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [booked, setBooked] = useState<string | null>(null)

  const listings = [
    { id: 're-1', name: 'Boys pg', type: 'PG', city: 'Siliguri', address: 'Methibari, sukna, Siliguri', rent: 5000, rating: '4.7 (42)', tags: ['Free wifi', '3 time meals'], tint: 'from-amber-100 to-stone-200' },
    { id: 're-2', name: 'Bangalore South Mess', type: 'MESS', city: 'Bangalore', address: 'Jayanagar 4th Block, Bangalore', rent: 4200, rating: '4.7 (42)', tags: ['Lunch', 'Dinner', 'Monthly Plan'], tint: 'from-emerald-100 to-teal-100' },
    { id: 're-3', name: 'Healthy Plate Student Mess', type: 'MESS', city: 'Pune', address: 'Kothrud Depot Road, Pune', rent: 3500, rating: '4.7 (42)', tags: ['Breakfast', 'Lunch', 'Dinner'], tint: 'from-lime-100 to-emerald-100' },
    { id: 're-4', name: 'Viman Nagar Hostel', type: 'Hostel', city: 'Pune', address: 'Near Phoenix Marketcity, Pune', rent: 7000, rating: '4.7 (42)', tags: ['Wifi', 'Parking', 'Laundry', 'CCTV'], tint: 'from-slate-200 to-blue-100' },
  ]

  const filtered = listings.filter(
    l => (city === 'All Cities' || l.city === city) && (type === 'All Types' || l.type === type) && l.rent <= maxRent,
  )
  const active = listings.find(l => l.id === selectedId)

  return (
    <div className="clone-shell">
      <aside className="clone-sidebar">
        <div>
          <div className="clone-brand mb-4">
            <Home size={16} className="text-[#53d395]" />
            <span>Rent Easy</span>
          </div>
          <div className="grid gap-3 text-xs">
            <label className="grid gap-1 text-slate-300">
              City
              <select className="rounded border border-white/15 bg-white/10 px-2 py-1.5 text-xs text-white" value={city} onChange={e => setCity(e.target.value)}>
                <option className="text-slate-900">All Cities</option>
                <option className="text-slate-900">Siliguri</option>
                <option className="text-slate-900">Bangalore</option>
                <option className="text-slate-900">Pune</option>
              </select>
            </label>
            <label className="grid gap-1 text-slate-300">
              Property Type
              <select className="rounded border border-white/15 bg-white/10 px-2 py-1.5 text-xs text-white" value={type} onChange={e => setType(e.target.value)}>
                <option className="text-slate-900">All Types</option>
                <option className="text-slate-900">PG</option>
                <option className="text-slate-900">MESS</option>
                <option className="text-slate-900">Hostel</option>
              </select>
            </label>
            <label className="grid gap-1 text-slate-300">
              Max Rent: ₹{maxRent.toLocaleString('en-IN')}
              <input type="range" min={3500} max={9000} step={500} value={maxRent} onChange={e => setMaxRent(Number(e.target.value))} />
            </label>
          </div>
        </div>
        <div className="clone-sidebar-foot">
          <span>100% Verified</span>
          <small>Zero Brokerage Marketplace</small>
        </div>
      </aside>

      <div className="clone-main">
        <div className="clone-topbar">
          <span className="text-xs font-semibold text-slate-700">
            {active ? `Browse › ${active.name}` : `Browse Listings · ${filtered.length} verified accommodations`}
          </span>
          <span className="table-status">KYC Verified Owners</span>
        </div>

        <div className="clone-body">
          {!active ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filtered.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden text-left hover:border-[#0f766e] transition-colors flex flex-col"
                  onClick={() => setSelectedId(item.id)}
                >
                  <div className={`h-20 w-full bg-gradient-to-br ${item.tint} p-2.5 flex items-start justify-between`}>
                    <span className="rounded bg-[#0f172a] px-1.5 py-0.5 text-[10px] font-bold text-white">{item.type}</span>
                    <span className="rounded bg-[#0f766e] px-1.5 py-0.5 text-[10px] font-bold text-white">AVAILABLE</span>
                  </div>
                  <div className="p-3 grid gap-1 flex-1">
                    <strong className="text-xs text-slate-900">{item.name}</strong>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1"><MapPin size={11} /> {item.address}</span>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-xs font-bold text-[#0f766e]">₹{item.rent.toLocaleString('en-IN')}<small className="font-normal text-slate-400">/mo</small></span>
                      <span className="text-[11px] text-amber-600 flex items-center gap-0.5"><Star size={11} className="fill-amber-400 text-amber-400" /> {item.rating}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-4 grid gap-3">
              <div className="flex items-center justify-between">
                <button type="button" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f766e]" onClick={() => setSelectedId(null)}>
                  <ArrowLeft size={14} /> Back to listings
                </button>
                <span className="table-status">Available</span>
              </div>
              <div className={`h-28 rounded-lg bg-gradient-to-br ${active.tint} grid place-items-center`}>
                <Home size={26} className="text-slate-600" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-slate-900">{active.name}</h4>
                  <p className="text-xs text-slate-500">{active.address}</p>
                </div>
                <strong className="font-mono text-lg text-[#0f766e]">₹{active.rent.toLocaleString('en-IN')}<small className="text-xs font-normal text-slate-500">/month</small></strong>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {active.tags.map(t => <span key={t} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700">{t}</span>)}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-xs text-slate-600 flex items-center gap-1"><MessageSquare size={14} className="text-[#0f766e]" /> Direct owner contact · Zero brokerage</span>
                <button type="button" className="button button-cobalt" onClick={() => setBooked(active.id)}>
                  <Calendar size={14} /> {booked === active.id ? 'Visit Requested!' : 'Book Visit'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
