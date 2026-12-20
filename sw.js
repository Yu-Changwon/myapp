const C='bakja-v3',A=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  const page=q.mode==='navigate'||/\.(html|webmanifest)$|\/$/.test(new URL(q.url).pathname);
  if(page){e.respondWith(fetch(q,{cache:'no-cache'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(q,cp));return res}).catch(()=>caches.match(q).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(q,cp));return res})))});
