;
const CACHE_NAME = 'cache_Racing_Crash',
  urlsToCache = [
    './',
    'css/style.css',
    'js/actores.js',
    'js/ayudadores.js',
    'js/configuracion.js',
    'js/index.js',
    'js/pista.js',
    'img/logo-juego-512.png'
  ]


self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
          console.log("Registro exitoso")
        return cache.addAll(urlsToCache)
        .then(() => self.skipWaiting())
    })
      .catch(err => console.log('Falló registro de cache', err))
  )
})


self.addEventListener('activate', e => {
  const cacheWhitelist = [CACHE_NAME]

  e.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
      
            if (cacheWhitelist.indexOf(cacheName) === -1) {
                console.log("Se elimino lo que ya no se necesita en cache")
              return caches.delete(cacheName)
            }
          })
        )
      })
     
      .then(() => self.clients.claim())
  )
})


self.addEventListener('fetch', e => {
  
  e.respondWith(
    caches.match(e.request)
      .then(res => {
        if (res) {
         
          console.log("Recuperando cache")
          return res
        }
        
        console.log("Recuperando la peticion a la url")
        return fetch(e.request)
      })
  )
})