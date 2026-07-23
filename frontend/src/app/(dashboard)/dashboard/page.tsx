export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Good Morning, Jane</h1>
        <p className="text-slate-500 dark:text-slate-400">Here's your wellness overview for today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Today's Mood</h3>
          <div className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
            <span className="text-4xl mr-3">😊</span> Calm & Focused
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">AI Stress Score</h3>
          <div className="text-3xl font-bold text-emerald-500 flex items-center">
            24% <span className="text-sm font-normal text-slate-400 ml-2">Low stress</span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Sleep Quality</h3>
          <div className="text-3xl font-bold text-indigo-500 flex items-center">
            85% <span className="text-sm font-normal text-slate-400 ml-2">7h 20m</span>
          </div>
        </div>
      </div>
    </div>
  );
}
