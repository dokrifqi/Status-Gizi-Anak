/* Status Gizi Anak by @dokrifqi - service worker (offline; halaman utama network-first agar update otomatis) */
const CACHE='status-gizi-1e83f8f342';
const FILES=[
"./",
"apple-touch-icon.png",
"cht-acfa-boys-z-3-5.webp",
"cht-acfa-girls-z-3-5.webp",
"cht-bfa-boys-z-0-2.webp",
"cht-bfa-boys-z-2-5.webp",
"cht-bfa-girls-z-0-2.webp",
"cht-bfa-girls-z-2-5.webp",
"cht-hcfa-boys-z-0-13.webp",
"cht-hcfa-boys-z-0-2.webp",
"cht-hcfa-boys-z-0-5.webp",
"cht-hcfa-girls-z-0-13.webp",
"cht-hcfa-girls-z-0-2.webp",
"cht-hcfa-girls-z-0-5.webp",
"cht-lhfa-boys-z-0-6.webp",
"cht-lhfa-boys-z-2-5.webp",
"cht-lhfa-boys-z-6-2.webp",
"cht-lhfa-girls-z-0-6.webp",
"cht-lhfa-girls-z-2-5.webp",
"cht-lhfa-girls-z-6-2.webp",
"cht-wfa-boys-z-0-6.webp",
"cht-wfa-boys-z-2-5.webp",
"cht-wfa-boys-z-6-2.webp",
"cht-wfa-girls-z-0-2.webp",
"cht-wfa-girls-z-0-6.webp",
"cht-wfa-girls-z-2-5.webp",
"cht-wfa-girls-z-6-2.webp",
"cht-wfh-boys-z-2-5.webp",
"cht-wfh-girls-z-2-5.webp",
"cht-wfl-boys-z-0-2.webp",
"cht-wfl-girls-z-0-2.webp",
"cj41c021.webp",
"cj41c022.webp",
"cj41c023.webp",
"cj41c024.webp",
"favicon-32.png",
"fenton-boys.webp",
"fenton-girls.webp",
"frisancho-female.webp",
"frisancho-male.webp",
"icon-192.png",
"icon-512.png",
"icon-maskable-512.png",
"index.html",
"jspdf.min.js",
"manifest.webmanifest",
"nellhaus-boys.webp",
"nellhaus-girls.webp",
"rep-bfa-boys-0-2.svg",
"rep-bfa-boys-2-5.svg",
"rep-bfa-girls-0-2.svg",
"rep-bfa-girls-2-5.svg",
"rep-hcfa-boys-0-2.svg",
"rep-hcfa-boys-0-5.svg",
"rep-hcfa-girls-0-2.svg",
"rep-hcfa-girls-0-5.svg",
"rep-lhfa-boys-0-2.svg",
"rep-lhfa-boys-2-5.svg",
"rep-lhfa-girls-0-2.svg",
"rep-lhfa-girls-2-5.svg",
"rep-wfa-boys-0-2.svg"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('status-gizi-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    const isPage=r.mode==='navigate'||/(^|\/)(index\.html)?$/.test(u.pathname);
    if(isPage){e.respondWith(new Promise(ok=>{let done=false;const fb=()=>caches.match('index.html').then(h=>h||caches.match('./'));
      const t=setTimeout(()=>{if(!done){done=true;fb().then(h=>ok(h||fetch(r)))}},4000);
      fetch(r,{cache:'no-store'}).then(res=>{if(done)return;done=true;clearTimeout(t);if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp))}ok(res)}).catch(()=>{if(done)return;done=true;clearTimeout(t);fb().then(h=>ok(h||Response.error()))})}));return}
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error())));
    return}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})))}
});
