import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGameStore } from '../store/gameStore';
import { sounds } from '../utils/sounds';

export default function TestScreen() {
  const { language, testSequence, currentQuestionIndex, answerQuestion, userInfo } = useGameStore();
  const question = testSequence[currentQuestionIndex];
  
  // Dynamic time limit calculation based on age and difficulty
  const calculateTimeLimit = () => {
    let base = 30;
    if (question.difficulty === 'Medium') base = 45;
    if (question.difficulty === 'Hard') base = 60;
    
    // Relaxed timer for seniors
    if (userInfo.age && userInfo.age >= 50) {
      base += 15;
    }
    return base;
  };

  const initialTimeLimit = calculateTimeLimit();
  const [timeLeft, setTimeLeft] = useState(initialTimeLimit);
  const [prevIndex, setPrevIndex] = useState(currentQuestionIndex);
  const startTimeRef = useRef(Date.now());
  
  if (currentQuestionIndex !== prevIndex) {
    setPrevIndex(currentQuestionIndex);
    setTimeLeft(initialTimeLimit);
  }

  useEffect(() => {
    startTimeRef.current = Date.now();
  }, [currentQuestionIndex]);
  
  // Content based on language, fallback to English if missing
  const content = question.content[language as keyof typeof question.content] || question.content['en'];

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev > 0 ? prev - 1 : 0;
        if (next > 0 && next <= 5) {
          sounds.playTick();
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex]);

  // Handle timeout
  useEffect(() => {
    if (timeLeft === 0) {
      handleOptionSelect(null);
    }
  }, [timeLeft]);

  const handleOptionSelect = (index: number | null) => {
    const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000);
    answerQuestion(question.id, index, timeTaken, initialTimeLimit);
  };

  const isUrgent = timeLeft <= 5;
  const progressPercent = ((currentQuestionIndex + 1) / testSequence.length) * 100;
  
  // Timer circle calculation
  const circleRadius = 16;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circleCircumference - (timeLeft / initialTimeLimit) * circleCircumference;

  return (
    <div className="flex flex-col h-screen max-h-screen pt-4 pb-8 px-4 sm:px-8 w-full max-w-3xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex-1 mr-6">
          <div className="text-sm font-semibold text-slate-500 mb-2">
            {language === 'hi' ? 'प्रश्न' : 'Question'} {currentQuestionIndex + 1} / {testSequence.length}
          </div>
          <div className="h-2 bg-slate-200 rounded-full w-full overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-500 rounded-full"
              initial={{ width: `${(currentQuestionIndex / testSequence.length) * 100}%` }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className={`flex items-center justify-center w-14 h-14 rounded-full relative shrink-0 ${isUrgent ? 'text-red-500' : 'text-slate-700'}`}>
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-200" />
              <circle 
                cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="3" 
                strokeDasharray={circleCircumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <span className="font-bold text-lg relative z-10">{timeLeft}</span>
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 flex flex-col items-center justify-center mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-8 leading-tight">
              {content.text}
            </h2>
            
            {content.visual && (
              <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm inline-block min-w-[200px] mb-8">
                {Array.isArray(content.visual) ? (
                  <div className="text-4xl sm:text-5xl tracking-widest text-indigo-900 font-mono flex items-center justify-center gap-4 flex-wrap">
                    {content.visual.map((v, i) => <span key={i}>{v}</span>)}
                  </div>
                ) : (
                  <div className="text-4xl sm:text-5xl tracking-widest text-indigo-900 font-mono font-semibold">
                    {content.visual}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {content.options.map((option, idx) => (
          <motion.button
            key={`${question.id}-${idx}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleOptionSelect(idx)}
            className="bg-white hover:bg-indigo-50 border-2 border-slate-200 hover:border-indigo-300 text-slate-800 text-lg sm:text-xl font-medium py-5 px-6 rounded-2xl transition-colors shadow-sm w-full text-left flex items-center"
          >
            <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-sm font-bold mr-4 shrink-0">
              {String.fromCharCode(65 + idx)}
            </span>
            <span className="break-words">{option}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}