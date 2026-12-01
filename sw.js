// ============================================================================
// Service Worker - Lancar Laundry PWA
// Menyimpan aset inti secara lokal agar aplikasi tetap cepat & bisa dibuka offline
// ============================================================================

const CACHE_NAME = 'lancar-laundry-v3-cache-2';
const CACHE_NAME = 'lancar-laundry-v3-cache-3';

// Daftar file lokal utama yang di-cache saat instalasi
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './icons_lancar-laundry.jpeg'
];

// Event Install: Simpan aset inti ke dalam Cache Storage
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch((err) => {
        console.warn('[SW] Sebagian aset gagal di-cache saat install:', err);
      });
    })
  );
  self.skipWaiting();
});

// Event Activate: Bersihkan cache versi lama jika ada pembaruan
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Event Fetch: Strategi Network-First untuk API Google Sheets,
// dan Stale-While-Revalidate untuk tampilan & aset statis
self.addEventListener('fetch', (event) => {
  const requestUrl = event.request.url;

  // Abaikan request non-GET (seperti POST simpan order ke Google Sheets)
  if (event.request.method !== 'GET') {
    return;
  }

  // Jangan cache API Google Apps Script agar sinkronisasi data selalu real-time
  if (requestUrl.includes('script.google.com') || requestUrl.includes('script.googleusercontent.com')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          // Simpan salinan respon valid ke cache untuk penggunaan offline berikutnya
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Jika offline total dan request berupa halaman HTML, kembalikan index.html dari cache
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });

      return cachedResponse || fetchPromise;
    })
  );
});
