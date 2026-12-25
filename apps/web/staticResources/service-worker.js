/* global self */

self.addEventListener('install', (event) => {
  console.info('[PWA] Service Worker instalado.');

  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  console.info('[PWA] Service Worker activado.');

  event.waitUntil(self.clients.claim());
});
