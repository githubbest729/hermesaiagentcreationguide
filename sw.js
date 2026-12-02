const V="v2",A=["./","./index.html","./offline.html","./css/styles.css","./js/app.js","./js/guides-data.js","./manifest.webmanifest","./favicon.svg","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-192.png","./icons/favicon-32x32.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("message",e=>{if(e.data==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET")return;
if(r.mode=="navigate")return e.respondWith(fetch(r).catch(()=>caches.match("./index.html").then(x=>x||caches.match("./offline.html"))));
e.respondWith(caches.match(r).then(x=>x||fetch(r).then(n=>{const c=n.clone();caches.open(V).then(h=>h.put(r,c));return n})))});
