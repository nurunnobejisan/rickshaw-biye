'use client';

import React from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { useWedding } from '@/components/context/WeddingContext';
import { pickText, uiLabels } from '@/lib/i18n';
import { RoadTrack } from './RoadTrack';
import { GroomReaction } from './GroomReaction';

interface FamilySignboardsProps {
  wheelRotation: MotionValue<number>;
}

function SignboardPatternBar() {
  return (
    <div
      aria-hidden="true"
      className="h-2.5 w-full"
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, #F4A91E 0 8px, #D62828 8px 16px, #FFFDF7 16px 24px)',
      }}
    />
  );
}

export function FamilySignboards({ wheelRotation }: FamilySignboardsProps) {
  const { config, lang } = useWedding();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#FAF6EC] to-[#EFF7F1] pt-10">
      <motion.div className="pointer-events-none absolute left-2 top-8 z-20 w-16" animate={{ y: [0, -3, 0], rotate: [0, 2, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
        <GroomReaction mood="proud" className="h-auto w-full" />
      </motion.div>
      {/* Section Header */}
      <div className="mb-6 px-5 text-center">
        <p className="text-xs font-semibold tracking-wider text-[#006A4E] uppercase">
          {pickText(config.familySection.eyebrow, lang)}
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#1D1B1A]">
          {pickText(config.familySection.heading, lang)}
        </h2>
      </div>

      {/* Striped Highway Pole & Two Directional Boards */}
      <div className="relative mx-auto w-[92%] max-w-[388px] pb-10">
        {/* Continuous center black-and-white striped highway pole */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-1/2 z-0 w-4 -translate-x-1/2 rounded-t-full border border-[#1D1B1A]/30 shadow-inner"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, #FFFFFF 0 14px, #1D1B1A 14px 28px)',
          }}
        />
        {/* Pole finial cap */}
        <div
          aria-hidden="true"
          className="absolute -top-2 left-1/2 z-10 h-4 w-6 -translate-x-1/2 rounded-full bg-[#F4A91E] ring-2 ring-[#1D1B1A]"
        />

        <div className="relative z-10 flex flex-col gap-5 pt-5">
          {/* Groom Signboard — Bangladesh Highway Green */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className="overflow-hidden rounded-2xl bg-[#006A4E] p-1.5 text-white shadow-[0_12px_26px_rgba(0,106,78,0.28)] ring-2 ring-[#004D38]"
          >
            <SignboardPatternBar />
            <div className="relative m-1 rounded-xl border-2 border-white/85 px-4 py-4 text-center">
              <span className="inline-block rounded-full bg-[#F4A91E] px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-[#1D1B1A]">
                {pickText(uiLabels.groomBadge, lang)}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                {pickText(config.couple.groom.name, lang)}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#D8F3DC]">
                {pickText(config.couple.groom.parents, lang)}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-[#FFE66D]">
                {pickText(config.couple.groom.familyLine, lang)}
              </p>
            </div>
            <SignboardPatternBar />
          </motion.div>

          {/* Bride Signboard — Bangladesh Maroon */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="overflow-hidden rounded-2xl bg-[#8B1E2B] p-1.5 text-white shadow-[0_12px_26px_rgba(139,30,43,0.28)] ring-2 ring-[#64121C]"
          >
            <SignboardPatternBar />
            <div className="relative m-1 rounded-xl border-2 border-white/85 px-4 py-4 text-center">
              <span className="inline-block rounded-full bg-[#FFFDF7] px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-[#8B1E2B]">
                {pickText(uiLabels.brideBadge, lang)}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                {pickText(config.couple.bride.name, lang)}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#FFE4E6]">
                {pickText(config.couple.bride.parents, lang)}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-[#FDE68A]">
                {pickText(config.couple.bride.familyLine, lang)}
              </p>
            </div>
            <SignboardPatternBar />
          </motion.div>
        </div>
      </div>

      {/* Road Strip with Red Car & Passing Green CNG */}
      <RoadTrack
        wheelRotation={wheelRotation}
        showCng
        carDirection="ltr"
        cngDirection="rtl"
      />
    </section>
  );
}
