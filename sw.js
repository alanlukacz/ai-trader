// Aplikacja zapisana w telefonie: otwiera się także bez sieci (ceny i tak wymagają internetu).
// Najpierw sieć, żeby nowa wersja z GitHuba dochodziła od razu; bez sieci - kopia z telefonu.
const VERSION = "aitp-202612222110";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", ...["app-202612222110-01.txt","app-202612222110-02.txt","app-202612222110-03.txt","app-202612222110-04.txt","app-202612222110-05.txt","app-202612222110-06.txt","app-202612222110-07.txt","app-202612222110-08.txt","app-202612222110-09.txt","app-202612222110-10.txt","app-202612222110-11.txt","app-202612222110-12.txt"]];
self.addEventListener("install", (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html"))));
});
