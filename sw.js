/* MonTirSportif – site TAR : fonctionnement hors connexion (application installable).
   À chaque modification importante du site, augmenter VERSION pour que les téléphones récupèrent la nouvelle version. */
var VERSION = 'mts-tar-2026-12-24-mlaic-reglements-regl2-sans-activite';
var PARTAGE = [
  "https://pistol.montirsportif.com/css/mts-commun.css",
  "https://pistol.montirsportif.com/js/footer-commun.js",
  "https://pistol.montirsportif.com/js/voix-commune.js?v=1",
  "https://pistol.montirsportif.com/fonts/luciole-latin-400-normal.woff2",
  "https://pistol.montirsportif.com/fonts/luciole-latin-700-normal.woff2"
];
var PRECACHE = PARTAGE.concat([
  "js/timer-commun.js?v=1",
  "outils.html",
  "sequenceur.html",
  "mes-scores.html",
  "reglages.html",
  "controle-avant-match.html",
  "commandements.html",
  "suivi-moniteur.html",
  "seance-initiation.html",
  "js/compte-pont.js?v=1",
  "./",
  "img/icones.svg",
  "annonce.html",
  "c-est-nouveau.html",
  "deroulement.html",
  "decouvrir-tar.html",
  "reglement-documents.html",
  "questions-frequentes.html",
  "ras-le-cut-2026.html",
  "encadrer.html",
  "progresser-encadrer.html",
  "epreuves.html",
  "epreuves/810-fusil-repetition.html",
  "epreuves/811-fusil-modifie-gc.html",
  "epreuves/812-fusil-modifie-pc.html",
  "epreuves/813-fusil-assis.html",
  "epreuves/815-fusil-semi-auto-gc.html",
  "epreuves/816-fusil-semi-auto-pc.html",
  "epreuves/820-carabine-initiation.html",
  "epreuves/821-carabine-semi-auto.html",
  "epreuves/822-carabine-assis.html",
  "epreuves/823-carabine-match.html",
  "epreuves/830-armes-recentes.html",
  "epreuves/831-vitesse-reglementaire.html",
  "epreuves/832-armes-authentiques.html",
  "index.html",
  "le-club.html",
  "moniteur-tar.html",
  "navigation.html",
  "plan-du-site.html",
  "a-propos.html",
  "securite-pas-de-tir.html",
  "technique.html",
  "techniques-tar.html",
  "offline.html",
  "css/site.css?v=20261213stab2",
  "fonts/barlow-condensed-latin-600-normal.woff2",
  "fonts/barlow-condensed-latin-700-normal.woff2",
  "fonts/inter-latin-400-normal.woff2",
  "fonts/inter-latin-500-normal.woff2",
  "fonts/inter-latin-600-normal.woff2",
  "img/app/apple-touch-icon-v2.png",
  "img/app/icone-192-v2.png",
  "img/app/icone-512-v2.png",
  "img/coeur.png",
  "img/fftir-ecole-de-tir.webp",
  "img/logo.webp",
  "img/picto-actu.webp",
  "img/picto-carabine-fftir.webp",
  "img/picto-pistolet-fftir.webp",
  "img/picto-sq.webp",
  "img/picto-tar-fftir.webp",
  "img/picto-thot.webp",
  "js/listen.js",
  "js/nav.js?v=20261224mlaic",
  "js/search.js?v=20261212arbq14",
  "js/share.js?v=20261201bq14",
  "manifest.webmanifest"
]);

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(PRECACHE.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('mts-tar-') === 0 && k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function fromCache(req) {
  return caches.match(req).then(function (r) { return r || caches.match(req, { ignoreSearch: true }); });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  /* Socle partagé des sites MonTirSportif (style, police, voix) : réseau d'abord, copie enregistrée au stand sans réseau */
  if (url.origin === 'https://pistol.montirsportif.com' && PARTAGE.indexOf(req.url) >= 0) {
    e.respondWith(fetch(req).catch(function () { return caches.match(req.url).then(function (r) { return r || Response.error(); }); }));
    return;
  }
  if (url.origin !== location.origin) return; /* Google, YouTube… : jamais interceptés */

  /* Pages : réseau d'abord (pour avoir la dernière version), sinon la copie enregistrée */
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return fromCache(req).then(function (r) { return r || caches.match('offline.html'); });
    }));
    return;
  }

  /* Fichiers (CSS, JS, images, polices) : la copie enregistrée tout de suite, mise à jour en arrière-plan */
  if (/\.(pdf|mp4)$/i.test(url.pathname)) return; /* gros documents : pas enregistrés */
  /* Une adresse exacte déjà enregistrée sert tout de suite. Une nouvelle adresse (ex. site.css?v=nouvelle)
     passe par le réseau : changer le ?v= d'un fichier le met donc à jour immédiatement. */
  e.respondWith(caches.match(req).then(function (cached) {
    var net = fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    });
    if (cached) { net.catch(function () {}); return cached; }
    return net.catch(function () { return caches.match(req, { ignoreSearch: true }); });
  }));
});
