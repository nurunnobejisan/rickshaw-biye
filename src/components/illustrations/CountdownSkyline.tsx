'use client';

import React, { useEffect, useState } from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { CalendarPlus, MapPin } from 'lucide-react';
import { useWedding } from '@/components/context/WeddingContext';
import { formatLocalizedNumber, joinCoupleNames, pickText, uiLabels } from '@/lib/i18n';
import { buildEventCalendarPayload, downloadCalendarIcs } from '@/lib/ics';
import { RoadTrack } from './RoadTrack';
import { GroomReaction } from './GroomReaction';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: false };
  }
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, expired: false };
}

export function CountdownSkyline({ wheelRotation }: { wheelRotation: MotionValue<number> }) {
  const { config, lang } = useWedding();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false,
  });

  useEffect(() => {
    setTimeLeft(computeTimeLeft(config.countdown.targetIso));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(config.countdown.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetIso]);

  const cards = [
    {
      key: 'days',
      value: timeLeft.days,
      label: pickText(uiLabels.countdownUnits.days, lang),
      tabColor: 'bg-[#F4A91E]',
      textColor: 'text-[#1D1B1A]',
      ringColor: 'ring-[#F4A91E]/40',
    },
    {
      key: 'hours',
      value: timeLeft.hours,
      label: pickText(uiLabels.countdownUnits.hours, lang),
      tabColor: 'bg-[#E63946]',
      textColor: 'text-white',
      ringColor: 'ring-[#E63946]/40',
    },
    {
      key: 'minutes',
      value: timeLeft.minutes,
      label: pickText(uiLabels.countdownUnits.minutes, lang),
      tabColor: 'bg-[#006A4E]',
      textColor: 'text-white',
      ringColor: 'ring-[#006A4E]/40',
    },
    {
      key: 'seconds',
      value: timeLeft.seconds,
      label: pickText(uiLabels.countdownUnits.seconds, lang),
      tabColor: 'bg-[#2563EB]',
      textColor: 'text-white',
      ringColor: 'ring-[#2563EB]/40',
    },
  ];

  const handleMainVenueIcs = () => {
    const couple = joinCoupleNames(
      pickText(config.couple.groom.name, lang),
      pickText(config.couple.bride.name, lang),
      lang
    );
    const payload = buildEventCalendarPayload(
      config.mainVenue.badge,
      {
        bn: `${couple} — শুভ বিবাহ অনুষ্ঠান`,
        en: `${couple} — Wedding Celebration`,
      },
      config.mainVenue.name,
      config.mainVenue.address,
      config.mainVenue.icsStartIso,
      config.mainVenue.icsEndIso,
      config.mainVenue.mapsUrl,
      config.couple.groom.name,
      config.couple.bride.name,
      lang,
      'main-wedding'
    );
    downloadCalendarIcs(payload, `wedding-${lang}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FEF7EC] via-[#FBF5EE] to-[#EDE9F7] pt-10">
      {/* Section Header */}
      <div className="relative z-10 px-5 text-center">
        <p className="text-xs font-semibold tracking-wider text-[#006A4E] uppercase">
          {pickText(config.countdown.eyebrow, lang)}
        </p>
        <h2 className="mt-1 font-display text-3xl font-bold text-[#1D1B1A]">
          {pickText(config.countdown.heading, lang)}
        </h2>
      </div>
      <motion.div className="pointer-events-none absolute right-3 top-14 z-20 w-16" animate={{ y: [0, -3, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
        <GroomReaction mood="waiting" className="h-auto w-full" />
      </motion.div>

      {/* Pastel Dhaka Skyline behind the 4 color-tabbed flip cards */}
      <div className="relative mt-6 pt-8">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0" aria-hidden="true">
          <svg viewBox="0 0 430 150" className="block h-auto w-full" fill="none">
            {/* Soft pastel Dhaka skyline silhouettes */}
            <rect x="8" y="64" width="38" height="86" rx="2" fill="#E9D8FD" opacity="0.7" />
            <rect x="52" y="42" width="44" height="108" rx="2" fill="#DDD6FE" opacity="0.8" />
            {/* Curzon Hall inspired dome */}
            <path d="M112 72 C112 46, 152 46, 152 72 Z" fill="#FDE68A" opacity="0.7" />
            <rect x="104" y="72" width="56" height="78" fill="#FDE68A" opacity="0.55" />
            <rect x="168" y="34" width="46" height="116" rx="3" fill="#C4B5FD" opacity="0.65" />
            <rect x="224" y="54" width="52" height="96" rx="2" fill="#FBCFE8" opacity="0.6" />
            {/* Mosque minaret & dome */}
            <path d="M292 68 C292 44, 326 44, 326 68 Z" fill="#A7F3D0" opacity="0.7" />
            <rect x="286" y="68" width="46" height="82" fill="#A7F3D0" opacity="0.55" />
            <rect x="342" y="38" width="42" height="112" rx="2" fill="#DDD6FE" opacity="0.75" />
            <rect x="390" y="60" width="34" height="90" rx="2" fill="#E9D8FD" opacity="0.7" />
          </svg>
        </div>

        {/* 4 Color-Tabbed Flip Cards */}
        <div className="relative z-10 mx-auto grid w-[92%] max-w-[388px] grid-cols-4 gap-2.5 pb-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="flex flex-col items-center"
            >
              {/* Arched Color Tab */}
              <div
                className={`w-[86%] rounded-t-2xl px-1 py-1.5 text-center text-[10px] font-extrabold tracking-wide shadow-sm ${card.tabColor} ${card.textColor}`}
              >
                {card.label}
              </div>

              {/* Flip Card Body */}
              <div
                className={`relative flex h-20 w-full items-center justify-center overflow-hidden rounded-xl bg-white shadow-[0_10px_20px_rgba(29,27,26,0.12)] ring-2 ${card.ringColor}`}
              >
                {/* Flip hinge line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-[#E5E7EB]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-0 h-2 w-1 -translate-y-1/2 rounded-r bg-[#D1D5DB]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-0 h-2 w-1 -translate-y-1/2 rounded-l bg-[#D1D5DB]"
                />

                <motion.span
                  key={`${card.key}-${card.value}-${lang}`}
                  initial={{ y: -6, opacity: 0.5 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 font-display text-3xl font-extrabold text-[#1D1B1A] tabular-nums"
                >
                  {formatLocalizedNumber(card.value, lang, 2)}
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>

        {timeLeft.expired && (
          <p className="relative z-10 pb-4 text-center text-sm font-bold text-[#006A4E]">
            {pickText(uiLabels.celebrationBegun, lang)}
          </p>
        )}
      </div>

      {/* Road Track under Countdown */}
      <RoadTrack
        wheelRotation={wheelRotation}
        showCng
        carDirection="ltr"
        cngDirection="rtl"
      />

      {/* Main Wedding Venue Highway Signboard */}
      <div className="relative mx-auto w-[90%] max-w-[380px] pt-8 pb-6">
        <p className="mb-3 text-center text-xs font-bold text-[#4C1D95]">
          {pickText(config.mainVenue.dateTimeLine, lang)}
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-[#006A4E] p-2 text-white shadow-[0_14px_30px_rgba(0,106,78,0.28)] ring-2 ring-[#004D38]"
        >
          <div className="rounded-xl border-2 border-white/85 px-4 py-4 text-center">
            <span className="inline-block rounded-full bg-[#F4A91E] px-3 py-0.5 text-[10.5px] font-extrabold tracking-wider text-[#1D1B1A] uppercase">
              {pickText(config.mainVenue.badge, lang)}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {pickText(config.mainVenue.name, lang)}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#D1FAE5]">
              {pickText(config.mainVenue.address, lang)}
            </p>
          </div>
        </motion.div>

        {/* Signpost legs */}
        <div className="mx-auto flex w-40 justify-between" aria-hidden="true">
          <div className="h-6 w-2.5 bg-[#374151]" />
          <div className="h-6 w-2.5 bg-[#374151]" />
        </div>

        {/* Venue Map & Calendar buttons */}
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
          <a
            href={config.mainVenue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#006A4E]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#006A4E] shadow-sm transition hover:bg-[#ECFDF5]"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>{pickText(uiLabels.viewMap, lang)}</span>
          </a>
          <button
            type="button"
            onClick={handleMainVenueIcs}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#006A4E] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#00553E]"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            <span>{pickText(uiLabels.addToCalendar, lang)}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
