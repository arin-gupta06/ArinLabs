import React from 'react';
import { motion } from 'framer-motion';
import { SYSTEM_STATS } from '../data/projects';
import { Layers, Flame, Code, Sparkles } from 'lucide-react';
import { CountUp } from './CountUp';
import { TiltCard } from './TiltCard';
import { soundManager } from '../utils/sound';

export const BentoStats: React.FC = () => {
  // Asymmetric distorted offsets for tactile brutalist vibe
  const distortedTransforms = [
    'transform -rotate-1.5 sm:-translate-y-2 hover:rotate-0 hover:scale-[1.03] transition-all duration-300',
    'transform rotate-2 sm:translate-y-3 hover:rotate-0 hover:scale-[1.03] transition-all duration-300',
    'transform -rotate-2 sm:-translate-y-1 hover:rotate-0 hover:scale-[1.03] transition-all duration-300',
    'transform rotate-1.5 sm:translate-y-2 hover:rotate-0 hover:scale-[1.03] transition-all duration-300',
  ];

  return (
    <section id="metrics" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-2 text-xs font-mono font-bold uppercase tracking-wider text-[#8355F7] dark:text-[#D8FF63]">
              <span>[ 03 · THE SCALE OF CHRONICLES ]</span>
            </div>
            <h2 className="font-headline text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#191818] dark:text-white">
              Archive Metrics & Velocity
            </h2>
          </div>
          <p className="text-sm font-mono text-gray-500 dark:text-gray-400 max-w-xs">
            Quantitative telemetry across 28 engineering systems.
          </p>
        </motion.div>

        {/* 4-Card Bento Grid in Playful Distorted Manner */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5 pt-3 pb-6"
        >
          {SYSTEM_STATS.map((stat, idx) => {
            const isLime = stat.variant === 'lime';
            const isPurple = stat.variant === 'purple';
            const isDark = stat.variant === 'dark';

            return (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
                }}
                className={distortedTransforms[idx % distortedTransforms.length]}
              >
                <TiltCard
                  maxTilt={8}
                  cursorText="METRICS"
                  className={`rounded-flst-xl p-7 flex flex-col justify-between border min-h-[220px] shadow-xl transition-shadow duration-300 ${
                    isLime
                      ? 'bg-[#D8FF63] text-[#191818] border-[#B0DD1B] shadow-lg shadow-[#D8FF63]/20 hover:shadow-2xl'
                      : isPurple
                      ? 'bg-[#8355F7] text-white border-[#6D28D9] shadow-lg shadow-[#8355F7]/25 hover:shadow-2xl'
                      : isDark
                      ? 'bg-[#191818] text-white border-white/10 shadow-md hover:shadow-xl'
                      : 'bg-white dark:bg-[#1E1D1D] text-[#191818] dark:text-white border-black/10 dark:border-white/10 shadow-sm hover:shadow-lg'
                  }`}
                >
                  {/* Top Icon */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        isLime
                          ? 'bg-black/10 text-black'
                          : isPurple
                          ? 'bg-white/20 text-white'
                          : isDark
                          ? 'bg-white/10 text-[#D8FF63]'
                          : 'bg-black/5 dark:bg-white/10 text-[#8355F7]'
                      }`}
                    >
                      {idx === 0 && <Layers className="w-5 h-5" />}
                      {idx === 1 && <Flame className="w-5 h-5" />}
                      {idx === 2 && <Code className="w-5 h-5" />}
                      {idx === 3 && <Sparkles className="w-5 h-5" />}
                    </div>

                    <span
                      className={`text-[11px] font-mono font-semibold uppercase px-2.5 py-0.5 rounded-full ${
                        isLime
                          ? 'bg-black/10 text-black'
                          : isPurple
                          ? 'bg-white/20 text-white'
                          : isDark
                          ? 'bg-white/10 text-gray-300'
                          : 'bg-black/5 dark:bg-white/10 text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Animated Number CountUp & Description */}
                  <div className="mt-8">
                    <div className="font-headline text-5xl sm:text-6xl font-bold tracking-tight mb-2 leading-none">
                      <CountUp value={stat.number} duration={1600 + idx * 200} />
                    </div>
                    <div className="font-headline uppercase text-base font-bold tracking-wide mb-1">
                      {stat.label}
                    </div>
                    <div
                      className={`text-xs font-mono leading-relaxed ${
                        isLime ? 'text-black/75' : isPurple ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {stat.description}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
