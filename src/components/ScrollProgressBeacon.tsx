import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { soundManager } from '../utils/sound';

export const ScrollProgressBeacon: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Right Edge Glowing Scroll Track */}
      <div className="fixed right-0 top-0 bottom-0 w-1 z-50 pointer-events-none hidden sm:block bg-black/5 dark:bg-white/5">
        <motion.div
          className="w-full bg-gradient-to-b from-[#8355F7] via-[#38BDF8] to-[#D8FF63] origin-top"
          style={{ scaleY }}
        />
      </div>

      {/* Floating FLST "BACK TO TOP" Action Tag cleanly stacked ABOVE the Music Player */}
      <AnimatePresence>
        {visible && (
          <motion.button
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="fixed bottom-20 sm:bottom-22 right-4 sm:right-6 z-50 px-3.5 py-1.5 rounded-full bg-[#191818]/90 dark:bg-white/95 text-white dark:text-[#191818] font-mono text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-2xl border border-white/20 dark:border-black/20 hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer group"
            title="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

