export type Language = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'bn' | 'gu' | 'kn' | 'as' | 'brx' | 'doi' | 'ks' | 'kok' | 'mai' | 'ml' | 'mni' | 'ne' | 'or' | 'pa' | 'sa' | 'sat' | 'sd' | 'ur';

export type QuestionCategory =
  | 'Pattern Recognition'
  | 'Number Series'
  | 'Logical Reasoning'
  | 'Verbal Analogies'
  | 'Spatial Reasoning'
  | 'Odd One Out';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  id: number;
  category: QuestionCategory;
  difficulty: Difficulty;
  points: number; // Raw score weight
  content: {
    en: {
      text: string;
      visual?: string | string[]; // Can be a grid or sequence representation
      options: string[];
    };
    hi: {
      text: string;
      visual?: string | string[];
      options: string[];
    };
    // Other languages fall back to EN if missing in the data object
  };
  correctAnswerIndex: number;
}

export interface UserInfo {
  age: number | null;
  gender: string;
}

export interface TestResult {
  rawScore: number;
  speedBonus: number;
  totalTime: number;
  iqScore: number;
  categoryScores: Record<QuestionCategory, { correct: number; total: number }>;
  category: string;
  percentile: number;
}

export type GameState =
  | 'WELCOME'
  | 'LANG_SELECT'
  | 'INFO_INPUT'
  | 'INSTRUCTIONS'
  | 'TEST'
  | 'CALCULATING'
  | 'RESULT';

