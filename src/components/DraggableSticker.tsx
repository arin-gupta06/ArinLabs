import React from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '../utils/sound';

interface DraggableStickerProps {
  children: React.ReactNode;
  initialRotate?: number;
  className?: string;
}

export const DraggableSticker: React.FC<DraggableStickerProps> = ({
  children,
  initialRotate = 0,
  className = ''
}) => {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -50, right: 50, top: -30, bottom: 30 }}
      dragElastic={0.2}
      whileHover={{ scale: 1.08, rotate: initialRotate + 3 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => soundManager.playHover()}
      onDragStart={() => soundManager.playClick()}
      initial={{ rotate: initialRotate }}
      animate={{
        y: [0, -6, 0],
        rotate: [initialRotate, initialRotate + 2, initialRotate],
      }}
      transition={{
        y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`cursor-grab active:cursor-grabbing select-none shadow-md will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};
