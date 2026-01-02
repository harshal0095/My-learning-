
import React, { useState } from 'react';
import { PlayCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { GRAMMAR_DATA } from '../../constants';
import { useParams } from 'react-router-dom';

const GrammarView: React.FC = () => {
  const { levelId } = useParams();
  const currentLevel = levelId?.toUpperCase() || 'A1';
  const lessons = GRAMMAR_DATA.filter(l => l.level === currentLevel);
  const [expanded, setExpanded] = useState<string | null>(lessons[0]?.id || null);

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">German Grammar</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Conceptual clarity in Hindi for Level {currentLevel}</p>
        </div>
        <div className="w-fit px-4 py-2 bg-indigo-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest">
          Goethe Pattern
        </div>
      </div>

      <div className="space-y-4">
        {lessons.length > 0 ? lessons.map((lesson) => (
          <div key={lesson.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <button 
              onClick={() => setExpanded(expanded === lesson.id ? null : lesson.id)}
              className="w-full px-4 md:px-6 py-4 md:py-5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-3 md:gap-4 text-left">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center font-bold text-sm md:text-base">
                  {lesson.id.split('-')[1]}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm md:text-base">{lesson.title}</h3>
                  <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 font-medium">{lesson.hindiTitle}</p>
                </div>
              </div>
              {expanded === lesson.id ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
            </button>

            {expanded === lesson.id && (
              <div className="px-4 md:px-6 pb-6 pt-2 space-y-6 border-t border-slate-50 dark:border-slate-800 animate-in slide-in-from-top-2 duration-300">
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border-l-4 border-indigo-500">
                  <h4 className="text-[10px] font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <AlertCircle size={12} /> Explanation (हिन्दी में)
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed font-medium break-words">
                    {lesson.hindiExplanation}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs md:text-sm font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Grammar Structure</h4>
                  <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50 font-mono text-xs md:text-sm text-indigo-700 dark:text-indigo-400 break-words">
                    {lesson.structure}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs md:text-sm font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Examples / उदाहरण</h4>
                  <div className="space-y-3">
                    {lesson.examples.map((ex, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 md:p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-900 transition-colors bg-white dark:bg-slate-900 group">
                        <div className="space-y-1">
                          <div className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-sm md:text-base break-words">{ex.german}</div>
                          <div className="text-xs md:text-sm text-slate-500 dark:text-slate-400 break-words">{ex.hindi}</div>
                        </div>
                        <button className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-full transition-colors shrink-0">
                          <PlayCircle size={24} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-100 dark:border-amber-900/30">
                  <h4 className="text-[10px] font-bold text-amber-800 dark:text-amber-400 mb-2 flex items-center gap-2 uppercase tracking-widest">
                    <AlertCircle size={12} /> Common Mistakes for Indians
                  </h4>
                  <p className="text-amber-900/80 dark:text-amber-200/80 text-xs italic font-medium break-words">
                    "Do not translate directly from Hindi 'hूँ' to 'bin' in every sentence. German word order is fixed."
                  </p>
                </div>
              </div>
            )}
          </div>
        )) : (
          <div className="py-20 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500">
            No grammar lessons available for this level yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default GrammarView;
