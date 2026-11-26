const CACHE_NAME = 'esquinita-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/css/Style.css',
  '/js/config.js',
  '/js/app.js',
  '/js/pwa.js',
  '/js/db/local-db.js',
  '/js/modules/store.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const pwaBtn = document.getElementById('pwaInstallBtn');
  const pwaBanner = document.getElementById('pwaBanner');
  
  if (pwaBtn) pwaBtn.classList.remove('hidden');
  if (pwaBanner) pwaBanner.classList.remove('hidden');
});

document.getElementById('pwaInstallBtn')?.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      console.log('App instalada con éxito');
    }
    deferredPrompt = null;
  }
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./pwa/serviceworker.json')
    .then(() => console.log('Service Worker Registrado'))
    .catch((err) => console.warn('PWA SW error:', err));
}
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar íconos de Lucide
  lucide.createIcons();

  // Inicializar Navegación
  Navigation.init();

  // Renderizar vistas
  DashboardModule.render();
  POSModule.render();
  InventoryModule.render();
  FiadosModule.render();
  SuppliersModule.render();

  console.log('Aplicación La Esquinita cargada y modularizada correctamente.');
});