// ---- simgeler: iki katman. k1 arkada yari saydam govde, k2 onde net parca (Apple'in Liquid Glass simge dili). ok, arti, eksi, ay: Phosphor (MIT), oteki cizimler bu projenin ----
const ciz=(d,w)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,yol=d=>`<path d="${d}" fill-rule="evenodd"/>`,kare4=(x,y,w,h,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`,daire=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const AMPUL=yol('M214 102a86 86 0 0 1-33 67.800A26 26 0 0 0 171 190v2a10 10 0 0 1-10 10H95a10 10 0 0 1-10-10v-2a26 26 0 0 0-10-20.200A86 86 0 1 1 214 102z'),
 KILIT=yol('M70 100h116a28 28 0 0 1 28 28v76a28 28 0 0 1-28 28H70a28 28 0 0 1-28-28v-76a28 28 0 0 1 28-28zM128 136a18 18 0 0 0-9 33.600V190a9 9 0 0 0 18 0v-20.400A18 18 0 0 0 128 136z'),
 MUSLUK=yol('M30 92h98a78 78 0 0 1 78 78v6a10 10 0 0 1-10 10h-38a10 10 0 0 1-10-10v-6a20 20 0 0 0-20-20H30a10 10 0 0 1-10-10v-38a10 10 0 0 1 10-10z'),VANA=ciz('M84 88V54M52 46h64',22),
 KUVET=yol('M26 124h204v18a66 66 0 0 1-66 66H92a66 66 0 0 1-66-66z'),AGIZ=ciz('M22 124h212',22)+ciz('M54 120V62a27 27 0 0 1 53-8',18)+ciz('M84 212v16M172 212v16',18);
const IKON={lamba:[AMPUL,'<g class="tel">'+ciz('M98 108l30 26 30-26M128 136v58',16)+'</g>'+ciz('M96 228h64',22)],
 musluk:[MUSLUK,VANA],musluk1:[MUSLUK,VANA+yol('M177 200c11 14 17 23 17 32a17 17 0 0 1-34 0c0-9 6-18 17-32z')],
 kuvet:[KUVET,AGIZ],kuvet1:[KUVET+daire(136,88,13)+daire(176,72,17)+daire(204,100,10),AGIZ],
 alev:[yol('M103 66C100 98 48 110 48 162a80 74 0 0 0 160 0C208 98 150 82 145 20C120 42 115 76 123 106C111 98 105 84 103 66Z'),yol('M130 138c-22 20-38 36-38 58a37 36 0 0 0 74 0c0-20-16-32-36-58z')],
 buz:[kare4(56,20,144,216,30),ciz('M56 98h144',14)+ciz('M88 50v22M88 124v44',18)],
 kilit:[ciz('M84 104V76a44 44 0 0 1 88 0v28',24),KILIT],kilitA:[ciz('M84 104V68a44 44 0 0 1 84-19',24),KILIT],
 kapi:[kare4(58,22,140,212,20),daire(164,132,14)+ciz('M30 234h196',18)],
 kapiA:[kare4(58,22,140,212,20),yol('M72 40l70-22a14 14 0 0 1 18 13v202a14 14 0 0 1-18 13l-70-22a14 14 0 0 1-10-13V53a14 14 0 0 1 10-13zM132 116a13 13 0 1 0 0 26a13 13 0 0 0 0-26z')],
 isi:[yol('M128 16a38 38 0 0 1 38 38v92a60 60 0 1 1-76 0V54a38 38 0 0 1 38-38z'),daire(128,190,33)+ciz('M128 190V86',20)],
 ekran:[kare4(18,42,220,146,28),yol('M112 84.500a7 7 0 0 1 10.700-6l42 30.500a7 7 0 0 1 0 12l-42 30.500a7 7 0 0 1-10.700-6z')+ciz('M88 220h80',20)],
 pc:[kare4(22,30,212,154,26),yol('M22 142h212v16a26 26 0 0 1-26 26H48a26 26 0 0 1-26-26z')+ciz('M128 186v34M84 222h88',20)],
 simsek:['',yol('M151 14 44 134a12 12 0 0 0 4.500 19l54 21.500L93 236a11 11 0 0 0 19 9.500l106-121a12 12 0 0 0-4.500-19L159 84l11-61a11 11 0 0 0-19-9z')],
 sarj:[kare4(30,22,128,212,28),yol('M106 58 60 128a7 7 0 0 0 6 11h24l-7 52a6 6 0 0 0 11 4l41-68a7 7 0 0 0-6-11h-23l7-54a6 6 0 0 0-7-4z')+ciz('M160 128h10a16 16 0 0 1 16 16v38a19 19 0 0 0 38 0V96l-26-26',17)],
 camasir:[kare4(34,20,188,216,32),`<circle cx="128" cy="148" r="47" fill="none" stroke="currentColor" stroke-width="20"/>`+ciz('M72 62h34',18)+daire(180,62,12)],
 caydanlik:[yol('M78 92h92l24 110a26 26 0 0 1-25 32H79a26 26 0 0 1-25-32z')+ciz('M66 116 32 98',22),ciz('M70 90h108',20)+daire(124,56,16)+ciz('M192 116h8a28 28 0 0 1 28 28v14a32 32 0 0 1-20 30',18)],
 jakuzi:[yol('M26 136h204v72a22 22 0 0 1-22 22H48a22 22 0 0 1-22-22z'),daire(88,42,25)+yol('M40 124c0-28 20-46 48-46s48 18 48 46z')+ciz('M20 136h216',24)+ciz('M174 30c-17 18 17 36 0 58M216 30c-17 18 17 36 0 58',18)+ciz('M80 172v30M128 172v30M176 172v30',16)],
 panjur:[kare4(38,40,180,190,20),ciz('M34 40h188',30)+ciz('M62 80h132M62 108h132',16)+ciz('M128 136v82M50 178h156',14)],panjur0:[kare4(38,40,180,190,20),ciz('M34 40h188',30)+ciz('M66 82h124M66 114h124M66 146h124M66 178h124M66 210h124',16)],
 fis:[yol('M62 92h132v38a66 66 0 0 1-132 0z')+ciz('M128 196v38',24),ciz('M50 92h156',24)+ciz('M98 88V32M158 88V32',24)],
 guc:['',ciz('M128 28v92',28)+ciz('M76 66a86 86 0 1 0 104 0',28)],
 unlem:['',yol('M128 26a22 22 0 0 1 19 11l92 161a22 22 0 0 1-19 33H36a22 22 0 0 1-19-33l92-161a22 22 0 0 1 19-11zM128 88a13 13 0 0 0-13 13v48a13 13 0 0 0 26 0v-48a13 13 0 0 0-13-13zM128 176a15 15 0 1 0 0 30a15 15 0 0 0 0-30z')],
 kalkan:[yol('M128 16c30 22 60 32 86 34a10 10 0 0 1 10 10v62c0 64-44 102-92 121a12 12 0 0 1-8 0c-48-19-92-57-92-121V60a10 10 0 0 1 10-10c26-2 56-12 86-34z'),ciz('M88 128l28 28 54-56',24)],
 gunes:[ciz('M128 20v14M128 222v14M20 128h14M222 128h14M52 52l10 10M194 194l10 10M52 204l10-10M194 62l10-10',20),daire(128,128,56)],
 ay:['','<path d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"/>'],ok:['','<path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"/>'],arti:['','<path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"/>'],eksi:['','<path d="M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z"/>']};
const TUR={tv:'ekran',ocak:'alev',isitici:'caydanlik'},ikonu=c=>c.tur==='kilit'?c.acik?'kilit':'kilitA':c.tur==='kapi'?c.acik?'kapiA':'kapi':c.tur==='panjur'?c.acik?'panjur':'panjur0':(TUR[c.tur]||c.tur)+(c.acik&&/^(musluk|kuvet)$/.test(c.tur)?1:'');
const ikon=ad=>{const[a,b]=IKON[ad];return`<svg viewBox="0 0 256 256" aria-hidden="true">${a&&`<g class="k1">${a}</g>`}<g class="k2">${b}</g></svg>`};
// pencerede simge, renkli cam bir karonun icinde durur. Rengi esyanin turu verir (stil.css, data-r), yalniz acikken gorunur
const karo_=(ad,tur)=>`<i class="karo" data-r="${tur}">${ikon(ad)}</i>`;
