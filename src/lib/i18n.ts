import type { LocalizedText } from '@/config/wedding.config';

export type Language = 'bn' | 'en';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

/**
 * Converts ASCII digits 0-9 into Bengali digits ০-৯.
 */
export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

/**
 * Formats a number with optional zero-padding and localizes digits for Bengali mode.
 */
export function formatLocalizedNumber(value: number, lang: Language, padLength = 2): string {
  const padded = String(Math.max(0, Math.floor(value))).padStart(padLength, '0');
  return lang === 'bn' ? toBengaliDigits(padded) : padded;
}

/**
 * Resolves a bilingual text object with Bengali fallback.
 */
export function pickText(text: LocalizedText, lang: Language): string {
  const value = text[lang] || text.bn || text.en;
  return lang === 'bn' ? toBengaliDigits(value) : value;
}

export function joinCoupleNames(groom: string, bride: string, lang: Language): string {
  return lang === 'bn' ? `${groom} ও ${bride}` : `${groom} & ${bride}`;
}

export const uiLabels = {
  groomBadge: { bn: 'বর', en: 'GROOM' },
  brideBadge: { bn: 'কনে', en: 'BRIDE' },
  viewMap: { bn: '📍 ম্যাপ দেখুন', en: '📍 View Map' },
  addToCalendar: { bn: '📅 ক্যালেন্ডারে সেভ করুন', en: '📅 Save to Calendar' },
  countdownUnits: {
    days: { bn: 'দিন', en: 'DAYS' },
    hours: { bn: 'ঘণ্টা', en: 'HOURS' },
    minutes: { bn: 'মিনিট', en: 'MINS' },
    seconds: { bn: 'সেকেন্ড', en: 'SECS' },
  },
  celebrationBegun: {
    bn: 'শুভ বিবাহ উৎসব শুরু হয়েছে!',
    en: 'The celebration has begun!',
  },
  audioPlay: { bn: 'সুর চালু করুন', en: 'Play Music' },
  audioMute: { bn: 'সুর বন্ধ করুন', en: 'Mute Music' },
  createYourOwn: { bn: 'নিজের আমন্ত্রণপত্র তৈরি করুন', en: 'Create Your Own Invite' },
  openSourceNote: {
    bn: 'ওপেন-সোর্স রিকশা আর্ট ডিজিটাল আমন্ত্রণ',
    en: 'Open-source Rickshaw Art Digital Invite',
  },
  customizeStudio: {
    title: { bn: 'নিজের আমন্ত্রণপত্র সাজান', en: 'Customize Your Invite' },
    subtitle: {
      bn: 'নাম, তারিখ ও ভেন্যু পরিবর্তন করে সাথে সাথে প্রিভিউ দেখুন, লিংক শেয়ার করুন অথবা GitHub ফর্কের জন্য wedding.config.ts ডাউনলোড করুন।',
      en: 'Edit couple details, event dates, and venues live. Share a link or download wedding.config.ts for your own GitHub fork.',
    },
    tabs: {
      couple: { bn: 'বর-কনে ও পরিবার', en: 'Couple & Family' },
      events: { bn: 'অনুষ্ঠানসূচি', en: 'Events' },
      messages: { bn: 'বার্তা ও সময়', en: 'Messages & Time' },
    },
    copyUrl: { bn: 'শেয়ার লিংক কপি করুন', en: 'Copy Shareable URL' },
    copied: { bn: 'লিংক কপি হয়েছে!', en: 'Link Copied!' },
    downloadConfig: { bn: 'wedding.config.ts ডাউনলোড', en: 'Download wedding.config.ts' },
    reset: { bn: 'ডিফল্ট রিসেট', en: 'Reset Default' },
    close: { bn: 'সম্পন্ন', en: 'Done' },
  },
} as const;
