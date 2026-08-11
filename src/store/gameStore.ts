import { create } from 'zustand';
import { GameState, Language, UserInfo, Question, TestResult } from '../types';
import { generateAllQuestions } from '../utils/questionGenerator';
import { sounds } from '../utils/sounds';

interface GameStore {
  language: Language;
  gameState: GameState;
  userInfo: UserInfo;
  
  testSequence: Question[];
  currentQuestionIndex: number;
  answers: Record<number, { answerIndex: number | null; timeTaken: number; timeLimit: number }>;
  result: TestResult | null;
  isMuted: boolean;
  
  setLanguage: (lang: Language) => void;
  setGameState: (state: GameState) => void;
  setUserInfo: (info: Partial<UserInfo>) => void;
  toggleMute: () => void;
  startGame: () => void;
  answerQuestion: (questionId: number, answerIndex: number | null, timeTaken: number, timeLimit: number) => void;
  calculateResult: () => void;
  resetGame: () => void;
}

function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

function buildSequence(age: number | null): Question[] {
  const allQuestions = generateAllQuestions();
  
  // Logic: 2 Easy (Warmup) -> then random mix of 8 Easy, 12 Medium, 10 Hard. Total = 32.
  const easyPool = shuffleArray(allQuestions.filter(q => q.difficulty === 'Easy'));
  const mediumPool = shuffleArray(allQuestions.filter(q => q.difficulty === 'Medium'));
  const hardPool = shuffleArray(allQuestions.filter(q => q.difficulty === 'Hard'));
  
  // We need at least 10 easy, 12 medium, 10 hard.
  // In reality, we have 15, 20, 15 so we are good.
  const warmup = easyPool.slice(0, 2);
  const remainingEasy = easyPool.slice(2, 10);
  const selectedMedium = mediumPool.slice(0, 12);
  const selectedHard = hardPool.slice(0, 10);
  
  const rest = shuffleArray([...remainingEasy, ...selectedMedium, ...selectedHard]);
  return [...warmup, ...rest];
}

export const useGameStore = create<GameStore>((set, get) => ({
  language: 'en',
  gameState: 'WELCOME',
  userInfo: { age: null, gender: '' },
  
  testSequence: [],
  currentQuestionIndex: 0,
  answers: {},
  result: null,
  isMuted: false,

  setLanguage: (lang) => set({ language: lang }),
  setGameState: (state) => set({ gameState: state }),
  setUserInfo: (info) => set((state) => ({ userInfo: { ...state.userInfo, ...info } })),
  toggleMute: () => set((state) => {
    sounds.setMuted(!state.isMuted);
    return { isMuted: !state.isMuted };
  }),
  
  startGame: () => {
    sounds.init();
    sounds.playClick();
    const age = get().userInfo.age;
    const sequence = buildSequence(age);
    set({ gameState: 'TEST', testSequence: sequence, currentQuestionIndex: 0, answers: {}, result: null });
  },

  answerQuestion: (questionId, answerIndex, timeTaken, timeLimit) => {
    const state = get();
    
    if (answerIndex !== null) {
      sounds.playSelect();
    } else {
      sounds.playBuzzer();
    }
    
    const newAnswers = { ...state.answers, [questionId]: { answerIndex, timeTaken, timeLimit } };
    
    if (state.currentQuestionIndex < state.testSequence.length - 1) {
      set({ answers: newAnswers, currentQuestionIndex: state.currentQuestionIndex + 1 });
    } else {
      set({ answers: newAnswers, gameState: 'CALCULATING' });
      setTimeout(() => {
        get().calculateResult();
      }, 3500); // 3.5 second fake loading for authenticity
    }
  },

  calculateResult: () => {
    const state = get();
    let rawScore = 0;
    let maxRawScore = 0;
    let totalTimeTaken = 0;
    let totalExpectedTime = 0;
    
    const categoryScores = {
      'Pattern Recognition': { correct: 0, total: 0 },
      'Number Series': { correct: 0, total: 0 },
      'Logical Reasoning': { correct: 0, total: 0 },
      'Verbal Analogies': { correct: 0, total: 0 },
      'Spatial Reasoning': { correct: 0, total: 0 },
      'Odd One Out': { correct: 0, total: 0 },
    };

    state.testSequence.forEach((q) => {
      maxRawScore += q.points;
      const answer = state.answers[q.id];
      const timeL = answer ? answer.timeLimit : 45;
      totalExpectedTime += timeL;
      categoryScores[q.category].total += 1;

      if (answer) {
        totalTimeTaken += answer.timeTaken;
        if (answer.answerIndex === q.correctAnswerIndex) {
          rawScore += q.points;
          categoryScores[q.category].correct += 1;
        }
      } else {
        totalTimeTaken += timeL;
      }
    });

    const rawScorePercent = (rawScore / maxRawScore) * 100;
    
    // Speed bonus
    let speedBonus = 0;
    if (totalTimeTaken < totalExpectedTime && rawScorePercent > 30) {
      const timeSavedRatio = (totalExpectedTime - totalTimeTaken) / totalExpectedTime;
      speedBonus = timeSavedRatio * 5; 
    }
    
    const finalPercent = rawScorePercent + speedBonus;

    // Real IQ Calculation Formula
    const age = state.userInfo.age || 25;
    let baseIQ = 70 + (finalPercent * 0.8);
    let ageAdjustment = 0;
    
    if (age < 18) ageAdjustment = 2;
    else if (age >= 18 && age <= 35) ageAdjustment = 0;
    else if (age > 35 && age <= 55) ageAdjustment = 1;
    else ageAdjustment = 3;

    let calculatedIQ = Math.round(baseIQ + ageAdjustment);
    calculatedIQ = Math.max(55, Math.min(160, calculatedIQ)); // Realistic bounds

    // Determine category based on lang
    let category = '';
    const isHi = state.language === 'hi';
    if (calculatedIQ >= 140) category = isHi ? "असाधारण प्रतिभा (Genius)" : "Genius / Exceptional";
    else if (calculatedIQ >= 130) category = isHi ? "बहुत तेज़ दिमाग (Very Superior)" : "Very Superior";
    else if (calculatedIQ >= 120) category = isHi ? "उत्कृष्ट (Superior)" : "Superior";
    else if (calculatedIQ >= 110) category = isHi ? "औसत से ऊपर (Above Average)" : "Above Average";
    else if (calculatedIQ >= 90) category = isHi ? "सामान्य बुद्धि (Average)" : "Average";
    else if (calculatedIQ >= 80) category = isHi ? "औसत से कम (Below Average)" : "Below Average";
    else category = isHi ? "अभ्यास की आवश्यकता" : "Needs Practice";

    let percentile = 50;
    if (calculatedIQ >= 130) percentile = 98;
    else if (calculatedIQ >= 120) percentile = 91;
    else if (calculatedIQ >= 110) percentile = 75;
    else if (calculatedIQ >= 100) percentile = 50;
    else if (calculatedIQ >= 90) percentile = 25;
    else if (calculatedIQ >= 80) percentile = 9;
    else percentile = 2;

    const result: TestResult = {
      rawScore,
      speedBonus,
      totalTime: totalTimeTaken,
      iqScore: calculatedIQ,
      categoryScores,
      category,
      percentile
    };
    
    sounds.playSuccess();
    set({ result, gameState: 'RESULT' });
  },

  resetGame: () => set({
    gameState: 'WELCOME',
    testSequence: [],
    currentQuestionIndex: 0,
    answers: {},
    result: null,
    userInfo: { age: null, gender: '' }
  })
}));
