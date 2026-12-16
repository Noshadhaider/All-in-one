const C='aio-v3';
const LIB='https://cdnjs.cloudflare.com/ajax/libs/';
const FILES=['./','index.html','offline.html','manifest.webmanifest','css/app.css','js/app.js','js/ui.js','js/docs.js','js/pdf.js','tools/pdf.html',LIB+'pdf-lib/1.17.1/pdf-lib.min.js','js/store.js','tools/scanner.html','assets/icons/icon-192.png',
 LIB+'mammoth/1.6.0/mammoth.browser.min.js',LIB+'jszip/3.10.1/jszip.min.js',LIB+'xlsx/0.18.5/xlsx.full.min.js',LIB+'jspdf/2.5.1/jspdf.umd.min.js',LIB+'pdf.js/3.11.174/pdf.min.js',LIB+'pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('aio-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('offline.html'):Response.error())))});
