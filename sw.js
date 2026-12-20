/* Service Worker for local & optional closed-app Web Push notifications (DJ's Trivia Party) */
self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
    let payload = {};
    try {
        payload = event.data ? event.data.json() : {};
    } catch (e) {
        try {
            payload = { body: event.data ? event.data.text() : '' };
        } catch (err) {
            payload = {};
        }
    }

    const title = payload.title || "DJ's Trivia Party";
    const body = payload.body || 'You have an update in your match.';
    const targetUrl = payload.url || 'https://trivia.ennisday21dev.com/';
    const isSilent = payload.silent === true;
    const tag = payload.tag || (payload.roomCode ? `dj-trivia-${payload.roomCode}` : 'dj-trivia-alert');

    const options = {
        body: body,
        icon: './icon-192.png',
        badge: './icon-192.png',
        silent: isSilent,
        tag: tag,
        data: { url: targetUrl }
    };

    event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url)
        ? event.notification.data.url
        : 'https://trivia.ennisday21dev.com/';

    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if (client.url && client.url.startsWith(self.location.origin)) {
                    if ('focus' in client) {
                        return client.focus();
                    }
                }
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow(targetUrl);
            }
        })
    );
});
