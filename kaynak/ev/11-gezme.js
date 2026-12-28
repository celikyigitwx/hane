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
const secili=()=>{for(const b of $('odalar').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.o===oda);const ic=kip!=='ust';$('odalar').hidden=!ic;$('etler').hidden=$('modlar').hidden=ic;$('panel').dataset.mod=mod;kadranSec(!ic);for(const b of $('modlar').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.mod===mod);olcekYaz();baslikYaz();document.body.classList.toggle('acik',gunduz);if(typeof Cam!=='undefined')Cam.sec();$('panel').classList.toggle('ic',ic&&!!oda);$('panel').classList.toggle('ust',!ic||!oda);$('panel').dataset.oda=ic&&oda||'';uyariYer(ic&&oda);for(const s of document.querySelectorAll('section[data-o]'))s.classList.toggle('secili',s.dataset.o===oda);const b=$('odalar').querySelector('[aria-pressed=true]');if(b&&$('odalar').scrollWidth>$('odalar').clientWidth)$('odalar').scrollLeft=b.offsetLeft-120;uyariYaz()};
const isikYaz=()=>guncelle();
const ipucu=(t,s)=>{$('ipucu').textContent=t;$('ipucu').style.opacity=1;clearTimeout(ipucu.t);if(s)ipucu.t=setTimeout(()=>$('ipucu').style.opacity=0,s)};
const q0=new T.Quaternion(),eu=new T.Euler(0,0,0,'YXZ');
const ucur=(p,q,fov,bit)=>{gecis={t:0,p0:cam.position.clone(),q0:cam.quaternion.clone(),f0:cam.fov,p,q,fov,bit};if(az)gecis.t=1};
const odaya=(ad,e)=>{const icerden=$('panel').contains(document.activeElement);if(icerden||e){$('panel').scrollTop=0;if(scrollY)scrollTo({top:0,behavior:az?'auto':'smooth'})}
 const[x,z,hx,hy,hz]=BAK[ad],[yw,pt]=aciBul(x,z,hx,hy,hz);
 if(kip==='ic'){adresGit(ad);const Y=yolBul(Gi,ben.x,ben.z,x,z);if(!Y.length&&!az){kip='gecis';catiKal=true;oda=ad;const s=nokta(yakin(Gi,x,z));Object.assign(ben,{x:s[0],z:s[1],yaw:yw,pitch:pt,yol:[],son:null});ucur(new T.Vector3(ben.x,GOZ,ben.z),new T.Quaternion().setFromEuler(eu.set(pt,yw,0)),fovIc(),()=>kip='ic');secili();isikYaz();return}ben.yol=Y.slice(1);ben.son=[yw,pt];ben.don=true;if(az){[ben.x,ben.z]=[x,z];ben.yaw=yw;ben.pitch=pt;ben.yol=[];ben.son=null}return}
 if(kip!=='ust')return;girisBit();adresGit(ad);if(!icerden||e?.detail)odakVer(tuval);ustPos=cam.position.clone();kip='gecis';catiKal=ad==='Bahce';oda=ad;kontrol.enabled=false;const s=nokta(yakin(Gi,x,z));Object.assign(ben,{x:s[0],z:s[1],yaw:yw,pitch:pt,yol:[],son:null});
 ucur(new T.Vector3(ben.x,GOZ,ben.z),new T.Quaternion().setFromEuler(eu.set(pt,yw,0)),fovIc(),()=>{kip='ic';cevre.visible=true;ipucu(parmak()?METIN.gezDokun:METIN.gez,7000);if(odakYok())odakVer(tuval)});secili();isikYaz()};
const adresGit=ad=>{if(typeof Adres!=='undefined')Adres.git(ad)};
const odaSec=()=>ipucu(mod==='dis'?(parmak()?METIN.disSecDokun:METIN.disSec):parmak()?METIN.odaSecDokun:METIN.odaSec);
const yukari=()=>{if(kip!=='ic')return;adresGit(null);const once=oda,pen=$('panel').contains(document.activeElement);kip='gecis';catiKal=once==='Bahce'&&mod==='dis';oda=null;cevre.visible=false;const m=new T.Matrix4().lookAt(ustPos,merkez,cam.up);ucur(ustPos.clone(),new T.Quaternion().setFromRotationMatrix(m),24,()=>{kip='ust';kontrol.enabled=true;odaSec();secili();isikYaz();boyut();if(odakYok())odakVer(document.querySelector(pen?`section[data-o='${once}'] .odaB`:`.et[data-o='${once}']`))})};
for(const o of ODALAR){const b=dugme('',e=>odaya(o,e));b.textContent=odaAdi(o);b.dataset.o=o;$('odalar').append(b);const p=dugme('et',e=>odaya(o,e),'<i></i><b></b><span></span>');p.dataset.o=o;p.querySelector('b').textContent=odaAdi(o);$('etler').append(p)}
// evin ustunde ne gosterilsin: oda bilgisi, isiklar, sicaklik, enerji, guvenlik
const MODLAR=['dis','ev','isik','isi','enerji','guven'],PIN={dis:c=>/^(Kapı kilidi|Veranda lambası|Araç şarjı|Jakuzi|Bahçe ışıkları)$/.test(c.ad),ev:c=>/^(Lambader|Televizyon|Masa lambası|Sağ gece lambası|Tavan lambası|Antre lambası|Banyo lambası|Kapı kilidi|Araç şarjı|Jakuzi)$/.test(c.ad),isik:c=>c.tur==='lamba',isi:()=>false,enerji:c=>/^(tv|pc|ocak|isitici|camasir|sarj|jakuzi)$/.test(c.tur),guven:c=>/^(musluk|kuvet|ocak|buz|kilit)$/.test(c.tur)};
for(const m of MODLAR){const b=dugme('',()=>modSec(m));b.dataset.mod=m;b.textContent=METIN.mod[m];$('modlar').append(b)}
const modSec=m=>{const once=mod;mod=m;girisBit();if((once==='dis')!==(m==='dis'))don(m==='dis');if(once!==m)kOda=null;$('panel').scrollTop=0;secili();guncelle();m==='dis'?odaSec():ipucu(METIN.modNe[m],5000)};
// telefonda ve tablette yer dar: isik ve guvenlikte yalniz simgeler, oteki gorunumlerde yalniz oda etiketleri
const dar=()=>W<700||H_<540,pinli=c=>PIN[mod](c)&&(!dar()||/^(isik|guven|dis)$/.test(mod)),etiketli=o=>mod==='dis'?o==='Bahce':dar()?!/^(isik|guven)$/.test(mod):mod==='isi'?!!isiOf(o):mod!=='guven'||CZ.some(c=>c.oda===o&&PIN.guven(c));
const olcekYaz=()=>{const e=$('olcek'),a=METIN.olcek[mod];e.hidden=kip!=='ust'||!a;if(!a)return;e.style.setProperty('--renkler',(mod==='isi'?ISIR:ENR).map(q=>q[1]).join(','));e.firstElementChild.textContent=a[0];e.lastElementChild.textContent=a[1]};
{const b=document.createElement('button');b.textContent=METIN.tumEv;b.onclick=yukari;$('odalar').prepend(b)}
tuval.setAttribute('aria-label',METIN.sahne);odaSec();
{const once=yonet.onProgress;yonet.onProgress=(u,a,b)=>{once?.(u,a,b);$('yuk')?.style.setProperty('--oran',a/b);window.yukOran=a/b}}
const bildir=t=>ipucu(t,4500);
const burada=c=>(c.oda===oda&&!c.dis)||c.oda2===oda;
const cevir=c=>{sahneBirak();c.oto=false;if(c.bas)c.bas(c);else c.acik=!c.acik;guncelle()};
const ISI=[17,30];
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
 yazi($('oIsi'),METIN.derece(Math.round(P.reduce((a,c)=>a+c.simdi,0)/P.length)));yazi($('oIsik'),METIN.isikKisa(n));yazi($('oKapi'),K.acik?METIN.kapali:METIN.kapiAcik);$('oKapi').classList.toggle('riskli',!K.acik);yazi($('oEnerji'),METIN.kw(W_));baslikYaz();uyariYaz();sahneYaz();kadranYaz()};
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
const sahneSec=(ad,yer)=>{const L=CZ.filter(c=>TEK[ad].s(c)&&(!yer||c.oda===yer)),n=L.filter(c=>c.acik).length;if(!n&&!TEK[ad].cift)return;girisBit();sahneO={metin:yer?METIN.odaOldu[ad+(n?'':'Ac')](odaAdi(yer)):METIN.tekOldu[ad+(n?'':'Ac')],L:L.map(c=>[c,c.acik])};for(const c of L){c.oto=false;c.acik=!n;if(c.hal)c.hal[+gunduz]=c.acik}secili();guncelle();bildir(sahneO.metin)};
// ev sicakligi: butun petekler ayni dereceye gelir. Ust uste basislar tek adim sayilir, geri al odalarin eski derecelerini getirir
const PETEK=()=>CZ.filter(c=>c.tur==='isi'),evIsi=()=>{const P=PETEK();return Math.round(P.reduce((a,c)=>a+c.hedef,0)/P.length)};
const evIsiSec=v=>{const P=PETEK(),n=T.MathUtils.clamp(evIsi()+v,...ISI);if(P.every(c=>c.hedef===n))return;girisBit();sahneO={isi:true,metin:METIN.tekOldu.isi(n),L:sahneO?.isi?sahneO.L:P.map(c=>[c,c.hedef])};for(const c of P)c.hedef=n;guncelle();bildir(sahneO.metin)};
const evIsiD=[[-1,'eksi',METIN.evIsiDus],[1,'arti',METIN.evIsiArt]].map(([v,i,l])=>{const b=dugme('',()=>evIsiSec(v),ikon(i));b.setAttribute('aria-label',l);return b});
{const e=$('evIsi'),g=document.createElement('div');e.innerHTML=karo_('isi','isi')+'<span><b></b><small></small></span>';e.querySelector('b').textContent=METIN.evIsi;g.className='sayi';g.append(evIsiD[0],document.createElement('output'),evIsiD[1]);e.append(g)}
const evIsiYaz=()=>{const H=PETEK().map(c=>c.hedef),a=Math.min(...H),b=Math.max(...H);yazi($('evIsi').querySelector('output'),METIN.derece(evIsi()));yazi($('evIsi').querySelector('small'),METIN.evIsiAlt(a,b));evIsiD.forEach((d,i)=>nit(d,'aria-disabled',String(a===b&&a===ISI[i])))};
const geriAl=()=>{const o=sahneO;if(!o)return;const icte=document.activeElement===$('geriAl');const kadranda=document.activeElement===$('kGeri');sahneO=null;for(const[c,a,p]of o.L){if(o.isi){c.hedef=a;continue}c.acik=a;if(p)c.p=p;if(c.hal)c.hal[+gunduz]=a}secili();guncelle();bildir(METIN.geriAlindi);if(icte)odakVer($('sahneler').firstChild);if(kadranda)odakVer($('kGuc'))};
for(const k in TEK){const b=dugme('',()=>sahneSec(k),karo_(TEK[k].i(1),k)+'<span><b></b><small></small></span>');b.dataset.s=k;$('sahneler').append(b)}$('geriAl').onclick=geriAl;$('geriAl').textContent=METIN.geriAl;
// ---- yuvarlak kontrol: isik, sicaklik, enerji ve guvenlikte pencerenin yerini alir. Isikta parlaklik, sicaklikta derece ayarlar; enerji ve guvenlikte yalniz gosterge ----
// yay altta 60 derece acik: 120 dereceden baslar, saat yonunde 300 derece doner
const KD=/^(isik|isi|enerji|guven)$/,AYAR=/^(isik|isi)$/,kUc=a=>[150+134*Math.cos(a*PI/180),150+134*Math.sin(a*PI/180)].map(n=>n.toFixed(2)).join(' '),kSon={d:'',mod:''};let kOda=null;
for(const y of $('kSurgu').querySelectorAll('path'))y.setAttribute('d',`M${kUc(120)}A134 134 0 1 1 ${kUc(60)}`);
const kEsya=(f,o=kOda)=>CZ.filter(c=>f(c)&&(!o||c.oda===o)),lambaMi=c=>c.tur==='lamba',isiMi=c=>c.tur==='isi',guvenMi=c=>/^(musluk|kuvet|ocak|buz|kilit)$/.test(c.tur),kOrt=(L,a)=>L.reduce((t,c)=>t+c[a],0)/L.length;
const azami=c=>c.tur==='isi'?(ISI[1]-ISI[0])*70:c.tur==='buz'?120:WATT[c.tur]||0;
// bir yerin (null: tum ev) kadranda gorunen hali: k doluluk 0-1, v ayar degeri
const kHal=o=>{if(mod==='isik'){const L=kEsya(lambaMi,o),A=L.filter(c=>c.acik),v=A.length?Math.round(kOrt(A,'p')*100):0;return{k:v/100,v,n:A.length,yazi:v?METIN.yuzde(v):METIN.tekAlt.isikYok,alt:METIN.kadran.isik,ust:METIN.isik(A.length),renk:cssRenk('--isik'),guc:METIN.tekAd.isik(A.length),yanik:v>0}}
 if(mod==='isi'){const L=kEsya(isiMi,o),v=Math.round(kOrt(L,'hedef')),n=L.some(c=>c.hedef>ISI[0]);return{k:(v-ISI[0])/(ISI[1]-ISI[0]),v,yazi:METIN.derece(v),alt:n?METIN.kadran.isi:METIN.kadran.isiYok,ust:METIN.kadran.simdi(METIN.derece(kOrt(L,'simdi').toFixed(1).replace('.',METIN.ondalik))),renk:'#'+karis(ISIR,v).getHexString(),guc:METIN.kadran.isiGuc(n),yanik:n}}
 if(mod==='enerji'){const L=kEsya(()=>true,o),w=L.reduce((t,c)=>t+wattOf(c),0),k=Math.min(1,w/L.reduce((t,c)=>t+azami(c),0)),n=L.filter(c=>ALET.test(c.tur)&&c.acik).length;return{k,yazi:METIN.kw(w),alt:METIN.harcama,ust:METIN.tekAlt.alet(n),renk:'#'+karis(ENR,k).getHexString(),guc:METIN.tekAd.alet(),yanik:n>0,yok:!n}}
 const L=kEsya(guvenMi,null),r=L.filter(riskli).length,q=L.find(c=>c.tur==='kilit');return{k:1-r/L.length,yazi:q.acik?METIN.kapali:METIN.kapiAcik,alt:METIN.kapi,ust:r?METIN.uyariVar(r):METIN.yolunda,renk:r?'#FF7A6E':'#46C78A',guc:METIN.kadran.kilitGuc(q.acik),yanik:true,ikon:q.acik?'kilit':'kilitA'}};
const kadranSec=ust=>{const a=ust&&KD.test(mod),e=$('kOda');$('panel').classList.toggle('kd',a);$('kadranB').hidden=!a;if(!a||kSon.mod===mod)return;kSon.mod=mod;yazi($('kBas'),METIN.mod[mod]);e.replaceChildren();e.dataset.mod=mod;e.setAttribute('aria-label',mod==='guven'?METIN.kadran.esya:METIN.kadran.nerede);
 const s=$('kSurgu'),ay=AYAR.test(mod);for(const[k,v]of Object.entries({role:ay?'slider':'meter',tabindex:ay?'0':null,'aria-valuemin':mod==='isi'?ISI[0]:0,'aria-valuemax':mod==='isi'?ISI[1]:100}))v===null?s.removeAttribute(k):s.setAttribute(k,v);
 const ekle=(ad,fn,veri)=>{const b=dugme('',fn,'<b></b><small></small>');b.firstChild.textContent=ad;b.veri=veri;e.append(b)};
 if(mod==='guven')for(const c of CZ.filter(guvenMi))ekle(c.ad==='Musluk'?METIN.uyari.mutfakMuslugu:adi(c),()=>cevir(c),c);
 else{const f=mod==='isik'?lambaMi:mod==='isi'?isiMi:()=>true;for(const o of[null,...ODALAR.filter(o=>CZ.some(c=>c.oda===o&&f(c)))])ekle(o?odaAdi(o):METIN.tumEv,()=>{kOda=o;kadranYaz()},o)}};
const kadranYaz=()=>{if($('kadranB').hidden)return;const h=kHal(kOda),s=$('kSurgu'),a=120+300*h.k,yer=kOda?odaAdi(kOda):METIN.tumEv,e=$('kadran');
 e.style.setProperty('--k',h.renk);e.style.setProperty('--kf',h.k.toFixed(3));e.dataset.yanik=String(h.yanik);s.querySelector('.dolu').style.strokeDasharray=(h.k*100).toFixed(2)+' 200';s.querySelector('.dolu').style.opacity=h.k?1:0;const p=kUc(a).split(' '),t=s.querySelector('.topuz');t.setAttribute('cx',p[0]);t.setAttribute('cy',p[1]);t.style.display=AYAR.test(mod)?'':'none';
 yazi($('kAlt'),mod==='guven'?h.ust:yer+' · '+h.ust);yazi($('kYazi').firstChild,h.yazi);yazi($('kYazi').lastChild,h.alt);nit(s,'aria-label',METIN.mod[mod]+', '+yer);nit(s,'aria-valuenow',String(h.v??Math.round(h.k*100)));nit(s,'aria-valuetext',mod==='guven'?h.ust:h.yazi);
 const g=$('kGuc'),i=h.ikon||'guc';if(!g.firstChild)g.innerHTML=ikon(i),g.dataset.i=i;simge(g,i);nit(g,'aria-label',h.guc);nit(g,'title',h.guc);nit(g,'aria-disabled',String(!!h.yok));$('kGeri').hidden=!sahneO;
 for(const b of $('kOda').children){const q=b.veri;if(mod==='guven'){yazi(b.lastChild,durumu(q));nit(b,'aria-label',adi(q)+': '+durumu(q));b.classList.toggle('riskli',riskli(q))}else{yazi(b.lastChild,mod==='isi'?METIN.derece(Math.round(kOrt(kEsya(isiMi,q),'hedef'))):kHal(q).yazi);nit(b,'aria-pressed',String(q===kOda))}}};
// ust uste ayarlar tek adim sayilir: geri al, ilk dokunustan onceki hali getirir
const kAyar=v=>{const im='kd'+mod+kOda,isi=mod==='isi',L=kEsya(isi?isiMi:lambaMi);if(sahneO?.im!==im)sahneO={im,isi,L:L.map(c=>isi?[c,c.hedef]:[c,c.acik,c.p])};
 if(isi){v=T.MathUtils.clamp(Math.round(v),...ISI);for(const c of L)c.hedef=v;sahneO.metin=kOda?METIN.odaOldu.isi(odaAdi(kOda),v):METIN.tekOldu.isi(v)}
 else{v=T.MathUtils.clamp(Math.round(v/5)*5,0,100);const Y=sahneO.L.some(q=>q[1]);for(const[c,a,p]of sahneO.L)if(a||!Y){c.acik=v>0;c.p=v?v/100:p;c.hal[+gunduz]=c.acik}sahneO.metin=METIN.parlakOldu(v)}kadranYaz()};
{const s=$('kSurgu'),t=s.querySelector('.tut');let son=null;const oku=e=>{const r=s.getBoundingClientRect(),q=((Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/PI-120)%360+360)%360;let k=q<=300?q/300:q>330?0:1;if(son!==null&&Math.abs(k-son)>.5)k=son>.5?1:0;son=k;kAyar(mod==='isi'?ISI[0]+k*(ISI[1]-ISI[0]):k*100)};
 t.addEventListener('pointerdown',e=>{if(!AYAR.test(mod)||e.button)return;t.setPointerCapture(e.pointerId);son=null;s.classList.add('cekiyor');oku(e)});t.addEventListener('pointermove',e=>son!==null&&oku(e));
 for(const o of['pointerup','pointercancel'])t.addEventListener(o,()=>{if(son===null)return;son=null;s.classList.remove('cekiyor');guncelle()});t.addEventListener('touchstart',e=>AYAR.test(mod)&&e.preventDefault(),{passive:false});
 s.addEventListener('keydown',e=>{if(!AYAR.test(mod))return;const b=mod==='isi'?1:5,v=kHal(kOda).v,y={ArrowUp:v+b,ArrowRight:v+b,ArrowDown:v-b,ArrowLeft:v-b,PageUp:v+b*4,PageDown:v-b*4,Home:0,End:100}[e.key];if(y===undefined)return;e.preventDefault();kAyar(y);guncelle()});
 $('kGuc').onclick=()=>{if(mod==='guven')return cevir(CZ.find(c=>c.tur==='kilit'));if(mod==='isi'){const n=kHal(kOda).yanik,L=kEsya(isiMi);sahneO={isi:true,metin:METIN.kadran.isiOldu(!n),L:L.map(c=>[c,c.hedef])};for(const c of L)if(n){if(c.hedef>ISI[0])c.eski=c.hedef;c.hedef=ISI[0]}else c.hedef=c.eski||21;return guncelle()}sahneSec(mod==='isik'?'isik':'alet',kOda)};$('kGeri').onclick=geriAl}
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
const evK=[[-1.2,-.4,10.2,8.82,5.6],[10,3.6,14.26,8.9,4.4]].map(([a,b,c,d,h])=>new T.Box3(new T.Vector3(a,-.4,b),new T.Vector3(c,h,d))),evde=v=>evK.some(b=>v.R.intersectsBox(b)); // catili evin kendisi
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

