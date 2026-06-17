export interface Word {
  id: string;
  english: string;
  uzbek: string;
  unit: string;
}

export interface UnitData {
  unit: string;
  words: Omit<Word, 'id' | 'unit'>[];
}

export interface UnitProgress {
  seen: string[];     // Array of seen Word.id
  known: string[];    // Array of known Word.id
  hard: string[];     // Array of difficult Word.id
  best: number;       // Best quiz percentage score (0-100)
  attempts: number;   // Number of quiz attempts
  last?: {
    percent: number;
    correct: number;
    wrong: number;
    total: number;
  };
}

export type Theme = 'dark' | 'light';

export type ActiveTab = 'cards' | 'words' | 'quiz' | 'results';
