import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { Download, RefreshCw } from 'lucide-react';
import { ACTION_LABELS, buildReport, duration, RANGES, visitsToCsv, type Count, type Point, type RangeId, type VisitRow } from '../lib/visitorReport';

const number = (value: number) => value.toLocaleString('en-GB');
const plural = (value: number, word: string) => `${number(value)} ${word}${value === 1 ? '' : 's'}`;
const pageName = (path: string) => path === '/' ? 'Home' : path.replace(/^\//, '');

function Tile({ label, value, now, before }: { label: string; value: string; now: number; before?: number }) {
  const change = before ? Math.round(((now - before) / before) * 100) : null;
  return <div className="va-card va-tile"><span>{label}</span><strong>{value}</strong>
    <small>{before === undefined ? 'No earlier period yet' : change === null ? 'None in the period before' : <><b className={change < 0 ? 'va-down' : 'va-up'}>{change > 0 ? '▲ ' : change < 0 ? '▼ ' : ''}{Math.abs(change)}%</b> vs the period before</>}</small>
  </div>;
}

function Table({ rows, heads }: { rows: (string | number)[][]; heads: string[] }) {
  return <details className="va-details"><summary>View as a table</summary><div className="va-scroll"><table><thead><tr>{heads.map(head => <th scope="col" key={head}>{head}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{typeof cell === 'number' ? number(cell) : cell}</td>)}</tr>)}</tbody></table></div></details>;
}

function niceTop(value: number) {
  if (value <= 4) return 4;
  const step = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 4, 6, 8, 10].map(n => n * step).find(n => n >= value)!;
}

function Timeline({ points }: { points: Point[] }) {
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(260, entry.contentRect.width)));
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  const height = 260, left = 40, right = 14, top = 16, bottom = 30;
  const max = niceTop(Math.max(...points.map(point => point.visitors)));
  const x = (i: number) => left + (points.length < 2 ? 0.5 : i / (points.length - 1)) * (width - left - right);
  const y = (value: number) => top + (1 - value / max) * (height - top - bottom);
  const line = points.map((point, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(point.visitors).toFixed(1)}`).join('');
  const every = Math.max(1, Math.ceil(points.length / Math.floor(width / 85)));
  const selected = active === null ? null : points[Math.min(active, points.length - 1)];
  const move = (event: React.PointerEvent) => {
    const bounds = box.current!.getBoundingClientRect();
    const share = (event.clientX - bounds.left - left) / (width - left - right);
    setActive(Math.max(0, Math.min(points.length - 1, Math.round(share * (points.length - 1)))));
  };
  const key = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    setActive(previous => Math.max(0, Math.min(points.length - 1, (previous ?? points.length - 1) + (event.key === 'ArrowRight' ? 1 : -1))));
  };
  return <div ref={box} className="va-plot" tabIndex={0} role="group" aria-label="Visitors over time. Use the left and right arrow keys to read each point." onPointerMove={move} onPointerLeave={() => setActive(null)} onFocus={() => setActive(previous => previous ?? points.length - 1)} onBlur={() => setActive(null)} onKeyDown={key}>
    <svg width={width} height={height} aria-hidden="true">
      {[0, 0.5, 1].map(share => <g key={share}><line x1={left} x2={width - right} y1={y(max * share)} y2={y(max * share)} className="va-grid"/><text x={left - 10} y={y(max * share) + 4} textAnchor="end">{number(max * share)}</text></g>)}
      {points.length > 1 && <><path d={`${line}L${x(points.length - 1)} ${y(0)}L${x(0)} ${y(0)}Z`} className="va-area"/><path d={line} className="va-line"/></>}
      {points.map((point, i) => (points.length - 1 - i) % every === 0 && <text key={point.start} x={x(i)} y={height - 8} textAnchor={points.length === 1 ? 'middle' : i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle'}>{point.label}</text>)}
      {active !== null && selected && <line x1={x(active)} x2={x(active)} y1={top} y2={y(0)} className="va-cross"/>}
      <circle cx={x(active ?? points.length - 1)} cy={y(points[Math.min(active ?? points.length - 1, points.length - 1)].visitors)} r="5" className="va-dot"/>
    </svg>
    {selected && active !== null && <div className="va-tip" aria-live="polite" style={{ left: Math.max(80, Math.min(width - 80, x(active))) }}><strong>{plural(selected.visitors, 'visitor')}</strong><span>{plural(selected.views, 'page view')}</span><span>{selected.full}</span></div>}
  </div>;
}

function Bars({ title, note, items, empty = 'Nothing recorded yet.', unit = 'visit', limit = 7, name = (label: string) => label }: { title: string; note?: string; items: Count[]; empty?: string; unit?: string; limit?: number; name?: (label: string) => string }) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const shown = items.slice(0, limit);
  const max = Math.max(1, ...shown.map(item => item.value));
  return <section className="va-card"><h2>{title}</h2>{note && <p className="va-note">{note}</p>}
    {shown.length === 0 ? <p className="va-empty">{empty}</p> : <ul className="va-bars">{shown.map(item => <li key={item.label} tabIndex={0} aria-label={`${name(item.label)}: ${plural(item.value, unit)}, ${Math.round(item.value / total * 100)}%`}>
      <span className="va-bar-name" title={name(item.label)}>{name(item.label)}</span>
      <span className="va-bar-track"><i style={{ width: `${item.value / max * 100}%` }}/></span>
      <b>{number(item.value)}</b>
      <span className="va-bar-tip" aria-hidden="true">{plural(item.value, unit)} · {Math.round(item.value / total * 100)}%</span>
    </li>)}</ul>}
    {items.length > limit && <Table heads={['Name', 'Count']} rows={items.map(item => [name(item.label), item.value])}/>}
  </section>;
}

function Columns({ title, note, items, every = 1 }: { title: string; note: string; items: Count[]; every?: number }) {
  const max = Math.max(1, ...items.map(item => item.value));
  const best = items.findIndex(item => item.value === max);
  const any = items.some(item => item.value > 0);
  return <section className="va-card"><h2>{title}</h2><p className="va-note">{note}</p>
    {!any ? <p className="va-empty">Nothing recorded yet.</p> : <><div className="va-columns">{items.map((item, i) => <div key={item.label} tabIndex={0} aria-label={`${item.label}: ${plural(item.value, 'visit')}`}>
      <span className="va-column-area">{i === best && <em>{number(item.value)}</em>}<i style={{ height: `${item.value / max * 100}%` }}/></span>
      <small>{i % every === 0 ? item.label.replace(':00', '') : ''}</small>
      <span className="va-bar-tip" aria-hidden="true">{item.label} · {plural(item.value, 'visit')}</span>
    </div>)}</div><Table heads={['Time', 'Visits']} rows={items.map(item => [item.label, item.value])}/></>}
  </section>;
}

interface Data { rows: VisitRow[]; since: string | null; loadedAt: Date }
export function VisitorAnalytics({ user }: { user: User }) {
  const [range, setRange] = useState<RangeId>('30');
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [shown, setShown] = useState(20);
  const days = RANGES.find(item => item.id === range)!.days * 2 + 1;
  const latest = useRef(0);

  const load = useCallback(async () => {
    const request = ++latest.current;
    setLoading(true);
    try {
      const response = await fetch('/api/analytics.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: await user.getIdToken(), days }) });
      const result = await response.json().catch(() => null);
      if (request !== latest.current) return;
      if (!response.ok || !result?.ok) throw new Error(result?.error || 'Visitor records could not be loaded.');
      setData({ rows: result.rows, since: result.since, loadedAt: new Date(result.now * 1000) });
      setError('');
    } catch (reason) {
      if (request === latest.current) setError(reason instanceof Error ? reason.message : 'Visitor records could not be loaded.');
    } finally {
      if (request === latest.current) setLoading(false);
    }
  }, [user, days]);
  useEffect(() => {
    void load();
    const timer = window.setInterval(() => { if (!document.hidden) void load(); }, 60_000);
    return () => window.clearInterval(timer);
  }, [load]);

  return <AnalyticsView data={data} range={range} onRange={id => { setRange(id); setShown(20); }} loading={loading} error={error} onRefresh={() => void load()} shown={shown} onMore={() => setShown(value => value + 30)}/>;
}

export function AnalyticsView({ data, range, onRange, loading, error, onRefresh, shown, onMore }: { data: Data | null; range: RangeId; onRange: (id: RangeId) => void; loading: boolean; error: string; onRefresh: () => void; shown: number; onMore: () => void }) {
  const report = useMemo(() => data && buildReport(data.rows, range, data.loadedAt, data.since), [data, range]);
  const download = () => {
    if (!report) return;
    const url = URL.createObjectURL(new Blob(['\ufeff' + visitsToCsv(report.visits)], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = `amaanity-visitors-${range}.csv`; anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <div className="va">
    <header className="va-head"><div><h1>Visitors</h1><p>{report ? <><span className="va-live"/> {report.liveNow ? `${plural(report.liveNow, 'person').replace('persons', 'people')} on the site in the last 5 minutes` : 'Nobody on the site right now'}</> : 'Who visits your website, when and from where.'}</p></div>
      <div className="va-controls"><div role="group" aria-label="Time period">{RANGES.map(item => <button type="button" key={item.id} aria-pressed={range === item.id} onClick={() => onRange(item.id)}>{item.label}</button>)}</div>
        <button type="button" className="va-icon" onClick={onRefresh} aria-label="Refresh"><RefreshCw size={15} className={loading ? 'va-spin' : ''}/></button>
        <button type="button" className="va-icon" onClick={download} disabled={!report?.visits.length}><Download size={15}/> Download</button></div>
    </header>
    {error && <p className="va-error" role="alert">{error}</p>}
    {!report && !error && <p className="va-card va-empty" role="status">Loading your visitors…</p>}
    {report && <div className={loading ? 'va-body va-loading' : 'va-body'} aria-busy={loading}>
      <div className="va-tiles">
        <Tile label="Visitors" value={number(report.totals.visitors)} now={report.totals.visitors} before={report.previous?.visitors}/>
        <Tile label="Visits" value={number(report.totals.visits)} now={report.totals.visits} before={report.previous?.visits}/>
        <Tile label="Pages viewed" value={number(report.totals.views)} now={report.totals.views} before={report.previous?.views}/>
        <Tile label="Average time on site" value={duration(report.totals.seconds)} now={report.totals.seconds} before={report.previous?.seconds}/>
        <Tile label="Contacted you" value={number(report.totals.contacts)} now={report.totals.contacts} before={report.previous?.contacts}/>
      </div>
      <section className="va-card"><h2>Visitors over time</h2><p className="va-note">{data?.since ? `Counting since ${new Date(`${data.since}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}` : 'Counting starts with your first visitor'}. Someone who returns on another day counts as a new visitor.</p><Timeline points={report.timeline}/><Table heads={['Period', 'Visitors', 'Pages viewed']} rows={report.timeline.map(point => [point.full, point.visitors, point.views])}/></section>
      <div className="va-grid-2">
        <Bars title="Countries" note="Estimated from each visitor’s time zone." items={report.countries}/>
        <Bars title="How they found you" items={report.channels}/>
        <Bars title="Websites that sent visitors" items={report.sources.filter(item => item.label !== 'Direct')} empty="No visits from other websites yet."/>
        <Bars title="Most viewed pages" items={report.pages} unit="view" name={pageName}/>
        <Bars title="What they did" note="Counted once per visit." items={report.actions} empty="No contact clicks, briefs or video plays yet."/>
        <Bars title="Devices" items={report.devices}/>
        <Columns title="Time of day" note="When visits start, in your local time." items={report.hours} every={3}/>
        <Columns title="Day of the week" note="When visits start." items={report.weekdays}/>
      </div>
      <section className="va-card"><h2>Recent visits</h2><p className="va-note">Visitors are anonymous. The site does not record names, emails or IP addresses.</p>
        {report.visits.length === 0 ? <p className="va-empty">No visits in this period yet.</p> : <div className="va-scroll"><table className="va-visits"><thead><tr><th scope="col">When</th><th scope="col">From</th><th scope="col">Found you via</th><th scope="col">Device</th><th scope="col">Time</th><th scope="col">Pages and actions</th></tr></thead><tbody>{report.visits.slice(0, shown).map(visit => <tr key={`${visit.visitor}${visit.start}`}>
          <td>{new Date(visit.start * 1000).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td>
          <td>{visit.country}</td><td>{visit.source}{visit.campaign && <small>{visit.campaign}</small>}</td>
          <td>{visit.device[0].toUpperCase() + visit.device.slice(1)}<small>{visit.browser}, {visit.system}</small></td><td>{duration(visit.seconds)}</td>
          <td>{visit.pages.map(pageName).join(' → ')}{visit.actions.length > 0 && <small className="va-action">{visit.actions.map(action => ACTION_LABELS[action] || action).join(' · ')}</small>}</td></tr>)}</tbody></table></div>}
        {report.visits.length > shown && <button type="button" className="va-more" onClick={onMore}>Show more visits</button>}
      </section>
    </div>}
  </div>;
}
