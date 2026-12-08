import { pickText, type Language, joinCoupleNames } from './i18n';

export interface CalendarEventPayload {
  id: string;
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
  url?: string;
}

function toIcsUtcTimestamp(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) {
    const fallback = new Date('2027-02-19T13:00:00Z');
    return fallback.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  }
  return parsed.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildIcsContent(payload: CalendarEventPayload): string {
  const nowStamp = toIcsUtcTimestamp(new Date().toISOString());
  const startStamp = toIcsUtcTimestamp(payload.startIso);
  const endStamp = toIcsUtcTimestamp(payload.endIso);
  const uid = `${payload.id}-${startStamp}@rickshaw-biye.local`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rickshaw Biye//Bangladeshi Wedding Invite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${startStamp}`,
    `DTEND:${endStamp}`,
    `SUMMARY:${escapeIcsValue(payload.title)}`,
    `DESCRIPTION:${escapeIcsValue(payload.description)}`,
    `LOCATION:${escapeIcsValue(payload.location)}`,
    ...(payload.url ? [`URL:${escapeIcsValue(payload.url)}`] : []),
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

export function downloadCalendarIcs(
  payload: CalendarEventPayload,
  filenameSlug: string
): void {
  const icsContent = buildIcsContent(payload);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = `${filenameSlug}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(objectUrl);
}

export function buildEventCalendarPayload(
  eventTitle: { bn: string; en: string },
  eventDescription: { bn: string; en: string },
  venueName: { bn: string; en: string },
  venueAddress: { bn: string; en: string },
  startIso: string,
  endIso: string,
  mapsUrl: string,
  groomName: { bn: string; en: string },
  brideName: { bn: string; en: string },
  lang: Language,
  id: string
): CalendarEventPayload {
  const couple = joinCoupleNames(pickText(groomName, lang), pickText(brideName, lang), lang);
  const title = `${pickText(eventTitle, lang)} — ${couple}`;
  const location = `${pickText(venueName, lang)}, ${pickText(venueAddress, lang)}`;
  const description = `${pickText(eventDescription, lang)}\nMap: ${mapsUrl}`;

  return {
    id,
    title,
    description,
    location,
    startIso,
    endIso,
    url: mapsUrl,
  };
}
