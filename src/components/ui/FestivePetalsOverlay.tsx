'use client';

import React from 'react';
import { motion } from 'framer-motion';

const PETALS = [
  { left: '8%', delay: 0, duration: 8.5, size: 8, color: '#F4A91E' },
  { left: '22%', delay: 1.8, duration: 9.2, size: 7, color: '#D62828' },
  { left: '38%', delay: 3.4, duration: 7.8, size: 9, color: '#FBBF24' },
  { left: '55%', delay: 0.9, duration: 9.6, size: 7, color: '#FB7185' },
  { left: '72%', delay: 2.5, duration: 8.2, size: 8, color: '#F4A91E' },
  { left: '88%', delay: 4.1, duration: 9.0, size: 7, color: '#D62828' },
];

/**
 * Lightweight, GPU-accelerated drifting marigold & rose petals overlay
 * active after the opening gatefold sequence completes.
 */
export function FestivePetalsOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 overflow-hidden"
    >
      {PETALS.map((p, idx) => (
        <motion.span
          key={idx}
          initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: '108vh',
            x: [0, 14, -12, 8, 0],
            rotate: [0, 140, 260, 360],
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.3,
            backgroundColor: p.color,
          }}
          className="absolute top-0 rounded-full opacity-70 shadow-xs"
        />
      ))}
    </div>
  );
}
