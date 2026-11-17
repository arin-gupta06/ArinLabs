import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Star,
  GitCommit,
  Search,
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Activity
} from 'lucide-react';
import { Project } from '../data/projects';
import { CardArtwork } from './CardArtwork';
import { soundManager } from '../utils/sound';

interface UnifiedProjectSpaceProps {
  projects: Project[];
  onSelectProject: (p: Project) => void;
}

interface CategoryDefinition {
  id: string;
  number: string;
  shortName: string;
  name: string;
  breadcrumb: string;
  title: string;
  description: string;
  stack: string;
  ux: string;
  deploy: string;
  accent: string;
  cardBg: string;
  stageBg: string;
  flankBg: string;
  flankHover: string;
  innerCardBg: string;
}

const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'AI & Observability',
    number: '01',
    shortName: 'MULTI-AGENT AI',
    name: 'AI & Observability',
    breadcrumb: '01 · INFERENCE & TELEMETRY',
    title: 'Behavioral AI & Micro-Workflows',
    description: 'Zero-prompt inference engines predicting developer workflows via trace telemetry.',
    stack: 'Python, FastAPI, PyTorch, Redis',
    ux: 'Sub-18ms Inference',
    deploy: 'Local On-Device + Vector Store',
    accent: '#8355F7',
    cardBg: 'from-[#120B24] via-[#1B1036] to-[#0E081D]',
    stageBg: '#0E081C',
    flankBg: '#150D29',
    flankHover: '#20133D',
    innerCardBg: '#1A1032',
  },
  {
    id: 'Distributed & Platforms',
    number: '02',
    shortName: 'DISTRIBUTED BACKEND',
    name: 'Distributed & Platforms',
    breadcrumb: '02 · DISTRIBUTED & EXECUTION',
    title: 'Real-Time Arenas & Sandboxes',
    description: 'High-throughput code execution sandboxes with sub-millisecond leaderboard sync.',
    stack: 'Node.js, TypeScript, WebSockets, Docker, Redis',
    ux: 'Sub-12ms Desync Engine',
    deploy: 'Kubernetes, AWS ECS, Vercel',
    accent: '#D8FF63',
    cardBg: 'from-[#141A0B] via-[#1F2710] to-[#0D1206]',
    stageBg: '#0F1507',
    flankBg: '#161E0A',
    flankHover: '#222E10',
    innerCardBg: '#19220C',
  },
  {
    id: 'Developer Tools & AST',
    number: '03',
    shortName: 'SECURITY & DEVTOOLS',
    name: 'Developer Tools & AST',
    breadcrumb: '03 · AST & KNOWLEDGE GRAPHS',
    title: 'Codebase Cartography & AST Graphs',
    description: 'Multi-language AST visitor pipelines and 3D WebGL topography diagnosing architectural debt.',
    stack: 'TypeScript, Python, WebGL/Three.js, D3.js',
    ux: 'Web Worker Force Physics',
    deploy: 'Vercel, GitHub Actions Bot',
    accent: '#06B6D4',
    cardBg: 'from-[#071822] via-[#0B2535] to-[#041018]',
    stageBg: '#05131C',
    flankBg: '#091E2B',
    flankHover: '#0F2E42',
    innerCardBg: '#0D2230',
  },
  {
    id: 'Computer Vision & Edge',
    number: '04',
    shortName: 'COMPUTER VISION',
    name: 'Computer Vision & Edge',
    breadcrumb: '04 · VISION & EDGE SENSING',
    title: 'Edge Surveillance & Access Systems',
    description: 'Real-time RTSP camera vision pipelines with license plate OCR and barrier access control.',
    stack: 'Python, OpenCV, YOLOv8, EasyOCR, FastAPI',
    ux: 'Sub-80ms Ingestion',
    deploy: 'Edge Jetson / Linux Gateway',
    accent: '#F59E0B',
    cardBg: 'from-[#201206] via-[#2F1B09] to-[#150B03]',
    stageBg: '#180E05',
    flankBg: '#241407',
    flankHover: '#361E0A',
    innerCardBg: '#271708',
  },
  {
    id: 'Civic Tech & EdTech',
    number: '05',
    shortName: 'CIVIC & EDTECH',
    name: 'Civic Tech & EdTech',
    breadcrumb: '05 · CIVIC & ADAPTIVE HUBS',
    title: 'Public RTI & Learning Platforms',
    description: 'Statutory RTI application synthesis, contextual grievance drafting, and AI readiness hubs.',
    stack: 'Next.js, FastAPI, NLP Orchestration, Vector Search',
    ux: 'Legal Schema Synthesis',
    deploy: 'Vercel, Cloud Run',
    accent: '#EC4899',
    cardBg: 'from-[#210916] via-[#320D22] to-[#16050E]',
    stageBg: '#1A0712',
    flankBg: '#260B1B',
    flankHover: '#381028',
    innerCardBg: '#2A0C1E',
  },
  {
    id: 'Hackathon Victors',
    number: '06',
    shortName: 'HACKATHON VICTORS',
    name: 'Hackathon Victors',
    breadcrumb: '06 · RAPID CRUCIBLE PROTOTYPES',
    title: 'Hackathon Victors & Fast Pivots',
    description: 'Systems designed and hardened under 36-hour hackathon crucibles and rapid architectural pivots.',
    stack: 'Kotlin, TypeScript, React, REST, Supabase',
    ux: 'Rapid Prototype Hardening',
    deploy: 'Netlify, Vercel, Supabase Cloud',
    accent: '#10B981',
    cardBg: 'from-[#071B13] via-[#0C2A1E] to-[#04120D]',
    stageBg: '#061610',
    flankBg: '#0A2017',
    flankHover: '#0E3123',
    innerCardBg: '#0C271C',
  },
  {
    id: 'Foundational Systems',
    number: '07',
    shortName: 'FOUNDATIONAL SYSTEMS',
    name: 'Foundational Systems',
    breadcrumb: '07 · CLOUD KERNELS & MESH',
    title: 'Micro-Kernels & System Topologies',
    description: 'Event-sourced service meshes, resilient automated failover protocols, and kernel experiments.',
    stack: 'TypeScript, Go, Docker, Microservices',
    ux: 'Decentralized Heartbeat',
    deploy: 'Docker Swarm, Linux',
    accent: '#6366F1',
    cardBg: 'from-[#0C0F27] via-[#12173B] to-[#080A1A]',
    stageBg: '#090C20',
    flankBg: '#0E1332',
    flankHover: '#161D4C',
    innerCardBg: '#13193E',
  },
];

const RELATABLE_PHOTOS: Record<string, string> = {
  'AI & Observability': 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
  'Distributed & Platforms': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
  'Developer Tools & AST': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
  'Computer Vision & Edge': 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=800&q=80',
  'Civic Tech & EdTech': 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
  'Hackathon Victors': 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  'Foundational Systems': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
  default: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
};

const CATEGORY_AUTO_CYCLE_MS = 6500;

export const UnifiedProjectSpace: React.FC<UnifiedProjectSpaceProps> = ({ projects, onSelectProject }) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [isAutoCycling, setIsAutoCycling] = useState<boolean>(true);
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [cycleProgress, setCycleProgress] = useState<number>(0);
  const [activeRevealedCardIndex, setActiveRevealedCardIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const elapsedMsRef = useRef<number>(0);
  const innerTrackRef = useRef<HTMLDivElement>(null);
  const activeCategory = CATEGORIES[activeCategoryIndex];

  // Group all 28 projects by category
  const projectsByCategory = useMemo(() => {
    const map: Record<string, Project[]> = {};
    CATEGORIES.forEach((cat) => {
      map[cat.id] = projects.filter((p) => p.category === cat.id);
    });
    return map;
  }, [projects]);

  // Current category's projects
  const categoryProjects = useMemo(() => {
    const list = projectsByCategory[activeCategory.id] || [];
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase().trim();
    return list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.theSystem.technologies.some((t) => t.toLowerCase().includes(q))
    );
  }, [projectsByCategory, activeCategory.id, searchQuery]);

  // Live dynamic system spotlight for the parent card header
  const highlightedProject = useMemo(() => {
    return (
      categoryProjects.find((p) => p.id === hoveredProjectId) ||
      categoryProjects[activeRevealedCardIndex] ||
      categoryProjects[0]
    );
  }, [categoryProjects, hoveredProjectId, activeRevealedCardIndex]);

  // =========================================================================
  // HANDS-FREE AUTOMATIC LIVING SHIFT TIMER
  // Animates continuously until cursor hovers the category card boundary.
  // Once the cursor leaves the card boundary, the animation smoothly resumes!
  // =========================================================================
  useEffect(() => {
    if (!isAutoCycling || isCardHovered) return;

    const tickMs = 40;
    const interval = setInterval(() => {
      elapsedMsRef.current += tickMs;
      const progress = Math.min(elapsedMsRef.current / CATEGORY_AUTO_CYCLE_MS, 1);
      setCycleProgress(progress);

      if (elapsedMsRef.current >= CATEGORY_AUTO_CYCLE_MS) {
        elapsedMsRef.current = 0;
        setSlideDirection(1);
        setActiveCategoryIndex((prev) => (prev + 1) % CATEGORIES.length);
        setCycleProgress(0);
        setActiveRevealedCardIndex(0);
        soundManager.playShift();
      }
    }, tickMs);

    return () => clearInterval(interval);
  }, [isAutoCycling, isCardHovered]);

  // Inner card focus rotation (Smooth hands-free reveal)
  // Also stays animated until cursor hovers the card boundary; resumes on leave
  useEffect(() => {
    if (!isAutoCycling || isCardHovered || categoryProjects.length <= 1) return;

    const cardRevealInterval = setInterval(() => {
      setActiveRevealedCardIndex((prev) => (prev + 1) % categoryProjects.length);
    }, 2800);

    return () => clearInterval(cardRevealInterval);
  }, [isAutoCycling, isCardHovered, categoryProjects.length]);

  // Auto-scroll the inner track to smoothly center the actively revealed card
  useEffect(() => {
    if (!innerTrackRef.current) return;
    const cards = innerTrackRef.current.children;
    if (cards && cards[activeRevealedCardIndex]) {
      const cardEl = cards[activeRevealedCardIndex] as HTMLElement;
      innerTrackRef.current.scrollTo({
        left: cardEl.offsetLeft - 24,
        behavior: 'smooth',
      });
    }
  }, [activeRevealedCardIndex]);

  const handleSelectCategory = (newIndex: number) => {
    soundManager.playShift();
    elapsedMsRef.current = 0;
    setSlideDirection(newIndex > activeCategoryIndex ? 1 : -1);
    setActiveCategoryIndex(newIndex);
    setCycleProgress(0);
    setActiveRevealedCardIndex(0);
    setHoveredProjectId(null);
  };

  const handleNextCategory = () => {
    soundManager.playShift();
    elapsedMsRef.current = 0;
    setSlideDirection(1);
    setActiveCategoryIndex((prev) => (prev + 1) % CATEGORIES.length);
    setCycleProgress(0);
    setActiveRevealedCardIndex(0);
  };

  const handlePrevCategory = () => {
    soundManager.playShift();
    elapsedMsRef.current = 0;
    setSlideDirection(-1);
    setActiveCategoryIndex((prev) => (prev - 1 + CATEGORIES.length) % CATEGORIES.length);
    setCycleProgress(0);
    setActiveRevealedCardIndex(0);
  };

  const toggleAutoShift = () => {
    soundManager.playClick();
    setIsAutoCycling((prev) => !prev);
  };

  const leftCategories = CATEGORIES.slice(0, activeCategoryIndex);
  const rightCategories = CATEGORIES.slice(activeCategoryIndex + 1);

  return (
    <section
      id="project-space"
      className="py-12 sm:py-16 relative overflow-hidden bg-[#F3F3F3] dark:bg-[#141414] transition-colors duration-300"
    >
      {/* Background Subtle Dot Matrix */}
      <div className="absolute inset-0 bg-[radial-gradient(#8355F7_1px,transparent_1px)] dark:bg-[radial-gradient(#D8FF63_0.6px,transparent_1px)] [background-size:40px_40px] opacity-[0.05] pointer-events-none" />

      {/* MATCH MAX-W-7XL FROM LIFECYCLE PARADIGM FOR EXACT PROPORTIONS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Master Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#8355F7] dark:text-[#D8FF63]">
              <span className={`w-2 h-2 rounded-full ${isCardHovered ? 'bg-amber-400' : 'bg-[#10B981] animate-ping'}`} />
              <span>[ 02 · LIVING CATEGORY ACCORDION ]</span>
            </div>
            <h2 className="font-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-[#191818] dark:text-white leading-[0.92]">
              PROJECT CHRONICLES
            </h2>
          </div>

          {/* Living Flight Controls & Search */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Auto-Shift Status Pill */}
            <button
              onClick={toggleAutoShift}
              className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm cursor-pointer border ${
                isAutoCycling
                  ? 'bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] border-black/10 dark:border-white/10'
                  : 'bg-white dark:bg-[#1E1D1D] text-gray-600 dark:text-gray-300 border-black/10 dark:border-white/10'
              }`}
              title={isAutoCycling ? 'Pause auto-shift' : 'Resume auto-shift'}
            >
              {isAutoCycling ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isAutoCycling ? (isCardHovered ? 'Paused on Hover' : 'Shift Live') : 'Paused'}</span>
            </button>

            {/* Next/Prev Buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrevCategory}
                className="w-8 h-8 rounded-full bg-white dark:bg-[#1E1D1D] hover:bg-[#191818] hover:text-white dark:hover:bg-[#D8FF63] dark:hover:text-[#191818] border border-black/10 dark:border-white/10 flex items-center justify-center transition-all cursor-pointer shadow-sm"
                title="Prev Category"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextCategory}
                className="w-8 h-8 rounded-full bg-white dark:bg-[#1E1D1D] hover:bg-[#191818] hover:text-white dark:hover:bg-[#D8FF63] dark:hover:text-[#191818] border border-black/10 dark:border-white/10 flex items-center justify-center transition-all cursor-pointer shadow-sm"
                title="Next Category"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Compact Search */}
            <div className="relative w-44 sm:w-56">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Search className="w-3.5 h-3.5" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search systems..."
                className="w-full pl-8 pr-6 py-1.5 rounded-full bg-white dark:bg-[#1E1D1D] border border-black/10 dark:border-white/10 text-[#191818] dark:text-white placeholder-gray-400 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#8355F7] dark:focus:ring-[#D8FF63]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-gray-400 hover:text-black dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* EXACT CARD SIZE & PROPORTIONS WITH CATEGORY-SPECIFIC THEMES     */}
        {/* Each category has its own distinct background color & accent    */}
        {/* rounded-[32px] sm:rounded-[36px], height lg:h-[530px]           */}
        {/* Pauses only on cursor hover & resumes immediately on leave!     */}
        {/* ============================================================== */}
        <div
          onMouseEnter={() => setIsCardHovered(true)}
          onMouseLeave={() => setIsCardHovered(false)}
          className={`w-full rounded-[32px] sm:rounded-[36px] bg-gradient-to-br ${activeCategory.cardBg} border border-white/15 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col lg:flex-row h-auto lg:h-[480px] relative transition-all duration-700 group`}
          style={{
            boxShadow: `0 -10px 40px -10px ${activeCategory.accent}30, 0 25px 60px rgba(0,0,0,0.7)`,
          }}
        >
          {/* Ambient Radial Accent Light inside the Card */}
          <div
            className="absolute -top-20 -right-20 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none transition-all duration-700 group-hover:opacity-40"
            style={{ backgroundColor: activeCategory.accent }}
          />

          {/* TOP NEON PROGRESS COUNTDOWN BAR */}
          <div className="absolute top-0 inset-x-0 h-1 bg-white/10 z-30">
            <motion.div
              className="h-full"
              style={{
                backgroundColor: activeCategory.accent,
                width: isAutoCycling ? `${cycleProgress * 100}%` : '100%',
                transition: 'width 0.04s linear',
              }}
            />
          </div>

          {/* MOBILE HORIZONTAL SELECTOR STRIP */}
          <div className="lg:hidden flex overflow-x-auto p-2 gap-1.5 border-b border-white/10 bg-black/40 scrollbar-none">
            {CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeCategoryIndex;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleSelectCategory(idx)}
                  className={`px-3 py-1 rounded-lg text-xs font-headline uppercase font-bold tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#110E1B] shadow-sm'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                  style={{
                    backgroundColor: isActive ? cat.accent : undefined,
                    color: isActive ? '#0A0812' : undefined,
                  }}
                >
                  <span className="opacity-50 text-[10px] font-mono">{cat.number}</span>
                  <span>{cat.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* DESKTOP ACCORDION LEFT FLANK STRIPS (BOLD & LARGE CATEGORY NAMES) */}
          {leftCategories.map((cat) => {
            const catIndex = CATEGORIES.findIndex((c) => c.id === cat.id);
            return (
              <div
                key={cat.id}
                onClick={() => handleSelectCategory(catIndex)}
                className="hidden lg:flex w-14 sm:w-16 md:w-18 shrink-0 py-5 px-1 flex-col justify-between items-center cursor-pointer border-r border-white/10 transition-colors duration-500 group/strip select-none relative"
                style={{
                  backgroundColor: cat.flankBg,
                }}
                title={`Click to shift to ${cat.name}`}
              >
                <div
                  className="absolute inset-y-0 left-0 w-1 opacity-0 group-hover/strip:opacity-100 transition-opacity"
                  style={{ backgroundColor: cat.accent }}
                />

                <div className="text-xs font-mono font-black text-gray-400 group-hover/strip:text-white transition-colors">
                  {cat.number}
                </div>

                <div className="h-full flex items-center justify-center py-2">
                  <span
                    className="font-headline text-sm sm:text-base font-black uppercase tracking-wider text-gray-300 group-hover/strip:text-white transition-colors whitespace-nowrap"
                    style={{
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                    }}
                  >
                    {cat.shortName}
                  </span>
                </div>

                <div className="text-gray-400 font-bold group-hover/strip:text-white transition-colors group-hover/strip:translate-y-0.5 transform duration-200">
                  <span className="text-xs">↓</span>
                </div>
              </div>
            );
          })}

          {/* ACTIVE EXPANDED DRAWER (COMPACT, SPACIOUS, PROPORTIONAL) */}
          <div
            className="flex-1 p-4 sm:p-6 flex flex-col justify-between overflow-hidden relative transition-colors duration-700"
            style={{
              backgroundColor: activeCategory.stageBg,
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory.id}
                initial={{
                  opacity: 0,
                  x: slideDirection * 40,
                  scale: 0.99,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  x: -slideDirection * 40,
                  scale: 0.99,
                }}
                transition={{
                  duration: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-full h-full flex flex-col justify-between overflow-hidden"
              >
                {/* 1. AIRY & SPACIOUS DRAWER HEADER */}
                <div className="pb-3 mb-2 border-b border-white/10 shrink-0">
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span
                      className="px-3 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${activeCategory.accent}20`,
                        color: activeCategory.accent,
                        border: `1px solid ${activeCategory.accent}40`,
                      }}
                    >
                      {activeCategory.breadcrumb}
                    </span>

                    <div className="flex items-center gap-2 text-[10px] font-mono">
                      <span className={`w-2 h-2 rounded-full ${isCardHovered ? 'bg-amber-400' : 'bg-[#10B981] animate-ping'}`} />
                      <span className="text-gray-400 uppercase tracking-wider">
                        {isCardHovered ? '❚❚ Paused on Hover' : '● Live Shift Active'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-headline text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white leading-tight">
                      {activeCategory.title}
                    </h3>
                    {/* Tactile Tech Stack Pills */}
                    <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-gray-400 mr-0.5">
                        STACK:
                      </span>
                      {activeCategory.stack.split(',').map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wide backdrop-blur-md transition-all duration-200 cursor-default shadow-sm border hover:scale-105 flex items-center"
                          style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.08)',
                            borderColor: `${activeCategory.accent}40`,
                            color: '#ffffff',
                          }}
                        >
                          <span
                            className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 shrink-0"
                            style={{ backgroundColor: activeCategory.accent }}
                          />
                          <span>{tech.trim()}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Category Description & Live Spotlight in Parent Card */}
                  <div className="mt-1 space-y-1">
                    <p className="text-xs text-gray-300 font-sans line-clamp-1 max-w-3xl">
                      {activeCategory.description}
                    </p>
                    {highlightedProject && (
                      <div className="flex items-center gap-2 pt-0.5 text-[11px] font-mono overflow-hidden">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse" style={{ backgroundColor: activeCategory.accent }} />
                        <span className="font-bold uppercase font-headline tracking-wider text-white shrink-0">
                          {highlightedProject.name}:
                        </span>
                        <span className="text-gray-300 font-sans truncate">
                          {highlightedProject.tagline}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. COMPACT VISUAL DECK SIZED DIRECTLY TO IMAGE & CARD NAME */}
                <div
                  ref={innerTrackRef}
                  className="flex items-center gap-4 overflow-x-auto py-2 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] my-auto"
                >
                  {categoryProjects.map((project, pIdx) => {
                    const isHovered = hoveredProjectId === project.id;
                    const isAutoRevealed = activeRevealedCardIndex === pIdx && !isCardHovered;
                    const isHighlighted = isHovered || isAutoRevealed;

                    // Compact Square & Rectangle combo sized strictly to Image & Name
                    const isRectangle = pIdx % 2 === 0;
                    const cardWidthClass = isRectangle ? 'w-[260px] sm:w-[280px] md:w-[300px]' : 'w-[190px] sm:w-[210px] md:w-[220px]';
                    const photoUrl = RELATABLE_PHOTOS[project.category] || RELATABLE_PHOTOS.default;

                    return (
                      <div
                        key={project.id}
                        onMouseEnter={() => setHoveredProjectId(project.id)}
                        onMouseLeave={() => setHoveredProjectId(null)}
                        onClick={() => {
                          soundManager.playInspect();
                          onSelectProject(project);
                        }}
                        className={`${cardWidthClass} shrink-0 rounded-2xl p-2.5 border transition-all duration-300 flex flex-col group/card shadow-lg cursor-pointer hover:scale-[1.03]`}
                        style={{
                          backgroundColor: activeCategory.innerCardBg,
                          borderColor: isHighlighted ? activeCategory.accent : 'rgba(255, 255, 255, 0.1)',
                          boxShadow: isHighlighted ? `0 0 25px -4px ${activeCategory.accent}50` : undefined,
                        }}
                      >
                        {/* Visual Image Frame */}
                        <div className="w-full h-24 sm:h-28 rounded-xl overflow-hidden relative bg-[#090710] flex items-center justify-center group/art">
                          <img
                            src={photoUrl}
                            alt={project.name}
                            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                              isHighlighted ? 'opacity-75 scale-105' : 'opacity-45'
                            }`}
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                          <div className="relative z-10 w-12 h-12 flex items-center justify-center">
                            <CardArtwork
                              type={project.cardArtworkType}
                              name={project.name}
                              className="w-full h-full"
                            />
                          </div>

                          {/* Quick Expand Button on Image */}
                          <div
                            className={`absolute bottom-2 right-2 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 shadow z-20 ${
                              isHighlighted ? 'opacity-100 scale-105' : 'opacity-0'
                            }`}
                            style={{
                              backgroundColor: activeCategory.accent,
                              color: '#0F0C18',
                            }}
                          >
                            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                        </div>

                        {/* Inner Card Name Sized Directly Below Image */}
                        <div className="pt-2 px-1 flex items-center justify-between">
                          <h4 className="font-headline text-base sm:text-lg font-bold uppercase tracking-tight text-white group-hover/card:text-[#D8FF63] transition-colors leading-tight truncate">
                            {project.name}
                          </h4>
                          <div className="flex items-center gap-1 text-[11px] font-mono text-gray-400 shrink-0 ml-2">
                            <Star className="w-3 h-3 text-amber-400 fill-current" />
                            <span>{project.stars}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 3. COMPACT FOOTER */}
                <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-gray-400 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeCategory.accent }} />
                    <span>DRAWER {activeCategory.number} OF 07 · {categoryProjects.length} Systems</span>
                  </div>
                  <div className="text-gray-400 hidden sm:flex items-center gap-1.5">
                    <Activity className={`w-3 h-3 ${isCardHovered ? 'text-amber-400' : 'text-[#10B981] animate-pulse'}`} />
                    <span>
                      {isCardHovered ? 'Paused on hover' : 'Auto-shift live'}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* DESKTOP ACCORDION RIGHT FLANK STRIPS (BOLD & LARGE CATEGORY NAMES) */}
          {rightCategories.map((cat) => {
            const catIndex = CATEGORIES.findIndex((c) => c.id === cat.id);
            return (
              <div
                key={cat.id}
                onClick={() => handleSelectCategory(catIndex)}
                className="hidden lg:flex w-14 sm:w-16 md:w-18 shrink-0 py-5 px-1 flex-col justify-between items-center cursor-pointer border-l border-white/10 transition-colors duration-500 group/strip select-none relative"
                style={{
                  backgroundColor: cat.flankBg,
                }}
                title={`Click to shift to ${cat.name}`}
              >
                <div
                  className="absolute inset-y-0 right-0 w-1 opacity-0 group-hover/strip:opacity-100 transition-opacity"
                  style={{ backgroundColor: cat.accent }}
                />

                <div className="text-xs font-mono font-black text-gray-400 group-hover/strip:text-white transition-colors">
                  {cat.number}
                </div>

                <div className="h-full flex items-center justify-center py-2">
                  <span
                    className="font-headline text-sm sm:text-base font-black uppercase tracking-wider text-gray-300 group-hover/strip:text-white transition-colors whitespace-nowrap"
                    style={{
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                    }}
                  >
                    {cat.shortName}
                  </span>
                </div>

                <div className="text-gray-400 font-bold group-hover/strip:text-white transition-colors group-hover/strip:translate-y-0.5 transform duration-200">
                  <span className="text-xs">↓</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
