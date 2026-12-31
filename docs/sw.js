// Guarda o app no aparelho para abrir sem internet. Ao mudar qualquer arquivo do app, troque a versão.
// A versão nova só assume quando o app é aberto de novo, nunca no meio do culto.
const VERSAO='cifras-2';
const ARQUIVOS=['./','index.html','estilo.css','app.js','dados.js','firebase-config.js','vendor/firebase.js','manifest.webmanifest','icones/icone.svg','icones/192.png','fontes/barlow-500.woff2','fontes/barlow-600.woff2','fontes/barlow-700.woff2','fontes/barlow-700i.woff2','fontes/mono-400.woff2','fontes/mono-700.woff2','fontes/mono-400i.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS.map(a=>new Request(a,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('cifras-')&&k!=VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith(caches.open(VERSAO).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
