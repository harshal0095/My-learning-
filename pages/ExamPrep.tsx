
import React from 'react';
import { ClipboardCheck, Target, Clock, Trophy, CheckCircle2, FileText } from 'lucide-react';

const ExamCard = ({ level, duration, score, parts }: any) => (
  <div className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <div className="flex justify-between items-start mb-6">
      <div>
        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-1">Certification</span>
        <h3 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">Goethe {level}</h3>
      </div>
      <div className="bg-indigo-600 text-white p-2.5 sm:p-3 rounded-xl sm:rounded-2xl shadow-lg shrink-0">
        <ClipboardCheck size={20} className="sm:w-6 sm:h-6" />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl sm:rounded-2xl text-center border border-slate-100 dark:border-slate-800">
        <Clock size={14} className="mx-auto mb-1.5 text-slate-400 dark:text-slate-500" />
        <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">{duration}</div>
        <div className="text-[9px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500">Time</div>
      </div>
      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl sm:rounded-2xl text-center border border-slate-100 dark:border-slate-800">
        <Target size={14} className="mx-auto mb-1.5 text-slate-400 dark:text-slate-500" />
        <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">{score}</div>
        <div className="text-[9px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500">Pass</div>
      </div>
    </div>
    <div className="space-y-2.5">
       {parts.map((p: string, i: number) => (
         <div key={i} className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-slate-600 dark:text-slate-400">
            <CheckCircle2 size={12} className="text-emerald-500 shrink-0" /> {p}
         </div>
       ))}
    </div>
  </div>
);

export default function ExamPrep() {
  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-8 sm:mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4">
          Exam Training
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 uppercase leading-tight">Exam <br className="sm:hidden" /><span className="text-indigo-600 dark:text-indigo-400">Preparation</span></h1>
        <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
          Goethe-Zertifikat परीक्षा की तैयारी।
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 mb-12 sm:mb-16">
        <ExamCard 
          level="A1" 
          duration="65 Min" 
          score="60 / 100" 
          parts={["Hören (Listen)", "Lesen (Read)", "Schreiben (Write)", "Sprechen (Speak)"]}
        />
        <ExamCard 
          level="A2" 
          duration="90 Min" 
          score="60 / 100" 
          parts={["Detailed Dialogues", "Short Articles", "Personal Messages", "Negotiations"]}
        />
        <ExamCard 
          level="B1" 
          duration="180 Min" 
          score="60 / 100" 
          parts={["Complex Context", "Opinion Pieces", "Formal Applications", "Debates"]}
        />
      </div>

      <section className="bg-slate-900 dark:bg-slate-900 rounded-3xl p-6 sm:p-12 text-white border border-slate-800 shadow-xl">
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 text-left">
          <div className="flex-1">
            <h2 className="text-xl sm:text-3xl font-black mb-6 tracking-tight uppercase">Expert Tips</h2>
            <div className="space-y-5 sm:space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 font-black text-sm sm:text-base text-white">1</div>
                <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
                  <span className="text-white font-bold">Vocabulary:</span> हर दिन 20 नए शब्द सीखें।
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 font-black text-sm sm:text-base text-white">2</div>
                <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
                  <span className="text-white font-bold">Mock Papers:</span> सैम्पल पेपर्स हल करें।
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 font-black text-sm sm:text-base text-white">3</div>
                <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
                  <span className="text-white font-bold">Time Mgmt:</span> समय का विशेष ध्यान रखें।
                </p>
              </div>
            </div>
          </div>
          <div className="lg:w-80 bg-slate-800 dark:bg-slate-950/50 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-700 dark:border-slate-800">
             <div className="text-center mb-6 sm:mb-8">
               <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-indigo-400" />
               </div>
               <h4 className="font-black text-white text-sm sm:text-base">Sample Papers</h4>
               <p className="text-[10px] text-slate-500">Official Goethe Mock-ups</p>
             </div>
             <button className="w-full py-3.5 sm:py-4 bg-indigo-600 text-white rounded-xl sm:rounded-2xl font-black text-xs sm:text-sm hover:bg-indigo-700 transition-all">
                Download PDF
             </button>
          </div>
        </div>
      </section>
    </div>
  );
}
