// 一度開いたあとは、この端末に残した画面だけで動く（オフライン用）
const NAME = "mondai-5899569b605f";
const FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-512.png", "icon-mon.png", "icon-book.png", "icon-pen.png", "icon-ring.png", "icon-check.png"];
addEventListener("install", (e) => {
  e.waitUntil(caches.open(NAME)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
    .then(() => skipWaiting()));
});
addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((n) => n.startsWith("mondai-") && n !== NAME).map((n) => caches.delete(n))))
    .then(() => clients.claim()));
});
addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const page = e.request.mode === "navigate";
  e.respondWith(caches.open(NAME)
    .then((c) => c.match(page ? "./" : e.request, { ignoreSearch: true }))
    .then((hit) => hit || fetch(e.request)));
});
