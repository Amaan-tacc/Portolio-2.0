import { strict as assert } from 'node:assert';
import { buildReport, classifySource, countryForZone, groupVisits, visitsToCsv, type VisitRow } from '../src/lib/visitorReport';

const now = new Date(2026, 11, 23, 15, 30);
const at = (day: number, hour: number, minute = 0) => Math.floor(new Date(2026, 11, day, hour, minute).getTime() / 1000);
const rows: VisitRow[] = [
  { t: at(23, 9), v: 'a', e: 'view', p: '/', r: 'google.com', z: 'Europe/London', d: 'computer' },
  { t: at(23, 9, 2), v: 'a', e: 'time', p: '/', n: 90, z: 'Europe/London' },
  { t: at(23, 9, 3), v: 'a', e: 'view', p: '/contact', z: 'Europe/London' },
  { t: at(23, 9, 4), v: 'a', e: 'whatsapp', p: '/contact', z: 'Europe/London' },
  { t: at(23, 9, 5), v: 'a', e: 'whatsapp', p: '/contact', z: 'Europe/London' },
  { t: at(23, 12), v: 'a', e: 'view', p: '/', z: 'Europe/London' },
  { t: at(23, 15, 28), v: 'b', e: 'view', p: '/work', s: 'chatgpt.com', z: 'America/New_York', d: 'phone' },
  { t: at(22, 23, 59), v: 'c', e: 'view', p: '/', z: 'Asia/Dubai' },
  { t: at(12, 10), v: 'd', e: 'view', p: '/' },
];
const today = buildReport(rows, 'today', now, '2026-12-12');
assert.deepEqual(today.totals, { visitors: 2, visits: 3, views: 4, seconds: 30, contacts: 1 });
assert.equal(today.previous?.visitors, 1);
assert.equal(today.liveNow, 1);
assert.equal(today.timeline.length, 16);
assert.equal(today.timeline.reduce((sum, point) => sum + point.views, 0), 4);
assert.equal(today.countries[0].label, 'United Kingdom');
const week = buildReport(rows, '7', now, '2026-12-12');
assert.equal(week.totals.visitors, 3);
assert.equal(week.timeline.at(-2)?.visitors, 1, 'Late evening stays on its own local day');
assert.equal(buildReport(rows, '30', now, '2026-12-12').previous, null, 'No comparison before counting began');
for (const range of ['30', '90', '365'] as const) {
  const report = buildReport(rows, range, now);
  assert.equal(report.timeline.reduce((sum, point) => sum + point.views, 0), report.totals.views, `${range}: chart and totals agree`);
}
assert.deepEqual(buildReport([], '30', now).totals, { visitors: 0, visits: 0, views: 0, seconds: 0, contacts: 0 });
assert.equal(classifySource({ s: 'chatgpt.com' }).channel, 'AI assistants');
assert.equal(classifySource({ r: 'google.co.uk' }).channel, 'Search engines');
assert.equal(classifySource({ r: 'gemini.google.com' }).channel, 'AI assistants');
assert.equal(classifySource({ r: 'l.instagram.com' }).channel, 'Social media');
assert.equal(classifySource({ r: 'fiverr.com' }).channel, 'Other websites');
assert.equal(classifySource({}).channel, 'Direct');
assert.equal(countryForZone('Asia/Calcutta'), 'India');
assert.equal(countryForZone('Asia/Kolkata'), 'India');
assert.equal(countryForZone('Nowhere/Else'), 'Unknown');
assert(visitsToCsv(groupVisits([{ t: 1, v: 'x', e: 'view', p: '/', s: '-1+1' }])).includes(`"'-1+1"`), 'Spreadsheet formulas are neutralised');
console.log('Visitor report: sessions, periods, countries, sources and export checks passed.');
