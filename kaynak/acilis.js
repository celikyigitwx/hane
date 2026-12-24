// Klasik betik, modulden once calisir. Three.js ya da WebGL acilamazsa ayni kodu 3B'siz calistirir:
// 3B siniflarinin yerine hicbir sey yapmayan bir vekil gecer, yonetim penceresi ve kayit aynen calisir.
window.evMesaj=(baslik,metin)=>{let y=document.getElementById('yuk');if(!y){y=document.createElement('div');y.id='yuk';document.getElementById('sahne').append(y)}
 y.className='hata';y.setAttribute('role','alert');y.style.cssText='opacity:1;background:none;pointer-events:none;text-align:center;padding:0 24px 60px;gap:10px';y.replaceChildren();
 const b=document.createElement('strong'),p=document.createElement('p'),d=document.createElement('button');b.textContent=baslik;p.textContent=metin;p.style.cssText='font-size:16px;max-width:34ch;margin:0 auto';d.textContent='Tekrar dene';d.className='et tekrar';d.style.cssText='position:static;pointer-events:auto;justify-self:center';d.onclick=()=>location.reload();y.append(b,p,d)};
window.evsizAc=neden=>{if(window.evsiz||window.hazir)return;window.evsiz=neden;const yari=document.querySelector('section[data-o]');
 window.evMesaj('Ev görüntüsü açılamadı',neden==='webgl'?'Bu tarayıcı 3 boyutlu görüntüyü açamadı. Evi yönetim penceresinden kullanmaya devam edebilirsin.':'Bağlantıda bir sorun var. Evi yönetim penceresinden kullanmaya devam edebilirsin.');if(yari)return;
 const MU={clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),lerp:(a,b,t)=>a+(b-a)*t,degToRad:d=>d*Math.PI/180,radToDeg:r=>r*180/Math.PI};
 const vekil=()=>{const S=new Map();return new Proxy(function(){},{get(_,k){if(k===Symbol.toPrimitive)return h=>h==='number'?0:'';if(k===Symbol.iterator)return function*(){};if(k==='MathUtils')return MU;if(!S.has(k))S.set(k,vekil());return S.get(k)},set(_,k,v){S.set(k,v);return true},apply:vekil,construct:vekil,has:()=>true})};
 window.evsizVekil=vekil;const adlar=[];
 const kod=document.getElementById('uygulama').textContent.replace(/^import\s+(?:\*\s+as\s+(\w+)|\{([^}]*)\})\s+from\s+['"][^'"]+['"];?/gm,(_,a,b)=>{adlar.push(...(a?[a]:b.split(',').map(x=>x.trim().split(/\s+as\s+/).pop())));return''});
 const s=document.createElement('script');s.type='module';s.textContent='const EVSIZ=true,'+adlar.map(a=>a+'=evsizVekil()').join(',')+';\n'+kod;document.body.append(s)};
window.addEventListener('error',e=>{if(e.error&&!window.hazir)window.evsizAc(/webgl/i.test(e.error.message)?'webgl':'hata')});
setTimeout(()=>{if(!window.basladi)window.evsizAc('indirme')},40000);
