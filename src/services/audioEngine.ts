// Audio Engine for Sudanese Enthusiastic Voiceover & Sound Effects

class AudioAdPlayer {
  private audioCtx: AudioContext | null = null;
  private isSynthesizing: boolean = false;
  private backgroundBeatsInterval: number | null = null;
  private onStateChangeCallback: ((isPlaying: boolean, progress: number) => void) | null = null;

  public setCallback(cb: (isPlaying: boolean, progress: number) => void) {
    this.onStateChangeCallback = cb;
  }

  private initAudioContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Play realistic advertising beat pulse using Web Audio API synthesis
  private startBackgroundAdvertisingPulse() {
    this.initAudioContext();
    if (!this.audioCtx) return;

    let beatCount = 0;
    const playDrumHit = (isAccent: boolean) => {
      if (!this.audioCtx || this.audioCtx.state !== 'running') return;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = isAccent ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(isAccent ? 160 : 110, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, this.audioCtx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.18);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.2);
    };

    this.backgroundBeatsInterval = window.setInterval(() => {
      beatCount++;
      playDrumHit(beatCount % 2 === 1);
    }, 450);
  }

  private stopBackgroundAdvertisingPulse() {
    if (this.backgroundBeatsInterval !== null) {
      clearInterval(this.backgroundBeatsInterval);
      this.backgroundBeatsInterval = null;
    }
  }

  // Speak the Sudanese advertisement text using browser speech synthesis with masculine energetic settings
  public playVoiceover(text: string, onEnd?: () => void) {
    this.stop();
    if (!('speechSynthesis' in window)) {
      alert('المتصفح لا يدعم نطق الصوت المباشر.');
      return;
    }

    window.speechSynthesis.cancel();
    this.isSynthesizing = true;
    this.startBackgroundAdvertisingPulse();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 1.08; // Energetic, brisk, advertising pace
    utterance.pitch = 0.88; // Deep masculine tone

    // Try to pick an Arabic male voice if available
    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find(
      (v) =>
        (v.lang.includes('ar') || v.lang.includes('AR')) &&
        (v.name.toLowerCase().includes('male') ||
          v.name.toLowerCase().includes('tarik') ||
          v.name.toLowerCase().includes('maged') ||
          v.name.toLowerCase().includes('hamza') ||
          v.name.toLowerCase().includes('arabic'))
    ) || voices.find((v) => v.lang.includes('ar'));

    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }

    if (this.onStateChangeCallback) {
      this.onStateChangeCallback(true, 0);
    }

    utterance.onboundary = (e) => {
      if (this.onStateChangeCallback && text.length > 0) {
        const progress = Math.min(100, Math.round((e.charIndex / text.length) * 100));
        this.onStateChangeCallback(true, progress);
      }
    };

    utterance.onend = () => {
      this.isSynthesizing = false;
      this.stopBackgroundAdvertisingPulse();
      if (this.onStateChangeCallback) {
        this.onStateChangeCallback(false, 100);
      }
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis error:', e);
      this.isSynthesizing = false;
      this.stopBackgroundAdvertisingPulse();
      if (this.onStateChangeCallback) {
        this.onStateChangeCallback(false, 0);
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  public stop() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSynthesizing = false;
    this.stopBackgroundAdvertisingPulse();
    if (this.onStateChangeCallback) {
      this.onStateChangeCallback(false, 0);
    }
  }

  public isPlaying(): boolean {
    return this.isSynthesizing;
  }
}

export const audioAdPlayer = new AudioAdPlayer();
