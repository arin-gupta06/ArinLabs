import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Terminal,
  Activity,
  Code2,
  Scan,
  Compass,
  Swords,
  ArrowUpRight
} from 'lucide-react';
import { Project } from '../data/projects';
import { CardArtwork } from './CardArtwork';
import { InflatedStar3D, VoxelCoin3D } from './Floating3DAssets';
import { soundManager } from '../utils/sound';

interface HeroSectionProps {
  onSelectProject: (p: Project) => void;
  onExploreProjects: () => void;
  onOpenTerminal: () => void;
  featuredProject: Project;
  allProjects: Project[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectProject,
  onExploreProjects,
  onOpenTerminal,
  featuredProject,
  allProjects,
}) => {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  // Parallax motion tracking across the entire hero section
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 100 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // 3D perspective rotation for the fanned deck
  const deckRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [8, -8]);
  const deckRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-10, 10]);
  const deckTranslateX = useTransform(smoothMouseX, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredCardId(null);
  };

  // 5 Flagship projects chosen for the hero fanned arc
  const cbct = allProjects.find((p) => p.id === 'cbct') || allProjects[4];
  const mimir = allProjects.find((p) => p.id === 'mimir') || allProjects[0];
  const repolens = allProjects.find((p) => p.id === 'repolens') || allProjects[1];
  const algofight = allProjects.find((p) => p.id === 'algofight') || allProjects[2];
  const campusgate = allProjects.find((p) => p.id === 'campusgate') || allProjects[3];

  const fannedCards = [
    {
      project: cbct,
      baseRotate: -12,
      baseY: 22,
      accentBorder: 'border border-white/10 dark:border-white/15',
      badgeBg: 'bg-[#191818] text-white border border-white/20',
      badgeIcon: Compass,
      glowColor: 'rgba(56, 189, 248, 0.35)',
      tag: '3D AST'
    },
    {
      project: mimir,
      baseRotate: -6,
      baseY: 8,
      accentBorder: 'border-2 border-[#8355F7] shadow-[0_12px_30px_rgba(131,85,247,0.35)]',
      badgeBg: 'bg-[#8355F7] text-white',
      badgeIcon: Activity,
      glowColor: 'rgba(131, 85, 247, 0.45)',
      tag: 'AI ENGINE'
    },
    {
      project: repolens,
      baseRotate: 1,
      baseY: 0,
      accentBorder: 'border-2 border-white/25 dark:border-white/30 shadow-[0_15px_35px_rgba(0,0,0,0.6)]',
      badgeBg: 'bg-[#191818] text-[#D8FF63] border border-[#D8FF63]/30',
      badgeIcon: Code2,
      glowColor: 'rgba(216, 255, 99, 0.4)',
      tag: 'FLAGSHIP'
    },
    {
      project: algofight,
      baseRotate: 7,
      baseY: 10,
      accentBorder: 'border-2 border-[#D8FF63] shadow-[0_12px_30px_rgba(216,255,99,0.35)]',
      badgeBg: 'bg-[#D8FF63] text-[#191818]',
      badgeIcon: Swords,
      glowColor: 'rgba(216, 255, 99, 0.45)',
      tag: 'CRUCIBLE'
    },
    {
      project: campusgate,
      baseRotate: 13,
      baseY: 26,
      accentBorder: 'border border-white/10 dark:border-white/15',
      badgeBg: 'bg-[#191818] text-white border border-white/20',
      badgeIcon: Scan,
      glowColor: 'rgba(245, 158, 11, 0.35)',
      tag: 'EDGE CV'
    },
  ];

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-24 sm:pt-32 pb-4 overflow-hidden select-none bg-[#F3F3F3] dark:bg-[#141414] transition-colors duration-300"
    >
      {/* Background Subtle Dot Matrix Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#8355F7_1px,transparent_1px)] dark:bg-[radial-gradient(#D8FF63_0.6px,transparent_1px)] [background-size:40px_40px] opacity-[0.06] pointer-events-none" />

      {/* Ambient Radial Spotlight following cursor */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full pointer-events-none blur-3xl opacity-20 -z-10"
        style={{
          background: 'radial-gradient(circle, #8355F7 0%, #D8FF63 40%, transparent 70%)',
          x: useTransform(smoothMouseX, [-0.5, 0.5], [-160, 160]),
          y: useTransform(smoothMouseY, [-0.5, 0.5], [-120, 120]),
          top: '12%',
          left: '26%',
        }}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Top FLST Editorial Sub-Nav / Ticker Strip */}
        <div className="w-full flex items-center justify-between text-xs font-mono mb-8 sm:mb-10 px-2 text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
            <span className="font-bold uppercase tracking-wider text-[#191818] dark:text-white">
              ARIN LABS // SYSTEM ARCHIVE
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8355F7] dark:bg-[#D8FF63]" />
            <span className="uppercase tracking-wider">
              28 DISCRETE SYSTEMS · LIVE RUNTIME
            </span>
          </div>
        </div>

        {/* ================================================================= */}
        {/* MONUMENTAL CENTERED FLST HEADLINE WITH FLOATING 3D INFLATABLES   */}
        {/* ================================================================= */}
        <div className="relative text-center max-w-6xl mx-auto flex flex-col items-center justify-center">
          
          {/* Line 1: DESIGN, TECH AND (flanked by 3D Inflated Star & 3D Voxel Coin) */}
          <div className="relative flex items-center justify-center gap-2 sm:gap-4 md:gap-5 flex-wrap">
            {/* 3D Inflated Lilac Star (Left) */}
            <div className="relative -mr-2 sm:-mr-4 -mt-2 sm:-mt-4 z-20 shrink-0">
              <InflatedStar3D className="w-14 h-14 sm:w-18 sm:h-18 md:w-24 md:h-24" />
            </div>

            {/* Main Headline Text Part 1 */}
            <h1 className="font-headline text-5xl sm:text-7xl md:text-8xl lg:text-[104px] font-black uppercase tracking-tight text-[#191818] dark:text-white leading-[0.88] select-none">
              DESIGN, TECH AND
            </h1>

            {/* 3D Voxel Pixel Coin (Right) */}
            <div className="relative -ml-2 sm:-ml-4 -mt-2 sm:-mt-4 z-20 shrink-0">
              <VoxelCoin3D className="w-14 h-14 sm:w-18 sm:h-18 md:w-24 md:h-24" />
            </div>
          </div>

          {/* Line 2: SOME MAGIC */}
          <h1 className="font-headline text-5xl sm:text-7xl md:text-8xl lg:text-[104px] font-black uppercase tracking-tight text-[#191818] dark:text-white leading-[0.88] mt-1 sm:mt-2 select-none">
            SOME MAGIC
          </h1>

          {/* Subtitle Description */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-sans font-normal leading-relaxed">
            A dynamic engineering space documenting 28 systems: from raw inception and 36-hour hackathon crucibles to production-hardened platforms.
          </p>

          {/* =============================================================== */}
          {/* CENTERED CAPSULE ACTION PILL (EXACT FLST COMBO)                 */}
          {/* =============================================================== */}
          <div className="mt-6 sm:mt-7 flex items-center justify-center">
            <div className="p-1.5 rounded-full bg-black/80 dark:bg-[#1E1D1D]/90 backdrop-blur-xl border border-black/10 dark:border-white/15 shadow-2xl flex items-center gap-2">
              {/* Primary Lime Button with Mini Live Indicator */}
              <button
                onClick={() => {
                  soundManager.playClick();
                  onExploreProjects();
                }}
                className="group px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#D8FF63] text-[#191818] font-headline uppercase font-bold text-xs sm:text-sm tracking-wider flex items-center gap-2.5 shadow-md hover:bg-[#CBFF00] hover:scale-105 transition-all cursor-pointer"
              >
                {/* Mini Live Signal Equalizer */}
                <div className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 bg-[#191818] rounded-full animate-eq-1" />
                  <span className="w-0.5 bg-[#191818] rounded-full animate-eq-2" />
                  <span className="w-0.5 bg-[#191818] rounded-full animate-eq-3" />
                </div>
                <span>EXPLORE ARCHIVE</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary Transparent/Glass Terminal Button */}
              <button
                onClick={() => {
                  soundManager.playClick();
                  onOpenTerminal();
                }}
                className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-headline uppercase font-bold text-xs sm:text-sm tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-[#D8FF63]" />
                <span>LAUNCH TERMINAL</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* COMPACT & DYNAMIC LIVING HERO CARDS ARC (FLST SLEEK SCALE)        */}
        {/* Scaled down, continuous living breathing wave animation          */}
        {/* ================================================================= */}
        <motion.div
          style={{
            rotateX: deckRotateX,
            rotateY: deckRotateY,
            x: deckTranslateX,
            transformStyle: 'preserve-3d',
            perspective: 1000,
          }}
          className="w-full mt-8 sm:mt-12 pt-2 pb-0 relative overflow-visible flex items-end justify-center min-h-[260px] sm:min-h-[310px] md:min-h-[340px]"
        >
          {/* Horizontal Fanned Cards Container with sleek tighter overlap */}
          <div className="relative w-full max-w-5xl mx-auto flex items-end justify-center -space-x-8 sm:-space-x-12 md:-space-x-14 px-4">
            {fannedCards.map(({ project, baseRotate, baseY, accentBorder, badgeBg, badgeIcon: BadgeIcon, glowColor, tag }, index) => {
              const isHovered = hoveredCardId === project.id;

              return (
                <motion.div
                  key={project.id}
                  onMouseEnter={() => {
                    soundManager.playClick();
                    setHoveredCardId(project.id);
                  }}
                  onMouseLeave={() => setHoveredCardId(null)}
                  onClick={() => {
                    soundManager.playClick();
                    onSelectProject(project);
                  }}
                  // Living continuous wave floating animation when not hovered
                  animate={
                    isHovered
                      ? {
                          rotate: 0,
                          y: -28,
                          scale: 1.12,
                          zIndex: 60,
                        }
                      : {
                          rotate: [baseRotate - 1.2, baseRotate + 1.2, baseRotate - 1.2],
                          y: [baseY, baseY - 8, baseY],
                          scale: 1,
                          zIndex: index + 10,
                        }
                  }
                  transition={
                    isHovered
                      ? { type: 'spring', stiffness: 350, damping: 20 }
                      : {
                          rotate: { duration: 4.5 + index * 0.4, repeat: Infinity, ease: 'easeInOut' },
                          y: { duration: 3.5 + index * 0.3, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                  // Compact sleek trading-card scale: w-[160px] to w-[215px], h-[225px] to h-[290px]
                  className={`relative w-[155px] sm:w-[185px] md:w-[210px] lg:w-[220px] h-[225px] sm:h-[265px] md:h-[290px] shrink-0 rounded-[22px] sm:rounded-[28px] p-3 sm:p-4 bg-[#0C0E14] text-white ${accentBorder} cursor-pointer group shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col justify-between`}
                  style={{
                    boxShadow: isHovered
                      ? `0 25px 50px -10px ${glowColor}, 0 0 35px ${glowColor}`
                      : '0 15px 30px rgba(0,0,0,0.45)',
                  }}
                >
                  {/* Subtle Light Glint Sweeping Across Border */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

                  {/* Top Header Inside Card: Icon Badge + Project Tag */}
                  <div className="flex items-center justify-between z-20">
                    {/* Compact Iconic Badge */}
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shadow-md font-bold text-xs ${badgeBg}`}>
                      <BadgeIcon className="w-4 h-4 stroke-[2.2]" />
                    </div>

                    {/* Tag pill */}
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-white/10 text-white backdrop-blur-md uppercase tracking-wider">
                      {tag}
                    </span>
                  </div>

                  {/* Compact Card Center Artwork Visual (Animated) */}
                  <div className="relative my-auto w-full h-[115px] sm:h-[135px] md:h-[150px] rounded-xl overflow-hidden bg-black/40 flex items-center justify-center">
                    <CardArtwork
                      type={project.cardArtworkType}
                      name={project.name}
                      className="w-full h-full group-hover:scale-110 transition-transform duration-500 ease-out"
                    />

                    {/* Hover Glow Light Beam */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {/* Quick Expand Arrow Pill */}
                    <div className="absolute bottom-2 right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#D8FF63] text-[#191818] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md group-hover:scale-110">
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                  </div>

                  {/* Card Footer: Name & Domain */}
                  <div className="z-20 pt-1.5 border-t border-white/10">
                    <div className="text-[9px] font-mono text-[#D8FF63] uppercase tracking-wider font-bold truncate">
                      {project.domain.split(' ')[0]}
                    </div>
                    <div className="font-headline text-base sm:text-lg md:text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#D8FF63] transition-colors truncate">
                      {project.name}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Subtle Bottom Instruction Indicator */}
        <div className="w-full flex items-center justify-center pt-2 pb-2 text-[10px] font-mono text-gray-400">
          <span>✦ Hover to inspect · Click any card to launch 5-chapter journey</span>
        </div>
      </div>
    </section>
  );
};
