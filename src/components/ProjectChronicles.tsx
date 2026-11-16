import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Star, GitFork, Search, X, Sparkles, Filter, GitCommit, GitBranch, Users } from 'lucide-react';
import { Project } from '../data/projects';
import { CardArtwork } from './CardArtwork';
import { TiltCard } from './TiltCard';
import { soundManager } from '../utils/sound';

interface ProjectChroniclesProps {
  projects: Project[];
  onSelectProject: (p: Project) => void;
}

const CATEGORIES = [
  'All Projects',
  'AI & Observability',
  'Developer Tools & AST',
  'Distributed & Platforms',
  'Computer Vision & Edge',
  'Civic Tech & EdTech',
  'Hackathon Victors',
  'Foundational Systems',
] as const;

export const ProjectChronicles: React.FC<ProjectChroniclesProps> = ({ projects, onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All Projects');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Compute category counts dynamically
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Projects': projects.length,
    };
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  // Combined search and category filtering
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      // Category match
      const matchesCategory =
        activeCategory === 'All Projects' || project.category === activeCategory;

      if (!matchesCategory) return false;

      // Search match
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();

      const nameMatch = project.name.toLowerCase().includes(q);
      const domainMatch = project.domain.toLowerCase().includes(q);
      const taglineMatch = project.tagline.toLowerCase().includes(q);
      const summaryMatch = project.summary.toLowerCase().includes(q);
      const promptMatch = project.inceptionPrompt.toLowerCase().includes(q);
      const techMatch = project.theSystem.technologies.some((t) => t.toLowerCase().includes(q));
      const hurdleMatch =
        project.theHurdle.bottleneck.toLowerCase().includes(q) ||
        project.theHurdle.thePivot.toLowerCase().includes(q);

      return nameMatch || domainMatch || taglineMatch || summaryMatch || promptMatch || techMatch || hurdleMatch;
    });
  }, [projects, activeCategory, searchQuery]);

  const handleResetFilters = () => {
    soundManager.playClick();
    setActiveCategory('All Projects');
    setSearchQuery('');
  };

  return (
    <section id="chronicles" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-2 text-xs font-mono font-bold uppercase tracking-wider text-[#8355F7] dark:text-[#D8FF63]">
              <span>[ 02 · COMPLETE SYSTEM DOSSIERS & LIFECYCLES ]</span>
            </div>
            <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#191818] dark:text-white leading-[0.95]">
              The Project Dossiers
            </h2>
            <p className="mt-4 text-base text-gray-600 dark:text-gray-400 max-w-2xl font-normal">
              Every project tracked across its full evolutionary lifecycle: from its day-0 genesis hypothesis, through the crucible of technical hurdles and architectural pivots, to its current production state.
            </p>
          </div>

          {/* Quick Counter Badge */}
          <div className="flex items-center gap-3 self-start md:self-end bg-white dark:bg-[#1E1D1D] px-4 py-2.5 rounded-flst-m border border-black/10 dark:border-white/10 shadow-sm font-mono text-xs text-gray-600 dark:text-gray-300">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
            <span>Cataloged: <strong className="text-[#191818] dark:text-[#D8FF63]">{projects.length} Systems</strong></span>
          </div>
        </motion.div>

        {/* Search & Category Filter Controls */}
        <div className="mb-10 space-y-4">
          {/* Live Search Bar */}
          <div className="relative max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 dark:text-gray-500">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 28 systems by keyword, technology (Docker, Python, AST), or domain..."
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-white dark:bg-[#1E1D1D] border border-black/10 dark:border-white/10 text-[#191818] dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#8355F7] dark:focus:ring-[#D8FF63] transition-all shadow-sm font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  setSearchQuery('');
                }}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
                title="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400 dark:text-gray-500 mr-2 flex-shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wider">Domain:</span>
            </div>
            {CATEGORIES.map((cat) => {
              const count = categoryCounts[cat] || 0;
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveCategory(cat);
                  }}
                  className={`px-4 py-2 rounded-full font-headline uppercase text-xs tracking-wider transition-all duration-200 flex-shrink-0 flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] font-bold shadow-md'
                      : 'bg-white dark:bg-[#1E1D1D] text-gray-600 dark:text-gray-300 border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                      isActive
                        ? 'bg-white/20 dark:bg-black/20 text-white dark:text-[#191818]'
                        : 'bg-black/5 dark:bg-white/10 text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Filter Status Bar */}
          <div className="flex items-center justify-between text-xs font-mono text-gray-500 dark:text-gray-400 pt-1">
            <span>
              Showing <strong className="text-[#191818] dark:text-white font-bold">{filteredProjects.length}</strong> of{' '}
              {projects.length} systems
              {searchQuery && (
                <span>
                  {' '}matching &quot;<span className="text-[#8355F7] dark:text-[#D8FF63]">{searchQuery}</span>&quot;
                </span>
              )}
            </span>
            {(activeCategory !== 'All Projects' || searchQuery) && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#8355F7] dark:text-[#D8FF63] hover:underline flex items-center gap-1 font-bold"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Empty Search Result State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-16 rounded-3xl bg-white dark:bg-[#1E1D1D] border border-black/10 dark:border-white/10 text-center max-w-lg mx-auto shadow-sm"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#8355F7]/10 dark:bg-[#D8FF63]/10 flex items-center justify-center mx-auto mb-4 text-[#8355F7] dark:text-[#D8FF63]">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-[#191818] dark:text-white mb-2">
              No Systems Found
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 font-mono">
              No projects matched query &quot;{searchQuery}&quot; under &quot;{activeCategory}&quot;. Try broadening your keywords or resetting filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-3 rounded-full bg-[#191818] dark:bg-[#D8FF63] text-white dark:text-[#191818] font-headline uppercase font-bold text-xs tracking-wider shadow-md hover:scale-105 transition-all"
            >
              Reset All Filters
            </button>
          </motion.div>
        )}

        {/* High-Impact Project Dossier Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <TiltCard
                  maxTilt={6}
                  cursorText="DOSSIER"
                  onClick={() => onSelectProject(project)}
                  className="group rounded-flst-xl p-6 bg-white dark:bg-[#1E1D1D] border border-black/10 dark:border-white/10 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full cursor-pointer"
                >
                  <div>
                    {/* Visual Artwork Banner */}
                    <div className="h-60 sm:h-64 w-full rounded-flst-m overflow-hidden mb-5 relative bg-[#0C0E14]">
                      <CardArtwork
                        type={project.cardArtworkType}
                        name={project.name}
                        className="group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      {/* Top Genesis & Stage Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="tag-lime">{project.currentStage}</span>
                      </div>

                      <div className="absolute top-3 right-3">
                        <span className="tag-tint">Origin {project.originYear}</span>
                      </div>

                      {/* Corner Expand Indicator */}
                      <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/95 dark:bg-[#191818]/95 text-[#191818] dark:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg group-hover:scale-110">
                        <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                      </div>
                    </div>

                    {/* Domain & Title */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[11px] font-mono text-[#8355F7] dark:text-[#D8FF63] font-bold uppercase tracking-wider">
                        {project.domain}
                      </span>
                    </div>

                    <h3 className="font-headline text-3xl font-bold uppercase tracking-tight text-[#191818] dark:text-white group-hover:text-[#8355F7] dark:group-hover:text-[#D8FF63] transition-colors mb-2">
                      {project.name}
                    </h3>

                    {/* The Inception "What If" Prompt Quote */}
                    <div className="p-3.5 rounded-flst-s bg-black/5 dark:bg-white/5 border-l-4 border-[#8355F7] dark:border-[#D8FF63] mb-4">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block font-bold mb-0.5">
                        Genesis Question:
                      </span>
                      <p className="text-xs sm:text-sm font-mono italic text-gray-700 dark:text-gray-200">
                        &quot;{project.inceptionPrompt}&quot;
                      </p>
                    </div>

                    {/* Journey Snapshot */}
                    <div className="space-y-2 mb-6 text-xs text-gray-600 dark:text-gray-400 font-mono">
                      <div>
                        <span className="font-bold text-[#191818] dark:text-white">Day 0 Bottleneck: </span>
                        <span>{project.theHurdle.bottleneck}</span>
                      </div>
                      <div>
                        <span className="font-bold text-[#10B981]">Architectural Pivot: </span>
                        <span>{project.theHurdle.thePivot}</span>
                      </div>
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {project.theSystem.technologies.slice(0, 5).map((tech) => (
                        <span key={tech} className="tag-tint">
                          {tech}
                        </span>
                      ))}
                      {project.theSystem.technologies.length > 5 && (
                        <span className="tag-tint text-gray-400">
                          +{project.theSystem.technologies.length - 5} more
                        </span>
                      )}
                    </div>

                    {/* Git Pulse & Contributor Stack */}
                    <div className="mt-4 p-2.5 sm:p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/5 dark:border-white/5 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-1.5 overflow-hidden">
                          {project.gitJourney.contributors.map((c) => (
                            <img
                              key={c.handle}
                              src={c.avatarUrl}
                              alt={c.name}
                              title={`${c.name} (@${c.handle}) · ${c.role}`}
                              className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-[#1E1D1D] object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=8355F7&color=fff`;
                              }}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] text-gray-600 dark:text-gray-300 font-semibold truncate max-w-[110px] sm:max-w-[160px]">
                          {project.gitJourney.contributors[0]?.name}
                          {project.gitJourney.contributors.length > 1 && (
                            <span className="text-gray-400 font-normal"> +{project.gitJourney.contributors.length - 1}</span>
                          )}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        <span className="flex items-center gap-1 text-[#8355F7] dark:text-[#D8FF63] font-bold">
                          <GitCommit className="w-3.5 h-3.5" />
                          <span>{project.gitJourney.lastCommitHash}</span>
                        </span>
                        <span className="text-gray-400 font-normal">
                          {project.gitJourney.totalCommits}c
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs font-mono text-gray-500 dark:text-gray-400 mt-4">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 font-semibold text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {project.stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5" />
                        {project.forks}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 font-headline uppercase font-bold text-xs tracking-wider text-[#191818] dark:text-white group-hover:text-[#8355F7] dark:group-hover:text-[#D8FF63]">
                      <span>Inspect Full Journey</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
