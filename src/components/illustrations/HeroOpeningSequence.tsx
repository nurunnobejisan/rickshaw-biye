'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, type MotionValue } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useWedding } from '@/components/context/WeddingContext';
import { pickText } from '@/lib/i18n';
import { RickshawBorderFrame } from './RickshawBorderFrame';
import { WeddingCar } from './WeddingCar';
import { GroomReaction } from './GroomReaction';

export type OpeningPhase = 'locked' | 'card-lifting' | 'road-zoom' | 'opened';

interface HeroOpeningSequenceProps {
  phase: OpeningPhase;
  onPhaseChange: (phase: OpeningPhase) => void;
  onStartMusic: () => void;
  onScrollDownClick: () => void;
  wheelRotation: MotionValue<number>;
}

export function HeroOpeningSequence({
  phase,
  onPhaseChange,
  onStartMusic,
  onScrollDownClick,
  wheelRotation,
}: HeroOpeningSequenceProps) {
  const { config, lang } = useWedding();
  const [showScrollPill, setShowScrollPill] = useState(false);

  const isLocked = phase === 'locked';
  const isLiftingOrBeyond = phase !== 'locked';
  const isZoomOrBeyond = phase === 'road-zoom' || phase === 'opened';
  const isOpened = phase === 'opened';

  useEffect(() => {
    if (phase === 'card-lifting') {
      const t1 = window.setTimeout(() => onPhaseChange('road-zoom'), 800);
      return () => window.clearTimeout(t1);
    }
    if (phase === 'road-zoom') {
      const t2 = window.setTimeout(() => onPhaseChange('opened'), 1400);
      return () => window.clearTimeout(t2);
    }
    if (phase === 'opened') {
      const t3 = window.setTimeout(() => setShowScrollPill(true), 1000);
      return () => window.clearTimeout(t3);
    }
  }, [phase, onPhaseChange]);

  const handleOpenClick = () => {
    if (phase !== 'locked') return;
    onStartMusic();
    onPhaseChange('card-lifting');
  };

  const groomName = pickText(config.couple.groom.name, lang);
  const brideName = pickText(config.couple.bride.name, lang);

  return (
    <section className="relative flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FBF6E8] via-[#F6F8F5] to-[#EAF2EA]">
      {/* Warm Mint-Cream Sky, Glowing Sun, Drifting Clouds, Birds & Misty Hills */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <svg
          viewBox="0 0 430 820"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="heroSkyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBECC8" />
              <stop offset="28%" stopColor="#F7F4EA" />
              <stop offset="58%" stopColor="#EEF5EF" />
              <stop offset="100%" stopColor="#E7EFE6" />
            </linearGradient>
            <radialGradient id="heroSunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#FCD34D" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FCD34D" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heroSunCore" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF7C2" />
              <stop offset="100%" stopColor="#F59E0B" />
            </radialGradient>
            <filter id="cloudBlur">
              <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" />
            </filter>
          </defs>

          {/* Soft warm mint sky */}
          <rect width="430" height="820" fill="url(#heroSkyGrad)" />

          {/* Warm sun glow */}
          <motion.circle
            cx="332"
            cy="132"
            r="88"
            fill="url(#heroSunGlow)"
            animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="332"
            cy="132"
            r="26"
            fill="url(#heroSunCore)"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Sun rays */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => (
            <motion.line
              key={a}
              x1={332 + Math.cos((a * Math.PI) / 180) * 38}
              y1={132 + Math.sin((a * Math.PI) / 180) * 38}
              x2={332 + Math.cos((a * Math.PI) / 180) * (i % 2 === 0 ? 58 : 50)}
              y2={132 + Math.sin((a * Math.PI) / 180) * (i % 2 === 0 ? 58 : 50)}
              stroke="#FCD34D"
              strokeWidth={i % 2 === 0 ? 2.2 : 1.4}
              strokeLinecap="round"
              animate={{ opacity: [0.35, 0.8, 0.35] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.08 }}
            />
          ))}

          {/* Drifting clouds (soft white) */}
          <motion.g
            animate={{ x: [-30, 35, -30] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.92"
            filter="url(#cloudBlur)"
          >
            <ellipse cx="82" cy="108" rx="58" ry="20" fill="#FFFFFF" />
            <ellipse cx="118" cy="98" rx="40" ry="18" fill="#FFFFFF" />
            <ellipse cx="52" cy="112" rx="30" ry="14" fill="#FFFFFF" />
            <ellipse cx="92" cy="118" rx="38" ry="12" fill="#F8FAFC" />
          </motion.g>

          <motion.g
            animate={{ x: [30, -28, 30] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.82"
            filter="url(#cloudBlur)"
          >
            <ellipse cx="300" cy="198" rx="62" ry="19" fill="#FFFFFF" />
            <ellipse cx="266" cy="190" rx="38" ry="16" fill="#FFFFFF" />
            <ellipse cx="338" cy="202" rx="30" ry="13" fill="#FFFFFF" />
            <ellipse cx="305" cy="208" rx="36" ry="11" fill="#F8FAFC" />
          </motion.g>

          <motion.g
            animate={{ x: [-15, 20, -15] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.55"
          >
            <ellipse cx="210" cy="72" rx="44" ry="13" fill="#FFFFFF" />
            <ellipse cx="236" cy="68" rx="26" ry="11" fill="#FFFFFF" />
          </motion.g>

          {/* Flying birds */}
          <motion.g
            animate={{ x: [-20, 30, -20], y: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            stroke="#5B6F68"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          >
            <path d="M148 156 Q155 149 162 156 Q169 149 176 156" />
            <path d="M184 142 Q190 136 196 142 Q202 136 208 142" />
            <path d="M118 176 Q123 171 128 176 Q133 171 138 176" />
          </motion.g>
          <motion.g
            animate={{ x: [15, -18, 15], y: [0, 6, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            stroke="#5B6F68"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          >
            <path d="M58 228 Q63 223 68 228 Q73 223 78 228" />
          </motion.g>

          {/* Distant misty hills (soft sage, matching reference) */}
          <path d="M0 430 Q95 355 215 405 Q335 345 430 410 L430 820 L0 820 Z" fill="#DCE6DC" />
          <path d="M0 478 Q125 408 220 455 Q335 405 430 465 L430 820 L0 820 Z" fill="#C5D8C8" />
          <path d="M0 525 Q110 470 215 500 Q330 462 430 515 L430 820 L0 820 Z" fill="#A9C7AE" />

          {/* Grass valley floor */}
          <path d="M0 565 Q215 540 430 565 L430 820 L0 820 Z" fill="#86AE8C" />
          <path d="M0 610 Q215 592 430 610 L430 820 L0 820 Z" fill="#78A580" />

          {/* Lakeside shimmer (soft) */}
          <motion.ellipse
            cx="215"
            cy="548"
            rx="118"
            ry="16"
            fill="#BFE3F2"
            opacity="0.55"
            animate={{ rx: [112, 124, 112], opacity: [0.45, 0.65, 0.45] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.ellipse
            cx="215"
            cy="548"
            rx="72"
            ry="8"
            fill="#E8F6FB"
            opacity="0.7"
            animate={{ rx: [66, 78, 66], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Tiny sparkling stars/sparkles in the warm sky */}
          {[
            { cx: 52, cy: 168, r: 2.2, d: 0 },
            { cx: 392, cy: 96, r: 1.8, d: 0.6 },
            { cx: 255, cy: 58, r: 1.6, d: 1.1 },
            { cx: 150, cy: 86, r: 1.5, d: 1.7 },
          ].map((s, i) => (
            <motion.circle
              key={i}
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              fill="#FDE68A"
              animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.8, 1.3, 0.8] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: s.d }}
            />
          ))}
        </svg>
      </div>

      {/* Festive marigold toran (top corners) */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isZoomOrBeyond ? 0 : 1, y: isZoomOrBeyond ? -30 : 0 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute top-0 left-0 z-20 w-28"
      >
        <svg viewBox="0 0 120 140" className="h-auto w-full" fill="none">
          <path d="M0 0 Q40 30 60 90" stroke="#6B7C45" strokeWidth="2.5" />
          <path d="M0 20 Q30 45 45 95" stroke="#7A8B52" strokeWidth="2" />
          {[
            [10, 18], [22, 32], [34, 48], [44, 64], [52, 80], [58, 95]
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="7" fill={i % 2 === 0 ? '#F59E0B' : '#FBBF24'} />
              <circle cx={cx} cy={cy} r="4" fill={i % 2 === 0 ? '#FDE68A' : '#FEF3C7'} />
              <circle cx={cx} cy={cy} r="1.5" fill="#D97706" />
            </g>
          ))}
          <ellipse cx="62" cy="100" rx="5" ry="8" fill="#2F855A" />
        </svg>
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isZoomOrBeyond ? 0 : 1, y: isZoomOrBeyond ? -30 : 0 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute top-0 right-0 z-20 w-28 -scale-x-100"
      >
        <svg viewBox="0 0 120 140" className="h-auto w-full" fill="none">
          <path d="M0 0 Q40 30 60 90" stroke="#6B7C45" strokeWidth="2.5" />
          <path d="M0 20 Q30 45 45 95" stroke="#7A8B52" strokeWidth="2" />
          {[
            [10, 18], [22, 32], [34, 48], [44, 64], [52, 80], [58, 95]
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="7" fill={i % 2 === 0 ? '#F59E0B' : '#FBBF24'} />
              <circle cx={cx} cy={cy} r="4" fill={i % 2 === 0 ? '#FDE68A' : '#FEF3C7'} />
              <circle cx={cx} cy={cy} r="1.5" fill="#D97706" />
            </g>
          ))}
          <ellipse cx="62" cy="100" rx="5" ry="8" fill="#2F855A" />
        </svg>
      </motion.div>

      {/* Left & Right Evergreen Pine Tree Clusters (Part outward during road-zoom) */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: isZoomOrBeyond ? 1.15 : 1,
          x: isZoomOrBeyond ? -18 : 0,
        }}
        transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
        className="pointer-events-none absolute bottom-24 left-0 z-10 w-32 origin-bottom-left"
      >
        <svg viewBox="0 0 130 220" className="h-auto w-full" fill="none">
          <g transform="translate(22, 175)">
            <rect x="-4" y="0" width="8" height="32" fill="#4A3525" />
            <polygon points="0,-95 -30,-30 30,-30" fill="#1B4332" />
            <polygon points="0,-70 -36,-4 36,-4" fill="#2D6A4F" />
            <polygon points="0,-42 -40,18 40,18" fill="#40916C" />
          </g>
          <g transform="translate(64, 185) scale(0.75)">
            <rect x="-4" y="0" width="8" height="28" fill="#4A3525" />
            <polygon points="0,-85 -28,-25 28,-25" fill="#1B4332" />
            <polygon points="0,-58 -34,2 34,2" fill="#2D6A4F" />
          </g>
        </svg>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{
          scale: isZoomOrBeyond ? 1.15 : 1,
          x: isZoomOrBeyond ? 18 : 0,
        }}
        transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
        className="pointer-events-none absolute right-0 bottom-24 z-10 w-32 origin-bottom-right"
      >
        <svg viewBox="0 0 130 220" className="h-auto w-full" fill="none">
          <g transform="translate(108, 175)">
            <rect x="-4" y="0" width="8" height="32" fill="#4A3525" />
            <polygon points="0,-95 -30,-30 30,-30" fill="#1B4332" />
            <polygon points="0,-70 -36,-4 36,-4" fill="#2D6A4F" />
            <polygon points="0,-42 -40,18 40,18" fill="#40916C" />
          </g>
          <g transform="translate(66, 185) scale(0.75)">
            <rect x="-4" y="0" width="8" height="28" fill="#4A3525" />
            <polygon points="0,-85 -28,-25 28,-25" fill="#1B4332" />
            <polygon points="0,-58 -34,2 34,2" fill="#2D6A4F" />
          </g>
        </svg>
      </motion.div>

      {/* Straight Vertical Perspective Asphalt Road (Morphs out during road-zoom) */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isZoomOrBeyond ? 0 : 1,
          scaleY: isZoomOrBeyond ? 0.35 : 1,
        }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[36vh] origin-bottom"
      >
        <svg viewBox="0 0 430 300" preserveAspectRatio="none" className="h-full w-full" fill="none">
          {/* Grass banks */}
          <polygon points="0,0 430,0 430,300 0,300" fill="#74A57F" opacity="0.45" />
          {/* Perspective asphalt road */}
          <polygon points="186,0 244,0 350,300 80,300" fill="#5C636A" />
          {/* White edge shoulders */}
          <polygon points="186,0 191,0 92,300 80,300" fill="#F8FAFC" opacity="0.7" />
          <polygon points="239,0 244,0 350,300 338,300" fill="#F8FAFC" opacity="0.7" />
          {/* Dashed center line */}
          <line
            x1="215"
            y1="8"
            x2="215"
            y2="295"
            stroke="#FFFDF9"
            strokeWidth="3.5"
            strokeDasharray="16 14"
          />
          {/* Two small festive flag poles along roadside */}
          <rect x="148" y="45" width="3" height="36" fill="#5D4037" />
          <polygon points="151,45 167,51 151,57" fill="#C83E37" />
          <rect x="279" y="45" width="3" height="36" fill="#5D4037" />
          <polygon points="279,45 263,51 279,57" fill="#E9B44C" />
        </svg>
      </motion.div>

      {/* Two Tall Wooden Poles + Two Sagging Rows of Colorful Triangular Bunting Flags */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.9, scale: 1, y: 0 }}
        animate={
          isZoomOrBeyond
            ? { scale: 2.8, y: '120%', opacity: 0 }
            : { scale: 1, y: 0, opacity: 1 }
        }
        transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-20 z-10 mx-auto w-full max-w-[430px] origin-bottom"
      >
        <svg viewBox="0 0 430 220" className="h-auto w-full" fill="none">
          {/* Wooden poles */}
          <rect x="58" y="24" width="7" height="196" rx="3" fill="#6D4C41" />
          <rect x="365" y="24" width="7" height="196" rx="3" fill="#6D4C41" />

          {/* Row 1 swaying bunting */}
          <motion.g
            animate={{ rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '215px', originY: '32px' }}
          >
            <path d="M62 32 Q215 88 368 32" stroke="#4E342E" strokeWidth="2" fill="none" />
            {[
              { x: 86, y: 42, c: '#C83E37' },
              { x: 118, y: 52, c: '#F1C40F' },
              { x: 150, y: 58, c: '#2563EB' },
              { x: 182, y: 61, c: '#1B5E20' },
              { x: 215, y: 62, c: '#C83E37' },
              { x: 248, y: 61, c: '#F1C40F' },
              { x: 280, y: 58, c: '#2563EB' },
              { x: 312, y: 52, c: '#1B5E20' },
              { x: 344, y: 42, c: '#C83E37' },
            ].map((f, i) => (
              <polygon
                key={`b1-${i}`}
                points={`${f.x - 10},${f.y - 2} ${f.x + 10},${f.y - 2} ${f.x},${f.y + 20}`}
                fill={f.c}
              />
            ))}
          </motion.g>

          {/* Row 2 swaying bunting */}
          <motion.g
            animate={{ rotate: [1, -1, 1] }}
            transition={{ duration: 3.7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '215px', originY: '72px' }}
          >
            <path d="M62 72 Q215 124 368 72" stroke="#4E342E" strokeWidth="1.8" fill="none" />
            {[
              { x: 96, y: 84, c: '#1B5E20' },
              { x: 130, y: 93, c: '#C83E37' },
              { x: 164, y: 98, c: '#F1C40F' },
              { x: 198, y: 100, c: '#2563EB' },
              { x: 232, y: 100, c: '#C83E37' },
              { x: 266, y: 97, c: '#1B5E20' },
              { x: 300, y: 92, c: '#F1C40F' },
              { x: 334, y: 83, c: '#2563EB' },
            ].map((f, i) => (
              <polygon
                key={`b2-${i}`}
                points={`${f.x - 9},${f.y - 2} ${f.x + 9},${f.y - 2} ${f.x},${f.y + 18}`}
                fill={f.c}
              />
            ))}
          </motion.g>
        </svg>
      </motion.div>

      {/* Floating festive sparkles/butterflies/petals on the front */}
      <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
        {[
          { left: '10%', top: '16%', size: 16, delay: 0, dur: 5.5, icon: '🦋' },
          { left: '82%', top: '20%', size: 14, delay: 0.8, dur: 6.2, icon: '✨' },
          { left: '16%', top: '64%', size: 14, delay: 1.4, dur: 5.8, icon: '🌼' },
          { left: '84%', top: '60%', size: 15, delay: 0.3, dur: 6.5, icon: '🌸' },
          { left: '50%', top: '12%', size: 12, delay: 1.9, dur: 5.2, icon: '✨' },
          { left: '28%', top: '74%', size: 13, delay: 2.2, dur: 6.8, icon: '🌼' },
          { left: '72%', top: '72%', size: 13, delay: 1.1, dur: 6.1, icon: '✦' },
          { left: '6%', top: '44%', size: 11, delay: 2.6, dur: 7.0, icon: '✨' },
        ].map((b, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: b.left, top: b.top, fontSize: b.size }}
            animate={{
              y: [0, -16, 2, -10, 0],
              x: [0, 10, -6, 6, 0],
              rotate: [0, 10, -10, 6, 0],
              opacity: [0.45, 0.95, 0.55, 0.9, 0.45],
            }}
            transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
          >
            <span style={{ filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.12))' }}>{b.icon}</span>
          </motion.div>
        ))}
      </div>


      {/* STAGE 0 -> 1: Hanging Gatefold Card + Top Sunburst Arch + CTA Button */}
      <AnimatePresence>
        {!isZoomOrBeyond && (
          <motion.div
            initial={{ y: 0, opacity: 1 }}
            animate={
              isLiftingOrBeyond
                ? { y: '-130%', opacity: 0 }
                : { y: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-30 mx-auto flex w-[88%] max-w-[368px] flex-col items-center pt-4"
          >
            {/* Soft festive glow behind card */}
            <div className="pointer-events-none absolute top-10 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(253,224,71,0.28),rgba(244,169,30,0.12)_45%,rgba(255,255,255,0)_72%)] blur-2xl" />

            {/* Top Sunburst Arch peeking behind the card */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none -mb-8 w-52 select-none"
              aria-hidden="true"
            >
              <svg viewBox="0 0 210 75" className="h-auto w-full" fill="none">
                <path d="M10 75 A95 95 0 0 1 200 75 Z" fill="#C83E37" />
                <path d="M30 75 A75 75 0 0 1 180 75 Z" fill="#E67E22" />
                <path d="M52 75 A53 53 0 0 1 158 75 Z" fill="#F1C40F" />
                <path d="M72 75 A33 33 0 0 1 138 75 Z" fill="#FDE68A" opacity="0.9" />
              </svg>
            </motion.div>

            <RickshawBorderFrame hanging variant="ivory">
              <div className="text-center">
                <p className="text-xs font-bold tracking-wide text-[#1B4332]">
                  {lang === 'bn' ? 'বিয়ের নিমন্ত্রণ' : 'Wedding Invitation'}
                </p>

                <h1 className="mt-2 font-display text-3xl leading-snug font-bold text-[#B83A2D]">
                  {lang === 'bn' ? `${groomName} ও ${brideName}` : `${groomName} & ${brideName}`}
                </h1>

                <div className="mt-2.5 space-y-0.5 text-xs font-semibold text-[#3D405B]">
                  <p>{pickText(config.hero.dateLabel, lang)}</p>
                  <p>{lang === 'bn' ? 'দ্য অলিভস, বনানী, ঢাকা' : 'The Olives, Banani, Dhaka'}</p>
                </div>

                <p className="mt-3 border-t border-dashed border-[#E9B44C]/60 pt-2.5 text-[11.5px] font-semibold text-[#1B4332]">
                  {lang === 'bn'
                    ? 'আপনার ও পরিবারের উপস্থিতি কামনায়'
                    : 'Requesting the honor of your presence'}
                </p>
              </div>
            </RickshawBorderFrame>

            {/* Primary CTA Button */}
            <motion.button
              type="button"
              onClick={handleOpenClick}
              disabled={!isLocked}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              whileTap={{ scale: 0.96 }}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_25px_rgba(27,67,50,0.4)] ring-2 ring-white/90 transition-colors hover:bg-[#143326]"
            >
              <span>{lang === 'bn' ? '✦ দাওয়াত খুলুন ✦' : '✦ Open Invitation ✦'}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STAGE 3: "opened" — Hero Text Reveal */}
      {isOpened && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative z-20 mx-auto mt-16 w-[88%] max-w-[368px] text-center"
        >
          <p className="text-xs font-semibold tracking-wider text-[#1B4332]">
            {pickText(config.hero.topCaption, lang)}
          </p>

          <h1 className="mt-3 font-display text-4xl leading-tight font-bold text-[#B83A2D]">
            <span className="block">{groomName}</span>
            <span className="my-0.5 block text-2xl text-[#1B4332]">
              {lang === 'bn' ? 'ও' : '&'}
            </span>
            <span className="block">{brideName}</span>
          </h1>

          <p className="mt-3 text-sm font-semibold text-[#3A3532]">
            {pickText(config.hero.welcomeSubtitle, lang)}
          </p>

          <div className="mt-4 inline-block rounded-2xl bg-white/85 px-5 py-3 shadow-sm ring-1 ring-[#1B4332]/15 backdrop-blur-sm">
            <p className="text-xs font-bold text-[#B83A2D]">
              {pickText(config.hero.dateLabel, lang)}
            </p>
            <p className="mt-1 text-xs font-medium text-[#3D405B]">
              {lang === 'bn' ? 'দ্য অলিভস, বনানী,' : 'The Olives, Banani,'}
            </p>
            <p className="text-xs font-medium text-[#3D405B]">
              {lang === 'bn' ? 'ঢাকা ১২১৩, বাংলাদেশ' : 'Dhaka 1213, Bangladesh'}
            </p>
          </div>
          <div className="mx-auto mt-3 w-20">
            <GroomReaction mood="welcome" className="h-auto w-full" />
          </div>
        </motion.div>
      )}

      {/* STAGE 2 -> 3: Horizontal Two-Lane Asphalt Road & Wedding Car Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isZoomOrBeyond ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-20 mt-auto w-full select-none"
      >
        {/* Scroll Prompt Pill right above the parked wedding car */}
        {showScrollPill && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-3 flex justify-center"
          >
            <button
              type="button"
              onClick={onScrollDownClick}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1B4332] px-5 py-2 text-xs font-bold text-white shadow-lg ring-2 ring-white/80 transition hover:bg-[#143326]"
            >
              <span>{pickText(config.hero.scrollCta, lang)}</span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </motion.span>
            </button>
          </motion.div>
        )}

        {/* Green Grass Verge */}
        <div className="h-3 w-full bg-[#689F77]" />

        {/* Horizontal Two-Lane Asphalt Road */}
        <div className="relative h-20 w-full border-y-2 border-[#4B5563] bg-[#5C636A]">
          <div
            className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 opacity-85"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, #FFFDF9 0, #FFFDF9 22px, transparent 22px, transparent 42px)',
            }}
          />

          {/* Vintage Red Flower-Decorated Wedding Car driving in from left */}
          {isOpened && (
            <motion.div
              initial={{ x: '-120%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -top-6 right-8 z-20"
            >
              <WeddingCar
                wheelRotation={wheelRotation}
                className="h-auto w-44 drop-shadow-[0_8px_12px_rgba(0,0,0,0.3)]"
              />
            </motion.div>
          )}
        </div>

        <div className="h-2.5 w-full bg-[#4A7C59]" />
      </motion.div>
    </section>
  );
}
