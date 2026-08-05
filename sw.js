const CACHE_NAME = 'techmetria-shell-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

// Instala e faz cache da "casca" do app
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Ativa e limpa caches antigos
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Estratégia: rede primeiro, cache como fallback (para a casca do app funcionar offline)
self.addEventListener('fetch', (e) => {
  // Só intercepta requisições do próprio domínio (a casca).
  // O conteúdo do Apps Script (outro domínio) passa direto pela rede.
  if (new URL(e.request.url).origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
