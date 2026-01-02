
import React from 'react';
import { Download, FileText, Clock, Trophy, AlertTriangle, FileDown } from 'lucide-react';
import { useParams } from 'react-router-dom';

const ExamPatternView: React.FC = () => {
  const { levelId } = useParams();
  const level = levelId?.toUpperCase() || 'A1';

  const patternData: Record<string, any> = {
    A1: {
      time: '65 Minutes',
      passing: '60/100 (Sufficient)',
      modules: [
        { name: 'Hören (Listening)', duration: '20 min', points: '25', desc: 'Brief everyday conversations, announcements.' },
        { name: 'Lesen (Reading)', duration: '25 min', points: '25', desc: 'Short texts, signs, small ads.' },
        { name: 'Schreiben (Writing)', duration: '20 min', points: '25', desc: 'Filling in a form and a short email.' },
        { name: 'Sprechen (Speaking)', duration: '15 min', points: '25', desc: 'Introduce yourself, ask & answer questions.' }
      ]
    },
    A2: {
      time: '90 Minutes',
      passing: '60/100',
      modules: [
        { name: 'Hören', duration: '30 min', points: '25', desc: 'Detailed everyday info.' },
        { name: 'Lesen', duration: '30 min', points: '25', desc: 'Newspaper articles, email instructions.' },
        { name: 'Schreiben', duration: '30 min', points: '25', desc: 'Short personal and formal messages.' },
        { name: 'Sprechen', duration: '15 min', points: '25', desc: 'Negotiation, presentation about self.' }
      ]
    },
    B1: {
      time: '180 Minutes',
      passing: '60% in each module individually',
      modules: [
        { name: 'Hören', duration: '40 min', points: '100', desc: 'Detailed radio talks and discussions.' },
        { name: 'Lesen', duration: '65 min', points: '100', desc: 'Complicated factual texts.' },
        { name: 'Schreiben', duration: '60 min', points: '100', desc: 'Expressing opinion, formal email.' },
        { name: 'Sprechen', duration: '15 min', points: '100', desc: 'Presentation and partner discussion.' }
      ]
    }
  };

  const data = patternData[level];

  return (
    <div className="space-y-6 md:space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">Goethe-Zertifikat {level} Pattern</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Everything you need to know about the official exam.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white dark:bg-slate-900 p-5 md:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock size={20} className="md:w-6 md:h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total Duration</div>
            <div className="text-base md:text-lg font-bold text-slate-900 dark:text-white">{data.time}</div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 md:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0">
            <Trophy size={20} className="md:w-6 md:h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Passing Criteria</div>
            <div className="text-base md:text-lg font-bold text-slate-900 dark:text-white">{data.passing}</div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 md:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={20} className="md:w-6 md:h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Attempt Limit</div>
            <div className="text-base md:text-lg font-bold text-slate-900 dark:text-white">None (Can retake)</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm md:text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Module Breakdown</h3>
        <div className="grid grid-cols-1 gap-4">
          {data.modules.map((m: any, idx: number) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-5 md:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-indigo-100 dark:hover:border-indigo-900 transition-colors">
              <div className="flex-1">
                <h4 className="font-black text-slate-900 dark:text-white mb-1">{m.name}</h4>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl break-words">{m.desc}</p>
              </div>
              <div className="flex gap-6 md:gap-4 md:text-right">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Time</div>
                  <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{m.duration}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Points</div>
                  <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{m.points}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Sample Question Papers</h3>
            <p className="text-slate-400 text-sm max-w-md">Download official mock papers to simulate the real exam environment at home.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <button className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors w-full sm:w-auto">
              <FileDown size={18} /> Model Paper 1 (PDF)
            </button>
            <button className="px-6 py-3 bg-slate-800 text-white rounded-xl font-bold text-sm border border-slate-700 flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors w-full sm:w-auto">
              <FileText size={18} /> Answer Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPatternView;
