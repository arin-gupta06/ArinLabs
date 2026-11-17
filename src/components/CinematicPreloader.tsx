import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundManager } from '../utils/sound';
import { Volume2 } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

export const CinematicPreloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  // Animation stages: 'falling' | 'settled' | 'snapping' | 'snapped' | 'parting'
  const [stage, setStage] = useState<'falling' | 'settled' | 'snapping' | 'snapped' | 'parting'>('falling');
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Individual tokens with physics landing coordinates
  const tokens = [
    { id: 't0', text: 'ARIN', initialY: -350, landingY: -15, landingX: -110, rotate: -14, pitch: 220, delay: 0.2 },
    { id: 't1', text: 'LABS', initialY: -380, landingY: 20, landingX: 105, rotate: 18, pitch: 280, delay: 0.55 },
    { id: 't2', text: 'PROJECT', initialY: -420, landingY: -25, landingX: -40, rotate: 10, pitch: 340, delay: 0.9 },
    { id: 't3', text: 'CHRONICLES', initialY: -460, landingY: 15, landingX: 60, rotate: -12, pitch: 420, delay: 1.25 },
  ];

  const tryUnlockAudio = () => {
    soundManager.enabled = true;
    setAudioUnlocked(true);
  };

  useEffect(() => {
    soundManager.enabled = true;

    // Trigger audio drop ticks for each falling word
    tokens.forEach((token) => {
      setTimeout(() => {
        soundManager.playDrop(token.pitch);
      }, token.delay * 1000 + 350);
    });

    // Settle words into scattered state
    const settleTimer = setTimeout(() => {
      setStage('settled');
    }, 1800);

    // Magnetic tension begins pulling them inward
    const snapStartTimer = setTimeout(() => {
      setStage('snapping');
    }, 2200);

    // Magnetic snap locks them into title with chime
    const snappedTimer = setTimeout(() => {
      setStage('snapped');
      soundManager.playSnapChime();
    }, 2600);

    // Portal Split: words slide outwards to the 4 corners, parting like a portal
    const partingTimer = setTimeout(() => {
      setStage('parting');
      soundManager.playZoomWhoosh();
    }, 3900);

    // Finish preloader and reveal live site
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 4800);

    return () => {
      clearTimeout(settleTimer);
      clearTimeout(snapStartTimer);
      clearTimeout(snappedTimer);
      clearTimeout(partingTimer);
      clearTimeout(completeTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        key="preloader-overlay"
        onClick={tryUnlockAudio}
        initial={{ opacity: 1 }}
        animate={
          stage === 'parting'
            ? {
                opacity: 0,
                transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
              }
            : { opacity: 1 }
        }
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] pointer-events-auto flex items-center justify-center overflow-hidden select-none bg-[#F3F3F3] dark:bg-[#141414] text-[#191818] dark:text-white cursor-pointer"
        style={{ perspective: 1200 }}
      >
        {/* Exact Website Subtle Dot Matrix Canvas */}
        <div className="absolute inset-0 bg-[radial-gradient(#8355F7_1px,transparent_1px)] dark:bg-[radial-gradient(#D8FF63_0.6px,transparent_1px)] [background-size:40px_40px] opacity-[0.06] pointer-events-none" />

        {/* Ambient Center Glow */}
        <div className="absolute w-[650px] h-[650px] rounded-full blur-3xl pointer-events-none opacity-20 bg-gradient-to-tr from-[#8355F7] to-[#D8FF63]" />

        {/* Top Editorial Ticker Frame */}
        <div className="absolute top-8 inset-x-8 flex items-center justify-between text-xs font-mono text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
            <span className="font-bold uppercase tracking-wider text-[#191818] dark:text-white">
              ARIN LABS // SYSTEM ARCHIVE
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="uppercase tracking-wider">
              {stage === 'falling' || stage === 'settled'
                ? 'COMPILING SYSTEM TOKENS...'
                : stage === 'snapped'
                ? 'SYSTEM ASSEMBLED · OPENING PORTAL'
                : 'ENTERING RUNTIME'}
            </span>
          </div>
        </div>

        {/* Bottom Sound & Skip Controls */}
        <div className="absolute bottom-8 inset-x-8 flex items-center justify-between text-xs font-mono text-gray-400">
          <div className="flex items-center gap-2">
            <Volume2 className="w-3.5 h-3.5 text-[#D8FF63] animate-pulse" />
            <span>Click anywhere to activate sound</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onComplete();
            }}
            className="px-3 py-1 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-gray-600 dark:text-gray-300 font-mono text-[10px] uppercase font-bold tracking-wider transition-all"
          >
            Skip Intro →
          </button>
        </div>

        {/* Main Central Container */}
        <motion.div
          animate={
            stage === 'parting'
              ? {
                  scale: [1, 1.05],
                  transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                }
              : stage === 'snapped'
              ? { scale: [0.96, 1.02, 1], transition: { duration: 0.4 } }
              : { scale: 1 }
          }
          className="relative flex flex-col items-center justify-center text-center transform-gpu max-w-4xl px-4"
        >
          {/* Sub-Header Tag */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={
              stage === 'falling' || stage === 'settled'
                ? { opacity: 0, y: -20 }
                : stage === 'snapping' || stage === 'snapped'
                ? { opacity: 1, y: 0, transition: { duration: 0.4 } }
                : { opacity: 0, y: -40, transition: { duration: 0.4 } }
            }
            className="mb-3 px-3.5 py-1 rounded-full bg-black/5 dark:bg-white/10 text-xs font-mono font-bold tracking-widest text-[#8355F7] dark:text-[#D8FF63] uppercase shadow-sm"
          >
            [ 28 DISCRETE SYSTEMS // GENESIS TO SCALE ]
          </motion.div>

          {/* Line 1: ARIN LABS */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 overflow-visible py-1">
            {/* Word: ARIN (Parts to top-left) */}
            <motion.span
              initial={{ y: tokens[0].initialY, x: tokens[0].landingX, rotate: tokens[0].rotate, opacity: 0 }}
              animate={
                stage === 'falling' || stage === 'settled'
                  ? {
                      y: [tokens[0].initialY, tokens[0].landingY + 20, tokens[0].landingY - 10, tokens[0].landingY],
                      x: tokens[0].landingX,
                      rotate: tokens[0].rotate,
                      opacity: 1,
                      transition: {
                        y: { duration: 1.1, times: [0, 0.65, 0.85, 1], ease: 'easeOut', delay: tokens[0].delay },
                        opacity: { duration: 0.2, delay: tokens[0].delay },
                      },
                    }
                  : stage === 'snapped' || stage === 'snapping'
                  ? {
                      y: 0,
                      x: 0,
                      rotate: 0,
                      opacity: 1,
                      transition: { type: 'spring', stiffness: 350, damping: 20 },
                    }
                  : {
                      // Parting to top-left like a portal opening
                      x: -260,
                      y: -110,
                      rotate: -10,
                      opacity: 0,
                      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                    }
              }
              className="font-headline text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-[#191818] dark:text-white inline-block leading-none drop-shadow-md select-none"
            >
              ARIN
            </motion.span>

            {/* Word: LABS (Parts to top-right) */}
            <motion.span
              initial={{ y: tokens[1].initialY, x: tokens[1].landingX, rotate: tokens[1].rotate, opacity: 0 }}
              animate={
                stage === 'falling' || stage === 'settled'
                  ? {
                      y: [tokens[1].initialY, tokens[1].landingY + 20, tokens[1].landingY - 10, tokens[1].landingY],
                      x: tokens[1].landingX,
                      rotate: tokens[1].rotate,
                      opacity: 1,
                      transition: {
                        y: { duration: 1.1, times: [0, 0.65, 0.85, 1], ease: 'easeOut', delay: tokens[1].delay },
                        opacity: { duration: 0.2, delay: tokens[1].delay },
                      },
                    }
                  : stage === 'snapped' || stage === 'snapping'
                  ? {
                      y: 0,
                      x: 0,
                      rotate: 0,
                      opacity: 1,
                      transition: { type: 'spring', stiffness: 350, damping: 20 },
                    }
                  : {
                      // Parting to top-right
                      x: 260,
                      y: -110,
                      rotate: 10,
                      opacity: 0,
                      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                    }
              }
              className="font-headline text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-[#8355F7] dark:text-[#D8FF63] inline-block leading-none drop-shadow-md select-none"
            >
              LABS
            </motion.span>
          </div>

          {/* Line 2: PROJECT CHRONICLES */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 mt-2 sm:mt-4 overflow-visible py-1">
            {/* Word: PROJECT (Parts to bottom-left) */}
            <motion.span
              initial={{ y: tokens[2].initialY, x: tokens[2].landingX, rotate: tokens[2].rotate, opacity: 0 }}
              animate={
                stage === 'falling' || stage === 'settled'
                  ? {
                      y: [tokens[2].initialY, tokens[2].landingY + 20, tokens[2].landingY - 10, tokens[2].landingY],
                      x: tokens[2].landingX,
                      rotate: tokens[2].rotate,
                      opacity: 1,
                      transition: {
                        y: { duration: 1.1, times: [0, 0.65, 0.85, 1], ease: 'easeOut', delay: tokens[2].delay },
                        opacity: { duration: 0.2, delay: tokens[2].delay },
                      },
                    }
                  : stage === 'snapped' || stage === 'snapping'
                  ? {
                      y: 0,
                      x: 0,
                      rotate: 0,
                      opacity: 1,
                      transition: { type: 'spring', stiffness: 350, damping: 20 },
                    }
                  : {
                      // Parting to bottom-left
                      x: -240,
                      y: 130,
                      rotate: -8,
                      opacity: 0,
                      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                    }
              }
              className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-widest text-[#191818]/90 dark:text-gray-200 inline-block leading-none select-none"
            >
              PROJECT
            </motion.span>

            {/* Word: CHRONICLES (Parts to bottom-right) */}
            <motion.span
              initial={{ y: tokens[3].initialY, x: tokens[3].landingX, rotate: tokens[3].rotate, opacity: 0 }}
              animate={
                stage === 'falling' || stage === 'settled'
                  ? {
                      y: [tokens[3].initialY, tokens[3].landingY + 20, tokens[3].landingY - 10, tokens[3].landingY],
                      x: tokens[3].landingX,
                      rotate: tokens[3].rotate,
                      opacity: 1,
                      transition: {
                        y: { duration: 1.1, times: [0, 0.65, 0.85, 1], ease: 'easeOut', delay: tokens[3].delay },
                        opacity: { duration: 0.2, delay: tokens[3].delay },
                      },
                    }
                  : stage === 'snapped' || stage === 'snapping'
                  ? {
                      y: 0,
                      x: 0,
                      rotate: 0,
                      opacity: 1,
                      transition: { type: 'spring', stiffness: 350, damping: 20 },
                    }
                  : {
                      // Parting to bottom-right
                      x: 240,
                      y: 130,
                      rotate: 8,
                      opacity: 0,
                      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                    }
              }
              className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-widest text-[#191818]/90 dark:text-gray-200 inline-block leading-none select-none"
            >
              CHRONICLES
            </motion.span>
          </div>

          {/* Bottom Live Equalizer & Status Pulse */}
          <motion.div
            animate={
              stage === 'falling' || stage === 'settled'
                ? { opacity: 0 }
                : stage === 'snapping' || stage === 'snapped'
                ? { opacity: 1, transition: { duration: 0.3 } }
                : { opacity: 0, transition: { duration: 0.3 } }
            }
            className="mt-8 flex items-center gap-2.5 text-xs font-mono text-gray-500 dark:text-gray-400"
          >
            <div className="flex items-end gap-1 h-4">
              <span className="w-1 bg-[#D8FF63] rounded-full animate-eq-1" />
              <span className="w-1 bg-[#D8FF63] rounded-full animate-eq-2" />
              <span className="w-1 bg-[#D8FF63] rounded-full animate-eq-3" />
            </div>
            <span className="font-bold tracking-wider text-[#191818] dark:text-white">
              INITIALIZING LIVE RUNTIME ARCHIVE
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
