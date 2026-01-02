import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe,
  TrendingUp,
  Map,
  Sparkles,
  Newspaper,
  BookOpen,
  Type
} from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-500">

      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-12 pb-16 sm:pt-24 sm:pb-28 lg:pt-40 lg:pb-52 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-slate-900 dark:bg-indigo-600 text-white text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-6 sm:mb-8">
            <Sparkles size={12} className="text-yellow-400" />
            Your Personal AI German Tutor
          </div>

          <h1 className="text-3xl sm:text-6xl lg:text-8xl font-black text-slate-900 dark:text-white leading-[1.1] sm:leading-[0.9] mb-6 sm:mb-8 tracking-tighter">
            Main German Alphabet se <br className="hidden sm:block" />
            <span className="text-indigo-600 dark:text-indigo-400">B1 tak sikhoonga</span>
          </h1>

          <p className="text-sm sm:text-lg lg:text-xl text-slate-500 dark:text-slate-400 mb-8 sm:mb-14 max-w-2xl mx-auto leading-relaxed">
            Daily thoda-thoda, line-by-line Hindi explanations ke saath.{" "}
            <span className="font-bold text-slate-900 dark:text-indigo-300">
              Opportunity Card
            </span>{" "}
            aur career ke liye taiyaar hoiye.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <Link
              to="/alphabet"
              className="flex items-center justify-center gap-3 px-8 py-4 sm:px-10 sm:py-5 bg-slate-900 dark:bg-indigo-600 text-white rounded-2xl font-black hover:scale-105 transition text-sm sm:text-base"
            >
              Start from Alphabet
              <ArrowRight size={18} className="sm:w-6 sm:h-6" />
            </Link>

            <Link
              to="/opportunity-card"
              className="flex items-center justify-center gap-3 px-8 py-4 sm:px-10 sm:py-5 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-black text-sm sm:text-base"
            >
              Points Guide
              <Map size={18} className="text-indigo-600 sm:w-6 sm:h-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= MODULES ================= */}
      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">

          {/* News */}
          <Link to="/news" className="flex flex-col p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group">
            <Newspaper size={24} className="text-blue-500 mb-4 sm:mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg sm:text-xl font-black mb-2 dark:text-white uppercase tracking-tight">Daily News</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium break-words">German news with Hindi meaning & pronunciation.</p>
          </Link>

          {/* Stories */}
          <Link to="/stories" className="flex flex-col p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group">
            <BookOpen size={24} className="text-emerald-500 mb-4 sm:mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg sm:text-xl font-black mb-2 dark:text-white uppercase tracking-tight">Stories</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium break-words">Fun stories that train real thinking.</p>
          </Link>

          {/* Alphabet */}
          <Link to="/alphabet" className="flex flex-col p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group">
            <Type size={24} className="text-amber-500 mb-4 sm:mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg sm:text-xl font-black mb-2 dark:text-white uppercase tracking-tight">Alphabet</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium break-words">A to Z German foundations in Hindi.</p>
          </Link>

          {/* Progress */}
          <Link to="/dashboard" className="flex flex-col p-6 sm:p-8 bg-slate-900 dark:bg-indigo-600 rounded-3xl border border-transparent hover:shadow-xl transition-all group text-white">
            <TrendingUp size={24} className="text-indigo-400 dark:text-white mb-4 sm:mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg sm:text-xl font-black mb-2 uppercase tracking-tight">My Progress</h3>
            <p className="text-slate-400 dark:text-indigo-100 text-xs sm:text-sm font-medium break-words">Track consistency & growth.</p>
          </Link>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 sm:py-20 lg:py-32 text-center px-4">
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black mb-8 sm:mb-10 dark:text-white tracking-tight leading-tight">
          Abhi shuru karein.
        </h2>

        <Link
          to="/alphabet"
          className="inline-flex items-center gap-3 sm:gap-4 px-8 py-4 sm:px-14 sm:py-7 bg-indigo-600 text-white rounded-full font-black hover:scale-105 transition text-sm sm:text-base"
        >
          Start My First Lesson
          <ArrowRight size={20} className="sm:w-7 sm:h-7" />
        </Link>
      </section>
    </div>
  );
};

export default Home;
