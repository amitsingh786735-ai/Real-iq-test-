import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useGameStore } from '../store/gameStore';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { Share2, RefreshCw, Download } from 'lucide-react';

export default function ResultScreen() {
  const { language, result, resetGame } = useGameStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [displayIq, setDisplayIq] = useState(0);

  const baseT = {
    title: 'Your IQ Result',
    category: 'Category',
    percentile: 'Percentile',
    topStr: 'You are in the top',
    share: 'Share Result',
    download: 'Save Image',
    retake: 'Retake Test',
    breakdown: 'Performance Breakdown',
  };

  const hiT = {
    title: 'आपका IQ परिणाम',
    category: 'श्रेणी',
    percentile: 'प्रतिशतक (Percentile)',
    topStr: 'आप शीर्ष में हैं',
    share: 'परिणाम साझा करें',
    download: 'इमेज सेव करें',
    retake: 'फिर से टेस्ट लें',
    breakdown: 'प्रदर्शन विश्लेषण',
  };

  const t = language === 'hi' ? hiT : baseT;

  // Count up animation
  useEffect(() => {
    if (!result) return;
    
    // Confetti effect
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#818cf8', '#c7d2fe']
    });

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    const target = result.iqScore;
    let current = 0;
    
    const timer = setInterval(() => {
      current += target / steps;
      if (current >= target) {
        setDisplayIq(target);
        clearInterval(timer);
      } else {
        setDisplayIq(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [result]);

  const handleShare = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { quality: 0.95 });
      
      if (navigator.share) {
        const blob = await (await fetch(dataUrl)).blob();
        const file = new File([blob], 'iq-result.png', { type: 'image/png' });
        await navigator.share({
          title: 'My IQ Test Result',
          text: `I just took the Real IQ Test and scored ${result?.iqScore} (${result?.category})! Test your IQ now.`,
          files: [file]
        });
      } else {
        // Fallback to download
        handleDownload();
      }
    } catch (err) {
      console.error('Error sharing:', err);
      handleDownload();
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { quality: 0.95, backgroundColor: '#f8fafc' });
      const link = document.createElement('a');
      link.download = 'my-iq-result.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error downloading:', err);
    }
  };

  if (!result) return null;

  return (
    <div className="flex-1 overflow-y-auto pb-20 pt-8 px-4 w-full max-w-2xl mx-auto custom-scrollbar">
      <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-8">{t.title}</h2>

      {/* Shareable Card Area */}
      <div 
        ref={cardRef} 
        className="bg-white rounded-3xl p-8 shadow-xl shadow-indigo-100 border border-slate-100 relative overflow-hidden mb-8"
      >
        {/* Decorative bg */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -mr-20 -mt-20 z-0"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-50 rounded-full blur-3xl -ml-10 -mb-10 z-0"></div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="text-sm font-bold text-indigo-500 tracking-widest uppercase mb-6 bg-indigo-50 px-4 py-1.5 rounded-full">
            Real IQ Test
          </div>
          
          <div className="text-[100px] leading-none font-black text-slate-900 tracking-tighter mb-2 tabular-nums">
            {displayIq}
          </div>
          
          <div className="text-2xl font-bold text-slate-700 mb-6">
            {result.category}
          </div>

          <div className="w-full h-px bg-slate-100 my-4"></div>

          <p className="text-slate-500 font-medium">
            {t.topStr} <span className="text-indigo-600 font-bold">{100 - result.percentile}%</span>
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        <button 
          onClick={handleShare}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-4 px-6 rounded-2xl font-semibold transition shadow-lg shadow-indigo-600/20"
        >
          <Share2 className="w-5 h-5" />
          {t.share}
        </button>
        <button 
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 bg-white border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 py-4 px-6 rounded-2xl font-semibold transition"
        >
          <Download className="w-5 h-5" />
          {t.download}
        </button>
      </div>

      {/* Breakdown */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 mb-8">
        <h3 className="text-xl font-bold text-slate-900 mb-6">{t.breakdown}</h3>
        <div className="space-y-5">
          {Object.entries(result.categoryScores).map(([cat, scores]) => {
            const percent = scores.total > 0 ? (scores.correct / scores.total) * 100 : 0;
            return (
              <div key={cat}>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-slate-700">{cat}</span>
                  <span className="text-slate-500">{scores.correct} / {scores.total}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-indigo-400 rounded-full"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button 
        onClick={resetGame}
        className="w-full flex items-center justify-center gap-2 text-slate-500 hover:text-slate-800 font-medium py-4 transition"
      >
        <RefreshCw className="w-4 h-4" />
        {t.retake}
      </button>
    </div>
  );
}
