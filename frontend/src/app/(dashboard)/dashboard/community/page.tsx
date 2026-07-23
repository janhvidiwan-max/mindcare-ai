'use client';
import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';

const mockPosts = [
  { id: 1, author: 'Anonymous', content: 'Just had my first therapy session today. It was scary but I feel a weight lifted off my shoulders. Highly recommend reaching out for help.', likes: 24, comments: 5, time: '2h ago' },
  { id: 2, author: 'Anonymous', content: 'Struggling with burnout at work. How do you guys manage to disconnect when working from home?', likes: 12, comments: 8, time: '5h ago' },
  { id: 3, author: 'Anonymous', content: 'Completed a 7-day meditation streak! The MindCare AI guided sessions are amazing.', likes: 45, comments: 2, time: '1d ago' },
];

export default function Community() {
  const [post, setPost] = useState('');

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Community Support</h1>
        <p className="text-slate-500 dark:text-slate-400">A safe, anonymous space to share your journey and support others.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <textarea 
          placeholder="Share your thoughts anonymously..."
          value={post}
          onChange={(e) => setPost(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-950 px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none min-h-[100px] text-slate-900 dark:text-white"
        />
        <div className="flex justify-between items-center mt-4">
          <span className="text-xs font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
            Posting Anonymously
          </span>
          <button 
            disabled={!post.trim()}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-md disabled:opacity-50"
          >
            Post
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {mockPosts.map((p) => (
          <div key={p.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-200 to-indigo-100 flex items-center justify-center">
                  <span className="text-xl">👻</span>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">{p.author}</h4>
                  <p className="text-xs text-slate-500">{p.time}</p>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-slate-700 dark:text-slate-300 mb-6">{p.content}</p>
            
            <div className="flex items-center space-x-6 border-t border-slate-100 dark:border-slate-800 pt-4">
              <button className="flex items-center text-slate-500 hover:text-rose-500 transition-colors">
                <Heart className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">{p.likes}</span>
              </button>
              <button className="flex items-center text-slate-500 hover:text-indigo-500 transition-colors">
                <MessageCircle className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">{p.comments}</span>
              </button>
              <button className="flex items-center text-slate-500 hover:text-indigo-500 transition-colors">
                <Share2 className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
