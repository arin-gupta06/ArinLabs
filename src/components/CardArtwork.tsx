import React from 'react';

interface CardArtworkProps {
  type: string;
  name?: string;
  className?: string;
}

export const CardArtwork: React.FC<CardArtworkProps> = ({ type, name = '', className = '' }) => {
  switch (type) {
    case 'mimir':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#0F081D] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-purple-600/40 via-violet-900/20 to-transparent blur-xl" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="purpleHolo" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#A855F7" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.4" />
              </linearGradient>
              <filter id="neonGlowMimir">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Pulsing Energy Aura Wave */}
            <circle cx="225" cy="150" r="85" fill="none" stroke="#C084FC" strokeWidth="1" strokeDasharray="6 4" opacity="0.3" className="animate-radar-spin" style={{ transformOrigin: '225px 150px' }} />

            {/* Holographic human neural profile */}
            <path
              d="M 270,110 C 255,90 220,80 185,95 C 150,110 135,145 138,175 C 140,195 152,210 156,225 C 159,235 153,245 160,255 C 166,263 175,268 185,273 C 200,280 205,295 210,315 C 215,335 220,350 225,360"
              fill="none"
              stroke="url(#purpleHolo)"
              strokeWidth="3.2"
              strokeLinecap="round"
              filter="url(#neonGlowMimir)"
            />

            {/* Neural Net Nodes with Live Pulsing Signals */}
            <g stroke="#C084FC" strokeWidth="1" opacity="0.8">
              <line x1="185" y1="95" x2="225" y2="120" />
              <line x1="225" y1="120" x2="260" y2="150" />
              <line x1="225" y1="120" x2="210" y2="165" />
              <line x1="210" y1="165" x2="245" y2="195" />
            </g>

            {/* Cognitive Signal Pulse Beacons */}
            <circle cx="225" cy="120" r="6" fill="#D8FF63" filter="drop-shadow(0 0 10px #D8FF63)" className="animate-signal-pulse" />
            <circle cx="260" cy="150" r="4.5" fill="#FFFFFF" className="animate-ping" style={{ animationDuration: '3s' }} />
            <circle cx="210" cy="165" r="4" fill="#C084FC" />
            <circle cx="245" cy="195" r="5" fill="#A855F7" />
          </svg>
        </div>
      );

    case 'repolens':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#06101C] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-cyan-500/25 via-blue-900/20 to-transparent blur-lg" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="slabG" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0369A1" />
              </linearGradient>
            </defs>

            {/* Levitating Top AST Slab */}
            <g className="animate-float-bob">
              <polygon points="200,140 320,80 200,20 80,80" fill="url(#slabG)" opacity="0.95" stroke="#7DD3FC" strokeWidth="1.5" />
              <polygon points="80,80 200,140 200,155 80,95" fill="#0284C7" />
              <polygon points="200,140 320,80 320,95 200,155" fill="#0369A1" />
              <circle cx="200" cy="80" r="10" fill="#D8FF63" filter="drop-shadow(0 0 10px #D8FF63)" className="animate-signal-pulse" />
            </g>

            {/* Levitating Middle AST Slab */}
            <g className="animate-float-slow">
              <polygon points="200,220 320,160 200,100 80,160" fill="url(#slabG)" opacity="0.8" stroke="#38BDF8" strokeWidth="1.5" />
              <polygon points="80,160 200,220 200,235 80,175" fill="#075985" />
              <polygon points="200,220 320,160 320,175 200,235" fill="#0C4A6E" />
            </g>

            {/* Base DAG Ground Lattice */}
            <polygon points="200,290 310,235 200,180 90,235" fill="none" stroke="#0284C7" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
          </svg>
        </div>
      );

    case 'algofight':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#140A12] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-gradient-to-t from-rose-900/40 via-amber-800/20 to-transparent blur-md" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            {/* Spinning Radar Reticle */}
            <circle cx="200" cy="180" r="75" fill="none" stroke="#FB7185" strokeWidth="1.5" strokeDasharray="6 4" className="animate-radar-spin" style={{ transformOrigin: '200px 180px' }} />
            <circle cx="200" cy="180" r="110" fill="none" stroke="#F43F5E" strokeWidth="1" strokeDasharray="8 8" opacity="0.3" className="animate-radar-spin" style={{ transformOrigin: '200px 180px', animationDuration: '14s' }} />

            <text x="200" y="190" fill="#FFFFFF" textAnchor="middle" fontSize="36" fontFamily="Oswald, sans-serif" fontWeight="bold">
              &lt; 1 v 1 &gt;
            </text>

            <rect x="140" y="225" width="120" height="26" rx="13" fill="#D8FF63" />
            <text x="200" y="242" fill="#191818" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              SUB-12MS SYNC
            </text>

            {/* Pulsing Match Active Indicator */}
            <circle cx="155" cy="238" r="4" fill="#E11D48" className="animate-ping" />
          </svg>
        </div>
      );

    case 'campusgate':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#091512] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-emerald-600/25 via-teal-950/30 to-transparent blur-md" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            {/* Rotating Aperture Target */}
            <circle cx="200" cy="165" r="60" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="8 6" className="animate-radar-spin" style={{ transformOrigin: '200px 165px' }} />
            <circle cx="200" cy="165" r="28" fill="#064E3B" stroke="#34D399" strokeWidth="2" />
            <circle cx="200" cy="165" r="8" fill="#D8FF63" className="animate-signal-pulse" />

            {/* Sweeping Laser Scanner Line over License Plate */}
            <g transform="translate(100, 255)">
              <rect width="200" height="42" rx="6" fill="#0F172A" stroke="#34D399" strokeWidth="1.5" />
              <text x="100" y="27" fill="#34D399" textAnchor="middle" fontSize="14" fontFamily="JetBrains Mono, monospace" fontWeight="bold" letterSpacing="3">
                KA 01 AR 2026
              </text>
              {/* Laser line moving vertically */}
              <line x1="10" y1="21" x2="190" y2="21" stroke="#EF4444" strokeWidth="2" className="animate-scan-laser" />
            </g>

            {/* REC dot */}
            <circle cx="80" cy="70" r="5" fill="#EF4444" className="animate-ping" />
            <text x="95" y="74" fill="#EF4444" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              EDGE REC
            </text>
          </svg>
        </div>
      );

    case 'aetheros':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#080D1A] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-blue-600/20 via-indigo-950/30 to-transparent blur-md" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            {/* Rotating Outer Raft Topology Ring */}
            <polygon points="200,60 300,120 300,240 200,300 100,240 100,120" fill="none" stroke="#60A5FA" strokeWidth="2" className="animate-radar-spin" style={{ transformOrigin: '200px 180px', animationDuration: '18s' }} />
            <polygon points="200,100 270,140 270,220 200,260 130,220 130,140" fill="#1E3A8A" opacity="0.4" stroke="#93C5FD" strokeWidth="1.5" />
            <circle cx="200" cy="180" r="24" fill="#8355F7" />
            <circle cx="200" cy="180" r="9" fill="#D8FF63" filter="drop-shadow(0 0 10px #D8FF63)" className="animate-signal-pulse" />
          </svg>
        </div>
      );

    case 'cbct':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#0E071C] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-violet-600/30 via-fuchsia-950/20 to-transparent blur-md" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            <g className="animate-float-bob">
              <path d="M 60,260 L 120,180 L 180,240 L 240,150 L 300,210 L 350,270" stroke="#C084FC" strokeWidth="2.5" fill="none" />
              <path d="M 80,270 L 140,200 L 200,250 L 250,170 L 320,230 L 360,280" stroke="#8355F7" strokeWidth="1.8" fill="none" />
              <circle cx="240" cy="150" r="7" fill="#D8FF63" filter="drop-shadow(0 0 10px #D8FF63)" className="animate-signal-pulse" />
              <circle cx="120" cy="180" r="5" fill="#E879F9" />
              <circle cx="250" cy="170" r="5" fill="#38BDF8" />
            </g>
          </svg>
        </div>
      );

    case 'gearguard':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#160E05] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-amber-600/30 via-orange-950/20 to-transparent blur-lg" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            {/* Spinning Interlocking Gears */}
            <circle cx="170" cy="170" r="55" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="14 7" className="animate-gear-cw" />
            <circle cx="170" cy="170" r="30" fill="#78350F" stroke="#FBBF24" strokeWidth="2" />
            <circle cx="245" cy="225" r="40" fill="none" stroke="#D8FF63" strokeWidth="2.5" strokeDasharray="9 5" className="animate-gear-ccw" />
            <circle cx="245" cy="225" r="18" fill="#1C1917" stroke="#D8FF63" strokeWidth="1.5" />

            {/* Oscilloscope Waveform */}
            <path d="M 60,310 Q 110,270 160,310 T 260,310 T 350,280" fill="none" stroke="#F59E0B" strokeWidth="2" opacity="0.8" className="animate-float-bob" />
            <text x="200" y="75" fill="#FBBF24" textAnchor="middle" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="bold" letterSpacing="2">
              IOT TELEMETRY PREDICT
            </text>
          </svg>
        </div>
      );

    case 'chronos':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#091018] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-blue-700/25 via-slate-900/40 to-transparent blur-lg" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            <g className="animate-float-bob">
              <line x1="200" y1="90" x2="200" y2="280" stroke="#38BDF8" strokeWidth="3" />
              <line x1="120" y1="130" x2="280" y2="130" stroke="#38BDF8" strokeWidth="2.5" />
              <circle cx="200" cy="90" r="8" fill="#D8FF63" className="animate-signal-pulse" />
              <path d="M 100,180 Q 120,210 140,180 Z" fill="#0369A1" stroke="#38BDF8" strokeWidth="1.5" />
              <line x1="120" y1="130" x2="100" y2="180" stroke="#7DD3FC" strokeWidth="1" />
              <line x1="120" y1="130" x2="140" y2="180" stroke="#7DD3FC" strokeWidth="1" />
              <path d="M 260,180 Q 280,210 300,180 Z" fill="#0369A1" stroke="#38BDF8" strokeWidth="1.5" />
              <line x1="280" y1="130" x2="260" y2="180" stroke="#7DD3FC" strokeWidth="1" />
              <line x1="280" y1="130" x2="300" y2="180" stroke="#7DD3FC" strokeWidth="1" />
            </g>
            <rect x="130" y="295" width="140" height="26" rx="13" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
            <text x="200" y="312" fill="#D8FF63" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              RTI LEGAL PARSER
            </text>
          </svg>
        </div>
      );

    case 'flowforge':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#0F0C1E] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-indigo-600/35 via-violet-950/20 to-transparent blur-lg" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            <line x1="120" y1="140" x2="280" y2="140" stroke="#818CF8" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="280" y1="140" x2="200" y2="260" stroke="#818CF8" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="200" y1="260" x2="120" y2="140" stroke="#818CF8" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Moving Multi-User Cursors */}
            <g className="animate-cursor-1">
              <polygon points="0,0 16,14 10,14 14,24 10,25 6,15 0,18" fill="#D8FF63" stroke="#191818" strokeWidth="1" />
            </g>
            <g className="animate-cursor-2">
              <polygon points="0,0 16,14 10,14 14,24 10,25 6,15 0,18" fill="#EC4899" stroke="#191818" strokeWidth="1" />
            </g>

            <circle cx="200" cy="200" r="32" fill="#312E81" stroke="#A78BFA" strokeWidth="2" />
            <circle cx="200" cy="200" r="10" fill="#D8FF63" className="animate-signal-pulse" />
            <text x="200" y="320" fill="#C7D2FE" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              CRDT OPERATIONAL SYNC
            </text>
          </svg>
        </div>
      );

    case 'skillsphere':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#0B1516] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-teal-500/30 via-emerald-950/20 to-transparent blur-lg" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            <g className="animate-float-bob">
              <polygon points="200,90 275,145 250,230 150,230 125,145" fill="none" stroke="#2DD4BF" strokeWidth="1.5" opacity="0.6" />
              <polygon points="200,105 260,150 240,210 160,205 140,150" fill="#0D9488" fillOpacity="0.4" stroke="#5EEAD4" strokeWidth="2" />
              <circle cx="200" cy="105" r="5" fill="#D8FF63" className="animate-signal-pulse" />
              <circle cx="260" cy="150" r="4.5" fill="#D8FF63" />
              <circle cx="240" cy="210" r="4.5" fill="#D8FF63" />
              <circle cx="160" cy="205" r="4.5" fill="#D8FF63" />
              <circle cx="140" cy="150" r="4.5" fill="#D8FF63" />
            </g>
            <text x="200" y="300" fill="#2DD4BF" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              AI PERFORMANCE AUDIT
            </text>
          </svg>
        </div>
      );

    case 'guardianai':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#150917] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-fuchsia-600/30 via-pink-950/20 to-transparent blur-lg" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M 200,70 L 290,110 C 290,210 240,270 200,310 C 160,270 110,210 110,110 Z"
              fill="#701A75"
              fillOpacity="0.3"
              stroke="#F472B6"
              strokeWidth="2.5"
            />
            <g className="animate-float-bob">
              <rect x="175" y="170" width="50" height="40" rx="8" fill="#D8FF63" />
              <path d="M 185,170 L 185,150 C 185,140 215,140 215,150 L 215,170" fill="none" stroke="#D8FF63" strokeWidth="4" />
              <circle cx="200" cy="190" r="4" fill="#191818" />
            </g>
            <text x="200" y="270" fill="#F472B6" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              DOM DEFENSE HARNESS
            </text>
          </svg>
        </div>
      );

    case '404error':
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#091515] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-cyan-600/30 via-emerald-950/20 to-transparent blur-lg" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            {/* Concentric Mesh Waves */}
            <circle cx="200" cy="190" r="30" fill="none" stroke="#06B6D4" strokeWidth="2" strokeDasharray="4 4" className="animate-radar-spin" style={{ transformOrigin: '200px 190px' }} />
            <circle cx="200" cy="190" r="65" fill="none" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.6" className="animate-radar-spin" style={{ transformOrigin: '200px 190px', animationDuration: '10s' }} />

            {/* Mesh Nodes */}
            <circle cx="150" cy="140" r="7" fill="#D8FF63" className="animate-signal-pulse" />
            <circle cx="260" cy="160" r="6" fill="#06B6D4" />
            <circle cx="160" cy="240" r="6" fill="#34D399" />
            <circle cx="250" cy="235" r="7" fill="#D8FF63" className="animate-signal-pulse" />
            <circle cx="200" cy="190" r="10" fill="#FFFFFF" />

            <line x1="150" y1="140" x2="200" y2="190" stroke="#06B6D4" strokeWidth="1.5" />
            <line x1="260" y1="160" x2="200" y2="190" stroke="#06B6D4" strokeWidth="1.5" />
            <line x1="160" y1="240" x2="200" y2="190" stroke="#06B6D4" strokeWidth="1.5" />
            <line x1="250" y1="235" x2="200" y2="190" stroke="#06B6D4" strokeWidth="1.5" />

            <text x="200" y="325" fill="#D8FF63" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              OFFLINE P2P RESILIENCE
            </text>
          </svg>
        </div>
      );

    default:
      return (
        <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-[#0D1117] flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-radial-gradient from-purple-800/20 via-blue-900/10 to-transparent blur-md" />
          <svg viewBox="0 0 400 400" className="relative z-10 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
            <g className="animate-float-bob">
              <polygon points="200,120 280,165 200,210 120,165" fill="#1E293B" stroke="#8355F7" strokeWidth="2" />
              <polygon points="120,165 200,210 200,290 120,245" fill="#0F172A" stroke="#8355F7" strokeWidth="2" />
              <polygon points="200,210 280,165 280,245 200,290" fill="#334155" stroke="#8355F7" strokeWidth="2" />
              <circle cx="200" cy="165" r="9" fill="#D8FF63" filter="drop-shadow(0 0 10px #D8FF63)" className="animate-signal-pulse" />
            </g>
            {name && (
              <text x="200" y="330" fill="#94A3B8" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
                {name.toUpperCase()}
              </text>
            )}
          </svg>
        </div>
      );
  }
};
