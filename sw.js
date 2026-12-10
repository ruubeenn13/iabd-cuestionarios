// Guarda la web en el dispositivo para usarla sin conexion.
// Si cambias algun archivo, sube el numero de VERSION para que se actualice.
const VERSION = 'cuestionarios-v2';
const ARCHIVOS = [
  './', 'index.html', 'cuestionario-1.html', 'manifest.webmanifest',
  '_base/estilo.css', '_base/motor.js', '_base/icono-192.png', '_base/icono-512.png',
  '_base/fuentes/sofia-sans-400.woff2', '_base/fuentes/sofia-sans-700.woff2',
  '_base/fuentes/sofia-sans-extra-condensed-700.woff2', 'datos/cuestionario-1.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Responde con lo guardado y, en segundo plano, lo actualiza para la proxima vez.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const guardado = await c.match(e.request, { ignoreSearch: true });
    const red = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => guardado);
    return guardado || red;
  }));
});
