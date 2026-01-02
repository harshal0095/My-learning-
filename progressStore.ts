
import { ALPHABET_CURRICULUM, GRAMMAR_DATA, VOCAB_DATA, READING_DATA } from './constants';
import { LanguageLevel } from './types';

export interface UserActivity {
  id: string;
  type: 'alphabet' | 'grammar' | 'vocabulary' | 'speaking' | 'listening' | 'reading' | 'writing' | 'tests' | 'news';
  level: LanguageLevel | 'Foundation';
  timestamp: number;
  duration: number; // in minutes
}

export interface ProgressState {
  completedIds: Set<string>;
  activities: UserActivity[];
}

const STORAGE_KEY = 'deutschpath_user_progress';

const isStorageAvailable = () => {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
};

export const getProgress = (): ProgressState => {
  if (!isStorageAvailable()) return { completedIds: new Set(), activities: [] };
  
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return { completedIds: new Set(), activities: [] };
  
  try {
    const parsed = JSON.parse(data);
    return {
      completedIds: new Set(parsed.completedIds || []),
      activities: parsed.activities || []
    };
  } catch (e) {
    return { completedIds: new Set(), activities: [] };
  }
};

export const saveProgress = (state: ProgressState) => {
  if (!isStorageAvailable()) return;
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    completedIds: Array.from(state.completedIds),
    activities: state.activities
  }));
  window.dispatchEvent(new Event('progressUpdate'));
};

export const resetProgress = () => {
  if (isStorageAvailable()) {
    localStorage.removeItem(STORAGE_KEY);
  }
  window.dispatchEvent(new Event('progressUpdate'));
};

export const trackActivity = (id: string, type: UserActivity['type'], level: UserActivity['level'], duration: number = 2) => {
  const state = getProgress();
  state.completedIds.add(id);
  state.activities.push({ id, type, level, duration, timestamp: Date.now() });
  saveProgress(state);
};

export const isModuleUnlocked = (level: LanguageLevel, moduleType: string): boolean => {
  const state = getProgress();
  if (moduleType === 'tests') {
    const grammarDone = GRAMMAR_DATA.filter(g => g.level === level).some(g => state.completedIds.has(g.id));
    const vocabDone = VOCAB_DATA.filter(v => v.level === level).some(v => state.completedIds.has(v.id));
    return grammarDone && vocabDone;
  }
  return true;
};

export const getLevelStats = (level: LanguageLevel | 'Foundation') => {
  const state = getProgress();
  let totalItems = 0;
  let completedCount = 0;

  if (level === 'Foundation') {
    totalItems = ALPHABET_CURRICULUM.length;
    ALPHABET_CURRICULUM.forEach(item => { if (state.completedIds.has(item.letter)) completedCount++; });
  } else {
    const modules = [
      ...GRAMMAR_DATA.filter(g => g.level === level),
      ...VOCAB_DATA.filter(v => v.level === level),
      ...READING_DATA.filter(r => r.level === level)
    ];
    totalItems = modules.length;
    modules.forEach(i => { if (state.completedIds.has(i.id)) completedCount++; });
  }

  return {
    total: totalItems,
    completed: completedCount,
    percentage: totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0
  };
};

export const calculateStreak = (activities: UserActivity[]): number => {
  if (!activities || activities.length === 0) return 0;
  const uniqueDays = Array.from(new Set(activities.map(a => new Date(a.timestamp).toDateString()))).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  if (uniqueDays[0] !== today && uniqueDays[0] !== yesterday) return 0;
  let streak = 0;
  let currentCheck = new Date(uniqueDays[0]);
  for (let i = 0; i < uniqueDays.length; i++) {
    const dayDate = new Date(uniqueDays[i]);
    if (Math.floor((currentCheck.getTime() - dayDate.getTime()) / 86400000) <= 1) {
      streak++;
      currentCheck = dayDate;
    } else break;
  }
  return streak;
};

export const getLastActivity = (activities: UserActivity[]) => activities && activities.length > 0 ? activities[activities.length - 1] : null;
