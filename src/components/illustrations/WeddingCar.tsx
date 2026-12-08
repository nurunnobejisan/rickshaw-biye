'use client';

import React from 'react';
import { motion, type MotionValue } from 'framer-motion';

interface WeddingCarProps {
  wheelRotation?: MotionValue<number>;
  showGroom?: boolean;
  flipped?: boolean;
  className?: string;
}

function CarWheel({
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
        {/* Tire */}
        <circle r="15" fill="#1F2421" />
        {/* Whitewall ring */}
        <circle r="10.5" fill="#FAF7F0" />
        {/* Red rim */}
        <circle r="7.5" fill="#C81E2B" />
        {/* Spokes */}
        <line x1="-6.5" y1="0" x2="6.5" y2="0" stroke="#F4A91E" strokeWidth="1.6" />
        <line x1="0" y1="-6.5" x2="0" y2="6.5" stroke="#F4A91E" strokeWidth="1.6" />
        <line x1="-4.6" y1="-4.6" x2="4.6" y2="4.6" stroke="#F4A91E" strokeWidth="1.3" />
        <line x1="-4.6" y1="4.6" x2="4.6" y2="-4.6" stroke="#F4A91E" strokeWidth="1.3" />
        {/* Hubcap */}
        <circle r="3.2" fill="#E9ECEF" stroke="#495057" strokeWidth="0.9" />
      </motion.g>
    </g>
  );
}

/**
 * Flower-decorated red vintage convertible wedding car with groom inside
 * and Framer Motion scroll-driven rotating wheels.
 */
export function WeddingCar({
  wheelRotation,
  showGroom = true,
  flipped = false,
  className = 'w-44 h-auto',
}: WeddingCarProps) {
  return (
    <svg
      viewBox="0 0 210 98"
      className={`${className} ${flipped ? '-scale-x-100' : ''}`}
      fill="none"
      aria-label="Flower-decorated red vintage wedding car"
    >
      {/* Ground shadow */}
      <ellipse cx="105" cy="88" rx="84" ry="6" fill="rgba(0,0,0,0.22)" />

      {/* Rear luggage / flower basket accent */}
      <rect x="18" y="42" width="16" height="12" rx="3" fill="#8B5A2B" stroke="#5C3A1B" strokeWidth="1.2" />

      {/* Groom seated in convertible */}
      {showGroom && (
        <g>
          {/* Groom shoulders / cream sherwani */}
          <path d="M74 48 C74 35, 98 35, 98 48 Z" fill="#FFF8E7" stroke="#D4A373" strokeWidth="1" />
          {/* Maroon stole / shawl */}
          <path d="M84 39 L94 48 L89 48 L81 40 Z" fill="#A4161A" />
          {/* Neck & Head */}
          <rect x="83" y="30" width="6" height="6" rx="2" fill="#E0A97B" />
          <circle cx="86" cy="24" r="7.5" fill="#E6B185" />
          {/* Groom hair / beard */}
          <path d="M79 22 C79 16, 93 16, 93 22 C91 19, 81 19, 79 22 Z" fill="#2B2118" />
          <circle cx="88.5" cy="24" r="0.9" fill="#1D1B1A" />
          {/* Golden Pagri (Turban) with red kalgi */}
          <path d="M78 21 C78 13, 94 12, 95 20 C91 18, 82 18, 78 21 Z" fill="#F4A91E" stroke="#C77D00" strokeWidth="0.9" />
          <path d="M89 14 L92 8 L94 15 Z" fill="#D62828" />
          <circle cx="91.5" cy="14.5" r="1.7" fill="#FFF8E7" />
        </g>
      )}

      {/* Convertible interior rim */}
      <path d="M46 47 L122 47 L116 56 L50 56 Z" fill="#5C1A1B" />

      {/* Main vintage car body (facing right) */}
      <path
        d="M22 65 C22 50, 32 45, 48 45 L66 45 L72 48 L120 48 L130 43 L168 44 C180 45, 188 53, 189 65 L189 72 L22 72 Z"
        fill="#D62828"
        stroke="#8B1218"
        strokeWidth="1.5"
      />
      {/* Glossy highlight strip along door */}
      <path
        d="M36 53 L176 53"
        stroke="#FF7B7B"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Gold rickshaw-art pinstripe */}
      <path
        d="M32 61 L178 61"
        stroke="#F4A91E"
        strokeWidth="1.8"
        strokeDasharray="6 3"
      />

      {/* Windshield frame & glass */}
      <path d="M118 47 L128 28 L133 29 L123 48 Z" fill="#ADB5BD" stroke="#495057" strokeWidth="0.8" />
      <path d="M121 46 L128 31 L130 32 L123 47 Z" fill="#D8F3DC" opacity="0.75" />

      {/* Wheel arches */}
      <path d="M35 72 C35 55, 71 55, 71 72 Z" fill="#2B0B0E" />
      <path d="M137 72 C137 55, 173 55, 173 72 Z" fill="#2B0B0E" />

      {/* Chrome bumpers */}
      <rect x="14" y="67" width="16" height="5.5" rx="2.5" fill="#E9ECEF" stroke="#6C757D" strokeWidth="1" />
      <rect x="180" y="67" width="16" height="5.5" rx="2.5" fill="#E9ECEF" stroke="#6C757D" strokeWidth="1" />

      {/* Headlight & Taillight */}
      <ellipse cx="187" cy="55" rx="4.5" ry="5.5" fill="#FFE66D" stroke="#F4A91E" strokeWidth="1.2" />
      <ellipse cx="23" cy="56" rx="3" ry="4" fill="#FF4D6D" stroke="#8B1218" strokeWidth="1" />

      {/* Festive Flower Garlands draped across hood and door */}
      <path
        d="M42 47 Q66 64 90 50 Q114 64 136 47 Q158 58 180 48"
        stroke="#2D6A4F"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Marigold & Rose blossoms */}
      {[
        { x: 46, y: 49, c: '#FFB703' },
        { x: 58, y: 55, c: '#FF4D6D' },
        { x: 70, y: 57, c: '#FFB703' },
        { x: 83, y: 53, c: '#FFFDF7' },
        { x: 96, y: 53, c: '#FFB703' },
        { x: 109, y: 57, c: '#FF4D6D' },
        { x: 122, y: 54, c: '#FFB703' },
        { x: 135, y: 48, c: '#FF4D6D' },
        { x: 148, y: 52, c: '#FFB703' },
        { x: 162, y: 53, c: '#FFFDF7' },
        { x: 175, y: 49, c: '#FFB703' },
      ].map((f, idx) => (
        <g key={idx}>
          <circle cx={f.x} cy={f.y} r="3.6" fill={f.c} />
          <circle cx={f.x} cy={f.y} r="1.2" fill="#D62828" />
        </g>
      ))}

      {/* Hood flower bouquet */}
      <circle cx="158" cy="43" r="4.5" fill="#FF4D6D" />
      <circle cx="152" cy="44" r="3.5" fill="#FFB703" />
      <circle cx="164" cy="44" r="3.5" fill="#FFB703" />

      {/* Rotating vintage wheels */}
      <CarWheel cx={53} cy={73} wheelRotation={wheelRotation} />
      <CarWheel cx={155} cy={73} wheelRotation={wheelRotation} />
    </svg>
  );
}
