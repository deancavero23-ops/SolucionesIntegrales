'use strict';
const VERSION = 'si-v14';
const ARCHIVOS = [
  './', './index.html', './app.js', './estilos.css', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './logo.png',
  './contenido/tarjeta-01.png', './contenido/tarjeta-02-propaganda.png',
  './contenido/tarjeta-03-servicios.png', './contenido/tarjeta-04.jpg',
  './contenido/tarjeta-05.jpeg', './contenido/tarjeta-06.jpg',
  './contenido/tarjeta-07.png', './plantillas/informe.html', './demo-publicacion.html', './demo-consulta.html', './demo-informe.html'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()).catch(err => console.warn('Cache install:', err)));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      const copia = resp.clone();
      caches.open(VERSION).then(c => c.put(e.request, copia)).catch(() => {});
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});
