const CACHE_NAME = "kids-learn-card-camp-portrait-hi-fi-v18-lite-cache";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./words.js",
  "./math.js",
  "./content/cards.js",
  "./battle.js",
  "./app.js",
  "./styles.css",
  "./assets/ui/card-paper-texture.webp",
  "./assets/ui/battle-lobby-bg.webp",
  "./assets/ui/supply-crate.webp",
  "./assets/ui/hero-commander.webp",
  "./assets/ui/base-bg.svg",
  "./assets/ui/battle-table.svg",
  "./assets/ui/card-back.svg",
  "./assets/ui/commander.svg",
  "./assets/ui/crate.svg",
  "./assets/ui/crest.svg",
  "./assets/ui/front-texture.svg",
  "./assets/ui/learn-english.svg",
  "./assets/ui/learn-math.svg",
  "./assets/ui/support-texture.svg",
  "./assets/ui/faction-steel.svg",
  "./assets/ui/faction-sky.svg",
  "./assets/ui/faction-supply.svg",
  "./assets/ui/faction-guard.svg",
  "./assets/ui/faction-tactic.svg",
  "./assets/ui/faction-vanguard.svg",
  "./audio/sfx-correct.wav",
  "./audio/sfx-wrong.wav"
]

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
    const clone = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
    return response;
  }).catch(() => caches.match("./index.html"))));
});

