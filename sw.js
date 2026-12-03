/* SADaM — service worker minimal.
 * TIDAK menyimpan (cache) apa pun: semua berkas selalu diambil terbaru dari jaringan, jadi pembaruan lewat git push
 * langsung terlihat. Ada hanya agar aplikasi dapat dipasang ("Instal aplikasi" / "Tambahkan ke layar utama"). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); await self.clients.claim(); })()));
self.addEventListener('fetch', () => { });   // tanpa respondWith: permintaan berjalan normal
