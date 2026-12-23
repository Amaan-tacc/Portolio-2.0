/**
 * Cookie-free visit counting for the studio's own /admin report (see public/api/visit.php).
 * Nothing is saved on the visitor's device and browser privacy signals are respected.
 */
export type VisitorAction = 'brief_open' | 'brief_sent' | 'whatsapp' | 'email' | 'phone' | 'social' | 'video';

/** Set in browsers where a studio admin has signed in, so our own visits are not counted. */
const OWN_VISIT_KEY = 'amaanity_own_visits';
export function ignoreOwnVisits() {
  try { localStorage.setItem(OWN_VISIT_KEY, '1'); } catch { /* Counting our own visit is harmless. */ }
}

let currentPath: string | null = null;
let visibleSince = 0;
let arrived = false;
let arrival: Record<string, string> = {};

function allowed(): boolean {
  if (!/(^|\.)amaanity\.com$/.test(location.hostname) || location.hostname.startsWith('portfolio.')) return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.webdriver || nav.globalPrivacyControl || nav.doNotTrack === '1') return false;
  try { return localStorage.getItem(OWN_VISIT_KEY) !== '1'; } catch { return true; }
}

function send(event: string, path: string, extra: Record<string, string | number> = {}) {
  if (!allowed()) return;
  const width = Math.min(screen.width, screen.height);
  const device = !matchMedia('(pointer: coarse)').matches ? 'computer' : width < 600 ? 'phone' : 'tablet';
  let zone = '';
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* Country stays unknown. */ }
  const body = JSON.stringify({ e: event, p: path, z: zone, d: device, ...arrival, ...extra });
  if (!navigator.sendBeacon?.('/api/visit.php', body)) {
    void fetch('/api/visit.php', { method: 'POST', body, keepalive: true }).catch(() => {});
  }
}

function flushTime() {
  if (!currentPath || !visibleSince) return;
  const seconds = Math.round((performance.now() - visibleSince) / 1000);
  visibleSince = 0;
  if (seconds >= 1) send('time', currentPath, { n: Math.min(seconds, 3600) });
}

export function trackPage(path: string) {
  if (path === currentPath) return;
  flushTime();
  if (!arrived) {
    arrived = true;
    const query = new URLSearchParams(location.search);
    const source = query.get('utm_source')?.slice(0, 60);
    const campaign = query.get('utm_campaign')?.slice(0, 60);
    let referrer = '';
    try { referrer = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch { /* Opened directly. */ }
    arrival = {
      ...(referrer && !/(^|\.)amaanity\.com$/.test(referrer) ? { r: referrer } : {}),
      ...(source ? { s: source } : {}),
      ...(campaign ? { c: campaign } : {}),
    };
  }
  currentPath = path;
  visibleSince = document.hidden ? 0 : performance.now();
  send('view', path);
}

export function trackAction(action: VisitorAction) {
  send(action, currentPath || '/');
}

/** Page leaves and contact links; returns a clean-up function. */
export function listenForVisitorActions(): () => void {
  const visibility = () => {
    if (document.hidden) flushTime();
    else if (currentPath) visibleSince = performance.now();
  };
  const click = (event: MouseEvent) => {
    const href = (event.target as Element | null)?.closest?.('a[href]')?.getAttribute('href') || '';
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackAction('whatsapp');
    else if (href.startsWith('mailto:')) trackAction('email');
    else if (href.startsWith('tel:')) trackAction('phone');
    else if (/^https:\/\/(www\.)?(instagram|linkedin|youtube)\.com\//.test(href)) trackAction('social');
  };
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('pagehide', flushTime);
  document.addEventListener('click', click, true);
  return () => {
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('pagehide', flushTime);
    document.removeEventListener('click', click, true);
  };
}
