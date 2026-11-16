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
    breadcrumb: '01 — INFERENCE · TELEMETRY · ATTENTION WEIGHTING',
    title: 'Observation-Driven AI & Behavioral Intelligence',
    description: 'Zero-prompt inference engines monitoring traces to predict developer micro-workflows.',
    stack: 'Python, FastAPI, PyTorch, Vector Embeddings, Redis',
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
    breadcrumb: '02 — DISTRIBUTED · LOW-LATENCY · SANDBOX EXECUTION',
    title: 'Real-Time Battle Arenas & Distributed System Topologies',
    description: 'High-throughput code sandboxes with sub-millisecond leaderboard sync and Docker cgroups isolation.',
    stack: 'Node.js, TypeScript, WebSockets, Docker cgroups, Redis',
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
    breadcrumb: '03 — AST TRAVERSAL · 3D CARTOGRAPHY · GRAPHOLOGY',
    title: 'Codebase Cartography & Architectural Knowledge Graphs',
    description: 'Multi-language AST visitor pipelines and 3D WebGL topography diagnosing architectural debt.',
    stack: 'TypeScript, Python, WebGL/Three.js, D3.js, Graphology',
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
    breadcrumb: '04 — YOLOv8 · REAL-TIME OCR · HARDWARE ACCELERATION',
    title: 'Edge Surveillance & Automated Access Control Systems',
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
    breadcrumb: '05 — CIVIC TECH · LEGAL AI · ADAPTIVE LEARNING',
    title: 'Public RTI Generators & Collaborative Learning Hubs',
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
    breadcrumb: '06 — 36-HOUR PRESSURE TESTS · RAPID PIVOTS',
    title: 'Hackathon Victors & Rapid Crucible Systems',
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
    breadcrumb: '07 — OS ARCHITECTURE · DISTRIBUTED KERNELS',
    title: 'Cloud-Native Micro-Kernels & System Foundation Topologies',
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
          className={`w-full rounded-[32px] sm:rounded-[36px] bg-gradient-to-br ${activeCategory.cardBg} border border-white/15 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col lg:flex-row h-auto lg:h-[530px] relative transition-all duration-700 group`}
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
                {/* 1. DRAWER HEADER MATCHING REFERENCE SPEC */}
                <div className="pb-3 mb-2 border-b border-white/10 shrink-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider"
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

                  <h3 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-white leading-[0.95] mb-1">
                    {activeCategory.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 font-sans line-clamp-1 max-w-4xl">
                    {activeCategory.description}
                  </p>

                  {/* FEATURED REPOSITORIES PILL ROW */}
                  <div className="flex items-center gap-1.5 flex-wrap mt-2.5 mb-1.5">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-400 mr-1 shrink-0">
                      FEATURED REPOSITORIES:
                    </span>
                    {categoryProjects.map((p, idx) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          soundManager.playClick();
                          setActiveRevealedCardIndex(idx);
                          setHoveredProjectId(p.id);
                        }}
                        className={`px-2.5 py-0.5 rounded text-xs font-mono transition-all cursor-pointer ${
                          activeRevealedCardIndex === idx
                            ? 'font-bold shadow-sm'
                            : 'bg-white/5 hover:bg-white/10 text-gray-300'
                        }`}
                        style={{
                          backgroundColor: activeRevealedCardIndex === idx ? activeCategory.accent : undefined,
                          color: activeRevealedCardIndex === idx ? '#0F0C18' : undefined,
                        }}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>

                  {/* METADATA STRIP: STACK / UX / DEPLOY */}
                  <div className="flex items-center gap-4 text-[10px] font-mono text-gray-400 pt-1 border-t border-white/5">
                    <div>
                      <strong className="text-gray-200">STACK: </strong>
                      <span>{activeCategory.stack}</span>
                    </div>
                    <div className="hidden sm:block">
                      <strong className="text-gray-200">UX: </strong>
                      <span>{activeCategory.ux}</span>
                    </div>
                    <div className="hidden md:block">
                      <strong className="text-gray-200">DEPLOY: </strong>
                      <span>{activeCategory.deploy}</span>
                    </div>
                  </div>
                </div>

                {/* 2. SINGLE HORIZONTAL DECK: SQUARES & RECTANGLES (UNEVEN SIZES) */}
                <div
                  ref={innerTrackRef}
                  className="flex items-stretch gap-3 overflow-x-auto pb-1.5 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex-1"
                >
                  {categoryProjects.map((project, pIdx) => {
                    const isHovered = hoveredProjectId === project.id;
                    const isAutoRevealed = activeRevealedCardIndex === pIdx && !isCardHovered;
                    const isHighlighted = isHovered || isAutoRevealed;

                    // Alternating Square & Rectangle combo
                    const isRectangle = pIdx % 2 === 0;
                    const cardWidthClass = isRectangle ? 'w-[320px] sm:w-[360px] md:w-[390px]' : 'w-[210px] sm:w-[240px] md:w-[260px]';
                    const photoUrl = RELATABLE_PHOTOS[project.category] || RELATABLE_PHOTOS.default;

                    return (
                      <div
                        key={project.id}
                        onMouseEnter={() => setHoveredProjectId(project.id)}
                        onMouseLeave={() => setHoveredProjectId(null)}
                        className={`${cardWidthClass} shrink-0 rounded-2xl p-3 border-2 transition-all duration-300 flex flex-col justify-between group/card shadow-lg cursor-pointer`}
                        style={{
                          backgroundColor: activeCategory.innerCardBg,
                          borderColor: isHighlighted ? activeCategory.accent : 'rgba(255, 255, 255, 0.1)',
                          boxShadow: isHighlighted ? `0 0 25px -5px ${activeCategory.accent}40` : undefined,
                        }}
                      >
                        <div>
                          {/* Card Top Title Bar */}
                          <div className="flex items-center justify-between pb-1 mb-1.5 border-b border-white/10 text-[10px] font-mono">
                            <div className="flex items-center gap-1">
                              <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{
                                  backgroundColor: isHighlighted ? activeCategory.accent : '#10B981',
                                }}
                              />
                              <span className="font-bold text-gray-300 uppercase">
                                SYS // {project.id.toUpperCase()}
                              </span>
                            </div>
                            <span
                              className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold border"
                              style={{
                                backgroundColor: `${activeCategory.accent}20`,
                                color: activeCategory.accent,
                                borderColor: `${activeCategory.accent}30`,
                              }}
                            >
                              {project.currentStage.split(' ')[0]}
                            </span>
                          </div>

                          {/* Visual Frame */}
                          <div
                            onClick={() => {
                              soundManager.playInspect();
                              onSelectProject(project);
                            }}
                            className="w-full h-22 sm:h-24 rounded-lg overflow-hidden relative bg-[#090710] mb-2 flex items-center justify-center group/art"
                          >
                            <img
                              src={photoUrl}
                              alt={project.name}
                              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                                isHighlighted ? 'opacity-70 scale-105' : 'opacity-40'
                              }`}
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                            <div className="relative z-10 w-12 h-12 flex items-center justify-center">
                              <CardArtwork
                                type={project.cardArtworkType}
                                name={project.name}
                                className="w-full h-full"
                              />
                            </div>

                            <div className="absolute top-1.5 left-1.5 z-20">
                              <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-black/80 text-white border border-white/20">
                                {isRectangle ? 'RECT' : 'SQUARE'}
                              </span>
                            </div>

                            <div
                              className={`absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 shadow z-20 ${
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

                          {/* Title & Tagline */}
                          <div
                            className="text-[8px] font-mono font-bold uppercase tracking-wider"
                            style={{ color: activeCategory.accent }}
                          >
                            {project.domain.split(' ')[0]}
                          </div>
                          <h4
                            onClick={() => {
                              soundManager.playInspect();
                              onSelectProject(project);
                            }}
                            className="font-headline text-base font-bold uppercase tracking-tight text-white transition-colors leading-tight truncate mb-0.5"
                          >
                            {project.name}
                          </h4>
                          <p className="text-[11px] font-mono text-gray-400 line-clamp-1 mb-1.5">
                            {project.tagline}
                          </p>

                          {/* Revealed Content Snippet */}
                          {isHighlighted && (
                            <div
                              className="p-1.5 rounded border-l-2 text-[10px] font-mono italic text-gray-200 line-clamp-1"
                              style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                borderLeftColor: activeCategory.accent,
                              }}
                            >
                              &quot;{project.inceptionPrompt}&quot;
                            </div>
                          )}
                        </div>

                        {/* Card Bottom Strip */}
                        <div className="pt-1.5 mt-1 border-t border-white/10 flex items-center justify-between text-[10px] font-mono">
                          <div className="flex items-center gap-1.5 text-gray-400">
                            <span className="text-amber-400 font-bold flex items-center gap-0.5">
                              <Star className="w-2.5 h-2.5 fill-current" />
                              {project.stars}
                            </span>
                            <span>·</span>
                            <span>{project.gitJourney.lastCommitHash}</span>
                          </div>

                          <button
                            onClick={() => {
                              soundManager.playInspect();
                              onSelectProject(project);
                            }}
                            className="px-2.5 py-1 rounded-full font-headline uppercase font-bold text-[9px] tracking-wider transition-all inline-flex items-center gap-1 cursor-pointer hover:scale-105"
                            style={{
                              backgroundColor: isHighlighted ? activeCategory.accent : '#ffffff',
                              color: '#0F0C18',
                            }}
                          >
                            <span>Inspect</span>
                            <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                          </button>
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
                      {isCardHovered
                        ? 'Cursor inside card boundary (paused) — leave boundary to resume shift'
                        : 'Hands-free auto-shift active · Hover card boundary to pause'}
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
