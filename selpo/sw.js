
self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(self.clients.claim());
});

self.addEventListener('push', e => {
    let d = {};

    try {
        d = e.data.json();
    } catch {}

    e.waitUntil(
        self.registration.showNotification(
            d.title || 'Selpo',
            {
                body: d.body || 'Nové oznámení',
                icon: './icon-192.png',
                tag: d.tag || 'selpo',
                data: {
                    url: self.registration.scope
                }
            }
        )
    );
});

self.addEventListener('notificationclick', e => {

    e.notification.close();

    e.waitUntil((async () => {

        const url = self.registration.scope;

        const windows = await self.clients.matchAll({
            type: 'window',
            includeUncontrolled: true
        });

        for (const client of windows) {

            if (client.url.startsWith(url)) {

                try {
                    const page = await client.navigate(url);

                    if (page) {
                        return page.focus();
                    }
                } catch {}
            }
        }

        return self.clients.openWindow(url);

    })());
});
