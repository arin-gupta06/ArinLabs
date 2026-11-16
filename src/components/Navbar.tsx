import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sun, Moon, ArrowDown, Menu, X, Terminal, GitBranch } from 'lucide-react';
import { soundManager } from '../utils/sound';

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

  const handleToggleSound = () => {
    const isNow = soundManager.toggle();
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
    { label: 'Evolutionary Paradigm', href: '#lifecycle' },
    { label: 'Telemetry Metrics', href: '#metrics' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3.5 bg-[#F3F3F3]/90 dark:bg-[#141414]/90 backdrop-blur-md border-b border-black/5 dark:border-white/10 shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        {/* Brand Stamp: Arin Labs Projects Archive */}
        <a
          href="#hero"
          onClick={() => soundManager.playClick()}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-flst-s bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] flex items-center justify-center font-headline font-bold text-lg tracking-wider shadow-sm group-hover:scale-105 transition-transform">
            <GitBranch className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-lg tracking-wide uppercase leading-none text-[#191818] dark:text-white">
              Arin Labs
            </span>
            <span className="text-[10px] font-mono text-[#8355F7] dark:text-[#D8FF63] font-semibold tracking-wider uppercase">
              Project Chronicles & Systems
            </span>
          </div>
        </a>

        {/* Center Navigation: Project Space Sections */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D8FF63] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D8FF63]"></span>
            </span>
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              12 Systems Documented · Inception to Scale
            </span>
          </div>

          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => soundManager.playHover()}
                className={`px-3.5 py-1.5 rounded-full text-xs font-headline tracking-wide uppercase transition-colors ${
                  activeSection === link.label.toLowerCase()
                    ? 'bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] font-bold'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Audio Soundscape Toggle with Visualizer */}
          <button
            onClick={handleToggleSound}
            title={soundEnabled ? 'Mute ambient sounds' : 'Enable pleasant ambient soundscape (Web Audio API)'}
            className={`px-3 py-1.5 rounded-full border text-xs font-headline uppercase font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
              soundEnabled
                ? 'bg-[#D8FF63] border-[#B0DD1B] text-[#191818] shadow-[0_0_20px_rgba(216,255,99,0.35)]'
                : 'bg-white/80 dark:bg-white/10 border-black/10 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:scale-105'
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4" />
                <div className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 h-full bg-[#191818] rounded-full animate-pulse" />
                  <span className="w-0.5 h-2 bg-[#191818] rounded-full animate-pulse [animation-delay:75ms]" />
                  <span className="w-0.5 h-2.5 bg-[#191818] rounded-full animate-pulse [animation-delay:150ms]" />
                </div>
                <span className="hidden sm:inline">Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 opacity-70" />
                <span className="hidden sm:inline">Sound Off</span>
              </>
            )}
          </button>

          {/* Theme Switcher */}
          <button
            onClick={handleToggleTheme}
            title={darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            className="p-2.5 rounded-full bg-white/80 dark:bg-white/10 border border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:scale-105 transition-all shadow-sm cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#D8FF63]" /> : <Moon className="w-4 h-4 text-[#191818]" />}
          </button>

          {/* Jump to Project Chronicles Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onExploreProjects();
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-flst-lime font-headline uppercase text-sm tracking-wide shadow-md"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-white dark:bg-white/10 text-[#191818] dark:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
            <span>Explore All 12 Project Chronicles</span>
            <ArrowDown className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      )}
    </header>
  );
};
