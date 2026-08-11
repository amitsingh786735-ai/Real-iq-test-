/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useGameStore } from './store/gameStore';
import WelcomeScreen from './components/WelcomeScreen';
import LangSelectScreen from './components/LangSelectScreen';
import InfoInputScreen from './components/InfoInputScreen';
import InstructionsScreen from './components/InstructionsScreen';
import TestScreen from './components/TestScreen';
import CalculatingScreen from './components/CalculatingScreen';
import ResultScreen from './components/ResultScreen';
import MuteButton from './components/MuteButton';

export default function App() {
  const gameState = useGameStore((state) => state.gameState);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      <MuteButton />
      <main className="max-w-3xl mx-auto min-h-screen flex flex-col relative overflow-hidden">
        {gameState === 'WELCOME' && <WelcomeScreen />}
        {gameState === 'LANG_SELECT' && <LangSelectScreen />}
        {gameState === 'INFO_INPUT' && <InfoInputScreen />}
        {gameState === 'INSTRUCTIONS' && <InstructionsScreen />}
        {gameState === 'TEST' && <TestScreen />}
        {gameState === 'CALCULATING' && <CalculatingScreen />}
        {gameState === 'RESULT' && <ResultScreen />}
      </main>
    </div>
  );
}
