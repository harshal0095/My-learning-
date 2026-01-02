
import React from 'react';
import { Calendar, MapPin, IndianRupee, Globe, ExternalLink, Info } from 'lucide-react';

const ExamNews: React.FC = () => {
  const centers = [
    { city: "New Delhi", center: "Goethe-Institut / Max Mueller Bhavan", status: "Open" },
    { city: "Mumbai", center: "Goethe-Institut / Max Mueller Bhavan", status: "Open" },
    { city: "Pune", center: "Goethe-Institut / Max Mueller Bhavan", status: "Limited" },
    { city: "Bangalore", center: "Goethe-Institut / Max Mueller Bhavan", status: "Open" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4">Exam News & Updates</h1>
          <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed break-words">
            Latest information on Goethe Institute exams in India. Registration dates, fee structure, and visa relevance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            {/* Exam Fee Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl p-5 md:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center shrink-0">
                  <IndianRupee size={20} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <h2 className="text-base md:text-xl font-bold text-slate-900 dark:text-white">Current Exam Fees (2024-25)</h2>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">Internal / External Candidates</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-center">
                  <div className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">₹7,000</div>
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">A1 Level</div>
                </div>
                <div className="p-4 rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-center">
                  <div className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">₹8,500</div>
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">A2 Level</div>
                </div>
                <div className="p-4 rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-center">
                  <div className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">₹16,000</div>
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">B1 Level (Full)</div>
                </div>
              </div>
              <p className="mt-6 text-[10px] md:text-xs text-slate-500 dark:text-slate-400 italic break-words">Note: Fees vary slightly based on the center and whether you are a registered student of Goethe Institut.</p>
            </div>

            {/* Upcoming Dates */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl p-5 md:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center shrink-0">
                    <Calendar size={20} className="md:w-6 md:h-6" />
                  </div>
                  <h2 className="text-base md:text-xl font-bold text-slate-900 dark:text-white">Upcoming Registration</h2>
                </div>
                <button className="text-[10px] md:text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline">
                  View Full Calendar <ExternalLink size={12} />
                </button>
              </div>

              <div className="space-y-4">
                {[
                  { month: "October 2024", date: "Registration starts Oct 15", status: "Coming Soon" },
                  { month: "November 2024", date: "Registration starts Nov 02", status: "Coming Soon" },
                  { month: "December 2024", date: "Registration starts Dec 05", status: "Upcoming" }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl md:rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-800 transition-colors gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 rounded-lg flex items-center justify-center font-bold text-[10px] md:text-xs">
                        {item.month.split(' ')[0].substring(0,3)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white text-sm md:text-base">{item.month}</div>
                        <div className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400">{item.date}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 md:space-y-8">
            {/* Centers */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl p-5 md:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <MapPin size={20} className="text-red-500" /> Exam Centers
              </h3>
              <div className="space-y-4">
                {centers.map((c, idx) => (
                  <div key={idx} className="pb-4 border-b border-slate-50 dark:border-slate-800 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-1 gap-4">
                      <div className="font-bold text-xs md:text-sm text-slate-900 dark:text-white break-words">{c.city}</div>
                      <span className={`text-[9px] md:text-[10px] font-black px-1.5 py-0.5 rounded whitespace-nowrap ${c.status === 'Open' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                        {c.status}
                      </span>
                    </div>
                    <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 break-words">{c.center}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visa Relevance */}
            <div className="bg-indigo-600 rounded-2xl md:rounded-3xl p-5 md:p-8 text-white">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-sm md:text-base">
                <Info size={18} /> Opportunity Card
              </h3>
              <p className="text-indigo-100 text-xs md:text-sm leading-relaxed mb-6 break-words">
                German government introduced the Opportunity Card. Minimum A1 is recommended, but A2/B1 grants extra points.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] md:text-sm">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span>A1: 1 Point</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] md:text-sm">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span>A2: 2 Points</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] md:text-sm">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span>B1: 3 Points</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamNews;
