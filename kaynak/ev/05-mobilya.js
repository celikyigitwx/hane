import {Reflector} from 'three/addons/objects/Reflector.js';
// ---- mobilya: elle yapilanlar (kanepe, koltuk, masa, sandalye, yatak 06'da) ----
// kulpsuz dolap: koyu govde, ustte 3 cm parmak boslugu, 3 mm derz. govH: evye altinda alcak govde
const dolap=(cx,cz,r,w,d,h,n,y0=.08,m=M.ada,govH=h)=>{const g=grup(cx,cz,r);if(y0)kutu(-w/2,0,-d/2,w,y0,d-.07,M.koyu,1,false,g);kutu(-w/2,y0,-d/2,w,govH-y0,d-.022,M.koyu,1.1,true,g);for(let i=0;i<n;i++){const a=w/n;yum(-w/2+i*a+.0015,y0,d/2-.02,a-.003,h-y0-.03,.02,m,.002,g)}return g};
const KR=(TARZ==='a'?['#26282a','#EDEBE6','#D9D3C6','#8d8a84','#c8ab85','#44474b']:TARZ==='b'?['#26282a','#8F4A1A','#D9D3C6','#55585c','#A9773F','#101113']:['#0F4236','#C98A2B','#E6DAC2','#3a2c22','#7a5a3c','#EDE6D6']).map(c=>duz(c,{roughness:.75,envMapIntensity:.25})),kr=rnd(33);
// kitap sirasi: x boyunca (dik=true ise z boyunca), farkli boy, kalinlik ve renk
const kitap=(x,y,z,L,dik=false,der=.16)=>{let c=0;while(c<L){const k=.016+kr()*.024,h=.17+kr()*.09,d=der-kr()*.03,m=KR[kr()*6|0];if(c+k>L)break;dik?kutu(x-d/2,y,z+c,d,h,k,m,1):kutu(x+c,y,z-d/2,k,h,d,m,1);c+=k+.0015}};
const raf=(x,y,z,w,d)=>yum(x,y-.03,z,w,.03,d,M.mese,.003);
const kase=(x,y,z,r,h,m)=>donel([[0,0],[r*.7,0],[r*.92,h*.35],[r,h],[r-.006,h],[r*.86,h*.4],[r*.6,.014],[0,.012]],m,x,y,z);
const kupa=(x,y,z,m)=>{donel([[0,0],[.036,0],[.04,.09],[.036,.09],[.033,.01],[0,.01]],m,x,y,z);ekle(new T.TorusGeometry(.024,.005,8,20),m,x+.045,y+.047,z)};
const vazo=(x,y,z,s,m)=>donel([[0,0],[.05,0],[.085,.07],[.08,.15],[.03,.23],[.026,.29],[.032,.3],[.024,.3],[.02,.24],[0,.2]].map(p=>[p[0]*s,p[1]*s]),m,x,y,z);
const tvK=duz('#08090a',{roughness:.6,envMapIntensity:.15});
kay=-.4;
// salon: duvara asili tv unitesi, uc duz cekmece, alti bos
{const g=grup(2.7,.212,0);kutu(-1.18,.25,-.2,2.36,.27,.37,M.koyu,1,false,g);for(const x of[-1.2,1.182])kutu(x,.22,-.2,.018,.31,.4,M.mese,1,true,g);yum(-1.2,.515,-.2,2.4,.018,.4,M.mese,.003,g);kutu(-1.2,.22,-.2,2.4,.018,.4,M.mese,1,false,g);for(let i=0;i<3;i++)kutu(-1.18+i*.7875,.242,.175,.784,.245,.02,M.mese,1.1,false,g);kutu(-.77,.7,-.1,1.54,.88,.028,tvK,1,false,g);kutu(-.35,.9,-.2,.7,.4,.11,M.koyu,1,false,g);yum(-.45,.533,-.02,.9,.05,.085,M.koyu,.012,g)}
kitap(1.62,.533,.2,.2);kase(3.55,.533,.2,.12,.07,M.pas);
// televizyondaki film karesi: gun batiminda col
const kamDoku=(()=>{const c=document.createElement('canvas');c.width=960;c.height=540;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,360);[[0,'#1b2a4e'],[.45,'#a2466b'],[.8,'#f08a4b'],[1,'#ffd08a']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,960,540);const s=x.createRadialGradient(620,300,10,620,300,190);s.addColorStop(0,'#fff3cf');s.addColorStop(.25,'rgba(255,220,150,.9)');s.addColorStop(1,'rgba(255,170,90,0)');x.fillStyle=s;x.fillRect(0,0,960,540);[['#8a3f4d',318,34,.006,1],['#6b2c3c',360,46,.0045,3],['#41192b',415,52,.0036,5],['#1e0d1b',478,40,.005,2]].forEach(([f,y,h,k,o])=>{x.fillStyle=f;x.beginPath();x.moveTo(0,540);for(let i=0;i<=960;i+=8)x.lineTo(i,y-h*Math.sin(i*k+o)-h*.35*Math.sin(i*k*2.7+o*2));x.lineTo(960,540);x.fill()});x.fillStyle='#000';x.fillRect(0,0,960,46);x.fillRect(0,494,960,46);return new T.CanvasTexture(c)})();kamDoku.colorSpace=T.SRGBColorSpace;
const pcC=document.createElement('canvas');pcC.width=512;pcC.height=300;{const x=pcC.getContext('2d');x.fillStyle='#0F3D33';x.fillRect(0,0,512,300);x.fillStyle='#FBF5E9';x.fillRect(330,0,182,300);x.fillStyle='#E9A24B';x.beginPath();x.moveTo(60,190);x.lineTo(165,120);x.lineTo(270,190);x.lineTo(270,250);x.lineTo(60,250);x.fill();x.fillStyle='#F4EBDC';x.font='700 40px sans-serif';x.fillText('Hane',40,62);x.fillStyle='#1F3A2C';for(let i=0;i<5;i++)x.fillRect(350,40+i*48,i%2?90:130,12)}const pcD=new T.CanvasTexture(pcC);pcD.colorSpace=T.SRGBColorSpace;
const pcM=new T.MeshStandardMaterial({color:'#0a0f12',emissive:'#ffffff',emissiveMap:pcD,emissiveIntensity:0,roughness:.2});
const ekranM=new T.MeshStandardMaterial({emissive:'#ffffff',emissiveMap:kamDoku,emissiveIntensity:0,color:'#000',roughness:1,envMapIntensity:0});ekranM.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=totalEmissiveRadiance+vec3(.0055,.007,.008)*(.55+.9*smoothstep(.25,.95,vEmissiveMapUv.y*.6+vEmissiveMapUv.x*.4));\n#include <opaque_fragment>')};canli(ekle(new T.PlaneGeometry(1.5,.845),ekranM,2.7,1.13,.142)).castShadow=false;
kay=0;yum(8.0,0,7.1,.85,.03,.6,M.ekose,.013);
kay=-.4;
// sehpa ustu: kitap ve kupa (tabla yuksekligi 06'daki sehpaya gore)
{const k1=TARZ==='a'?M.mermer:TARZ==='b'?M.siyah:M.fayansA,q=(x,z,r,h,m)=>{donel([[0,0],[r*.9,0],[r*.9,h-.035],[r-.006,h-.035],[r,h-.03],[r,h-.005],[r-.005,h],[0,h]],m,x,0,z,undefined,64)};q(2.5,2.05,.43,.435,k1);q(3.14,2.41,.27,.37,M.koyu)}
kay=-.35;
{mer(1.33,.722,5.6,1.84,.03,.9,TARZ==='b'?M.mese:M.mermer);kutu(1.36,.7,5.63,1.78,.022,.84,M.koyu,1);for(const x of[1.72,2.74])yum(x,0,5.75,.05,.7,.6,M.koyu,.004)}
kay=-.4;yum(2.4,.437,2.02,.25,.024,.18,KR[0],.003);yum(2.415,.461,2.03,.21,.02,.15,KR[2],.003);kupa(3.07,.372,2.4,M.pas);
// salon ve mutfak raflari
raf(1.8,1.43,4.46,1.7,.24);kitap(1.9,1.43,4.59,.42);kitap(2.95,1.43,4.59,.24);
kay=-.6;raf(1.4,1.5,4.82,1.6,.22);for(let i=0;i<4;i++)donel([[0,0],[.06,0],[.105,.016],[.1,.018],[.055,.006],[0,.006]],M.emaye,1.62,1.5+i*.011,4.94);kupa(1.86,1.5,4.94,M.pas);kupa(1.99,1.5,4.93,M.emaye);kase(2.3,1.5,4.94,.09,.075,M.koyu);vazo(2.85,1.5,4.94,.75,M.ada);
kay=-.8;
// mutfak: duz dolap, damarli tas tezgah, gomme evye, ankastre ocak
dolap(.3,5.99,PI/2,.84,.6,.86,2);dolap(.3,7.355,PI/2,.87,.6,.86,2);dolap(1.02,8.12,PI,.84,.6,.86,1);dolap(1.8,8.12,PI,.72,.6,.86,2,.08,M.ada,.68);dolap(2.78,8.12,PI,1.24,.6,.86,2);kutu(0,0,7.79,.6,.86,.63,M.koyu,1);kutu(4.2,0,7.82,.018,2.59,.6,M.ada,1);
dolap(.3,6.665,PI/2,.51,.6,.86,1);
// boy dolabi: iki ankastre firin
{const g=grup(3.8,8.12,PI),f=(y,h,m)=>yum(-.398,y,.28,.796,h,.02,m,.002,g);kutu(-.4,0,-.3,.8,.08,.53,M.koyu,1,false,g);kutu(-.4,.08,-.3,.8,2.51,.578,M.koyu,1.1,true,g);f(.08,.55,M.ada);f(1.76,.83,M.ada);
 for(const[y,h]of[[.64,.62],[1.27,.48]]){f(y,h,M.siyah);kutu(-.398,y+h-.13,.3,.796,.012,.004,M.celik,1,false,g);kutu(-.398,y,.3,.796,.03,.004,M.celik,1,false,g);yum(-.34,y+h-.175,.325,.68,.018,.018,M.celik,.007,g);for(const x of[-.3,.284])kutu(x,y+h-.173,.3,.016,.014,.03,M.celik,1,false,g)}}
mer(0,.86,5.57,.63,.03,2.85);mer(.63,.86,7.79,.83,.03,.63);mer(2.14,.86,7.79,1.26,.03,.63);mer(1.46,.86,7.79,.68,.03,.15);mer(1.46,.86,8.27,.68,.03,.15);
for(const[x,y,z,w,h,d]of[[1.45,.69,7.93,.7,.012,.35],[1.448,.7,7.93,.012,.16,.35],[2.14,.7,7.93,.012,.16,.35],[1.45,.7,7.928,.7,.16,.012],[1.45,.7,8.27,.7,.16,.012]])kutu(x,y,z,w,h,d,M.celik,1);sil(1.8,.702,8.1,.035,.035,.004,M.koyu);
sil(1.8,.89,8.38,.024,.024,.012,M.pirinc);sil(1.8,.9,8.38,.012,.012,.28,M.pirinc);{const m=ekle(new T.TorusGeometry(.075,.012,12,28,PI),M.pirinc,1.8,1.18,8.305);m.rotation.y=PI/2}kutu(1.812,.95,8.374,.05,.012,.012,M.pirinc);
yum(.06,.889,6.4,.5,.007,.53,M.siyah,.003);for(const[x,z,r]of[[.3,6.55,.095],[.42,6.8,.075],[.18,6.8,.075]]){const t=ekle(new T.TorusGeometry(r,.0012,4,48),duz('#6a6d70'),x,.8965,z);t.rotation.x=PI/2}
donel([[0,0],[.1,0],[.108,.01],[.108,.125],[.112,.13],[.1,.136],[.02,.15],[0,.15]],M.pas,.3,.899,6.55);sil(.3,1.048,6.55,.012,.016,.022,M.koyu);for(const s of[-1,1])yum(.285,1,6.55+s*.12-.015,.03,.012,.03,M.pas,.005);
donel([[0,0],[.085,0],[.09,.012],[.075,.16],[.062,.2],[.02,.215],[0,.215]],M.krem,.32,.89,7.2);sil(.32,1.103,7.2,.01,.013,.02,M.koyu);{const t=ekle(new T.TorusGeometry(.075,.009,10,24,PI),M.koyu,.32,1.0,7.275);t.rotation.set(0,-PI/2,-PI/2);const e=ekle(new T.ConeGeometry(.018,.07,14),M.krem,.32,1.03,7.11);e.rotation.x=-.9}
// tezgah arkasi ayni tas, pencere altinda 1,02
mer(.012,.89,5.57,.012,.56,2.85);mer(.024,.89,8.396,1.076,.56,.012);mer(1.1,.89,8.396,1.4,.13,.012);mer(2.5,.89,8.396,.9,.56,.012);
// ust dolaplar tezgahi bastan sona izler: altta acik gri sira, ustte tavana kadar koyu sira, arada isik
const mutfakLed=new T.MeshStandardMaterial({color:'#fff1d8',emissive:'#ffd29a',emissiveIntensity:3});
{const sira=(x,z,r,w,n,y0,y1,d,m)=>{const g=grup(x,z,r);kutu(-w/2,y0,0,w,y1-y0,d-.022,m===M.gri?m:M.koyu,1,false,g);for(let i=0;i<n;i++)yum(-w/2+i*w/n+.002,y0,d-.02,w/n-.004,y1-y0,.02,m,.002,g);return g},isik=(g,w)=>canli(kutu(-w/2+.02,1.436,.2,w-.04,.012,.02,mutfakLed,1,false,g)).castShadow=false;
 isik(sira(.012,6.98,PI/2,2.82,5,1.45,2.03,.33,M.gri),2.8);sira(.012,6.995,PI/2,2.85,5,2.045,2.59,.4,M.ada);
 isik(sira(.725,8.408,PI,.75,1,1.45,2.03,.33,M.gri),.7);isik(sira(2.96,8.408,PI,.88,2,1.45,2.03,.33,M.gri),.86);sira(1.9,8.408,PI,3,5,2.045,2.59,.4,M.ada);
 kutu(0,2.16,4.87,.6,.43,.7,M.koyu,1);yum(.6,2.16,4.872,.02,.43,.696,M.ada,.002)}
const bz={};{const g=grup(.33,5.22,PI/2),ic=duz('#eef0ea',{roughness:.3});kutu(-.35,1.79,-.31,.7,.36,.6,M.ada,1,false,g);kutu(-.34,.04,-.31,.68,1.72,.05,M.ada,1,false,g);for(const x of[-.34,.3])kutu(x,.04,-.3,.04,1.72,.54,M.ada,1,false,g);kutu(-.34,1.71,-.3,.68,.05,.54,M.ada,1,false,g);kutu(-.34,.04,-.3,.68,.08,.54,M.ada,1,false,g);kutu(-.3,1.16,-.28,.6,.04,.5,ic,1,false,g);kutu(-.3,.12,-.262,.6,1.04,.012,ic,1,false,g);for(const x of[-.302,.29])kutu(x,.12,-.26,.012,1.04,.48,ic,1,false,g);
 for(const y of[.38,.65,.92])kutu(-.29,y,-.25,.58,.012,.44,duz('#cfd8d6',{roughness:.2}),1,false,g);
 for(const[x,y,a,h,c]of[[-.2,.932,.035,.19,'#f3f0e6'],[-.1,.932,.03,.13,'#b4532a'],[.02,.932,.035,.1,'#d9a441'],[.16,.932,.032,.2,'#35523f'],[-.17,.662,.05,.09,'#c98f55'],[0,.662,.045,.12,'#e5dcc4'],[.17,.662,.04,.15,'#7d3b2a'],[.1,.392,.06,.08,'#d9c9a3']])sil(x,y,.02,a,a,h,duz(c,{roughness:.4}),g);
 for(const[x,z,c]of[[-.2,.05,'#a8322a'],[-.11,.09,'#a8322a'],[-.15,-.02,'#7e9a3c'],[-.05,.02,'#a8322a']])ekle(new T.SphereGeometry(.045,16,12),duz(c,{roughness:.35}),x,.437,z,g);kutu(-.26,.14,-.16,.52,.17,.36,duz('#b9c9c4',{roughness:.2}),1,false,g);
 for(const[k,y,h]of[['ust',1.175,.585],['alt',.05,1.115]]){const p=new T.Group();p.position.set(.34,0,.3);g.add(p);yum(-.68,y,-.06,.68,h,.06,M.ada,.004,p);yum(-.669,k==='ust'?1.2:.75,-.008,.014,k==='ust'?.3:.38,.022,M.celik,.005,p);if(k==='alt')for(const q of[.3,.62])kutu(-.6,q,-.105,.54,.05,.047,ic,1,false,p);canliG(p);bz[k]=p}}
kay=-.35;kase(2.2,.752,6.08,.15,.08,duz('#1C1D1F',{roughness:.5,side:T.DoubleSide,shadowSide:T.DoubleSide}));for(const[x,z,c]of[[2.14,6.05,'#b3261e'],[2.24,6.04,'#d08a1c'],[2.2,6.14,'#b3261e'],[2.27,6.12,'#6f8f2e']])ekle(new T.SphereGeometry(.04,18,14),duz(c,{roughness:.35}),x,.815,z);
kay=0;
// oda: tek parca L masa, gardirop, raf
{const k=new T.Shape();k.moveTo(0,0);k.lineTo(1.565,0);k.lineTo(1.565,-.59);k.lineTo(.65,-.59);k.lineTo(.65,-1.738);k.lineTo(0,-1.738);const g=ekle(new T.ExtrudeGeometry(k,{depth:.024,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:2}),M.mese,5.535,.725,.014);g.rotation.x=-PI/2;for(const u=g.geometry.attributes.uv,i={v:0};i.v<u.count;i.v++)u.setXY(i.v,u.getX(i.v)/1.1,u.getY(i.v)/1.1);
 kutu(5.56,0,1.7,.59,.722,.03,M.koyu,1);for(let i=0;i<3;i++)yum(6.68,.08+i*.213,.555,.4,.21,.02,M.mese,.002);kutu(6.68,.06,.04,.4,.662,.515,M.koyu,1)}
dolap(8.15,4.4,PI,2.1,.58,2.4,4,.06,TARZ==='a'?M.krem:M.ada);kutu(7.1,2.4,4.11,2.1,.012,.58,M.krem);
{const g=grup(5.88,.36,PI/4);yum(-.31,.86,-.012,.62,.37,.018,M.siyah,.004,g);kutu(-.02,.75,-.045,.04,.2,.02,M.koyu,1,false,g);yum(-.11,.751,-.09,.22,.008,.16,M.koyu,.003,g);yum(-.2,.752,.2,.4,.012,.12,M.krem,.004,g);yum(.25,.752,.22,.055,.022,.095,M.koyu,.011,g);canli(ekle(new T.PlaneGeometry(.6,.35),pcM,0,1.045,.0065,g)).castShadow=false}
yum(5.62,.751,1.2,.21,.014,.29,KR[1],.003);yum(5.63,.765,1.22,.19,.004,.25,M.krem,.001);
raf(9.58,1.62,3.82,.24,.85);kitap(9.7,1.62,3.87,.4,true);vazo(9.7,1.62,4.5,.7,M.pas);
for(const x of[8.0,8.8])minder(x,.56,.4,.62,.17,.4,M.keten,{n:3.2,b:.5,rx:.75});
// kitaplik dolulugu (raf yukseklikleri 06'daki modele gore)
const KITAPLIK=[[.27,[2.42,.5],[3.1,.3]],[.65,[2.4,.32],[2.95,.45]],[1.03,[2.7,.55]],[1.41,[2.4,.4],[3.2,.22]]];for(const[y,...L]of KITAPLIK)for(const[z,l]of L)kitap(5.7,y,z,l,true,.2);
// antre: aski rayi, ceketler, anahtar
{const g=grup(6.588,7.2,-PI/2);yum(-.75,1.6,.0,1.5,.11,.022,M.mese,.003,g);for(let i=0;i<6;i++){const k=ekle(new T.CylinderGeometry(.008,.008,.09,14),M.pirinc,-.62+i*.248,1.655,.065,g);k.rotation.x=PI/2;const u=ekle(new T.CylinderGeometry(.019,.019,.012,20),M.pirinc,-.62+i*.248,1.655,.112,g);u.rotation.x=PI/2}
 const kumasG=(N,Mv,fn)=>{const g=new T.BufferGeometry(),p=[],u=[],ix=[];for(let j=0;j<=Mv;j++)for(let i=0;i<=N;i++){p.push(...fn(i/N*PI*2,j/Mv));u.push(i/N*5,j/Mv*5)}for(let j=0;j<Mv;j++)for(let i=0;i<N;i++){const q=j*(N+1)+i;ix.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g};
 const pr2=(v,L)=>{for(let i=1;i<L.length;i++)if(v<=L[i][0]){const k=(v-L[i-1][0])/(L[i][0]-L[i-1][0]),s=k*k*(3-2*k);return L[i-1][1]+(L[i][1]-L[i-1][1])*s}return L.at(-1)[1]};
 const ceket=(x,m,b,s0)=>{ekle(kumasG(72,40,(u,v)=>{const w=pr2(v,[[0,.035],[.05,.07],[.17,.175],[.35,.165],[.6,.17],[1,.205]]),d=pr2(v,[[0,.03],[.12,.05],[.4,.065],[1,.085]]),k=1+(.05+v*.13)*Math.sin(u*7+s0+v*1.4)*v+.03*Math.sin(u*13+v*9+s0);return[Math.cos(u)*w*k,-v*b+.012*Math.sin(u*5+s0)*v,Math.sin(u)*d*k]}),m,x,1.6,.115,g);
  for(const s of[-1,1])ekle(kumasG(28,30,(u,v)=>{const w=pr2(v,[[0,.03],[.12,.058],[.5,.05],[1,.042]]),k=1+.035*Math.sin(v*34+Math.cos(u)*2+s0)*(v>.25?1:.3);return[s*(.125+pr2(v,[[0,0],[.2,.045],[1,.075]]))+Math.cos(u)*w*k,-.045-v*b*.78,.02+Math.sin(u)*w*k*.9]}),m,x,1.6,.115,g);
  const ya=ekle(new T.TorusGeometry(.055,.022,10,26),m,x,1.585,.115,g);ya.rotation.x=PI/2-.35;ya.scale.y=.75;for(let i=0;i<4;i++)ekle(new T.SphereGeometry(.011,10,8),M.siyah,x+.03,1.36-i*.13,.198+i*.006,g)};
 const yun=c=>mal('wool_boucle',c,{duz:1,ek:{side:T.DoubleSide,envMapIntensity:.15}});ceket(-.36,yun('#27303b'),.88,.4);ceket(.14,yun('#8d6238'),.76,2.1);
 for(let i=0;i<3;i++){const a=ekle(new T.TorusGeometry(.016,.003,6,16),M.pirinc,.62,1.585,.13,g);a.rotation.y=.4;kutu(.612+i*.01,1.48+i*.012,.125+i*.006,.008,.085,.012,i?M.emaye:M.pirinc,1,false,g)}}

// ayakkabi rafi: askinin altinda, iki kat ayakkabi
{const g=grup(6.585,7.2,-PI/2),W=1.3,D=.31;for(const x of[-W/2,W/2-.02]){for(const z of[.004,D-.02])kutu(x,0,z,.02,.52,.02,M.koyu,1,false,g);for(const y of[.1,.32])kutu(x,y,.02,.02,.016,D-.04,M.koyu,1,false,g)}
 for(const y of[.112,.332])yum(-W/2+.002,y,.006,W-.004,.018,D-.012,M.mese,.003,g);yum(-W/2-.01,.52,.002,W+.02,.024,D+.006,M.mese,.004,g);
 const pr=(v,L)=>{for(let i=1;i<L.length;i++)if(v<=L[i][0]){const k=(v-L[i-1][0])/(L[i][0]-L[i-1][0]),s=k*k*(3-2*k);return L[i-1][1]+(L[i][1]-L[i-1][1])*s}return L.at(-1)[1]};
 const en=v=>pr(v,[[0,.012],[.08,.03],[.3,.033],[.45,.031],[.72,.043],[1,.043]])*Math.sqrt(Math.max(0,1-(Math.max(0,v-.72)/.28)**2)),izgara=(N,V,fn)=>{const q=new T.BufferGeometry(),p=[],ix=[];for(let j=0;j<=V;j++)for(let i=0;i<=N;i++)p.push(...fn(i/N,j/V));for(let j=0;j<V;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));q.setIndex(ix);q.computeVertexNormals();return q},L=.265;
 const ustG=bot=>izgara(18,26,(u,v)=>{const a=u*PI,h=pr(v,[[0,.05],[.06,bot?.15:.078],[.3,bot?.16:.07],[.42,bot?.1:.072],[.62,.055],[.88,.04],[1,.012]]);return[Math.cos(a)*en(v)*(bot&&v<.4?1-.12*Math.sin(a):1),.02+Math.pow(Math.sin(a),.7)*h,v*L]}),tabG=izgara(48,10,(u,v)=>{const q=u*2,on=q<1,w=(1-Math.cos((on?q:2-q)*PI))/2;return[(on?1:-1)*(en(w)+.004)*Math.min(1,v*8,(1-v)*8+.0),v<.5?0:.022,w*(L+.008)-.004]});
 const G=[ustG(false),ustG(true)],agiz=new T.SphereGeometry(1,18,10),bag=new T.BoxGeometry(.038,.004,.006);const cift=(x,y,m,t,bot,ic=M.siyah)=>{for(const s of[-1,1]){const q=new T.Group();q.position.set(x+s*.052,y,.018);q.rotation.y=s*.05;g.add(q);const M2=(ge,mt)=>{const n=new T.Mesh(ge,mt);n.castShadow=n.receiveShadow=true;q.add(n);sabit.push(n);return n};M2(G[+bot],m);M2(tabG,t);const o=M2(agiz,ic);o.scale.set(.024,.007,.042);o.position.set(0,bot?.177:.088,.05);o.rotation.x=bot?0:.08;if(!bot)for(let i=0;i<4;i++){const b=M2(bag,t);b.position.set(0,.09-i*.0045,.108+i*.016);b.rotation.x=.3}}};
 const c=(r,o)=>duz(r,{roughness:.65,side:T.DoubleSide,...o}),bey=c('#efece4'),kah=c('#6b3c1f',{roughness:.4}),lac=c('#22304a'),siy=c('#17181a',{roughness:.35}),gri=c('#8b9096'),pas=c('#a5561f');
 cift(-.49,.13,siy,siy,false);cift(-.19,.13,bey,bey,false);cift(.12,.13,kah,siy,true);cift(.45,.13,gri,bey,false);cift(-.45,.35,lac,bey,false);cift(-.12,.35,kah,siy,false);cift(.2,.35,pas,bey,false);
 donel([[0,0],[.07,0],[.09,.03],[.084,.03],[.064,.008],[0,.008]],M.pas,-.42,.544,.16,g);yum(.2,.544,.07,.24,.03,.17,KR[1],.004,g)}
// banyo: ayakli kuvet, asma klozet, asma lavabo dolabi
{const g=grup(9.43,7.55,PI/2),P=[];for(let i=0;i<=14;i++){const f=i/14;P.push([.72+.28*Math.pow(f,.55),f*.6])}for(let i=0;i<=5;i++)P.push([1-.02*(1-Math.cos(i/5*PI))/1,.6+.012*Math.sin(i/5*PI)]);for(let i=0;i<=14;i++){const f=1-i/14;P.push([.68+.28*Math.pow(f,.5),.08+f*.52])}P.push([0,.08]);
 const m=donel(P,M.emaye,0,0,0,g,72);m.scale.set(.82,1,.375);
 const s=ekle(new T.CircleGeometry(1,48),duz('#5FA3AE',{roughness:.04,envMapIntensity:1.6}),0,.44,0,g);s.scale.set(.76,.335,1);s.rotation.x=-PI/2;canli(s);tub.s=s;s.onBeforeRender=()=>{const q=.97*(.68+.28*Math.sqrt(Math.max(0,s.position.y-.08)/.52));s.scale.set(q*.82,q*.375,1)}; // su, daralan ic yuzeyi izler

 sil(-.7,0,-.24,.04,.04,.01,M.celik,g);sil(-.7,0,-.24,.013,.013,.9,M.celik,g);yum(-.712,.88,-.252,.024,.024,.27,M.celik,.008,g);sil(-.7,.85,.005,.011,.011,.03,M.celik,g);kutu(-.76,.74,-.246,.12,.012,.012,M.celik,1,false,g);
 const w=grup(8.55,6.455,0);karo(8.22,0,6.145,.66,1.1,.16,M.fayans,1.5);yum(-.34,1.1,-.312,.68,.02,.175,M.mermer,.003,w);yum(-.11,.9,-.151,.22,.14,.008,M.koyu,.003,w);const o=donel([[0,.14],[.09,.14],[.15,.2],[.185,.3],[.19,.39],[0,.39]],M.emaye,0,0,.08,w,48);o.scale.z=1.32;kutu(-.13,.2,-.15,.26,.19,.16,M.emaye,1,false,w);const kp=ekle(new T.CylinderGeometry(.19,.192,.022,48),M.emaye,0,.404,.08,w);kp.scale.z=1.32}
{const g=grup(8.15,8.17,PI);kutu(-.534,.36,-.24,1.068,.44,.455,M.koyu,1,false,g);for(let i=0;i<2;i++)yum(-.5485+i*.55,.35,.215,.547,.42,.02,M.mese,.002,g);kutu(-.55,.35,-.24,.018,.45,.47,M.mese,1,true,g);kutu(.532,.35,-.24,.018,.45,.47,M.mese,1,true,g);mer(7.58,.8,7.92,1.14,.035,.488);
 donel([[0,0],[.15,0],[.185,.03],[.2,.125],[.193,.128],[.175,.04],[.02,.018],[0,.018]],M.emaye,8.15,.836,8.13);sil(8.15,.836,8.36,.013,.013,.24,M.pirinc);yum(8.138,1.066,8.2,.024,.018,.17,M.pirinc,.006);kutu(8.163,.95,8.354,.045,.011,.011,M.pirinc)}
// ayna: gercek yansima, yalniz banyoda ve en cok saniyede ~60 kez cizilir
{const w=.98,h=.86,r=.03,k=new T.Shape();k.moveTo(-w/2+r,-h/2);k.lineTo(w/2-r,-h/2);k.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);k.lineTo(w/2,h/2-r);k.quadraticCurveTo(w/2,h/2,w/2-r,h/2);k.lineTo(-w/2+r,h/2);k.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);k.lineTo(-w/2,-h/2+r);k.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
 const a=new Reflector(new T.ShapeGeometry(k),{textureWidth:640,textureHeight:560,color:'#c9cfd0',multisample:4});a.position.set(8.15,1.52,8.377);a.rotation.y=PI;scene.add(a);yum(8.15-w/2-.006,1.52-h/2-.006,8.378,w+.012,h+.012,.028,M.koyu,.012);let son=0;const f=a.onBeforeRender;a.onBeforeRender=(...q)=>{const n=performance.now();if(oda!=='Banyo'||n-son<12)return;son=n;f.apply(a,q)}}
{yum(6.77,.02,7.81,.6,.83,.58,M.emaye,.012);const h=ekle(new T.TorusGeometry(.17,.018,16,48),M.koyu,7.07,.42,7.8),c=ekle(new T.CircleGeometry(.155,40),M.siyah,7.07,.42,7.806);c.rotation.y=PI;tub.mb=new T.Group();tub.mb.position.set(7.07,.42,7.8);scene.add(tub.mb);for(const[i,k]of['#4a4e54','#8d8f90','#22304A','#5b3a2c'].entries()){const b=ekle(new T.SphereGeometry(.078,20,14),duz(k,{roughness:1}),Math.cos(i*1.05-2.9)*.066,Math.sin(i*1.05-2.9)*.066,0,tub.mb);b.scale.set(1.25,.85,.12);canli(b)}yum(6.79,.735,7.803,.56,.09,.012,M.koyu,.004);yum(6.75,.85,7.8,.64,.03,.6,M.mese,.003);sil(6.9,.88,8.15,.05,.05,.17,M.ada)}

raf(6.732,1.5,7.02,.22,.7);for(const[y,m]of[[1.5,M.bej],[1.565,M.ekose],[1.63,M.bej]])yum(6.75,y,7.07,.19,.062,.3,m,.028);vazo(6.85,1.5,7.55,.6,M.pas);
sil(7.74,.836,8.16,.032,.034,.13,M.pas);sil(7.74,.966,8.16,.006,.006,.04,M.pirinc);kutu(7.733,1.0,8.12,.014,.01,.05,M.pirinc);yum(8.44,.836,8.0,.2,.05,.27,M.bej,.022);
{const x=9.58,z=6.46;sil(x,0,z,.16,.13,.42,M.mese);for(const[dx,y,m]of[[-.062,.48,M.bej],[.062,.48,M.ekose]]){const h=ekle(new T.CylinderGeometry(.058,.058,.25,24),m,x+dx,y,z);h.rotation.x=PI/2}}
// saksilar: ince cidarli silindir, toprakla
const topM=duz('#2c211a',{roughness:1}),saksi=(x,z,r,h,m,y=0)=>{donel([[0,0],[r*.86,0],[r,h],[r-.014,h],[r-.02,h-.04],[0,h-.04]],m,x,y,z);return y+h-.04};
saksi(-.12,.56,.19,.34,M.emaye);saksi(9.54,4.35,.16,.32,M.pas);saksi(3.785,8.09,.17,.3,M.emaye);saksi(4.98,.4,.19,.34,M.emaye);saksi(13.47,7.96,.19,.34,M.emaye);saksi(-.26,4.33,.15,.28,M.pas);saksi(6.36,8.16,.15,.34,M.koyu);
// teras: iki dikdortgen saksi ve bank
for(const x of[4.12,7.98]){yum(x,-.03,8.85,.5,.42,.5,M.koyu,.006);kutu(x+.02,.36,8.87,.46,.02,.46,topM,1)}
{for(let i=0;i<4;i++)yum(6.3,.385,8.79+i*.107,1.4,.035,.1,M.ahsap,.004);for(const x of[6.42,7.5])kutu(x,-.03,8.81,.08,.41,.38,M.koyu,1)}
// tablolar
const resim=(w,h,ciz)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');ciz(x,512,c.height);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,color:'#b5b0a6',roughness:.9,envMapIntensity:.2})};
const tablo=(x,y,z,r,w,h,ciz)=>{const n=canli(ekle(new T.PlaneGeometry(w,h),resim(w,h,ciz),x,y,z));n.rotation.y=r;n.castShadow=false};
const cam_=(x,cx,y,h,f)=>{x.fillStyle=f;for(let i=0;i<4;i++){x.beginPath();x.moveTo(cx,y-h+i*h*.2);x.lineTo(cx+h*(.12+i*.06),y-h*.62+i*h*.2);x.lineTo(cx-h*(.12+i*.06),y-h*.62+i*h*.2);x.fill()}};
const golT=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c98f55');g.addColorStop(1,'#ecd9ae');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#8b8f86';x.beginPath();x.moveTo(0,h*.6);x.lineTo(w*.25,h*.25);x.lineTo(w*.45,h*.5);x.lineTo(w*.7,h*.18);x.lineTo(w,h*.58);x.fill();x.fillStyle='#6f8f97';x.fillRect(0,h*.58,w,h);for(let i=0;i<9;i++)cam_(x,w*i/8,h*(.78+(i%2)*.06),h*(.3+(i%3)*.1),i%2?'#35523f':'#24402f');x.fillStyle='#1d3428';x.fillRect(0,h*.82,w,h)};
const dalT=(x,w,h)=>{x.fillStyle='#eadfc6';x.fillRect(0,0,w,h);x.strokeStyle=x.fillStyle='#35523f';x.lineWidth=5;x.beginPath();x.moveTo(w*.5,h*.92);x.quadraticCurveTo(w*.44,h*.5,w*.52,h*.12);x.stroke();for(let i=0;i<9;i++)for(const s of[-1,1]){x.save();x.translate(w*(.49+.01*Math.sin(i)),h*(.8-i*.075));x.rotate(s*(1.05-i*.04));x.beginPath();x.ellipse(0,-w*.13,w*.045,w*(.14-i*.006),0,0,7);x.fill();x.restore()}};

const cerceve=(x,y,z,r,w,h,ciz)=>{const g=grup(x+Math.sin(r)*.012,z+Math.cos(r)*.012,r),k=.014,p=.05;kutu(-w/2-p,y-h/2-p,0,w+2*p,h+2*p,.012,M.emaye,1,false,g);for(const q of[-h/2-p-k,h/2+p])kutu(-w/2-p-k,y+q,0,w+2*p+2*k,k,.026,M.koyu,1,false,g);for(const q of[-w/2-p-k,w/2+p])kutu(q,y-h/2-p,0,k,h+2*p,.026,M.koyu,1,true,g);const n=canli(ekle(new T.PlaneGeometry(w,h),resim(w,h,ciz),0,y,.017,g));n.castShadow=false};
cerceve(4.332,1.6,7.5,PI/2,.42,.56,dalT);

// ---- oda 2: gardirop, calisma masasi, tablolar ----
dolap(10.24,7.05,PI/2,1.9,.58,2.4,3,.06,TARZ==='a'?M.krem:M.ada);kutu(9.95,2.4,6.1,.58,.012,1.9,M.krem);
{yum(11.3,.725,7.82,1.5,.028,.58,M.mese,.004);for(const x of[11.34,12.72])for(const z of[7.86,8.34])kutu(x,0,z,.04,.725,.04,M.koyu,1);kutu(11.34,.66,8.34,1.42,.05,.03,M.koyu,1);
 yum(11.86,.754,7.96,.34,.014,.24,M.celik,.005);{const e=grup(12.03,8.21,PI);yum(-.17,.758,0,.34,.22,.01,M.celik,.004,e);kutu(-.16,.768,.008,.32,.2,.006,M.siyah,1,false,e);e.rotation.x=0}
 yum(12.4,.754,7.95,.2,.02,.27,KR[1],.003);yum(12.41,.774,7.97,.18,.016,.23,KR[2],.003);kupa(11.5,.754,8.1,M.pas)}
cerceve(12.02,1.62,4.0,0,.46,.62,dalT);cerceve(12.92,1.62,4.0,0,.46,.62,golT);
raf(13.24,1.02,4.0,.58,.22);kitap(13.28,1.02,4.11,.4);
// koridor: tablo
cerceve(8.3,1.6,4.82,0,.8,.52,golT);
