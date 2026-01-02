
export enum LanguageLevel {
  Foundation = 'Foundation',
  A1 = 'A1',
  A2 = 'A2',
  B1 = 'B1'
}

// Added 'news' to ModuleType to fix assignment errors in tracking
export type ModuleType = 'grammar' | 'vocabulary' | 'speaking' | 'listening' | 'reading' | 'writing' | 'tests' | 'alphabet' | 'news';

export interface SentenceData {
  german: string;
  hindi: string;
  pronunciation: string;
}

export interface DailySentence extends SentenceData {
  id: string;
  level: LanguageLevel;
  topic: string;
}

export interface GrammarLesson {
  id: string;
  level: LanguageLevel;
  title: string;
  hindiTitle: string;
  hindiExplanation: string;
  structure: string;
  examples: SentenceData[]; // Must be 20-25
}

export interface VocabularyItem {
  id: string;
  topic: string;
  word: string;
  meaning: string;
  pronunciation: string;
  example: SentenceData; // Sentence must have german, hindi, pronunciation
  level: LanguageLevel;
}

export interface ListeningLesson {
  id: string;
  level: LanguageLevel;
  title: string;
  transcript: SentenceData[]; // Must be 20-25
  questions: {
    question: string;
    options: string[];
    correct: number;
  }[];
}

export interface ReadingPassage {
  id: string;
  level: LanguageLevel;
  title: string;
  sentences: SentenceData[]; // Must be 20-25
  keywords: { word: string; meaning: string }[];
}

export interface WritingTask {
  id: string;
  level: LanguageLevel;
  type: 'email' | 'letter' | 'essay' | 'form';
  prompt: string;
  promptHindi: string;
  structureTips: string[];
  modelAnswer: SentenceData[]; // Must be 20-25
}

export interface TestQuestion {
  id: string;
  level: LanguageLevel;
  question: string;
  options: string[];
  correctIndex: number;
}

// Added interfaces for missing types used in various pages
export interface NewsArticle {
  id: string;
  level: LanguageLevel;
  title: string;
  date: string;
  content: SentenceData[];
  summaryHindi: string;
  keyVocabulary: { word: string; meaning: string }[];
}

export interface Story {
  id: string;
  level: LanguageLevel;
  title: string;
  paragraphs: SentenceData[];
  vocabList: { word: string; meaning: string }[];
  moralHindi: string;
}

export interface AlphabetCurriculum {
  letter: string;
  pronunciation: string;
  hindiUchar: string;
  mouthPosition: string;
  commonMistake: string;
  words: {
    german: string;
    hindi: string;
    uchar: string;
    syllables: string;
  }[];
  quiz: {
    question: string;
    options: string[];
    correct: number;
  };
}