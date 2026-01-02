
import React from 'react';
import { BarChart3, TrendingUp, Calendar, Trophy, CheckCircle2 } from 'lucide-react';

export default function ProgressTracker() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-8 md:mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4">
          Learning Metrics
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 uppercase leading-tight">My Progress <br/><span className="text-indigo-600 dark:text-indigo-400">Tracker</span></h1>
        <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed break-words">
          अपनी मेहनत का हिसाब रखें। यहाँ आप देख सकते हैं कि आपने अब तक कितना सीखा है।
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm col-span-1 lg:col-span-2 text-left">
           <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
              <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                <BarChart3 className="text-indigo-600 dark:text-indigo-400" /> Mastery Overview
              </h3>
              <select className="text-xs font-bold border-none bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded-xl focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/50 outline-none w-full sm:w-auto">
                 <option>All Time</option>
                 <option>This Month</option>
              </select>
           </div>
           
           <div className="space-y-6 md:space-y-8">
              {[
                { label: "Alphabet", value: 100, color: "bg-slate-700 dark:bg-slate-600" },
                { label: "A1 Level", value: 45, color: "bg-emerald-500" },
                { label: "A2 Level", value: 10, color: "bg-blue-500" },
                { label: "B1 Level", value: 2, color: "bg-indigo-600" },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">{item.label}</span>
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500">{item.value}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} transition-all duration-1000`} style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
           </div>
        </div>

        <div className="bg-slate-900 dark:bg-indigo-900/20 p-6 md:p-8 rounded-3xl text-white flex flex-col justify-between border border-slate-800 text-left">
           <div>
              <h3 className="text-xl font-black mb-6">Streaks & Hits</h3>
              <div className="space-y-6">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-indigo-500 dark:bg-indigo-600 rounded-xl flex items-center justify-center">
                     <Calendar size={20} />
                   </div>
                   <div>
                     <div className="text-lg font-black">12 Days</div>
                     <div className="text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500">Current Streak</div>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-emerald-500 dark:bg-emerald-600 rounded-xl flex items-center justify-center">
                     <TrendingUp size={20} />
                   </div>
                   <div>
                     <div className="text-lg font-black">8.4 / 10</div>
                     <div className="text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500">Avg Quiz Score</div>
                   </div>
                 </div>
              </div>
           </div>
           <div className="mt-12 text-center relative">
              <div className="absolute inset-0 bg-indigo-600/20 dark:bg-indigo-400/10 blur-2xl rounded-full"></div>
              <Trophy size={48} className="mx-auto text-yellow-400 relative z-10" />
              <p className="text-[10px] text-slate-500 dark:text-indigo-300/50 mt-4 font-black tracking-[0.2em] uppercase relative z-10">Next Milestone: A1 Midpoint</p>
           </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm text-left">
         <h3 className="text-xl font-black text-slate-900 dark:text-white mb-8 uppercase tracking-tight">Recent Achievements</h3>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Pronunciation Pro", desc: "Practiced 50 phrases", date: "Today" },
              { label: "Word Master", desc: "Learned 100 nouns", date: "Yesterday" },
              { label: "Story Reader", desc: "Finished first A1 story", date: "2 days ago" },
              { label: "Alphabet King", desc: "A-Z Mastery reached", date: "5 days ago" },
            ].map((ach, i) => (
              <div key={i} className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center group hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-100 dark:hover:border-indigo-800 transition-all">
                <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm mb-4 group-hover:scale-110 transition-transform">
                  <CheckCircle2 size={24} />
                </div>
                <div className="text-sm font-black text-slate-900 dark:text-white mb-1">{ach.label}</div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mb-3">{ach.desc}</p>
                <span className="text-[8px] font-black uppercase tracking-widest text-indigo-400 dark:text-indigo-500">{ach.date}</span>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
