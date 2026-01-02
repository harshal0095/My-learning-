
import React, { useState, useEffect, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  Menu, X, Sun, Moon, LayoutDashboard, Type, Mic2,
  GraduationCap, Newspaper, BookOpen, ClipboardCheck,
  Map, Briefcase, BarChart3, ChevronRight, Sparkles
} from 'lucide-react';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Alphabet from './pages/Alphabet';
import Pronunciation from './pages/Pronunciation';
import LevelContent from './pages/LevelContent';
import News from './pages/News';
import Stories from './pages/Stories';
import Words from './pages/Words';
import ExamPrep from './pages/ExamPrep';
import OpportunityCard from './pages/OpportunityCard';
import LifeJob from './pages/LifeJob';
import ProgressTracker from './pages/ProgressTracker';

const SidebarItem = ({ to, icon: Icon, label, subLabel, active }: any) => (
  <Link
    to={to}
    className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all border ${active
      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/20'
      : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
      }`}
  >
    <Icon size={20} className={active ? 'text-white' : 'text-slate-400 dark:text-slate-500'} />
    <div className="text-left">
      <div className="text-sm font-black leading-none uppercase tracking-tight">{label}</div>
      <div className={`text-[9px] font-bold uppercase tracking-widest mt-1 ${active ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'}`}>
        {subLabel}
      </div>
    </div>
  </Link>
);

const AppLayout = ({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', subLabel: 'Overview' },
    { to: '/alphabet', icon: Type, label: 'Alphabet', subLabel: 'Foundation' },
    { to: '/pronunciation', icon: Mic2, label: 'Pronunciation', subLabel: 'Sound System' },
    { to: '/level/a1', icon: GraduationCap, label: 'A1 Level', subLabel: 'Beginner' },
    { to: '/level/a2', icon: GraduationCap, label: 'A2 Level', subLabel: 'Elementary' },
    { to: '/level/b1', icon: GraduationCap, label: 'B1 Level', subLabel: 'Intermediate' },
    { to: '/news', icon: Newspaper, label: 'Daily News', subLabel: 'Reading Practice' },
    { to: '/stories', icon: BookOpen, label: 'Stories & Books', subLabel: 'Literature' },
    { to: '/words', icon: Sparkles, label: 'Words', subLabel: '1000 Daily Words' },
    { to: '/exam-prep', icon: ClipboardCheck, label: 'Exam Prep', subLabel: 'Goethe Training' },
    { to: '/opportunity-card', icon: Map, label: 'Opportunity Card', subLabel: 'Visa Guide' },
    { to: '/life-job', icon: Briefcase, label: 'Life & Jobs', subLabel: 'Real Context' },
    { to: '/progress', icon: BarChart3, label: 'Progress', subLabel: 'My Journey' },
  ];

  useEffect(() => setIsSidebarOpen(false), [location]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col p-6 overflow-y-auto custom-scrollbar">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-slate-900 dark:bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <div className="flex flex-col gap-0.5">
                <div className="w-5 h-1 bg-black/20 rounded-full"></div>
                <div className="w-5 h-1 bg-red-500 rounded-full"></div>
                <div className="w-5 h-1 bg-yellow-400 rounded-full"></div>
              </div>
            </div>
            <h1 className="text-lg md:text-xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">DeutschPath</h1>
          </div>

          <nav className="space-y-1 flex-1">
            {navItems.map((item) => (
              <SidebarItem
                key={item.to}
                {...item}
                active={location.pathname.startsWith(item.to)}
              />
            ))}
          </nav>

          <div className="mt-10 pt-10 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-4 px-4 py-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center font-black text-xs uppercase">RA</div>
              <div className="text-left">
                <div className="text-sm font-black text-slate-900 dark:text-white leading-none">Harshal Panchal</div>
                <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">Personal Learner</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 lg:ml-72 flex flex-col min-h-screen max-w-full overflow-x-hidden">
        <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-12 sticky top-0 z-40">
          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-900 dark:bg-indigo-600 rounded-lg flex lg:hidden items-center justify-center text-white shadow-lg shrink-0">
                <div className="flex flex-col gap-0.5">
                  <div className="w-4 h-0.5 bg-black/20 rounded-full"></div>
                  <div className="w-4 h-0.5 bg-red-500 rounded-full"></div>
                  <div className="w-4 h-0.5 bg-yellow-400 rounded-full"></div>
                </div>
              </div>
              <h1 className="text-base font-black text-slate-900 dark:text-white tracking-tighter uppercase lg:hidden">DP</h1>
              <div className="hidden lg:flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
                DeutschPath – My Personal German Tutor
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 md:p-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all"
            >
              {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
            </button>
            <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 hidden xs:block"></div>
            <Link to="/dashboard" className="w-9 h-9 md:w-10 md:h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all">
              <LayoutDashboard size={18} />
            </Link>
          </div>
        </header>

        <main className="p-4 md:p-8 lg:p-12 max-w-7xl w-full mx-auto flex-1">
          <Suspense fallback={
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <div className="w-12 h-12 border-4 border-indigo-600 dark:border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Loading Module...</p>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/alphabet" element={<Alphabet />} />
              <Route path="/pronunciation" element={<Pronunciation />} />
              <Route path="/level/:levelId" element={<LevelContent />} />
              <Route path="/level/:levelId/:moduleId" element={<LevelContent />} />
              <Route path="/news" element={<News />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/words" element={<Words />} />
              <Route path="/exam-prep" element={<ExamPrep />} />
              <Route path="/opportunity-card" element={<OpportunityCard />} />
              <Route path="/life-job" element={<LifeJob />} />
              <Route path="/progress" element={<ProgressTracker />} />
            </Routes>
          </Suspense>
        </main>
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppLayout theme={theme} toggleTheme={toggleTheme} />
    </Router>
  );
}


