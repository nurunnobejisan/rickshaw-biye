'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RickshawBorderFrameProps {
  children: React.ReactNode;
  hanging?: boolean;
  variant?: 'ivory' | 'royal';
  className?: string;
}

/**
 * Ornate geometric Bangladeshi rickshaw-art mosaic frame.
 * Features interlocking vibrant triangles, corner rosettes, and optional hanging cords.
 */
export function RickshawBorderFrame({
  children,
  hanging = true,
  variant = 'ivory',
  className = '',
}: RickshawBorderFrameProps) {
  const isRoyal = variant === 'royal';

  const mosaicStyle: React.CSSProperties = {
    backgroundImage: `
      linear-gradient(135deg, #D62828 25%, transparent 25%),
      linear-gradient(225deg, #F4A91E 25%, transparent 25%),
      linear-gradient(45deg, #006A4E 25%, transparent 25%),
      linear-gradient(315deg, #F7D154 25%, #8B1E2B 25%)
    `,
    backgroundPosition: '12px 0, 12px 0, 0 0, 0 0',
    backgroundSize: '24px 24px',
    backgroundRepeat: 'repeat',
  };

  return (
    <div className={`relative w-full ${className}`}>
      {hanging && (
        <div className="relative mx-auto h-10 w-56 select-none" aria-hidden="true">
          <svg
            viewBox="0 0 224 40"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            {/* Top pins */}
            <circle cx="38" cy="4" r="3.5" fill={isRoyal ? '#F4A91E' : '#3E2723'} />
            <circle cx="186" cy="4" r="3.5" fill={isRoyal ? '#F4A91E' : '#3E2723'} />
            {/* Hanging cords */}
            <line
              x1="38"
              y1="4"
              x2="24"
              y2="40"
              stroke={isRoyal ? '#F4A91E' : '#5D4037'}
              strokeWidth="1.8"
            />
            <line
              x1="186"
              y1="4"
              x2="200"
              y2="40"
              stroke={isRoyal ? '#F4A91E' : '#5D4037'}
              strokeWidth="1.8"
            />
            {/* Small brass hooks at frame edge */}
            <circle cx="24" cy="39" r="3" fill="#F4A91E" stroke="#7C1423" strokeWidth="1" />
            <circle cx="200" cy="39" r="3" fill="#F4A91E" stroke="#7C1423" strokeWidth="1" />
          </svg>
        </div>
      )}

      <motion.div
        animate={hanging ? { rotate: [-0.35, 0.35, -0.35] } : undefined}
        transition={
          hanging
            ? { duration: 6, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        style={mosaicStyle}
        className="relative rounded-2xl p-3 shadow-[0_14px_34px_rgba(32,20,12,0.18)] ring-2 ring-[#7C1423]/80"
      >
        {/* Inner golden rickshaw border */}
        <div
          className={`relative rounded-xl border-[3px] p-1 ${
            isRoyal
              ? 'border-[#F4A91E] bg-[#16124A]'
              : 'border-[#F4A91E] bg-[#FFFDF7]'
          }`}
        >
          {/* Decorative corner diamonds */}
          {[
            'top-1.5 left-1.5',
            'top-1.5 right-1.5',
            'bottom-1.5 left-1.5',
            'bottom-1.5 right-1.5',
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`pointer-events-none absolute ${pos} z-10 h-2.5 w-2.5 rotate-45 border border-[#D62828] bg-[#F4A91E]`}
            />
          ))}

          <div
            className={`relative rounded-lg border border-dashed px-4 py-5 ${
              isRoyal
                ? 'border-[#F4A91E]/55 bg-gradient-to-b from-[#17134F] via-[#130F42] to-[#0E0B34] text-[#FFFDF7]'
                : 'border-[#006A4E]/35 bg-[#FFFDF7] text-[#1D1B1A]'
            }`}
          >
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
