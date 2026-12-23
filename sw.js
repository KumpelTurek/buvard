/* Buvard · çevrimdışı çalışma. site/ içinde bir dosya değişince VERSION artırılır. */
const VERSION="buvard-v10";
const CORE=["./","index.html","gizlilik.html","hakkinda.html","manifest.webmanifest","favicon.svg","css/buvard.css","css/belle-rive.css","css/defter.css",
  "fonts/BricolageGrotesque.woff2","fonts/Literata.woff2","fonts/Literata-Italic.woff2","fonts/PlaywriteFR.woff2",
  "js/data/unit0.js","js/data/unit1.js","js/data/unit2.js","js/data/unit3.js","js/data/unit4.js","js/data/unit5.js","js/data/unit6.js","js/data/units.js","js/data/bank.js","js/data/bank2.js","js/data/reading.js","js/data/reading2.js","js/data/belle-rive.js","js/data/enquetes.js","js/data/gazete.js","js/data/gunluk.js","js/data/kalem.js","js/data/verbes.js","js/data/okunus.js","js/carte.js","js/enquetes.js","js/kalem.js","js/outils.js","js/okunus.js","js/app.js","js/pwa.js",
  "icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k.startsWith("buvard-")&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* HAZIR: kaç dosya önbellekte; TAMAMLA: eksikleri indirip sonucu söyler */
const state=()=>caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.match(u)))).then(l=>({n:l.filter(Boolean).length,m:CORE.length}));
const fill=()=>caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.match(u).then(r=>r||c.add(new Request(u,{cache:"reload"})).catch(()=>{}))))).then(state);
self.addEventListener("message",e=>{if(e.data==="SKIP_WAITING")return self.skipWaiting();
  const p=e.ports&&e.ports[0],f=e.data==="HAZIR"?state:e.data==="TAMAMLA"?fill:null;if(p&&f)e.waitUntil(f().then(r=>p.postMessage(r)));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
