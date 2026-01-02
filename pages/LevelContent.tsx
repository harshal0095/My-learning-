
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  BookOpen, Languages, FileText, 
  PenTool, ClipboardCheck, ArrowLeft,
  Volume2, Info, Lock, AlertCircle, CheckCircle2,
  ChevronRight, HelpCircle
} from 'lucide-react';
import { 
  GRAMMAR_DATA, VOCAB_DATA, READING_DATA, WRITING_DATA, TEST_DATA, DAILY_SENTENCES
} from '../constants';
import { trackActivity, isModuleUnlocked, getProgress } from '../progressStore';
import { LanguageLevel, SentenceData, DailySentence } from '../types';

// --- Reusable Sentence Display Component ---
interface SentenceRowProps {
  data: SentenceData;
  index: number;
  showUchar: boolean;
}

const SentenceRow: React.FC<SentenceRowProps> = ({ data, index, showUchar }) => {
  const speak = (text: string) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="group border-b border-slate-100 dark:border-slate-800 last:border-0 py-4 lg:py-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors px-4 text-left">
      <div className="flex items-start gap-3 lg:gap-6">
        <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[9px] lg:text-[10px] font-black text-slate-400 shrink-0">
          {index + 1}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 lg:gap-3 mb-1 lg:mb-2">
            <span className="text-lg lg:text-xl font-bold text-slate-900 dark:text-slate-100 leading-tight">{data.german}</span>
            <button 
              onClick={() => speak(data.german)}
              className="p-1.5 lg:p-2 text-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 rounded-lg transition-all"
            >
              <Volume2 size={16} className="lg:w-[18px] lg:h-[18px]" />
            </button>
          </div>
          <div className="text-base lg:text-lg text-slate-600 dark:text-slate-400 font-medium mb-1">{data.hindi}</div>
          {showUchar && (
            <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20 px-2 lg:px-3 py-0.5 lg:py-1 rounded-md w-fit">
              Uchar: {data.pronunciation}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Module Views ---

const GrammarView = ({ level }: { level: LanguageLevel }) => {
  const lessons = GRAMMAR_DATA.filter(l => l.level === level);
  const [showUchar, setShowUchar] = useState(true);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const sync = () => setCompletedIds(new Set(getProgress().completedIds));
    sync();
    window.addEventListener('progressUpdate', sync);
    return () => window.removeEventListener('progressUpdate', sync);
  }, []);

  if (lessons.length === 0) {
    return (
      <div className="py-24 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <AlertCircle className="w-16 h-16 text-slate-200 dark:text-slate-800 mx-auto mb-6" />
        <h3 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-2">No Grammar Lessons Found</h3>
        <p className="text-sm lg:text-base text-slate-500 dark:text-slate-400 font-medium px-6">Lessons for {level} are coming soon.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 lg:space-y-12 animate-in fade-in duration-500">
      <div className="flex justify-end">
        <button 
          onClick={() => setShowUchar(!showUchar)}
          className="text-[10px] lg:text-xs font-black uppercase tracking-widest px-4 lg:px-6 py-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
        >
          {showUchar ? 'Hide Phonetics' : 'Show Phonetics'}
        </button>
      </div>
      {lessons.map(lesson => {
        const isDone = completedIds.has(lesson.id);
        return (
          <div key={lesson.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mb-8 lg:mb-12">
            <div className="p-6 lg:p-14 bg-slate-50 dark:bg-slate-800/30 border-b border-slate-100 dark:border-slate-800 text-left relative">
              {isDone && (
                <div className="absolute top-4 right-4 lg:top-10 lg:right-10 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 px-3 lg:px-4 py-1 lg:py-2 rounded-xl lg:rounded-2xl font-black text-[9px] lg:text-[10px] uppercase tracking-widest border border-emerald-100 dark:border-emerald-900/50">
                   <CheckCircle2 size={10} className="inline mr-1 lg:w-3.5 lg:h-3.5" /> Mastered
                </div>
              )}
              <div className="flex items-center gap-3 mb-4 pr-16 lg:pr-0">
                 <div className="w-8 h-8 lg:w-10 lg:h-10 bg-indigo-600 text-white rounded-lg lg:rounded-xl flex items-center justify-center shadow-lg shrink-0">
                    <BookOpen size={16} className="lg:w-5 lg:h-5" />
                 </div>
                 <h3 className="text-xl lg:text-3xl font-black text-slate-900 dark:text-white leading-tight">{lesson.title}</h3>
              </div>
              <p className="text-sm lg:text-lg text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-tight mb-4 lg:mb-6">{lesson.hindiTitle}</p>
              <div className="p-4 lg:p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium leading-relaxed shadow-sm text-sm lg:text-base">
                <div className="flex items-center gap-2 mb-3 lg:mb-4">
                  <Info size={14} className="text-indigo-400 lg:w-4 lg:h-4" />
                  <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Explanation</span>
                </div>
                {lesson.hindiExplanation}
                <div className="mt-4 lg:mt-6 pt-4 lg:pt-6 border-t border-slate-100 dark:border-slate-800">
                   <div className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Grammar Structure</div>
                   <code className="text-indigo-600 dark:text-indigo-400 font-bold text-base lg:text-lg">{lesson.structure}</code>
                </div>
              </div>
            </div>
            <div className="p-0">
              {lesson.examples.map((ex, i) => (
                <SentenceRow key={i} data={ex} index={i} showUchar={showUchar} />
              ))}
            </div>
            <div className="p-6 lg:p-10">
              <button 
                onClick={() => trackActivity(lesson.id, 'grammar', level, 10)}
                disabled={isDone}
                className={`w-full py-4 lg:py-6 rounded-2xl lg:rounded-3xl font-black text-xs lg:text-sm uppercase tracking-widest transition-all ${
                  isDone 
                    ? 'bg-emerald-500 text-white cursor-default' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'
                }`}
              >
                {isDone ? 'Topic Mastered' : 'Confirm Practice Session'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const VocabView = ({ level }: { level: LanguageLevel }) => {
  const vocab = VOCAB_DATA.filter(v => v.level === level);

  if (vocab.length === 0) {
    return (
      <div className="py-24 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <AlertCircle className="w-16 h-16 text-slate-200 dark:text-slate-800 mx-auto mb-6" />
        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Vocabulary Coming Soon</h3>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Vocabulary for {level} is currently being indexed.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:gap-8 animate-in fade-in duration-500">
      {vocab.map(item => (
        <div key={item.id} className="bg-white dark:bg-slate-900 p-6 lg:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all group text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 lg:mb-8">
            <span className="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-slate-100 dark:border-slate-700 w-fit">{item.topic}</span>
            <div className="flex gap-4 items-center">
               <div className="text-[10px] lg:text-xs font-black text-indigo-300 dark:text-indigo-400 italic">Uchar: {item.pronunciation}</div>
               <button className="p-2.5 lg:p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl lg:rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all"><Volume2 size={18} className="lg:w-5 lg:h-5" /></button>
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <h3 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-2">{item.word}</h3>
              <div className="text-xl lg:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">{item.meaning}</div>
            </div>
            <div className="p-6 lg:p-8 bg-slate-50 dark:bg-slate-800/30 rounded-3xl border border-slate-100 dark:border-slate-800">
               <h4 className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 lg:mb-4">Example Sentence</h4>
               <p className="text-lg lg:text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">{item.example.german}</p>
               <p className="text-base lg:text-lg text-slate-600 dark:text-slate-400 font-medium mb-3">{item.example.hindi}</p>
               <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Uchar: {item.example.pronunciation}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ReadingView = ({ level }: { level: LanguageLevel }) => {
  const passages = READING_DATA.filter(r => r.level === level);

  if (passages.length === 0) {
    return (
      <div className="py-24 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <AlertCircle className="w-16 h-16 text-slate-200 dark:text-slate-800 mx-auto mb-6" />
        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Reading Texts Coming Soon</h3>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Texts for {level} are being prepared.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 lg:space-y-12 animate-in fade-in duration-500">
      {passages.map(p => (
        <div key={p.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-6 lg:p-14 text-left">
          <h3 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white mb-6 lg:mb-8 uppercase tracking-tighter leading-tight">{p.title}</h3>
          <div className="space-y-6 lg:space-y-8 mb-8 lg:mb-12">
            {p.sentences.map((s, i) => (
              <div key={i} className="space-y-1.5 lg:space-y-2">
                <p className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug">{s.german}</p>
                <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 font-medium italic">{s.hindi}</p>
                <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Uchar: {s.pronunciation}</div>
              </div>
            ))}
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/30 p-5 lg:p-8 rounded-3xl border border-slate-100 dark:border-slate-800">
            <h4 className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4 lg:mb-6">Key Terms</h4>
            <div className="flex flex-wrap gap-3 lg:gap-4">
              {p.keywords.map((kw, i) => (
                <div key={i} className="px-4 lg:px-6 py-1.5 lg:py-2 bg-white dark:bg-slate-900 rounded-full border border-slate-100 dark:border-slate-800 flex items-center gap-2 lg:gap-3">
                  <span className="font-black text-xs lg:text-sm text-indigo-600 dark:text-indigo-400">{kw.word}</span>
                  <span className="text-slate-400 text-[10px] lg:text-xs">=</span>
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] lg:text-xs font-bold">{kw.meaning}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const TypingPracticeView = ({ level }: { level: LanguageLevel }) => {
  const sentences = DAILY_SENTENCES.filter(s => s.level === level);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentSentence = sentences[currentIndex];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUserInput(value);
    
    if (value === currentSentence.german) {
      setIsCorrect(true);
      setShowFeedback(true);
      trackActivity(`typing-${currentSentence.id}`, 'writing', level, 5);
    } else {
      setIsCorrect(false);
      if (value.length >= currentSentence.german.length) {
        setShowFeedback(true);
      } else {
        setShowFeedback(false);
      }
    }
  };

  const nextSentence = () => {
    setCurrentIndex((prev) => (prev + 1) % sentences.length);
    setUserInput('');
    setShowFeedback(false);
    setIsCorrect(false);
  };

  const speak = (text: string) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    window.speechSynthesis.speak(utter);
  };

  if (!currentSentence) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 lg:space-y-12 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 lg:p-16 text-center">
        <div className="flex justify-center mb-6 lg:mb-8">
           <div className="px-4 lg:px-6 py-1.5 lg:py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-[9px] lg:text-[10px] font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-800">
             {currentSentence.topic} • Practice {currentIndex + 1}/{sentences.length}
           </div>
        </div>

        <div className="space-y-4 lg:space-y-6 mb-8 lg:mb-12">
          <div className="flex items-center justify-center gap-3 lg:gap-4">
            <h3 className="text-2xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-tight">
              {currentSentence.german}
            </h3>
            <button 
              onClick={() => speak(currentSentence.german)}
              className="p-3 lg:p-4 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl lg:rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-lg"
            >
              <Volume2 size={20} className="lg:w-6 lg:h-6" />
            </button>
          </div>
          <p className="text-lg lg:text-2xl text-slate-500 dark:text-slate-400 font-medium italic">
            {currentSentence.hindi}
          </p>
          <div className="text-[9px] lg:text-xs font-black uppercase tracking-[0.2em] text-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/10 px-3 lg:px-4 py-1.5 lg:py-2 rounded-lg lg:rounded-xl w-fit mx-auto">
            Uchar: {currentSentence.pronunciation}
          </div>
        </div>

        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            value={userInput}
            onChange={handleInputChange}
            placeholder="Type the German sentence here..."
            className={`w-full p-4 lg:p-8 rounded-2xl lg:rounded-3xl border-2 lg:border-4 bg-slate-50 dark:bg-slate-800/50 text-lg lg:text-2xl font-bold text-center transition-all outline-none ${
              showFeedback 
                ? isCorrect 
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 shadow-lg shadow-emerald-500/20' 
                  : 'border-red-400 text-red-600'
                : 'border-slate-100 dark:border-slate-800 focus:border-indigo-500 text-slate-900 dark:text-white'
            }`}
            autoFocus
          />
          {isCorrect && (
            <div className="absolute -top-3 -right-3 lg:-top-4 lg:-right-4 bg-emerald-500 text-white w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <CheckCircle2 size={20} className="lg:w-6 lg:h-6" />
            </div>
          )}
        </div>

        <div className="mt-8 lg:mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-3">
            <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Your Progress</div>
            <div className="h-1.5 lg:h-2 w-40 lg:w-48 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 transition-all duration-500" 
                style={{ width: `${((currentIndex + 1) / sentences.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <button
            onClick={nextSentence}
            className={`w-full sm:w-auto px-8 lg:px-10 py-4 lg:py-6 rounded-2xl lg:rounded-3xl font-black text-xs lg:text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
              isCorrect 
                ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-xl' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            Next Sentence <ChevronRight size={18} className="lg:w-5 lg:h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 lg:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-center shadow-sm">
          <div className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 lg:mb-2">Accuracy</div>
          <div className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white">High</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 lg:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-center shadow-sm">
          <div className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 lg:mb-2">Speed</div>
          <div className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white">Normal</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 lg:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-center shadow-sm">
          <div className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 lg:mb-2">Points</div>
          <div className="text-2xl lg:text-3xl font-black text-indigo-600 dark:text-indigo-400">+{currentIndex * 5}</div>
        </div>
      </div>
    </div>
  );
};

const WritingView = ({ level }: { level: LanguageLevel }) => {
  const [activeTab, setActiveTab] = useState<'typing' | 'tasks'>('typing');
  const tasks = WRITING_DATA.filter(w => w.level === level);

  return (
    <div className="space-y-8 lg:space-y-12">
      <div className="flex justify-center">
        <div className="bg-white dark:bg-slate-900 p-1.5 lg:p-2 rounded-2xl lg:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex gap-1 lg:gap-2">
          <button
            onClick={() => setActiveTab('typing')}
            className={`px-4 lg:px-8 py-2.5 lg:py-4 rounded-xl lg:rounded-2xl text-[10px] lg:text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'typing'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            Typing
          </button>
          <button
            onClick={() => setActiveTab('tasks')}
            className={`px-4 lg:px-8 py-2.5 lg:py-4 rounded-xl lg:rounded-2xl text-[10px] lg:text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'tasks'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            Tasks
          </button>
        </div>
      </div>

      {activeTab === 'typing' ? (
        <TypingPracticeView level={level} />
      ) : (
        <div className="space-y-8 lg:space-y-12 animate-in fade-in duration-500">
          {tasks.length === 0 ? (
            <div className="py-12 lg:py-24 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
              <AlertCircle className="w-12 h-12 lg:w-16 lg:h-16 text-slate-200 dark:text-slate-800 mx-auto mb-4 lg:mb-6" />
              <h3 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-2">Writing Tasks Coming Soon</h3>
              <p className="text-sm lg:text-base text-slate-500 dark:text-slate-400 font-medium">Formal writing exercises for {level} are in development.</p>
            </div>
          ) : (
            tasks.map(t => (
              <div key={t.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-6 lg:p-14 text-left">
                <div className="mb-8 lg:mb-10">
                  <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2 block">{t.type} Task</span>
                  <h3 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-tight">{t.prompt}</h3>
                  <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 font-medium italic mt-2">{t.promptHindi}</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                  <div className="bg-slate-50 dark:bg-slate-800/30 p-6 lg:p-8 rounded-3xl border border-slate-100 dark:border-slate-800">
                    <h4 className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4 lg:mb-6 flex items-center gap-2"><PenTool size={14} /> Structure Tips</h4>
                    <ul className="space-y-3 lg:space-y-4">
                      {t.structureTips.map((tip, i) => (
                        <li key={i} className="flex items-center gap-3 text-xs lg:text-sm font-bold text-slate-700 dark:text-slate-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"></div> {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-900 dark:bg-slate-800/50 p-6 lg:p-8 rounded-3xl text-white">
                    <h4 className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4 lg:mb-6">Model Answer</h4>
                    <div className="space-y-4 lg:space-y-6">
                      {t.modelAnswer.map((line, i) => (
                        <div key={i}>
                          <p className="text-indigo-400 dark:text-indigo-300 font-bold text-base lg:text-lg">{line.german}</p>
                          <p className="text-[10px] lg:text-xs text-slate-500 dark:text-slate-400 italic mt-1">{line.hindi}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

const TestsView = ({ level }: { level: LanguageLevel }) => {
  const tests = TEST_DATA.filter(t => t.level === level);

  if (tests.length === 0) {
    return (
      <div className="py-12 lg:py-24 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <HelpCircle className="w-12 h-12 lg:w-16 lg:h-16 text-slate-200 dark:text-slate-800 mx-auto mb-4 lg:mb-6" />
        <h3 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-2">Tests Coming Soon</h3>
        <p className="text-sm lg:text-base text-slate-500 dark:text-slate-400 font-medium">Evaluation quizzes for {level} will be active soon.</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-6 lg:py-12 text-center animate-in zoom-in duration-500">
      <div className="w-16 h-16 lg:w-20 lg:h-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6 lg:mb-8 shadow-inner">
        <ClipboardCheck size={32} className="lg:w-10 lg:h-10 text-indigo-600 dark:text-indigo-400" />
      </div>
      <h2 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-6 lg:mb-8 tracking-tighter uppercase">Knowledge Check</h2>
      <div className="space-y-6 lg:space-y-8">
        {tests.map(q => (
          <div key={q.id} className="bg-white dark:bg-slate-900 p-6 lg:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm text-left">
            <h3 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-6 lg:mb-10 leading-tight underline decoration-indigo-500 decoration-4 underline-offset-8">{q.question}</h3>
            <div className="space-y-3 lg:space-y-4">
              {q.options.map((opt, i) => (
                <button 
                  key={i}
                  className="w-full p-4 lg:p-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-2xl lg:rounded-3xl text-left font-bold text-sm lg:text-base text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-500 transition-all flex justify-between items-center group"
                >
                  {opt}
                  <ChevronRight size={16} className="text-slate-300 lg:w-4 lg:h-4 opacity-0 group-hover:opacity-100 transition-all" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function LevelContent() {
  const { levelId, moduleId } = useParams();
  const level = (levelId?.toUpperCase() as LanguageLevel) || LanguageLevel.A1;
  const isLocked = moduleId ? !isModuleUnlocked(level, moduleId) : false;

  const modules = [
    { id: 'grammar', name: 'Grammar', icon: BookOpen, hindi: 'व्याकरण', desc: 'Core structural rules explained in Hindi context.' },
    { id: 'vocabulary', name: 'Vocabulary', icon: Languages, hindi: 'शब्दकोश', desc: 'Topic-wise German vocabulary lists.' },
    { id: 'reading', name: 'Reading', icon: FileText, hindi: 'पढ़ना', desc: 'Articles and short texts for comprehension.' },
    { id: 'writing', name: 'Writing', icon: PenTool, hindi: 'लिखना', desc: 'Interactive typing practice and formal construction.' },
    { id: 'tests', name: 'Tests', icon: ClipboardCheck, hindi: 'अभ्यास', desc: 'Evaluation with pass/fail tracking.' },
  ];

  if (moduleId) {
    if (isLocked) {
      return (
        <div className="py-12 lg:py-24 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
          <div className="w-16 h-16 lg:w-20 lg:h-20 bg-slate-50 dark:bg-slate-800 text-slate-300 dark:text-slate-600 rounded-full flex items-center justify-center mx-auto mb-6 lg:mb-8"><Lock size={32} className="lg:w-10 lg:h-10" /></div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">Module Locked</h2>
          <p className="text-sm lg:text-base text-slate-500 dark:text-slate-400 mb-8 max-w-sm mx-auto font-medium">Please complete at least one Grammar and Vocabulary lesson in {level} to unlock this module.</p>
          <Link to={`/level/${levelId}`} className="px-8 lg:px-10 py-3 lg:py-4 bg-indigo-600 text-white rounded-xl lg:rounded-2xl font-black shadow-lg hover:bg-indigo-700 transition-all inline-block uppercase tracking-widest text-[10px] lg:text-xs">Back to Modules</Link>
        </div>
      );
    }

    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <header className="mb-8 lg:mb-12 flex items-center justify-between">
          <Link to={`/level/${levelId}`} className="flex items-center gap-2 text-[10px] lg:text-xs font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors shrink-0"><ArrowLeft size={16} /> <span className="hidden sm:inline">Dashboard</span></Link>
          <div className="px-4 lg:px-6 py-1.5 lg:py-2 bg-slate-900 dark:bg-slate-800 text-white rounded-lg lg:rounded-xl text-[9px] lg:text-[10px] font-black uppercase tracking-widest truncate ml-4">{level} • {moduleId}</div>
        </header>

        {moduleId === 'grammar' && <GrammarView level={level} />}
        {moduleId === 'vocabulary' && <VocabView level={level} />}
        {moduleId === 'reading' && <ReadingView level={level} />}
        {moduleId === 'writing' && <WritingView level={level} />}
        {moduleId === 'tests' && <TestsView level={level} />}
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
      <header className="mb-8 lg:mb-16">
        <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400 font-black text-[10px] uppercase tracking-[0.3em] mb-4"><Info size={14} /> Goethe-Institut Syllabus</div>
        <h1 className="text-4xl lg:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 leading-none uppercase">Level {level} <br className="sm:hidden" /><span className="text-indigo-600 dark:text-indigo-400">Curriculum</span></h1>
        <p className="text-lg lg:text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
           Deep-dive training with real-world examples and structured modules.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {modules.map(m => {
          const locked = m.id === 'tests' && !isModuleUnlocked(level, 'tests');
          return (
            <Link 
              key={m.id}
              to={locked ? '#' : `/level/${levelId}/${m.id}`}
              className={`bg-white dark:bg-slate-900 p-6 lg:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all group flex flex-col justify-between ${locked ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:border-indigo-300 dark:hover:border-indigo-800 hover:shadow-2xl hover:shadow-indigo-50 dark:hover:shadow-indigo-900/20'}`}
            >
              <div>
                <div className="flex justify-between items-start mb-8 lg:mb-10">
                  <div className={`w-12 h-12 lg:w-14 lg:h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center transition-all ${!locked && 'group-hover:bg-indigo-600 group-hover:text-white group-hover:rotate-6'}`}>
                    {locked ? <Lock size={20} className="text-slate-300 dark:text-slate-600 lg:w-6 lg:h-6" /> : <m.icon size={24} className="text-slate-400 group-hover:text-white lg:w-7 lg:h-7" />}
                  </div>
                </div>
                <h3 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-1">{m.name}</h3>
                <div className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-3 lg:mb-4">{m.hindi}</div>
                <p className="text-[11px] lg:text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{m.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
