const CACHE = 'oina-v54';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './r-mafia.webp', './r-don.webp', './r-kom.webp', './r-doc.webp', './r-putana.webp', './r-maniac.webp', './r-civ1.webp', './r-civ2.webp', './lb-k.webp', './lb-q.webp', './lb-a.webp', './lb-j.webp', './lb-d.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Беттің өзі (html) әрқашан серверден тексеріледі: GitHub Pages 10 минут кэштейтіндіктен жаңа нұсқа кешігіп келмесін.
  const fresh = e.request.mode === 'navigate' || /\.html$|\/$/.test(new URL(e.request.url).pathname);
  e.respondWith((fresh ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request)).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
});
