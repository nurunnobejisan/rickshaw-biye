'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaultWeddingConfig, type WeddingConfig } from '@/config/wedding.config';
import type { Language } from '@/lib/i18n';
import { decodeConfigFromQueryParam, hasConfigOverrides } from '@/lib/urlConfig';

interface WeddingContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  config: WeddingConfig;
  setConfig: React.Dispatch<React.SetStateAction<WeddingConfig>>;
  resetConfig: () => void;
  isCustomizeOpen: boolean;
  setIsCustomizeOpen: (open: boolean) => void;
  hasCustomOverrides: boolean;
}

const WeddingContext = createContext<WeddingContextValue | null>(null);

export function WeddingProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('bn');
  const [config, setConfig] = useState<WeddingConfig>(defaultWeddingConfig);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);

    const inviteParam = params.get('invite');
    if (inviteParam) {
      setConfig(decodeConfigFromQueryParam(inviteParam));
    }

    const langParam = params.get('lang');
    if (langParam === 'en' || langParam === 'bn') {
      setLang(langParam);
    }

    if (params.get('customize') === '1') {
      setIsCustomizeOpen(true);
    }
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(defaultWeddingConfig);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('invite');
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const hasCustomOverrides = useMemo(() => hasConfigOverrides(config), [config]);

  const value = useMemo<WeddingContextValue>(
    () => ({
      lang,
      setLang,
      config,
      setConfig,
      resetConfig,
      isCustomizeOpen,
      setIsCustomizeOpen,
      hasCustomOverrides,
    }),
    [lang, config, resetConfig, isCustomizeOpen, hasCustomOverrides]
  );

  return <WeddingContext.Provider value={value}>{children}</WeddingContext.Provider>;
}

export function useWedding(): WeddingContextValue {
  const ctx = useContext(WeddingContext);
  if (!ctx) {
    throw new Error('useWedding must be used inside a WeddingProvider');
  }
  return ctx;
}
