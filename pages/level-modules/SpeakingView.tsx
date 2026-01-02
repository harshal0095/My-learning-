
import React, { useState, useEffect, useRef } from 'react';
import { Mic, Play, MessageSquare, BrainCircuit, Sparkles, CheckCircle, Volume2, AlertCircle } from 'lucide-react';

const SpeakingView: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState<null | string>(null);
  const [supported, setSupported] = useState(true);

  // Use SpeechRecognition API if available
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'de-DE';
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const result = event.results[0][0].transcript;
        setTranscript(result);
        analyzePronunciation(result);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error(event.error);
        setIsRecording(false);
      };
    } else {
      setSupported(false);
    }
  }, []);

  const analyzePronunciation = (userText: string) => {
    // Basic evaluation logic
    const target = "Guten Tag"; // Example target
    if (userText.toLowerCase().includes("guten")) {
      setFeedback("Bahut badhiya! 'Guten' ka ucharan bilkul sahi hai. 'Tag' ko thoda aur spaṣṭ boleiye.");
    } else {
      setFeedback("Koshish achhi hai. Kripaya ek baar native speaker ko sunein aur fir se koshish karein.");
    }
  };

  const startRecording = () => {
    if (!recognitionRef.current) return;
    setTranscript('');
    setFeedback(null);
    setIsRecording(true);
    recognitionRef.current.start();
  };

  const phrases = [
    { german: "Guten Tag", hindi: "नमस्ते", pronunciation: "गुटन टाग", level: "A1" },
    { german: "Wie geht es Ihnen?", hindi: "आप कैसे हैं?", pronunciation: "वी गेट एस ईनन?", level: "A1" },
    { german: "Ich lerne Deutsch.", hindi: "मैं जर्मन सीख रहा हूँ।", pronunciation: "इश लर्ने डोयच।", level: "A1" }
  ];

  return (
    <div className="space-y-8 md:space-y-12">
      <div>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Speaking Practice (Sprechen)</h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm md:text-base">अपनी ज़ुबान खोलें – AI के साथ सही उच्चारण सीखें।</p>
      </div>

      {!supported && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 p-4 rounded-2xl flex items-center gap-3 text-amber-700 dark:text-amber-400 text-sm">
          <AlertCircle size={18} />
          Speech recognition is not supported in this browser. Please use Chrome or Safari.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <div className="bg-white dark:bg-slate-900 p-6 md:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm text-center relative overflow-hidden">
            <div className="mb-8 md:mb-10">
              <span className="inline-block px-4 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">Real-time Feedback</span>
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-2">Guten Tag</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-base md:text-lg">हिन्दी उच्चारण: <span className="text-indigo-600 dark:text-indigo-400">गुटन टाग</span></p>
            </div>

            <div className="flex flex-col items-center">
              <button 
                onClick={startRecording}
                disabled={isRecording || !supported}
                className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center transition-all ${isRecording ? 'bg-red-500 animate-pulse text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-100 dark:shadow-none hover:scale-105'}`}
              >
                <Mic size={32} className="md:w-9 md:h-9" />
              </button>
              <p className="mt-6 text-[10px] md:text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em]">
                {isRecording ? "Listening to you..." : "Click & Speak"}
              </p>
            </div>

            {transcript && (
              <div className="mt-8 text-slate-400 dark:text-slate-500 text-sm font-medium break-words">
                You said: <span className="text-slate-900 dark:text-white font-bold">"{transcript}"</span>
              </div>
            )}

            {feedback && (
              <div className="mt-8 md:mt-12 p-6 md:p-8 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl border border-indigo-100 dark:border-indigo-800/50 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-indigo-600 p-2 rounded-xl text-white">
                    <BrainCircuit size={20} />
                  </div>
                  <span className="text-xs md:text-sm font-black uppercase tracking-widest text-indigo-700 dark:text-indigo-400">AI Feedback (हिन्दी में)</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 font-medium text-sm md:text-base leading-relaxed mb-6 break-words">
                  {feedback}
                </p>
                <div className="flex flex-wrap gap-3 md:gap-4">
                  <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-black text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 border border-emerald-100 dark:border-emerald-900/50 px-3 py-1.5 rounded-full uppercase">
                    <CheckCircle size={14} /> Pronunciation: Good
                  </div>
                  <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-black text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900/50 px-3 py-1.5 rounded-full uppercase">
                    <Sparkles size={14} /> Energy: High
                  </div>
                </div>
              </div>
            )}
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 dark:bg-indigo-900/10 blur-3xl -z-10 rounded-full"></div>
          </div>

          <div className="bg-slate-900 dark:bg-slate-900/80 rounded-3xl p-6 md:p-8 text-white border border-slate-800">
            <h4 className="font-black uppercase tracking-widest text-[10px] md:text-xs mb-6 flex items-center gap-2">
              <MessageSquare size={16} className="text-indigo-400" /> Teaching Moment (हिन्दी में)
            </h4>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6 break-words">
              जर्मन में 'G' का उच्चारण अक्सर 'ग' की तरह होता है। 'Tag' के अंत में 'g' का साउंड 'क' जैसा सुनाई दे सकता है, जिसे 'Final Devoicing' कहते हैं।
            </p>
            <div className="bg-slate-800 p-4 md:p-6 rounded-2xl border border-slate-700 flex justify-between items-center gap-4">
              <div>
                <div className="text-indigo-400 font-black text-base md:text-lg">Tag</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Sounds like: TAK</div>
              </div>
              <button className="p-3 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-colors shrink-0">
                <Volume2 size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4 md:space-y-6">
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-4">Selected Phrases</h4>
          {phrases.map((p, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-5 md:p-6 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all group cursor-pointer shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <h5 className="text-base md:text-lg font-black text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors break-words">{p.german}</h5>
                <span className="text-[8px] font-black px-2 py-0.5 bg-slate-50 dark:bg-slate-800 rounded-full text-slate-400 dark:text-slate-500">{p.level}</span>
              </div>
              <div className="space-y-1 mb-6">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium italic break-words">{p.hindi}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 dark:text-indigo-500 break-words">उच्चारण: {p.pronunciation}</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-all">
                Practice Now <Play size={12} fill="currentColor" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpeakingView;
