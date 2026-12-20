const C='twosoul-v6',SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png','lib/peerjs.min.js','lib/qrcode.min.js','lib/jsQR.js','lib/fraunces.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith('http')||r.url.includes('peerjs.com'))return;
 e.respondWith(fetch(r).then(res=>{const x=res.clone();caches.open(C).then(c=>c.put(r,x));return res}).catch(()=>caches.match(r).then(m=>m||(r.mode=='navigate'?caches.match('index.html'):Response.error()))))});
