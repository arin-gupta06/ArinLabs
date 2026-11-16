import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'card'>('default');
  const [isVisible, setIsVisible] = useState(false);

  // Smooth spring physics for follower circle
  const mouseX = useSpring(0, { stiffness: 500, damping: 28 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 28 });

  const dotX = useSpring(0, { stiffness: 1000, damping: 35 });
  const dotY = useSpring(0, { stiffness: 1000, damping: 35 });

  useEffect(() => {
    // Only enable on fine pointer devices (desktop)
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const clickable = target.closest('button, a, [data-cursor], .cursor-pointer');
      
      if (clickable) {
        const customText = clickable.getAttribute('data-cursor-text');
        if (customText) {
          setCursorText(customText);
          setCursorVariant('card');
        } else {
          setCursorText('');
          setCursorVariant('hover');
        }
      } else {
        setCursorText('');
        setCursorVariant('default');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, dotX, dotY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Follower Circle */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full will-change-transform mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorVariant === 'card' ? 76 : cursorVariant === 'hover' ? 48 : 28,
          height: cursorVariant === 'card' ? 76 : cursorVariant === 'hover' ? 48 : 28,
          backgroundColor: cursorVariant === 'card' ? '#D8FF63' : cursorVariant === 'hover' ? 'rgba(216, 255, 99, 0.9)' : 'transparent',
          border: cursorVariant === 'default' ? '2px solid #D8FF63' : 'none',
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 25 }}
      >
        {cursorText && (
          <span className="font-headline font-bold text-[11px] text-[#191818] uppercase tracking-wider select-none">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center Precise Dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[10000] w-2 h-2 rounded-full bg-[#D8FF63] will-change-transform mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorVariant !== 'default' ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
};
