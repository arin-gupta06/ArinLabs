// Continuous Pleasant Lo-Fi / Ambient Music Engine
// Features 3 distinct, lush musical soundscapes with rich Web Audio API synthesis
// Mastered with dynamic compression for clear, full, pleasant volume

export interface TrackDefinition {
  id: string;
  title: string;
  genre: string;
  tempoMs: number;
  filterFreq: number;
  waveform: OscillatorType;
  chords: Array<{
    name: string;
    bass: number;
    voices: number[];
    melodyNotes: number[];
  }>;
}

const TRACKS: TrackDefinition[] = [
  {
    id: 'lofi-neosoul',
    title: 'Lo-Fi Neo-Soul',
    genre: 'Warm Rhodes & Tape Tines',
    tempoMs: 3400,
    filterFreq: 1400,
    waveform: 'sine',
    chords: [
      {
        name: 'Dmaj9 (Ethereal Dawn)',
        bass: 73.42, // D2
        voices: [185.0, 220.0, 277.18, 329.63], // F#3, A3, C#4, E4
        melodyNotes: [370.0, 440.0, 554.37, 659.25, 740.0],
      },
      {
        name: 'Bm9 (Midnight Contemplation)',
        bass: 61.74, // B1
        voices: [146.83, 185.0, 220.0, 277.18], // D3, F#3, A3, C#4
        melodyNotes: [293.66, 370.0, 440.0, 493.88, 554.37],
      },
      {
        name: 'Gmaj9 (Horizon Glow)',
        bass: 49.0, // G1
        voices: [123.47, 146.83, 185.0, 220.0], // B2, D3, F#3, A3
        melodyNotes: [392.0, 493.88, 587.33, 740.0, 880.0],
      },
      {
        name: 'A6/9 (Soft Resolution)',
        bass: 55.0, // A1
        voices: [164.81, 196.0, 246.94, 293.66], // E3, G3, B3, D4
        melodyNotes: [329.63, 440.0, 493.88, 659.25, 740.0],
      },
    ],
  },
  {
    id: 'ethereal-dreamscape',
    title: 'Ethereal Dreamscape',
    genre: 'Cinematic Ambient Chords',
    tempoMs: 4200,
    filterFreq: 1800,
    waveform: 'triangle',
    chords: [
      {
        name: 'Cmaj9 (Celestial Cloud)',
        bass: 65.41, // C2
        voices: [164.81, 196.0, 246.94, 293.66], // E3, G3, B3, D4
        melodyNotes: [329.63, 392.0, 493.88, 587.33, 659.25],
      },
      {
        name: 'Em9 (Cosmic Depths)',
        bass: 82.41, // E2
        voices: [196.0, 246.94, 293.66, 370.0], // G3, B3, D4, F#4
        melodyNotes: [392.0, 493.88, 587.33, 740.0, 880.0],
      },
      {
        name: 'Fmaj7#11 (Starlight Luster)',
        bass: 87.31, // F2
        voices: [220.0, 261.63, 329.63, 493.88], // A3, C4, E4, B4
        melodyNotes: [440.0, 523.25, 659.25, 783.99, 987.77],
      },
      {
        name: 'Gsus4 add9 (Sunburst Horizon)',
        bass: 98.0, // G2
        voices: [261.63, 293.66, 392.0, 440.0], // C4, D4, G4, A4
        melodyNotes: [523.25, 587.33, 659.25, 783.99, 880.0],
      },
    ],
  },
  {
    id: 'daylight-chillhop',
    title: 'Daylight Chillhop',
    genre: 'Mellow Acoustic Groove',
    tempoMs: 2900,
    filterFreq: 2200,
    waveform: 'sine',
    chords: [
      {
        name: 'Fmaj9 (Morning Sun)',
        bass: 87.31, // F2
        voices: [220.0, 261.63, 329.63, 392.0], // A3, C4, E4, G4
        melodyNotes: [440.0, 523.25, 659.25, 783.99],
      },
      {
        name: 'Dm9 (Gentle Breeze)',
        bass: 73.42, // D2
        voices: [174.61, 220.0, 261.63, 329.63], // F3, A3, C4, E4
        melodyNotes: [349.23, 440.0, 523.25, 659.25],
      },
      {
        name: 'Bbmaj7 (Golden Hour)',
        bass: 58.27, // Bb1
        voices: [146.83, 174.61, 220.0, 293.66], // D3, F3, A3, D4
        melodyNotes: [293.66, 349.23, 440.0, 587.33],
      },
      {
        name: 'C9sus4 (Serene Evening)',
        bass: 65.41, // C2
        voices: [174.61, 196.0, 233.08, 293.66], // F3, G3, Bb3, D4
        melodyNotes: [349.23, 392.0, 466.16, 587.33],
      },
    ],
  },
];

class PleasantMusicEngine {
  private ctx: AudioContext | null = null;
  public isPlaying: boolean = false;
  private volume: number = 0.85; // Boosted volume for clear rich presence
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private timer: number | null = null;
  private chordIndex: number = 0;
  public currentTrackIndex: number = 0;
  private listeners: Array<() => void> = [];

  public get tracks() {
    return TRACKS;
  }

  public get currentTrack(): TrackDefinition {
    return TRACKS[this.currentTrackIndex];
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();

        // 1. Master Gain
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);

        // 2. Studio Master Compressor (Prevents clipping & provides rich warm punch)
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-18, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(12, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

        // 3. Warm Output Filter
        const tapeFilter = this.ctx.createBiquadFilter();
        tapeFilter.type = 'lowpass';
        tapeFilter.frequency.setValueAtTime(2400, this.ctx.currentTime);
        tapeFilter.Q.setValueAtTime(0.8, this.ctx.currentTime);

        this.masterGain.connect(this.compressor);
        this.compressor.connect(tapeFilter);
        tapeFilter.connect(this.ctx.destination);
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Play a single lush chord voice
  private playVoice(freq: number, startTime: number, duration: number, gainLevel: number) {
    if (!this.ctx || !this.masterGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const voiceGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      const track = this.currentTrack;
      osc.type = track.waveform;
      osc.frequency.setValueAtTime(freq, startTime);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(track.filterFreq, startTime);
      filter.frequency.exponentialRampToValueAtTime(track.filterFreq * 0.4, startTime + duration);

      // Louder, warmer envelope
      voiceGain.gain.setValueAtTime(0.0001, startTime);
      voiceGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.04);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      overtone.connect(filter);
      filter.connect(voiceGain);
      voiceGain.connect(this.masterGain);

      osc.start(startTime);
      overtone.start(startTime);
      osc.stop(startTime + duration);
      overtone.stop(startTime + duration);
    } catch {}
  }

  // Play deep resonant acoustic bass
  private playBass(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(260, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.1, startTime + 0.08); // Boosted bass presence
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch {}
  }

  // Play twinkling melodic arpeggio bell note
  private playTwinkle(freq: number, startTime: number) {
    if (!this.ctx || !this.masterGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.038, startTime + 0.02); // Richer chime presence
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.85);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + 0.85);
    } catch {}
  }

  // Play the current measure
  private playMeasure() {
    if (!this.ctx || !this.isPlaying) return;

    const track = this.currentTrack;
    const chord = track.chords[this.chordIndex];
    const now = this.ctx.currentTime;
    const duration = track.tempoMs / 1000;

    // 1. Sub-bass foundation
    this.playBass(chord.bass, now, duration * 0.95);

    // 2. Lush chord voices with micro-strum
    chord.voices.forEach((freq, idx) => {
      const voiceTime = now + idx * 0.035;
      this.playVoice(freq, voiceTime, duration * 0.92, 0.065); // Boosted chord volume
    });

    // 3. Generative twinkling arpeggios
    const numNotes = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < numNotes; i++) {
      const note = chord.melodyNotes[Math.floor(Math.random() * chord.melodyNotes.length)];
      const delay = 0.6 + i * 0.7 + Math.random() * 0.3;
      if (delay < duration - 0.3) {
        this.playTwinkle(note, now + delay);
      }
    }

    // Step to next chord in cycle
    this.chordIndex = (this.chordIndex + 1) % track.chords.length;
  }

  public start() {
    if (this.isPlaying) return;
    this.initContext();

    if (!this.ctx) return;
    this.isPlaying = true;
    this.notify();

    this.playMeasure();

    this.restartTimer();
  }

  private restartTimer() {
    if (this.timer !== null) {
      clearInterval(this.timer);
    }
    const track = this.currentTrack;
    this.timer = window.setInterval(() => {
      this.playMeasure();
    }, track.tempoMs);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.notify();
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  // Switch to next music track
  public nextTrack() {
    this.currentTrackIndex = (this.currentTrackIndex + 1) % TRACKS.length;
    this.chordIndex = 0;
    if (this.isPlaying) {
      this.restartTimer();
      this.playMeasure();
    }
    this.notify();
    return this.currentTrack;
  }

  // Switch to specific track index
  public setTrack(idx: number) {
    if (idx >= 0 && idx < TRACKS.length) {
      this.currentTrackIndex = idx;
      this.chordIndex = 0;
      if (this.isPlaying) {
        this.restartTimer();
        this.playMeasure();
      }
      this.notify();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public subscribe(fn: () => void) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== fn);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }
}

export const musicEngine = new PleasantMusicEngine();
