'use client';
import { Users, Shield, Activity, FileText } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
          <Shield className="w-8 h-8 mr-3 text-indigo-500" />
          Admin Dashboard
        </h1>
        <p className="text-slate-500 dark:text-slate-400">System overview and platform management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center text-slate-500 mb-2">
            <Users className="w-5 h-5 mr-2" /> Total Users
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white">12,450</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center text-slate-500 mb-2">
            <Activity className="w-5 h-5 mr-2" /> Active Sessions
          </div>
          <div className="text-3xl font-bold text-emerald-500">842</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center text-slate-500 mb-2">
            <FileText className="w-5 h-5 mr-2" /> AI Journals Analyzed
          </div>
          <div className="text-3xl font-bold text-indigo-500">45k+</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center text-slate-500 mb-2">
            <Shield className="w-5 h-5 mr-2" /> System Health
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white">99.9%</div>
        </div>
      </div>
    </div>
  );
}
