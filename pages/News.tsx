
import React, { useState, useEffect } from 'react';
import { Newspaper, BookOpen, Volume2, CheckCircle2, Info } from 'lucide-react';
import { NEWS_DATA } from '../constants';
import { LanguageLevel, SentenceData } from '../types';
import { getProgress, trackActivity } from '../progressStore';

// --- Local Sentence Component ---
// Added React.FC typing to correctly handle the 'key' prop when mapping over content
const NewsSentence: React.FC<{ data: SentenceData; showUchar: boolean }> = ({ data, showUchar }) => {
  const speak = (text: string) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="group border-b border-slate-100 dark:border-slate-800 last:border-0 py-4 sm:py-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors px-4 sm:px-8 text-left">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-base sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-tight">{data.german}</span>
            <button 
              onClick={() => speak(data.german)}
              className="p-1.5 text-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 rounded-lg transition-all"
            >
              <Volume2 size={16} />
            </button>
          </div>
          <div className="text-sm sm:text-lg text-slate-600 dark:text-slate-400 font-medium mb-1">{data.hindi}</div>
          {showUchar && (
            <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20 px-2 py-0.5 rounded-md w-fit">
              Uchar: {data.pronunciation}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const News: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<LanguageLevel>(LanguageLevel.A1);
  const [showUchar, setShowUchar] = useState(true);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  // Sync completed state
  useEffect(() => {
    const sync = () => setCompletedIds(new Set(getProgress().completedIds));
    sync();
    window.addEventListener('progressUpdate', sync);
    return () => window.removeEventListener('progressUpdate', sync);
  }, []);

  const filteredNews = NEWS_DATA.filter(n => n.level === selectedLevel);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8 md:py-16 animate-in fade-in duration-700">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 sm:mb-12 text-left">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shrink-0">
            <Newspaper size={24} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Daily News</h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium italic">Taaza Khabar – German mein padhein.</p>
          </div>
        </header>

        {/* Level Filter */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 sm:mb-12">
          <div className="flex gap-1.5 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 w-full sm:w-fit overflow-x-auto no-scrollbar">
            {[LanguageLevel.A1, LanguageLevel.A2, LanguageLevel.B1].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`flex-1 sm:flex-initial px-4 sm:px-8 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${selectedLevel === lvl ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600'}`}
              >
                {lvl}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setShowUchar(!showUchar)}
            className="w-full sm:w-auto text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-white transition-all"
          >
            {showUchar ? 'Hide Uchar' : 'Show Uchar'}
          </button>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {filteredNews.length > 0 ? filteredNews.map((article) => {
            const isDone = completedIds.has(article.id);
            return (
              <div key={article.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-6 sm:p-10 lg:p-14 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start text-left gap-4 sm:gap-6">
                  <div className="max-w-xl">
                    <span className="inline-flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-indigo-400 dark:text-indigo-500 mb-3 sm:mb-4">
                      <Info size={12} /> Topic: Current Affairs
                    </span>
                    <h2 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight mb-2">{article.title}</h2>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">{article.date}</p>
                  </div>
                  {isDone && (
                    <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-xl font-black text-[10px] uppercase tracking-widest border border-emerald-100 dark:border-emerald-900/50 shrink-0">
                      <CheckCircle2 size={14} /> Read
                    </div>
                  )}
                </div>

                <div className="p-0">
                   {article.content.map((line, idx) => (
                     <NewsSentence key={idx} data={line} showUchar={showUchar} />
                   ))}
                </div>

                <div className="p-6 sm:p-10 lg:p-14 bg-slate-50 dark:bg-slate-800/30 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 text-left">
                  <div>
                    <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4 flex items-center gap-2">
                      <BookOpen size={14} /> Summary
                    </h4>
                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                      {article.summaryHindi}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4">Key Vocab</h4>
                    <div className="grid gap-2 sm:gap-3">
                      {article.keyVocabulary.map((v, i) => (
                        <div key={i} className="flex justify-between items-center p-3 sm:p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold">
                          <span className="text-indigo-600 dark:text-indigo-400 font-black">{v.word}</span>
                          <span className="text-slate-500 dark:text-slate-400 italic text-[10px] sm:text-xs">{v.meaning}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-10">
                  <button 
                    onClick={() => trackActivity(article.id, 'news', selectedLevel, 5)}
                    disabled={isDone}
                    className={`w-full py-4 sm:py-6 rounded-2xl sm:rounded-3xl font-black text-xs sm:text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                      isDone 
                        ? 'bg-emerald-500 text-white cursor-default' 
                        : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white shadow-sm'
                    }`}
                  >
                    {isDone ? (
                      <>Read Confirmed <CheckCircle2 size={18} /></>
                    ) : (
                      'Mark as Read'
                    )}
                  </button>
                </div>
              </div>
            );
          }) : (
            <div className="py-20 sm:py-32 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 px-6">
              <Newspaper className="w-12 h-12 sm:w-20 sm:h-20 text-slate-100 dark:text-slate-800 mx-auto mb-6 sm:mb-8" />
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-2">No News for {selectedLevel}</h3>
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">Please check back later.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default News;