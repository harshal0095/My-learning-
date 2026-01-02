
import React from 'react';
import { Book, PlayCircle, BookOpen, Quote } from 'lucide-react';
import { STORIES_DATA } from '../constants';

const Stories: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8 md:py-16 animate-in fade-in duration-700">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-8 sm:mb-20">
          <div className="w-12 h-12 sm:w-20 sm:h-20 bg-emerald-600 text-white rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-4 sm:mb-8 shadow-xl">
            <Book size={24} sm:size={40} />
          </div>
          <h1 className="text-2xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight uppercase mb-3">Stories & Books</h1>
          <p className="text-xs sm:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-xl mx-auto px-4">मज़ेदार कहानियों के ज़रिए जर्मन सीखें।</p>
        </div>

        <div className="space-y-12 sm:space-y-24">
          {STORIES_DATA.map((story) => (
            <div key={story.id} className="relative">
              <div className="absolute -top-6 -left-6 sm:-top-10 sm:-left-10 text-slate-200 dark:text-slate-800/30 -z-10 opacity-50 sm:opacity-100">
                <Quote size={60} className="sm:w-[120px] sm:h-[120px]" />
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-5 sm:p-10 lg:p-16">
                <div className="mb-8 sm:mb-12 text-left">
                  <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full mb-3 inline-block border border-emerald-100 dark:border-emerald-900/50">
                    Level {story.level}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">{story.title}</h2>
                </div>

                <div className="space-y-8 sm:space-y-12 mb-10 sm:mb-16 max-w-3xl text-left">
                  {story.paragraphs.map((p, i) => (
                    <div key={i}>
                      <p className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 sm:mb-3 leading-snug">
                        {p.german}
                      </p>
                      <div className="space-y-1 pl-4 sm:pl-6 border-l-2 sm:border-l-4 border-indigo-100 dark:border-indigo-900/50">
                        <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 font-medium">{p.hindi}</p>
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 dark:text-indigo-500">
                          Uchar: {p.pronunciation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 pt-8 sm:pt-16 border-t border-slate-100 dark:border-slate-800">
                  <div className="md:col-span-2 text-left">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4 sm:mb-6">Vocabulary</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {story.vocabList.map((v, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 sm:p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
                          <div>
                            <div className="text-sm font-black text-slate-900 dark:text-slate-100">{v.word}</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{v.meaning}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-indigo-600 dark:bg-indigo-700 rounded-3xl p-6 sm:p-8 text-white flex flex-col justify-center shadow-lg text-left">
                    <h4 className="text-[9px] font-black uppercase tracking-widest text-indigo-300 dark:text-indigo-200 mb-3 sm:mb-4">Moral (निष्कर्ष)</h4>
                    <p className="text-base sm:text-lg font-bold leading-relaxed">{story.moralHindi}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-20 p-6 sm:p-12 bg-slate-900 rounded-3xl text-white text-center">
          <h3 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-4">Want to read more?</h3>
          <p className="text-xs sm:text-base text-slate-400 mb-6 sm:mb-8 max-w-sm mx-auto">New stories every week.</p>
          <button className="w-full sm:w-auto px-8 py-4 sm:px-12 sm:py-5 bg-white text-slate-900 rounded-2xl font-black text-sm sm:text-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-3 mx-auto">
            <PlayCircle size={20} /> Get Full Book List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Stories;
