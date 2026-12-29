// Bangladesh Rickshaw Simulator - offline helper (service worker). Build: 4e5180318b
// The game opens from the phone first, so it starts at once and also without internet.
// When a newer index.html is on the server it is fetched quietly together with its data packs and used the next time the game is opened.
const VER = '4e5180318b', SHELL = 'rick-shell-' + VER, DATA = 'rick-data', PAGE = './';
const FILES = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png'];
const get = async u => { const r = await fetch(new Request(u, { cache: 'no-cache', credentials: 'same-origin' })); if (!r.ok) throw new Error(u + ' ' + r.status); return r.redirected ? new Response(await r.blob(), { headers: r.headers }) : r; };
const need = t => [...new Set(t.match(/data\/[a-z]+-[0-9a-f]+\.bin/g) || [])], isHd = f => /\/hd-/.test(f);
// everything a page needs, stored before the page itself is swapped in: the game can never end up half updated
async function packs(t) { const d = await caches.open(DATA), hd = (await d.keys()).some(k => isHd(k.url)); for (const f of need(t)) if ((hd || !isHd(f)) && !(await d.match(f))) await d.put(f, await get(f)); }
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(SHELL), r = await get(PAGE); if (self.registration.active) await packs(await r.clone().text()); await c.put(PAGE, r);
  await Promise.all(FILES.map(async f => { try { await c.put(f, await get(f)); } catch (_) { } })); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('rick-shell-') && k !== SHELL) await caches.delete(k); await self.clients.claim(); })()));
// small fingerprint of the page on the server, so an unchanged page is never downloaded again
const tag = r => { const h = r.headers, t = (h.get('etag') || '').replace(/^W\/|-df(?="?$)|-gzip(?="?$)|-br(?="?$)/g, ''); return t || h.get('last-modified') || ''; };
let busy = 0; async function renew() {
  if (busy) return; busy = 1;
  try {
    const c = await caches.open(SHELL), old = await c.match(PAGE), h = await fetch(new Request(PAGE, { method: 'HEAD', cache: 'no-store' })); if (!h.ok || !old) return;
    if (tag(h) && tag(h) === tag(old)) { const n = need(await old.clone().text()), d = await caches.open(DATA); if (n.length) for (const k of await d.keys()) if (!n.some(f => k.url.endsWith(f))) await d.delete(k); return; } // up to date: packs of older versions can go
    const r = await get(PAGE), t = await r.clone().text(); if (!/<\/html>\s*$/.test(t)) return; if (t === await old.clone().text()) return await c.put(PAGE, r);
    await packs(t);
    await c.put(PAGE, r); for (const w of await self.clients.matchAll({ type: 'window' })) w.postMessage({ rick: 'update' });
  } catch (_) { } finally { busy = 0; }
}
self.addEventListener('message', e => { if (e.data === 'renew') e.waitUntil(renew()); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return;
  if (q.mode === 'navigate') {
    const root = new URL(PAGE, location.href).pathname; if (u.pathname !== root && u.pathname !== root + 'index.html') return;
    e.respondWith((async () => { const hit = await (await caches.open(SHELL)).match(PAGE); if (hit) { e.waitUntil(renew()); return hit; } return fetch(q); })()); return;
  }
  // data packs are stored by the page itself while they download (with a progress bar); here they are only handed out again
  e.respondWith((async () => (await caches.match(q, { ignoreSearch: true })) || fetch(q))());
});
