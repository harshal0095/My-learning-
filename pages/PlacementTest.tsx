
import React, { useState } from 'react';
import { ArrowRight, CheckCircle, RefreshCcw, Award, ChevronRight, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const PlacementTest: React.FC = () => {
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "Wie ____ du?", options: ["heißt", "heißest", "heißen", "heiß"], correct: 0 },
    { q: "Ich ____ aus Indien.", options: ["bin", "komme", "wohne", "heißt"], correct: 1 },
    { q: "Das ist ____ Buch (neuter).", options: ["ein", "eine", "einer", "eines"], correct: 0 },
    { q: "Wo ____ ihr gestern?", options: ["seid", "wart", "warten", "sind"], correct: 1 },
    { q: "Ich habe das Auto ____.", options: ["gekauft", "kaufen", "kaufe", "gekaufe"], correct: 0 }
  ];

  const handleAnswer = (idx: number) => {
    if (idx === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStep('result');
    }
  };

  const getRecommendedLevel = () => {
    const percent = (score / questions.length) * 100;
    if (percent < 40) return { level: 'A1', desc: 'Start from the basics. You have zero or very little knowledge.' };
    if (percent < 80) return { level: 'A2', desc: 'You know the basics! We recommend starting at the A2 level.' };
    return { level: 'B1', desc: 'Great job! You are ready to tackle Intermediate B1 concepts.' };
  };

  if (step === 'intro') {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 md:p-6 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-xl w-full bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-10 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-6 md:mb-8">
            <Award size={24} className="md:w-8 md:h-8" />
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-4">Placement Test</h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            Find out your current German proficiency in less than 5 minutes. 
            यह टेस्ट तय करेगा कि आपको कौन से लेवल से शुरू करना चाहिए।
          </p>
          <div className="space-y-3 mb-10 text-left">
            <div className="flex items-center gap-3 text-xs md:text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
              <CheckCircle size={16} className="text-emerald-500 shrink-0" />
              <span>5 Realistic Multiple Choice Questions</span>
            </div>
            <div className="flex items-center gap-3 text-xs md:text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
              <CheckCircle size={16} className="text-emerald-500 shrink-0" />
              <span>Instant evaluation & level assignment</span>
            </div>
          </div>
          <button 
            onClick={() => setStep('quiz')}
            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 dark:shadow-none transition-all flex items-center justify-center gap-2 text-sm md:text-base"
          >
            Start Test Now <ArrowRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  if (step === 'quiz') {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 md:p-6 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-xl w-full bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-10 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-6 gap-4">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mb-8 md:mb-10">
            <div className="h-full bg-indigo-600 transition-all duration-300 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
          
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-6 md:mb-8 break-words">{questions[currentQuestion].q}</h2>
          <div className="grid grid-cols-1 gap-3">
            {questions[currentQuestion].options.map((opt, idx) => (
              <button 
                key={idx}
                onClick={() => handleAnswer(idx)}
                className="w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all font-medium text-slate-700 dark:text-slate-300 flex items-center justify-between group text-sm md:text-base"
              >
                <span className="break-words pr-4">{opt}</span>
                <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-500 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const result = getRecommendedLevel();

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 md:p-6 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-xl w-full bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-10 border border-slate-200 dark:border-slate-800 shadow-sm text-center animate-in zoom-in duration-500">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy size={32} className="md:w-10 md:h-10" />
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-2">Results are in!</h2>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mb-8 md:mb-10">Based on your performance, you should start with:</p>
        
        <div className="bg-indigo-600 rounded-2xl md:rounded-3xl p-8 md:p-10 text-white mb-8 md:mb-10 shadow-xl shadow-indigo-100 dark:shadow-none relative overflow-hidden">
          <div className="text-5xl md:text-6xl font-black mb-4">{result.level}</div>
          <div className="text-base md:text-lg font-bold text-indigo-100 mb-4 tracking-wide uppercase">{result.level === 'A1' ? 'Beginner' : result.level === 'A2' ? 'Elementary' : 'Intermediate'}</div>
          <p className="text-xs md:text-sm text-indigo-200 break-words">{result.desc}</p>
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Award size={100} className="md:w-[120px] md:h-[120px]" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link to={`/level/${result.level.toLowerCase()}`} className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors text-sm md:text-base">
            Go to Level {result.level}
          </Link>
          <button 
            onClick={() => {
              setStep('intro');
              setScore(0);
              setCurrentQuestion(0);
            }}
            className="flex-1 py-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
          >
            <RefreshCcw size={18} /> Retake Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlacementTest;
