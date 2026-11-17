import React from 'react';

export const MarqueeBanner: React.FC = () => {
  const items = [
    'OBSERVABILITY SYSTEMS',
    'DISTRIBUTED NETWORKS',
    'LOW-LATENCY RUNNERS',
    'AST STATIC ANALYSIS',
    'COMPUTER VISION',
    'DOCKER SANDBOXING',
    'WEBSOCKET ARENAS',
    'MACHINE LEARNING',
    'KNOWLEDGE GRAPHS',
    'CHAOS SIMULATION'
  ];

  return (
    <div className="py-8 sm:py-10 overflow-hidden space-y-3 pointer-events-none select-none relative z-10">
      {/* Top Ribbon: Electric Lime Ribbon (slight counter-tilt, running left) */}
      <div className="relative bg-[#D8FF63] text-[#191818] py-3 -rotate-1 shadow-lg transform -skew-x-1">
        <div className="flex whitespace-nowrap animate-marquee-left">
          {[...items, ...items].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 mx-5">
              <span className="font-headline font-black text-lg sm:text-xl uppercase tracking-wider">
                {item}
              </span>
              <span className="text-[#191818] text-base font-black">★</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Ribbon: Dark Obsidian / Charcoal Gray Ribbon (slight tilt, running right) */}
      <div className="relative bg-[#191818] dark:bg-[#1A1A1A] text-white py-3 rotate-1 border-y border-white/10 shadow-lg transform skew-x-1">
        <div className="flex whitespace-nowrap animate-marquee-right">
          {[...items, ...items].reverse().map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 mx-5">
              <span className="font-headline font-bold text-base sm:text-lg uppercase tracking-wider text-gray-200">
                {item}
              </span>
              <span className="text-[#D8FF63] text-sm font-bold">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

