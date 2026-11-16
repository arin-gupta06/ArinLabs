import React from 'react';
import { motion } from 'framer-motion';

// ============================================================================
// 3D INFLATED LILAC ASTERISK STAR (FLST Hero Signature Asset)
// Puffy 6-lobed vinyl inflatable balloon star with specular reflections & float
// ============================================================================
export const InflatedStar3D: React.FC<{ className?: string }> = ({ className = 'w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24' }) => {
  return (
    <motion.div
      animate={{
        y: [-6, 6, -6],
        rotate: [-6, 6, -6],
        scale: [1, 1.04, 1],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      whileHover={{
        scale: 1.18,
        rotate: 25,
        transition: { type: 'spring', stiffness: 300, damping: 12 },
      }}
      className={`relative inline-block cursor-pointer select-none filter drop-shadow-[0_18px_30px_rgba(168,85,247,0.45)] ${className}`}
    >
      <svg viewBox="0 0 160 160" className="w-full h-full overflow-visible" fill="none">
        <defs>
          {/* Main 3D Bulbous Body Gradient */}
          <radialGradient id="starBaseGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="30%" stopColor="#C084FC" />
            <stop offset="65%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#581C87" />
          </radialGradient>

          {/* Specular White Highlight Gradient */}
          <linearGradient id="starHighlight" x1="0%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Secondary Rim Reflection */}
          <linearGradient id="starRim" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#D8FF63" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Deep Core Ambient Shadow */}
          <radialGradient id="coreShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B0764" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#3B0764" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Shadow Underlay */}
        <circle cx="80" cy="85" r="50" fill="url(#coreShadow)" />

        {/* 6 Inflatable Lobes generated as rounded 3D capsules intersecting in center */}
        {[0, 60, 120].map((angle, i) => (
          <g key={angle} transform={`rotate(${angle} 80 80)`}>
            {/* Base Pill Lobe */}
            <rect
              x="63"
              y="12"
              width="34"
              height="136"
              rx="17"
              fill="url(#starBaseGrad)"
              stroke="#A855F7"
              strokeWidth="1.5"
            />
            {/* Lobe Top Specular Highlight */}
            <ellipse
              cx="75"
              cy="34"
              rx="6"
              ry="16"
              transform="rotate(-12 75 34)"
              fill="url(#starHighlight)"
            />
            {/* Lobe Bottom Ambient Highlight */}
            <ellipse
              cx="85"
              cy="126"
              rx="5"
              ry="14"
              transform="rotate(12 85 126)"
              fill="url(#starRim)"
            />
          </g>
        ))}

        {/* Puffy Central Node */}
        <circle
          cx="80"
          cy="80"
          r="30"
          fill="url(#starBaseGrad)"
        />

        {/* Central Glossy Sheen */}
        <ellipse
          cx="72"
          cy="68"
          rx="14"
          ry="9"
          transform="rotate(-20 72 68)"
          fill="url(#starHighlight)"
        />
        <circle cx="86" cy="74" r="3.5" fill="#FFFFFF" opacity="0.8" />
      </svg>
    </motion.div>
  );
};

// ============================================================================
// 3D VOXEL PIXEL COIN / BADGE (FLST Hero Signature Asset)
// Isometric extruded 3D pixel coin with stepped borders & metallic shine
// ============================================================================
export const VoxelCoin3D: React.FC<{ className?: string }> = ({ className = 'w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24' }) => {
  return (
    <motion.div
      animate={{
        y: [6, -6, 6],
        rotate: [12, -4, 12],
        scale: [1, 1.03, 1],
      }}
      transition={{
        duration: 5.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      whileHover={{
        scale: 1.18,
        rotate: -15,
        transition: { type: 'spring', stiffness: 300, damping: 12 },
      }}
      className={`relative inline-block cursor-pointer select-none filter drop-shadow-[0_16px_30px_rgba(255,255,255,0.25)] dark:drop-shadow-[0_16px_30px_rgba(216,255,99,0.3)] ${className}`}
    >
      <svg viewBox="0 0 160 160" className="w-full h-full overflow-visible" fill="none">
        <defs>
          {/* Top Face Voxel Gradient */}
          <linearGradient id="voxelTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>

          {/* Isometric Right Extrusion Dark Slate */}
          <linearGradient id="voxelSideGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Isometric Bottom Extrusion Shadow */}
          <linearGradient id="voxelBottomGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>

        {/* 3D Stepped Isometric Coin Body */}
        {/* Extrusion Depth Layers (Bottom & Right Faces) */}
        <path
          d="M 50 40 L 110 20 L 140 50 L 140 75 L 110 105 L 80 120 L 50 105 L 20 75 L 20 50 Z"
          fill="url(#voxelBottomGrad)"
        />

        {/* Isometric Front Extruded Rim */}
        <polygon points="20,50 20,75 50,105 50,80" fill="#64748B" />
        <polygon points="50,80 50,105 80,120 80,95" fill="#475569" />
        <polygon points="80,95 80,120 110,105 110,80" fill="#334155" />
        <polygon points="110,80 110,105 140,75 140,50" fill="#1E293B" />

        {/* Stepped Pixel Notches on Right Extrusion */}
        <rect x="135" y="48" width="6" height="6" fill="#CBD5E1" />
        <rect x="138" y="58" width="6" height="6" fill="#94A3B8" />
        <rect x="125" y="80" width="8" height="8" fill="#475569" />
        <rect x="95" y="98" width="8" height="8" fill="#334155" />

        {/* Top Hexagonal Isometric Face */}
        <polygon
          points="80,18 135,46 135,68 80,96 25,68 25,46"
          fill="url(#voxelTopGrad)"
          stroke="#E2E8F0"
          strokeWidth="2"
        />

        {/* Stepped Voxel Bezel Perimeter */}
        <path
          d="M 80 24 L 128 49 L 128 64 L 80 88 L 32 64 L 32 49 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />

        {/* Inner Coin Well */}
        <polygon
          points="80,30 120,50 120,62 80,82 40,62 40,50"
          fill="#E2E8F0"
        />

        {/* Embossed Pixelated $ / S Symbol */}
        <g fill="#1E293B" transform="translate(62, 38)">
          {/* Top Bar */}
          <rect x="8" y="4" width="20" height="4" rx="1" />
          <rect x="4" y="8" width="8" height="4" rx="1" />
          {/* Middle Curve */}
          <rect x="6" y="12" width="22" height="4" rx="1" />
          <rect x="22" y="16" width="8" height="4" rx="1" />
          {/* Bottom Bar */}
          <rect x="6" y="20" width="22" height="4" rx="1" />
          {/* Vertical Cut Spike */}
          <rect x="16" y="0" width="4" height="28" rx="1" fill="#0F172A" />
        </g>

        {/* Specular Glint */}
        <polygon points="76,22 84,22 80,32" fill="#FFFFFF" opacity="0.9" />
        <polygon points="124,46 132,50 120,54" fill="#FFFFFF" opacity="0.8" />
      </svg>
    </motion.div>
  );
};

