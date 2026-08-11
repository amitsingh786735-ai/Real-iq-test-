import { GameState, Language, Question, TestResult, UserInfo } from '../types';

class SoundSystem {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  init() {
    try {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    } catch (e) {
      console.error("Audio initialization failed", e);
    }
  }

  setMuted(mute: boolean) {
    this.muted = mute;
  }

  isMuted() {
    return this.muted;
  }

  private playTone(freq: number, type: OscillatorType, duration: number, vol: number = 0.5) {
    if (this.muted || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      
      // Fast attack, exponential decay for percussive clear sound
      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Ignore audio errors during rapid interactions
    }
  }

  playClick() {
    // A soft, short pop
    this.playTone(600, 'sine', 0.1, 0.4);
  }

  playSelect() {
    // A slightly higher, clearer pop for selection
    this.playTone(900, 'sine', 0.15, 0.5);
  }

  playTick() {
    // A sharp, high-pitched tick for the timer urgency
    this.playTone(1500, 'square', 0.05, 0.15);
  }

  playBuzzer() {
    // A harsh, low buzzer for time out
    if (this.muted || !this.ctx) return;
    try {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc1.type = 'sawtooth';
      osc1.frequency.value = 150;
      osc2.type = 'sawtooth';
      osc2.frequency.value = 155; // Slightly detuned for dissonance
      
      gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.6);
      
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc1.start();
      osc2.start();
      osc1.stop(this.ctx.currentTime + 0.6);
      osc2.stop(this.ctx.currentTime + 0.6);
    } catch (e) {}
  }

  playSuccess() {
    if (this.muted || !this.ctx) return;
    
    // Play a bright major arpeggio for reveal (C major: C5, E5, G5, C6)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        this.playTone(freq, 'sine', 0.4, 0.3);
      }, i * 120);
    });
  }
}

export const sounds = new SoundSystem();
