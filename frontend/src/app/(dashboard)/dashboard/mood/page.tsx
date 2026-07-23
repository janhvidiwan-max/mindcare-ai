'use client';
import { useState } from 'react';
import { Smile, Frown, Meh, AlertCircle, Heart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: 'Mon', mood: 3, stress: 5 },
  { name: 'Tue', mood: 4, stress: 4 },
  { name: 'Wed', mood: 2, stress: 8 },
  { name: 'Thu', mood: 5, stress: 2 },
  { name: 'Fri', mood: 4, stress: 3 },
  { name: 'Sat', mood: 5, stress: 1 },
  { name: 'Sun', mood: 4, stress: 2 },
];

export default function MoodTracking() {
  const [mood, setMood] = useState(3);
  const [stress, setStress] = useState(5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Mood Tracking</h1>
        <p className="text-slate-500 dark:text-slate-400">Log how you're feeling and analyze trends over time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Check-in Form */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Daily Check-in</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">How are you feeling?</label>
              <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button 
                    key={val}
                    onClick={() => setMood(val)}
                    className={`p-3 rounded-full transition-all ${mood === val ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-110' : 'bg-white dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
                  >
                    {val === 1 && <AlertCircle className="w-6 h-6" />}
                    {val === 2 && <Frown className="w-6 h-6" />}
                    {val === 3 && <Meh className="w-6 h-6" />}
                    {val === 4 && <Smile className="w-6 h-6" />}
                    {val === 5 && <Heart className="w-6 h-6" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">Stress Level ({stress}/10)</label>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={stress} 
                onChange={(e) => setStress(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Notes</label>
              <textarea 
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-slate-900 dark:text-white resize-none"
                rows={3}
                placeholder="What's on your mind?"
              />
            </div>

            <button className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-lg shadow-indigo-500/30">
              Save Entry
            </button>
          </div>
        </div>

        {/* Analytics */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Weekly Trends</h2>
          
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="mood" stroke="#4f46e5" fillOpacity={1} fill="url(#colorMood)" strokeWidth={3} />
                <Area type="monotone" dataKey="stress" stroke="#ef4444" fillOpacity={1} fill="url(#colorStress)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
