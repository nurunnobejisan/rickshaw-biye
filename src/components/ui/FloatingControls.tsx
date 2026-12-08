'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useWedding } from '@/components/context/WeddingContext';
import { WeddingAudioPlayer } from '@/lib/audioMelody';
import { pickText, uiLabels } from '@/lib/i18n';

export function FloatingControls({ autoPlaySignal = 0 }: { autoPlaySignal?: number }) {
  const { lang, setLang, config } = useWedding();
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<WeddingAudioPlayer | null>(null);

  useEffect(() => {
    playerRef.current = new WeddingAudioPlayer();
    return () => {
      playerRef.current?.stop();
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (autoPlaySignal <= 0) return;
    const player = playerRef.current;
    if (player && !player.isPlaying) {
      setIsPlaying(true);
      player.start(config.music.audioFileUrl);
    }
  }, [autoPlaySignal, config.music.audioFileUrl]);

  const toggleAudio = async () => {
    const player = playerRef.current;
    if (!player) return;

    if (player.isPlaying) {
      player.stop();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      await player.start(config.music.audioFileUrl);
    }
  };

  return (
    <div className="pointer-events-none fixed inset-y-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2">
      {/* Top-right EN | বাংলা Pill Toggle */}
      <div className="pointer-events-auto absolute top-3.5 right-3.5">
        <div
          role="group"
          aria-label="Language switcher"
          className="inline-flex items-center rounded-full border border-[#006A4E]/20 bg-white/95 p-1 shadow-[0_4px_16px_rgba(0,0,0,0.14)] backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-colors ${
              lang === 'en'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'text-[#374151] hover:text-[#006A4E]'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('bn')}
            aria-pressed={lang === 'bn'}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-colors ${
              lang === 'bn'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'text-[#374151] hover:text-[#006A4E]'
            }`}
          >
            বাংলা
          </button>
        </div>
      </div>

      {/* Bottom-right Circular Red Audio Button */}
      <div className="pointer-events-auto absolute right-4 bottom-5">
        <motion.button
          type="button"
          onClick={toggleAudio}
          whileTap={{ scale: 0.92 }}
          aria-label={
            isPlaying ? pickText(uiLabels.audioMute, lang) : pickText(uiLabels.audioPlay, lang)
          }
          title={
            isPlaying ? pickText(uiLabels.audioMute, lang) : pickText(uiLabels.audioPlay, lang)
          }
          className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#D62828] text-white shadow-[0_6px_20px_rgba(214,40,40,0.45)] ring-2 ring-white/90 transition hover:bg-[#B91C1C]"
        >
          {isPlaying && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.38], opacity: [0.55, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
              className="absolute inset-0 rounded-full bg-[#D62828]"
            />
          )}
          <span className="relative z-10">
            {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
