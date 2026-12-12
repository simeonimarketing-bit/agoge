// Caricato dal service worker di AGOGE (workbox importScripts): mostra le notifiche prenotate sul server.
self.addEventListener('push', event => {
  let dati = { title: 'AGOGE', body: '' }
  try { dati = event.data ? event.data.json() : dati } catch { /* testo non JSON */ }
  event.waitUntil(self.registration.showNotification(dati.title, {
    body: dati.body,
    tag: dati.tipo || 'agoge', // una notifica per tipo: la nuova sostituisce la vecchia
    renotify: true,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    data: { tipo: dati.tipo },
  }))
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  event.waitUntil((async () => {
    const finestre = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    if (finestre.length) return finestre[0].focus()
    return self.clients.openWindow(self.registration.scope)
  })())
})
