// Ortak parcalar: her biri bir kez yazilir, butun sayfalar buradan alir
import fs from 'node:fs';import{createHash}from'node:crypto';import{ADRES,DEPO,YOL,METIN}from'./metin.mjs';
const simgeKod=fs.readFileSync(new URL('../ev/11-a-simge.js',import.meta.url),'utf8');
export const ikon=new Function(simgeKod+';return ikon')(),karo=new Function(simgeKod+';return karo_')();
export const kac=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
// logo: evin uc catisi ve isigi yanan kapisi
export const LOGO='<svg viewBox="0 0 44 26" aria-hidden="true"><path d="M1 25V14.500L9.500 7l4.600 4L22 2.500l7.900 8.500L34.500 8 43 15v10z"/><path d="M19 25v-9h6v9z" fill="#F5B335"/></svg>';
// {dil, sayfa} -> o sayfadan kokteki dosyaya giden yol
// surum kodu: dosya degisince adresi de degisir, tarayici eski kopyayi yeni sayfayla karistirmaz
export const surum=f=>'?v='+createHash('sha256').update(fs.readFileSync('varlik/'+f)).digest('hex').slice(0,8);
export const yolcu=(dil,sayfa)=>{const kok=dil==='en'?'../':'';return{kok,git:(s,d=dil)=>kok+YOL[d][s],v:f=>kok+'varlik/'+f+surum(f)}};
export const resim=(y,ad,alt,{g,b,genis='100vw',boy=[],sinif='',ilk=false}={})=>`<img src="${y.v('resim/'+ad+'.webp')}"${boy.length?` srcset="${boy.map(w=>`${y.v('resim/'+ad+'-'+w+'.webp')} ${w}w`).join(', ')}, ${y.v('resim/'+ad+'.webp')} ${g}w" sizes="${genis}"`:''} width="${g}" height="${b}" alt="${kac(alt)}"${sinif&&` class="${sinif}"`}${ilk?' fetchpriority="high"':' loading="lazy" decoding="async"'}>`;
export const dugme=(yazi,git,tur='birincil',ek='')=>`<a class="${tur}" href="${git}"${ek&&' '+ek}>${yazi}</a>`;
const menuL=(m,y,sayfa)=>['ana','ev','set','yaz'].map(s=>`<li><a href="${y.git(s)}"${s===sayfa?' aria-current="page"':''}>${m[s]}</a></li>`).join('');
export const serit=(dil,sayfa,y)=>{const m=METIN[dil].ortak,o=dil==='tr'?'en':'tr',D=d=>d===dil?`<span aria-current="true" lang="${d}">${d.toUpperCase()}</span>`:`<a href="${y.git(sayfa,d)}" hreflang="${d}" lang="${d}" data-dil="${d}" aria-label="${m.digerDil}">${d.toUpperCase()}</a>`;
 return`<a class="atla" href="#icerik">${m.atla}</a>
<header class="serit"><div class="kap">
<a class="marka" href="${y.git('ana')}">${LOGO}Hane</a>
<nav class="menu" id="menu" aria-label="${m.menu}"><ul>${menuL(m,y,sayfa)}</ul></nav>
<div class="dil" role="group" aria-label="${m.dil}">${D('tr')}${D('en')}</div>
<button class="hamburger" type="button" aria-expanded="false" aria-controls="menu" aria-label="${m.menuAc}" data-ac="${m.menuAc}" data-kapat="${m.menuKapat}"><i></i></button>
</div></header>`};
export const dip=(dil,sayfa,y)=>{const m=METIN[dil].ortak;return`<footer class="dip koyu"><div class="izgara">
<div class="dip-tanit"><a class="marka" href="${y.git('ana')}">${LOGO}Hane</a><p>${m.tanit}</p></div>
<nav aria-label="${m.altMenu}"><ul>${menuL(m,y,sayfa)}<li><a href="${DEPO}">${m.depo}</a></li></ul></nav>
<div class="dip-kaynak"><h2>${m.kaynak}</h2><p>${m.kaynakNe}</p><p><a href="${DEPO}/blob/main/KAYNAKLAR.md">${m.kaynakLink}</a></p></div>
<p class="dip-son">${m.son}</p>
</div></footer>`};
const ld=(dil,sayfa,m)=>{const u=ADRES+YOL[dil][sayfa].replace(/index\.html$/,''),site={'@type':'WebSite','@id':ADRES+'#site',name:'Hane',url:ADRES,inLanguage:['tr','en']},say={'@type':sayfa==='yaz'?'ContactPage':'WebPage',name:m.baslik,description:m.tanim,url:u,inLanguage:dil,isPartOf:{'@id':ADRES+'#site'}},G=[site,say];
 if(sayfa==='ev')G.push({'@type':'WebApplication',name:'Hane',url:u,description:m.tanim,applicationCategory:'LifestyleApplication',operatingSystem:'Web',browserRequirements:'WebGL 2',inLanguage:dil,image:ADRES+'varlik/resim/paylasim-'+dil+'.jpg',isAccessibleForFree:true});
 if(sayfa!=='ana'){G.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Hane',item:ADRES+YOL[dil].ana.replace(/index\.html$/,'')},{'@type':'ListItem',position:2,name:METIN[dil].ortak[sayfa],item:u}]});
  if(sayfa==='set')G.push({'@type':'FAQPage',mainEntity:m.soru.map(([s,c])=>({'@type':'Question',name:s,acceptedAnswer:{'@type':'Answer',text:c}}))})}
 return JSON.stringify({'@context':'https://schema.org','@graph':G}).replace(/</g,'\\u003c')};
export const bas=(dil,sayfa,y,ek='')=>{const m=METIN[dil][sayfa],u=d=>ADRES+YOL[d][sayfa].replace(/index\.html$/,''),R=ADRES+'varlik/resim/paylasim-'+dil+'.jpg',yok=sayfa==='yok';return`<!doctype html>
<html lang="${dil}">
<head>
<meta charset="utf-8">
${yok?`<base href="/hane/${dil==='en'?'en/':''}">
${dil==='tr'?`<script>if(/\\/en\\//.test(location.pathname))location.replace('/hane/en/404.html')</script>
`:''}`:''}<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${m.baslik}</title>
<meta name="description" content="${kac(m.tanim)}">
${yok?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${u(dil)}">
<link rel="alternate" hreflang="tr" href="${u('tr')}"><link rel="alternate" hreflang="en" href="${u('en')}"><link rel="alternate" hreflang="x-default" href="${u('tr')}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Hane"><meta property="og:locale" content="${dil==='tr'?'tr_TR':'en_US'}">
<meta property="og:title" content="${kac(m.baslik)}"><meta property="og:description" content="${kac(m.tanim)}"><meta property="og:url" content="${u(dil)}">
<meta property="og:image" content="${R}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${kac(METIN[dil].ana.kapak)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${ld(dil,sayfa,m)}</script>`}
<meta name="theme-color" content="#F2F4F3">
<link rel="icon" href="${y.v('simge.svg')}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@600;700&family=Figtree:wght@400;500;600&display=swap">
<link rel="stylesheet" href="${y.v('site.css')}">
${ek}</head>
`};
