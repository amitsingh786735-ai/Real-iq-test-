import { motion } from 'motion/react';
import { useGameStore } from '../store/gameStore';
import { Clock, Layers, ShieldCheck, Zap } from 'lucide-react';

export default function InstructionsScreen() {
  const { language, startGame } = useGameStore();

  const baseT = {
    title: 'How it Works',
    items: [
      { icon: Layers, title: 'Total Questions', desc: `32 questions increasing in difficulty.` },
      { icon: Clock, title: 'Time Limits', desc: 'Each question has a strict time limit (30s to 60s+).' },
      { icon: ShieldCheck, title: 'No Skipping', desc: 'Unanswered questions will be marked incorrect.' },
      { icon: Zap, title: 'Speed Bonus', desc: 'Faster correct answers yield a slightly higher score.' },
    ],
    button: 'I Understand - Start Test'
  };

  const hiT = {
    title: 'यह कैसे काम करता है',
    items: [
      { icon: Layers, title: 'कुल प्रश्न', desc: `32 प्रश्न, जिनकी कठिनाई धीरे-धीरे बढ़ती है।` },
      { icon: Clock, title: 'समय सीमा', desc: 'हर प्रश्न की एक सख्त समय सीमा है (30s से 60s+)।' },
      { icon: ShieldCheck, title: 'कोई स्किप नहीं', desc: 'अनुत्तरित प्रश्नों को गलत माना जाएगा।' },
      { icon: Zap, title: 'स्पीड बोनस', desc: 'तेजी से सही उत्तर देने पर थोड़ा अधिक स्कोर मिलेगा।' },
    ],
    button: 'मैं समझ गया - टेस्ट शुरू करें'
  };

  const t = language === 'hi' ? hiT : baseT;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col flex-1 p-6 sm:p-12 justify-center max-w-xl mx-auto w-full"
    >
      <h2 className="text-3xl font-extrabold text-slate-900 mb-8 text-center">{t.title}</h2>
      
      <div className="space-y-4 mb-12">
        {t.items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm"
            >
              <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-lg">{item.title}</h3>
                <p className="text-slate-500 mt-1">{item.desc}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      <button
        onClick={startGame}
        className="bg-slate-900 text-white px-8 py-5 rounded-2xl text-xl font-bold shadow-xl shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all w-full"
      >
        {t.button}
      </button>
    </motion.div>
  );
}
