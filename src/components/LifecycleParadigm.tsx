import React from 'react';
import { motion } from 'framer-motion';
import { LIFECYCLE_STAGES } from '../data/projects';
import { Lightbulb, Flame, Cpu, TrendingUp, CheckCircle2, ArrowUpRight, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/sound';

export const LifecycleParadigm: React.FC = () => {
  const stageIcons = [Lightbulb, Flame, Cpu, TrendingUp];
  const stageAccents = ['#8355F7', '#F43F5E', '#10B981', '#D8FF63'];
  const stageBgGradients = [
    'from-[#0F081D] via-[#140D26] to-[#0B0616]',
    'from-[#190912] via-[#220B16] to-[#0F040A]',
    'from-[#081812] via-[#0C241B] to-[#040E0A]',
    'from-[#14180A] via-[#1C220E] to-[#0B0D05]',
  ];

  // Relatable atmospheric photography representing each evolutionary phase
  const stageImages = [
    {
      url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
      label: 'GENESIS WHITEBOARD & ARCHITECTURE FORMULATION',
      caption: 'The raw Day-0 inception moment where systemic questions are debated on whiteboards before a single line of code is committed.',
    },
    {
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      label: '36-HOUR HACKATHON CRUCIBLE & MIDNIGHT DEBUGGING',
      caption: 'Late-night pressure cooker where AST parsers race, WebRTC desyncs, and engineering pivots are forged in caffeine.',
    },
    {
      url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      label: 'PRODUCTION HARDENING & DISTRIBUTED TOPOLOGY',
      caption: 'Containerized isolation boundaries, localized ONNX embeddings, and memory-safe AST trees hardened for zero cloud exfiltration.',
    },
    {
      url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      label: 'SCALE HORIZON & LIVE SYSTEM RUNTIMES',
      caption: 'Active production telemetry, continuous community usage, and iterative micro-workflows evolving day after day.',
    },
  ];

  const stageDeliverables = [
    ['Day-0 Genesis Question', 'Initial Paper Hypothesis', 'Sliding Window Context Proof', 'Raw Terminal Listener Daemon'],
    ['36-Hour Pressure Test', 'AST Parsing Race Conditions', 'WebRTC Sub-12ms Desync', 'Architectural Pivot to Local ONNX/Vector'],
    ['Docker cgroups Isolation', 'Zero-Exfiltration Memory Boundary', 'Tree-Sitter Polyglot Parser', 'Instanced WebGL 60FPS Batching'],
    ['Live Production Throughput', '850+ Tracked Git Commits', 'Open Source Community Adoptions', 'Next Collaborative Memory Horizon'],
  ];

  return (
    <section id="lifecycle" className="py-28 relative">
      {/* Background Decorative Ambient Flares */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-[#D8FF63]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-2 text-xs font-mono font-bold uppercase tracking-wider text-[#8355F7] dark:text-[#D8FF63]">
              <span className="w-2 h-2 rounded-full bg-[#8355F7] dark:bg-[#D8FF63] animate-ping" />
              <span>[ 03 · THE EVOLUTIONARY STACKING PARADIGM ]</span>
            </div>
            <h2 className="font-headline text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tight text-[#191818] dark:text-white leading-[0.92]">
              HOW IDEAS STACK &amp; EVOLVE
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl font-normal font-sans">
              Every project documented in this space passes through four evolutionary crucible layers. Scroll down to watch the stages stack and reveal their architecture.
            </p>
          </div>

          <div className="text-xs font-mono text-gray-500 dark:text-gray-400 self-start md:self-end flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span>Scroll vertically to peel and stack cards</span>
          </div>
        </motion.div>

        {/* ============================================================== */}
        {/* STICKY STACKING CARDS ON SCROLL WITH RELATABLE ATMOSPHERIC IMAGES */}
        {/* ============================================================== */}
        <div className="space-y-12 sm:space-y-16 pb-20">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const Icon = stageIcons[idx];
            const accent = stageAccents[idx];
            const bgGrad = stageBgGradients[idx];
            const deliverables = stageDeliverables[idx];
            const imageInfo = stageImages[idx];

            // Staggered sticky top offsets for card deck stacking
            const stickyTopClass =
              idx === 0
                ? 'top-24 sm:top-28'
                : idx === 1
                ? 'top-28 sm:top-36'
                : idx === 2
                ? 'top-32 sm:top-44'
                : 'top-36 sm:top-52';

            return (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`sticky ${stickyTopClass} rounded-[36px] p-6 sm:p-10 md:p-12 bg-gradient-to-br ${bgGrad} border border-white/15 text-white shadow-[0_-15px_50px_rgba(0,0,0,0.55)] transition-all duration-500 overflow-hidden group`}
                style={{
                  boxShadow: `0 -10px 40px -10px ${accent}25, 0 25px 60px rgba(0,0,0,0.7)`,
                }}
              >
                {/* Ambient Radial Accent Light inside the Card */}
                <div
                  className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none transition-opacity duration-700 group-hover:opacity-40"
                  style={{ backgroundColor: accent }}
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left Column: Stage Header & Narrative */}
                  <div className="lg:col-span-7 space-y-5">
                    {/* Stage Number & Badge */}
                    <div className="flex items-center gap-3">
                      <span
                        className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: `${accent}20`,
                          color: accent,
                          border: `1px solid ${accent}40`,
                        }}
                      >
                        {stage.stage}
                      </span>
                      <span className="text-xs font-mono text-gray-400">
                        Crucible Layer 0{idx + 1} of 04
                      </span>
                    </div>

                    {/* Stage Title in Giant FLST Headline */}
                    <h3 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95]">
                      {stage.title}
                    </h3>

                    {/* Tagline */}
                    <p
                      className="text-base sm:text-lg font-mono font-semibold"
                      style={{ color: accent }}
                    >
                      {stage.tagline}
                    </p>

                    {/* Description Paragraph */}
                    <p className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed max-w-xl">
                      {stage.description}
                    </p>

                    {/* Deliverables Checklist */}
                    <div className="pt-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 block mb-3 font-bold">
                        KEY ARCHITECTURAL DELIVERABLES:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {deliverables.map((item, dIdx) => (
                          <div
                            key={dIdx}
                            className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-gray-200"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Relatable Atmospheric Photography & Tech Frame */}
                  <div className="lg:col-span-5 relative">
                    <div className="relative rounded-3xl overflow-hidden border-2 border-white/15 bg-black/60 shadow-2xl group/img h-[280px] sm:h-[340px] md:h-[380px] flex flex-col justify-between p-4">
                      {/* Background Relatable Photograph */}
                      <img
                        src={imageInfo.url}
                        alt={imageInfo.label}
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover/img:opacity-80 group-hover/img:scale-105 transition-all duration-700 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

                      {/* Top Header Badge inside the Photo Frame */}
                      <div className="relative z-10 flex items-center justify-between">
                        <div
                          className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-md border"
                          style={{
                            backgroundColor: `${accent}25`,
                            borderColor: `${accent}60`,
                            color: accent,
                          }}
                        >
                          <Icon className="w-5 h-5 stroke-[2.2]" />
                        </div>

                        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-black/80 backdrop-blur-md text-white border border-white/20 uppercase tracking-wider">
                          LAYER 0{idx + 1}
                        </span>
                      </div>

                      {/* Giant Subtle Watermark Digit in corner */}
                      <div
                        className="absolute bottom-2 right-4 font-headline text-8xl sm:text-9xl font-bold select-none leading-none opacity-20 pointer-events-none"
                        style={{ color: accent }}
                      >
                        0{idx + 1}
                      </div>

                      {/* Bottom Caption Pill */}
                      <div className="relative z-10 p-3.5 rounded-2xl bg-black/85 backdrop-blur-md border border-white/15">
                        <div
                          className="text-[10px] font-mono uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5"
                          style={{ color: accent }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
                          <span>{imageInfo.label}</span>
                        </div>
                        <p className="text-xs font-mono text-gray-300 line-clamp-2 leading-relaxed">
                          {imageInfo.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: Stack Indicator */}
                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
                    <span>Evolutionary Layer {idx + 1}</span>
                  </div>
                  <div className="text-gray-400">
                    Scroll down to reveal {idx < 3 ? `Stage 0${idx + 2}` : 'Complete Metrics'} ➔
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
