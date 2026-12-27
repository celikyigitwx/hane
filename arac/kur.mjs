// node arac/kur.mjs : kaynak/ icindeki parcalardan siteyi kurar. Sayfalar kok klasore ve en/ altina, ortak dosyalar varlik/ icine yazilir
import fs from 'node:fs';import path from 'node:path';import{build}from'esbuild';
import{ADRES,DEPO,YOL,METIN}from'../kaynak/site/metin.mjs';import{yolcu,surum,bas,serit,dip,LOGO}from'../kaynak/site/parca.mjs';import*as S from'../kaynak/site/sayfalar.mjs';
process.chdir(path.join(import.meta.dirname,'..'));const o=f=>fs.readFileSync(f,'utf8'),yaz=(f,s)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)};
// ---- ev: numarali parcalar sirayla birlesir, Three.js ile tek dosya olur. ev-yalin.js ayni kodun 3B'siz hali ----
const ham=fs.readdirSync('kaynak/ev').filter(f=>/^\d\d-.*\.js$/.test(f)).sort().map(f=>o('kaynak/ev/'+f)).join('\n').replace('/*MANIFEST*/',()=>o('kaynak/ev/manifest.json')).replace('/*EV*/',()=>o('kaynak/ev/plan.json'));
const adlar=[],yalin=ham.replace(/^import\s+(?:\*\s+as\s+(\w+)|\{([^}]*)\})\s+from\s+['"][^'"]+['"];?/gm,(_,a,b)=>{adlar.push(...(a?[a]:b.split(',').map(x=>x.trim().split(/\s+as\s+/).pop())));return''});
const paket=(kod,cikti)=>build({stdin:{contents:kod,resolveDir:process.cwd(),loader:'js',sourcefile:'ev.js'},bundle:true,minify:true,format:'iife',target:'es2022',outfile:cikti,legalComments:'none',banner:{js:'/* Hane. Kaynak: '+DEPO+' . Three.js 0.170, MIT */'},logLevel:'warning'});
const css=(L,c)=>build({stdin:{contents:L.map(o).join('\n'),loader:'css'},minify:true,target:['chrome111','safari16.4','firefox115'],outfile:c,logLevel:'warning'});
await Promise.all([paket(ham,'varlik/ev.js'),paket('const EVSIZ=true,'+adlar.map(a=>a+'=window.evsizVekil()').join(',')+';\n'+yalin,'varlik/ev-yalin.js'),css(['kaynak/site/ortak.css','kaynak/site/sayfa.css'],'varlik/site.css'),css(['kaynak/ev/stil.css'],'varlik/ev.css'),
 build({entryPoints:['kaynak/site/site.js'],minify:true,outfile:'varlik/site.js',logLevel:'warning'}),build({entryPoints:['kaynak/ev/acilis.js'],minify:true,outfile:'varlik/acilis.js',logLevel:'warning'}),...['tr','en'].map(d=>build({entryPoints:[`kaynak/ev/metin-${d}.js`],minify:true,charset:'utf8',outfile:`varlik/metin-${d}.js`,logLevel:'warning'}))]);
yaz('varlik/simge.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -19 64 64"><rect x="-10" y="-19" width="64" height="64" rx="14" fill="#F2F4F3"/>'+LOGO.replace(/<\/?svg[^>]*>/g,'')+'</svg>\n');
// ---- sayfalar ----
for(const dil of['tr','en']){globalThis.window={};(0,eval)(o(`kaynak/ev/metin-${dil}.js`));const E=window.METIN;
 for(const sayfa of['ana','ev','set','yaz','yok']){const y=yolcu(dil,sayfa);let g,ek='',son=`<script src="${y.v('site.js')}" defer></script>`;
  if(sayfa==='ev'){const ev=o('kaynak/ev/govde.html').replace('{sahneAd}',E.panel).replace(/ data-m="(\w+)"([^>]*)>/g,(_,k,a)=>a+'>'+E[k]).replace(/ data-ma="(\w+)"/g,(_,k)=>` aria-label="${E[k]}"`);g=S.ev(dil,y,ev);ek=`<link rel="stylesheet" href="${y.v('ev.css')}">\n`;g=g.replace('</main>',()=>`<script>window.KOK='${y.kok}';window.SURUM=${JSON.stringify(Object.fromEntries(['cam.js','ev.js','ev-yalin.js'].map(f=>[f,surum(f)])))}</script><script src="${y.v('metin-'+dil+'.js')}"></script><script src="${y.v('acilis.js')}"></script>\n</main>`)}else g=S[sayfa](dil,y);
  // ev eskiden ana sayfadaydi: eski oda adresleri yeni yerine gider
  if(sayfa==='ana')ek=`<script>if(/^#(salon|mutfak|oda-1|oda-2|banyo|antre|bahce|park)$/.test(location.hash)||/[?&](hal|gunduz)\\b/.test(location.search))location.replace('${y.git('ev').split('/').pop()}'+location.search+location.hash)</script>\n`;
  yaz(YOL[dil][sayfa],bas(dil,sayfa,y,ek)+`<body>\n${serit(dil,sayfa,y)}\n${g}\n${dip(dil,sayfa,y)}\n${son}\n</body>\n</html>\n`)}}
// ---- arama motorlari ve yapay zeka aramalari ----
const tam=(d,s)=>ADRES+YOL[d][s].replace(/index\.html$/,''),L=['ana','ev','set','yaz'];
yaz('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+['tr','en'].flatMap(d=>L.map(s=>`<url><loc>${tam(d,s)}</loc>${['tr','en'].map(q=>`<xhtml:link rel="alternate" hreflang="${q}" href="${tam(q,s)}"/>`).join('')}</url>`)).join('\n')+'\n</urlset>\n');
yaz('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${ADRES}sitemap.xml\n`);
yaz('llms.txt',`# Hane\n\n> ${METIN.tr.ana.tanim} ${METIN.tr.ortak.son}\n\n## Sayfalar\n\n${L.map(s=>`- [${METIN.tr[s].baslik}](${tam('tr',s)}): ${METIN.tr[s].tanim}`).join('\n')}\n\n## English\n\n${L.map(s=>`- [${METIN.en[s].baslik}](${tam('en',s)}): ${METIN.en[s].tanim}`).join('\n')}\n\n## Sorular\n\n${METIN.tr.set.soru.map(([s,c])=>`- ${s} ${c}`).join('\n')}\n\n## Kod\n\n- [GitHub](${DEPO})\n- [Kaynaklar ve lisanslar](${DEPO}/blob/main/KAYNAKLAR.md)\n`);
console.log('kuruldu',fs.readdirSync('varlik').filter(f=>/\.(js|css)$/.test(f)).map(f=>f+' '+Math.round(fs.statSync('varlik/'+f).size/1024)+'K').join(', '));
