// ---- model yukleyici: Poly Haven .gltf ve ABO .glb ayni yoldan. yukle(ad) -> sahne ya da null; asla hata firlatmaz, ayni ad bir kez iner ----
const EKSIK=new Set(),EN_DOKU=1024,yukle=(()=>{const bellek=new Map(),sira=[],bitis=performance.now()+150000;let calisan=0;
 yonet.onError=u=>EKSIK.add(u);
 const sureli=(p,ms)=>{let z;return Promise.race([p,new Promise((_,r)=>z=setTimeout(r,ms,Error('süre doldu')))]).finally(()=>clearTimeout(z))};
 // ABO dokulari 4096 px gelebilir: tanesi ekran karti belleginde ~85 MB. 1024'e inince ~5,6 MB
 const kucult=async s=>{const R=new Map(),D=new Set();s.traverse(n=>{if(n.isMesh)for(const m of[n.material].flat())for(const k in m)if(m[k]?.isTexture)D.add(m[k])});
  await Promise.all([...D].map(async d=>{const i=d.image;if(!i||Math.max(i.width,i.height)<=EN_DOKU)return;const o=EN_DOKU/Math.max(i.width,i.height);if(!R.has(i))R.set(i,createImageBitmap(i,{resizeWidth:Math.max(1,Math.round(i.width*o)),resizeHeight:Math.max(1,Math.round(i.height*o)),resizeQuality:'high',premultiplyAlpha:'none',colorSpaceConversion:'none'}));d.source=new T.Source(await R.get(i));d.needsUpdate=true}));for(const i of R.keys())i.close?.()};
 const sade=s=>s.traverse(n=>{if(n.isMesh&&!Array.isArray(n.material)&&n.material.isMeshPhysicalMaterial&&!(n.material.transmission>0))n.material=new T.MeshStandardMaterial().copy(n.material)});
 const al=async ad=>{const k=KAYNAK.m[ad];if(!k){console.warn('manifestte yok',ad);EKSIK.add(ad);return null}
  for(let i=0;i<4&&performance.now()<bitis;i++)try{const s=(await sureli(gltf.loadAsync(k.u),60000)).scene;sade(s);await kucult(s).catch(()=>{});return s}catch(e){if(i===3){console.warn('model atlandı',ad,e.message);break}await new Promise(r=>setTimeout(r,[400,1500,4000][i]))}
  EKSIK.add(ad);return null};
 const sur=()=>{while(calisan<6&&sira.length){calisan++;const[ad,r]=sira.shift();al(ad).then(r,()=>r(null)).finally(()=>{calisan--;sur()})}};
 // kucuk .gltf'ler hepsi birden, buyuk .glb'ler altisar (cozulurken bellek tasmasin)
 return ad=>{if(!bellek.has(ad))bellek.set(ad,/\.glb$/.test(KAYNAK.m[ad]?.u||'')?new Promise(r=>{sira.push([ad,r]);sur()}):al(ad).catch(()=>null));return bellek.get(ad)}})();
