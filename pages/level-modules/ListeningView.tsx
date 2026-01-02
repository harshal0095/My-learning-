
import React, { useState } from 'react';
import { Play, Pause, FastForward, Rewind, Headphones, MessageCircle, HelpCircle } from 'lucide-react';

const ListeningView: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">Listening (Hören)</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Improve your German comprehension through native dialogues.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Audio Player UI */}
        <div className="p-6 md:p-8 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900">
          <div className="flex flex-col items-center text-center max-w-sm mx-auto">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-indigo-100 dark:shadow-none mb-6">
              <Headphones size={32} className="md:hidden" />
              <Headphones size={40} className="hidden md:block" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-1">Conversation at the Cafe</h3>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mb-6 md:mb-8">Goethe A1 Preparation</p>
            
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mb-6 overflow-hidden">
              <div className="h-full bg-indigo-600 w-1/3 rounded-full"></div>
            </div>

            <div className="flex items-center gap-6 md:gap-8">
              <button className="text-slate-400 hover:text-indigo-600 transition-colors"><Rewind size={20} className="md:w-6 md:h-6" /></button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 md:w-14 md:h-14 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg shadow-indigo-200 dark:shadow-none"
              >
                {isPlaying ? <Pause size={24} className="md:w-7 md:h-7" /> : <Play size={24} fill="currentColor" className="ml-1 md:w-7 md:h-7" />}
              </button>
              <button className="text-slate-400 hover:text-indigo-600 transition-colors"><FastForward size={20} className="md:w-6 md:h-6" /></button>
            </div>
          </div>
        </div>

        {/* Interaction Tabs */}
        <div className="p-4 md:p-6">
          <div className="flex gap-2 mb-6">
            <button 
              onClick={() => setShowTranscript(false)}
              className={`flex-1 py-3 px-2 md:px-4 rounded-xl text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all ${!showTranscript ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
            >
              <HelpCircle size={16} /> <span className="hidden xs:inline">Questions</span><span className="xs:hidden">Quiz</span>
            </button>
            <button 
              onClick={() => setShowTranscript(true)}
              className={`flex-1 py-3 px-2 md:px-4 rounded-xl text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all ${showTranscript ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
            >
              <MessageCircle size={16} /> <span className="hidden xs:inline">Transcript</span><span className="xs:hidden">Text</span>
            </button>
          </div>

          {!showTranscript ? (
            <div className="space-y-4 md:space-y-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                <p className="font-bold text-slate-900 dark:text-white mb-4 text-sm md:text-base">1. What does the woman want to drink?</p>
                <div className="space-y-2">
                  {['Einen Kaffee', 'Einen Tee', 'Ein Wasser'].map((opt, idx) => (
                    <label key={idx} className="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
                      <input type="radio" name="q1" className="w-4 h-4 text-indigo-600" />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <button className="w-full py-3 md:py-4 bg-slate-900 dark:bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-slate-800 dark:hover:bg-indigo-700 transition-colors">
                Check Answers
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="flex flex-col xs:flex-row gap-2 xs:gap-4 p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-900/10 border-l-4 border-indigo-600">
                <div className="font-black text-[10px] text-indigo-600 dark:text-indigo-400 uppercase shrink-0">Kellner</div>
                <div className="text-sm">
                  <p className="font-bold text-slate-900 dark:text-white">Guten Tag! Was möchten Sie trinken?</p>
                  <p className="text-slate-500 dark:text-slate-400 italic mt-1 font-medium">नमस्ते! आप क्या पीना चाहेंगे?</p>
                </div>
              </div>
              <div className="flex flex-col xs:flex-row gap-2 xs:gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="font-black text-[10px] text-slate-400 dark:text-slate-500 uppercase shrink-0">Kundin</div>
                <div className="text-sm">
                  <p className="font-bold text-slate-900 dark:text-white">Einen Kaffee mit Milch, bitte.</p>
                  <p className="text-slate-500 dark:text-slate-400 italic mt-1 font-medium">कृपया दूध वाली एक कॉफी।</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListeningView;
