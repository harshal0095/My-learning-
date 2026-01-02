
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Play, Flame, Target, BookOpen, Clock,
  ChevronRight, Award, GraduationCap, Newspaper, Map,
  Sparkles, CheckCircle2, RefreshCcw
} from 'lucide-react';
import {
  getProgress,
  calculateStreak,
  getLevelStats,
  getLastActivity,
  resetProgress,
  ProgressState
} from '../progressStore';
import { LanguageLevel } from '../types';

const StatCard = ({ icon: Icon, value, label, color, bg }: any) => (
  <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl dark:hover:shadow-indigo-500/10 hover:-translate-y-1">
    <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl flex items-center justify-center mb-4 lg:mb-6 ${bg} ${color}`}>
      <Icon size={20} className="lg:w-6 lg:h-6" />
    </div>
    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">{value}</div>
    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{label}</div>
  </div>
);

const ProgressBar = ({ label, percentage, color }: any) => (
  <div className="space-y-3 text-left">
    <div className="flex justify-between items-end">
      <div className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">{label}</div>
      <div className="text-xs font-black text-indigo-600 dark:text-indigo-400">{percentage}%</div>
    </div>
    <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
      <div
        className={`h-full transition-all duration-1000 ease-out ${color}`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
);

export default function Dashboard() {
  const [data, setData] = useState<ProgressState>(getProgress());
  const [isConfirmingReset, setIsConfirmingReset] = useState(false);

  useEffect(() => {
    const handleUpdate = () => setData(getProgress());
    window.addEventListener('progressUpdate', handleUpdate);
    return () => window.removeEventListener('progressUpdate', handleUpdate);
  }, []);

  const handleReset = () => {
    resetProgress();
    setIsConfirmingReset(false);
  };

  const streak = calculateStreak(data.activities);
  const a1Stats = getLevelStats(LanguageLevel.A1);
  const foundationStats = getLevelStats('Foundation');
  const itemsStudied = new Set(data.activities.map(a => a.id)).size;
  const totalMinutes = data.activities.reduce((acc, curr) => acc + curr.duration, 0);
  const lastActivity = getLastActivity(data.activities);

  const timeDisplay = totalMinutes < 60 ? `${totalMinutes}m` : `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`;

  return (
    <div className="animate-in fade-in duration-1000">
      <header className="mb-8 lg:mb-12 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="text-left">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black text-[10px] uppercase tracking-[0.3em] mb-4">
            <Sparkles size={14} /> Personalized Learning Engine
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-2 leading-tight uppercase">
            Hallo, Harshal
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-base lg:text-lg max-w-lg">
            "Sprechen Sie Deutsch?" – Today, you're <span className="text-slate-900 dark:text-indigo-300 font-bold underline decoration-indigo-300 dark:decoration-indigo-500 underline-offset-4">{a1Stats.percentage}% closer</span> to saying Yes.
          </p>
        </div>

        <div className="flex flex-col gap-3 items-start">
          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-2 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="px-6 py-3 bg-indigo-600 dark:bg-indigo-700 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-indigo-500/20">
              Student Tier: A1
            </div>
          </div>

          <div className="relative">
            {!isConfirmingReset ? (
              <button
                onClick={() => setIsConfirmingReset(true)}
                className="flex items-center gap-2 px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-2xl transition-all border border-transparent hover:border-red-100 dark:hover:border-red-900/50"
              >
                <RefreshCcw size={12} /> Reset My Journey
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-red-50 dark:bg-red-950/30 p-2 rounded-2xl border border-red-100 dark:border-red-900/50 animate-in zoom-in duration-200">
                <span className="text-[9px] font-black text-red-600 dark:text-red-400 uppercase tracking-widest px-2">Kripaya confirm karein?</span>
                <button onClick={handleReset} className="px-3 py-1.5 bg-red-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-red-700">Haan</button>
                <button onClick={() => setIsConfirmingReset(false)} className="px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-widest border border-slate-200 dark:border-slate-700">Nahi</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
        <StatCard icon={Flame} value={streak} label="Day Streak" color="text-orange-600 dark:text-orange-400" bg="bg-orange-50 dark:bg-orange-950/30" />
        <StatCard icon={Target} value={`${a1Stats.percentage}%`} label="A1 Progress" color="text-emerald-600 dark:text-emerald-400" bg="bg-emerald-50 dark:bg-emerald-950/30" />
        <StatCard icon={BookOpen} value={itemsStudied} label="Modules Hit" color="text-indigo-600 dark:text-indigo-400" bg="bg-indigo-50 dark:bg-indigo-950/30" />
        <StatCard icon={Clock} value={timeDisplay} label="Total Time" color="text-blue-600 dark:text-blue-400" bg="bg-blue-50 dark:bg-blue-950/30" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-900 dark:bg-slate-900 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden group border border-slate-800">
            <div className="relative z-10 max-w-md text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-6 lg:mb-10 border border-indigo-500/30">
                <Play size={10} fill="currentColor" /> {lastActivity ? 'Resume Learning' : 'Orientation'}
              </span>
              <h2 className="text-3xl lg:text-5xl font-black mb-4 lg:mb-6 tracking-tighter uppercase">
                {lastActivity ? `${lastActivity.id} Module` : 'Alphabet Course'}
              </h2>
              <p className="text-slate-400 text-base lg:text-lg font-medium mb-8 lg:mb-12 leading-relaxed">
                {lastActivity
                  ? "Pick up right where you left off. Small daily steps lead to B1 fluency and your Opportunity Card goals."
                  : "Start with the foundation. Learn every letter from A to Z with professional Hindi guides."}
              </p>

              <Link to={lastActivity ? (lastActivity.type === 'alphabet' ? '/alphabet' : `/level/${lastActivity.level.toLowerCase()}/${lastActivity.type}`) : '/alphabet'} className="px-8 sm:px-10 lg:px-12 py-4 sm:py-5 bg-white dark:bg-indigo-600 text-slate-900 dark:text-white rounded-2xl lg:rounded-3xl font-black text-sm sm:text-base lg:text-lg flex items-center justify-center gap-4 hover:bg-indigo-50 dark:hover:bg-indigo-500 transition-all w-full sm:w-fit shadow-2xl hover:scale-105 active:scale-95">
                {lastActivity ? 'Continue Learning' : 'Get Started'} <ChevronRight size={20} />
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-full h-full pointer-events-none overflow-hidden">
              <div className="absolute -top-20 -right-20 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] bg-indigo-600/20 dark:bg-indigo-500/10 blur-[100px] sm:blur-[150px] rounded-full group-hover:bg-indigo-600/30 transition-all duration-1000"></div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-1">
            <div className="p-6 lg:p-10 flex items-center justify-between">
              <div className="text-left">
                <h3 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Recent Activity</h3>
                <p className="text-slate-400 dark:text-slate-500 text-xs lg:text-sm font-medium">Your most recent learning interactions.</p>
              </div>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800 px-2 lg:px-4 pb-4">
              {data.activities.length > 0 ? data.activities.slice(-5).reverse().map((item, i) => (
                <Link key={i} to={item.type === 'alphabet' ? '/alphabet' : `/level/${item.level.toLowerCase()}/${item.type}`} className="p-4 lg:p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all rounded-2xl lg:rounded-3xl group">
                  <div className="flex items-center gap-4 lg:gap-6">
                    <div className="w-10 h-10 lg:w-14 lg:h-14 bg-slate-50 dark:bg-slate-800 rounded-xl lg:rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner shrink-0">
                      {item.type === 'news' ? <Newspaper size={20} className="lg:w-6 lg:h-6" /> : item.type === 'alphabet' ? <Target size={20} className="lg:w-6 lg:h-6" /> : <BookOpen size={20} className="lg:w-6 lg:h-6" />}
                    </div>
                    <div className="text-left">
                      <div className="text-base lg:text-lg font-black text-slate-900 dark:text-white capitalize tracking-tight">{item.id} {item.type}</div>
                      <div className="text-[9px] lg:text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] flex items-center gap-2">
                        {item.level} <span className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800"></span> {new Date(item.timestamp).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 dark:text-slate-700 group-hover:text-indigo-600 transition-all" />
                </Link>
              )) : (
                <div className="py-12 lg:py-24 text-center text-slate-400 font-medium text-sm">No activity logged yet.</div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className={`rounded-3xl p-8 lg:p-10 text-center transition-all duration-1000 border border-slate-200 dark:border-slate-800 ${foundationStats.percentage === 100 ? 'bg-emerald-600 text-white shadow-2xl dark:bg-emerald-700' : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'}`}>
            <div className={`w-20 h-20 lg:w-24 lg:h-24 rounded-2xl lg:rounded-3xl flex items-center justify-center mx-auto mb-6 lg:mb-8 shadow-xl transition-all ${foundationStats.percentage === 100 ? 'bg-white/20' : 'bg-slate-50 dark:bg-slate-800 text-slate-300 dark:text-slate-600'}`}>
              <Award size={40} className={`lg:w-12 lg:h-12 ${foundationStats.percentage === 100 ? 'text-white' : 'text-slate-300 dark:text-slate-600'}`} />
            </div>
            <h3 className="text-2xl lg:text-3xl font-black mb-3 tracking-tighter uppercase text-center">Alphabet Master</h3>
            <p className={`text-xs lg:text-sm font-medium mb-8 lg:mb-10 leading-relaxed px-4 ${foundationStats.percentage === 100 ? 'text-emerald-100' : 'text-slate-400 dark:text-slate-500'}`}>
              {foundationStats.percentage === 100 ? "Unglaublich!" : `Master foundation letters to unlock.`}
            </p>
            <ProgressBar label="Mastery Status" percentage={foundationStats.percentage} color={foundationStats.percentage === 100 ? 'bg-white' : 'bg-indigo-600 dark:bg-indigo-500'} />
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 lg:p-10 text-white overflow-hidden relative text-left border border-slate-800">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-6 lg:mb-8 flex items-center gap-2">
              <Map size={16} /> Visa Points Potential
            </h4>
            <p className="text-slate-300 font-medium text-base lg:text-lg leading-snug mb-8 relative z-10">
              Current German proficiency adds <span className="text-white font-black underline decoration-indigo-500 underline-offset-8">{a1Stats.percentage >= 100 ? '1 Point' : '0 Points'}</span> to your Chancekarte.
            </p>
            <ProgressBar label="Points Goal (B1 = 3pts)" percentage={a1Stats.percentage} color="bg-indigo-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
