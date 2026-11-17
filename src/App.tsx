import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeBanner } from './components/MarqueeBanner';
import { UnifiedProjectSpace } from './components/UnifiedProjectSpace';
import { LifecycleParadigm } from './components/LifecycleParadigm';
import { BentoStats } from './components/BentoStats';
import { Footer } from './components/Footer';
import { ProjectJourneyModal } from './components/ProjectJourneyModal';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { CustomCursor } from './components/CustomCursor';
import { AmbientBackground } from './components/AmbientBackground';
import { ScrollProgressBeacon } from './components/ScrollProgressBeacon';
import { AmbientMusicPlayer } from './components/AmbientMusicPlayer';
import { CinematicPreloader } from './components/CinematicPreloader';
import { PROJECTS, Project } from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [loading, setLoading] = useState(true);

  // Track active section for navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'project-space', 'lifecycle', 'metrics'];
      const scrollPos = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global key listener: Backquote (~) or Ctrl+` toggles the interactive terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || (e.ctrlKey && e.key === '`')) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const featured = PROJECTS.find((p) => p.id === 'mimir') || PROJECTS[0];

  return (
    <div className="min-h-screen bg-[#F3F3F3] dark:bg-[#141414] text-[#191818] dark:text-[#F3F3F3] selection:bg-[#D8FF63] selection:text-[#191818] transition-colors duration-300 relative">
      {/* Cinematic Falling Words & Zoom-Through Preloader */}
      {loading && <CinematicPreloader onComplete={() => setLoading(false)} />}

      {/* Interactive Fluid Cursor Follower */}
      <CustomCursor />

      {/* Ambient Moving Particles & Glow Motes */}
      <AmbientBackground />

      {/* Top Navigation */}
      <Navbar
        onExploreProjects={() => scrollToSection('project-space')}
        activeSection={activeSection}
      />

      {/* Main Content Sections: 100% Focused on Project Lifecycles */}
      <main className="relative z-10">
        {/* Pristine Hero Section with Structured Positioning & 3D Spatial Cluster */}
        <HeroSection
          onSelectProject={(p) => setSelectedProject(p)}
          onExploreProjects={() => scrollToSection('project-space')}
          onOpenTerminal={() => setTerminalOpen(true)}
          featuredProject={featured}
          allProjects={PROJECTS}
        />

        {/* Continuous Dual Running Ticker Marquee */}
        <MarqueeBanner />

        {/* Master Unified Project Space (Single Dynamic Showcase & Complete Dossier Grid) */}
        <UnifiedProjectSpace
          projects={PROJECTS}
          onSelectProject={(p) => setSelectedProject(p)}
        />

        {/* The 4-Stage Evolutionary Lifecycle Paradigm */}
        <LifecycleParadigm />

        {/* Archive Metrics & Velocity Bento Grid */}
        <BentoStats />
      </main>

      {/* Floating Vertical Scroll Beacon & Back-To-Top Tag */}
      <ScrollProgressBeacon />

      {/* Continuous Pleasant Ambient Music Player */}
      <AmbientMusicPlayer />

      {/* Retro Stamp Footer */}
      <Footer />

      {/* Comprehensive 5-Chapter Journey Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectJourneyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* Interactive In-Browser Terminal CLI */}
      <InteractiveTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </div>
  );
}

export default App;

