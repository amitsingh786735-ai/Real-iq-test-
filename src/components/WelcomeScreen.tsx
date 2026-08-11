import { motion } from 'motion/react';
import { useGameStore } from '../store/gameStore';
import { BrainCircuit } from 'lucide-react';
import { sounds } from '../utils/sounds';

export default function WelcomeScreen() {
  const { setGameState } = useGameStore();

  const handleStart = () => {
    sounds.init();
    sounds.playClick();
    setGameState('LANG_SELECT');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center flex-1 p-6"
    >
      <div className="bg-indigo-600 p-6 rounded-3xl mb-8 shadow-lg shadow-indigo-200">
        <BrainCircuit className="w-20 h-20 text-white" />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight text-center mb-4">
        Real IQ Test
      </h1>
      
      <p className="text-lg text-slate-500 text-center max-w-md mb-12">
        Discover your true intellectual potential with our scientifically structured assessment.
      </p>

      <button
        onClick={handleStart}
        className="bg-slate-900 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-xl shadow-slate-900/20 hover:scale-105 hover:bg-indigo-600 transition-all duration-300 w-full max-w-sm"
      >
        Start Test
      </button>

      <p className="text-xs text-slate-400 text-center mt-12 max-w-sm">
        Disclaimer: This test is for entertainment and self-assessment purposes only and does not replace clinical evaluation.
      </p>
    </motion.div>
  );
}
