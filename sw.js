/* Luyện TOCFL: giữ sẵn trang và bài đã mở để học khi mất mạng.
   index.html luôn hỏi mạng trước nên có bản mới là dùng ngay. File bài có ?h=mã nội dung nên giữ mãi được, đổi nội dung thì bỏ bản cũ. */
const C='tocfl-1',GOC=new URL('./',location.href).href;
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([new Request(GOC,{cache:'reload'}),'app/icon-192.png','manifest.webmanifest'])).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tocfl-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
const cat=async(q,r)=>{if(r.ok&&r.type!=='opaque')try{await(await caches.open(C)).put(q,r)}catch{}};
async function truocMang(q,k,ms){const c=await caches.open(C);let t;try{const r=await Promise.race([fetch(q),new Promise((_,n)=>{t=setTimeout(n,ms)})]);clearTimeout(t);if(r.ok)await cat(k,r.clone());return r}catch{return await c.match(k)||fetch(q)}}
async function coSan(q){const c=await caches.open(C),o=await c.match(q);if(o)return o;const r=await fetch(q);if(r.ok&&r.type!=='opaque'){const k=r.clone(),u=new URL(q.url);cat(q,k).then(async()=>{for(const x of await c.keys())if(x.url!==q.url&&new URL(x.url).pathname===u.pathname&&u.search)await c.delete(x)})}return r}
async function vuaDungVuaMoi(q){const c=await caches.open(C),o=await c.match(q),m=fetch(q).then(async r=>{await cat(q,r.clone());return r});if(o){m.catch(()=>{});return o}return m}
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(q.mode==='navigate'){if(u.href.startsWith(GOC)&&/\/(index\.html)?$/.test(u.pathname))e.respondWith(truocMang(new Request(q.url,{cache:'no-cache',credentials:'same-origin'}),GOC,6000));return}
  if(u.href.startsWith(GOC)){const p=u.href.slice(GOC.length);if(/^(kin|thu|data)\//.test(p))e.respondWith(u.search?coSan(q):vuaDungVuaMoi(q));else if(/^(fb|app)\/|^manifest/.test(p))e.respondWith(vuaDungVuaMoi(q));else if(/^dang-nhap\.txt/.test(p))e.respondWith(truocMang(q,GOC+'dang-nhap.txt',4000));return}
  if(u.host==='fonts.gstatic.com')e.respondWith(coSan(q));else if(u.host==='fonts.googleapis.com'||u.host==='cdn.jsdelivr.net')e.respondWith(vuaDungVuaMoi(q))});
