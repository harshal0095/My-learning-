
import React, { useState } from 'react';
import { useParams, Routes, Route, Link, useLocation } from 'react-router-dom';
import { BookOpen, Languages, Mic, Headset, FileText, PenTool, ClipboardCheck, ChevronRight, Layout, Type } from 'lucide-react';
import { MODULE_ICONS } from '../constants';
import GrammarView from './level-modules/GrammarView';
import VocabularyView from './level-modules/VocabularyView';
import SpeakingView from './level-modules/SpeakingView';
import ListeningView from './level-modules/ListeningView';
import ExamPatternView from './level-modules/ExamPatternView';

const LevelLayout: React.FC = () => {
  const { levelId } = useParams<{ levelId: string }>();
  const location = useLocation();
  const currentLevel = levelId?.toUpperCase() || 'A1';

  const modules = [
    { id: 'grammar', name: 'Grammar', hindiName: 'व्याकरण' },
    { id: 'vocabulary', name: 'Vocabulary', hindiName: 'शब्दकोश' },
    { id: 'speaking', name: 'Speaking', hindiName: 'बोलना' },
    { id: 'listening', name: 'Listening', hindiName: 'सुनना' },
    { id: 'reading', name: 'Reading', hindiName: 'पढ़ना' },
    { id: 'writing', name: 'Writing', hindiName: 'लिखना' },
    { id: 'exam', name: 'Exam Pattern', hindiName: 'परीक्षा पैटर्न' }
  ];

  const currentPath = location.pathname.split('/').pop();
  const isBaseLevel = currentPath === levelId;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden lg:block sticky top-16 h-[calc(100vh-64px)] overflow-y-auto custom-scrollbar">
        <div className="p-6 md:p-8">
          <div className="bg-slate-900 dark:bg-indigo-600 rounded-3xl p-6 text-white mb-8 md:mb-10 shadow-xl shadow-slate-200 dark:shadow-none">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-indigo-200/60">German Level</span>
            <div className="text-3xl md:text-4xl font-black mt-2 tracking-tighter">{currentLevel}</div>
          </div>
          
          <div className="mb-6 px-4 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">Curriculum</div>
          <nav className="space-y-1">
             <Link
              to="/alphabet"
              className="flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700"
            >
              <Type className="w-5 h-5 text-slate-400 dark:text-slate-500" />
              <div>
                <div className="leading-none">Foundation</div>
                <div className="text-[9px] opacity-70 mt-1 font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">Alphabet</div>
              </div>
            </Link>
            
            {modules.map((m) => {
              const isActive = location.pathname.includes(`/level/${levelId}/${m.id}`);
              return (
                <Link
                  key={m.id}
                  to={`/level/${levelId}/${m.id}`}
                  className={`flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold transition-all border ${
                    isActive 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100 dark:shadow-none' 
                    : 'text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:border-slate-100 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}>
                    {MODULE_ICONS[m.id]}
                  </span>
                  <div>
                    <div className="leading-none">{m.name}</div>
                    <div className="text-[10px] opacity-70 mt-1 font-medium">{m.hindiName}</div>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-12 xl:p-16">
        <div className="max-w-4xl mx-auto">
          {isBaseLevel ? (
            <div className="space-y-8 md:space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8 bg-white dark:bg-slate-900 p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all">
                <div className="text-left">
                   <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4">Goethe Syllabus {currentLevel}</span>
                   <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight uppercase">Master Level {currentLevel}</h1>
                   <p className="text-slate-500 dark:text-slate-400 font-medium max-w-sm text-sm md:text-base break-words">Select a specific module to focus on. We recommend starting with Grammar.</p>
                </div>
                <div className="w-20 h-20 md:w-24 md:h-24 bg-indigo-600 text-white rounded-3xl flex items-center justify-center font-black text-3xl md:text-4xl shadow-2xl shadow-indigo-100 dark:shadow-none shrink-0 self-start md:self-center">
                  {currentLevel}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {modules.map((m) => (
                  <Link 
                    key={m.id}
                    to={`/level/${levelId}/${m.id}`}
                    className="group bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-xl hover:shadow-indigo-50 dark:hover:shadow-none transition-all flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-2xl md:rounded-3xl flex items-center justify-center transition-all group-hover:bg-indigo-600 dark:group-hover:bg-indigo-600 group-hover:text-white group-hover:rotate-6 shrink-0">
                        {MODULE_ICONS[m.id]}
                      </div>
                      <div className="text-left">
                        <div className="font-black text-slate-900 dark:text-white text-base md:text-lg break-words">{m.name}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">{m.hindiName}</div>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-2 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Routes>
              <Route path="grammar" element={<GrammarView />} />
              <Route path="vocabulary" element={<VocabularyView />} />
              <Route path="speaking" element={<SpeakingView />} />
              <Route path="listening" element={<ListeningView />} />
              <Route path="exam" element={<ExamPatternView />} />
              <Route path="*" element={<div className="py-20 md:py-40 text-center flex flex-col items-center justify-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                <Layout className="w-10 h-10 md:w-12 md:h-12 text-slate-200 dark:text-slate-700 mb-6" />
                <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">Section Coming Soon</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm md:text-base max-w-sm">We are preparing this module with high-quality Hindi context.</p>
              </div>} />
            </Routes>
          )}
        </div>
      </main>
    </div>
  );
};

export default LevelLayout;
