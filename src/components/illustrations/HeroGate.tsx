'use client';

import React from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useWedding } from '@/components/context/WeddingContext';
import { joinCoupleNames, pickText } from '@/lib/i18n';
import { RickshawBorderFrame } from './RickshawBorderFrame';
import { RoadTrack } from './RoadTrack';

interface HeroGateProps {
  wheelRotation: MotionValue<number>;
  onExploreClick: () => void;
}

export function HeroGate({ wheelRotation, onExploreClick }: HeroGateProps) {
  const { config, lang } = useWedding();

  const groomName = pickText(config.couple.groom.name, lang);
  const brideName = pickText(config.couple.bride.name, lang);
  const coupleHeading = joinCoupleNames(groomName, brideName, lang);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4FAF6] via-[#E6F4EC] to-[#D4EDE0] pt-6">
      {/* Soft top sky clouds */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-70" aria-hidden="true">
        <svg viewBox="0 0 430 160" className="h-full w-full" fill="none">
          <ellipse cx="75" cy="48" rx="58" ry="18" fill="#FFFFFF" opacity="0.7" />
          <ellipse cx="105" cy="44" rx="40" ry="15" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="345" cy="64" rx="64" ry="18" fill="#FFFFFF" opacity="0.65" />
          <ellipse cx="315" cy="58" rx="38" ry="14" fill="#FFFFFF" opacity="0.75" />
        </svg>
      </div>

      {/* Hanging Geometric Rickshaw-Art Frame */}
      <div className="relative z-20 mx-auto w-[88%] max-w-[368px]">
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <RickshawBorderFrame hanging variant="ivory">
            <div className="text-center">
              <p className="text-[11px] font-semibold tracking-wider text-[#006A4E] uppercase">
                {pickText(config.hero.topCaption, lang)}
              </p>

              <h1 className="mt-2 font-display text-3xl leading-tight font-bold tracking-tight text-[#B91C1C]">
                {coupleHeading}
              </h1>

              {/* Delicate rickshaw floral divider */}
              <div className="my-2.5 flex items-center justify-center gap-2" aria-hidden="true">
                <span className="h-[1.5px] w-10 bg-gradient-to-r from-transparent to-[#F4A91E]" />
                <span className="h-2.5 w-2.5 rotate-45 bg-[#D62828] ring-2 ring-[#F4A91E]" />
                <span className="h-[1.5px] w-10 bg-gradient-to-l from-transparent to-[#F4A91E]" />
              </div>

              <p className="text-xs font-medium text-[#4A3B32]">
                {pickText(config.hero.welcomeSubtitle, lang)}
              </p>

              <div className="mt-3 rounded-lg bg-[#FFF6E5] px-3 py-2 ring-1 ring-[#F4A91E]/50">
                <p className="text-sm font-bold text-[#7C1423]">
                  {pickText(config.hero.dateLabel, lang)}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#3D405B]">
                  {pickText(config.hero.venueLabel, lang)}
                </p>
              </div>

              <p className="mt-3 text-xs font-semibold text-[#006A4E]">
                {pickText(config.hostFamilies, lang)}
              </p>
            </div>
          </RickshawBorderFrame>
        </motion.div>

        {/* Scroll CTA Button */}
        <div className="mt-4 flex justify-center">
          <motion.button
            type="button"
            onClick={onExploreClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#006A4E] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(0,106,78,0.35)] ring-2 ring-white/80 transition-colors hover:bg-[#00553E]"
          >
            <span>{pickText(config.hero.scrollCta, lang)}</span>
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </motion.button>
        </div>
      </div>

      {/* Lakeside Mountain Scenery, Swaying Festive Bunting Flags (ফেস্টুন) & Perspective Road */}
      <div className="relative z-10 -mt-3 w-full select-none" aria-hidden="true">
        <svg viewBox="0 0 430 230" className="block h-auto w-full" fill="none">
          <defs>
            <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9ED8C8" />
              <stop offset="100%" stopColor="#6AB7A8" />
            </linearGradient>
            <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8DFCA" />
              <stop offset="100%" stopColor="#8EC9AE" />
            </linearGradient>
          </defs>

          {/* Distant Misty Mountains */}
          <path
            d="M0 120 Q75 58 155 104 Q225 46 310 98 Q372 64 430 108 L430 155 L0 155 Z"
            fill="url(#hillBack)"
          />
          <path
            d="M0 132 Q110 82 210 122 Q325 78 430 124 L430 160 L0 160 Z"
            fill="#74B89B"
            opacity="0.7"
          />

          {/* Shimmering Lake */}
          <rect x="0" y="138" width="430" height="44" fill="url(#lakeGrad)" />
          <path d="M55 152 H120 M280 156 H365 M145 166 H195" stroke="#E0F7F1" strokeWidth="2" strokeLinecap="round" opacity="0.65" />

          {/* Green Hillside Shore */}
          <path d="M0 168 Q120 152 215 164 Q310 152 430 168 L430 230 L0 230 Z" fill="#52B788" />

          {/* Perspective Road tapering toward the lake */}
          <polygon points="188,162 242,162 335,230 95,230" fill="#495057" />
          <polygon points="188,162 193,162 106,230 95,230" fill="#E9ECEF" opacity="0.7" />
          <polygon points="237,162 242,162 335,230 324,230" fill="#E9ECEF" opacity="0.7" />
          <line
            x1="215"
            y1="165"
            x2="215"
            y2="228"
            stroke="#FFFDF7"
            strokeWidth="3"
            strokeDasharray="10 8"
          />

          {/* Left Cypress / Pine Trees */}
          {[
            { x: 26, y: 175, s: 1.05 },
            { x: 64, y: 162, s: 0.85 },
            { x: 94, y: 155, s: 0.65 },
          ].map((tree, i) => (
            <g key={`lt-${i}`} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}>
              <rect x="-3" y="0" width="6" height="18" fill="#5D4037" />
              <polygon points="0,-58 -22,-18 22,-18" fill="#1B4332" />
              <polygon points="0,-44 -26,-2 26,-2" fill="#2D6A4F" />
              <polygon points="0,-28 -28,8 28,8" fill="#40916C" />
            </g>
          ))}

          {/* Right Cypress / Pine Trees */}
          {[
            { x: 404, y: 175, s: 1.05 },
            { x: 366, y: 162, s: 0.85 },
            { x: 336, y: 155, s: 0.65 },
          ].map((tree, i) => (
            <g key={`rt-${i}`} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}>
              <rect x="-3" y="0" width="6" height="18" fill="#5D4037" />
              <polygon points="0,-58 -22,-18 22,-18" fill="#1B4332" />
              <polygon points="0,-44 -26,-2 26,-2" fill="#2D6A4F" />
              <polygon points="0,-28 -28,8 28,8" fill="#40916C" />
            </g>
          ))}

          {/* Bunting Poles */}
          <rect x="64" y="42" width="5" height="132" rx="2.5" fill="#7F4F24" />
          <rect x="361" y="42" width="5" height="132" rx="2.5" fill="#7F4F24" />

          {/* Swaying Festive Bunting Flags (ফেস্টুন) - Row 1 */}
          <motion.g
            animate={{ rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '215px', originY: '48px' }}
          >
            <path d="M68 48 Q215 92 362 48" stroke="#582F0E" strokeWidth="1.8" fill="none" />
            {[
              { x: 86, y: 55, c: '#D62828' },
              { x: 112, y: 63, c: '#F4A91E' },
              { x: 138, y: 68, c: '#006A4E' },
              { x: 164, y: 71, c: '#EC4899' },
              { x: 190, y: 73, c: '#3B82F6' },
              { x: 216, y: 74, c: '#D62828' },
              { x: 242, y: 73, c: '#F4A91E' },
              { x: 268, y: 71, c: '#006A4E' },
              { x: 294, y: 67, c: '#EC4899' },
              { x: 320, y: 62, c: '#3B82F6' },
              { x: 344, y: 54, c: '#F4A91E' },
            ].map((flag, idx) => (
              <polygon
                key={`b1-${idx}`}
                points={`${flag.x - 8},${flag.y - 2} ${flag.x + 8},${flag.y - 2} ${flag.x},${flag.y + 16}`}
                fill={flag.c}
              />
            ))}
          </motion.g>

          {/* Swaying Festive Bunting Flags - Row 2 */}
          <motion.g
            animate={{ rotate: [1.1, -1.1, 1.1] }}
            transition={{ duration: 4.3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '215px', originY: '82px' }}
          >
            <path d="M68 82 Q215 124 362 82" stroke="#582F0E" strokeWidth="1.6" fill="none" />
            {[
              { x: 96, y: 92, c: '#006A4E' },
              { x: 124, y: 99, c: '#D62828' },
              { x: 154, y: 104, c: '#F4A91E' },
              { x: 184, y: 106, c: '#3B82F6' },
              { x: 215, y: 107, c: '#EC4899' },
              { x: 246, y: 106, c: '#006A4E' },
              { x: 276, y: 104, c: '#D62828' },
              { x: 306, y: 98, c: '#F4A91E' },
              { x: 334, y: 90, c: '#3B82F6' },
            ].map((flag, idx) => (
              <polygon
                key={`b2-${idx}`}
                points={`${flag.x - 7},${flag.y - 2} ${flag.x + 7},${flag.y - 2} ${flag.x},${flag.y + 14}`}
                fill={flag.c}
              />
            ))}
          </motion.g>
        </svg>
      </div>

      {/* First Horizontal Highway Road with Flower-Decorated Red Convertible */}
      <RoadTrack wheelRotation={wheelRotation} carDirection="ltr" />
    </section>
  );
}
