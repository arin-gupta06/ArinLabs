import React from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '../utils/sound';

interface AnimatedButtonProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'lime' | 'purple' | 'dark' | 'outline';
  type?: 'button' | 'submit';
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  icon,
  onClick,
  className = '',
  variant = 'lime',
  type = 'button'
}) => {
  const baseClasses =
    variant === 'lime'
      ? 'btn-flst-lime'
      : variant === 'purple'
      ? 'btn-flst-purple'
      : variant === 'dark'
      ? 'btn-flst-dark'
      : 'bg-white dark:bg-[#1E1D1D] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black border border-black/10 dark:border-white/10 text-[#191818] dark:text-white';

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onMouseEnter={() => soundManager.playHover()}
      onClick={() => {
        soundManager.playClick();
        onClick?.();
      }}
      className={`group relative overflow-hidden rounded-full px-6 py-3.5 font-headline uppercase text-sm tracking-wide shadow-md transition-shadow inline-flex items-center gap-2.5 ${baseClasses} ${className}`}
    >
      {/* Sliding Text Container (FLST Rolling Text) */}
      <span className="relative inline-flex flex-col overflow-hidden h-[1.3em]">
        <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full will-change-transform">
          {children}
        </span>
        <span className="absolute top-full left-0 inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full will-change-transform">
          {children}
        </span>
      </span>

      {icon && (
        <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </motion.button>
  );
};
