/* Service worker da casca TechEnergy Leitura.
   - Guarda só a casca (esta pasta) para ela abrir mesmo sem sinal e
     mostrar a tela "sem conexão" em vez do erro do navegador.
   - O app de verdade (Apps Script, outro domínio) nunca passa por aqui.
   - Recebe e mostra os avisos (push) e abre o app ao tocar. */
var CACHE = 'techenergy-casca-v4';
var ARQUIVOS = [
  './', './index.html', './config.js', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './apple-touch-icon.png', './badge-96.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(ARQUIVOS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Rede primeiro (a casca está sempre atualizada); sem rede, a cópia guardada.
   Abrir a casca sem sinal devolve o index.html guardado. */
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function (resp) {
      if (resp && resp.ok && resp.type === 'basic') {
        var copia = resp.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copia); });
      }
      return resp;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (m) {
        return m || (req.mode === 'navigate' ? caches.match('./index.html') : undefined);
      });
    })
  );
});

/* ── Avisos ──
   O Firebase entrega { data: { titulo, corpo, url, tag } }. Aceita também
   o formato "notification" e texto puro, para nunca ficar sem mostrar. */
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { corpo: e.data ? e.data.text() : '' }; }
  var m = d.data || d.notification || d;
  var titulo = m.titulo || m.title || 'TechEnergy - Leitura';
  var opcoes = {
    body: m.corpo || m.body || 'Toque para abrir o app.',
    icon: 'icon-192.png',
    badge: 'badge-96.png',
    tag: m.tag || 'techenergy',
    renotify: true,
    data: { url: m.url || self.registration.scope }
  };
  e.waitUntil(self.registration.showNotification(titulo, opcoes));
});

/* Tocar no aviso: reaproveita a janela do app se ela existir; senão abre.
   A casca abre o app já na versão nova. */
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var alvo = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
      for (var i = 0; i < lista.length; i++) {
        if (lista[i].url.indexOf(self.registration.scope) === 0 && 'navigate' in lista[i]) {
          return lista[i].focus().then(function (c) { return c.navigate(alvo); });
        }
      }
      return self.clients.openWindow(alvo);
    })
  );
});
