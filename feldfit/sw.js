// The app has moved. This removes the old offline copy, so the notice is shown. Entries of the user are not touched.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.endsWith(self.registration.scope)).map((n) => caches.delete(n))))
      .then(() => self.registration.unregister()),
  ),
)
