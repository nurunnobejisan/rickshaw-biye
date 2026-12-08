'use client';

import React from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { CalendarPlus, MapPin } from 'lucide-react';
import { useWedding } from '@/components/context/WeddingContext';
import type { WeddingEventConfig } from '@/config/wedding.config';
import { pickText, uiLabels } from '@/lib/i18n';
import { buildEventCalendarPayload, downloadCalendarIcs } from '@/lib/ics';
import { RoadTrack } from './RoadTrack';
import { GroomReaction } from './GroomReaction';

function EventActionButtons({
  event,
  variant = 'light',
}: {
  event: WeddingEventConfig;
  variant?: 'light' | 'plate';
}) {
  const { config, lang } = useWedding();

  const handleAddToCalendar = () => {
    const payload = buildEventCalendarPayload(
      event.title,
      event.description,
      event.venue,
      event.address,
      event.icsStartIso,
      event.icsEndIso,
      event.mapsUrl,
      config.couple.groom.name,
      config.couple.bride.name,
      lang,
      event.id
    );
    downloadCalendarIcs(payload, `${event.id}-${lang}`);
  };

  const isPlate = variant === 'plate';

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <a
        href={event.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-transform active:scale-95 ${
          isPlate
            ? 'border border-white/30 bg-[#18181B] text-white shadow-md hover:bg-[#27272A]'
            : 'border border-[#006A4E]/25 bg-white text-[#006A4E] shadow-sm hover:bg-[#ECFDF5]'
        }`}
      >
        <MapPin className="h-3.5 w-3.5 shrink-0" />
        <span>{pickText(uiLabels.viewMap, lang)}</span>
      </a>

      <button
        type="button"
        onClick={handleAddToCalendar}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-transform active:scale-95 ${
          isPlate
            ? 'border border-white/30 bg-[#18181B] text-[#FDE047] shadow-md hover:bg-[#27272A]'
            : 'bg-[#006A4E] text-white shadow-sm hover:bg-[#00553E]'
        }`}
      >
        <CalendarPlus className="h-3.5 w-3.5 shrink-0" />
        <span>{pickText(uiLabels.addToCalendar, lang)}</span>
      </button>
    </div>
  );
}

/**
 * 1) Gaye Holud Card styled as a yellow-awning Bangladeshi street tea/holud stall (চায়ের দোকান).
 */
function HoludTeaStallCard({ event }: { event: WeddingEventConfig }) {
  const { lang } = useWedding();

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mx-auto w-[92%] max-w-[388px]"
    >
      {/* Stall Roof & Striped Yellow Awning */}
      <div className="relative mx-auto w-full">
        <svg viewBox="0 0 388 86" className="block h-auto w-full" fill="none" aria-hidden="true">
          {/* Top roof beam */}
          <rect x="14" y="6" width="360" height="12" rx="4" fill="#92400E" />
          {/* Striped awning */}
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 14 + i * 30;
            const isYellow = i % 2 === 0;
            return (
              <g key={i}>
                <polygon
                  points={`${x},18 ${x + 30},18 ${x + 33},60 ${x - 3},60`}
                  fill={isYellow ? '#FBBF24' : '#FEF3C7'}
                  stroke="#B45309"
                  strokeWidth="0.8"
                />
                <path
                  d={`M${x - 3} 60 Q${x + 15} 72 ${x + 33} 60 Z`}
                  fill={isYellow ? '#F59E0B' : '#FDE68A'}
                />
              </g>
            );
          })}
          {/* Hanging wooden tea-stall signboard */}
          <line x1="128" y1="62" x2="128" y2="70" stroke="#78350F" strokeWidth="2" />
          <line x1="260" y1="62" x2="260" y2="70" stroke="#78350F" strokeWidth="2" />
          <rect
            x="104"
            y="67"
            width="180"
            height="18"
            rx="4"
            fill="#FEF3C7"
            stroke="#92400E"
            strokeWidth="1.5"
          />
        </svg>

        {/* Signboard text overlay */}
        {event.stallSign && (
          <div className="pointer-events-none absolute right-0 bottom-[2px] left-0 text-center">
            <span className="text-[10.5px] font-extrabold tracking-wide text-[#78350F]">
              {pickText(event.stallSign, lang)}
            </span>
          </div>
        )}
      </div>

      {/* Main Stall Body + Chalkboard Menu */}
      <div className="relative mx-2 rounded-b-xl border-x-[6px] border-b-[8px] border-[#92400E] bg-[#D97706] px-3 pt-3 pb-4 shadow-xl">
        {/* Decorative Tea Shelf Icons (kettle, steaming clay cup, biscuit jar) */}
        <div className="mb-2 flex items-center justify-between px-2" aria-hidden="true">
          <svg viewBox="0 0 60 30" className="h-7 w-14" fill="none">
            {/* Clay cup (মাটির কাপ) */}
            <path d="M10 12 L24 12 L21 26 L13 26 Z" fill="#B45309" stroke="#FEF3C7" strokeWidth="1" />
            <motion.path
              d="M14 8 Q12 4 15 2 M19 8 Q21 4 18 2"
              stroke="#FEF3C7"
              strokeWidth="1.4"
              strokeLinecap="round"
              animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Biscuits jar */}
            <rect x="33" y="8" width="16" height="18" rx="3" fill="#FEF3C7" opacity="0.85" stroke="#78350F" strokeWidth="1.2" />
            <rect x="35" y="4" width="12" height="4" rx="1" fill="#D62828" />
          </svg>

          {/* Marigold garland */}
          <div className="flex items-center gap-1">
            {['#FBBF24', '#F97316', '#FBBF24', '#DC2626', '#FBBF24'].map((c, idx) => (
              <span
                key={idx}
                className="h-2.5 w-2.5 rounded-full ring-1 ring-white/50"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>

          <svg viewBox="0 0 54 30" className="h-7 w-12" fill="none">
            {/* Aluminum tea kettle */}
            <ellipse cx="26" cy="20" rx="12" ry="8" fill="#E5E7EB" stroke="#4B5563" strokeWidth="1.2" />
            <path d="M16 14 C16 6, 36 6, 36 14" stroke="#374151" strokeWidth="2" fill="none" />
            <path d="M36 18 L45 11" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round" />
            <rect x="21" y="10" width="10" height="3" rx="1" fill="#9CA3AF" />
          </svg>
        </div>

        {/* Chalkboard Menu Panel */}
        <div className="rounded-lg border-[4px] border-[#78350F] bg-[#212523] px-4 py-4 text-center text-[#FFFDF7] shadow-inner">
          <h3 className="font-display text-2xl font-bold text-[#FDE047]">
            {pickText(event.title, lang)}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#E5E7EB]">
            {pickText(event.subtitle, lang)}
          </p>

          <div className="mx-auto my-2.5 h-[1px] w-24 border-b border-dashed border-[#FBBF24]/50" />

          <div className="space-y-1.5 text-xs">
            <p className="inline-block rounded-full bg-[#FBBF24] px-3 py-0.5 font-bold text-[#1F2937]">
              {pickText(event.date, lang)}
            </p>
            <p className="text-sm font-bold text-[#A7F3D0]">{pickText(event.time, lang)}</p>
            <p className="font-semibold text-white">{pickText(event.venue, lang)}</p>
            <p className="text-[11px] text-[#D1D5DB]">{pickText(event.address, lang)}</p>
          </div>
        </div>

        {/* Wooden Stall Counter */}
        <div className="mt-3 rounded-lg bg-[#FEF3C7] px-2 py-2.5 shadow-inner ring-1 ring-[#92400E]/30">
          <EventActionButtons event={event} variant="light" />
        </div>
      </div>
    </motion.article>
  );
}

/**
 * 2) Biye Card styled as the colorful rear hood of a Dhaka rickshaw (রিকশার পেছনের হুড).
 */
function BiyeRickshawHoodCard({ event }: { event: WeddingEventConfig }) {
  const { lang } = useWedding();

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mx-auto w-[92%] max-w-[388px]"
    >
      {/* Sunburst Rickshaw Canopy Arch */}
      <div className="relative mx-auto w-[92%]">
        <svg viewBox="0 0 360 112" className="block h-auto w-full" fill="none" aria-hidden="true">
          {/* Outer arched hood */}
          <path
            d="M12 110 C18 28, 86 6, 180 6 C274 6, 342 28, 348 110 Z"
            fill="#FFFDF7"
            stroke="#991B1B"
            strokeWidth="4"
          />
          {/* Sunburst rays */}
          {[
            { p: 'M180 108 L40 62 L62 42 Z', c: '#D62828' },
            { p: 'M180 108 L78 28 L108 17 Z', c: '#F4A91E' },
            { p: 'M180 108 L126 12 L158 8 Z', c: '#006A4E' },
            { p: 'M180 108 L202 8 L234 12 Z', c: '#006A4E' },
            { p: 'M180 108 L252 17 L282 28 Z', c: '#F4A91E' },
            { p: 'M180 108 L298 42 L320 62 Z', c: '#D62828' },
          ].map((ray, i) => (
            <path key={i} d={ray.p} fill={ray.c} opacity="0.88" />
          ))}

          {/* Inner arched title shield */}
          <path
            d="M68 110 C74 62, 118 46, 180 46 C242 46, 286 62, 292 110 Z"
            fill="#FFFDF7"
            stroke="#D62828"
            strokeWidth="3"
          />

          {/* Cute rickshaw-art lotus/birds accents */}
          <circle cx="98" cy="84" r="6" fill="#EC4899" />
          <circle cx="98" cy="84" r="2.5" fill="#FDE047" />
          <circle cx="262" cy="84" r="6" fill="#EC4899" />
          <circle cx="262" cy="84" r="2.5" fill="#FDE047" />
        </svg>

        <div className="pointer-events-none absolute right-0 bottom-2 left-0 text-center">
          <h3 className="font-display text-3xl font-bold text-[#B91C1C]">
            {pickText(event.title, lang)}
          </h3>
        </div>
      </div>

      {/* Stacked Colorful Rickshaw Back Panels */}
      <div className="relative z-10 mx-2 overflow-hidden rounded-2xl border-[3px] border-[#1F2937] bg-[#1F2937] shadow-2xl">
        {/* Band 1: Yellow-Cream Subtitle */}
        <div className="border-b-2 border-[#1F2937] bg-[#FEF08A] px-4 py-2.5 text-center">
          <p className="text-xs font-bold text-[#7C1423]">{pickText(event.subtitle, lang)}</p>
        </div>

        {/* Band 2: Crimson Red Date */}
        <div className="border-b-2 border-[#1F2937] bg-[#DC2626] px-4 py-2.5 text-center text-white">
          <p className="text-sm font-extrabold tracking-wide">{pickText(event.date, lang)}</p>
        </div>

        {/* Band 3: Royal Blue Time */}
        <div className="border-b-2 border-[#1F2937] bg-[#1D4ED8] px-4 py-2.5 text-center text-white">
          <p className="text-sm font-bold">{pickText(event.time, lang)}</p>
        </div>

        {/* Band 4: Deep Emerald Venue */}
        <div className="bg-[#006A4E] px-4 py-3 text-center text-white">
          <p className="text-base font-bold">{pickText(event.venue, lang)}</p>
          <p className="mt-0.5 text-xs text-[#D1FAE5]">{pickText(event.address, lang)}</p>
        </div>

        {/* Rickshaw Rear Mudguard & License-Plate Action Bar */}
        <div className="relative bg-[#27272A] px-3 py-3">
          {/* Colorful rickshaw tassel strip */}
          <div
            aria-hidden="true"
            className="mb-2.5 h-2 w-full rounded-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, #D62828 0 18px, #FFFDF7 18px 36px, #006A4E 36px 54px, #F4A91E 54px 72px)',
            }}
          />
          <EventActionButtons event={event} variant="plate" />
        </div>
      </div>

      {/* Twin Rear Rickshaw Wheels below the frame */}
      <div className="mx-auto -mt-3 flex w-[84%] justify-between px-4" aria-hidden="true">
        {[0, 1].map((w) => (
          <motion.svg
            key={w}
            viewBox="0 0 64 64"
            className="h-14 w-14 drop-shadow-md"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="32" cy="32" r="28" fill="#18181B" />
            <circle cx="32" cy="32" r="20" fill="none" stroke="#E5E7EB" strokeWidth="2.5" />
            <line x1="32" y1="12" x2="32" y2="52" stroke="#D1D5DB" strokeWidth="1.5" />
            <line x1="12" y1="32" x2="52" y2="32" stroke="#D1D5DB" strokeWidth="1.5" />
            <line x1="18" y1="18" x2="46" y2="46" stroke="#D1D5DB" strokeWidth="1.5" />
            <line x1="46" y1="18" x2="18" y2="46" stroke="#D1D5DB" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="5" fill="#F4A91E" />
          </motion.svg>
        ))}
      </div>
    </motion.article>
  );
}

/**
 * 3) Boubhat Card styled as a Dhaka coach bus with roof luggage and guests in windows.
 */
function BoubhatDhakaBusCard({ event }: { event: WeddingEventConfig }) {
  const { lang } = useWedding();

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mx-auto w-[92%] max-w-[388px]"
    >
      {/* Roof Luggage Rack with Colorful Gift Suitcases & Tottwo Trunks */}
      <svg viewBox="0 0 388 46" className="block h-auto w-full" fill="none" aria-hidden="true">
        {/* Roof rack bars */}
        <line x1="42" y1="38" x2="346" y2="38" stroke="#374151" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="56" y1="38" x2="56" y2="46" stroke="#374151" strokeWidth="3" />
        <line x1="332" y1="38" x2="332" y2="46" stroke="#374151" strokeWidth="3" />

        {/* Colorful luggage & gift bundles */}
        <rect x="64" y="16" width="54" height="22" rx="4" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
        <rect x="74" y="11" width="34" height="5" rx="2" fill="#FBBF24" />
        <rect x="126" y="10" width="46" height="28" rx="4" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.5" />
        <line x1="126" y1="22" x2="172" y2="22" stroke="#93C5FD" strokeWidth="2" />
        <rect x="180" y="19" width="58" height="19" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
        <rect x="246" y="12" width="44" height="26" rx="4" fill="#059669" stroke="#064E3B" strokeWidth="1.5" />
        <rect x="296" y="20" width="36" height="18" rx="3" fill="#EC4899" stroke="#831843" strokeWidth="1.5" />
      </svg>

      {/* Main Coach Bus Body */}
      <motion.div
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-t-3xl rounded-b-2xl border-[3px] border-[#064E3B] bg-[#047857] shadow-2xl"
      >
        {/* Top Bus Destination Strip */}
        <div className="flex items-center justify-between bg-[#065F46] px-4 py-1.5 text-[10px] font-bold tracking-widest text-[#FDE68A] uppercase">
          <span>DHAKA EXPRESS</span>
          <span>• ★ •</span>
          <span>WALIMA COACH</span>
        </div>

        {/* 3 Passenger Windows with Guests */}
        <div className="grid grid-cols-3 gap-2.5 bg-[#047857] px-3.5 py-3" aria-hidden="true">
          {/* Guest 1: Uncle with Topi */}
          <div className="relative flex h-20 items-end justify-center overflow-hidden rounded-xl border-2 border-[#A7F3D0] bg-[#E0F2FE]">
            <svg viewBox="0 0 80 70" className="h-full w-full">
              <path d="M16 70 C16 46, 64 46, 64 70 Z" fill="#FFFDF7" stroke="#9CA3AF" />
              <circle cx="40" cy="34" r="13" fill="#E6B185" />
              <path d="M27 28 C27 17, 53 17, 53 28 Z" fill="#FFFFFF" stroke="#D1D5DB" />
              <circle cx="35" cy="34" r="1.4" fill="#1F2937" />
              <circle cx="45" cy="34" r="1.4" fill="#1F2937" />
              <path d="M36 40 Q40 43 44 40" stroke="#7C2D12" strokeWidth="1.5" fill="none" />
            </svg>
          </div>

          {/* Guest 2: Auntie in Festive Saree */}
          <div className="relative flex h-20 items-end justify-center overflow-hidden rounded-xl border-2 border-[#A7F3D0] bg-[#E0F2FE]">
            <svg viewBox="0 0 80 70" className="h-full w-full">
              <path d="M14 70 C16 46, 64 46, 66 70 Z" fill="#F59E0B" />
              <path d="M20 70 L56 48 L64 70 Z" fill="#D62828" />
              <circle cx="40" cy="33" r="12.5" fill="#E6B185" />
              <path d="M26 30 C27 17, 53 17, 54 30 C50 22, 30 22, 26 30 Z" fill="#1F2937" />
              <circle cx="40" cy="29" r="1.6" fill="#DC2626" />
              <circle cx="35.5" cy="33" r="1.3" fill="#1F2937" />
              <circle cx="44.5" cy="33" r="1.3" fill="#1F2937" />
              <path d="M36 39 Q40 42 44 39" stroke="#991B1B" strokeWidth="1.4" fill="none" />
            </svg>
          </div>

          {/* Guest 3: Young Girl in Pink */}
          <div className="relative flex h-20 items-end justify-center overflow-hidden rounded-xl border-2 border-[#A7F3D0] bg-[#E0F2FE]">
            <svg viewBox="0 0 80 70" className="h-full w-full">
              <path d="M18 70 C18 48, 62 48, 62 70 Z" fill="#EC4899" />
              <circle cx="40" cy="35" r="12" fill="#E6B185" />
              <path d="M27 33 C27 18, 53 18, 53 33 C48 24, 32 24, 27 33 Z" fill="#111827" />
              <circle cx="35.5" cy="35" r="1.3" fill="#1F2937" />
              <circle cx="44.5" cy="35" r="1.3" fill="#1F2937" />
              <path d="M36 41 Q40 44 44 41" stroke="#9D174D" strokeWidth="1.4" fill="none" />
            </svg>
          </div>
        </div>

        {/* Cream Body Panel with Event Details */}
        <div className="mx-3 mb-3 rounded-xl border-2 border-[#F4A91E] bg-[#FFFDF7] px-4 py-4 shadow-inner">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl font-bold text-[#006A4E]">
              {pickText(event.title, lang)}
            </h3>
            <span className="rounded-full bg-[#D62828]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#D62828]">
              ★ ★ ★
            </span>
          </div>
          <p className="mt-1 text-xs font-medium text-[#57534E]">
            {pickText(event.subtitle, lang)}
          </p>

          <ul className="mt-3 space-y-1.5 text-xs text-[#1F2937]">
            <li className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#DC2626]" />
              <span className="font-bold">{pickText(event.date, lang)}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F59E0B]" />
              <span className="font-semibold text-[#006A4E]">{pickText(event.time, lang)}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#2563EB]" />
              <div>
                <p className="font-bold">{pickText(event.venue, lang)}</p>
                <p className="text-[11px] text-[#57534E]">{pickText(event.address, lang)}</p>
              </div>
            </li>
          </ul>

          <div className="mt-3.5 border-t border-dashed border-[#D6D3D1] pt-3">
            <EventActionButtons event={event} variant="light" />
          </div>
        </div>

        {/* Front Bus Bumper & Headlights */}
        <div className="flex items-center justify-between bg-[#064E3B] px-5 py-2" aria-hidden="true">
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-5 rounded-full bg-[#FEF08A] ring-2 ring-[#F59E0B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
          </div>
          <div className="h-3 w-28 rounded-sm bg-[#D1D5DB] shadow-inner" />
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
            <span className="h-3.5 w-5 rounded-full bg-[#FEF08A] ring-2 ring-[#F59E0B]" />
          </div>
        </div>
      </motion.div>

      {/* Twin Bus Tires */}
      <div className="mx-auto flex w-[84%] justify-between px-4" aria-hidden="true">
        {[0, 1].map((t) => (
          <div
            key={t}
            className="h-5 w-12 rounded-b-lg bg-[#18181B] shadow-md ring-1 ring-white/15"
          />
        ))}
      </div>
    </motion.article>
  );
}

export function EventsShowcase({ wheelRotation }: { wheelRotation: MotionValue<number> }) {
  const { config, lang } = useWedding();
  const [holud, biye, boubhat] = config.events;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF7F1] via-[#FFFDF7] to-[#FEF7EC] pt-10">
      {/* Section Header */}
      <div className="mb-8 px-5 text-center">
        <p className="text-xs font-semibold tracking-wider text-[#D62828] uppercase">
          {pickText(config.eventsSection.eyebrow, lang)}
        </p>
        <h2 className="mt-1 font-display text-3xl font-bold text-[#1D1B1A]">
          {pickText(config.eventsSection.heading, lang)}
        </h2>
        <div className="mx-auto mt-2 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#F4A91E] via-[#D62828] to-[#006A4E]" />
      </div>

      {/* Event 1: Gaye Holud Tea Stall */}
      <div className="relative">
        <motion.div className="pointer-events-none absolute -top-2 right-3 z-20 w-16" animate={{ y: [0, -5, 0], rotate: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <GroomReaction mood="dance" className="h-auto w-full" />
        </motion.div>
        <HoludTeaStallCard event={holud} />
      </div>
      <RoadTrack wheelRotation={wheelRotation} carDirection="ltr" className="mt-2 mb-10" />

      {/* Event 2: Biye Rickshaw Hood */}
      <div className="relative">
        <motion.div className="pointer-events-none absolute -top-2 left-3 z-20 w-16" animate={{ y: [0, -4, 0], scale: [1, 1.04, 1] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
          <GroomReaction mood="love" className="h-auto w-full" />
        </motion.div>
        <BiyeRickshawHoodCard event={biye} />
      </div>
      <RoadTrack wheelRotation={wheelRotation} carDirection="rtl" className="mt-2 mb-10" />

      {/* Event 3: Boubhat Dhaka Bus */}
      <div className="relative">
        <motion.div className="pointer-events-none absolute -top-2 right-3 z-20 w-16" animate={{ y: [0, -5, 0], rotate: [0, -4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <GroomReaction mood="party" className="h-auto w-full" />
        </motion.div>
        <BoubhatDhakaBusCard event={boubhat} />
      </div>
      <RoadTrack
        wheelRotation={wheelRotation}
        showCng
        carDirection="ltr"
        cngDirection="rtl"
        className="mt-2"
      />
    </section>
  );
}
