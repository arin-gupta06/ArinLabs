import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sun, Moon, ArrowDown, Menu, X, Terminal, GitBranch } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { musicEngine } from '../utils/musicEngine';

interface NavbarProps {
  onExploreProjects: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onExploreProjects, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsub = musicEngine.subscribe(() => {
      setSoundEnabled(musicEngine.isPlaying);
      soundManager.enabled = musicEngine.isPlaying;
    });
    return () => unsub();
  }, []);

  const handleToggleSound = () => {
    soundManager.playClick();
    const isNow = musicEngine.toggle();
    soundManager.enabled = isNow;
    setSoundEnabled(isNow);
  };

  const handleToggleTheme = () => {
    soundManager.playClick();
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    }
  };

  const navLinks = [
    { label: 'Project Space', href: '#project-space' },
    { label: 'Lifecycle', href: '#lifecycle' },
    { label: 'Metrics', href: '#metrics' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 sm:py-3 bg-[#F3F3F3]/95 dark:bg-[#141414]/95 backdrop-blur-md border-b border-black/5 dark:border-white/10 shadow-sm'
          : 'py-3 sm:py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Stamp: Arin Labs */}
        <a
          href="#hero"
          onClick={() => soundManager.playClick()}
          className="flex items-center gap-2.5 group cursor-pointer shrink-0 whitespace-nowrap"
        >
          <div className="w-8 h-8 rounded-xl bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] flex items-center justify-center font-headline font-bold text-base shadow-sm group-hover:scale-105 transition-transform shrink-0">
            <GitBranch className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-base tracking-wide uppercase leading-none text-[#191818] dark:text-white whitespace-nowrap">
              Arin Labs
            </span>
            <span className="text-[9px] font-mono text-[#8355F7] dark:text-[#D8FF63] font-semibold tracking-wider uppercase whitespace-nowrap">
              Engineering Archive
            </span>
          </div>
        </a>

        {/* Center Navigation: Clean Single-Liner Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-full border border-black/5 dark:border-white/10 shrink-0">
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId || (sectionId === 'project-space' && activeSection === 'project-space');
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => soundManager.playHover()}
                className={`px-3.5 py-1 rounded-full text-xs font-headline tracking-wider uppercase whitespace-nowrap transition-all select-none ${
                  isActive
                    ? 'bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] font-bold shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap">
          {/* Audio Soundscape Toggle with Visualizer */}
          <button
            onClick={handleToggleSound}
            title={soundEnabled ? 'Mute background music' : 'Play continuous pleasant background music'}
            className={`px-3 py-1.5 rounded-full border text-xs font-headline uppercase font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shrink-0 whitespace-nowrap ${
              soundEnabled
                ? 'bg-[#D8FF63] border-[#B0DD1B] text-[#191818] shadow-[0_0_15px_rgba(216,255,99,0.3)]'
                : 'bg-white/80 dark:bg-white/10 border-black/10 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:scale-105'
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
                <div className="flex items-end gap-0.5 h-3 shrink-0">
                  <span className="w-0.5 h-full bg-[#191818] rounded-full animate-pulse" />
                  <span className="w-0.5 h-2 bg-[#191818] rounded-full animate-pulse [animation-delay:75ms]" />
                  <span className="w-0.5 h-2.5 bg-[#191818] rounded-full animate-pulse [animation-delay:150ms]" />
                </div>
                <span className="whitespace-nowrap">Music On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 opacity-70 shrink-0" />
                <span className="whitespace-nowrap">Music Off</span>
              </>
            )}
          </button>

          {/* Theme Switcher */}
          <button
            onClick={handleToggleTheme}
            title={darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            className="p-2 rounded-full bg-white/80 dark:bg-white/10 border border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:scale-105 transition-all shadow-sm cursor-pointer shrink-0"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-[#D8FF63]" /> : <Moon className="w-3.5 h-3.5 text-[#191818]" />}
          </button>

          {/* Jump to Project Chronicles Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onExploreProjects();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full btn-flst-lime font-headline uppercase text-xs tracking-wider shadow-md shrink-0 whitespace-nowrap"
          >
            <span className="whitespace-nowrap">Explore</span>
            <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white dark:bg-white/10 text-[#191818] dark:text-white shrink-0"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F3F3F3] dark:bg-[#1A1A1A] border-b border-black/10 dark:border-white/10 px-6 py-5 space-y-3 shadow-xl">
          <div className="text-xs font-mono text-gray-500 pb-2 border-b border-black/5 dark:border-white/10">
            A Living Archive of Software Lifecycles
          </div>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setMobileMenuOpen(false);
                soundManager.playClick();
              }}
              className="block font-headline uppercase text-base text-[#191818] dark:text-white py-1"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onExploreProjects();
            }}
            className="w-full mt-3 py-3 rounded-full btn-flst-lime font-headline uppercase text-sm tracking-wide flex items-center justify-center gap-2"
          >
            <span>Explore All Projects</span>
            <ArrowDown className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      )}
    </header>
  );
};
