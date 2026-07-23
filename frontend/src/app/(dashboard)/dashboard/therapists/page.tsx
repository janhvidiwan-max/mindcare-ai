'use client';
import { Calendar, Video, Star, Clock } from 'lucide-react';

const mockTherapists = [
  { id: 1, name: 'Dr. Sarah Jenkins', specialty: 'Anxiety & Depression', rating: 4.9, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', available: 'Today' },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Cognitive Behavioral Therapy', rating: 4.8, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', available: 'Tomorrow' },
  { id: 3, name: 'Dr. Emily Carter', specialty: 'Relationship Counseling', rating: 5.0, image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', available: 'Wed, Oct 24' },
];

export default function TherapistPortal() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Find a Therapist</h1>
          <p className="text-slate-500 dark:text-slate-400">Connect with certified professionals for personalized care.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTherapists.map((t) => (
          <div key={t.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow cursor-pointer">
            <div className="h-48 bg-slate-200 relative">
              <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center shadow-sm">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500 mr-1" />
                <span className="text-xs font-bold text-slate-900">{t.rating}</span>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{t.name}</h3>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-4">{t.specialty}</p>
              
              <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6 mt-auto">
                <Clock className="w-4 h-4 mr-2" />
                Next available: {t.available}
              </div>
              
              <div className="flex gap-3">
                <button className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-medium rounded-xl transition-colors flex justify-center items-center">
                  <Video className="w-4 h-4 mr-2" />
                  Intro
                </button>
                <button className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-md shadow-indigo-500/20 flex justify-center items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
