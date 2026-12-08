'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, MousePointer2, Hand, Wand2 } from 'lucide-react';

type FxSettings = {
  cursor: boolean;
  sparkles: boolean;
  scrollHint: boolean;
  smooth: boolean;
};

const DEFAULTS: FxSettings = { cursor: true, sparkles: true, scrollHint: true, smooth: true };

function loadSettings(): FxSettings {
  if (typeof window === 'undefined') return DEFAULTS;
  try {
    const raw = window.localStorage.getItem('rb_fx');
    if (!raw) return DEFAULTS;
    return { ...DEFAULTS, ...(JSON.parse(raw) as Partial<FxSettings>) };
  } catch {
    return DEFAULTS;
  }
}

function SparkleBurst({ x, y, id }: { x: number; y: number; id: number }) {
  const pieces = Array.from({ length: 10 }).map((_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const dist = 18 + (i % 3) * 10;
    return {
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
      color: ['#F4A91E', '#D62828', '#FDE68A', '#FB7185', '#86EFAC'][i % 5],
      size: 4 + (i % 3) * 2,
    };
  });
  return (
    <div key={id} className="pointer-events-none fixed z-[100]" style={{ left: x, top: y }}>
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: p.dx, y: p.dy, opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute block rounded-full"
          style={{ width: p.size, height: p.size, backgroundColor: p.color, boxShadow: `0 0 8px ${p.color}` }}
        />
      ))}
    </div>
  );
}

export function ScrollAndCursorEffects({ showScrollHint }: { showScrollHint: boolean }) {
  const [settings, setSettings] = useState<FxSettings>(DEFAULTS);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [bursts, setBursts] = useState<{ x: number; y: number; id: number }[]>([]);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const idRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    setSettings(loadSettings());
    setIsFinePointer(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('rb_fx', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.style.scrollBehavior = settings.smooth ? 'smooth' : 'auto';
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, [settings.smooth]);

  useEffect(() => {
    if (!isFinePointer || !settings.cursor) return;
    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const clickable = !!el?.closest('button,a,input,textarea,select,[role="button"]');
      setHovering(clickable);
    };
    const onDown = (e: MouseEvent) => {
      setPressed(true);
      if (settings.sparkles) {
        idRef.current += 1;
        const id = idRef.current;
        setBursts((b) => [...b.slice(-6), { x: e.clientX, y: e.clientY, id }]);
        window.setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 800);
      }
    };
    const onUp = () => setPressed(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    const loop = () => {
      setRing((r) => ({
        x: r.x + (targetRef.current.x - r.x) * 0.18,
        y: r.y + (targetRef.current.y - r.y) * 0.18,
      }));
      rafRef.current = window.requestAnimationFrame(loop);
    };
    rafRef.current = window.requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isFinePointer, settings.cursor, settings.sparkles]);

  const toggle = (k: keyof FxSettings) => setSettings((s) => ({ ...s, [k]: !s[k] }));

  return (
    <>
      {/* Custom cursor (desktop) */}
      {isFinePointer && settings.cursor && (
        <>
          <style>{`@media (pointer:fine){body,.rb-app-shell,.rb-app-shell *{cursor:none !important;}}`}</style>
          <motion.div
            className="pointer-events-none fixed z-[120] -translate-x-1/2 -translate-y-1/2"
            style={{ left: pos.x, top: pos.y }}
            animate={{ scale: pressed ? 0.7 : hovering ? 1.5 : 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
          >
            <div
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #FDE68A, #D62828)',
                boxShadow: '0 0 14px rgba(244,169,30,0.85), 0 0 28px rgba(214,40,40,0.35)',
              }}
            >
              <span style={{ fontSize: 11, lineHeight: 1 }}>✦</span>
            </div>
          </motion.div>
          <motion.div
            className="pointer-events-none fixed z-[119] -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
            style={{ left: ring.x, top: ring.y, width: hovering ? 44 : 34, height: hovering ? 44 : 34 }}
            animate={{
              borderColor: hovering ? 'rgba(244,169,30,0.95)' : 'rgba(214,40,40,0.55)',
              backgroundColor: hovering ? 'rgba(244,169,30,0.08)' : 'rgba(255,255,255,0)',
            }}
            transition={{ duration: 0.2 }}
          />
        </>
      )}

      {/* Click sparkles */}
      {settings.sparkles && bursts.map((b) => <SparkleBurst key={b.id} x={b.x} y={b.y} id={b.id} />)}

      {/* Scroll hand hint */}
      <AnimatePresence>
        {showScrollHint && settings.scrollHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-none fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 text-center"
          >
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1B4332]/90 text-white shadow-lg ring-2 ring-[#F4A91E]/70"
            >
              {isFinePointer ? <MousePointer2 size={22} /> : <Hand size={22} />}
            </motion.div>
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-2 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold tracking-wide text-[#1B4332] shadow"
            >
              {isFinePointer ? 'SCROLL DOWN' : 'SWIPE UP'}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Effects options button + panel */}
      <div className="fixed bottom-6 left-5 z-[70]">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className="mb-3 w-56 rounded-2xl border border-[#E9B44C]/40 bg-[#FFFDF9]/96 p-3 shadow-[0_12px_30px_rgba(0,0,0,0.18)] backdrop-blur"
            >
              <p className="mb-2 flex items-center gap-2 text-xs font-bold text-[#1B4332]">
                <Wand2 size={14} className="text-[#C83E37]" /> Effects Options
              </p>
              {([
                ['cursor', 'Custom Cursor', MousePointer2],
                ['sparkles', 'Click Sparkles', Sparkles],
                ['scrollHint', 'Scroll Hand Hint', Hand],
                ['smooth', 'Smooth Scroll', Wand2],
              ] as const).map(([key, label, Icon]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggle(key)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-[11px] font-semibold text-[#3D405B] hover:bg-[#F6F1E8]"
                >
                  <span className="flex items-center gap-2"><Icon size={13} className="text-[#1B4332]" />{label}</span>
                  <span className={`h-5 w-9 rounded-full p-0.5 transition ${settings[key] ? 'bg-[#1B4332]' : 'bg-[#D4D4D8]'}`}>
                    <span className={`block h-4 w-4 rounded-full bg-white transition ${settings[key] ? 'translate-x-4' : 'translate-x-0'}`} />
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF9] text-[#1B4332] shadow-[0_8px_20px_rgba(0,0,0,0.18)] ring-2 ring-[#E9B44C]/70 transition hover:scale-105"
          aria-label="Effects options"
          title="Effects options"
        >
          <Sparkles size={18} />
        </button>
      </div>
    </>
  );
}
