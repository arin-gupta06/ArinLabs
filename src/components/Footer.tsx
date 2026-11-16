import React from 'react';
import { ArrowUp, GitBranch, ExternalLink } from 'lucide-react';
import { soundManager } from '../utils/sound';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0E0E0E] text-white py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Row: Brand & Back to Top */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-12 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-flst-s bg-[#D8FF63] text-[#191818] flex items-center justify-center font-headline font-bold text-xl">
              <GitBranch className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="font-headline text-2xl font-bold uppercase tracking-wider">
                Arin Labs
              </div>
              <p className="text-xs font-mono text-gray-400">
                The System Chronicles & Software Lifecycle Archive
              </p>
            </div>
          </div>

          {/* Retro Pixel-Style Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#D8FF63] hover:text-[#191818] font-headline uppercase text-xs tracking-wider transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 stroke-[2.5] group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Bottom Row: Links & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <div>
            © 2026 Arin Labs. Dedicated exclusively to documenting software engineering lifecycles.
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/arin-gupta06"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub Repositories
            </a>
            <span className="text-gray-700">·</span>
            <a
              href="https://github.com/arin-gupta06/MIMIR"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D8FF63] transition-colors"
            >
              MIMIR Core
            </a>
            <span className="text-gray-700">·</span>
            <a
              href="https://github.com/arin-gupta06/AlgoFight-New-Backend-"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D8FF63] transition-colors"
            >
              AlgoFight Engine
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
