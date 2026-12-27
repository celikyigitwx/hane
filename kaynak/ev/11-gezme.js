// ---- arayuz: yazilar METIN'de (bas.html), renkler stil.css :root'ta, simgeler burada ----
const odaAdi=o=>METIN.oda[o]||o,adi=c=>METIN.cihaz[c.ad]||c.ad,parmak=()=>matchMedia('(pointer:coarse)').matches,cssRenk=a=>getComputedStyle(document.documentElement).getPropertyValue(a).trim(),dugme=(sinif,fn,html='')=>{const b=document.createElement('button');b.className=sinif;b.innerHTML=html;b.onclick=fn;return b};
const riskli=c=>c.tur==='kilit'?!c.acik&&!disKapi.oto:c.acik&&/^(musluk|kuvet|ocak|buz)$/.test(c.tur);
const durumu=c=>METIN.durum[c.tur]?.(c,Math.round(tub.dolu*100),tub.bosal)??c.not?.(c)??'';
// gizlenen dugmedeki odak kaybolmasin
const odakVer=e=>e?.focus?.({preventScroll:true}),odakYok=()=>{const a=document.activeElement;return!a||a===document.body||a.checkVisibility?.({visibilityProperty:true})===false};
// ---- gezme ----
const GOZ=1.58,BAK={Salon:[4.95,4.2,2.0,.75,1.1],Mutfak:[3.85,5.3,.5,1.05,6.9],Oda:[5.97,4.35,7.47,1,1.75],Banyo:[7.1,6.62,8.75,.95,7.95],Oda2:[10.85,7.45,12.75,.95,5],Antre:[5.3,5.15,5.85,1.1,8.3],Bahce:[12.9,17.6,6,.4,10]};
let gunduz=new URLSearchParams(location.search).has('gunduz')||(()=>{try{return!HAL&&JSON.parse(localStorage.getItem('hane-durum')).gunduz===true}catch{return false}})(),kip='ust',mod=HAL?.mod||'dis',oda=null,ben={x:0,z:0,yaw:0,pitch:0,yol:[],son:null},gecis=null,ustPos=null;
// her lambanin gece ve gunduz durumu ayri: hal=[gece,gunduz], gunduz hepsi kapali baslar
const gorunum=g=>{for(const l of LMB){l.hal[+gunduz]=l.acik;l.acik=l.hal[+g]}gunduz=g;gunYaz()};for(const l of LMB)l.acik=l.hal[+gunduz];
const aciBul=(x,z,hx,hy,hz)=>[Math.atan2(-(hx-x),-(hz-z)),Math.atan2(hy-GOZ,Math.hypot(hx-x,hz-z))];
const fovIc=()=>W/H_<.8?78:64;
const secili=()=>{for(const b of $('odalar').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.o===oda);const ic=kip!=='ust';$('odalar').hidden=!ic;$('etler').hidden=$('modlar').hidden=ic;$('panel').dataset.mod=mod;for(const b of $('modlar').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.mod===mod);olcekYaz();baslikYaz();document.body.classList.toggle('acik',gunduz);if(typeof Cam!=='undefined')Cam.sec();$('panel').classList.toggle('ic',ic&&!!oda);$('panel').classList.toggle('ust',!ic||!oda);$('panel').dataset.oda=ic&&oda||'';uyariYer(ic&&oda);for(const s of document.querySelectorAll('section[data-o]'))s.classList.toggle('secili',s.dataset.o===oda);const b=$('odalar').querySelector('[aria-pressed=true]');if(b&&$('odalar').scrollWidth>$('odalar').clientWidth)$('odalar').scrollLeft=b.offsetLeft-120;uyariYaz()};
const isikYaz=()=>guncelle();
const ipucu=(t,s)=>{$('ipucu').textContent=t;$('ipucu').style.opacity=1;clearTimeout(ipucu.t);if(s)ipucu.t=setTimeout(()=>$('ipucu').style.opacity=0,s)};
const q0=new T.Quaternion(),eu=new T.Euler(0,0,0,'YXZ');
const ucur=(p,q,fov,bit)=>{gecis={t:0,p0:cam.position.clone(),q0:cam.quaternion.clone(),f0:cam.fov,p,q,fov,bit};if(az)gecis.t=1};
const odaya=(ad,e)=>{const icerden=$('panel').contains(document.activeElement);if(icerden||e){$('panel').scrollTop=0;if(scrollY)scrollTo({top:0,behavior:az?'auto':'smooth'})}
 const[x,z,hx,hy,hz]=BAK[ad],[yw,pt]=aciBul(x,z,hx,hy,hz);
 if(kip==='ic'){adresGit(ad);const Y=yolBul(Gi,ben.x,ben.z,x,z);if(!Y.length&&!az){kip='gecis';oda=ad;const s=nokta(yakin(Gi,x,z));Object.assign(ben,{x:s[0],z:s[1],yaw:yw,pitch:pt,yol:[],son:null});ucur(new T.Vector3(ben.x,GOZ,ben.z),new T.Quaternion().setFromEuler(eu.set(pt,yw,0)),fovIc(),()=>kip='ic');secili();isikYaz();return}ben.yol=Y.slice(1);ben.son=[yw,pt];ben.don=true;if(az){[ben.x,ben.z]=[x,z];ben.yaw=yw;ben.pitch=pt;ben.yol=[];ben.son=null}return}
 if(kip!=='ust')return;girisBit();adresGit(ad);if(!icerden||e?.detail)odakVer(tuval);ustPos=cam.position.clone();kip='gecis';oda=ad;kontrol.enabled=false;const s=nokta(yakin(Gi,x,z));Object.assign(ben,{x:s[0],z:s[1],yaw:yw,pitch:pt,yol:[],son:null});
 ucur(new T.Vector3(ben.x,GOZ,ben.z),new T.Quaternion().setFromEuler(eu.set(pt,yw,0)),fovIc(),()=>{kip='ic';cevre.visible=true;ipucu(parmak()?METIN.gezDokun:METIN.gez,7000);if(odakYok())odakVer(tuval)});secili();isikYaz()};
const adresGit=ad=>{if(typeof Adres!=='undefined')Adres.git(ad)};
const odaSec=()=>ipucu(mod==='dis'?(parmak()?METIN.disSecDokun:METIN.disSec):parmak()?METIN.odaSecDokun:METIN.odaSec);
const yukari=()=>{if(kip!=='ic')return;adresGit(null);const once=oda,pen=$('panel').contains(document.activeElement);kip='gecis';oda=null;cevre.visible=false;const m=new T.Matrix4().lookAt(ustPos,merkez,cam.up);ucur(ustPos.clone(),new T.Quaternion().setFromRotationMatrix(m),24,()=>{kip='ust';kontrol.enabled=true;odaSec();secili();isikYaz();boyut();if(odakYok())odakVer(document.querySelector(pen?`section[data-o='${once}'] .odaB`:`.et[data-o='${once}']`))})};
for(const o of ODALAR){const b=dugme('',e=>odaya(o,e));b.textContent=odaAdi(o);b.dataset.o=o;$('odalar').append(b);const p=dugme('et',e=>odaya(o,e),'<i></i><b></b><span></span>');p.dataset.o=o;p.querySelector('b').textContent=odaAdi(o);$('etler').append(p)}
// evin ustunde ne gosterilsin: oda bilgisi, isiklar, sicaklik, enerji, guvenlik
const MODLAR=['dis','ev','isik','isi','enerji','guven'],PIN={dis:c=>/^(Kapı kilidi|Veranda lambası|Araç şarjı|Jakuzi|Bahçe ışıkları)$/.test(c.ad),ev:c=>/^(Lambader|Televizyon|Masa lambası|Sağ gece lambası|Tavan lambası|Antre lambası|Banyo lambası|Kapı kilidi|Araç şarjı|Jakuzi)$/.test(c.ad),isik:c=>c.tur==='lamba',isi:()=>false,enerji:c=>/^(tv|pc|ocak|isitici|camasir|sarj|jakuzi)$/.test(c.tur),guven:c=>/^(musluk|kuvet|ocak|buz|kilit)$/.test(c.tur)};
for(const m of MODLAR){const b=dugme('',()=>modSec(m));b.dataset.mod=m;b.textContent=METIN.mod[m];$('modlar').append(b)}
const modSec=m=>{const once=mod;mod=m;girisBit();if((once==='dis')!==(m==='dis'))don(m==='dis');secili();guncelle();m==='dis'?odaSec():ipucu(METIN.modNe[m],5000)};
// telefonda ve tablette yer dar: isik ve guvenlikte yalniz simgeler, oteki gorunumlerde yalniz oda etiketleri
const dar=()=>W<700||H_<540,pinli=c=>PIN[mod](c)&&(!dar()||/^(isik|guven|dis)$/.test(mod)),etiketli=o=>mod==='dis'?o==='Bahce':dar()?!/^(isik|guven)$/.test(mod):mod==='isi'?!!isiOf(o):mod!=='guven'||CZ.some(c=>c.oda===o&&PIN.guven(c));
const olcekYaz=()=>{const e=$('olcek'),a=METIN.olcek[mod];e.hidden=kip!=='ust'||!a;if(!a)return;e.style.setProperty('--renkler',(mod==='isi'?ISIR:ENR).map(q=>q[1]).join(','));e.firstElementChild.textContent=a[0];e.lastElementChild.textContent=a[1]};
{const b=document.createElement('button');b.textContent=METIN.tumEv;b.onclick=yukari;$('odalar').prepend(b)}
tuval.setAttribute('aria-label',METIN.sahne);odaSec();
{const once=yonet.onProgress;yonet.onProgress=(u,a,b)=>{once?.(u,a,b);$('yuk')?.style.setProperty('--oran',a/b);window.yukOran=a/b}}
const bildir=t=>ipucu(t,4500);
const burada=c=>(c.oda===oda&&!c.dis)||c.oda2===oda;
const cevir=c=>{sahneBirak();c.oto=false;if(c.bas)c.bas(c);else c.acik=!c.acik;guncelle()};
const ISI=[17,26];
for(const ad of ODALAR){const s=document.createElement('section'),h=document.createElement('h2'),b=dugme('odaB',e=>odaya(ad,e)),n=document.createElement('span'),L=document.createElement('div');s.dataset.o=ad;b.append(odaAdi(ad),' ',n);b.insertAdjacentHTML('beforeend',ikon('ok'));h.append(b);L.className='liste';s.append(h,L);s.oz=n;
 for(const c of CZ.filter(c=>c.oda===ad)){const isi=c.tur==='isi',y=isi?document.createElement('div'):dugme('satir',()=>cevir(c)),k=document.createElement('small');y.className='satir '+c.tur;y.innerHTML=karo_(ikonu(c),c.tur);y.append(adi(c),' ',k);c.kucuk=k;
  if(isi){const g=document.createElement('div'),o=document.createElement('output');g.className='sayi';g.setAttribute('role','group');g.setAttribute('aria-label',METIN.isitma(odaAdi(ad)));c.isiD=[[-1,'eksi',METIN.isiDus],[1,'arti',METIN.isiArt]].map(([v,i,l])=>{const b=dugme('',()=>{sahneBirak();c.hedef=T.MathUtils.clamp(c.hedef+v,...ISI);guncelle()},ikon(i));b.setAttribute('aria-label',l);return b});g.append(c.isiD[0],o,c.isiD[1]);c.cikti=o;y.append(g)}
  else{const a=document.createElement('span');a.className='anahtar';y.append(a);c.satir=y}
  c.kutu=y;L.append(y)}
 $('odaL').append(s)}
for(const c of CZ){const b=dugme('nokta '+c.tur,()=>cevir(c));b.innerHTML='<span></span>'+ikon(ikonu(c));b.firstChild.textContent=adi(c);b.dataset.tur=c.tur;c.nokta=b;$('noktalar').append(b)}
addEventListener('resize',()=>guncelle());
const yazi=(e,s)=>{if(e&&e.textContent!==s)e.textContent=s},nit=(e,a,s)=>{if(e.getAttribute(a)!==s)e.setAttribute(a,s)},simge=(e,ad)=>{if(e&&e.dataset.i!==ad){e.dataset.i=ad;const q=e.querySelector('svg');if(q)q.outerHTML=ikon(ad)}};
const guncelle=()=>{for(const c of CZ){const a=String(c.acik),r=riskli(c),d=durumu(c);if(c.satir)nit(c.satir,'aria-pressed',a);nit(c.nokta,'aria-pressed',a);nit(c.nokta,'aria-label',r?adi(c)+': '+d:adi(c));yazi(c.kucuk,d);yazi(c.nokta.firstChild,r?METIN.risk[c.tur](adi(c)):adi(c));
  for(const e of[c.kutu,c.nokta])if(e){e.classList.toggle('riskli',r);simge(e,r&&e===c.nokta?'unlem':ikonu(c))}
  if(c.tur==='isi'){yazi(c.cikti,METIN.derece(c.hedef));c.isiD.forEach((b,i)=>nit(b,'aria-disabled',String(c.hedef===ISI[i])))}}
 for(const s of document.querySelectorAll('section[data-o]'))yazi(s.oz,odaOzet(s.dataset.o,true));
 for(const b of $('etler').children){const o=b.dataset.o,r=CZ.find(c=>c.oda===o&&riskli(c));b.hidden=!etiketli(o);b.classList.toggle('riskli',!!r);yazi(b.querySelector('span'),r?riskYaz(o):odaOzet(o));const yan=CZ.some(c=>c.oda===o&&c.tur==='lamba'&&c.acik),i=r?'unlem':mod==='isik'?'lamba':mod==='enerji'?'simsek':mod==='guven'?'kalkan':mod==='isi'?'isi':o==='Bahce'?'simsek':'',dolu=i!=='lamba'||yan,e=b.firstChild;if(e.dataset.i!==i+dolu){e.dataset.i=i+dolu;e.hidden=!i;e.innerHTML=i?ikon(i):''}e.style.background=r?'':mod==='isi'&&isiOf(o)?'#'+karis(ISIR,isiOf(o).simdi).getHexString():mod==='enerji'?'#'+karis(ENR,Math.min(1,Math.sqrt(odaWatt(o)/2200))).getHexString():'';nit(b,'aria-label',odaAdi(o)+', '+b.querySelector('span').textContent);b.dataset.yan=mod==='isik'?String(yan):''}
 const P=CZ.filter(c=>c.tur==='isi'),n=LMB.filter(l=>l.acik).length,K=CZ.find(c=>c.tur==='kilit'),W_=ODALAR.reduce((a,o)=>a+odaWatt(o),0);
 yazi($('oIsi'),METIN.derece(Math.round(P.reduce((a,c)=>a+c.simdi,0)/P.length)));yazi($('oIsik'),METIN.isikKisa(n));yazi($('oKapi'),K.acik?METIN.kapali:METIN.kapiAcik);$('oKapi').classList.toggle('riskli',!K.acik);yazi($('oEnerji'),METIN.kw(W_));baslikYaz();uyariYaz();sahneYaz()};
// odada tek uyari varsa ne oldugu, birden coksa sayisi yazar: ikincisi gizli kalmasin
const riskYaz=o=>{const L=CZ.filter(c=>c.oda===o&&riskli(c));return L.length>1?METIN.uyariKisa(L.length):METIN.risk[L[0].tur](adi(L[0]))};
// oda satirinda (uzun) ve evin ustundeki etikette (kisa) yazan bilgi, secili gorunume gore
const odaOzet=(o,uzun)=>{const L=CZ.filter(c=>c.oda===o),n=L.filter(c=>c.tur==='lamba'&&c.acik).length,i=isiOf(o),s=L.find(c=>c.tur==='sarj'),I=i&&METIN.derece(mod==='isi'?i.simdi.toFixed(1).replace('.',METIN.ondalik):Math.round(i.simdi));
 if(mod==='enerji')return METIN.kw(odaWatt(o));if(mod==='isik')return METIN.isikKisa(n);if(mod==='isi')return I||METIN.disari;if(mod==='guven')return L.some(riskli)?riskYaz(o):METIN.guvende;
 return s?(uzun?METIN.isik(n)+', '+METIN.araba(Math.floor(s.pil)):METIN.yuzde(Math.floor(s.pil))):uzun?METIN.isik(n)+(I?', '+I:''):I||METIN.isikEt(n)};
const baslikYaz=()=>{const ic=kip!=='ust'&&oda,r=CZ.filter(riskli).length;yazi($('bas'),ic?odaAdi(oda):METIN.evim);yazi($('durum'),ic?(()=>{const m=mod;mod='ev';const s=odaOzet(oda,true);mod=m;return s})():r?METIN.uyariVar(r):METIN.yolunda)};
// ---- tek tuslar: isiklar, panjurlar, aletler, hepsi. Dugme ne yapacagini yazar; geri al, basmadan onceki hali getirir ----
let sahneO=null;
const ALET=/^(tv|pc|ocak|isitici|camasir|jakuzi)$/,TEK={isik:{i:()=>'lamba',s:c=>c.tur==='lamba',cift:true},panjur:{i:v=>v?'panjur':'panjur0',s:c=>c.tur==='panjur',cift:true},alet:{i:()=>'fis',s:c=>ALET.test(c.tur)},hepsi:{i:()=>'guc',s:c=>/^(lamba|musluk|kuvet|buz)$/.test(c.tur)||ALET.test(c.tur)}};
const sahneYaz=()=>{for(const b of $('sahneler').children){const k=b.dataset.s,L=CZ.filter(TEK[k].s),n=L.filter(c=>c.acik).length;simge(b,TEK[k].i(n));b.dataset.yan=String(n>0);yazi(b.querySelector('b'),METIN.tekAd[k](n));yazi(b.querySelector('small'),METIN.tekAlt[k](n,L.length));nit(b,'aria-disabled',String(!n&&!TEK[k].cift))}$('geriAl').hidden=!sahneO;yazi($('sahneN'),sahneO?sahneO.metin:METIN.sahneSec);evIsiYaz()};
const sahneBirak=()=>{sahneO=null};
const sahneSec=ad=>{const L=CZ.filter(TEK[ad].s),n=L.filter(c=>c.acik).length;if(!n&&!TEK[ad].cift)return;girisBit();sahneO={metin:METIN.tekOldu[ad+(n?'':'Ac')],L:L.map(c=>[c,c.acik])};for(const c of L){c.oto=false;c.acik=!n;if(c.hal)c.hal[+gunduz]=c.acik}secili();guncelle();bildir(sahneO.metin)};
// ev sicakligi: butun petekler ayni dereceye gelir. Ust uste basislar tek adim sayilir, geri al odalarin eski derecelerini getirir
const PETEK=()=>CZ.filter(c=>c.tur==='isi'),evIsi=()=>{const P=PETEK();return Math.round(P.reduce((a,c)=>a+c.hedef,0)/P.length)};
const evIsiSec=v=>{const P=PETEK(),n=T.MathUtils.clamp(evIsi()+v,...ISI);if(P.every(c=>c.hedef===n))return;girisBit();sahneO={isi:true,metin:METIN.tekOldu.isi(n),L:sahneO?.isi?sahneO.L:P.map(c=>[c,c.hedef])};for(const c of P)c.hedef=n;guncelle();bildir(sahneO.metin)};
const evIsiD=[[-1,'eksi',METIN.evIsiDus],[1,'arti',METIN.evIsiArt]].map(([v,i,l])=>{const b=dugme('',()=>evIsiSec(v),ikon(i));b.setAttribute('aria-label',l);return b});
{const e=$('evIsi'),g=document.createElement('div');e.innerHTML=karo_('isi','isi')+'<span><b></b><small></small></span>';e.querySelector('b').textContent=METIN.evIsi;g.className='sayi';g.append(evIsiD[0],document.createElement('output'),evIsiD[1]);e.append(g)}
const evIsiYaz=()=>{const H=PETEK().map(c=>c.hedef),a=Math.min(...H),b=Math.max(...H);yazi($('evIsi').querySelector('output'),METIN.derece(evIsi()));yazi($('evIsi').querySelector('small'),METIN.evIsiAlt(a,b));evIsiD.forEach((d,i)=>nit(d,'aria-disabled',String(a===b&&a===ISI[i])))};
const geriAl=()=>{const o=sahneO;if(!o)return;const icte=document.activeElement===$('geriAl');sahneO=null;for(const[c,a]of o.L){if(o.isi){c.hedef=a;continue}c.acik=a;if(c.hal)c.hal[+gunduz]=a}secili();guncelle();bildir(METIN.geriAlindi);if(icte)odakVer($('sahneler').firstChild)};
for(const k in TEK){const b=dugme('',()=>sahneSec(k),karo_(TEK[k].i(1),k)+'<span><b></b><small></small></span>');b.dataset.s=k;$('sahneler').append(b)}$('geriAl').onclick=geriAl;$('geriAl').textContent=METIN.geriAl;
// Dikkat bolumu tum evde en ustte, odada o odanin esyalarindan sonra
const uyariYer=o=>{const u=$('uyari'),s=o&&document.querySelector(`section[data-o='${o}']`);if(s){if(s.nextElementSibling!==u)s.after(u)}else if(u.previousElementSibling)$('evB').prepend(u)};
// riskli esyalar: icinde bulunulan odanin satiri zaten listede, burada oteki odalar. Durum varsa suresini soyleyen cumle ondan gelir
let durumU=[];const uyariE=new Map();
const uyariYaz=()=>{const L=$('uyariL'),liste=CZ.filter(c=>riskli(c)&&!(kip==='ic'&&c.oda===oda));let kayip=false;
 for(const[c,e]of uyariE)if(!liste.includes(c)){kayip||=e.contains(document.activeElement);e.remove();uyariE.delete(c)}
 for(const c of liste){let e=uyariE.get(c);if(!e){e=document.createElement('li');const g=dugme('git',v=>{odaya(c.oda,v);odakVer(tuval)},karo_('unlem','risk')+'<div><span></span><small></small></div>'),k=dugme('ikincil',()=>cevir(c));k.textContent=c.tur==='kilit'?METIN.kilitle:c.tur==='buz'?METIN.kapatKapak:METIN.kapat;k.setAttribute('aria-label',METIN.isle(adi(c),k.textContent));e.append(g,k);g.querySelector('small').textContent=odaAdi(c.oda);uyariE.set(c,e);L.append(e)}
  const m=durumU.find(u=>u.id===c.oda+'/'+c.ad)?.metin||METIN.risk[c.tur](adi(c));yazi(e.querySelector('span'),m);nit(e.firstChild,'aria-label',METIN.odayaGit(m,odaAdi(c.oda)))}
 $('uyari').hidden=!liste.length;if(kayip)odakVer(L.querySelector('.ikincil')||(kip==='ic'?document.querySelector('section.secili .odaB'):document.querySelector('.odaB')))};
{let bilinen=null;Durum.dinle(({uyarilar})=>{durumU=uyarilar;uyariYaz();const yeni=bilinen&&uyarilar.find(u=>!bilinen.has(u.id));bilinen=new Set(uyarilar.map(u=>u.id));if(yeni)bildir(yeni.metin)})}
const gunYaz=()=>{{const g=$('gun'),c=g.querySelector('.cam');g.innerHTML=ikon(gunduz?'ay':'gunes');g.append(gunduz?METIN.geceGor:METIN.gunduzGor);if(c)g.append(c)}ormanM.map=gunduz?oD:oG;gokM.color.set(gunduz?'#9cc4dd':'#0b1424').multiply(new T.Color(gunduz?'#a8b0a4':'#ffffff'));ormanM.color.set(gunduz?'#a8b0a4':'#ffffff')};$('gun').onclick=()=>{sahneBirak();gorunum(!gunduz);secili();guncelle()};gunYaz();
// isaretci
const isin=new T.Raycaster(),fare=new T.Vector2(),yerD=new T.Plane(new T.Vector3(0,1,0),0),pv=new T.Vector3(),pw=new T.Vector3();
const vurus=e=>{fare.set(e.offsetX/W*2-1,1-e.offsetY/H_*2);isin.setFromCamera(fare,cam);const R=isin.ray,y=R.intersectPlane(yerD,pv)?.clone();let m=y?y.distanceTo(R.origin):1e9,d=null;for(const b of duvarK)if(R.intersectBox(b,pw)){const k=pw.distanceTo(R.origin);if(k<m){m=k;d=pw.clone()}}for(const q of KAPI)if(q.c.k<.5&&R.intersectBox(q.kutu,pw)){const k=pw.distanceTo(R.origin);if(k<m){m=k;d=pw.clone()}}return{R,m,yer:d?null:y,p:d||y}};
const evK=[[-1.2,-.4,10.2,8.82,4.2],[10,3.6,14.26,8.9,3.9]].map(([a,b,c,d,h])=>new T.Box3(new T.Vector3(a,-.4,b),new T.Vector3(c,h,d))),evde=v=>evK.some(b=>v.R.intersectsBox(b)); // catili evin kendisi
const ustOda=p=>{if(!p)return null;let e=null,m=.9;for(const o of ODA){if(o.yol)continue;const[x,z,w,d]=o.r,u=Math.hypot(Math.max(x-p.x,0,p.x-x-w),Math.max(z-p.z,0,p.z-z-d));if(u<m){m=u;e=o.ad}}return e};
const isaret=new T.Mesh(new T.RingGeometry(.1,.14,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:cssRenk('--isik'),transparent:true,opacity:0,depthWrite:false}));scene.add(isaret);
let uzer=null;
const czBul=v=>{let e=null,m=1e9;for(const c of CZ)if(burada(c))for(const s of[c.vur,c.vur2])if(s&&v.R.intersectsSphere(s)){const k=s.center.distanceTo(v.R.origin);if(k<v.m+.35&&k<m){m=k;e=c}}return e};
let bas_=null;tuval.addEventListener('pointerdown',e=>{bas_={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now()};if(kip==='ic')tuval.setPointerCapture(e.pointerId)});
tuval.addEventListener('pointermove',e=>{if(kip==='ic'){if(bas_){const k=cam.fov/57/H_;ben.yaw+=(e.clientX-bas_.x)*k;ben.pitch=T.MathUtils.clamp(ben.pitch+(e.clientY-bas_.y)*k,-1.25,1.1);ben.don=false;ben.son=null;bas_.x=e.clientX;bas_.y=e.clientY}else{const v=vurus(e),c=czBul(v);for(const q of CZ)q.nokta.classList.toggle('uz',q===c);tuval.style.cursor=c||v.yer?'pointer':'grab'}}else if(kip==='ust'&&!bas_&&e.pointerType==='mouse'){const w=vurus(e);uzer=mod==='dis'&&evde(w)?null:ustOda(w.p);tuval.style.cursor=uzer||(mod==='dis'&&evde(w))?'pointer':'grab'}});
tuval.addEventListener('pointerleave',()=>uzer=null);tuval.addEventListener('pointercancel',()=>bas_=null);
tuval.addEventListener('pointerup',e=>{const b=bas_;bas_=null;if(!b||Math.hypot(e.clientX-b.x0,e.clientY-b.y0)>7||performance.now()-b.t>600)return;const v=vurus(e);
 if(kip==='ust'){const o=ustOda(v.p);if(mod==='dis'){if(o!=='Bahce'){if(evde(v))modSec('ev')}else if(evde(v))modSec('ev');else odaya(o)}else if(o)odaya(o);return}if(kip!=='ic')return;
 const l=czBul(v);if(l){cevir(l);return}
 if(v.yer){ben.yol=yolBul(Gi,ben.x,ben.z,v.yer.x,v.yer.z).slice(1);ben.don=false;ben.son=null;const s=ben.yol.at(-1);if(s){isaret.position.set(s[0],.03,s[1]);isaret.material.opacity=.9;if(az){[ben.x,ben.z]=s;ben.yol=[]}}}});
const tus=new Set();addEventListener('keydown',e=>{if(kip==='ic'&&e.key==='Escape')yukari();if(document.activeElement===tuval&&/^(Arrow|Key[WASD])/.test(e.code)){tus.add(e.code);e.preventDefault()}});addEventListener('keyup',e=>tus.delete(e.code));addEventListener('blur',()=>tus.clear());

