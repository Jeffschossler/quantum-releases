// Notificações do Quantum Celular com o app FECHADO (Web Push, 30/11/2026). A plataforma do PC manda o aviso ao serviço de
// notificação do Google/Apple, que o entrega aqui. Não guarda páginas em cache (o app sempre abre a versão publicada).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {title: 'Quantum Trading', body: e.data ? e.data.text() : ''}; }
  // o app aberto também recebe (mostra o aviso na tela)
  self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => l.forEach(c => c.postMessage({qc_push: d}))).catch(() => {});
  e.waitUntil(self.registration.showNotification(d.title || 'Quantum Trading', {
    body: d.body || '', tag: d.tag || 'quantum', renotify: true, icon: 'icone-192.png', badge: 'icone-192.png',
    vibrate: [200, 100, 200], timestamp: d.t || Date.now(), data: {url: d.url || './'}
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => {
    for (const c of l) if ('focus' in c) return c.focus();
    return self.clients.openWindow((e.notification.data && e.notification.data.url) || './');
  }));
});
