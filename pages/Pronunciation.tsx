
import React from 'react';
import { Volume2, Mic2, Info, Headphones } from 'lucide-react';

const RuleCard = ({ title, german, hindi, example }: any) => (
  <div className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all text-left">
    <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-4 tracking-tight uppercase">{title}</h3>
    <div className="space-y-3 sm:space-y-4">
      <div className="p-3 sm:p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl border border-indigo-100 dark:border-indigo-800">
        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 dark:text-indigo-500 block mb-1">Hindi Comparison</span>
        <span className="text-base sm:text-lg font-bold text-indigo-700 dark:text-indigo-300">{hindi}</span>
      </div>
      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-1">German Word</span>
        <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">{german}</span>
        <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 italic">{example}</p>
      </div>
    </div>
  </div>
);

export default function Pronunciation() {
  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-8 sm:mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4">
          The Sound System
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 uppercase leading-tight">Pronunciation <br/><span className="text-indigo-600 dark:text-indigo-400">Training</span></h1>
        <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
          जर्मन आवाज़ों को समझना बहुत ज़रूरी है। यहाँ हम सीखेंगे कि कौन सा अक्षर किस हिन्दी ध्वनि (Sound) से मिलता-जुलता है।
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 mb-12 sm:mb-16">
        <RuleCard 
          title="The 'R' Sound" 
          german="Radio / Brot" 
          hindi="गले के पीछे से 'ह' जैसा" 
          example="जर्मन 'R' को अक्सर गले से बोला जाता है।"
        />
        <RuleCard 
          title="The 'W' Sound" 
          german="Wasser / Winter" 
          hindi="हिन्दी के 'व' जैसा" 
          example="इंग्लिश की तरह 'वॉटर' नहीं, बल्कि 'वासर' बोलें।"
        />
        <RuleCard 
          title="The 'S' Sound" 
          german="Salat / Sie" 
          hindi="शुरुआत में 'ज़' जैसा" 
          example="अगर 'S' शुरू में है, तो आवाज़ 'ज़' (Z) जैसी होगी।"
        />
        <RuleCard 
          title="The 'CH' Sound" 
          german="Ich / Buch" 
          hindi="'इश' और 'ख' के बीच" 
          example="'Ich' में यह कोमल है, 'Buch' में यह गले से है।"
        />
      </section>

      <div className="bg-slate-900 dark:bg-slate-900 rounded-3xl p-6 sm:p-12 text-white relative overflow-hidden border border-slate-800 shadow-2xl">
        <div className="relative z-10 text-left">
          <h2 className="text-2xl sm:text-3xl font-black mb-8 flex items-center gap-4">
            <Headphones className="text-indigo-400" /> Slow Practice
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
             {[
               { word: "Entschuldigung", uchar: "एन्ट-शुल-डि-गुंग", meaning: "Excuse me" },
               { word: "Auf Wiedersehen", uchar: "आउफ़ विडर-ज़ेन", meaning: "Goodbye" },
               { word: "Willkommen", uchar: "विल-को-मेन", meaning: "Welcome" },
               { word: "Dankeschön", uchar: "डांके-शौन", meaning: "Thank you" },
               { word: "Hauptbahnhof", uchar: "हाउप्त-बान-होफ़", meaning: "Central Station" },
               { word: "Brötchen", uchar: "ब्रौत-शेन", meaning: "Bread rolls" },
             ].map((item, i) => (
               <div key={i} className="p-5 sm:p-6 bg-slate-800 dark:bg-slate-950/50 rounded-2xl sm:rounded-3xl border border-slate-700 dark:border-slate-800 hover:border-indigo-500 transition-all group">
                  <div className="text-base sm:text-lg font-bold mb-1 group-hover:text-indigo-400 transition-colors">{item.word}</div>
                  <div className="text-[10px] text-indigo-300 dark:text-indigo-400 font-black tracking-widest uppercase mb-3">Uchar: {item.uchar}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 italic font-medium">Mean: {item.meaning}</div>
               </div>
             ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 dark:bg-indigo-500/10 blur-[100px] rounded-full"></div>
      </div>
    </div>
  );
}
