import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles, Layers, Shield, Terminal, Eye, Cpu, Activity } from 'lucide-react';
import { Project } from '../data/projects';
import { soundManager } from '../utils/sound';

interface HeroSpatialClusterProps {
  onSelectProject: (p: Project) => void;
  projects: Project[];
}

export const HeroSpatialCluster: React.FC<HeroSpatialClusterProps> = ({ onSelectProject, projects }) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Mouse parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Subtle 3D perspective rotation for the entire cluster
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);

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
    setHoveredCard(null);
  };

  // Find the flagship projects to feature in the spatial cluster
  const mimir = projects.find((p) => p.id === 'mimir') || projects[0];
  const repolens = projects.find((p) => p.id === 'repolens') || projects[1];
  const campusgate = projects.find((p) => p.id === 'campusgate') || projects[3];
  const algofight = projects.find((p) => p.id === 'algofight') || projects[2];
  const aetheros = projects.find((p) => p.id === 'aetheros') || projects[5];
  const cbct = projects.find((p) => p.id === 'cbct') || projects[4];

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[540px] sm:h-[620px] flex items-center justify-center select-none perspective-1000 overflow-visible"
    >
      {/* Background Spatial Orbital Glow Rings */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40 dark:opacity-60 overflow-visible"
        viewBox="0 0 600 600"
        fill="none"
      >
        <defs>
          <linearGradient id="orbitalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8355F7" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#D8FF63" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Outer Orbit Ellipse */}
        <ellipse
          cx="300"
          cy="300"
          rx="270"
          ry="170"
          stroke="url(#orbitalGrad)"
          strokeWidth="1.5"
          strokeDasharray="8 6"
          className="animate-spin"
          style={{ animationDuration: '60s', transformOrigin: '300px 300px' }}
        />

        {/* Middle Orbit Ellipse */}
        <ellipse
          cx="300"
          cy="300"
          rx="210"
          ry="130"
          stroke="rgba(131,85,247,0.3)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Inner Aura Ellipse */}
        <ellipse
          cx="300"
          cy="300"
          rx="140"
          ry="90"
          stroke="rgba(216,255,99,0.3)"
          strokeWidth="1"
        />

        {/* Orbiting Satellite Node 1 */}
        <circle cx="120" cy="220" r="4" fill="#D8FF63" filter="drop-shadow(0 0 6px #D8FF63)" />
        {/* Orbiting Satellite Node 2 */}
        <circle cx="480" cy="380" r="4.5" fill="#8355F7" filter="drop-shadow(0 0 8px #8355F7)" />
      </svg>

      {/* Radial Depth Light Flare */}
      <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-purple-600/25 via-cyan-500/15 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* 3D Dynamic Spatial Tilt Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* 1. FRONT & CENTER HERO CARD: MIMIR */}
        <motion.div
          animate={{
            y: hoveredCard === 'mimir' ? -12 : [0, -8, 0],
            rotateZ: hoveredCard === 'mimir' ? 0 : -2,
          }}
          transition={{
            y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
            rotateZ: { duration: 0.3 },
          }}
          onClick={() => {
            soundManager.playClick();
            onSelectProject(mimir);
          }}
          onMouseEnter={() => setHoveredCard('mimir')}
          onMouseLeave={() => setHoveredCard(null)}
          className="absolute z-30 cursor-pointer w-[240px] sm:w-[270px] rounded-3xl p-5 bg-[#0F081D]/90 backdrop-blur-xl border-2 border-purple-500/40 shadow-[0_20px_50px_rgba(131,85,247,0.35)] hover:shadow-[0_25px_60px_rgba(216,255,99,0.4)] transition-all duration-300 group overflow-hidden"
          style={{
            transform: 'translateZ(60px)',
          }}
        >
          {/* Cybernetic Corner Reticles */}
          <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#C084FC] opacity-70 group-hover:opacity-100 group-hover:border-[#D8FF63] transition-colors pointer-events-none z-20" />
          <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#C084FC] opacity-70 group-hover:opacity-100 group-hover:border-[#D8FF63] transition-colors pointer-events-none z-20" />
          <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#C084FC] opacity-70 group-hover:opacity-100 group-hover:border-[#D8FF63] transition-colors pointer-events-none z-20" />
          <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#C084FC] opacity-70 group-hover:opacity-100 group-hover:border-[#D8FF63] transition-colors pointer-events-none z-20" />

          {/* Card Holographic Artwork Header */}
          <div className="relative h-32 w-full rounded-2xl overflow-hidden mb-3 bg-gradient-to-b from-purple-900/40 to-black/80 flex items-center justify-center border border-purple-500/20">
            <div className="absolute inset-0 bg-[radial-gradient(#C084FC_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
            <svg viewBox="0 0 100 100" className="w-20 h-20 text-purple-400 group-hover:scale-110 transition-transform duration-500">
              <circle cx="50" cy="50" r="30" fill="none" stroke="#C084FC" strokeWidth="2" strokeDasharray="4 2" />
              <circle cx="50" cy="50" r="14" fill="#8355F7" />
              <circle cx="50" cy="50" r="5" fill="#D8FF63" />
            </svg>
            <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#D8FF63] text-[#191818] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#D8FF63] animate-ping" />
            <span className="text-[10px] font-mono font-bold text-[#D8FF63] uppercase tracking-wider">
              AI &amp; Cognitive Engine
            </span>
          </div>

          <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-white mb-1 group-hover:text-[#D8FF63] transition-colors">
            {mimir.name}
          </h3>

          <p className="text-xs text-purple-200/80 font-mono line-clamp-2 mb-3">
            Observation-driven behavioral intelligence. Sub-18ms prompt-free context retention.
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-mono text-gray-400">
            <span>Origin 2025</span>
            <span className="text-[#D8FF63] font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
              Explore ➔
            </span>
          </div>
        </motion.div>

        {/* 2. TOP-LEFT CARD: REPOLENS */}
        <motion.div
          animate={{
            y: hoveredCard === 'repolens' ? -10 : [0, 8, 0],
            rotateZ: hoveredCard === 'repolens' ? -6 : -8,
          }}
          transition={{
            y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
            rotateZ: { duration: 0.3 },
          }}
          onClick={() => {
            soundManager.playClick();
            onSelectProject(repolens);
          }}
          onMouseEnter={() => setHoveredCard('repolens')}
          onMouseLeave={() => setHoveredCard(null)}
          className="absolute z-20 -top-8 -left-4 sm:-top-12 sm:left-4 cursor-pointer w-[190px] sm:w-[220px] rounded-2xl p-4 bg-[#06101C]/90 backdrop-blur-md border border-cyan-500/30 shadow-[0_15px_35px_rgba(6,182,212,0.25)] hover:shadow-[0_20px_45px_rgba(6,182,212,0.45)] transition-all group"
          style={{
            transform: 'translateZ(35px)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
              &lt;/&gt; AST Cartography
            </span>
            <span className="text-[10px] text-gray-400">2026</span>
          </div>
          <h4 className="font-headline text-lg font-bold uppercase text-white group-hover:text-cyan-400 transition-colors">
            {repolens.name}
          </h4>
          <p className="text-[11px] text-cyan-200/70 font-mono line-clamp-2 mt-1">
            Architecture intelligence &amp; dependency DAG for codebases.
          </p>
        </motion.div>

        {/* 3. TOP-RIGHT CARD: CAMPUSGATE */}
        <motion.div
          animate={{
            y: hoveredCard === 'campusgate' ? -10 : [0, -7, 0],
            rotateZ: hoveredCard === 'campusgate' ? 6 : 7,
          }}
          transition={{
            y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1 },
            rotateZ: { duration: 0.3 },
          }}
          onClick={() => {
            soundManager.playClick();
            onSelectProject(campusgate);
          }}
          onMouseEnter={() => setHoveredCard('campusgate')}
          onMouseLeave={() => setHoveredCard(null)}
          className="absolute z-20 -top-6 -right-4 sm:-top-10 sm:right-4 cursor-pointer w-[190px] sm:w-[220px] rounded-2xl p-4 bg-[#091512]/90 backdrop-blur-md border border-emerald-500/30 shadow-[0_15px_35px_rgba(16,185,129,0.25)] hover:shadow-[0_20px_45px_rgba(16,185,129,0.45)] transition-all group"
          style={{
            transform: 'translateZ(40px)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
              ✦ Edge YOLOv8
            </span>
            <span className="text-[10px] text-gray-400">2025</span>
          </div>
          <h4 className="font-headline text-lg font-bold uppercase text-white group-hover:text-emerald-400 transition-colors">
            {campusgate.name}
          </h4>
          <p className="text-[11px] text-emerald-200/70 font-mono line-clamp-2 mt-1">
            Multi-camera vehicle identification &amp; barrier automation.
          </p>
        </motion.div>

        {/* 4. BOTTOM-LEFT CARD: ALGOFIGHT */}
        <motion.div
          animate={{
            y: hoveredCard === 'algofight' ? -10 : [0, 9, 0],
            rotateZ: hoveredCard === 'algofight' ? -4 : -5,
          }}
          transition={{
            y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
            rotateZ: { duration: 0.3 },
          }}
          onClick={() => {
            soundManager.playClick();
            onSelectProject(algofight);
          }}
          onMouseEnter={() => setHoveredCard('algofight')}
          onMouseLeave={() => setHoveredCard(null)}
          className="absolute z-25 bottom-2 -left-2 sm:bottom-6 sm:left-8 cursor-pointer w-[190px] sm:w-[220px] rounded-2xl p-4 bg-[#140A12]/90 backdrop-blur-md border border-rose-500/30 shadow-[0_15px_35px_rgba(244,63,94,0.25)] hover:shadow-[0_20px_45px_rgba(244,63,94,0.45)] transition-all group"
          style={{
            transform: 'translateZ(45px)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono text-rose-400 font-bold uppercase tracking-wider">
              &lt; 1 v 1 &gt; Duel
            </span>
            <span className="text-[10px] text-gray-400">Sub-12ms</span>
          </div>
          <h4 className="font-headline text-lg font-bold uppercase text-white group-hover:text-rose-400 transition-colors">
            {algofight.name}
          </h4>
          <p className="text-[11px] text-rose-200/70 font-mono line-clamp-2 mt-1">
            Competitive coding duel arena with isolated Docker sandboxes.
          </p>
        </motion.div>

        {/* 5. RIGHT CARD: AETHEROS */}
        <motion.div
          animate={{
            y: hoveredCard === 'aetheros' ? -10 : [0, -6, 0],
            rotateZ: hoveredCard === 'aetheros' ? 4 : 5,
          }}
          transition={{
            y: { duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 2 },
            rotateZ: { duration: 0.3 },
          }}
          onClick={() => {
            soundManager.playClick();
            onSelectProject(aetheros);
          }}
          onMouseEnter={() => setHoveredCard('aetheros')}
          onMouseLeave={() => setHoveredCard(null)}
          className="absolute z-20 top-28 -right-2 sm:top-24 sm:right-6 cursor-pointer w-[180px] sm:w-[210px] rounded-2xl p-4 bg-[#080D1A]/90 backdrop-blur-md border border-blue-500/30 shadow-[0_15px_35px_rgba(59,130,246,0.25)] hover:shadow-[0_20px_45px_rgba(59,130,246,0.45)] transition-all group"
          style={{
            transform: 'translateZ(30px)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono text-blue-400 font-bold uppercase tracking-wider">
              ✦ Raft Chaos
            </span>
            <span className="text-[10px] text-gray-400">2026</span>
          </div>
          <h4 className="font-headline text-lg font-bold uppercase text-white group-hover:text-blue-400 transition-colors">
            {aetheros.name}
          </h4>
          <p className="text-[11px] text-blue-200/70 font-mono line-clamp-2 mt-1">
            Microservice topology modeling &amp; split-brain chaos simulator.
          </p>
        </motion.div>

        {/* 6. BOTTOM-RIGHT CARD: CBCT */}
        <motion.div
          animate={{
            y: hoveredCard === 'cbct' ? -10 : [0, 8, 0],
            rotateZ: hoveredCard === 'cbct' ? 3 : 4,
          }}
          transition={{
            y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 2.3 },
            rotateZ: { duration: 0.3 },
          }}
          onClick={() => {
            soundManager.playClick();
            onSelectProject(cbct);
          }}
          onMouseEnter={() => setHoveredCard('cbct')}
          onMouseLeave={() => setHoveredCard(null)}
          className="absolute z-25 bottom-0 right-2 sm:bottom-4 sm:right-12 cursor-pointer w-[180px] sm:w-[210px] rounded-2xl p-4 bg-[#0E071C]/90 backdrop-blur-md border border-fuchsia-500/30 shadow-[0_15px_35px_rgba(192,132,252,0.25)] hover:shadow-[0_20px_45px_rgba(192,132,252,0.45)] transition-all group"
          style={{
            transform: 'translateZ(38px)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono text-fuchsia-400 font-bold uppercase tracking-wider">
              ✦ 3D WebGL
            </span>
            <span className="text-[10px] text-gray-400">60 FPS</span>
          </div>
          <h4 className="font-headline text-lg font-bold uppercase text-white group-hover:text-fuchsia-400 transition-colors">
            {cbct.name}
          </h4>
          <p className="text-[11px] text-fuchsia-200/70 font-mono line-clamp-2 mt-1">
            Topographical 3D codebase visualizer for 50,000+ AST nodes.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

