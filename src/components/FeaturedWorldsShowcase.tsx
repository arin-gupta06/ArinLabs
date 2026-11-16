import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles, CheckCircle2, Play, Pause, ExternalLink } from 'lucide-react';
import { Project } from '../data/projects';
import { CardArtwork } from './CardArtwork';
import { soundManager } from '../utils/sound';

interface FeaturedWorldsShowcaseProps {
  projects: Project[];
  onSelectProject: (p: Project) => void;
}

export const FeaturedWorldsShowcase: React.FC<FeaturedWorldsShowcaseProps> = ({ projects, onSelectProject }) => {
  // Flagship projects to cycle through
  const flagshipIds = ['mimir', 'repolens', 'algofight', 'campusgate', 'aetheros', 'cbct', 'gearguard', 'chronos'];
  const featuredList = flagshipIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => p !== undefined);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const currentProject = featuredList[currentIndex] || projects[0];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredList.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, featuredList.length]);

  const handleNext = () => {
    soundManager.playClick();
    setCurrentIndex((prev) => (prev + 1) % featuredList.length);
  };

  const handlePrev = () => {
    soundManager.playClick();
    setCurrentIndex((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  };

  const handleSelectIndex = (idx: number) => {
    soundManager.playClick();
    setCurrentIndex(idx);
  };

  // Bespoke value propositions for each flagship project
  const getValueProps = (id: string) => {
    switch (id) {
      case 'mimir':
        return [
          { title: 'Learns from real activity', desc: 'Passively monitors terminal exit codes & active editor diffs.' },
          { title: 'Adapts to your workflow', desc: 'Predicts debugging steps without manual prompting.' },
          { title: 'Context-aware assistance', desc: 'Sub-18ms local embedding lookup with zero cloud exfiltration.' },
        ];
      case 'repolens':
        return [
          { title: 'AST Grammar Cartography', desc: 'Cross-file symbol graph parsing via Tree-Sitter grammars.' },
          { title: 'Zero-Copy Dependency DAG', desc: 'Resolves 100,000+ AST nodes with binary memory mapping.' },
          { title: 'Monolith Architectural Insights', desc: 'Instantly identifies circular imports and dead code paths.' },
        ];
      case 'algofight':
        return [
          { title: 'Sub-12ms WebSocket State Sync', desc: 'Lockstep multi-client synchronization across distributed regions.' },
          { title: 'Hardened Docker Sandboxes', desc: 'cgroups isolated execution runner blocks fork bombs & exploits.' },
          { title: '1v1 Synchronized Code Duels', desc: 'Real-time test suite evaluator with live spectator broadcast.' },
        ];
      case 'campusgate':
        return [
          { title: 'Edge YOLOv8 Plate Localization', desc: 'Real-time multi-camera frame extraction under high vehicle velocity.' },
          { title: 'Perspective Homography Warp', desc: 'PaddleOCR inference lifted from 61% to 98.4% on angled plates.' },
          { title: 'Automated Barrier Hardware Relay', desc: 'Instant authorized vehicle barrier lift with audited RBAC logging.' },
        ];
      case 'aetheros':
        return [
          { title: 'Raft Consensus Simulation', desc: 'Live visualizer for leader elections, term logs, and heartbeat drops.' },
          { title: 'Chaos Partition Injection', desc: 'Simulates network split-brain anomalies and cascading service failures.' },
          { title: 'Event-Driven gRPC Mock Engine', desc: '200-node microservice topologies running at under 4% CPU load.' },
        ];
      case 'cbct':
        return [
          { title: 'Topographical 3D Codebase Mesh', desc: 'Translates software complexity into interactive 3D terrain peaks.' },
          { title: 'Instanced WebGL Buffer', desc: 'Renders 50,000+ file nodes at butter-smooth 60 FPS.' },
          { title: 'Force-Directed Architectural Map', desc: 'Navigate code dependencies via orbital camera quaternion slerp.' },
        ];
      case 'gearguard':
        return [
          { title: 'Predictive Vibration FFT', desc: 'Decomposes accelerometer signals to isolate mechanical bearing wobble.' },
          { title: '72-Hour Failure Warning', desc: 'Predicts critical industrial component breakdown 3 days in advance.' },
          { title: 'Automated Odoo Work Orders', desc: 'Dispatches maintenance tickets into ERP systems automatically.' },
        ];
      case 'chronos':
        return [
          { title: 'RTI Act 2005 Legal Template Engine', desc: 'Transforms unstructured grievances into admissible Section 6(1) petitions.' },
          { title: 'Zero Hallucination Anchoring', desc: 'Strict statutory citations constrained to verified government departments.' },
          { title: 'Citizen Empowerment at Scale', desc: 'Synthesizes formal PDF petitions in under 3 seconds.' },
        ];
      default:
        return [
          { title: 'End-to-end System Lifecycle', desc: 'From Day-0 inception hypothesis to hardened production release.' },
          { title: 'Architectural Crucible Pivot', desc: 'Engineered through bottlenecks and technical performance hurdles.' },
          { title: 'Autonomous Production Runtime', desc: 'Tested, benchmarked, and documented with transparent git history.' },
        ];
    }
  };

  const valueProps = getValueProps(currentProject.id);

  return (
    <section id="featured-worlds" className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent via-black/[0.02] dark:via-white/[0.02] to-transparent">
      {/* Background Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#8355F7_1px,transparent_1px)] dark:bg-[radial-gradient(#D8FF63_0.8px,transparent_1px)] [background-size:40px_40px] opacity-[0.06] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header with Dynamic Counter & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-2 text-xs font-mono font-bold uppercase tracking-wider text-[#8355F7] dark:text-[#D8FF63]">
              <span>[ 01 · FEATURED SYSTEM WORLDS ]</span>
            </div>
            <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#191818] dark:text-white leading-[0.95]">
              Not just projects.<br />
              <span className="text-[#8355F7] dark:text-[#D8FF63] italic">Worlds of their own.</span>
            </h2>
            <p className="mt-4 text-base text-gray-600 dark:text-gray-400 max-w-xl font-normal">
              From observing developer telemetry to understanding enterprise codebases and building resilient edge systems — each project explores a distinct hypothesis, a different possibility.
            </p>
          </div>

          {/* Interactive Navigation Counter & Arrows */}
          <div className="flex items-center gap-4 self-start md:self-end">
            <div className="font-mono text-sm tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <span className="font-bold text-[#191818] dark:text-white text-base">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span>/</span>
              <span>{String(featuredList.length).padStart(2, '0')}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white dark:bg-[#1E1D1D] hover:bg-[#191818] hover:text-white dark:hover:bg-[#D8FF63] dark:hover:text-[#191818] border border-black/10 dark:border-white/10 flex items-center justify-center transition-all shadow-sm cursor-pointer"
                title="Previous System"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white dark:bg-[#1E1D1D] hover:bg-[#191818] hover:text-white dark:hover:bg-[#D8FF63] dark:hover:text-[#191818] border border-black/10 dark:border-white/10 flex items-center justify-center transition-all shadow-sm cursor-pointer"
                title="Next System"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Central Cinematic World Showcase Stage */}
        <div className="relative rounded-3xl p-6 sm:p-10 bg-white dark:bg-[#171717] border border-black/10 dark:border-white/10 shadow-2xl mb-10 overflow-hidden">
          {/* Ambient Corner Light Flare */}
          <div
            className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none opacity-20 transition-all duration-700"
            style={{ backgroundColor: currentProject.accentColor || '#8355F7' }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left Column: Visual Artwork Stage */}
              <div className="lg:col-span-7">
                <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden bg-[#0A0D14] border border-black/10 dark:border-white/10 shadow-inner group">
                  <CardArtwork
                    type={currentProject.cardArtworkType}
                    name={currentProject.name}
                    className="w-full h-full scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                  />

                  {/* Stage Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="tag-lime">{currentProject.currentStage}</span>
                    <span className="tag-tint">Origin {currentProject.originYear}</span>
                  </div>

                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-black/70 backdrop-blur-md text-white border border-white/20">
                      {currentProject.domain}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative, Feature Pillars & Explore Action */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-mono font-bold text-[#8355F7] dark:text-[#D8FF63] uppercase tracking-wider">
                    <span>FLAGSHIP SYSTEM FOCUS</span>
                  </div>

                  <h3 className="font-headline text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#191818] dark:text-white leading-[0.95] mb-2">
                    {currentProject.name}
                  </h3>

                  <p className="font-mono text-sm text-[#8355F7] dark:text-[#D8FF63] mb-4">
                    {currentProject.tagline}
                  </p>

                  <p className="text-sm text-gray-600 dark:text-gray-300 font-sans leading-relaxed mb-6">
                    {currentProject.summary}
                  </p>

                  {/* 3 Core Value Pillars */}
                  <div className="space-y-3.5 mb-6">
                    {valueProps.map((prop, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#8355F7] dark:text-[#D8FF63] shrink-0 mt-0.5" />
                        <div>
                          <h5 className="font-headline font-bold text-sm text-[#191818] dark:text-white leading-tight">
                            {prop.title}
                          </h5>
                          <p className="text-xs font-mono text-gray-500 dark:text-gray-400 mt-0.5">
                            {prop.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Explore Action Button */}
                <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      onSelectProject(currentProject);
                    }}
                    className="px-6 py-3.5 rounded-full bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] font-headline uppercase font-bold text-xs tracking-wider shadow-lg hover:scale-105 transition-all inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Explore {currentProject.name} Journey</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <div className="text-xs font-mono text-gray-400">
                    {currentProject.gitJourney.totalCommits} commits tracked
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Interactive Thumbnail Dock / Card Track */}
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 font-bold flex items-center gap-2">
            <span>QUICK SWITCH ARCHITECTURE DECK:</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {featuredList.map((project, idx) => {
              const isActive = idx === currentIndex;
              return (
                <motion.button
                  key={project.id}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleSelectIndex(idx)}
                  className={`p-3 rounded-2xl text-left transition-all duration-300 relative overflow-hidden flex flex-col justify-between cursor-pointer border ${
                    isActive
                      ? 'bg-white dark:bg-[#202020] border-[#8355F7] dark:border-[#D8FF63] shadow-lg ring-2 ring-[#8355F7]/30 dark:ring-[#D8FF63]/40'
                      : 'bg-white/60 dark:bg-[#1A1A1A]/70 border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30'
                  }`}
                >
                  {/* Thumbnail Artwork Banner */}
                  <div className="h-16 w-full rounded-xl overflow-hidden mb-2 relative bg-[#0D1017]">
                    <CardArtwork
                      type={project.cardArtworkType}
                      name={project.name}
                      className="w-full h-full object-cover scale-110"
                    />
                    {isActive && (
                      <div className="absolute inset-0 border-2 border-[#8355F7] dark:border-[#D8FF63] rounded-xl pointer-events-none" />
                    )}
                  </div>

                  <div>
                    <h5
                      className={`font-headline text-xs font-bold uppercase truncate ${
                        isActive
                          ? 'text-[#8355F7] dark:text-[#D8FF63]'
                          : 'text-[#191818] dark:text-white'
                      }`}
                    >
                      {project.name}
                    </h5>
                    <p className="text-[10px] font-mono text-gray-500 dark:text-gray-400 truncate">
                      {project.domain.split(' ')[0]}
                    </p>
                  </div>

                  {/* Active Indicator Bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activeDockIndicator"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-[#8355F7] dark:bg-[#D8FF63]"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
