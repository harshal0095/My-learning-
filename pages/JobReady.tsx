
import React from 'react';
import { Briefcase, Building2, Stethoscope, ShoppingCart, MessageCircle, ArrowRight, PlayCircle, Star } from 'lucide-react';

const JobReady: React.FC = () => {
  const categories = [
    { title: 'Job Interview', icon: <Briefcase />, desc: 'Tell about yourself, strengths, and salary expectations.' },
    { title: 'Office Life', icon: <Building2 />, desc: 'Communicating with colleagues and writing reports.' },
    { title: 'Supermarket', icon: <ShoppingCart />, desc: 'Buying groceries and dealing with the cashier.' },
    { title: 'Healthcare', icon: <Stethoscope />, desc: 'Explaining symptoms and booking doctor appointments.' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-widest mb-6">
            <Star size={14} className="fill-current" /> Practical German
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-6 md:mb-8 tracking-tight">Job & Life in Germany</h1>
          <p className="text-slate-500 dark:text-slate-400 text-base md:text-xl font-medium max-w-3xl mx-auto leading-relaxed break-words px-2">
            सिर्फ एग्जाम पास करना काफी नहीं है। जर्मनी में रहने और काम करने के लिए आपको <span className="text-slate-900 dark:text-white font-bold">Practical German</span> की जरूरत होगी। 
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-32">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-indigo-50 dark:hover:shadow-indigo-900/50 transition-all group flex flex-col h-full">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-900 dark:bg-indigo-600 text-white rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform">
                {React.cloneElement(cat.icon, { size: 24 })}
              </div>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-4">{cat.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed mb-8 flex-grow break-words">{cat.desc}</p>
              <button className="flex items-center gap-3 text-sm font-black text-indigo-600 dark:text-indigo-400 hover:gap-5 transition-all">
                Practice Dialogues <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Feature Sample Section */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden mb-16 md:mb-32">
          <div className="lg:grid lg:grid-cols-2">
            <div className="p-6 sm:p-12 lg:p-20">
              <h2 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white mb-6">Sample Interview Question</h2>
              <div className="p-5 sm:p-8 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 mb-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-2 bg-indigo-600 text-white rounded-xl shrink-0">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1 text-sm md:text-base break-words">Erzählen Sie etwas über sich.</h4>
                    <p className="text-slate-500 dark:text-slate-400 italic text-[10px] md:text-sm">अपने बारे में कुछ बताएं।</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <div className="text-xs md:text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200 break-words">
                      "Mein Name ist Rahul. Ich bin Softwareentwickler und habe fünf Jahre Erfahrung..."
                    </div>
                  </div>
                </div>
              </div>
              <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm md:text-lg flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 dark:shadow-none">
                <PlayCircle size={20} className="md:w-6 md:h-6" /> Listen to Model Answer
              </button>
            </div>
            <div className="bg-slate-900 p-8 sm:p-12 lg:p-20 text-white flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-800">
              <h3 className="text-xl md:text-2xl font-bold mb-6">Cultural Tips</h3>
              <ul className="space-y-6">
                {[
                  { title: 'Pünktlichkeit (Punctuality)', text: 'जर्मनी में टाइम पर पहुंचना (बल्कि 5 मिनट पहले) बहुत ज़रूरी है।' },
                  { title: 'Directness', text: 'जर्मन लोग बहुत सीधे और स्पष्ट बात करते हैं। इसे बुरा न मानें।' },
                  { title: 'Sie vs Du', text: 'ऑफिस में हमेशा औपचारिक "Sie" का उपयोग करें जब तक "Du" के लिए न कहा जाए।' }
                ].map((tip, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0"></div>
                    <div>
                      <div className="font-bold text-emerald-400">{tip.title}</div>
                      <p className="text-sm text-slate-400 font-medium leading-relaxed">{tip.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobReady;
