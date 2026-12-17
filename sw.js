const CACHE_NAME = 'francar-v47-3apps-rotas';
const ASSETS = ['./', './index.html', './motorista.html', './admin.html', './manifest-passageiro.json', './manifest-motorista.json', './manifest-admin.json', './icon-192.png', './icon-512.png', './218798.jpg'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'Nova Corrida FRANCAR', body: event.data ? event.data.text() : '' };
  }

  const title = data.title || '🚖 Nova Corrida FRANCAR';
  const options = {
    body: data.body || 'Toque para ver detalhes da corrida.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: data.tag || 'francar-ride',
    renotify: true,
    requireInteraction: true,
    vibrate: [300, 150, 300, 150, 400],
    data: {
      acceptUrl: data.acceptUrl || './motorista.html',
      autoAcceptUrl: data.autoAcceptUrl || data.acceptUrl || './motorista.html'
    },
    actions: [
      { action: 'accept', title: '✅ Aceitar' },
      { action: 'decline', title: '✖ Recusar' }
    ]
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  const action = event.action;
  const notifData = event.notification.data || {};
  event.notification.close();

  if (action === 'decline') {
    return;
  }

  const targetUrl = action === 'accept'
    ? (notifData.autoAcceptUrl || notifData.acceptUrl || './motorista.html')
    : (notifData.acceptUrl || './motorista.html');

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
