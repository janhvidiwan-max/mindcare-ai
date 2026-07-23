'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Smile, BookHeart, MessageSquare, Activity, Settings, LogOut, Moon, Users, Shield, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

const menuItems = [
  { name: 'Dashboard', icon: Home, path: '/dashboard' },
  { name: 'Mood Tracking', icon: Smile, path: '/dashboard/mood' },
  { name: 'AI Journal', icon: BookHeart, path: '/dashboard/journal' },
  { name: 'AI Companion', icon: MessageSquare, path: '/dashboard/chat' },
  { name: 'Habits & Sleep', icon: Moon, path: '/dashboard/habits' },
  { name: 'Therapists', icon: Stethoscope, path: '/dashboard/therapists' },
  { name: 'Community', icon: Users, path: '/dashboard/community' },
  { name: 'Admin', icon: Shield, path: '/dashboard/admin' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-xl hidden md:flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span className="text-xl font-bold text-slate-900 dark:text-white">MindCare</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <p className="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Menu</p>
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link key={item.name} href={item.path} className="block relative">
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <div className={`relative flex items-center px-3 py-2.5 rounded-xl transition-colors ${isActive ? 'text-indigo-600 dark:text-indigo-400 font-medium' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'}`}>
                <item.icon className={`h-5 w-5 mr-3 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                {item.name}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <Link href="/settings" className="flex items-center px-3 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors">
          <Settings className="h-5 w-5 mr-3 text-slate-400" />
          Settings
        </Link>
        <button className="w-full mt-1 flex items-center px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-colors">
          <LogOut className="h-5 w-5 mr-3" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
