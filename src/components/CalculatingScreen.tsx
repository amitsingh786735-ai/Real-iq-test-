import { motion } from 'motion/react';
import { useGameStore } from '../store/gameStore';

export default function CalculatingScreen() {
  const { language } = useGameStore();

  return (
    <div className="flex flex-col items-center justify-center flex-1 h-screen">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="w-24 h-24 border-4 border-indigo-100 border-t-indigo-600 rounded-full mb-8"
      />
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="text-2xl font-bold text-slate-700"
      >
        {language === 'hi' ? 'आपके IQ की गणना हो रही है...' : 'Calculating Your IQ...'}
      </motion.h2>
      <p className="text-slate-400 mt-2">
        {language === 'hi' ? 'संज्ञानात्मक प्रदर्शन और आयु कारकों का विश्लेषण किया जा रहा है।' : 'Analyzing cognitive performance and age factors.'}
      </p>
    </div>
  );
}
