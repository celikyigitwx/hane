if(window.evsiz&&typeof EVSIZ==='undefined')throw Error('Ev geç yüklendi, pencere zaten 3B olmadan açık');window.basladi=true;
// ---- sabit haller: ?hal=gunduz | gece | sicaklik, istege bagli &temiz ve #salon. Ayni pencere boyutunda her acilista ayni kare; ilk dokunusta ev canlanir ----
const HAL=(()=>{const q=new URLSearchParams(location.search),ad=q.get('hal');if(!/^(gunduz|gece|sicaklik)$/.test(ad||''))return null;let s=20261;Math.random=()=>(s=s*16807%2147483647)/2147483647;if(q.has('temiz'))document.body.classList.add('temiz');return{ad,sabit:true,oturdu:false,gunduz:ad!=='gece',mod:ad==='sicaklik'?'isi':'ev',T:3.2}})();
const ODALAR=['Salon','Mutfak','Oda','Oda2','Banyo','Antre','Bahce'];
// ---- durum: kayit ve uyari. Sunucu yok, hepsi tarayicida. CZ ve tub sonraki parcalarda; burada yalniz islev icinden okunur ----
const Durum=(()=>{
 const AD='hane-durum',SURUM=1,DK=60e3,SINIR={musluk:DK,ocak:2*DK,buz:DK/2}; // ne kadar acik kalinca uyarilir
 let dinleyen=new Set(),sonY='',sonH='',kuruldu=false;
 const anahtar=c=>c.oda+'/'+c.ad,sayi=(x,a,b,y)=>typeof x==='number'&&Number.isFinite(x)?Math.min(b,Math.max(a,x)):y,nesne=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
 const oku=()=>{try{const v=nesne(JSON.parse(localStorage.getItem(AD)));return v.surum===SURUM?v:null}catch{return null}};
 // lambanin iki durumu var: hal=[gece,gunduz]; acik, o anki gorunumunki
 const lambaHal=q=>{q.hal[+gunduz]=!!q.acik;return[...q.hal]},ciftMi=x=>Array.isArray(x)&&x.length===2&&x.every(b=>typeof b==='boolean');
 const yaz=()=>{if(!kuruldu||HAL)return;const c={};for(const q of CZ)c[anahtar(q)]=q.tur==='lamba'?{hal:lambaHal(q),p:+q.p.toFixed(2)}:q.tur==='isi'?{hedef:q.hedef,eski:q.eski,simdi:+q.simdi.toFixed(1)}:{acik:!!q.acik,den:q.den||0};
  const s=JSON.stringify({surum:SURUM,gunduz,cihaz:c,kuvet:{dolu:+tub.dolu.toFixed(2),bosal:!!tub.bosal}});
  if(s!==sonY){sonY=s;try{localStorage.setItem(AD,s)}catch{/* depolama kapali ya da dolu: site kayitsiz calisir */}}};
 const kur=()=>{const v=HAL?null:oku(),n=Date.now();if(v){if(typeof v.gunduz==='boolean'&&!new URLSearchParams(location.search).has('gunduz')){gunduz=v.gunduz;gunYaz()}const C=nesne(v.cihaz),K=nesne(v.kuvet);
   for(const q of CZ){const k=nesne(C[anahtar(q)]);if(q.tur==='lamba'){if(ciftMi(k.hal))q.hal=[...k.hal];q.p=sayi(k.p,.05,1,q.p);q.acik=q.hal[+gunduz]}else if(q.tur==='isi'){q.hedef=sayi(k.hedef,17,30,q.hedef);q.eski=sayi(k.eski,18,30,q.eski);q.simdi=sayi(k.simdi,10,30,q.simdi);q.acik=q.hedef>17}else if(typeof k.acik==='boolean'){q.acik=k.acik;q.den=k.acik?sayi(k.den,1,n,n):0}q.k=+q.acik}
   tub.dolu=sayi(K.dolu,0,1,tub.dolu);tub.bosal=K.bosal===true}
  kuruldu=true;guncelle();bak();addEventListener('pagehide',yaz);document.addEventListener('visibilitychange',()=>document.hidden&&yaz())};
 const sure=ms=>ms<60*DK?METIN.uyari.dakika(Math.max(1,Math.floor(ms/DK))):METIN.uyari.saat(Math.floor(ms/DK/60));
 // suresi dolan esyalar: cumle ne kadardir acik kaldigini soyler
 const uyarilar=()=>{const n=Date.now(),U=[],Y=METIN.uyari,ad=q=>q.ad==='Musluk'?Y.mutfakMuslugu:METIN.cihaz[q.ad]||q.ad;for(const q of CZ){const s=SINIR[q.tur],g=q.acik&&q.den?n-q.den:0;if(s&&g>=s)U.push({id:anahtar(q),oda:q.oda,metin:Y.acik(ad(q),sure(g),q.tur)})}return U};
 const haber=fn=>{try{fn({uyarilar:uyarilar()})}catch(e){console.error('Durum dinleyicisi',e)}};
 // yarim saniyede bir: acik kalma suresi, kayit, degisiklik varsa haber
 const bak=()=>{if(!kuruldu)return;const n=Date.now();for(const q of CZ)if(!q.acik)q.den=0;else if(!q.den)q.den=n;yaz();const h=JSON.stringify(uyarilar());if(h!==sonH){sonH=h;dinleyen.forEach(haber)}};
 return{kur,bak,uyarilar,dinle:fn=>{dinleyen.add(fn);queueMicrotask(()=>kuruldu&&haber(fn));return()=>dinleyen.delete(fn)}}})();
// ---- oda adresleri: secerek girilen oda gecmise eklenir, yuruyerek girilen yalniz adresi degistirir ----
const Adres=(()=>{const YOL={Salon:'salon',Mutfak:'mutfak',Oda:'oda-1',Oda2:'oda-2',Banyo:'banyo',Antre:'antre',Bahce:'bahce'},bul=()=>{const h=location.hash.toLowerCase();return h==='#park'?'Bahce':Object.keys(YOL).find(k=>'#'+YOL[k]===h)||null};let bekle=false;
 const yaz=(ad,nasil)=>{if(bul()!==ad)try{history[nasil](null,'',ad?'#'+YOL[ad]:location.pathname+location.search)}catch{/* gomulu sayfada gecmis kapali olabilir */}};
 const uygula=()=>{if(kip==='gecis'){bekle=true;return}bekle=false;const ad=bul();if(!ad)yukari();else if(kip==='ust'||oda!==ad||ben.yol.length)odaya(ad)};
 return{git:ad=>yaz(ad,'pushState'),basla(){addEventListener('popstate',uygula);if(bul())uygula()},
  kare(yarim){if(bekle){if(kip!=='gecis')uygula()}else if(yarim&&kip==='ic'&&!ben.yol.length&&!tus.size)yaz(oda,'replaceState')}}})();
