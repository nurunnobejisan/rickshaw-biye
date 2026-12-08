'use client';

import React from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { useWedding } from '@/components/context/WeddingContext';
import { pickText } from '@/lib/i18n';
import { RickshawBorderFrame } from './RickshawBorderFrame';
import { RoadTrack } from './RoadTrack';
import { GroomReaction } from './GroomReaction';

interface InvitationBillboardProps {
  wheelRotation: MotionValue<number>;
}

export function InvitationBillboard({ wheelRotation }: InvitationBillboardProps) {
  const { config, lang } = useWedding();

  return (
    <section
      id="invitation-billboard"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#FFF9EE] to-[#F3F8F4] pt-10"
    >
      <motion.div className="pointer-events-none absolute right-2 top-6 z-20 w-16" animate={{ y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
        <GroomReaction mood="pray" className="h-auto w-full" />
      </motion.div>
      <div className="relative z-10 mx-auto w-[90%] max-w-[380px]">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <RickshawBorderFrame hanging={false} variant="ivory">
            <div className="text-center">
              {/* Arabic Bismillah Calligraphy */}
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-2xl leading-relaxed font-bold text-[#1B4332]"
              >
                {config.invitation.bismillahArabic}
              </p>

              <p className="mt-1 text-[11px] font-medium text-[#6B5B53]">
                {pickText(config.invitation.bismillahCaption, lang)}
              </p>

              <h2 className="mt-3 font-display text-2xl font-bold text-[#B91C1C]">
                {pickText(config.invitation.title, lang)}
              </h2>

              <div className="mx-auto my-2.5 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#006A4E] via-[#F4A91E] to-[#D62828]" />

              <p className="text-[13.5px] leading-relaxed text-[#2F2A28]">
                {pickText(config.invitation.message, lang)}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#006A4E]/10 px-4 py-1.5 text-xs font-bold text-[#006A4E]">
                <span className="h-2 w-2 rounded-full bg-[#D62828]" />
                <span>{pickText(config.hostFamilies, lang)}</span>
                <span className="h-2 w-2 rounded-full bg-[#D62828]" />
              </div>
            </div>
          </RickshawBorderFrame>
        </motion.div>

        {/* Billboard Support Pillars & Crossbar leading down to the road */}
        <div className="relative mx-auto h-14 w-64 select-none" aria-hidden="true">
          <svg viewBox="0 0 256 56" className="h-full w-full" fill="none">
            <rect x="34" y="0" width="10" height="56" fill="#2D6A4F" />
            <rect x="212" y="0" width="10" height="56" fill="#2D6A4F" />
            {/* Diagonal steel crossbars */}
            <line x1="44" y1="8" x2="212" y2="42" stroke="#40916C" strokeWidth="3.5" />
            <line x1="212" y1="8" x2="44" y2="42" stroke="#40916C" strokeWidth="3.5" />
            {/* Base plates */}
            <rect x="28" y="48" width="22" height="8" rx="2" fill="#1B4332" />
            <rect x="206" y="48" width="22" height="8" rx="2" fill="#1B4332" />
          </svg>
        </div>
      </div>

      {/* Highway with Green Bangladeshi CNG Auto-Rickshaw + Red Wedding Car */}
      <RoadTrack
        wheelRotation={wheelRotation}
        showCng
        cngDirection="ltr"
        carDirection="rtl"
      />
    </section>
  );
}
