import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Copy,
  Check,
  Star,
  GitFork,
  Terminal,
  Sparkles,
  Layers,
  Cpu,
  Lightbulb,
  Flame,
  TrendingUp,
  GitBranch,
  GitCommit,
  Tag,
  ShieldCheck,
  Users
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Project } from '../data/projects';
import { CardArtwork } from './CardArtwork';
import { GitCommitGraph } from './GitCommitGraph';
import { ContributorRoster } from './ContributorRoster';
import { soundManager } from '../utils/sound';

interface ProjectJourneyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectJourneyModal: React.FC<ProjectJourneyModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'inception' | 'crucible' | 'system' | 'today' | 'gitjourney'>('inception');
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const cloneCommand = `git clone ${project.githubUrl}.git`;

  const handleCopy = () => {
    soundManager.playClick();
    navigator.clipboard.writeText(cloneCommand);
    setCopied(true);
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#D8FF63', '#8355F7', '#FFFFFF']
    });
    setTimeout(() => setCopied(false), 2200);
  };

  const tabs = [
    { id: 'inception', label: '01 · Inception', icon: Lightbulb },
    { id: 'crucible', label: '02 · Crucible & Hurdles', icon: Flame },
    { id: 'system', label: '03 · Architecture', icon: Cpu },
    { id: 'today', label: '04 · Today & Horizon', icon: TrendingUp },
    { id: 'gitjourney', label: '05 · Git History & Contributors', icon: GitBranch },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Blurred Backdrop */}
      <div
        onClick={() => {
          soundManager.playClick();
          onClose();
        }}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dossier Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 25 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="relative w-full max-w-4xl bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 rounded-flst-2xl shadow-2xl text-[#191818] dark:text-white overflow-hidden z-10 max-h-[94vh] flex flex-col"
      >
        {/* Top Hero Media Banner */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden shrink-0 bg-[#0C0E14]">
          <CardArtwork type={project.cardArtworkType} name={project.name} className="scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

          {/* Close Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition-colors z-20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Banner Content */}
          <div className="absolute bottom-4 left-6 sm:left-8 right-6 sm:right-8 flex items-end justify-between z-10 text-white">
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="tag-lime">{project.currentStage}</span>
                <span className="tag-tint">Origin {project.originYear}</span>
                <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] bg-white/10 text-gray-200 border border-white/15">
                  branch: {project.gitJourney.defaultBranch}
                </span>
                <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] bg-[#8355F7]/30 text-[#D8FF63] font-bold">
                  {project.gitJourney.totalCommits} commits
                </span>
              </div>
              <h2 className="font-headline text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                {project.name}
              </h2>
              <p className="text-xs sm:text-sm font-mono text-purple-300">
                {project.tagline}
              </p>
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-flst-lime font-headline uppercase text-xs tracking-wider shadow-lg"
            >
              <span>GitHub Code</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Chapter Navigation Tabs */}
        <div className="px-6 sm:px-8 py-3 bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isTabActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundManager.playClick();
                  setActiveTab(tab.id as any);
                }}
                className={`px-4 py-2 rounded-full font-headline uppercase text-xs tracking-wider flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${isTabActive
                    ? 'bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] font-bold shadow-sm'
                    : 'bg-white/60 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/10'
                  }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Chapter Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Chapter 01: Inception & Genesis */}
          {activeTab === 'inception' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="p-5 rounded-flst-m bg-black/5 dark:bg-white/5 border-l-4 border-[#8355F7] dark:border-[#D8FF63]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold block mb-1">
                  Genesis Hypothesis &amp; Question
                </span>
                <p className="font-headline text-xl sm:text-2xl font-bold italic text-[#191818] dark:text-white">
                  &quot;{project.inceptionPrompt}&quot;
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="font-headline text-lg font-bold uppercase tracking-tight text-[#191818] dark:text-white">
                  The Problem Space
                </h4>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 font-sans">
                  {project.inception.problemSpace}
                </p>
              </div>

              <div className="p-5 rounded-flst-m bg-purple-500/10 border border-purple-500/20 space-y-2">
                <span className="text-xs font-mono font-bold text-[#8355F7] dark:text-purple-300 uppercase tracking-wider block">
                  The Genesis Spark
                </span>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-200 leading-relaxed font-sans">
                  {project.inception.theSpark}
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-headline uppercase tracking-wider text-gray-500">
                  Initial Day-0 Experiment
                </span>
                <div className="p-4 rounded-flst-m bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-mono text-gray-700 dark:text-gray-300">
                  {project.inception.initialExperiment}
                </div>
              </div>
            </motion.div>
          )}

          {/* Chapter 02: The Crucible & Technical Hurdles */}
          {activeTab === 'crucible' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="p-5 rounded-flst-m bg-rose-500/10 border border-rose-500/20 space-y-2">
                <span className="text-xs font-mono font-bold text-rose-500 uppercase tracking-wider block">
                  The Bottleneck That Almost Broke It
                </span>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-200 leading-relaxed font-sans">
                  {project.theHurdle.bottleneck}
                </p>
              </div>

              <div className="p-5 rounded-flst-m bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-500 uppercase tracking-wider block">
                  The Architectural Pivot That Solved It
                </span>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-200 leading-relaxed font-sans">
                  {project.theHurdle.thePivot}
                </p>
              </div>

              {/* Milestones Timeline */}
              <div className="space-y-4">
                <h4 className="font-headline text-lg font-bold uppercase tracking-tight text-[#191818] dark:text-white">
                  Evolutionary Crucible Milestones
                </h4>
                <div className="space-y-3">
                  {project.milestones.map((m, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-flst-m bg-white dark:bg-[#1E1D1D] border border-black/10 dark:border-white/10 shadow-sm"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-gray-500 mb-1">
                        <span className="font-bold text-[#8355F7] dark:text-[#D8FF63]">{m.phase}</span>
                        <span>{m.date}</span>
                      </div>
                      <h5 className="font-headline font-bold text-base text-[#191818] dark:text-white mb-1">
                        {m.title}
                      </h5>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 leading-relaxed font-sans">
                        {m.narrative}
                      </p>
                      <div className="text-[11px] font-mono text-[#10B981] bg-[#10B981]/10 px-3 py-1.5 rounded-flst-s">
                        <strong>Breakthrough:</strong> {m.architecturalBreakthrough}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Chapter 03: The System Architecture */}
          {activeTab === 'system' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <span className="text-xs font-headline uppercase tracking-wider text-gray-500">
                  Core Runtime Architecture
                </span>
                <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300 font-sans">
                  {project.theSystem.coreArchitecture}
                </p>
              </div>

              {/* Deliverables */}
              <div>
                <span className="text-xs font-headline uppercase tracking-wider text-gray-500 mb-3 block">
                  Deliverable Artifacts &amp; Modules
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.theSystem.deliverables.map((d, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-flst-m bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-start gap-2.5 text-xs font-mono"
                    >
                      <Layers className="w-4 h-4 text-[#8355F7] dark:text-[#D8FF63] shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack */}
              <div>
                <span className="text-xs font-headline uppercase tracking-wider text-gray-500 mb-2 block">
                  Engineered Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.theSystem.technologies.map((t) => (
                    <span key={t} className="tag-tint">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Chapter 04: Where It Is Today & Future Horizon */}
          {activeTab === 'today' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Live State */}
              <div className="p-5 rounded-flst-m bg-black/5 dark:bg-white/5 border-l-4 border-[#10B981]">
                <span className="text-[10px] font-mono uppercase font-bold text-[#10B981] tracking-wider block mb-1">
                  Current Operational State ({project.currentStage})
                </span>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-sans">
                  {project.whereItIsToday.liveState}
                </p>
              </div>

              {/* Benchmarks Bento */}
              <div>
                <span className="text-xs font-headline uppercase tracking-wider text-gray-500 mb-2 block">
                  Production Benchmark Telemetry
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {project.whereItIsToday.metrics.map((m, i) => (
                    <div key={i} className="p-4 rounded-flst-m bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                      <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">
                        {m.label}
                      </div>
                      <div className="font-headline text-2xl font-bold text-[#191818] dark:text-white">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Future Horizon */}
              <div className="p-5 rounded-flst-m bg-[#8355F7]/10 dark:bg-[#D8FF63]/10 border border-[#8355F7]/25 dark:border-[#D8FF63]/25 space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-[#8355F7] dark:text-[#D8FF63] tracking-wider block">
                  Next Evolutionary Horizon
                </span>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-200 leading-relaxed font-sans">
                  {project.whereItIsToday.futureHorizon}
                </p>
              </div>
            </motion.div>
          )}

          {/* Chapter 05: Git Commit Journey & Contributors */}
          {activeTab === 'gitjourney' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Contributors Grid */}
              <ContributorRoster
                contributors={project.gitJourney.contributors}
                projectName={project.name}
              />

              {/* Interactive Git Commit Log Graph */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
                    <GitBranch className="w-3.5 h-3.5 text-[#8355F7] dark:text-[#D8FF63]" />
                    <span>Evolutionary Commit Graph &amp; Pivot Milestones</span>
                  </div>
                  <span className="text-xs font-mono text-gray-400">
                    Latest: <strong className="text-[#8355F7] dark:text-[#D8FF63]">{project.gitJourney.lastCommitHash}</strong>
                  </span>
                </div>

                <GitCommitGraph
                  gitJourney={project.gitJourney}
                  projectName={project.name}
                />
              </div>
            </motion.div>
          )}

          {/* Quick Clone Terminal Box (Available on all tabs) */}
          <div className="p-4 rounded-flst-m bg-black text-white border border-white/10">
            <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#D8FF63]" />
                Clone &amp; Inspect Repository
              </span>
              {copied && <span className="text-[#D8FF63] font-bold">Copied to clipboard!</span>}
            </div>
            <div className="flex items-center justify-between gap-3 bg-[#111111] px-3.5 py-2.5 rounded-flst-s font-mono text-xs">
              <span className="text-gray-300 truncate">{cloneCommand}</span>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-md hover:bg-white/10 text-gray-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                title="Copy Command"
              >
                {copied ? <Check className="w-4 h-4 text-[#D8FF63]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-between text-xs font-mono text-gray-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 font-semibold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              {project.stars} Stars
            </span>
            <span className="flex items-center gap-1">
              <GitFork className="w-3.5 h-3.5" />
              {project.forks} Forks
            </span>
            <span className="hidden sm:flex items-center gap-1 text-gray-400">
              <GitCommit className="w-3.5 h-3.5" />
              {project.gitJourney.totalCommits} Commits
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden px-4 py-1.5 rounded-full btn-flst-lime font-headline uppercase text-xs"
            >
              GitHub
            </a>
            <button
              onClick={() => {
                soundManager.playClick();
                onClose();
              }}
              className="px-5 py-2 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 text-[#191818] dark:text-white font-headline uppercase text-xs transition-colors cursor-pointer"
            >
              Close Dossier
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
