import type { WeddingConfig } from '@/config/wedding.config';

export function generateConfigFileContent(config: WeddingConfig): string {
  const serialized = JSON.stringify(config, null, 2);
  return `// Auto-generated from Rickshaw Biye Customize Studio
// Replace src/config/wedding.config.ts in your GitHub fork with this file.

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface PersonInfo {
  name: LocalizedText;
  parents: LocalizedText;
  familyLine: LocalizedText;
}

export interface WeddingEventConfig {
  id: 'holud' | 'biye' | 'boubhat';
  title: LocalizedText;
  subtitle: LocalizedText;
  stallSign?: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  venue: LocalizedText;
  address: LocalizedText;
  mapsUrl: string;
  icsStartIso: string;
  icsEndIso: string;
  description: LocalizedText;
}

export interface WeddingConfig {
  meta: {
    siteTitle: LocalizedText;
    siteDescription: LocalizedText;
  };
  hero: {
    topCaption: LocalizedText;
    welcomeSubtitle: LocalizedText;
    dateLabel: LocalizedText;
    venueLabel: LocalizedText;
    scrollCta: LocalizedText;
  };
  couple: {
    groom: PersonInfo;
    bride: PersonInfo;
  };
  hostFamilies: LocalizedText;
  invitation: {
    bismillahArabic: string;
    bismillahCaption: LocalizedText;
    title: LocalizedText;
    message: LocalizedText;
  };
  familySection: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
  };
  eventsSection: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
  };
  events: [WeddingEventConfig, WeddingEventConfig, WeddingEventConfig];
  countdown: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    targetIso: string;
  };
  mainVenue: {
    badge: LocalizedText;
    name: LocalizedText;
    address: LocalizedText;
    dateTimeLine: LocalizedText;
    mapsUrl: string;
    icsStartIso: string;
    icsEndIso: string;
  };
  finale: {
    heading: LocalizedText;
    message: LocalizedText;
    datePlaceLine: LocalizedText;
    signOffPrefix: LocalizedText;
  };
  music: {
    audioFileUrl: string;
  };
}

export const defaultWeddingConfig: WeddingConfig = ${serialized};
`;
}
