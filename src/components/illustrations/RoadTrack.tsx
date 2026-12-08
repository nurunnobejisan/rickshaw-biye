'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { WeddingCar } from './WeddingCar';
import { CngAutoRickshaw } from './CngAutoRickshaw';

interface RoadTrackProps {
  wheelRotation: MotionValue<number>;
  showCng?: boolean;
  carDirection?: 'ltr' | 'rtl';
  cngDirection?: 'ltr' | 'rtl';
  nightMode?: boolean;
  className?: string;
}

/**
 * Continuous scroll-driven road segment.
 * Tracks section scroll with `useScroll` + `useSpring` to drive the wedding car smoothly
 * across the asphalt road while rotating its wheels in sync with page scroll.
 */
export function RoadTrack({
  wheelRotation,
  showCng = false,
  carDirection = 'ltr',
  cngDirection = 'rtl',
  nightMode = false,
  className = '',
}: RoadTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  const smoothSectionProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 26,
    mass: 0.35,
  });

  const carX = useTransform(
    smoothSectionProgress,
    [0, 1],
    carDirection === 'ltr' ? ['-25%', '62%'] : ['65%', '-25%']
  );

  const cngX = useTransform(
    smoothSectionProgress,
    [0, 1],
    cngDirection === 'rtl' ? ['82%', '-15%'] : ['-15%', '82%']
  );

  return (
    <div ref={trackRef} className={`relative w-full overflow-hidden select-none ${className}`}>
      {/* Roadside greenery or night curb */}
      <div
        className={`relative h-5 w-full ${
          nightMode
            ? 'bg-gradient-to-b from-[#161442] to-[#1D234A]'
            : 'bg-gradient-to-b from-transparent via-[#74C69D]/40 to-[#52B788]'
        }`}
      >
        {/* Decorative roadside bushes / lights */}
        <div className="flex h-full items-end justify-between px-4 opacity-80">
          {Array.from({ length: 7 }).map((_, i) =>
            nightMode ? (
              <span
                key={i}
                className="mb-1 h-1.5 w-1.5 rounded-full bg-[#FFD166] shadow-[0_0_8px_#FFD166]"
              />
            ) : (
              <span
                key={i}
                className="h-3 w-7 rounded-t-full bg-[#40916C]/70"
              />
            )
          )}
        </div>
      </div>

      {/* Asphalt Highway */}
      <div
        className={`relative h-20 w-full border-y-2 ${
          nightMode
            ? 'border-[#3D405B] bg-[#222538]'
            : 'border-[#6C757D] bg-[#3A3F47]'
        }`}
      >
        {/* Top shoulder line */}
        <div className="absolute inset-x-0 top-1.5 h-[1.5px] bg-white/30" />

        {/* Dashed center lane divider */}
        <div
          className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 opacity-80"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, #FFFDF7 0, #FFFDF7 22px, transparent 22px, transparent 42px)',
          }}
        />

        {/* Passing Bangladeshi CNG auto-rickshaw in upper lane */}
        {showCng && (
          <motion.div
            style={{ x: cngX }}
            className="pointer-events-none absolute -top-6 left-0 z-10 w-full"
          >
            <CngAutoRickshaw
              wheelRotation={wheelRotation}
              flipped={cngDirection === 'rtl'}
              className="h-auto w-24 drop-shadow-md"
            />
          </motion.div>
        )}

        {/* Flower-decorated red vintage convertible wedding car */}
        <motion.div
          style={{ x: carX }}
          className="pointer-events-none absolute -top-4 left-0 z-20 w-full"
        >
          <WeddingCar
            wheelRotation={wheelRotation}
            flipped={carDirection === 'rtl'}
            className="h-auto w-40 drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)]"
          />
        </motion.div>

        {/* Bottom shoulder line */}
        <div className="absolute inset-x-0 bottom-1.5 h-[1.5px] bg-white/25" />
      </div>

      {/* Lower grass verge */}
      <div
        className={`h-3 w-full ${
          nightMode ? 'bg-[#121036]' : 'bg-[#40916C]'
        }`}
      />
    </div>
  );
}
