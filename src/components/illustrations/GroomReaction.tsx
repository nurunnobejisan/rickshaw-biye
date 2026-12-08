'use client';

import React from 'react';
import { motion } from 'framer-motion';

export type GroomMood = 'welcome' | 'pray' | 'proud' | 'dance' | 'love' | 'party' | 'waiting' | 'celebrate';

export function GroomReaction({ mood, className = '' }: { mood: GroomMood; className?: string }) {
  const armLeft = {
    welcome: { rotate: [0, -18, 0], x: 0, y: 0 },
    pray: { rotate: 0, x: 10, y: 8 },
    proud: { rotate: [0, 4, 0], x: 0, y: 0 },
    dance: { rotate: [0, -35, 10, -35, 0], x: 0, y: 0 },
    love: { rotate: [0, -10, 0], x: 2, y: 2 },
    party: { rotate: [0, -30, 5, -30, 0], x: 0, y: 0 },
    waiting: { rotate: [0, 3, 0], x: 0, y: 0 },
    celebrate: { rotate: [0, -40, -10, -40, 0], x: 0, y: 0 },
  }[mood];

  const armRight = {
    welcome: { rotate: [0, 18, 0], x: 0, y: 0 },
    pray: { rotate: 0, x: -10, y: 8 },
    proud: { rotate: [0, -4, 0], x: 0, y: 0 },
    dance: { rotate: [0, 35, -10, 35, 0], x: 0, y: 0 },
    love: { rotate: [0, 10, 0], x: -2, y: 2 },
    party: { rotate: [0, 30, -5, 30, 0], x: 0, y: 0 },
    waiting: { rotate: [0, -3, 0], x: 0, y: 0 },
    celebrate: { rotate: [0, 40, 10, 40, 0], x: 0, y: 0 },
  }[mood];

  const bodyBounce = mood === 'dance' || mood === 'party' || mood === 'celebrate'
    ? { y: [0, -5, 0, -3, 0], rotate: [0, -3, 0, 3, 0] }
    : mood === 'waiting'
    ? { y: [0, -2, 0], rotate: [0, 1, 0, -1, 0] }
    : { y: [0, -3, 0] };

  const mouthPath =
    mood === 'love' ? 'M46 44 Q50 48 54 44 Q50 50 46 44 Z' :
    mood === 'pray' ? 'M46 45 Q50 47 54 45' :
    mood === 'waiting' ? 'M47 46 Q50 46 53 46' :
    'M45 44 Q50 49 55 44';

  const eyeExpr = mood === 'love'
    ? [{ cx: 43, cy: 35 }, { cx: 57, cy: 35 }]
    : [{ cx: 43, cy: 35 }, { cx: 57, cy: 35 }];

  const accessory = (() => {
    if (mood === 'love') return <motion.text x="62" y="20" fontSize="14" animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 1.2, repeat: Infinity }}>❤️</motion.text>;
    if (mood === 'dance') return <motion.text x="60" y="18" fontSize="12" animate={{ y: [0, -5, 0], opacity: [0.6, 1, 0.6] }} transition={{ duration: 1, repeat: Infinity }}>🎶</motion.text>;
    if (mood === 'party') return <motion.text x="60" y="18" fontSize="12" animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>🎉</motion.text>;
    if (mood === 'waiting') return <motion.text x="62" y="20" fontSize="12" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }}>⏳</motion.text>;
    if (mood === 'pray') return <motion.text x="62" y="18" fontSize="12" animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 1.8, repeat: Infinity }}>✨</motion.text>;
    if (mood === 'celebrate') return <motion.text x="60" y="18" fontSize="12" animate={{ y: [0, -6, 0], scale: [1, 1.2, 1] }} transition={{ duration: 0.9, repeat: Infinity }}>🌟</motion.text>;
    if (mood === 'proud') return <motion.text x="62" y="18" fontSize="12" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>😌</motion.text>;
    return <motion.text x="62" y="18" fontSize="12" animate={{ y: [0, -4, 0] }} transition={{ duration: 1.3, repeat: Infinity }}>👋</motion.text>;
  })();

  return (
    <motion.svg viewBox="0 0 100 120" className={className} fill="none" aria-label={`Groom reaction ${mood}`}
      animate={bodyBounce} transition={{ duration: mood === 'dance' || mood === 'party' ? 0.8 : 2.2, repeat: Infinity, ease: 'easeInOut' }}>
      <defs>
        <linearGradient id={`gs${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2C9A0" />
          <stop offset="100%" stopColor="#DFA97A" />
        </linearGradient>
        <linearGradient id={`gsh${mood}`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#FFFBEF" />
          <stop offset="100%" stopColor="#EEDCC2" />
        </linearGradient>
        <linearGradient id={`gg${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="100%" stopColor="#D4A017" />
        </linearGradient>
      </defs>
      {/* shadow */}
      <ellipse cx="50" cy="112" rx="26" ry="5" fill="rgba(0,0,0,0.15)" />
      {/* legs */}
      <path d="M42 84 L40 106 L46 106 L48 86 Z" fill="#F5ECD8" stroke="#D7C9AE" strokeWidth="0.7" />
      <path d="M52 86 L54 106 L60 106 L58 84 Z" fill="#F2E8D2" stroke="#D7C9AE" strokeWidth="0.7" />
      <ellipse cx="43" cy="107" rx="7" ry="3.5" fill="#5D3A1A" />
      <ellipse cx="57" cy="107" rx="7" ry="3.5" fill="#5D3A1A" />
      {/* sherwani */}
      <path d="M36 58 C34 70, 34 82, 38 90 L62 90 C66 82, 66 70, 64 58 Z" fill={`url(#gsh${mood})`} stroke="#D4C4A5" strokeWidth="0.9" />
      <path d="M50 60 L50 88" stroke="#D4C4A5" strokeWidth="0.8" />
      {[64,70,76,82].map((y,i)=>(<circle key={i} cx="50" cy={y} r="1.4" fill={`url(#gg${mood})`} />))}
      <path d="M44 58 L50 66 L56 58" fill="#F7F0E0" stroke="#D4C4A5" strokeWidth="0.8" />
      {/* stole */}
      <path d="M38 62 C30 72, 30 84, 38 90" stroke="#A52A2A" strokeWidth="3.5" strokeLinecap="round" />
      {/* arms */}
      <motion.g animate={armLeft} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }} style={{ originX: '38px', originY: '64px' }}>
        <path d={mood === 'pray' ? 'M38 64 C44 70, 48 76, 50 78' : 'M38 64 C28 72, 26 80, 30 86'} stroke={`url(#gsh${mood})`} strokeWidth="7" strokeLinecap="round" />
        <circle cx={mood === 'pray' ? 50 : 30} cy={mood === 'pray' ? 78 : 86} r="4.2" fill={`url(#gs${mood})`} />
      </motion.g>
      <motion.g animate={armRight} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }} style={{ originX: '62px', originY: '64px' }}>
        <path d={mood === 'pray' ? 'M62 64 C56 70, 52 76, 50 78' : 'M62 64 C72 72, 74 80, 70 86'} stroke={`url(#gsh${mood})`} strokeWidth="7" strokeLinecap="round" />
        <circle cx={mood === 'pray' ? 50 : 70} cy={mood === 'pray' ? 78 : 86} r="4.2" fill={`url(#gs${mood})`} />
      </motion.g>
      {/* neck + head */}
      <rect x="45" y="48" width="10" height="9" rx="3" fill={`url(#gs${mood})`} />
      <ellipse cx="50" cy="36" rx="14" ry="15" fill={`url(#gs${mood})`} />
      <ellipse cx="36" cy="36" rx="2.2" ry="3" fill="#E7B98A" />
      <ellipse cx="64" cy="36" rx="2.2" ry="3" fill="#E7B98A" />
      {/* turban */}
      <path d="M36 34 C36 22, 64 20, 64 34 C58 28, 42 28, 36 34 Z" fill={`url(#gg${mood})`} stroke="#C4931A" strokeWidth="0.8" />
      <path d="M42 30 C46 25, 54 25, 58 30" stroke="#D4A017" strokeWidth="1.5" />
      <path d="M58 22 L61 15 L64 22 Z" fill="#D62828" />
      <circle cx="61" cy="21" r="2" fill="#FFE082" stroke="#C4931A" strokeWidth="0.4" />
      {/* face */}
      {mood === 'love' ? (
        <>
          <text x="39" y="39" fontSize="7">😍</text>
        </>
      ) : (
        <>
          <ellipse cx="44" cy="36" rx="2" ry="2.3" fill="#2C1E14" />
          <ellipse cx="56" cy="36" rx="2" ry="2.3" fill="#2C1E14" />
          <circle cx="44.8" cy="35.2" r="0.7" fill="#fff" />
          <circle cx="56.8" cy="35.2" r="0.7" fill="#fff" />
        </>
      )}
      <path d="M41 31 Q44 29 47 31" stroke="#3A2A1A" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M53 31 Q56 29 59 31" stroke="#3A2A1A" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M49 36 Q51 41 48 42" stroke="#C9956A" strokeWidth="0.9" strokeLinecap="round" />
      {mood === 'love' ? <path d={mouthPath} fill="#E57373" stroke="#C44" strokeWidth="0.6" /> : <path d={mouthPath} stroke="#8B4A3B" strokeWidth="1.1" strokeLinecap="round" fill="none" />}
      <path d="M46 43 Q50 45 54 43" stroke="#3A2A1A" strokeWidth="1" strokeLinecap="round" />
      <ellipse cx="40" cy="41" rx="3" ry="1.8" fill="#F48FB1" opacity="0.55" />
      <ellipse cx="60" cy="41" rx="3" ry="1.8" fill="#F48FB1" opacity="0.55" />
      {accessory}
    </motion.svg>
  );
}
