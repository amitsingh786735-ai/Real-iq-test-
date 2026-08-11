import { Volume2, VolumeX } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export default function MuteButton() {
  const { isMuted, toggleMute } = useGameStore();
  
  return (
    <button 
      onClick={toggleMute} 
      className="absolute top-4 right-4 z-50 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-md border border-slate-200 hover:bg-slate-100 transition-all text-slate-600 hover:scale-105 active:scale-95 cursor-pointer"
      aria-label="Toggle Sound"
    >
      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
    </button>
  );
}
