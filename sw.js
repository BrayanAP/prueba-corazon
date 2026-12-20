const CACHE = 'atlas-prueba-105bd0e1c8e0';
const ARCHIVOS = ["./","./assets/index-Bk2QOyA5.js","./assets/index-37yb57Zu.css","./app.webmanifest","./icono-180.png","./icono-512.png","./icono.svg","./modelos/corazon-masculino-hra-v1.3.glb"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(
        claves.filter((k) => k.startsWith('atlas-prueba-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  // Los bloques del escaneo vienen de otro servidor y siempre necesitan internet.
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE)
      .then((c) => c.match(e.request, { ignoreSearch: true }))
      .then((guardado) => guardado ?? fetch(e.request)));
});
