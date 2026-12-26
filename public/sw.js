<<<<<<< HEAD
const CACHE_NAME = 'promptclaro-v2';
const BASE = '/promptclaro/';
const APP_SHELL = [BASE, `${BASE}index.html`, `${BASE}manifest.json`, `${BASE}icon.svg`];
=======
const CACHE_NAME = 'promptclaro-v1';
const APP_SHELL = ['/', '/index.html', '/manifest.json'];
>>>>>>> 8c39d31 (feat: prompts mas cortos, perfiles diseño/dev e imagenes, preguntar datos y librerias)

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
<<<<<<< HEAD
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

=======
  if (url.origin !== self.location.origin) return;

  // Navegación (SPA): red primero, si no hay conexión devuelve index.html en caché
>>>>>>> 8c39d31 (feat: prompts mas cortos, perfiles diseño/dev e imagenes, preguntar datos y librerias)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
<<<<<<< HEAD
          caches.open(CACHE_NAME).then((cache) => cache.put(`${BASE}index.html`, copy));
          return response;
        })
        .catch(() => caches.match(`${BASE}index.html`))
=======
          caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          return response;
        })
        .catch(() => caches.match('/index.html'))
>>>>>>> 8c39d31 (feat: prompts mas cortos, perfiles diseño/dev e imagenes, preguntar datos y librerias)
    );
    return;
  }

<<<<<<< HEAD
=======
  // Recursos estáticos de Vite (/assets/*, manifest, iconos): caché primero, luego red
>>>>>>> 8c39d31 (feat: prompts mas cortos, perfiles diseño/dev e imagenes, preguntar datos y librerias)
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
