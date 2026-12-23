import countryTimeZones from '../data/countryTimeZones.json';

/** One stored event. Short keys keep the daily files small; see public/api/visit.php. */
export interface VisitRow { t: number; v: string; e: string; p: string; r?: string; s?: string; c?: string; z?: string; d?: string; b?: string; o?: string; n?: number }
export interface Visit { start: number; end: number; visitor: string; country: string; area: string; device: string; browser: string; system: string; channel: string; source: string; campaign: string; pages: string[]; seconds: number; actions: string[] }
export interface Count { label: string; value: number }
export interface Point { start: number; label: string; full: string; visitors: number; views: number }
export interface Totals { visitors: number; visits: number; views: number; seconds: number; contacts: number }
export interface Report { totals: Totals; previous: Totals | null; timeline: Point[]; hours: Count[]; weekdays: Count[]; countries: Count[]; channels: Count[]; sources: Count[]; pages: Count[]; devices: Count[]; browsers: Count[]; actions: Count[]; visits: Visit[]; liveNow: number }

const ZONE_COUNTRY = new Map(Object.entries(countryTimeZones as Record<string, string[]>).flatMap(([code, zones]) => zones.map(zone => [zone, code] as const)));
const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
export const countryForZone = (zone?: string) => {
  const code = zone && ZONE_COUNTRY.get(zone);
  return code ? regionNames.of(code) || code : 'Unknown';
};
const areaForZone = (zone?: string) => zone?.includes('/') ? zone.split('/').pop()!.replace(/_/g, ' ') : '';

export const ACTION_LABELS: Record<string, string> = {
  brief_sent: 'Sent a project brief', brief_open: 'Opened the brief form', whatsapp: 'Tapped WhatsApp', email: 'Tapped email', phone: 'Tapped phone number', video: 'Watched the intro video', social: 'Opened a social profile',
};
const CONTACT_ACTIONS = new Set(['brief_sent', 'whatsapp', 'email', 'phone']);

const CHANNELS: [string, RegExp][] = [
  ['AI assistants', /chatgpt|openai|perplexity|claude\.ai|gemini|copilot|\bpoe\.com|you\.com$/],
  ['Search engines', /^google\.|\.google\.|^google$|bing|duckduckgo|yahoo|ecosia|yandex|baidu|search\.brave|startpage|qwant/],
  ['Social media', /instagram|facebook|linkedin|lnkd\.in|^t\.co$|twitter|^x\.com$|youtube|youtu\.be|pinterest|reddit|tiktok|threads|whatsapp|snapchat|^ig$|^fb$/],
];
export function classifySource(row: Pick<VisitRow, 'r' | 's'>): { channel: string; source: string } {
  const source = (row.s || row.r || '').toLowerCase();
  if (!source) return { channel: 'Direct', source: 'Direct' };
  return { channel: CHANNELS.find(([, pattern]) => pattern.test(source))?.[0] || 'Other websites', source };
}

const SESSION_GAP = 30 * 60;
export function groupVisits(rows: VisitRow[]): Visit[] {
  const visits: Visit[] = [];
  const open = new Map<string, Visit>();
  for (const row of [...rows].sort((a, b) => a.t - b.t)) {
    let visit = open.get(row.v);
    if (!visit || row.t - visit.end > SESSION_GAP) {
      visit = { start: row.t, end: row.t, visitor: row.v, country: countryForZone(row.z), area: areaForZone(row.z), device: row.d || 'unknown', browser: row.b || 'Other', system: row.o || 'Other', ...classifySource(row), campaign: row.c || '', pages: [], seconds: 0, actions: [] };
      open.set(row.v, visit);
      visits.push(visit);
    }
    visit.end = row.t;
    if (row.e === 'view') visit.pages.push(row.p);
    else if (row.e === 'time') visit.seconds += row.n || 0;
    else if (!visit.actions.includes(row.e)) visit.actions.push(row.e);
  }
  return visits;
}

function totals(rows: VisitRow[], visits: Visit[]): Totals {
  return {
    visitors: new Set(rows.map(row => row.v)).size,
    visits: visits.length,
    views: rows.filter(row => row.e === 'view').length,
    seconds: visits.length ? Math.round(visits.reduce((sum, visit) => sum + visit.seconds, 0) / visits.length) : 0,
    contacts: visits.filter(visit => visit.actions.some(action => CONTACT_ACTIONS.has(action))).length,
  };
}
function count(values: string[]): Count[] {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) || 0) + 1);
  return [...counts].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
}

export type RangeId = 'today' | '7' | '30' | '90' | '365';
export const RANGES: { id: RangeId; label: string; days: number }[] = [
  { id: 'today', label: 'Today', days: 1 }, { id: '7', label: '7 days', days: 7 }, { id: '30', label: '30 days', days: 30 }, { id: '90', label: '90 days', days: 90 }, { id: '365', label: '12 months', days: 365 },
];
const midnight = (date: Date, offset = 0) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
const seconds = (date: Date) => Math.floor(date.getTime() / 1000);

/** Days follow the clock of whoever is reading the report. `since` is the first recorded day (YYYY-MM-DD). */
export function buildReport(rows: VisitRow[], range: RangeId, now = new Date(), since: string | null = null): Report {
  const days = RANGES.find(item => item.id === range)!.days;
  const from = midnight(now, 1 - days);
  const previousFrom = midnight(now, 1 - days * 2);
  const inside = rows.filter(row => row.t >= seconds(from) && row.t <= seconds(now) + 300);
  const before = rows.filter(row => row.t >= seconds(previousFrom) && row.t < seconds(from));
  const visits = groupVisits(inside);

  const edges: Date[] = [];
  if (range === 'today') for (let hour = 0; hour <= now.getHours(); hour++) edges.push(new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour));
  else if (range === '365') for (let month = 11; month >= 0; month--) edges.push(new Date(now.getFullYear(), now.getMonth() - month, 1));
  else for (let day = days - 1; day >= 0; day--) edges.push(midnight(now, -day));
  const format = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleString('en-GB', options);
  const timeline = edges.map((edge, i) => {
    const slice = inside.filter(row => row.t >= seconds(edge) && (i === edges.length - 1 || row.t < seconds(edges[i + 1])));
    const label = range === 'today' ? format(edge, { hour: '2-digit', minute: '2-digit' }) : range === '365' ? format(edge, { month: 'short' }) : format(edge, { day: 'numeric', month: 'short' });
    const full = range === 'today' ? label : range === '365' ? format(edge, { month: 'long', year: 'numeric' }) : format(edge, { weekday: 'short', day: 'numeric', month: 'short' });
    return { start: seconds(edge), label, full, visitors: new Set(slice.map(row => row.v)).size, views: slice.filter(row => row.e === 'view').length };
  });
  const starts = visits.map(visit => new Date(visit.start * 1000));
  const complete = since !== null && Date.parse(`${since}T00:00:00Z`) <= previousFrom.getTime();
  return {
    totals: totals(inside, visits),
    // Comparing with a period before counting began would show a false rise.
    previous: complete ? totals(before, groupVisits(before)) : null,
    timeline,
    hours: Array.from({ length: 24 }, (_, hour) => ({ label: `${String(hour).padStart(2, '0')}:00`, value: starts.filter(date => date.getHours() === hour).length })),
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, day) => ({ label, value: starts.filter(date => (date.getDay() + 6) % 7 === day).length })),
    countries: count(visits.map(visit => visit.country)),
    channels: count(visits.map(visit => visit.channel)),
    sources: count(visits.map(visit => visit.source)),
    pages: count(inside.filter(row => row.e === 'view').map(row => row.p)),
    devices: count(visits.map(visit => visit.device[0].toUpperCase() + visit.device.slice(1))),
    browsers: count(visits.map(visit => visit.browser)),
    actions: count(visits.flatMap(visit => visit.actions)).map(item => ({ ...item, label: ACTION_LABELS[item.label] || item.label })),
    visits: [...visits].reverse(),
    liveNow: new Set(rows.filter(row => row.t > seconds(now) - 300).map(row => row.v)).size,
  };
}

export const duration = (value: number) => value < 60 ? `${value}s` : `${Math.floor(value / 60)}m ${String(value % 60).padStart(2, '0')}s`;
export function visitsToCsv(visits: Visit[]): string {
  // A leading apostrophe stops spreadsheets from running a value as a formula.
  const cell = (value: string | number) => { const text = String(value); return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`; };
  const lines = visits.map(visit => [new Date(visit.start * 1000).toISOString(), visit.visitor, visit.country, visit.area, visit.channel, visit.source, visit.campaign, visit.device, visit.browser, visit.system, visit.seconds, visit.pages.join(' > '), visit.actions.map(action => ACTION_LABELS[action] || action).join(', ')]);
  return [['Time (UTC)', 'Anonymous visitor', 'Country', 'Time zone area', 'Channel', 'Source', 'Campaign', 'Device', 'Browser', 'System', 'Seconds', 'Pages', 'Actions'], ...lines].map(line => line.map(cell).join(',')).join('\r\n');
}
