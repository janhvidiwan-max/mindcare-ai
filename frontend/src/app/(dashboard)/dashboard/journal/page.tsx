'use client';
import { useState } from 'react';
import { Book, Send, Sparkles, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Journal() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    // Mock API Call delay
    setTimeout(() => {
      setAnalysis({
        sentiment: 'Positive',
        emotion: 'Reflective',
        stressDetected: false,
        keywords: ['growth', 'learning', 'mindfulness']
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">AI Journal</h1>
          <p className="text-slate-500 dark:text-slate-400">Reflect on your day. Our AI will help you understand your emotional patterns.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <input
            type="text"
            placeholder="Give your entry a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-2xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 text-slate-900 dark:text-white mb-4 placeholder:text-slate-300 dark:placeholder:text-slate-700"
          />
          <textarea
            placeholder="Start typing your thoughts here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1 w-full bg-transparent border-none focus:outline-none focus:ring-0 text-slate-700 dark:text-slate-300 resize-none min-h-[400px]"
          />
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <button 
              onClick={handleSave}
              disabled={isAnalyzing || !content}
              className="flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-md disabled:opacity-50"
            >
              {isAnalyzing ? (
                <span className="flex items-center"><Sparkles className="w-5 h-5 mr-2 animate-pulse" /> Analyzing...</span>
              ) : (
                <span className="flex items-center"><Send className="w-5 h-5 mr-2" /> Save & Analyze</span>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-3xl border border-indigo-100 dark:border-indigo-800/30">
            <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-200 flex items-center mb-4">
              <Brain className="w-5 h-5 mr-2" />
              AI Insights
            </h3>
            {analysis ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div>
                  <span className="text-sm text-indigo-600/70 dark:text-indigo-400/70 block mb-1">Detected Emotion</span>
                  <span className="font-medium text-indigo-900 dark:text-indigo-200 text-lg">{analysis.emotion}</span>
                </div>
                <div>
                  <span className="text-sm text-indigo-600/70 dark:text-indigo-400/70 block mb-1">Sentiment</span>
                  <span className="font-medium text-indigo-900 dark:text-indigo-200 text-lg">{analysis.sentiment}</span>
                </div>
                <div>
                  <span className="text-sm text-indigo-600/70 dark:text-indigo-400/70 block mb-1">Key Themes</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {analysis.keywords.map((kw: string) => (
                      <span key={kw} className="px-3 py-1 bg-white/60 dark:bg-slate-950/40 rounded-full text-xs font-medium text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="text-indigo-600/60 dark:text-indigo-400/60 text-sm text-center py-8">
                Write your entry and click "Save & Analyze" to reveal AI insights about your emotional state.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
