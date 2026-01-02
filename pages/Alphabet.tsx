
import React, { useState, useEffect } from 'react';
import { 
  Volume2, Info, Play, 
  CheckCircle2, BookOpen, Mic2, HelpCircle, 
  AlertTriangle, ChevronRight, Type
} from 'lucide-react';
import { ALPHABET_CURRICULUM } from '../constants';
import { AlphabetCurriculum } from '../types';
import { trackActivity } from '../progressStore';

export default function Alphabet() {
  const [selectedLetter, setSelectedLetter] = useState<AlphabetCurriculum>(ALPHABET_CURRICULUM[0]);
  const [activeModule, setActiveModule] = useState<number>(1);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Function to speak German text using Web Speech API
  const speakGerman = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.8; // Slow for learners
      window.speechSynthesis.speak(utterance);
    }
  };

  // Track progress when the user starts a letter (Foundation)
  useEffect(() => {
    if (activeModule === 1) {
      trackActivity(selectedLetter.letter, 'alphabet', 'Foundation', 1);
    }
  }, [selectedLetter.letter, activeModule]);

  const handleQuizChoice = (idx: number) => {
    setQuizAnswer(idx);
    const correct = idx === selectedLetter.quiz.correct;
    setIsCorrect(correct);
    
    if (correct) {
      // Mastering a letter quiz counts as high-value study time
      trackActivity(selectedLetter.letter, 'alphabet', 'Foundation', 3);
    }
  };

  const modules = [
    { id: 1, name: 'Foundation', icon: Type, hindi: 'बुनियाद' },
    { id: 2, name: 'Pronunciation', icon: Mic2, hindi: 'उच्चारण' },
    { id: 3, name: 'Word Building', icon: BookOpen, hindi: 'शब्द रचना' },
    { id: 4, name: 'Exercises', icon: HelpCircle, hindi: 'अभ्यास' }
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-8 md:mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4">
          Foundation Module
        </div>
        <h1 className="text-2xl sm:text-4xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 uppercase leading-tight">
          The Alphabet <br className="sm:hidden" /><span className="text-indigo-600">(Das Alphabet)</span>
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
          जर्मन सीखने का पहला कदम। उच्चारण (Pronunciation) पर ध्यान दें।
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Selector - FULL A-Z */}
        <aside className="lg:w-64 space-y-2 lg:max-h-[700px] overflow-y-auto pr-2 custom-scrollbar text-left scroll-smooth">
          <div className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 ml-4">Select Letter (A-Z)</div>
          <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-1 gap-2">
            {ALPHABET_CURRICULUM.map((item) => (
              <button
                key={item.letter}
                onClick={() => {
                  setSelectedLetter(item);
                  setActiveModule(1);
                  setQuizAnswer(null);
                  setIsCorrect(null);
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl lg:rounded-2xl transition-all border ${
                  selectedLetter.letter === item.letter 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-300'
                }`}
              >
                <span className="text-lg lg:text-2xl font-black">{item.letter}</span>
                <span className={`hidden sm:inline text-[10px] font-bold uppercase ${selectedLetter.letter === item.letter ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'}`}>
                  {item.pronunciation}
                </span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Curriculum Content */}
        <main className="flex-1 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden min-h-[500px]">
          {/* Module Tabs */}
          <nav className="flex overflow-x-auto no-scrollbar border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
            {modules.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setActiveModule(m.id);
                  if (m.id !== 4) setQuizAnswer(null);
                }}
                className={`flex-1 min-w-[100px] py-3 px-1 sm:py-4 sm:px-2 text-center transition-all border-b-2 relative ${
                  activeModule === m.id 
                    ? 'border-indigo-600 text-indigo-600 bg-white dark:bg-slate-900' 
                    : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-1">{m.name}</div>
                <div className="text-[10px] sm:text-xs font-bold">{m.hindi}</div>
              </button>
            ))}
          </nav>

          <div className="p-4 sm:p-8 lg:p-12 flex-1 text-left">
            {activeModule === 1 && (
              <div className="animate-in fade-in duration-500">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center mb-8 md:mb-12">
                  <button 
                    onClick={() => speakGerman(selectedLetter.letter)}
                    className="w-32 h-32 sm:w-48 sm:h-48 bg-slate-900 text-white rounded-3xl flex items-center justify-center text-7xl sm:text-9xl font-black shadow-2xl hover:scale-105 transition-transform group relative shrink-0"
                  >
                    {selectedLetter.letter}
                    <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 bg-white/10 p-2 rounded-lg sm:rounded-xl backdrop-blur-sm group-hover:bg-indigo-500 transition-colors">
                      <Volume2 size={16} sm:size={20} />
                    </div>
                  </button>
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4">{selectedLetter.pronunciation}</h2>
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
                      <div className="p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl inline-block border border-indigo-100 dark:border-indigo-800">
                         <span className="text-xs font-black uppercase tracking-widest text-indigo-400 dark:text-indigo-500 block mb-1">Hindi Sound</span>
                         <span className="text-xl sm:text-2xl font-bold text-indigo-700 dark:text-indigo-300">{selectedLetter.hindiUchar}</span>
                      </div>
                      <button 
                        onClick={() => speakGerman(selectedLetter.letter)}
                        className="p-4 bg-slate-900 dark:bg-indigo-600 text-white rounded-2xl flex items-center gap-2 font-bold hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-all shadow-lg"
                      >
                        <Volume2 size={20} /> Listen
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-8 bg-slate-50 dark:bg-slate-800/50 rounded-2xl sm:rounded-3xl border border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4 flex items-center gap-2">
                    <Info size={16} className="text-indigo-600 dark:text-indigo-400" /> Teaching Note
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed italic">
                    जर्मन में "{selectedLetter.letter}" को हमेशा "{selectedLetter.hindiUchar}" की ध्वनि के साथ बोला जाता है। इसे इंग्लिश की तरह बोलने की कोशिश न करें।
                  </p>
                </div>
              </div>
            )}

            {activeModule === 2 && (
              <div className="animate-in fade-in duration-500 space-y-6 sm:space-y-8">
                <div className="bg-indigo-600 dark:bg-indigo-700 p-6 sm:p-8 rounded-3xl text-white shadow-xl shadow-indigo-100 dark:shadow-indigo-900/20">
                   <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2"><Mic2 /> Mouth Position (मुँह की स्थिति)</h3>
                   <p className="text-indigo-100 dark:text-indigo-200 font-medium leading-relaxed text-base sm:text-lg">{selectedLetter.mouthPosition}</p>
                </div>
                <div className="bg-amber-50 dark:bg-amber-900/20 p-6 sm:p-8 rounded-3xl border border-amber-100 dark:border-amber-900/30">
                   <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2 text-amber-700 dark:text-amber-400"><AlertTriangle /> Common Mistake (आम गलती)</h3>
                   <p className="text-amber-800 dark:text-amber-200 font-medium leading-relaxed">{selectedLetter.commonMistake}</p>
                </div>
              </div>
            )}

            {activeModule === 3 && (
              <div className="animate-in fade-in duration-500 space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">A1-Level Words for "{selectedLetter.letter}"</h3>
                  <button 
                    onClick={() => speakGerman(selectedLetter.words.map(w => w.german).join(', '))}
                    className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 px-3 py-2 rounded-xl transition-all self-end sm:self-center"
                  >
                    <Volume2 size={16} /> Listen All
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {selectedLetter.words.map((word, idx) => (
                    <div key={idx} className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all group flex flex-col justify-between">
                       <div className="flex justify-between items-start mb-4">
                          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">
                            {word.german}
                          </div>
                          <button 
                            onClick={() => speakGerman(word.german)}
                            className="p-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all active:scale-95 shrink-0"
                          >
                             <Volume2 size={16} />
                          </button>
                       </div>
                       <div className="space-y-1.5">
                          <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 dark:text-indigo-500">Syllables: {word.syllables}</div>
                          <div className="text-sm font-bold text-slate-700 dark:text-slate-300">Mean: {word.hindi}</div>
                          <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
                            <span className="opacity-50">उच्चारण:</span> {word.uchar}
                          </div>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeModule === 4 && (
              <div className="animate-in fade-in duration-500">
                <div className="max-w-md mx-auto py-8 sm:py-12 text-center">
                   <div className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6 sm:mb-8 shadow-inner">
                      <HelpCircle size={32} sm:size={40} className="text-indigo-600 dark:text-indigo-400" />
                   </div>
                   <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-6 sm:mb-8 leading-tight">{selectedLetter.quiz.question}</h3>
                   
                   <button 
                    onClick={() => speakGerman(selectedLetter.letter)}
                    className="mb-8 sm:mb-10 px-6 py-3 bg-slate-900 dark:bg-indigo-600 text-white rounded-2xl flex items-center gap-3 font-bold mx-auto hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-all shadow-xl active:scale-95"
                   >
                     <Play size={18} fill="currentColor" /> Listen to the Sound
                   </button>

                   <div className="space-y-3 sm:space-y-4">
                      {selectedLetter.quiz.options.map((opt, i) => (
                        <button
                          key={i}
                          disabled={isCorrect === true}
                          onClick={() => handleQuizChoice(i)}
                          className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 font-bold transition-all flex items-center justify-between group ${
                            quizAnswer === i 
                              ? i === selectedLetter.quiz.correct 
                                ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500 text-emerald-700 dark:text-emerald-400 shadow-lg shadow-emerald-50 dark:shadow-emerald-900/20' 
                                : 'bg-red-50 dark:bg-red-900/20 border-red-500 text-red-700 dark:text-red-400'
                              : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-indigo-100 dark:hover:border-indigo-800 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                          }`}
                        >
                          <span className="text-base sm:text-lg">{opt}</span>
                          {quizAnswer === i && (
                            i === selectedLetter.quiz.correct 
                              ? <CheckCircle2 size={24} className="text-emerald-500" /> 
                              : <AlertTriangle size={24} className="text-red-500" />
                          )}
                        </button>
                      ))}
                   </div>

                   {quizAnswer !== null && (
                     <div className="mt-8 sm:mt-12 animate-in slide-in-from-top-4">
                        {isCorrect ? (
                           <div className="bg-emerald-500 text-white p-4 sm:p-6 rounded-3xl font-black text-base sm:text-lg flex items-center justify-center gap-3 shadow-xl shadow-emerald-100 dark:shadow-emerald-900/40">
                              <CheckCircle2 size={24} /> Shabaash! Sahi Jawab.
                           </div>
                        ) : (
                           <div className="text-red-600 dark:text-red-400 font-bold p-4 border border-red-100 dark:border-red-900/30 rounded-2xl bg-red-50 dark:bg-red-900/20">
                              Koshish karein! Sahi jawab <span className="underline">"{selectedLetter.quiz.options[selectedLetter.quiz.correct]}"</span> hai.
                           </div>
                        )}
                     </div>
                   )}
                </div>
              </div>
            )}
          </div>

          {/* Footer Navigation */}
          <footer className="p-3 sm:p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex justify-between items-center">
             <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 hidden sm:block">
               Letter {ALPHABET_CURRICULUM.findIndex(l => l.letter === selectedLetter.letter) + 1} of {ALPHABET_CURRICULUM.length}
             </div>
             <button 
               onClick={() => {
                 const idx = ALPHABET_CURRICULUM.findIndex(l => l.letter === selectedLetter.letter);
                 if (idx > 0) {
                   setSelectedLetter(ALPHABET_CURRICULUM[idx - 1]);
                   setActiveModule(1);
                   setQuizAnswer(null);
                   setIsCorrect(null);
                 }
               }}
               className="flex items-center gap-2 text-sm font-black text-slate-500 dark:text-slate-400 hover:gap-3 transition-all uppercase tracking-widest bg-white dark:bg-slate-800 px-4 py-3 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm"
             >
               Prev
             </button>
             <button 
               onClick={() => {
                 const idx = ALPHABET_CURRICULUM.findIndex(l => l.letter === selectedLetter.letter);
                 if (idx < ALPHABET_CURRICULUM.length - 1) {
                   setSelectedLetter(ALPHABET_CURRICULUM[idx + 1]);
                   setActiveModule(1);
                   setQuizAnswer(null);
                   setIsCorrect(null);
                 }
               }}
               className="flex items-center gap-2 text-sm font-black text-indigo-600 dark:text-indigo-400 hover:gap-3 transition-all uppercase tracking-widest bg-white dark:bg-slate-800 px-4 py-3 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm"
             >
               Next <ChevronRight size={18} />
             </button>
          </footer>
        </main>
      </div>
    </div>
  );
}
