'use client';

import React from 'react';
import { motion, type MotionValue } from 'framer-motion';

interface CngAutoRickshawProps {
  wheelRotation?: MotionValue<number>;
  flipped?: boolean;
  className?: string;
}

function CngWheel({
  cx,
  cy,
  wheelRotation,
}: {
  cx: number;
  cy: number;
  wheelRotation?: MotionValue<number>;
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <motion.g style={wheelRotation ? { rotate: wheelRotation } : undefined}>
        <circle r="10.5" fill="#1D1E20" />
        <circle r="6" fill="#CED4DA" />
        <line x1="-5" y1="0" x2="5" y2="0" stroke="#495057" strokeWidth="1.5" />
        <line x1="0" y1="-5" x2="0" y2="5" stroke="#495057" strokeWidth="1.5" />
        <circle r="2.3" fill="#127C49" />
      </motion.g>
    </g>
  );
}

/**
 * Iconic Bangladeshi green CNG auto-rickshaw.
 */
export function CngAutoRickshaw({
  wheelRotation,
  flipped = false,
  className = 'w-28 h-auto',
}: CngAutoRickshawProps) {
  return (
    <svg
      viewBox="0 0 130 82"
      className={`${className} ${flipped ? '-scale-x-100' : ''}`}
      fill="none"
      aria-label="Bangladeshi green CNG auto-rickshaw"
    >
      {/* Ground shadow */}
      <ellipse cx="64" cy="74" rx="50" ry="4.5" fill="rgba(0,0,0,0.2)" />

      {/* Black canvas canopy roof */}
      <path
        d="M22 33 C24 14, 40 10, 80 11 C94 12, 102 20, 104 33 Z"
        fill="#212529"
        stroke="#0F1113"
        strokeWidth="1.2"
      />

      {/* Side passenger cabin */}
      <path
        d="M18 33 L106 33 L112 50 L112 61 L18 61 Z"
        fill="#15803D"
        stroke="#0B4F24"
        strokeWidth="1.3"
      />

      {/* Front nose shield */}
      <path
        d="M90 33 L103 33 L115 50 L114 62 L92 62 Z"
        fill="#16A34A"
        stroke="#0B4F24"
        strokeWidth="1.3"
      />

      {/* Windshield glass */}
      <path d="M90 16 L101 32 L92 32 L84 16 Z" fill="#BAE6FD" opacity="0.85" />

      {/* Cabin windows & protective grill bars */}
      <rect x="26" y="20" width="24" height="16" rx="2" fill="#D1FAE5" opacity="0.65" />
      <rect x="54" y="20" width="24" height="16" rx="2" fill="#D1FAE5" opacity="0.65" />
      <line x1="26" y1="28" x2="78" y2="28" stroke="#1F2937" strokeWidth="1.2" />

      {/* Yellow & red Dhaka CNG identification stripe */}
      <rect x="19" y="45" width="92" height="4.5" fill="#FACC15" />
      <rect x="19" y="49.5" width="92" height="2" fill="#DC2626" />

      {/* Headlight */}
      <circle cx="113" cy="48" r="3.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />

      {/* Fenders */}
      <path d="M22 61 C22 49, 44 49, 44 61 Z" fill="#0B4F24" />
      <path d="M88 61 C88 49, 110 49, 110 61 Z" fill="#0B4F24" />

      {/* Wheels */}
      <CngWheel cx={33} cy={63} wheelRotation={wheelRotation} />
      <CngWheel cx={99} cy={63} wheelRotation={wheelRotation} />
    </svg>
  );
}
