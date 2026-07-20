// Kill-switch service worker. A previous version of this file registered a
// third-party push worker; this replacement takes over that registration,
// unregisters itself, and reloads open tabs so no worker remains in control.
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(
    self.registration
      .unregister()
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(clients => {
        clients.forEach(client => client.navigate(client.url))
      })
  )
})
