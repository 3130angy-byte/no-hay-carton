// Service worker de «No hay cartón» (generado por build_pwa.py). Versión 2ef0e0fc9a6c.
const CACHE = 'nhc-2ef0e0fc9a6c';
const OPC_CACHE = 'imagenes-opc';
const ARCHIVOS = ["./", "./index.html", "./manifest.webmanifest", "./nube.js", "./lib/LICENCIAS.txt", "./lib/cannon-es.js", "./lib/dado-hielo-d20.glb", "./lib/dado-hielo-nucleo.glb", "./lib/firebase-app-compat.js", "./lib/firebase-auth-compat.js", "./lib/firebase-firestore-compat.js", "./lib/html2canvas.min.js", "./lib/jspdf.umd.min.js", "./lib/open-dice-dnd-gltf.es.js", "./lib/open-dice-dnd.es.js", "./lib/pdf-lib.min.js", "./lib/pdf.min.js", "./lib/pdf.worker.min.js", "./lib/three.module.js", "./fuentes/OFL.txt", "./fuentes/alegreya-400-italica-latin-ext.woff2", "./fuentes/alegreya-400-italica-latin.woff2", "./fuentes/alegreya-400-latin-ext.woff2", "./fuentes/alegreya-400-latin.woff2", "./fuentes/alegreya-600-latin-ext.woff2", "./fuentes/alegreya-600-latin.woff2", "./fuentes/alegreya-sans-400-italica-latin-ext.woff2", "./fuentes/alegreya-sans-400-italica-latin.woff2", "./fuentes/alegreya-sans-400-latin-ext.woff2", "./fuentes/alegreya-sans-400-latin.woff2", "./fuentes/alegreya-sans-500-latin-ext.woff2", "./fuentes/alegreya-sans-500-latin.woff2", "./fuentes/alegreya-sans-700-latin-ext.woff2", "./fuentes/alegreya-sans-700-latin.woff2", "./fuentes/cinzel-500-latin-ext.woff2", "./fuentes/cinzel-500-latin.woff2", "./fuentes/cinzel-600-latin-ext.woff2", "./fuentes/cinzel-600-latin.woff2", "./fuentes/cinzel-700-latin-ext.woff2", "./fuentes/cinzel-700-latin.woff2", "./fuentes/fuentes.css", "./fuentes/unifrakturmaguntia-400-latin.woff2", "./iconos/apple-touch-icon.png", "./iconos/icono-192.png", "./iconos/icono-512.png", "./iconos/icono-maskable-512.png", "./iconos/icono.svg"];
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
  const u = new URL(r.url);
  if (u.pathname.includes('/opc/')) {
    // imágenes de las tarjetas: se guardan la primera vez que se ven (caché aparte, sobrevive a las versiones)
    e.respondWith(caches.open(OPC_CACHE).then(c => c.match(r).then(hit => hit || fetch(r).then(res => {
      if (res.ok) { c.put(r, res.clone()); c.keys().then(ks => ks.forEach(k => { if (new URL(k.url).pathname === u.pathname && k.url !== r.url) c.delete(k); })); }
      return res;
    }))));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(c => c || fetch(r)));
});
