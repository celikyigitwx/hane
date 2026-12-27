// Sayfalarin govdesi. Yazilar metin.mjs, ortak parcalar parca.mjs icinde
import{METIN}from'./metin.mjs';import{ikon,karo,kac,resim,dugme}from'./parca.mjs';
const setResim=(y,alt,ilk)=>`<picture class="set-tanit-resim"><source media="(max-width:1099px)" srcset="${y.v('resim/set-600.webp')} 600w, ${y.v('resim/set.webp')} 1200w" sizes="100vw" width="1200" height="800">${resim(y,'set-genis',alt,{g:2200,b:920,boy:[1440],ilk})}</picture>`;
const baslik=(h,p)=>`<div class="bolum-bas"><h2>${h}</h2><p>${p}</p></div>`;
const kapak=(y,m)=>{const s=ad=>y.v('resim/ev-'+ad+'.webp');return`<picture id="kapak"><source media="(max-width:599px)" srcset="${s('dik-gece')}" width="780" height="860"><source media="(max-width:899px)" srcset="${s('yatay-gece')}" width="1536" height="900"><img src="${s('uzak-gece')}" width="1600" height="890" alt="${kac(m.kapak)}" fetchpriority="high"></picture>
<script>try{if(/[?&]gunduz/.test(location.search)||JSON.parse(localStorage.getItem('hane-durum')).gunduz)for(const e of document.querySelectorAll('#kapak>*')){const a=e.srcset?'srcset':'src';e[a]=e[a].replace('-gece','-gunduz')}}catch{}</script>`};
export const ev=(dil,y,evHtml)=>{const m=METIN[dil].ev;return`<main id="icerik">
${evHtml.replace('<!--KAPAK-->',()=>kapak(y,METIN[dil].ana)+`
<div id="tanit"><h1>${m.h1}</h1><p>${m.alt}</p><button class="birincil" id="evAc" type="button">${m.ac}</button></div>`)}
</main>`};
export const ana=(dil,y)=>{const m=METIN[dil].ana,g=m.gez,a=m.aksam,h=m.haber;return`<main id="icerik">
<section class="giris koyu"><picture><source media="(max-width:767px)" srcset="${y.v('resim/tanitim-dik.webp')}" width="780" height="1100">${resim(y,'tanitim',m.kapak,{g:2000,b:1040,boy:[1440],ilk:true})}</picture>
<div class="kap giris-yazi"><h1>${m.h1}</h1><p>${m.alt}</p><div class="dugmeler">${dugme(m.ac,y.git('ev'))}${dugme(m.set2,y.git('set'),'ikincil')}</div></div></section>
<section class="bolum gez" aria-labelledby="gezH"><div class="izgara"><div class="bolum-bas"><h2 id="gezH">${g.h}</h2><p>${g.p}</p></div></div>
<div class="izgara gez-ic"><div class="gez-resim perde">${g.odalar.map((o,i)=>resim(y,'oda-'+o[1].replace('oda-',''),o[4],{g:1224,b:816,boy:[640],genis:'(max-width:899px) 100vw, 808px',sinif:i?'':'secili'})).join('')}</div>
<ul class="gez-liste">${g.odalar.map((o,i)=>`<li${i?'':' class="secili"'}><h3><button type="button" aria-expanded="${!i}" aria-controls="gez-${o[1]}">${o[2]}${ikon('ok')}</button></h3><div class="gez-ac" id="gez-${o[1]}"><div><p>${o[3]}</p><a class="birincil" href="${y.git('ev')}#${o[1]}">${g.gir}</a></div></div></li>`).join('')}</ul></div></section>
<section class="bolum" style="padding-top:0" aria-labelledby="aksamH"><div class="izgara"><div class="bolum-bas"><h2 id="aksamH">${a.h}</h2><p>${a.p}</p></div></div>
<div class="gun-aksam">${resim(y,'aksam',a.altA,{g:1632,b:800,boy:[816],genis:'(max-width:899px) 100vw, 1224px'})}${resim(y,'gunduz',a.altG,{g:1632,b:800,boy:[816],genis:'(max-width:899px) 100vw, 1224px',sinif:'gunduz'})}<input type="range" min="0" max="100" value="52" aria-label="${a.kaydir}"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span>${a.gunduz}</span><span>${a.aksam}</span></div></section>
<section class="haber koyu" aria-labelledby="haberH"><div class="izgara"><div class="haber-yazi bolum"><h2 id="haberH">${h.h}</h2><p>${h.p}</p><ul>${h.L.map(([i,ad,ne])=>`<li>${karo(i,'risk')}<strong>${ad}</strong><span>${ne}</span></li>`).join('')}</ul></div>
<div class="resim">${resim(y,'uyari',h.resim,{g:1400,b:1000,boy:[700],genis:'(max-width:899px) 100vw, 62vw'})}</div></div></section>
<section class="set-tanit" aria-labelledby="setH">${setResim(y,METIN[dil].set.resim)}<div class="izgara"><div class="set-tanit-yazi bolum"><h2 id="setH">${m.set.h}</h2><p>${m.set.p}</p><div class="dugmeler">${dugme(m.set.git,y.git('set'))}${dugme(m.set.hesap,y.git('set')+'#hesap','ikincil')}</div></div></div></section>
</main>`};
const sayac=(k,ad,ne,m)=>`<div class="hesap-satir"><div><p id="h-${k}"><strong>${ad}</strong></p><p>${ne}</p></div><div class="sayi" data-k="${k}" role="group" aria-labelledby="h-${k}"><button type="button" aria-label="${m.azalt}">${ikon('eksi')}</button><output aria-live="polite"></output><button type="button" aria-label="${m.artir}">${ikon('arti')}</button></div></div>`;
export const set=(dil,y)=>{const m=METIN[dil].set,P=m.parca;return`<main id="icerik">
<section class="set-tanit">${setResim(y,m.resim,true)}<div class="izgara"><div class="set-tanit-yazi"><h1>${m.h1}</h1><p>${m.alt}</p><div class="dugmeler">${dugme(m.hesapla,'#hesap')}${dugme(m.yaz,y.git('yaz'),'ikincil')}</div></div></div></section>
<section class="bolum"><div class="izgara">${baslik(m.parcaH,m.parcaP)}</div>
<div class="izgara parcalar">${P.map(([k,ad,ne,gor,o],i)=>`<article class="parca"><div class="resim">${resim(y,'parca-'+k,ad,{g:[1424,1140][i]||816,b:i<2?800:600,boy:[[712,570][i]||408],genis:i<2?'(max-width:899px) 100vw, 712px':'(max-width:599px) 100vw, 400px'})}</div><h3>${ad}</h3><p>${ne}</p><a href="${y.git('ev')}${o&&'#'+o}">${gor}</a></article>`).join('')}</div></section>
<section class="bolum hesap koyu" id="hesap" data-sinir='{"oda":[1,8,4],"islak":[1,4,1],"priz":[0,12,3]}'><div class="izgara"><div class="hesap-sor"><h2>${m.hesapH}</h2><p>${m.hesapP}</p><form onsubmit="return false">${sayac('oda',m.oda,m.odaN,m)}${sayac('islak',m.islak,m.islakN,m)}${sayac('priz',m.priz,m.prizN,m)}</form></div>
<div class="hesap-sonuc" aria-live="polite"><h3>${m.sonuc}</h3><dl>${P.map(([k,ad])=>`<div><dt>${ad}</dt><dd data-sonuc="${k}"></dd></div>`).join('')}<div class="toplam"><dt>${m.toplam}</dt><dd data-sonuc="toplam"></dd></div></dl>${dugme(m.gonder,y.git('yaz'),'birincil','id="hesapYaz"')}</div></div></section>
<section class="bolum kurulum"><div class="izgara"><div class="bolum-bas"><h2>${m.kurH}</h2></div><ol>${m.kur.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div></section>
<section class="bolum sorular"><div class="izgara"><div class="bolum-bas"><h2>${m.soruH}</h2></div><div class="sorular-liste">${m.soru.map(([s,c])=>`<details><summary>${s}${ikon('ok')}</summary><p>${c}</p></details>`).join('')}</div></div></section>
</main>`};
export const yaz=(dil,y)=>{const m=METIN[dil].yaz,alan=(ad,yazi,ic,genis='',ek='')=>`<div class="alan${genis&&' genis'}"><label for="${ad}">${yazi}</label>${ic}${ek}<span class="hata-yazi" id="${ad}-hata" aria-live="polite"></span></div>`,b=ad=>`id="${ad}" name="${ad}" aria-describedby="${ad}-hata" required`;return`<main id="icerik">
<section class="bolum yaz"><div class="izgara"><div class="yaz-form"><h1>${m.h1}</h1><p>${m.alt}</p>
<form id="yazForm" novalidate data-metin="${kac(JSON.stringify({...m.hata,setMetin:m.setMetin,oldu:m.oldu}))}">
${alan('ad',m.ad,`<input ${b('ad')} type="text" autocomplete="given-name">`)}
${alan('eposta',m.eposta,`<input ${b('eposta')} type="email" autocomplete="email" inputmode="email">`)}
${alan('konu',m.konu,`<select ${b('konu')}><option value="">${m.sec}</option>${m.konular.map(([v,a])=>`<option value="${v}">${a}</option>`).join('')}</select>`,'e')}
${alan('mesaj',m.mesaj,`<textarea ${b('mesaj')} rows="5"></textarea>`,'e',`<small>${m.mesajN}</small>`)}
<p class="not">${m.not}</p><button class="birincil" type="submit">${m.gonder}</button></form>
<div class="oldu koyu" id="oldu" role="status" tabindex="-1" hidden><h2></h2><p>${m.olduP}</p><button class="ikincil" id="yeniden" type="button">${m.yeniden}</button></div></div>
<aside class="yaz-yan"><div class="resim">${resim(y,'giris',m.resim,{g:784,b:980,genis:'(max-width:899px) 100vw, 392px'})}</div><h2>${m.yanH}</h2><p>${m.yanP}</p><a href="${y.git('ev')}">${m.yanGit}</a></aside></div></section>
</main>`};
export const yok=(dil,y)=>{const m=METIN[dil].yok;return`<main id="icerik"><section class="kayip koyu">${resim(y,'kapi-karanlik','',{g:1600,b:1000,ilk:true})}${resim(y,'kapi-isikli','',{g:1600,b:1000,sinif:'acik'})}
<div class="kap kayip-yazi"><h1>${m.h1}</h1><p>${m.alt}</p><div class="dugmeler">${dugme(m.ana,y.git('ana'))}<button class="ikincil" id="lamba404" type="button" aria-pressed="false" data-ac="${m.ac}" data-kapat="${m.kapat}">${m.ac}</button></div></div></section></main>`};
