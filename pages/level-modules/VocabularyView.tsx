
import React, { useState } from 'react';
import { Search, Play, Volume2, Bookmark, Languages } from 'lucide-react';
import { VOCAB_DATA } from '../../constants';
import { useParams } from 'react-router-dom';

const VocabularyView: React.FC = () => {
  const { levelId } = useParams();
  const currentLevel = levelId?.toUpperCase() || 'A1';
  const vocab = VOCAB_DATA.filter(v => v.level === currentLevel);
  const [searchTerm, setSearchTerm] = useState('');

  // Fixed property names to match VocabularyItem interface
  const filteredVocab = vocab.filter(v => 
    v.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.meaning.includes(searchTerm)
  );

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">Wortschatz (Vocabulary)</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Essential words for Level {currentLevel}</p>
        </div>
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search German or Hindi..."
            className="pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64 text-slate-900 dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredVocab.length > 0 ? filteredVocab.map((item) => (
          <div key={item.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-start justify-between mb-3">
              <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded">
                {item.topic}
              </span>
              <button className="text-slate-300 dark:text-slate-600 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <Bookmark size={18} />
              </button>
            </div>
            
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors break-words">
                {item.word}
              </h3>
              <button className="p-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-600 hover:text-white transition-all">
                <Volume2 size={16} />
              </button>
            </div>

            <div className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-4 break-words">
              हिन्दी अर्थ: <span className="text-slate-700 dark:text-slate-300">{item.meaning}</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Example Sentence</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 italic font-medium leading-relaxed break-words">
                "{item.example.german}"
              </p>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-20 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500">
            No vocabulary matches found.
          </div>
        )}
      </div>

      <div className="bg-indigo-600 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-sm">
          <h3 className="text-lg md:text-xl font-bold mb-2">Practice with Audio</h3>
          <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
            Listen to 500+ A1 level words with standard German pronunciation and Hindi translation.
          </p>
          <button className="w-full sm:w-auto px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm shadow-lg hover:bg-indigo-50 transition-colors flex items-center justify-center sm:justify-start gap-2">
            <Play size={16} fill="currentColor" /> Start Audio Session
          </button>
        </div>
        <Languages className="absolute -right-8 -bottom-8 w-32 md:w-48 h-32 md:h-48 text-white/10" />
      </div>
    </div>
  );
};

export default VocabularyView;
