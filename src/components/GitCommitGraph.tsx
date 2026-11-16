import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, GitCommit, ShieldCheck, Check, Copy, Tag, Sparkles, Clock, ArrowRight, FileCode } from 'lucide-react';
import { GitCommitRef, GitJourney } from '../data/projects';
import { soundManager } from '../utils/sound';

interface GitCommitGraphProps {
  gitJourney: GitJourney;
  projectName: string;
}

export const GitCommitGraph: React.FC<GitCommitGraphProps> = ({ gitJourney, projectName }) => {
  const [selectedPhase, setSelectedPhase] = useState<string>('All');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const phases = ['All', 'Genesis', 'Crucible Pivot', 'Hardening', 'Production Release'];

  const filteredCommits = gitJourney.commits.filter((c) => {
    if (selectedPhase === 'All') return true;
    return c.journeyPhase === selectedPhase;
  });

  const handleCopyHash = (hash: string) => {
    soundManager.playClick();
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Git Meta Header Bar */}
      <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#8355F7]/10 dark:bg-[#D8FF63]/10 text-[#8355F7] dark:text-[#D8FF63] font-mono text-xs font-bold">
            <GitBranch className="w-3.5 h-3.5" />
            <span>branch: {gitJourney.defaultBranch}</span>
          </div>
          <div className="text-xs font-mono text-gray-500 dark:text-gray-400">
            <strong>{gitJourney.totalCommits}</strong> tracked commits · <strong>{gitJourney.branchesCount}</strong> branches
          </div>
        </div>

        {/* Release Tags */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <Tag className="w-3.5 h-3.5 text-gray-400" />
          {gitJourney.tags.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-white dark:bg-[#1E1D1D] border border-black/10 dark:border-white/10 text-[#191818] dark:text-gray-200"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Phase Filter Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
        <span className="font-mono text-gray-400 uppercase tracking-wider text-[11px] mr-1">Journey Phase:</span>
        {phases.map((phase) => (
          <button
            key={phase}
            onClick={() => {
              soundManager.playClick();
              setSelectedPhase(phase);
            }}
            className={`px-3 py-1.5 rounded-full font-mono text-xs tracking-wide transition-all ${
              selectedPhase === phase
                ? 'bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] font-bold shadow-sm'
                : 'bg-white dark:bg-[#1E1D1D] text-gray-600 dark:text-gray-400 border border-black/10 dark:border-white/10 hover:border-black/25'
            }`}
          >
            {phase}
          </button>
        ))}
      </div>

      {/* Visual Git Commit Tree */}
      <div className="relative pl-6 sm:pl-8 before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#8355F7] before:via-[#38BDF8] before:to-[#D8FF63] space-y-6">
        <AnimatePresence mode="popLayout">
          {filteredCommits.map((commit, idx) => {
            const isCopied = copiedHash === commit.shortHash;
            return (
              <motion.div
                key={commit.hash}
                layout
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="relative group"
              >
                {/* Node on git tree branch */}
                <div className="absolute -left-6 sm:-left-8 top-4 w-4 h-4 rounded-full bg-[#191818] dark:bg-white border-2 border-[#8355F7] dark:border-[#D8FF63] flex items-center justify-center transform -translate-x-1/2 group-hover:scale-125 transition-transform duration-200">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8355F7] dark:bg-[#D8FF63]" />
                </div>

                {/* Commit Entry Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1E1D1D] border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all shadow-sm">
                  {/* Top Commit Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      {/* Short Hash Button */}
                      <button
                        onClick={() => handleCopyHash(commit.shortHash)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 font-mono text-xs font-bold text-[#8355F7] dark:text-[#D8FF63] transition-colors"
                        title="Click to copy commit hash"
                      >
                        <GitCommit className="w-3.5 h-3.5" />
                        <span>{commit.shortHash}</span>
                        {isCopied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3 opacity-50" />}
                      </button>

                      {/* Verified Badge */}
                      {commit.verified && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Verified</span>
                        </span>
                      )}

                      {/* Phase Tag */}
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider bg-black/5 dark:bg-white/5 text-gray-500 dark:text-gray-400">
                        {commit.journeyPhase}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-mono text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {commit.date}
                      </span>
                      {commit.linesChanged && (
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          +{commit.linesChanged.additions} <span className="text-rose-500">-{commit.linesChanged.deletions}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Commit Subject Message */}
                  <h4 className="font-mono text-sm sm:text-base font-semibold text-[#191818] dark:text-white mb-2 leading-snug">
                    {commit.message}
                  </h4>

                  {/* Technical Significance / Pivot Note */}
                  <div className="p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border-l-2 border-[#8355F7] dark:border-[#D8FF63] text-xs font-mono text-gray-600 dark:text-gray-300 mb-3">
                    <span className="font-bold text-[#8355F7] dark:text-[#D8FF63] mr-1.5">Architectural Impact:</span>
                    {commit.technicalSignificance}
                  </div>

                  {/* Author Attribution Footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-black/5 dark:border-white/5 text-xs font-mono text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <img
                        src={commit.avatarUrl || 'https://github.com/identicons/app.png'}
                        alt={commit.author}
                        className="w-5 h-5 rounded-full border border-black/10 dark:border-white/20 object-cover"
                        onError={(e) => {
                          // Fallback to initials
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                      <span className="font-semibold text-[#191818] dark:text-gray-200">{commit.author}</span>
                      <span className="text-gray-400">(@{commit.authorHandle})</span>
                      {commit.role && <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">{commit.role}</span>}
                    </div>

                    <div className="text-[11px] text-gray-400 font-mono">
                      git show {commit.shortHash}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

