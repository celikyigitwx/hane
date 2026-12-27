// Klasik betik, evden once calisir: evi ne zaman yukleyecegine karar verir. Three.js ya da WebGL acilamazsa ayni kodun 3B'siz paketini (ev-yalin.js) calistirir:
// 3B siniflarinin yerine hicbir sey yapmayan bir vekil gecer, yonetim penceresi ve kayit aynen calisir.
(()=>{
const KOK=window.KOK||'',ev=document.getElementById('ev'),H=()=>METIN.hata;
const betik=ad=>new Promise((r,h)=>{const s=document.createElement('script');s.async=false;s.src=KOK+'varlik/'+ad;s.onload=r;s.onerror=()=>h(Error(ad));document.head.append(s)});
window.evMesaj=(baslik,metin)=>{let y=document.getElementById('yuk');if(!y){y=document.createElement('div');y.id='yuk';document.getElementById('sahne').append(y)}
 y.className='hata';y.setAttribute('role','alert');y.style.cssText='opacity:1;pointer-events:none;text-align:center;padding:0 24px 60px;gap:10px';y.replaceChildren();
 const b=document.createElement('strong'),p=document.createElement('p'),d=document.createElement('button');b.textContent=baslik;p.textContent=metin;p.style.cssText='font-size:16px;max-width:34ch;margin:0 auto';d.textContent=H().tekrar;d.className='tekrar';d.style.cssText='pointer-events:auto;justify-self:center';d.onclick=()=>location.reload();y.append(b,p,d)};
window.evsizAc=neden=>{if(window.evsiz||window.hazir)return;window.evsiz=neden;const yari=document.querySelector('section[data-o]');ev.classList.add('acik','cizili','yakin','hazir');
 window.evMesaj(H().baslik,neden==='webgl'?H().webgl:H().indirme);if(yari)return;
 const MU={clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),lerp:(a,b,t)=>a+(b-a)*t,degToRad:d=>d*Math.PI/180,radToDeg:r=>r*180/Math.PI};
 const vekil=()=>{const S=new Map();return new Proxy(function(){},{get(_,k){if(k===Symbol.toPrimitive)return h=>h==='number'?0:'';if(k===Symbol.iterator)return function*(){};if(k==='MathUtils')return MU;if(!S.has(k))S.set(k,vekil());return S.get(k)},set(_,k,v){S.set(k,v);return true},apply:vekil,construct:vekil,has:()=>true})};
 window.evsizVekil=vekil;betik('ev-yalin.js')};
addEventListener('error',e=>{if(e.error&&basla&&!window.hazir)window.evsizAc(/webgl/i.test(e.error.message)?'webgl':'hata')});
let basla=false;
window.evBasla=()=>{if(basla)return;basla=true;ev.classList.remove('bekler');ev.classList.add('acik');try{sessionStorage.setItem('hane-acik','1')}catch{}
 betik('cam.js').catch(()=>{});betik('ev.js').catch(()=>window.evsizAc('indirme'));setTimeout(()=>{if(!window.basladi)window.evsizAc('indirme')},40000)};
// ekran karti yoksa (3B islemciyle cizilir, sayfayi kilitler) ya da veri tasarrufu aciksa genis ekranda da dokunmayi bekler
const yavas=()=>{if(navigator.connection?.saveData)return true;const ac=o=>document.createElement('canvas').getContext('webgl2',o),birak=g=>g?.getExtension('WEBGL_lose_context')?.loseContext();const hizli=ac({failIfMajorPerformanceCaveat:true});if(hizli){birak(hizli);return false}const g=ac();birak(g);return!!g};
// genis ekranda sayfa oturunca kendiliginden, telefonda dokununca. Oda adresiyle gelen ya da evi az once acmis olan beklemez
let once=false;try{once=sessionStorage.getItem('hane-acik')==='1'}catch{}
const hemen=/^#(salon|mutfak|oda-1|oda-2|banyo|antre|bahce|park)$/.test(location.hash)||/[?&](hal|gunduz)\b/.test(location.search)||once;
document.getElementById('evAc').onclick=()=>{window.evBasla();document.getElementById('sahne').scrollIntoView({block:'start'})};
if(hemen)window.evBasla();else if(matchMedia('(min-width:900px)').matches){if(yavas()){ev.classList.add('bekler');return}const g=()=>(window.requestIdleCallback||(f=>setTimeout(f,200)))(()=>window.evBasla(),{timeout:1500});document.readyState==='complete'?g():addEventListener('load',g)}
})();
