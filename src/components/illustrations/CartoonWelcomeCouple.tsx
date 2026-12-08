'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  className?: string;
}

/**
 * Cute 3D/cartoon-style Bengali bride & groom welcoming characters for the hero front.
 * Uses gradients, soft shadows, and rounded shapes for a playful 3D look.
 */
export function CartoonWelcomeCouple({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 220 170" className={className} fill="none" aria-label="Cartoon Bengali bride and groom welcome">
      <defs>
        <linearGradient id="cwSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2C9A0" />
          <stop offset="100%" stopColor="#DFA97A" />
        </linearGradient>
        <linearGradient id="cwSkin2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0C79B" />
          <stop offset="100%" stopColor="#DDA574" />
        </linearGradient>
        <linearGradient id="cwBrideDress" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#E53935" />
          <stop offset="55%" stopColor="#C62828" />
          <stop offset="100%" stopColor="#8E1B1B" />
        </linearGradient>
        <linearGradient id="cwBrideVeil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF8A80" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#D32F2F" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="cwGroomSherwani" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#FFFBEF" />
          <stop offset="100%" stopColor="#EEDCC2" />
        </linearGradient>
        <linearGradient id="cwGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="100%" stopColor="#D4A017" />
        </linearGradient>
        <radialGradient id="cwBlush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F48FB1" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#F48FB1" stopOpacity="0" />
        </radialGradient>
        <filter id="cwShadow" x="-10%" y="-5%" width="130%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#000" floodOpacity="0.18" />
        </filter>
        <filter id="cwSoft" x="-10%" y="-5%" width="130%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#000" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="110" cy="162" rx="78" ry="8" fill="rgba(0,0,0,0.16)" />

      {/* ===================== GROOM (left) ===================== */}
      <g filter="url(#cwSoft)">
        {/* Shoes */}
        <ellipse cx="72" cy="154" rx="12" ry="5" fill="#5D3A1A" />
        <ellipse cx="96" cy="154" rx="12" ry="5" fill="#5D3A1A" />
        {/* Pajama legs */}
        <path d="M74 122 L68 150 L80 150 L84 128 Z" fill="#F5ECD8" stroke="#D7C9AE" strokeWidth="0.8" />
        <path d="M90 126 L90 150 L102 150 L100 122 Z" fill="#F2E8D2" stroke="#D7C9AE" strokeWidth="0.8" />
        {/* Sherwani body */}
        <path d="M66 78 C64 92, 62 112, 70 128 L100 128 C106 112, 106 92, 104 78 Z" fill="url(#cwGroomSherwani)" stroke="#D4C4A5" strokeWidth="1" />
        {/* Sherwani front opening */}
        <path d="M85 80 L85 126" stroke="#D4C4A5" strokeWidth="1" />
        {/* Gold buttons */}
        {[86, 94, 102, 110, 118].map((y, i) => (
          <circle key={i} cx="85" cy={y} r="1.8" fill="url(#cwGold)" stroke="#B8891A" strokeWidth="0.4" />
        ))}
        {/* Collar */}
        <path d="M78 78 L85 90 L92 78" fill="#F7F0E0" stroke="#D4C4A5" strokeWidth="1" />
        {/* Dupatta / stole */}
        <path d="M68 82 C58 96, 58 118, 70 130" stroke="#8B1E2B" strokeWidth="5" strokeLinecap="round" />
        <path d="M68 82 C58 96, 58 118, 70 130" stroke="#A52A2A" strokeWidth="3" strokeLinecap="round" />
        {/* Left arm */}
        <path d="M68 86 C56 96, 54 108, 58 116" stroke="url(#cwGroomSherwani)" strokeWidth="9" strokeLinecap="round" />
        <path d="M68 86 C56 96, 54 108, 58 116" stroke="#D4C4A5" strokeWidth="1" />
        {/* Right arm (waving) */}
        <motion.g
          animate={{ rotate: [0, -18, 0, -18, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '102px', originY: '88px' }}
        >
          <path d="M102 86 C114 78, 122 68, 124 58" stroke="url(#cwGroomSherwani)" strokeWidth="9" strokeLinecap="round" />
          <path d="M102 86 C114 78, 122 68, 124 58" stroke="#D4C4A5" strokeWidth="1" />
          {/* Hand */}
          <circle cx="124" cy="56" r="5.5" fill="url(#cwSkin)" />
        </motion.g>
        {/* Left hand */}
        <circle cx="58" cy="118" r="5.5" fill="url(#cwSkin)" />
        {/* Neck */}
        <rect x="80" y="66" width="10" height="10" rx="3" fill="url(#cwSkin)" />
        {/* Face */}
        <ellipse cx="85" cy="52" rx="16" ry="17" fill="url(#cwSkin)" />
        {/* Ears */}
        <ellipse cx="69" cy="52" rx="2.5" ry="3.5" fill="#E7B98A" />
        <ellipse cx="101" cy="52" rx="2.5" ry="3.5" fill="#E7B98A" />
        {/* Hair */}
        <path d="M69 50 C69 36, 101 34, 101 50 C97 44, 73 44, 69 50 Z" fill="#2C1E14" />
        {/* Turban / Pagri */}
        <path d="M67 46 C67 30, 103 28, 103 46 C96 40, 74 40, 67 46 Z" fill="url(#cwGold)" stroke="#C4931A" strokeWidth="1" />
        <path d="M74 42 C78 36, 92 36, 96 42" stroke="#D4A017" strokeWidth="2" />
        {/* Turban jewel/kalgi */}
        <path d="M96 32 L100 24 L104 32 Z" fill="#D62828" />
        <circle cx="100" cy="31" r="2.5" fill="#FFE082" stroke="#C4931A" strokeWidth="0.5" />
        <circle cx="100" cy="31" r="1" fill="#D62828" />
        {/* Eyes */}
        <ellipse cx="79" cy="52" rx="2.2" ry="2.6" fill="#2C1E14" />
        <ellipse cx="91" cy="52" rx="2.2" ry="2.6" fill="#2C1E14" />
        <circle cx="79.8" cy="51" r="0.8" fill="#FFFFFF" />
        <circle cx="91.8" cy="51" r="0.8" fill="#FFFFFF" />
        {/* Eyebrows */}
        <path d="M75 46 Q79 44 83 46" stroke="#3A2A1A" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M87 46 Q91 44 95 46" stroke="#3A2A1A" strokeWidth="1.1" strokeLinecap="round" />
        {/* Nose */}
        <path d="M84 52 Q86 58 83 59" stroke="#C9956A" strokeWidth="1" strokeLinecap="round" />
        {/* Smile */}
        <path d="M79 63 Q85 67 91 63" stroke="#8B4A3B" strokeWidth="1.2" strokeLinecap="round" />
        {/* Blush */}
        <ellipse cx="74" cy="58" rx="3.5" ry="2.2" fill="url(#cwBlush)" />
        <ellipse cx="96" cy="58" rx="3.5" ry="2.2" fill="url(#cwBlush)" />
        {/* Mustache */}
        <path d="M80 60 Q85 63 90 60" stroke="#3A2A1A" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* ===================== BRIDE (right) ===================== */}
      <g filter="url(#cwSoft)">
        {/* Shoes */}
        <ellipse cx="138" cy="154" rx="11" ry="5" fill="#8B1E2B" />
        <ellipse cx="160" cy="154" rx="11" ry="5" fill="#8B1E2B" />
        {/* Lehenga / skirt (big, 3D layered) */}
        <path d="M126 108 C118 128, 114 146, 120 154 L178 154 C184 146, 180 128, 172 108 Z" fill="url(#cwBrideDress)" stroke="#9B1C1C" strokeWidth="1" />
        {/* Skirt gold border */}
        <path d="M120 150 C140 156, 158 156, 178 150" stroke="url(#cwGold)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M122 144 C142 149, 156 149, 176 144" stroke="#F9D976" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="3 3" />
        {/* Skirt folds */}
        <path d="M140 112 C136 130, 134 144, 136 152" stroke="#A61D1D" strokeWidth="1" />
        <path d="M150 110 C150 130, 150 144, 150 153" stroke="#A61D1D" strokeWidth="1" />
        <path d="M160 112 C164 130, 166 144, 164 152" stroke="#A61D1D" strokeWidth="1" />
        {/* Blouse / bodice */}
        <path d="M132 84 C130 94, 128 104, 130 112 L168 112 C170 104, 168 94, 166 84 Z" fill="#D32F2F" stroke="#A61D1D" strokeWidth="1" />
        {/* Gold neckline */}
        <path d="M136 86 Q149 98 162 86" stroke="url(#cwGold)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Dupatta / veil */}
        <path d="M128 78 C112 88, 108 120, 122 148" fill="none" stroke="url(#cwBrideVeil)" strokeWidth="10" strokeLinecap="round" />
        <path d="M128 78 C112 88, 108 120, 122 148" fill="none" stroke="#F9A8A8" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" opacity="0.7" />
        <path d="M170 78 C186 92, 190 120, 178 148" fill="none" stroke="url(#cwBrideVeil)" strokeWidth="10" strokeLinecap="round" />
        <path d="M170 78 C186 92, 190 120, 178 148" fill="none" stroke="#F9A8A8" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" opacity="0.7" />
        {/* Left arm */}
        <path d="M132 90 C120 100, 116 114, 120 124" stroke="#D32F2F" strokeWidth="9" strokeLinecap="round" />
        {/* Right arm (waving) */}
        <motion.g
          animate={{ rotate: [0, 16, 0, 16, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          style={{ originX: '166px', originY: '90px' }}
        >
          <path d="M166 90 C180 80, 190 70, 194 60" stroke="#D32F2F" strokeWidth="9" strokeLinecap="round" />
          {/* Bangles */}
          <circle cx="184" cy="72" r="4.5" fill="none" stroke="url(#cwGold)" strokeWidth="2" />
          <circle cx="187" cy="68" r="4" fill="none" stroke="url(#cwGold)" strokeWidth="1.8" />
          {/* Hand */}
          <circle cx="194" cy="58" r="5.5" fill="url(#cwSkin2)" />
        </motion.g>
        {/* Left hand */}
        <circle cx="120" cy="126" r="5.5" fill="url(#cwSkin2)" />
        {/* Bangles left */}
        <circle cx="124" cy="116" r="4" fill="none" stroke="url(#cwGold)" strokeWidth="1.8" />
        {/* Neck */}
        <rect x="144" y="68" width="10" height="10" rx="3" fill="url(#cwSkin2)" />
        {/* Necklace */}
        <path d="M142 78 Q149 88 156 78" stroke="url(#cwGold)" strokeWidth="2" fill="none" />
        <circle cx="149" cy="84" r="2.5" fill="#D62828" stroke="#F4A91E" strokeWidth="0.8" />
        {/* Face */}
        <ellipse cx="149" cy="54" rx="16" ry="17" fill="url(#cwSkin2)" />
        {/* Ears */}
        <ellipse cx="133" cy="54" rx="2.5" ry="3.5" fill="#E7B98A" />
        <ellipse cx="165" cy="54" rx="2.5" ry="3.5" fill="#E7B98A" />
        {/* Earrings */}
        <circle cx="133" cy="58" r="3" fill="url(#cwGold)" stroke="#C4931A" strokeWidth="0.6" />
        <circle cx="165" cy="58" r="3" fill="url(#cwGold)" stroke="#C4931A" strokeWidth="0.6" />
        <circle cx="133" cy="58" r="1.2" fill="#D62828" />
        <circle cx="165" cy="58" r="1.2" fill="#D62828" />
        {/* Hair */}
        <path d="M133 52 C133 36, 165 34, 165 52 C161 44, 137 44, 133 52 Z" fill="#1F1510" />
        {/* Maang tikka / headpiece */}
        <path d="M149 36 L149 46" stroke="url(#cwGold)" strokeWidth="1.5" />
        <circle cx="149" cy="46" r="2.5" fill="#D62828" stroke="#F4A91E" strokeWidth="0.8" />
        <path d="M137 44 Q149 34 161 44" stroke="url(#cwGold)" strokeWidth="2.2" fill="none" />
        {/* Veil over head */}
        <path d="M132 44 C132 28, 166 28, 166 44 C160 38, 138 38, 132 44 Z" fill="#D84343" opacity="0.55" />
        {/* Eyes (bigger, cute cartoon) */}
        <g>
          <ellipse cx="143" cy="54" rx="2.6" ry="3" fill="#2C1E14" />
          <ellipse cx="155" cy="54" rx="2.6" ry="3" fill="#2C1E14" />
          <circle cx="144" cy="52.8" r="1" fill="#FFFFFF" />
          <circle cx="156" cy="52.8" r="1" fill="#FFFFFF" />
          <circle cx="142.5" cy="55" r="0.5" fill="#FFFFFF" />
          <circle cx="154.5" cy="55" r="0.5" fill="#FFFFFF" />
        </g>
        {/* Eyelashes */}
        <path d="M139 50 L137.5 48.5 M141 49 L140.5 47.2 M146 49 L146.5 47.2" stroke="#2C1E14" strokeWidth="0.7" strokeLinecap="round" />
        <path d="M151 49 L150.5 47.2 M153 49 L153.5 47.2 M157 50 L158.5 48.5" stroke="#2C1E14" strokeWidth="0.7" strokeLinecap="round" />
        {/* Eyebrows */}
        <path d="M139 48 Q143 45.5 147 48" stroke="#3A2A1A" strokeWidth="1" strokeLinecap="round" />
        <path d="M151 48 Q155 45.5 159 48" stroke="#3A2A1A" strokeWidth="1" strokeLinecap="round" />
        {/* Nose */}
        <path d="M148 54 Q150 59 147 60" stroke="#C9956A" strokeWidth="1" strokeLinecap="round" />
        {/* Nose ring (nath) */}
        <circle cx="145.5" cy="60" r="1.8" fill="none" stroke="#F4A91E" strokeWidth="0.9" />
        <circle cx="145.5" cy="60" r="0.6" fill="#D62828" />
        {/* Smile */}
        <path d="M143 64 Q149 68 155 64" stroke="#A14A4A" strokeWidth="1.2" strokeLinecap="round" />
        {/* Lips tint */}
        <path d="M145 64 Q149 66 153 64 Q149 67 145 64 Z" fill="#E57373" opacity="0.6" />
        {/* Blush */}
        <ellipse cx="138" cy="60" rx="3.8" ry="2.4" fill="url(#cwBlush)" />
        <ellipse cx="160" cy="60" rx="3.8" ry="2.4" fill="url(#cwBlush)" />
        {/* Bindi */}
        <circle cx="149" cy="47" r="1.6" fill="#D62828" />
      </g>

      {/* Small floating hearts/sparkles between them */}
      <motion.g
        animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <text x="108" y="42" fontSize="10" fill="#E57373">♥</text>
        <text x="118" y="30" fontSize="7" fill="#F4A91E">✦</text>
      </motion.g>
    </svg>
  );
}
