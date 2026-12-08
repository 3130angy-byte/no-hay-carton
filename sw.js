// Service worker de «No hay cartón» (generado por build_pwa.py). Versión ab4e521c75f6.
const CACHE = 'nhc-ab4e521c75f6';
const ARCHIVOS = ["./", "./index.html", "./manifest.webmanifest", "./nube.js", "./lib/LICENCIAS.txt", "./lib/cannon-es.js", "./lib/firebase-app-compat.js", "./lib/firebase-auth-compat.js", "./lib/firebase-firestore-compat.js", "./lib/html2canvas.min.js", "./lib/jspdf.umd.min.js", "./lib/open-dice-dnd.es.js", "./lib/pdf-lib.min.js", "./lib/pdf.min.js", "./lib/pdf.worker.min.js", "./lib/three.module.js", "./fuentes/OFL.txt", "./fuentes/alegreya-400-italica-latin-ext.woff2", "./fuentes/alegreya-400-italica-latin.woff2", "./fuentes/alegreya-400-latin-ext.woff2", "./fuentes/alegreya-400-latin.woff2", "./fuentes/alegreya-600-latin-ext.woff2", "./fuentes/alegreya-600-latin.woff2", "./fuentes/alegreya-sans-400-italica-latin-ext.woff2", "./fuentes/alegreya-sans-400-italica-latin.woff2", "./fuentes/alegreya-sans-400-latin-ext.woff2", "./fuentes/alegreya-sans-400-latin.woff2", "./fuentes/alegreya-sans-500-latin-ext.woff2", "./fuentes/alegreya-sans-500-latin.woff2", "./fuentes/alegreya-sans-700-latin-ext.woff2", "./fuentes/alegreya-sans-700-latin.woff2", "./fuentes/cinzel-500-latin-ext.woff2", "./fuentes/cinzel-500-latin.woff2", "./fuentes/cinzel-600-latin-ext.woff2", "./fuentes/cinzel-600-latin.woff2", "./fuentes/cinzel-700-latin-ext.woff2", "./fuentes/cinzel-700-latin.woff2", "./fuentes/fuentes.css", "./fuentes/unifrakturmaguntia-400-latin.woff2", "./iconos/apple-touch-icon.png", "./iconos/icono-192.png", "./iconos/icono-512.png", "./iconos/icono-maskable-512.png", "./iconos/icono.svg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nhc-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('./index.html').then(c => c || fetch(r))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(c => c || fetch(r)));
});
