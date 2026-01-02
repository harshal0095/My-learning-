
import React from 'react';
// Added missing Link import
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Map, ShieldCheck, ArrowRight, Info } from 'lucide-react';

const PointRow = ({ criteria, points, hindi }: any) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl gap-3 sm:gap-4 hover:border-indigo-100 transition-all text-left">
    <div className="flex-1">
      <div className="text-sm font-black text-slate-900 dark:text-white mb-1">{criteria}</div>
      <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">{hindi}</p>
    </div>
    <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl font-black text-xs sm:text-sm text-center min-w-[100px] w-fit">
      +{points} Points
    </div>
  </div>
);

export default function OpportunityCard() {
  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-8 sm:mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-4">
          Visa & Career
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 uppercase leading-tight">Opportunity Card <br className="sm:hidden" /><span className="text-indigo-600 dark:text-indigo-400">(Chancenkarte)</span></h1>
        <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
          जर्मनी का नया "जॉब सर्च" वीजा। <span className="text-slate-900 dark:text-indigo-300 font-bold">6 पॉइंट्स</span> की आवश्यकता है।
        </p>
      </header>

      <section className="bg-indigo-600 dark:bg-indigo-700 rounded-3xl p-6 sm:p-12 text-white mb-8 sm:mb-12 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6 uppercase">Language is Key</h2>
            <p className="text-indigo-100 text-sm sm:text-base font-medium mb-6 sm:mb-10 leading-relaxed">
              जर्मन भाषा आपको सबसे ज्यादा पॉइंट्स दिला सकती है।
            </p>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-black uppercase tracking-widest">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" /> German B1 = 3 Points
              </div>
              <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-black uppercase tracking-widest">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" /> German A2 = 2 Points
              </div>
              <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-black uppercase tracking-widest opacity-60">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" /> German A1 = 1 Point
              </div>
            </div>
          </div>
          <div className="bg-white/10 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/20 backdrop-blur-md">
             <h3 className="text-lg sm:text-xl font-black mb-4 sm:mb-6 flex items-center gap-2 uppercase">
                <ShieldCheck size={20} /> Minimum Criteria
             </h3>
             <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm font-medium">
               <li>• Bachelor's Degree</li>
               <li>• German A1 या English B2</li>
               <li>• 6 पॉइंट्स का स्कोर कार्ड</li>
             </ul>
          </div>
        </div>
        <Map className="absolute -right-20 -bottom-20 w-64 h-64 sm:w-80 sm:h-80 text-white/5" />
      </section>

      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left px-2">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Points Breakdown</h2>
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Official 2024 Criteria</span>
      </div>

      <div className="space-y-3 sm:space-y-4 mb-12 sm:mb-16 text-left">
        <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500 ml-2">Language & Age</h3>
        <PointRow 
          criteria="German B1 Proficiency" 
          points="3" 
          hindi="B1 लेवल होने पर 3 पॉइंट्स मिलते हैं।"
        />
        <PointRow 
          criteria="Age under 35 years" 
          points="2" 
          hindi="उम्र 35 साल से कम होने पर 2 पॉइंट्स।"
        />
        <PointRow 
          criteria="Age between 35 and 40" 
          points="1" 
          hindi="35-40 की उम्र के बीच 1 पॉइंट।"
        />

        <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500 ml-2 mt-6 sm:mt-8">Experience</h3>
        <PointRow 
          criteria="Work Experience (5+ Years)" 
          points="3" 
          hindi="पिछले 7 सालों में 5 साल का अनुभव।"
        />
        <PointRow 
          criteria="Previous German Residence" 
          points="1" 
          hindi="जर्मनी में 6 महीने से ज्यादा रहे हैं।"
        />
      </div>

      <div className="bg-slate-900 p-8 sm:p-12 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-left">
        <div className="max-w-md">
           <h3 className="text-xl sm:text-2xl font-black mb-3 sm:mb-4 uppercase">Ready to boost your score?</h3>
           <p className="text-slate-400 font-medium text-xs sm:text-sm">
             B1 तक का सफर आज ही शुरू करें।
           </p>
        </div>
        <Link to="/level/a1" className="w-full md:w-auto px-10 py-4 sm:px-12 sm:py-5 bg-indigo-600 text-white rounded-xl sm:rounded-2xl font-black text-base sm:text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-3">
          Start Now <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
