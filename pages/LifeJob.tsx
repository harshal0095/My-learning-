
import React from 'react';
import { Briefcase, ShoppingBag, Hospital, Landmark, ArrowRight, MessageSquare } from 'lucide-react';

const CategoryCard = ({ icon: Icon, title, desc, phrases }: any) => (
  <div className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all text-left">
    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-slate-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 rounded-2xl sm:rounded-3xl flex items-center justify-center mb-6 sm:mb-8">
      <Icon size={24} className="sm:w-8 sm:h-8" />
    </div>
    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-2 tracking-tight uppercase">{title}</h3>
    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6 sm:mb-8">{desc}</p>
    <div className="space-y-3 sm:space-y-4">
      {phrases.map((p: any, i: number) => (
        <div key={i} className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl sm:rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">{p.german}</div>
          <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-indigo-400 dark:text-indigo-500 mb-1">Uchar: {p.uchar}</div>
          <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 italic">Hindi: {p.hindi}</div>
        </div>
      ))}
    </div>
  </div>
);

export default function LifeJob() {
  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-8 sm:mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-widest mb-4">
          Practical Mastery
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 uppercase leading-tight">Germany <br className="sm:hidden" /><span className="text-indigo-600 dark:text-indigo-400">Life & Jobs</span></h1>
        <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
          जर्मन भाषा जो असल में काम आएगी।
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 mb-12 sm:mb-16">
        <CategoryCard 
          icon={Briefcase}
          title="Job Interviews"
          desc="Tell them why you are the best fit."
          phrases={[
            { german: "Erzählen Sie etwas über sich.", uchar: "एर-त्सेलन ज़ी एत-वास ऊबर ज़ी", hindi: "अपने बारे में कुछ बताएं।" },
            { german: "Ich habe fünf Jahre Erfahrung.", uchar: "इश हाबे फ़ुनफ़ यारे एर-फ़ारुंग", hindi: "मेरे पास पाँच साल का अनुभव है।" }
          ]}
        />
        <CategoryCard 
          icon={ShoppingBag}
          title="Supermarket"
          desc="Daily groceries and checkout."
          phrases={[
            { german: "Wo finde ich Milch?", uchar: "वो फ़िन्डे इश मिलश?", hindi: "दूध कहाँ मिलेगा?" },
            { german: "Ich möchte zahlen.", uchar: "इश मौशते त्सालन", hindi: "मैं भुगतान करना चाहता हूँ।" }
          ]}
        />
        <CategoryCard 
          icon={Hospital}
          title="Healthcare"
          desc="Booking appointments."
          phrases={[
            { german: "Ich habe einen Termin.", uchar: "इश हाबे आइनन टर-मीन", hindi: "मेरा एक अपॉइंटमेंट है।" },
            { german: "Ich habe Kopfschmerzen.", uchar: "इश हाबे कोप्फ़-श्मेर्ट-त्सेन", hindi: "मेरे सिर में दर्द है।" }
          ]}
        />
        <CategoryCard 
          icon={Landmark}
          title="Banking & Office"
          desc="Formal communication."
          phrases={[
            { german: "Ich möchte ein Konto eröffnen.", uchar: "इश मौशते आइन कोन्टो एर-ऑफ-नैन", hindi: "मैं एक खाता खोलना चाहता हूँ।" },
            { german: "Vielen Dank für Ihre Hilfe.", uchar: "फ़िलन डांक फ़्यूर ईरे हिलफ़े", hindi: "आपकी मदद के लिए बहुत शुक्रिया।" }
          ]}
        />
      </div>

      <section className="bg-indigo-600 dark:bg-indigo-700 p-6 sm:p-12 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-12 text-left shadow-2xl">
        <div className="flex-1">
           <h3 className="text-xl sm:text-2xl font-black mb-4 sm:mb-6 flex items-center gap-3 uppercase">
              <MessageSquare size={20} /> Cultural Context
           </h3>
           <p className="text-indigo-100 text-sm sm:text-base font-medium leading-relaxed mb-6">
             जर्मनी में "Sie" और "Du" का महत्व।
           </p>
           <div className="flex flex-wrap gap-2 sm:gap-4 text-[9px] sm:text-[10px] font-black uppercase tracking-widest">
              <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">Punctuality</span>
              <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">Directness</span>
           </div>
        </div>
        <button className="w-full md:w-auto px-8 py-4 sm:px-10 sm:py-5 bg-white text-indigo-600 rounded-xl sm:rounded-2xl font-black shadow-2xl hover:scale-105 transition-all whitespace-nowrap text-sm sm:text-base">
          Explore Guide
        </button>
      </section>
    </div>
  );
}
