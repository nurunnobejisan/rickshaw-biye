'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, RotateCcw, X } from 'lucide-react';
import { useWedding } from '@/components/context/WeddingContext';
import type { LocalizedText, WeddingEventConfig } from '@/config/wedding.config';
import { generateConfigFileContent } from '@/lib/configExporter';
import { pickText, uiLabels } from '@/lib/i18n';
import { buildShareableInviteUrl } from '@/lib/urlConfig';

type TabKey = 'couple' | 'events' | 'messages';

function BilingualField({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
}) {
  return (
    <div className="space-y-1.5 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-2.5">
      <p className="text-[11px] font-bold text-[#374151]">{label}</p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div>
          <label className="mb-0.5 block text-[10px] font-semibold text-[#006A4E]">
            বাংলা (BN)
          </label>
          {multiline ? (
            <textarea
              rows={2}
              value={value.bn}
              onChange={(e) => onChange({ ...value, bn: e.target.value })}
              className="w-full rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs text-[#111827] focus:border-[#006A4E] focus:outline-none"
            />
          ) : (
            <input
              type="text"
              value={value.bn}
              onChange={(e) => onChange({ ...value, bn: e.target.value })}
              className="w-full rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs text-[#111827] focus:border-[#006A4E] focus:outline-none"
            />
          )}
        </div>
        <div>
          <label className="mb-0.5 block text-[10px] font-semibold text-[#6B7280]">
            English (EN)
          </label>
          {multiline ? (
            <textarea
              rows={2}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className="w-full rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs text-[#111827] focus:border-[#006A4E] focus:outline-none"
            />
          ) : (
            <input
              type="text"
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className="w-full rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs text-[#111827] focus:border-[#006A4E] focus:outline-none"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function CustomizeDrawer() {
  const { config, setConfig, resetConfig, isCustomizeOpen, setIsCustomizeOpen, lang } =
    useWedding();
  const [activeTab, setActiveTab] = useState<TabKey>('couple');
  const [copied, setCopied] = useState(false);

  const updateEvent = (
    index: 0 | 1 | 2,
    updater: (prev: WeddingEventConfig) => WeddingEventConfig
  ) => {
    setConfig((prev) => {
      const nextEvents: [WeddingEventConfig, WeddingEventConfig, WeddingEventConfig] = [
        prev.events[0],
        prev.events[1],
        prev.events[2],
      ];
      nextEvents[index] = updater(nextEvents[index]);
      return { ...prev, events: nextEvents };
    });
  };

  const handleCopyShareUrl = async () => {
    const shareUrl = buildShareableInviteUrl(config);
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy your shareable invite URL:', shareUrl);
    }
  };

  const handleDownloadConfig = () => {
    const tsContent = generateConfigFileContent(config);
    const blob = new Blob([tsContent], { type: 'text/typescript;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = 'wedding.config.ts';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(objectUrl);
  };

  return (
    <AnimatePresence>
      {isCustomizeOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCustomizeOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={pickText(uiLabels.customizeStudio.title, lang)}
            initial={{ y: '100%', opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#E5E7EB] bg-gradient-to-r from-[#006A4E] to-[#047857] px-5 py-4 text-white">
              <div>
                <h2 className="text-base font-extrabold">
                  {pickText(uiLabels.customizeStudio.title, lang)}
                </h2>
                <p className="mt-0.5 text-[11px] text-[#D1FAE5]">
                  {pickText(uiLabels.customizeStudio.subtitle, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomizeOpen(false)}
                aria-label="Close customize drawer"
                className="ml-2 cursor-pointer rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Section Tabs */}
            <div className="flex gap-1 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-2">
              {(['couple', 'events', 'messages'] as TabKey[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 cursor-pointer rounded-lg px-2 py-1.5 text-xs font-bold transition ${
                    activeTab === tab
                      ? 'bg-[#006A4E] text-white shadow-sm'
                      : 'text-[#4B5563] hover:bg-white'
                  }`}
                >
                  {pickText(uiLabels.customizeStudio.tabs[tab], lang)}
                </button>
              ))}
            </div>

            {/* Scrollable Form Fields */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {activeTab === 'couple' && (
                <>
                  <BilingualField
                    label={lang === 'bn' ? 'বরের নাম (Groom Name)' : 'Groom Name'}
                    value={config.couple.groom.name}
                    onChange={(next) =>
                      setConfig((prev) => ({
                        ...prev,
                        couple: { ...prev.couple, groom: { ...prev.couple.groom, name: next } },
                      }))
                    }
                  />
                  <BilingualField
                    label={lang === 'bn' ? 'বরের পিতা-মাতা (Groom Parents)' : 'Groom Parents'}
                    value={config.couple.groom.parents}
                    onChange={(next) =>
                      setConfig((prev) => ({
                        ...prev,
                        couple: {
                          ...prev.couple,
                          groom: { ...prev.couple.groom, parents: next },
                        },
                      }))
                    }
                  />
                  <BilingualField
                    label={lang === 'bn' ? 'কনের নাম (Bride Name)' : 'Bride Name'}
                    value={config.couple.bride.name}
                    onChange={(next) =>
                      setConfig((prev) => ({
                        ...prev,
                        couple: { ...prev.couple, bride: { ...prev.couple.bride, name: next } },
                      }))
                    }
                  />
                  <BilingualField
                    label={lang === 'bn' ? 'কনের পিতা-মাতা (Bride Parents)' : 'Bride Parents'}
                    value={config.couple.bride.parents}
                    onChange={(next) =>
                      setConfig((prev) => ({
                        ...prev,
                        couple: {
                          ...prev.couple,
                          bride: { ...prev.couple.bride, parents: next },
                        },
                      }))
                    }
                  />
                  <BilingualField
                    label={lang === 'bn' ? 'আয়োজক পরিবার (Host Families)' : 'Host Families'}
                    value={config.hostFamilies}
                    onChange={(next) => setConfig((prev) => ({ ...prev, hostFamilies: next }))}
                  />
                  <BilingualField
                    label={lang === 'bn' ? 'মূল বিবাহের তারিখ (Hero Date)' : 'Hero Date Label'}
                    value={config.hero.dateLabel}
                    onChange={(next) =>
                      setConfig((prev) => ({ ...prev, hero: { ...prev.hero, dateLabel: next } }))
                    }
                  />
                  <BilingualField
                    label={lang === 'bn' ? 'মূল ভেন্যু (Hero Venue)' : 'Hero Venue Label'}
                    value={config.hero.venueLabel}
                    onChange={(next) =>
                      setConfig((prev) => ({ ...prev, hero: { ...prev.hero, venueLabel: next } }))
                    }
                  />
                </>
              )}

              {activeTab === 'events' && (
                <div className="space-y-4">
                  {config.events.map((ev, idx) => {
                    const eventIdx = idx as 0 | 1 | 2;
                    return (
                      <div
                        key={ev.id}
                        className="space-y-2.5 rounded-2xl border border-[#D1D5DB] bg-white p-3 shadow-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-extrabold text-[#92400E]">
                            {pickText(ev.title, lang)}
                          </span>
                        </div>

                        <BilingualField
                          label={lang === 'bn' ? 'অনুষ্ঠানের তারিখ' : 'Event Date'}
                          value={ev.date}
                          onChange={(next) => updateEvent(eventIdx, (p) => ({ ...p, date: next }))}
                        />
                        <BilingualField
                          label={lang === 'bn' ? 'সময়' : 'Event Time'}
                          value={ev.time}
                          onChange={(next) => updateEvent(eventIdx, (p) => ({ ...p, time: next }))}
                        />
                        <BilingualField
                          label={lang === 'bn' ? 'ভেন্যুর নাম' : 'Venue Name'}
                          value={ev.venue}
                          onChange={(next) => updateEvent(eventIdx, (p) => ({ ...p, venue: next }))}
                        />
                        <BilingualField
                          label={lang === 'bn' ? 'ঠিকানা' : 'Address'}
                          value={ev.address}
                          onChange={(next) =>
                            updateEvent(eventIdx, (p) => ({ ...p, address: next }))
                          }
                        />
                        <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-2.5">
                          <label className="mb-1 block text-[11px] font-bold text-[#374151]">
                            Google Maps URL
                          </label>
                          <input
                            type="url"
                            value={ev.mapsUrl}
                            onChange={(e) =>
                              updateEvent(eventIdx, (p) => ({ ...p, mapsUrl: e.target.value }))
                            }
                            className="w-full rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs text-[#111827] focus:border-[#006A4E] focus:outline-none"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'messages' && (
                <>
                  <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-2.5">
                    <label className="mb-1 block text-[11px] font-bold text-[#374151]">
                      Countdown Target ISO Date (YYYY-MM-DDTHH:mm:ss+06:00)
                    </label>
                    <input
                      type="text"
                      value={config.countdown.targetIso}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          countdown: { ...prev.countdown, targetIso: e.target.value },
                        }))
                      }
                      className="w-full rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 font-mono text-xs text-[#111827] focus:border-[#006A4E] focus:outline-none"
                    />
                  </div>

                  <BilingualField
                    label={lang === 'bn' ? 'সাদর নিমন্ত্রণ বার্তা' : 'Invitation Message'}
                    value={config.invitation.message}
                    multiline
                    onChange={(next) =>
                      setConfig((prev) => ({
                        ...prev,
                        invitation: { ...prev.invitation, message: next },
                      }))
                    }
                  />

                  <BilingualField
                    label={lang === 'bn' ? 'মূল ভেন্যুর নাম' : 'Main Wedding Venue'}
                    value={config.mainVenue.name}
                    onChange={(next) =>
                      setConfig((prev) => ({
                        ...prev,
                        mainVenue: { ...prev.mainVenue, name: next },
                      }))
                    }
                  />

                  <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-2.5">
                    <label className="mb-1 block text-[11px] font-bold text-[#374151]">
                      Main Venue Google Maps URL
                    </label>
                    <input
                      type="url"
                      value={config.mainVenue.mapsUrl}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          mainVenue: { ...prev.mainVenue, mapsUrl: e.target.value },
                        }))
                      }
                      className="w-full rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs text-[#111827] focus:border-[#006A4E] focus:outline-none"
                    />
                  </div>

                  <BilingualField
                    label={lang === 'bn' ? 'শেষ আশীর্বাদ বার্তা' : 'Finale Blessing Message'}
                    value={config.finale.message}
                    multiline
                    onChange={(next) =>
                      setConfig((prev) => ({
                        ...prev,
                        finale: { ...prev.finale, message: next },
                      }))
                    }
                  />
                </>
              )}
            </div>

            {/* Footer Actions */}
            <div className="border-t border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#006A4E] px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#00553E]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{pickText(uiLabels.customizeStudio.copied, lang)}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{pickText(uiLabels.customizeStudio.copyUrl, lang)}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadConfig}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#D62828]/30 bg-white px-3 py-2.5 text-xs font-bold text-[#B91C1C] shadow-sm transition hover:bg-[#FEF2F2]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{pickText(uiLabels.customizeStudio.downloadConfig, lang)}</span>
                </button>
              </div>

              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={resetConfig}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#6B7280] hover:text-[#DC2626]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{pickText(uiLabels.customizeStudio.reset, lang)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsCustomizeOpen(false)}
                  className="cursor-pointer rounded-lg px-3 py-1 text-xs font-bold text-[#006A4E] hover:bg-[#ECFDF5]"
                >
                  {pickText(uiLabels.customizeStudio.close, lang)}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
