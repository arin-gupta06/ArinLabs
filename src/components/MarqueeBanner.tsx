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
    <div className="py-8 overflow-hidden space-y-3 pointer-events-none select-none">
      {/* Top Ribbon: Electric Lime Ribbon */}
      <div className="relative bg-[#D8FF63] text-[#191818] py-3.5 -rotate-1 shadow-md">
        <div className="flex whitespace-nowrap animate-marquee-left">
          {[...items, ...items].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 mx-4">
              <span className="font-headline font-bold text-xl sm:text-2xl uppercase tracking-wider">
                {item}
              </span>
              <span className="text-[#191818] text-base font-bold">★</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Ribbon: Dark Obsidian / Violet Accent Ribbon */}
      <div className="relative bg-[#191818] dark:bg-[#1E1D1D] text-white py-3 rotate-1 border-y border-white/10 shadow-md">
        <div className="flex whitespace-nowrap animate-marquee-right">
          {[...items, ...items].reverse().map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 mx-4">
              <span className="font-headline font-bold text-lg sm:text-xl uppercase tracking-wider text-gray-300">
                {item}
              </span>
              <span className="text-[#D8FF63] text-sm">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

