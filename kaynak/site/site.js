// Butun sayfalarin ortak davranislari: menu, dil, oda listesi, aksam cizgisi, set hesabi, form, 404 lambasi
(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)],kok=document.documentElement,az=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---- telefonda menu ----
const h=$('.hamburger'),menu=$('#menu');
if(h){const yap=(ac,odak)=>{kok.classList.toggle('menu-acik',ac);h.setAttribute('aria-expanded',String(ac));h.setAttribute('aria-label',ac?h.dataset.kapat:h.dataset.ac);for(const e of $$('main,.dip'))e.inert=ac;if(odak)(ac?$('a',menu):h).focus()};
 h.onclick=e=>yap(h.getAttribute('aria-expanded')!=='true',!e.detail);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&kok.classList.contains('menu-acik'))yap(false,true)});
 matchMedia('(min-width:768px)').addEventListener('change',()=>yap(false));addEventListener('pageshow',()=>yap(false));
 menu.addEventListener('click',e=>{if(e.target.closest('a'))yap(false)})}
// ---- dil: ayni sayfanin oteki dildeki hali, ayni yerden acilir ----
for(const a of $$('a[data-dil]'))a.addEventListener('click',()=>{try{localStorage.setItem('hane-dil',a.dataset.dil);sessionStorage.setItem('hane-yer',JSON.stringify([a.pathname,scrollY]))}catch{}a.href=a.href.split(/[?#]/)[0]+location.search+location.hash});
try{const[y,s]=JSON.parse(sessionStorage.getItem('hane-yer')||'[]');sessionStorage.removeItem('hane-yer');if(y===location.pathname&&s)scrollTo({top:s,behavior:'instant'})}catch{}
// ---- oda oda gez ----
const gez=$('.gez-ic');
if(gez){const L=$$('.gez-liste li',gez),R=$$('.gez-resim img',gez),ac=i=>{L.forEach((l,k)=>{l.classList.toggle('secili',k===i);$('h3 button',l).setAttribute('aria-expanded',String(k===i))});R.forEach((r,k)=>{if(k===i)r.loading='eager';r.classList.toggle('secili',k===i)})};
 L.forEach((l,i)=>$('h3 button',l).onclick=()=>ac(i));
 // odaya gir: yukaridaki ev acilir ve o odaya girilir
 for(const a of $$('a[data-gir]',gez))a.addEventListener('click',e=>{e.preventDefault();$('#ev').scrollIntoView({behavior:az?'auto':'smooth',block:'start'});if(window.hazir)window.hane.odaya(a.dataset.gir);else{history.replaceState(null,'',a.hash);window.evBasla?.()}})}
// ---- gunduz ve aksam ----
for(const g of $$('.gun-aksam')){const i=$('input',g),yaz=()=>g.style.setProperty('--yer',i.value+'%');i.oninput=yaz;yaz()}
// ---- set hesabi ----
const hesap=$('#hesap');
if(hesap){const S=JSON.parse(hesap.dataset.sinir),n={};const yaz=()=>{const{oda,islak,priz}=n,P={merkez:1,termostat:oda+(islak>0?1:0),ampul:oda*2+islak,priz,sensor:islak*1+1};let t=0;for(const k in P){t+=P[k];$('[data-sonuc='+k+']').textContent=P[k]}$('[data-sonuc=toplam]').textContent=t;
  $('#hesapYaz').href=$('#hesapYaz').href.split('?')[0]+'?set='+Object.values(P).join('-')};
 for(const s of $$('.sayi',hesap)){const k=s.dataset.k,[a,b,v]=S[k],[eksi,arti]=$$('button',s),o=$('output',s);const koy=x=>{n[k]=Math.min(b,Math.max(a,x));o.textContent=n[k];eksi.setAttribute('aria-disabled',String(n[k]===a));arti.setAttribute('aria-disabled',String(n[k]===b))};koy(v);eksi.onclick=()=>{koy(n[k]-1);yaz()};arti.onclick=()=>{koy(n[k]+1);yaz()}}yaz()}
// ---- iletisim formu: gonderim yok, yalniz dogrulama ve sonuc ----
const form=$('#yazForm');
if(form){const M=JSON.parse(form.dataset.metin),A=$$('input,select,textarea',form),kural={ad:v=>v.trim().length>=2,eposta:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),konu:v=>!!v,mesaj:v=>v.trim().length>=10};let denendi=false;
 const bak=a=>{const v=a.value,iyi=kural[a.name](v),y=$('#'+a.id+'-hata');y.textContent=iyi?'':v.trim()?M[a.name][1]:M[a.name][0];a.setAttribute('aria-invalid',String(!iyi));return iyi};
 for(const a of A){a.addEventListener('blur',()=>{if(denendi||a.value.trim())bak(a)});a.addEventListener('input',()=>{if(a.getAttribute('aria-invalid')==='true')bak(a)})}
 const set=/^(\d+)-(\d+)-(\d+)-(\d+)-(\d+)$/.exec(new URLSearchParams(location.search).get('set')||'');if(set){form.elements.konu.value='set';form.elements.mesaj.value=M.setMetin.replace(/\$(\d)/g,(_,i)=>set[i])}
 form.addEventListener('submit',e=>{e.preventDefault();denendi=true;const kotu=A.filter(a=>!bak(a));if(kotu.length){kotu[0].focus();return}
  const o=$('#oldu');$('h2',o).textContent=M.oldu.replace('$ad',form.elements.ad.value.trim().split(/\s+/)[0]);form.hidden=true;o.hidden=false;o.focus()});
 $('#yeniden').onclick=()=>{form.reset();denendi=false;for(const a of A){a.removeAttribute('aria-invalid');$('#'+a.id+'-hata').textContent=''}$('#oldu').hidden=true;form.hidden=false;form.elements.ad.focus()}}
// ---- 404: lambayi yak ----
const lam=$('#lamba404');if(lam)lam.onclick=()=>{const y=$('.kayip').classList.toggle('isikli');lam.setAttribute('aria-pressed',String(y));lam.textContent=y?lam.dataset.kapat:lam.dataset.ac};
})();
