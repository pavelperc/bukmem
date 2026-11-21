/* Retire the isolation worker installed by earlier threaded builds. */
self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) => event.waitUntil(self.registration.unregister()));
