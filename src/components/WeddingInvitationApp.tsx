'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { WeddingProvider } from '@/components/context/WeddingContext';
import {
  HeroOpeningSequence,
  type OpeningPhase,
} from '@/components/illustrations/HeroOpeningSequence';
import { InvitationBillboard } from '@/components/illustrations/InvitationBillboard';
import { FamilySignboards } from '@/components/illustrations/FamilySignboards';
import { EventsShowcase } from '@/components/illustrations/EventCards';
import { CountdownSkyline } from '@/components/illustrations/CountdownSkyline';
import { DhakaFinaleScene } from '@/components/illustrations/DhakaFinaleScene';
import { FloatingControls } from '@/components/ui/FloatingControls';
import { CustomizeDrawer } from '@/components/ui/CustomizeDrawer';
import { FestivePetalsOverlay } from '@/components/ui/FestivePetalsOverlay';
import { ScrollAndCursorEffects } from '@/components/ui/ScrollAndCursorEffects';

function InvitationStoryCanvas() {
  const [openingPhase, setOpeningPhase] = useState<OpeningPhase>('locked');
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(false);

  const isScrollLocked = openingPhase !== 'opened';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isScrollLocked) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [isScrollLocked]);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001,
  });

  // 10 full wheel revolutions from top to bottom as the user scrolls
  const wheelRotation = useTransform(smoothScroll, [0, 1], [0, 3600]);

  useEffect(() => {
    if (isScrollLocked) {
      setShowScrollHint(false);
      return;
    }
    setShowScrollHint(true);
    const t = window.setTimeout(() => setShowScrollHint(false), 7000);
    const unsub = scrollYProgress.on('change', (v) => {
      if (v > 0.04) setShowScrollHint(false);
    });
    return () => {
      window.clearTimeout(t);
      unsub();
    };
  }, [isScrollLocked, scrollYProgress]);

  const handleStartMusic = () => {
    setAutoPlaySignal((n) => n + 1);
  };

  const handleScrollDownClick = () => {
    const target = document.getElementById('invitation-billboard');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setShowScrollHint(false);
    }
  };

  return (
    <div
      className={`rb-app-shell relative w-full bg-[#EAE6DF] ${
        isScrollLocked ? 'h-screen overflow-hidden' : 'min-h-screen'
      }`}
    >
      {/* Centered Mobile-First Viewport Container (full-width on mobile, max-w-[430px] on desktop) */}
      <main
        className={`relative mx-auto w-full max-w-[430px] bg-[#FFFDF9] shadow-[0_0_60px_rgba(24,24,27,0.16)] ${
          isScrollLocked ? 'h-screen overflow-hidden' : 'min-h-screen overflow-x-clip'
        }`}
      >
        {/* Subtle Scroll Progress Ribbon (visible once opened) */}
        {!isScrollLocked && (
          <motion.div
            style={{ scaleX: smoothScroll }}
            aria-hidden="true"
            className="sticky top-0 z-30 h-1 w-full origin-left bg-gradient-to-r from-[#1B4332] via-[#E9B44C] to-[#C83E37]"
          />
        )}

        <HeroOpeningSequence
          phase={openingPhase}
          onPhaseChange={setOpeningPhase}
          onStartMusic={handleStartMusic}
          onScrollDownClick={handleScrollDownClick}
          wheelRotation={wheelRotation}
        />

        {!isScrollLocked && (
          <>
            <InvitationBillboard wheelRotation={wheelRotation} />
            <FamilySignboards wheelRotation={wheelRotation} />
            <EventsShowcase wheelRotation={wheelRotation} />
            <CountdownSkyline wheelRotation={wheelRotation} />
            <DhakaFinaleScene wheelRotation={wheelRotation} />
          </>
        )}
      </main>

      <FloatingControls autoPlaySignal={autoPlaySignal} />
      {!isScrollLocked && <FestivePetalsOverlay />}
      <ScrollAndCursorEffects showScrollHint={showScrollHint} />
      <CustomizeDrawer />
    </div>
  );
}

export function WeddingInvitationApp() {
  return (
    <WeddingProvider>
      <InvitationStoryCanvas />
    </WeddingProvider>
  );
}
