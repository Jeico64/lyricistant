/* global self, console */

self.addEventListener('install', (event) => {
  console.info('[PWA] Service Worker instalado.');

  // Permite activar la nueva versión sin esperar a cerrar todas las pestañas.
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  console.info('[PWA] Service Worker activado.');

  // Permite controlar inmediatamente las páginas abiertas.
  event.waitUntil(self.clients.claim());
});
