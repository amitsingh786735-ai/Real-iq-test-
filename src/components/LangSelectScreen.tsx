import { motion } from 'motion/react';
import { useGameStore } from '../store/gameStore';
import { Language } from '../types';
import { sounds } from '../utils/sounds';

const languages = [
  { id: 'hi', name: 'हिन्दी', label: 'Hindi', ready: true },
  { id: 'en', name: 'English', label: 'English', ready: true },
  { id: 'mr', name: 'मराठी', label: 'Marathi', ready: false },
  { id: 'ta', name: 'தமிழ்', label: 'Tamil', ready: false },
  { id: 'te', name: 'తెలుగు', label: 'Telugu', ready: false },
  { id: 'bn', name: 'বাংলা', label: 'Bengali', ready: false },
  { id: 'gu', name: 'ગુજરાતી', label: 'Gujarati', ready: false },
  { id: 'kn', name: 'ಕನ್ನಡ', label: 'Kannada', ready: false },
  { id: 'as', name: 'অসমীয়া', label: 'Assamese', ready: false },
  { id: 'brx', name: 'बोडो', label: 'Bodo', ready: false },
  { id: 'doi', name: 'डोगरी', label: 'Dogri', ready: false },
  { id: 'ks', name: 'کأشُر', label: 'Kashmiri', ready: false },
  { id: 'kok', name: 'कोंकणी', label: 'Konkani', ready: false },
  { id: 'mai', name: 'मैथिली', label: 'Maithili', ready: false },
  { id: 'ml', name: 'മലയാളം', label: 'Malayalam', ready: false },
  { id: 'mni', name: 'মৈতৈলোন্', label: 'Manipuri', ready: false },
  { id: 'ne', name: 'नेपाली', label: 'Nepali', ready: false },
  { id: 'or', name: 'ଓଡ଼ିଆ', label: 'Odia', ready: false },
  { id: 'pa', name: 'ਪੰਜਾਬੀ', label: 'Punjabi', ready: false },
  { id: 'sa', name: 'संस्कृत', label: 'Sanskrit', ready: false },
  { id: 'sat', name: 'संताली', label: 'Santali', ready: false },
  { id: 'sd', name: 'سنڌي', label: 'Sindhi', ready: false },
  { id: 'ur', name: 'اردو', label: 'Urdu', ready: false },
];

export default function LangSelectScreen() {
  const { setLanguage, setGameState } = useGameStore();

  const handleSelect = (lang: any) => {
    sounds.init();
    sounds.playClick();
    
    setLanguage(lang.id as Language);
    setGameState('INFO_INPUT');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col flex-1 p-6 max-w-4xl mx-auto w-full"
    >
      <div className="text-center mt-8 mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">Choose Your Language</h2>
        <p className="text-slate-500 text-lg">अपनी भाषा चुनें</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 overflow-y-auto pb-10 custom-scrollbar">
        {languages.map((lang) => (
          <button
            key={lang.id}
            onClick={() => handleSelect(lang)}
            className="relative flex flex-col items-center justify-center p-4 bg-white rounded-2xl border-2 border-slate-100 hover:border-indigo-400 hover:shadow-md transition group text-center"
          >
            <span className="text-xl sm:text-2xl font-bold text-slate-800 mb-1 group-hover:text-indigo-700 transition">
              {lang.name}
            </span>
            <span className="text-sm text-slate-500 font-medium">{lang.label}</span>
            
            {!lang.ready && (
              <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition shadow-sm whitespace-nowrap">
                Coming Soon
              </div>
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}