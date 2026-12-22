/* Buvard · çevrimdışı çalışma. site/ içinde bir dosya değişince VERSION artırılır. */
const VERSION="buvard-v1";
const CORE=["./","index.html","gizlilik.html","hakkinda.html","manifest.webmanifest","favicon.svg","css/buvard.css",
  "fonts/BricolageGrotesque-Variable.ttf","fonts/Literata-Variable.ttf","fonts/Literata-Italic-Variable.ttf",
  "js/data/unit1.js","js/data/unit2.js","js/data/unit3.js","js/data/units.js","js/data/bank.js","js/data/reading.js","js/app.js","js/pwa.js",
  "icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k.startsWith("buvard-")&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("message",e=>{if(e.data==="SKIP_WAITING")self.skipWaiting();});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
