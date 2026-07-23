'use client';
import { useState } from 'react';
import { CheckCircle2, Circle, Plus } from 'lucide-react';

export default function Habits() {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Drink 2L Water', completed: true },
    { id: 2, name: 'Morning Meditation', completed: false },
    { id: 3, name: 'Read 10 Pages', completed: false },
  ]);

  const toggleHabit = (id: number) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Habits & Sleep</h1>
          <p className="text-slate-500 dark:text-slate-400">Build healthy routines for a better mind.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-all shadow-md">
          <Plus className="w-4 h-4 mr-2" />
          New Habit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Today's Habits</h2>
          <div className="space-y-3">
            {habits.map((habit) => (
              <div 
                key={habit.id}
                onClick={() => toggleHabit(habit.id)}
                className={`flex items-center p-4 rounded-2xl cursor-pointer transition-all border ${habit.completed ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-100 dark:border-indigo-500/20' : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 hover:border-slate-300'}`}
              >
                {habit.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mr-4" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-400 mr-4" />
                )}
                <span className={`font-medium ${habit.completed ? 'text-indigo-900 dark:text-indigo-200 line-through opacity-80' : 'text-slate-700 dark:text-slate-300'}`}>
                  {habit.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-500/10 rounded-full flex items-center justify-center mb-4">
            <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{Math.round((habits.filter(h => h.completed).length / habits.length) * 100)}%</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Daily Goal Progress</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm max-w-xs">You're doing great! Complete your remaining habits to maintain your streak.</p>
        </div>
      </div>
    </div>
  );
}
