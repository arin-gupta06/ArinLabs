import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, Volume2, Sparkles, Disc } from 'lucide-react';
import { musicEngine } from '../utils/musicEngine';
import { soundManager } from '../utils/sound';

export const AmbientMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [trackIndex, setTrackIndex] = useState<number>(musicEngine.currentTrackIndex);
  const [volume, setVolume] = useState<number>(musicEngine.getVolume());

  useEffect(() => {
    const unsub = musicEngine.subscribe(() => {
      setIsPlaying(musicEngine.isPlaying);
      setTrackIndex(musicEngine.currentTrackIndex);
      soundManager.enabled = musicEngine.isPlaying;
    });
    return () => unsub();
  }, []);

  const handleToggle = () => {
    soundManager.playClick();
    const playing = musicEngine.toggle();
    setIsPlaying(playing);
    soundManager.enabled = playing;
  };

  const handleNextTrack = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playShift();
    musicEngine.nextTrack();
    setTrackIndex(musicEngine.currentTrackIndex);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    musicEngine.setVolume(newVol);
  };

  const currentTrack = musicEngine.currentTrack;

  return (
    <aside
      aria-label="Continuous pleasant background music player"
      className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-2 select-none"
    >
      <div
        className={`rounded-full border backdrop-blur-md transition-all duration-300 shadow-2xl flex items-center p-1.5 ${
          isPlaying
            ? 'bg-[#151221]/95 border-[#D8FF63]/40 text-white shadow-[0_12px_40px_rgba(216,255,99,0.28)]'
            : 'bg-white/95 dark:bg-[#181818]/95 border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-300'
        }`}
      >
        {/* Play / Pause Toggle Button */}
        <button
          onClick={handleToggle}
          aria-label={isPlaying ? 'Pause music' : 'Play continuous pleasant music'}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
            isPlaying
              ? 'bg-[#D8FF63] text-[#191818] hover:scale-105 shadow-md'
              : 'bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/20'
          }`}
          title={isPlaying ? 'Pause music' : 'Play pleasant background music'}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        {/* Next Track Switcher Button */}
        <button
          onClick={handleNextTrack}
          aria-label="Next track"
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
            isPlaying
              ? 'text-gray-300 hover:text-white hover:bg-white/10'
              : 'text-gray-500 hover:text-black dark:hover:text-white'
          }`}
          title={`Switch track (${trackIndex + 1}/${musicEngine.tracks.length})`}
        >
          <SkipForward className="w-3.5 h-3.5 fill-current" />
        </button>

        {/* Music Track Info & Living Equalizer */}
        <div
          onClick={handleToggle}
          className="flex items-center gap-2.5 px-2.5 py-1 cursor-pointer"
        >
          {/* Animated Equalizer Waves */}
          <div className="flex items-end gap-0.5 h-3.5 w-3.5 shrink-0">
            <span
              className={`w-0.5 rounded-full transition-all duration-300 ${
                isPlaying
                  ? 'h-full bg-[#D8FF63] animate-pulse'
                  : 'h-1 bg-gray-400 dark:bg-gray-600'
              }`}
            />
            <span
              className={`w-0.5 rounded-full transition-all duration-300 ${
                isPlaying
                  ? 'h-2.5 bg-[#D8FF63] animate-pulse [animation-delay:150ms]'
                  : 'h-1 bg-gray-400 dark:bg-gray-600'
              }`}
            />
            <span
              className={`w-0.5 rounded-full transition-all duration-300 ${
                isPlaying
                  ? 'h-3.5 bg-[#D8FF63] animate-pulse [animation-delay:300ms]'
                  : 'h-1 bg-gray-400 dark:bg-gray-600'
              }`}
            />
            <span
              className={`w-0.5 rounded-full transition-all duration-300 ${
                isPlaying
                  ? 'h-2 bg-[#D8FF63] animate-pulse [animation-delay:450ms]'
                  : 'h-1 bg-gray-400 dark:bg-gray-600'
              }`}
            />
          </div>

          <div className="flex flex-col min-w-[130px]">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-headline uppercase font-bold tracking-wider leading-none text-[#191818] dark:text-white truncate">
                {currentTrack.title}
              </span>
              <span className="text-[8px] font-mono px-1 py-0.2 rounded bg-black/10 dark:bg-white/10 text-gray-500 dark:text-gray-300">
                0{trackIndex + 1}/03
              </span>
            </div>
            <span className="text-[9px] font-mono text-gray-500 dark:text-gray-400 leading-tight truncate">
              {isPlaying ? currentTrack.genre : 'Click play for sound'}
            </span>
          </div>
        </div>

        {/* Volume Slider */}
        <div className="flex items-center gap-1.5 pr-2.5 pl-1.5 border-l border-black/10 dark:border-white/10 shrink-0">
          <Volume2 className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            className="w-14 h-1 bg-black/20 dark:bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#D8FF63]"
            title={`Volume: ${Math.round(volume * 100)}%`}
          />
        </div>
      </div>
    </aside>
  );
};
