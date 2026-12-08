'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useWedding } from '@/components/context/WeddingContext';
import { joinCoupleNames, pickText, uiLabels } from '@/lib/i18n';
import { RickshawBorderFrame } from './RickshawBorderFrame';
import { RoadTrack } from './RoadTrack';
import { WeddingCar } from './WeddingCar';
import { GroomReaction } from './GroomReaction';

interface DhakaFinaleSceneProps {
  wheelRotation: MotionValue<number>;
}

const STAR_POSITIONS = [
  { x: 28, y: 26, r: 1.4, d: 0 },
  { x: 74, y: 52, r: 1.1, d: 0.6 },
  { x: 118, y: 22, r: 1.8, d: 1.2 },
  { x: 162, y: 68, r: 1.2, d: 0.3 },
  { x: 205, y: 34, r: 1.5, d: 0.9 },
  { x: 248, y: 18, r: 1.2, d: 1.5 },
  { x: 292, y: 56, r: 1.7, d: 0.4 },
  { x: 356, y: 24, r: 1.3, d: 1.1 },
  { x: 398, y: 62, r: 1.5, d: 0.7 },
  { x: 52, y: 98, r: 1.1, d: 1.3 },
  { x: 142, y: 112, r: 1.6, d: 0.2 },
  { x: 236, y: 95, r: 1.3, d: 0.8 },
  { x: 328, y: 108, r: 1.2, d: 1.4 },
  { x: 410, y: 118, r: 1.6, d: 0.5 },
];

const FAIRY_BULBS = [
  { x: 24, y: 176, c: '#FDE047' },
  { x: 54, y: 188, c: '#FB7185' },
  { x: 84, y: 196, c: '#34D399' },
  { x: 114, y: 198, c: '#FBBF24' },
  { x: 144, y: 195, c: '#60A5FA' },
  { x: 174, y: 186, c: '#FDE047' },
  { x: 206, y: 174, c: '#FB7185' },
  { x: 242, y: 186, c: '#34D399' },
  { x: 274, y: 195, c: '#FDE047' },
  { x: 306, y: 198, c: '#60A5FA' },
  { x: 338, y: 195, c: '#FB7185' },
  { x: 370, y: 186, c: '#FBBF24' },
  { x: 402, y: 174, c: '#34D399' },
];

export function DhakaFinaleScene({ wheelRotation }: DhakaFinaleSceneProps) {
  const { config, lang, setIsCustomizeOpen } = useWedding();
  const duskRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: duskProgress } = useScroll({
    target: duskRef,
    offset: ['start end', 'end start'],
  });
  const smoothDusk = useSpring(duskProgress, { stiffness: 90, damping: 22 });
  const metroTrainX = useTransform(smoothDusk, [0, 1], ['-140px', '280px']);

  const groomName = pickText(config.couple.groom.name, lang);
  const brideName = pickText(config.couple.bride.name, lang);
  const coupleHeading = joinCoupleNames(groomName, brideName, lang);

  return (
    <section className="relative overflow-hidden">
      {/* 1) Dusk Tier: Dhaka Metro Rail Viaduct + National Parliament (জাতীয় সংসদ ভবন) */}
      <div
        ref={duskRef}
        className="relative bg-gradient-to-b from-[#EDE9F7] via-[#8E7CC3] to-[#241B5E] pt-6"
      >
        <motion.div className="pointer-events-none absolute right-3 top-4 z-20 w-16" animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
          <GroomReaction mood="celebrate" className="h-auto w-full" />
        </motion.div>
        <div className="relative w-full overflow-hidden select-none" aria-hidden="true">
          <svg viewBox="0 0 430 205" className="block h-auto w-full" fill="none">
            <defs>
              <linearGradient id="parliamentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6D5CAE" />
                <stop offset="100%" stopColor="#3B2D7A" />
              </linearGradient>
            </defs>

            {/* Distant Dhaka city towers */}
            <rect x="12" y="90" width="32" height="115" fill="#5D4C9E" opacity="0.65" />
            <rect x="52" y="68" width="42" height="137" fill="#514091" opacity="0.75" />
            <rect x="342" y="74" width="38" height="131" fill="#4B3A8A" opacity="0.75" />
            <rect x="386" y="96" width="36" height="109" fill="#5D4C9E" opacity="0.65" />

            {/* National Parliament (Jatiya Sangsad Bhaban) Silhouette */}
            <g transform="translate(215, 76)">
              <rect x="0" y="34" width="128" height="95" fill="url(#parliamentGrad)" />
              <rect x="24" y="14" width="80" height="115" fill="#4C3B94" />
              <rect x="44" y="2" width="40" height="127" fill="#5B49A6" />
              {/* Iconic geometric cutouts */}
              <circle cx="64" cy="48" r="10" fill="#FDE68A" opacity="0.75" />
              <polygon points="34,76 42,60 50,76" fill="#FDE68A" opacity="0.65" />
              <polygon points="78,76 86,60 94,76" fill="#FDE68A" opacity="0.65" />
              <rect x="56" y="72" width="16" height="28" rx="8" fill="#FDE68A" opacity="0.65" />
              {/* Reflecting lake strip */}
              <rect x="0" y="118" width="128" height="11" fill="#312468" />
            </g>

            {/* Elevated Dhaka Metro Rail Viaduct */}
            <rect x="0" y="92" width="430" height="13" fill="#312E81" />
            <rect x="0" y="90" width="430" height="3" fill="#A5B4FC" opacity="0.6" />
            {/* Viaduct concrete piers */}
            {[46, 138, 232, 326, 404].map((px) => (
              <g key={px}>
                <polygon points={`${px - 14},105 ${px + 14},105 ${px + 9},118 ${px - 9},118`} fill="#312E81" />
                <rect x={px - 7} y="118" width="14" height="87" fill="#272469" />
              </g>
            ))}

            {/* Animated MRT-6 Metro Rail Train gliding across the viaduct */}
            <motion.g style={{ x: metroTrainX }}>
              {/* Coach 1 */}
              <rect x="10" y="68" width="96" height="22" rx="4" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.2" />
              <rect x="10" y="81" width="96" height="4" fill="#16A34A" />
              <rect x="10" y="77" width="96" height="4" fill="#DC2626" />
              {[18, 34, 50, 66, 82].map((wx) => (
                <rect key={wx} x={wx} y="72" width="10" height="6" rx="1.5" fill="#FDE047" opacity="0.9" />
              ))}
              {/* Coach 2 */}
              <rect x="110" y="68" width="98" height="22" rx="5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.2" />
              <rect x="110" y="81" width="98" height="4" fill="#16A34A" />
              <rect x="110" y="77" width="98" height="4" fill="#DC2626" />
              {[118, 134, 150, 166, 182].map((wx) => (
                <rect key={wx} x={wx} y="72" width="10" height="6" rx="1.5" fill="#FDE047" opacity="0.9" />
              ))}
              {/* Front cab windshield & headlight */}
              <path d="M196 71 L206 71 L208 81 L196 81 Z" fill="#93C5FD" />
              <circle cx="206" cy="86" r="2.2" fill="#FEF08A" />
            </motion.g>
          </svg>
        </div>

        {/* Road under Dhaka Metro Dusk */}
        <RoadTrack
          wheelRotation={wheelRotation}
          showCng
          carDirection="ltr"
          cngDirection="rtl"
          nightMode
        />
      </div>

      {/* 2) Starry Indigo Night Finale: Crescent Moon, Blinking Fairy Lights, Couple Meeting & Royal Blessing Card */}
      <div className="relative bg-gradient-to-b from-[#16134D] via-[#0F0B3B] to-[#090726] pb-10">
        {/* Starfield, Crescent Moon, Fairy Lights (মরিচ বাতি), Wedding Arch & Couple Meeting */}
        <div className="relative w-full select-none">
          <svg viewBox="0 0 430 340" className="block h-auto w-full" fill="none">
            <defs>
              <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="fireworkGold" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Twinkling Stars */}
            {STAR_POSITIONS.map((s, idx) => (
              <motion.circle
                key={idx}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="#FFFDF7"
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.9, 1.2, 0.9] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: s.d }}
              />
            ))}

            {/* Glowing Crescent Moon */}
            <circle cx="332" cy="68" r="46" fill="url(#moonGlow)" />
            <path
              d="M342 42 C324 46, 314 66, 322 84 C329 98, 346 104, 360 98 C344 100, 331 90, 329 74 C327 59, 334 48, 342 42 Z"
              fill="#FEF08A"
            />

            {/* Distant Night Dhaka Buildings */}
            <rect x="10" y="162" width="54" height="130" fill="#1C185E" />
            <rect x="70" y="142" width="60" height="150" fill="#181452" />
            <rect x="298" y="148" width="56" height="144" fill="#181452" />
            <rect x="360" y="165" width="58" height="127" fill="#1C185E" />

            {/* Blinking Fairy Lights (মরিচ বাতি) Strings */}
            <path
              d="M0 168 Q103 210 206 174 Q316 210 430 168"
              stroke="#4C468E"
              strokeWidth="1.5"
              fill="none"
            />
            {FAIRY_BULBS.map((bulb, idx) => (
              <motion.circle
                key={idx}
                cx={bulb.x}
                cy={bulb.y}
                r="3.2"
                fill={bulb.c}
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: (idx % 4) * 0.3,
                }}
              />
            ))}

            {/* Celebratory Firework / Sparkle Glow behind the Couple */}
            <circle cx="290" cy="215" r="76" fill="url(#fireworkGold)" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <motion.line
                key={deg}
                x1="290"
                y1="210"
                x2={290 + Math.cos((deg * Math.PI) / 180) * 44}
                y2={210 + Math.sin((deg * Math.PI) / 180) * 44}
                stroke="#FDE047"
                strokeWidth="1.4"
                strokeDasharray="3 4"
                animate={{ opacity: [0.2, 0.85, 0.2] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: (deg % 90) / 100 }}
              />
            ))}

            {/* Illuminated Floral Wedding Arch (বিয়ের গেট) */}
            <path
              d="M204 294 L204 196 C204 148, 376 148, 376 196 L376 294"
              stroke="#F4A91E"
              strokeWidth="6"
              fill="none"
            />
            <path
              d="M210 294 L210 198 C210 156, 370 156, 370 198 L370 294"
              stroke="#D62828"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              fill="none"
            />
            {/* Arch marigold clusters */}
            {[
              { x: 214, y: 184 },
              { x: 244, y: 162 },
              { x: 290, y: 154 },
              { x: 336, y: 162 },
              { x: 366, y: 184 },
            ].map((fl, i) => (
              <g key={i}>
                <circle cx={fl.x} cy={fl.y} r="6" fill="#FBBF24" />
                <circle cx={fl.x} cy={fl.y} r="2.5" fill="#DC2626" />
              </g>
            ))}

            {/* Night Stage & Road */}
            <rect x="0" y="292" width="430" height="48" fill="#1F2238" />
            <rect x="0" y="292" width="430" height="3" fill="#6366F1" opacity="0.45" />
            <line
              x1="0"
              y1="316"
              x2="430"
              y2="316"
              stroke="#CBD5E1"
              strokeWidth="2.5"
              strokeDasharray="16 14"
              opacity="0.5"
            />

            {/* Groom Standing in Cream Sherwani & Gold Pagri */}
            <g transform="translate(242, 206)">
              {/* Sherwani robe */}
              <path d="M12 36 L34 36 L38 86 L8 86 Z" fill="#FFFDF7" stroke="#E5D3B3" strokeWidth="1" />
              {/* Maroon wedding stole */}
              <path d="M16 36 L34 62 L28 65 L12 40 Z" fill="#B91C1C" />
              {/* Head */}
              <circle cx="23" cy="24" r="9" fill="#E6B185" />
              <path d="M14 21 C14 14, 32 14, 32 21 C29 18, 17 18, 14 21 Z" fill="#27272A" />
              {/* Gold Pagri */}
              <path d="M14 20 C14 10, 32 10, 32 20 Z" fill="#F4A91E" stroke="#B45309" strokeWidth="1" />
              <path d="M25 11 L28 5 L30 12 Z" fill="#DC2626" />
              {/* Arm extended toward bride */}
              <path d="M32 42 L48 54" stroke="#FFFDF7" strokeWidth="5" strokeLinecap="round" />
            </g>

            {/* Bride in Red-and-Gold Bridal Attire & Veil */}
            <g transform="translate(298, 210)">
              {/* Bridal Veil / Orna flowing behind */}
              <path
                d="M22 14 C38 14, 48 34, 44 82 L22 82 Z"
                fill="#DC2626"
                opacity="0.88"
              />
              {/* Red-and-Gold Lehenga/Benarasi Saree */}
              <path d="M12 36 L32 36 L42 82 L2 82 Z" fill="#B91C1C" stroke="#F4A91E" strokeWidth="1.5" />
              {/* Gold zari embroidery hem */}
              <path d="M4 74 L40 74" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="3 2" />
              <path d="M10 42 L34 58" stroke="#F4A91E" strokeWidth="2" />
              {/* Head & Bridal Tikli/Jewelry */}
              <circle cx="22" cy="24" r="8.5" fill="#E6B185" />
              <path d="M13 22 C14 12, 30 12, 31 22 C27 17, 17 17, 13 22 Z" fill="#18181B" />
              <circle cx="22" cy="18" r="1.8" fill="#FDE047" />
              {/* Arm holding groom's hand */}
              <path d="M14 42 L-6 50" stroke="#B91C1C" strokeWidth="4.5" strokeLinecap="round" />
            </g>

            {/* Joined hands heart sparkle */}
            <motion.circle
              cx="291"
              cy="258"
              r="4"
              fill="#F472B6"
              animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          </svg>

          {/* Groom's Red Vintage Convertible Parked on the Left */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="pointer-events-none absolute bottom-3 left-2 z-20"
          >
            <WeddingCar showGroom={false} className="h-auto w-36 drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]" />
          </motion.div>
        </div>

        {/* Final Royal-Indigo Blessing Card */}
        <div className="relative z-10 mx-auto mt-6 w-[90%] max-w-[380px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <RickshawBorderFrame hanging variant="royal">
              <div className="text-center">
                <h2 className="font-display text-2xl leading-snug font-bold text-[#FDE047]">
                  {pickText(config.finale.heading, lang)}
                </h2>

                <p className="mt-2.5 text-xs leading-relaxed text-[#E0E7FF]">
                  {pickText(config.finale.message, lang)}
                </p>

                <div className="mx-auto my-3 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#F4A91E] to-transparent" />

                <p className="font-display text-xl font-bold text-white">{coupleHeading}</p>

                <p className="mt-1 text-xs font-semibold tracking-wider text-[#FBBF24]">
                  {pickText(config.finale.datePlaceLine, lang)}
                </p>
              </div>
            </RickshawBorderFrame>
          </motion.div>

          {/* Host Families Sign-off & Subtle "Create Your Own Invite" Trigger */}
          <footer className="mt-8 text-center text-xs text-[#C7D2FE]">
            <p className="opacity-80">{pickText(config.finale.signOffPrefix, lang)}</p>
            <p className="mt-0.5 text-sm font-bold text-[#FDE68A]">
              {pickText(config.hostFamilies, lang)}
            </p>

            <div className="mt-6 flex flex-col items-center gap-2 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setIsCustomizeOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F4A91E]/45 bg-white/10 px-4 py-1.5 text-[11px] font-semibold text-[#FDE68A] backdrop-blur-sm transition hover:bg-white/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{pickText(uiLabels.createYourOwn, lang)}</span>
              </button>
              <p className="text-[10px] text-[#A5B4FC]/70">
                {pickText(uiLabels.openSourceNote, lang)}
              </p>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
