// node arac/resim.mjs <ham klasor> : evden cekilen ham resimleri sitenin kullandigi boylara indirir (sharp gerekir)
import sharp from 'sharp';import fs from 'node:fs';import path from 'node:path';
const H=process.argv[2],C=path.join(import.meta.dirname,'../varlik/resim');fs.mkdirSync(C,{recursive:true});
// ad: [ham dosya, tam genislik, kucuk genislik, kalite]
const L={tanitim:[,2000,1440],'tanitim-dik':[,780],'ev-uzak-gece':[,1600],'ev-uzak-gunduz':[,1600],'ev-yatay-gece':[,1536],'ev-yatay-gunduz':[,1536],'ev-dik-gece':[,780],'ev-dik-gunduz':[,780],aksam:[,1632,816],gunduz:[,1632,816],uyari:[,1400,700],giris:[,784],'kapi-isikli':[,1600],'kapi-karanlik':[,1600],'set-genis':[,2200,1440],set:[,1200,600],
 'oda-salon':['oda-salon-gunduz',1224,640],'oda-mutfak':['oda-mutfak-gunduz',1224,640],'oda-1':['oda-1-gunduz',1224,640],'oda-2':['oda-2-gunduz',1224,640],'oda-banyo':['oda-banyo-gece',1224,640],'oda-bahce':['oda-bahce-gunduz',1224,640],'parca-merkez':[,1424,712],'parca-termostat':[,1140,570],'parca-priz':[,816,408],'parca-ampul':[,816,408],'parca-sensor':[,816,408]};
await Promise.all(Object.entries(L).map(async([ad,[ham=ad,g,k]])=>{const f=path.join(H,ham+'.webp');fs.copyFileSync(f,path.join(C,ad+'.webp'));if(k)await sharp(f).resize(k).webp({quality:80,effort:6}).toFile(path.join(C,`${ad}-${k}.webp`))}));
for(const d of['tr','en'])fs.copyFileSync(path.join(H,`paylasim-${d}.jpg`),path.join(C,`paylasim-${d}.jpg`));
console.log(fs.readdirSync(C).length+' resim,',Math.round(fs.readdirSync(C).reduce((a,f)=>a+fs.statSync(path.join(C,f)).size,0)/1024)+' KB');
