import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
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

      {/* Floating FLST "BACK TO TOP >" Action Tag */}
      {visible && (
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-6 z-50 px-3.5 py-2 rounded-full bg-[#191818]/90 dark:bg-white/95 text-white dark:text-[#191818] font-mono text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-2xl border border-white/20 dark:border-black/20 hover:scale-108 transition-all flex items-center gap-1.5 cursor-pointer group"
          title="Back to top"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      )}
    </>
  );
};

