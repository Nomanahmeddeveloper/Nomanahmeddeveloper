import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  Code2, 
  Lightbulb, 
  Rocket, 
  Menu, 
  X,
  Github,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { JS_COURSE_DATA, Topic } from './courseData';
import { cn } from './lib/utils';

export default function App() {
  const [activeTopicId, setActiveTopicId] = useState<string>(JS_COURSE_DATA[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'js' | 'html' | 'css'>('js');

  const activeTopic = JS_COURSE_DATA.find(t => t.id === activeTopicId) || JS_COURSE_DATA[0];

  useEffect(() => {
    const saved = localStorage.getItem('js-course-progress');
    if (saved) {
      setCompletedTopics(JSON.parse(saved));
    }
  }, []);

  const toggleComplete = (id: string) => {
    const updated = completedTopics.includes(id)
      ? completedTopics.filter(t => t !== id)
      : [...completedTopics, id];
    setCompletedTopics(updated);
    localStorage.setItem('js-course-progress', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-2">
            <div className="bg-yellow-400 p-1.5 rounded-lg">
              <Code2 className="text-slate-900" size={24} />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight">JS Course Urdu</h1>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Master JavaScript in Urdu</p>
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs font-semibold text-slate-600">Progress</span>
            <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1">
              <div 
                className="h-full bg-yellow-400 transition-all duration-500" 
                style={{ width: `${(completedTopics.length / JS_COURSE_DATA.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <Github size={20} />
          </a>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 pt-16 lg:pt-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="h-full overflow-y-auto p-4 space-y-1">
            <div className="px-3 py-2 mb-2">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Course Modules</h2>
            </div>
            {JS_COURSE_DATA.map((topic) => (
              <button
                key={topic.id}
                onClick={() => {
                  setActiveTopicId(topic.id);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                  activeTopicId === topic.id 
                    ? "bg-yellow-50 text-yellow-700 shadow-sm ring-1 ring-yellow-200" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                    activeTopicId === topic.id ? "bg-yellow-400 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                  )}>
                    {completedTopics.includes(topic.id) ? <CheckCircle2 size={16} /> : <BookOpen size={16} />}
                  </div>
                  <span className="text-left">{topic.title}</span>
                </div>
                <ChevronRight size={14} className={cn(
                  "transition-transform",
                  activeTopicId === topic.id ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:opacity-50"
                )} />
              </button>
            ))}
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50">
          <div className="max-w-4xl mx-auto p-6 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTopicId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {/* Topic Header */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full uppercase tracking-wider">
                      Module {JS_COURSE_DATA.findIndex(t => t.id === activeTopicId) + 1}
                    </span>
                    {completedTopics.includes(activeTopicId) && (
                      <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                        <CheckCircle2 size={14} /> Completed
                      </span>
                    )}
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                      {activeTopic.title}
                    </h2>
                    <p className="text-xl lg:text-2xl font-medium text-slate-600 urdu-text leading-relaxed">
                      {activeTopic.urduTitle}
                    </p>
                  </div>
                </div>

                {/* Description Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Overview</h3>
                    <p className="text-slate-700 leading-relaxed mb-4">{activeTopic.description}</p>
                    <p className="text-lg text-slate-800 urdu-text leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                      {activeTopic.urduDescription}
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Key Details</h3>
                    <ul className="space-y-4">
                      {activeTopic.details.map((detail, idx) => (
                        <li key={idx} className="flex flex-col gap-1">
                          <span className="text-sm text-slate-600 font-medium">• {detail.point}</span>
                          <span className="text-base text-slate-800 urdu-text pr-4 border-r-2 border-yellow-200">{detail.urduPoint}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Code Example */}
                <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl">
                  <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 ml-2">example.js</span>
                    </div>
                    <button 
                      onClick={() => navigator.clipboard.writeText(activeTopic.codeExample)}
                      className="text-[10px] font-bold text-slate-400 hover:text-white uppercase tracking-widest transition-colors"
                    >
                      Copy Code
                    </button>
                  </div>
                  <div className="p-6 overflow-x-auto">
                    <pre className="font-mono text-sm lg:text-base text-yellow-100 leading-relaxed">
                      <code>{activeTopic.codeExample}</code>
                    </pre>
                  </div>
                </div>

                {/* Usage & Real World */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                    <div className="flex items-center gap-2 mb-4 text-indigo-700">
                      <Lightbulb size={20} />
                      <h3 className="font-bold uppercase tracking-wider text-xs">Where to use?</h3>
                    </div>
                    <p className="text-slate-700 text-sm mb-3">{activeTopic.whereToUse}</p>
                    <p className="text-base text-slate-800 urdu-text font-medium">{activeTopic.urduWhereToUse}</p>
                  </div>

                  <button 
                    onClick={() => {
                      setShowProjectModal(true);
                      setActiveTab('js');
                    }}
                    className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 text-left hover:shadow-lg hover:shadow-emerald-100 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-emerald-700">
                        <Rocket size={20} />
                        <h3 className="font-bold uppercase tracking-wider text-xs">Real World Project</h3>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">View Code</span>
                    </div>
                    <p className="text-slate-700 text-sm mb-3">{activeTopic.realWorldExample}</p>
                    <p className="text-base text-slate-800 urdu-text font-medium">{activeTopic.urduRealWorldExample}</p>
                  </button>
                </div>

                {/* Actions */}
                <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={() => toggleComplete(activeTopicId)}
                    className={cn(
                      "w-full sm:w-auto px-8 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2",
                      completedTopics.includes(activeTopicId)
                        ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                        : "bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-200"
                    )}
                  >
                    {completedTopics.includes(activeTopicId) ? (
                      <>
                        <CheckCircle2 size={20} />
                        Mark as Incomplete
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={20} />
                        Mark as Completed
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    {JS_COURSE_DATA.indexOf(activeTopic) > 0 && (
                      <button
                        onClick={() => setActiveTopicId(JS_COURSE_DATA[JS_COURSE_DATA.indexOf(activeTopic) - 1].id)}
                        className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
                      >
                        Previous
                      </button>
                    )}
                    {JS_COURSE_DATA.indexOf(activeTopic) < JS_COURSE_DATA.length - 1 && (
                      <button
                        onClick={() => setActiveTopicId(JS_COURSE_DATA[JS_COURSE_DATA.indexOf(activeTopic) + 1].id)}
                        className="px-6 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        Next Module
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 px-6 py-4 text-center">
        <p className="text-xs text-slate-400 font-medium">
          &copy; 2026 JavaScript Course in Urdu. Built for learning.
        </p>
      </footer>

      {/* Project Modal */}
      <AnimatePresence>
        {showProjectModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProjectModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Project: {activeTopic.title}</h3>
                    <p className="text-xs text-slate-500 font-medium">Real-world implementation guide</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowProjectModal(false)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Tabs */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Project Files</h4>
                    <div className="flex bg-slate-100 p-1 rounded-lg">
                      <button 
                        onClick={() => setActiveTab('js')}
                        className={cn(
                          "px-3 py-1 text-[10px] font-bold rounded-md transition-all",
                          activeTab === 'js' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                        )}
                      >
                        JS
                      </button>
                      {activeTopic.htmlCode && (
                        <button 
                          onClick={() => setActiveTab('html')}
                          className={cn(
                            "px-3 py-1 text-[10px] font-bold rounded-md transition-all",
                            activeTab === 'html' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                          )}
                        >
                          HTML
                        </button>
                      )}
                      {activeTopic.cssCode && (
                        <button 
                          onClick={() => setActiveTab('css')}
                          className={cn(
                            "px-3 py-1 text-[10px] font-bold rounded-md transition-all",
                            activeTab === 'css' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                          )}
                        >
                          CSS
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-2xl p-6 overflow-x-auto min-h-[200px]">
                    <pre className="font-mono text-sm leading-relaxed">
                      <code className={cn(
                        activeTab === 'js' ? "text-emerald-400" : 
                        activeTab === 'html' ? "text-orange-400" : "text-pink-400"
                      )}>
                        {activeTab === 'js' ? activeTopic.projectCode : 
                         activeTab === 'html' ? activeTopic.htmlCode : activeTopic.cssCode}
                      </code>
                    </pre>
                  </div>
                </div>

                {/* Explanation */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">How it works (Urdu)</h4>
                  <div className="space-y-3">
                    {activeTopic.urduProjectExplanation.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-sm font-bold text-slate-400 shrink-0">
                          {idx + 1}
                        </div>
                        <p className="text-slate-800 urdu-text text-lg leading-relaxed pt-0.5">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={() => setShowProjectModal(false)}
                  className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
