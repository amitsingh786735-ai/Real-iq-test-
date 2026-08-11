import { motion } from 'motion/react';
import { useGameStore } from '../store/gameStore';
import { useState } from 'react';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { sounds } from '../utils/sounds';

export default function InfoInputScreen() {
  const { language, setGameState, setUserInfo, userInfo } = useGameStore();
  const [age, setAge] = useState<string>(userInfo.age ? userInfo.age.toString() : '');
  const [gender, setGender] = useState<string>(userInfo.gender || '');
  const [error, setError] = useState<string>('');

  const baseT = {
    title: 'Basic Information',
    subtitle: 'To accurately calculate your IQ, we need your age.',
    ageLabel: 'Your Age (Required)',
    agePlaceholder: 'e.g., 25',
    genderLabel: 'Gender (Optional)',
    genderPlaceholder: 'Select gender',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    next: 'Continue',
    error: 'Please enter a valid age between 5 and 100.'
  };

  const hiT = {
    title: 'बुनियादी जानकारी',
    subtitle: 'आपके IQ की सटीक गणना करने के लिए, हमें आपकी आयु जाननी होगी।',
    ageLabel: 'आपकी आयु (अनिवार्य)',
    agePlaceholder: 'उदा., 25',
    genderLabel: 'लिंग (वैकल्पिक)',
    genderPlaceholder: 'लिंग चुनें',
    male: 'पुरुष',
    female: 'महिला',
    other: 'अन्य',
    next: 'जारी रखें',
    error: 'कृपया 5 और 100 के बीच एक वैध आयु दर्ज करें।'
  };

  const t = language === 'hi' ? hiT : baseT;

  const handleNext = () => {
    sounds.playClick();
    const ageNum = parseInt(age, 10);
    if (!age || isNaN(ageNum) || ageNum < 5 || ageNum > 100) {
      setError(t.error);
      return;
    }
    setUserInfo({ age: ageNum, gender });
    setGameState('INSTRUCTIONS');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col flex-1 p-6 sm:p-12 justify-center max-w-lg mx-auto w-full"
    >
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-3">{t.title}</h2>
        <p className="text-slate-500">{t.subtitle}</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-500" />
            {t.ageLabel}
          </label>
          <input
            type="number"
            value={age}
            onChange={(e) => {
              setAge(e.target.value);
              setError('');
            }}
            placeholder={t.agePlaceholder}
            className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
          />
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-500" />
            {t.genderLabel}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['male', 'female', 'other'].map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`py-3 rounded-xl border font-medium text-sm transition ${
                  gender === g 
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t[g as keyof typeof t]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <button
          onClick={handleNext}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 transition-all duration-300 w-full"
        >
          {t.next}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}
