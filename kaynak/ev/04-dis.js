// ---- evin disi: cati, cephe, teras, jakuzi, bahce, sokak. Catiyla birlikte kalkan her sey catiG'de ----
const catiG=new T.Group(),kesit=new T.Plane(new T.Vector3(0,-1,0),9);scene.add(catiG);renderer.localClippingEnabled=true;
const CK=m=>{const c=m.clone();c.clippingPlanes=[kesit];c.clipShadows=true;c.side=T.DoubleSide;return c};
// ince cizgiler (tahta arasi, cati kenedi) geometri degil boya: kalinlik piksele gore yumusar, cok uzakta ortalama tona doner, hareli gorunmez
const cizgili=(m,eksen,ara,bas,en,koyu)=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vCz;').replace('#include <begin_vertex>','#include <begin_vertex>\nvCz=(modelMatrix*vec4(position,1.)).'+eksen+';');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vCz;').replace('#include <map_fragment>',`#include <map_fragment>
 {float p=${ara.toFixed(4)},e=${en.toFixed(4)},w=max(fwidth(vCz),1e-5),q=abs(fract((vCz-(${bas.toFixed(4)}))/p+.5)-.5)*p;float k=min(1.,e/w)*clamp((max(e,w)*.5-q)/w+.5,0.,1.);diffuseColor.rgb*=1.-${koyu.toFixed(3)}*mix(k,e/p,smoothstep(.25,.6,w/p));}`)};m.customProgramCacheKey=()=>'cizgi'+[eksen,ara,bas,en,koyu];return m};
const cakilM=new T.MeshStandardMaterial({roughness:.95,envMapIntensity:.25,color:'#a5a099',map:cizim(512,(x,n)=>{const r=rnd(72);x.fillStyle='#3c3a37';x.fillRect(0,0,n,n);for(let i=0;i<3000;i++){const k=95+r()*140|0,q=4+r()*7,X=r()*n,Y=r()*n;x.fillStyle='rgba(20,18,16,.5)';x.beginPath();x.ellipse(X+1.5,Y+2,q,q*.75,r()*3,0,7);x.fill();x.fillStyle=`rgb(${k},${k*.97|0},${k*.92|0})`;x.beginPath();x.ellipse(X,Y,q,q*.72,r()*3,0,7);x.fill()}})});
// kiremit: 90 cm'lik parca, 3 sira 3 sutun. Her siranin alt kenari golgeli, sutunlar hafif dalgali
const kirD=cizim(512,(x,n)=>{const q=n/3,r=rnd(41);for(let i=0;i<3;i++)for(let j=0;j<3;j++){const X=i*q,Y=j*q,k=.86+r()*.14,g=x.createLinearGradient(X,0,X+q,0);for(const[p,v]of[[0,95],[.1,150],[.38,236],[.62,214],[.88,140],[1,88]]){const a=v*k|0;g.addColorStop(p,`rgb(${a},${a},${a})`)}x.fillStyle=g;x.fillRect(X,Y,q+1,q+1);const h=x.createLinearGradient(0,Y,0,Y+q);h.addColorStop(0,'rgba(0,0,0,.85)');h.addColorStop(.09,'rgba(0,0,0,.55)');h.addColorStop(.13,'rgba(255,255,255,.22)');h.addColorStop(.3,'rgba(255,255,255,0)');h.addColorStop(1,'rgba(0,0,0,.28)');x.fillStyle=h;x.fillRect(X,Y,q+1,q+1)}});
// baca: duzensiz tas orgu
const tasD=cizim(512,(x,n)=>{const r=rnd(58);x.fillStyle='#4b4742';x.fillRect(0,0,n,n);const S=6,q=n/S;for(let j=0;j<S;j++){let X=j%2?-q*.6:0;while(X<n){const w=q*(.8+r()*.9),k=135+r()*105|0;x.fillStyle=`rgb(${k},${k*.96|0},${k*.9|0})`;x.beginPath();x.roundRect(X+4,j*q+4+r()*4,Math.min(w,n+q-X)-8,q-9-r()*4,14+r()*10);x.fill();X+=w}}});
const DM={cati:CK(duz('#2f3437',{metalness:.3,roughness:.55,envMapIntensity:.6})),ahsap:CK(M.ahsap),dis:CK(M.dis),cephe:cizgili(CK(M.ahsap),'x',.14,3.96,.008,.75),kiremit:CK(duz('#3a4046',{metalness:.05,roughness:.62,envMapIntensity:.55,map:kirD,bumpMap:kirD,bumpScale:1.6})),tas:CK(duz('#a49c90',{roughness:.95,envMapIntensity:.25,map:tasD,bumpMap:tasD,bumpScale:2})),koyu:CK(M.koyu),kenar:CK(duz('#a3a9aa',{roughness:.6})),cita:CK(duz('#17191b',{roughness:1,envMapIntensity:.15})),led:CK(LD),
 panel:CK(new T.MeshStandardMaterial({map:cizim(256,(x,n)=>{x.fillStyle='#0b1526';x.fillRect(0,0,n,n);x.strokeStyle='#3c5272';x.lineWidth=2;for(let i=0;i<=6;i++){x.beginPath();x.moveTo(i*n/6,0);x.lineTo(i*n/6,n);x.stroke()}for(let i=0;i<=10;i++){x.beginPath();x.moveTo(0,i*n/10);x.lineTo(n,i*n/10);x.stroke()}}),roughness:.12,metalness:.3,envMapIntensity:1.1})),
 cam:CK(new T.MeshStandardMaterial({color:'#1b2730',roughness:.06,metalness:.3,envMapIntensity:1.6}))};
// ayni malzemeli parcalari tek cizimde toplar
const birles=g=>{canliG(g);g.updateMatrixWorld(true);const ters=g.matrixWorld.clone().invert(),K=new Map();g.traverse(n=>{if(n.isMesh&&!n.isInstancedMesh){const k=n.material.uuid+n.castShadow;(K.get(k)||K.set(k,[]).get(k)).push(n)}});
 const Y=[...K.values()].map(L=>{const q=L.map(n=>{const a=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(ters,n.matrixWorld));for(const k of Object.keys(a.attributes))if(!/^(position|normal|uv)$/.test(k))a.deleteAttribute(k);return a}),m=new T.Mesh(mergeGeometries(q),L[0].material);m.castShadow=L[0].castShadow;m.receiveShadow=true;return m});g.clear();g.add(...Y);return g};
for(const[m,c]of[[M.cam,'#ffb765'],[DM.cam,'#b8743a']]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
// ---- kutle: sokaga bakan yan yana uc besik cati. Yanlar kum rengi duz siva, ortadaki giris koyu ceviz ----
const CG=(x,y,z,w,h,d,m,k=1,dik=false)=>kutu(x,y,z,w,h,d,m,k,dik,catiG),AY=7.7;
// tek cati yuzu. X: mahya x yonunde. c: mahyanin yeri, R: mahya yuksekligi, s: egim yonu, v: mahyadan yatay uzaklik, u: mahya boyunca. kenar: a,b yan pervaz, s sacak
const egim=(X,c,R,s,v0,v1,u0,u1,a,kenar='abs',ek)=>{const g=new T.Group(),q=Math.cos(a),V=v0/q,L=(v1-v0)/q,n=u1-u0;g.position.set(X?0:c,R,X?c:0);X?g.rotation.x=s*a:g.rotation.z=-s*a;catiG.add(g);
 const B=(u,v,y,w,b,h,m,k=1,dik=false)=>X?kutu(u,y,Math.min(s*v,s*(v+b)),w,h,b,m,k,dik,g):kutu(Math.min(s*v,s*(v+b)),y,u,b,h,w,m,k,dik,g);
 {const m=B(u0,V,0,n,L,.09,DM.kiremit),p=m.geometry.attributes.position,t=m.geometry.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i)+m.position.x,z=p.getZ(i)+m.position.z;t.setXY(i,(X?x:z)/.9,Math.abs(X?z:x)/.9)}}
 if(/a/.test(kenar))B(u0-.03,V,-.09,.035,L,.2,DM.kenar);if(/b/.test(kenar))B(u1-.005,V,-.09,.035,L,.2,DM.kenar);if(/s/.test(kenar))B(u0-.03,V+L-.02,-.09,n+.06,.05,.19,DM.kenar);if(/t/.test(kenar))B(u0,V,-.03,n,L,.03,DM.ahsap,1.1);ek?.(B,V,L)};
const mahya=(X,c,R,u0,u1)=>X?CG(u0,R+.05,c-.12,u1-u0,.08,.24,DM.cati):CG(c-.12,R+.05,u0,.24,.08,u1-u0,DM.cati);
const duzlem=(c,R,a)=>q=>R-Math.abs(q-c)*Math.tan(a);
const cokgen=(X,P,p,k,m)=>{const g=new T.ExtrudeGeometry(new T.Shape(P.map(([a,b])=>new T.Vector2(a,b))),{depth:k,bevelEnabled:false});X?g.translate(0,0,-p-k).rotateY(-PI/2):g.translate(0,0,p);return ekle(g,m,0,0,0,catiG)};
// kalkan (cati ucgeni) duvari. p..p+k kalinlik
const kalkan=(X,p,k,a0,a1,c,pl,m)=>cokgen(X,[[a0,H],[a1,H],[a1,pl(a1)],[c,pl(c)],[a0,pl(a0)]],p,k,m);
// kalkan penceresi: koyu cerceve, cam, dikmeler
const kalkanC=(X,p,s,c,pl,a,y0,pay,n)=>{const R=pl(c),f=(y,d,k0,k1,m)=>{const h=(R-d-y)/Math.tan(a);cokgen(X,[[c-h,y],[c+h,y],[c,R-d]],Math.min(p+s*k0,p+s*k1),Math.abs(k1-k0),m);return h};f(y0-.06,pay-.09,0,.05,DM.koyu);const h=f(y0,pay,.05,.06,DM.cam);
 for(let i=1;i<n;i++){const u=c-h+i*2*h/n,t=pl(u)-pay;K(X?'v':'h',u-.025,u+.025,y0,t,Math.min(p+s*.05,p+s*.09),Math.max(p+s*.05,p+s*.09),DM.koyu,1,false,catiG)}};
const panel=(B,u0,v0,ku,kv)=>{for(let r=0;r<kv;r++)for(let i=0;i<ku;i++){B(u0+i*1.07,v0+r*1.78,.13,1.04,1.74,.035,DM.cita);B(u0+.02+i*1.07,v0+.02+r*1.78,.166,1,1.7,.004,DM.panel)}};
const isiklik=(B,u,v)=>{B(u,v,.08,.9,1.3,.09,DM.koyu);B(u+.05,v+.05,.171,.8,1.2,.006,DM.cam)};
// kose bosluklari
for(const[x,z]of[[-1.135,8.72],[-1.135,-.335],[10.12,-.335],[14.14,8.72],[14.14,3.665]])kutu(x,0,z,.035,H,.035,M.dis,1.5);
const tahta=(o,u0,u1,n,s,m,y0=-.06,y1=H)=>{const D=dl.filter(d=>d.o===o&&Math.abs((s>0?d.q:d.p)-n)<.05),B=(a,b,p,q,k0,k1,mm,k,dik)=>K(o,a,b,p,q,Math.min(n+s*k0,n+s*k1),Math.max(n+s*k0,n+s*k1),mm,k,dik);
 for(let u=u0;u<u1-.02;u+=.14)for(const[a,b,p,q]of parca(u,Math.min(u+.14,u1),y0,y1,D))if(b-a>.002)B(a,b,p,q,0,.03,m,1.1,true)};
const led=L=>{for(const[x,y,z,w,d]of L)CG(x,y,z,w,.01,d,DM.led).castShadow=false};
// ana cati sokaga paralel, giristeki dik besik onu keser. On egim ana catidan sag kanada kesintisiz surer (iki mahya ayni duzlemde)
{const a=.68,b=1,Z=4.21,Rm=3+(8.72-Z)*Math.tan(a),ZW=6.21,Rw=Rm-(ZW-Z)*Math.tan(a),C=5.5,Rc=2.85+1.93*Math.tan(b),pm=duzlem(Z,Rm,a),pw=duzlem(ZW,Rw,a),pc=duzlem(C,Rc,b),e0=C-1.93,e1=C+1.93,x0=-1.75,x1=14.75,o=9.12;
 // on egim: ust parca, govde, giris catisinin iki yaninda sacak
 egim(1,Z,Rm,1,0,ZW-Z,x0,10.6,a,'ab',B=>panel(B,7.85,.72,2,1));egim(1,Z,Rm,1,ZW-Z,8.56-Z,x0,10.12,a,'at');egim(1,Z,Rm,1,8.56-Z,o-Z,x0,3.42,a,'ast');egim(1,Z,Rm,1,8.56-Z,o-Z,7.58,10.12,a,'st');egim(1,Z,Rm,1,ZW-Z,o-Z,10.12,x1,a,'bst',B=>panel(B,7.85,2.75,6,1));
 egim(1,Z,Rm,-1,0,5,x0,10.6,a,'abst');egim(1,ZW,Rw,-1,0,3,10.12,x1,a,'bst');mahya(1,Z,Rm,x0,10.6);mahya(1,ZW,Rw,10.12,x1);
 // giris catisi: icerde tavanin ustunde kalir, disarida asagi iner
 for(const s of[-1,1]){egim(0,C,Rc,s,0,2.0,5.05,8.76,b,'');egim(0,C,Rc,s,0,2.05,8.76,10,b,'bst')}mahya(0,C,Rc,5.1,10.02);
 // iki catinin birlestigi egik dere: ana egim ince seritlerle giris catisina kadar uzar
 for(let z=8.56;z<o-.01;z+=.07){const v=(Rc-pm(z+.07))/Math.tan(b);egim(1,Z,Rm,1,z-Z,z+.07-Z,3.42,C-v,a,'');egim(1,Z,Rm,1,z-Z,z+.07-Z,C+v,7.58,a,'')}
 // duvarlarin catiya kadar uzayan ustu
 const y0=H-.02,serit=(z0,z1,p,u0,u1)=>cokgen(1,[[z0,y0],[z1,y0],[z1,p(z1)],[z0,p(z0)]],u0,u1-u0,DM.dis);serit(8.42,8.755,pm,-1.135,e0);serit(8.42,8.755,pm,e1,14.175);serit(-.335,0,pm,-1.135,10.155);serit(3.665,4,pw,10.155,14.175);
 kalkan(1,-1.135,.335,-.335,8.755,Z,pm,DM.dis);kalkan(1,9.82,.335,-.335,8.755,Z,pm,DM.dis);kalkan(1,13.84,.335,3.665,8.755,ZW,pw,DM.dis);kalkan(0,8.42,.335,e0,e1,C,pc,DM.dis);
 CG(-1.135,2.58,-.335,.335,.03,9.09,DM.dis,1.5);CG(9.82,2.58,-.335,.335,.03,4,DM.dis,1.5);CG(13.84,2.58,3.665,.335,.03,5.09,DM.dis,1.5);
 {const m=kalkan(0,8.755,.03,e0,e1,C,pc,DM.cephe),t=m.geometry.attributes.uv;for(let i=0;i<t.count;i++)t.setXY(i,t.getY(i)/1.1,t.getX(i)/1.1)}kalkanC(0,8.785,1,C,pc,b,3,.55,4);kalkanC(1,-1.135,-1,Z,pm,a,3.05,1.35,6);kalkanC(1,14.175,1,ZW,pw,a,3.05,.6,4);
 // cati penceresi: dortlu serit, kendi az egimli catisiyla
 {const u=-.55,w=3.2,z=7.5,k=.17,t=4.9,zc=5.9,pt=q=>t+(z-q)*Math.tan(k),zb=(Rm+Z*Math.tan(a)-t-z*Math.tan(k))/(Math.tan(a)-Math.tan(k));egim(1,zc,pt(zc),1,0,1.98,u-.3,u+w+.3,k,'abst');
  for(const q of[u,u+w-.12])cokgen(1,[[z,pm(z)-.1],[z,t],[zb,pt(zb)]],q,.12,DM.dis);CG(u,pm(z)-.12,z-.1,w,t-pm(z)+.12,.1,DM.dis,1.5);
  const g0=pm(z)+.16,g1=t-.1,n=4,d=(w-.3)/n;CG(u+.1,g0-.05,z,w-.2,g1-g0+.1,.035,DM.koyu);for(let i=0;i<n;i++)CG(u+.15+i*d+.025,g0,z+.03,d-.05,g1-g0,.015,DM.cam)}
 // tas baca
 CG(3.2,5.2,4.55,.85,2.2,.75,DM.tas,1.3);CG(3.12,7.38,4.47,1.01,.09,.91,DM.kenar);CG(3.3,7.47,4.65,.65,.12,.55,DM.koyu);
 tahta('h',e0,e1,8.755,1,cizgili(M.ahsap.clone(),'x',.14,3.96,.008,.75));led([[e0+.1,2.6,8.83,e1-e0-.2,.02]])}
// pencerelerin cevresindeki ince siyah kutu
for(const o of dl)if(o.pen){const s=o.p<0?-1:1,y=o.p<0?o.p-.035:o.q+.035,ic=y-s*.05,d=y+s*.12,t=.05,a=o.a-t,b=o.a+o.w+t,F=(u0,u1,y0,y1)=>K(o.o,u0,u1,y0,y1,Math.min(ic,d),Math.max(ic,d),M.koyu,1);F(a,b,o.b+o.h,o.b+o.h+t);F(a,a+t,o.b,o.b+o.h);F(b-t,b,o.b,o.b+o.h);{const c=o.p<0?o.p+.056:o.q-.056,q=.012,G=(u0,u1,y0,y1)=>K(o.o,u0,u1,y0,y1,Math.min(c,d-s*.004),Math.max(c,d-s*.004),M.koyu,1);G(o.a,a+t+q,o.b,o.b+o.h);G(b-t-q,o.a+o.w,o.b,o.b+o.h);G(o.a,o.a+o.w,o.b+o.h-q,o.b+o.h);G(o.a-.02,o.a+o.w+.02,o.b-(o.b>.1?.03:.028),o.b+.014)}if(o.b>.1)F(a,b,o.b-t,o.b-.002)}
yum(5.05,-.03,9.0,.9,.012,.55,duz('#2b2a28',{roughness:1}),.005);
// ---- teras: ahsap doseme, jakuzi, pergola ----
const BH=[-1.14,8.76,5.12,3.84],JY=-.74; // bahce alani; jakuzi zemine gomulu, kenari doseme hizasinda
{const[x,z,w,d]=BH,a0=JK[0]-JH,a1=JK[0]+JH,b0=JK[1]-JH,b1=JK[1]+JH;for(const[p,q,r,s]of[[x+.02,z,a0-x-.02,d-.02],[a1,z,x+w-.02-a1,d-.02],[a0,z,a1-a0,b0-z],[a0,b1,a1-a0,z+d-.02-b1]])kutu(p,-.4,q,r,.345,s,M.koyu,1);const n=Math.round(d/.145),dM=ceviz('#fff',{roughness:.7,envMapIntensity:.3});dM.color.setRGB(.28,.304,.295);for(let i=0;i<n;i++){const p=x+w*(i%2?.58:.78),u=z+i*d/n,L=u>b0-.01&&u<b1-.01?[[x,a0],[a1,x+w]]:[[x,p],[p,x+w]];for(const[a,b]of L)yum(a+.002,-.09,u+.003,b-a-.004,.06,d/n-.007,dM,.006)}
 for(const[p,q,r,s]of[[a0,b0,2*JH,.171],[a0,b1-.171,2*JH,.171],[a0,b0+.175,.171,2*JH-.35],[a1-.171,b0+.175,.171,2*JH-.35]])yum(p+.003,-.09,q+.003,r-.006,.064,s-.006,M.koyu,.006); // jakuzinin cevresinde koyu tas bordur
 for(const a of[[x,z+d+.005,w,.02],[x-.025,z,.02,d]])canli(kutu(a[0],-.07,a[1],a[2],.035,a[3],LD,1)).castShadow=false;
 // sol kenarda ceviz perde duvar
 kutu(-1.12,-.03,8.95,.05,.05,3.55,M.koyu,1);kutu(-1.12,1.86,8.95,.05,.05,3.55,M.koyu,1);for(const q of[8.95,10.7,12.45])kutu(-1.12,-.03,q,.05,1.94,.05,M.koyu,1);for(let q=9.03;q<12.42;q+=.1)kutu(-1.115,.02,q,.04,1.84,.055,M.ahsap,1.1,true)}
const JM={};{const[X,Z]=JK,a=1.12,kare=(r,k,S=T.Shape)=>{const s=new S();s.moveTo(-r+k,-r);s.lineTo(r-k,-r);s.quadraticCurveTo(r,-r,r,-r+k);s.lineTo(r,r-k);s.quadraticCurveTo(r,r,r-k,r);s.lineTo(-r+k,r);s.quadraticCurveTo(-r,r,-r,r-k);s.lineTo(-r,-r+k);s.quadraticCurveTo(-r,-r,-r+k,-r);return s};
 const halka=(d,i,kd,ki,y,h,m,bv=0)=>{const s=kare(d,kd);s.holes.push(kare(i,ki,T.Path));const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:4,curveSegments:14});g.rotateX(-PI/2);return ekle(g,m,X,y+JY,Z)};
 const akrilik=duz('#e9ebea',{roughness:.16,envMapIntensity:1});halka(a-.04,.98,.24,.2,-.03,.68,M.koyu);halka(a+.015,.93,.3,.26,.66,.05,akrilik,.02);halka(.95,.925,.24,.22,.1,.58,akrilik);halka(.94,.5,.24,.16,.1,.2,akrilik);
 kutu(X-.95,.06+JY,Z-.95,1.9,.05,1.9,akrilik,1);
 for(const[x,z,r]of[[0,-.93,0],[-.93,0,PI/2],[0,.93,0]]){const g=grup(X+x,Z+z,r);yum(-.2,.69+JY,-.05,.4,.075,.11,M.siyah,.03,g)} // baslik yastiklari
 const jetM=duz('#d3dbdc',{roughness:.25,envMapIntensity:1}),jetK=duz('#8b979a',{roughness:.4});for(let k=0;k<4;k++)for(const[u,y]of[[-.42,.42],[-.14,.36],[.14,.36],[.42,.42]]){const g=grup(X,Z,k*PI/2);for(const[r,m,o]of[[.034,jetM,0],[.018,jetK,.004]]){const n=sil(u,0,0,r,r,.012,m,g);n.rotation.x=PI/2;n.position.set(u,y+JY,.915-o)}} // su jetleri
 JM.isik=new T.MeshStandardMaterial({color:'#bff4ff',emissive:'#5fe0ff',emissiveIntensity:.8});{const s=kare(.936,.23);s.holes.push(kare(.926,.225,T.Path));const m=canli(ekle(new T.ShapeGeometry(s,14).rotateX(-PI/2),JM.isik,X,.612+JY,Z));m.castShadow=false}
 const kup=cizim(512,(x,n)=>{const r=rnd(31);x.fillStyle='#000';x.fillRect(0,0,n,n);for(let i=0;i<9000;i++){const X=r()*n,Y=r()*n,R=1.2+r()*r()*6,k=Math.min(1,.05+1.25*Math.pow(.5+.5*Math.sin(X*.0245+.8*Math.sin(Y*.0123))*Math.cos(Y*.0245+.6*Math.sin(X*.0123)),2.6)),g=x.createRadialGradient(X,Y,R*.2,X,Y,R);g.addColorStop(0,`rgba(255,255,255,${.12*k})`);g.addColorStop(.75,`rgba(255,255,255,${.5*k})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}});kup.colorSpace=T.NoColorSpace;
 const sG=new T.ShapeGeometry(kare(.928,.225),14).rotateX(-PI/2);{const p=sG.attributes.position,u=sG.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.9+.5,p.getZ(i)/1.9+.5)}
 JM.suD=M.su.map.clone();JM.su=new T.MeshStandardMaterial({map:JM.suD,color:'#b9f1f6',emissive:'#1aa7bf',emissiveIntensity:.3,roughness:.04,envMapIntensity:1.5,transparent:true,opacity:.62});const su=canli(ekle(sG,JM.su,X,.6+JY,Z));su.castShadow=false;
 JM.kopuk=[0,1].map(i=>{const t=kup.clone();t.needsUpdate=true;t.center.set(.5,.5);t.repeat.set(1.25-i*.4,1.25-i*.4);const m=new T.MeshStandardMaterial({color:'#fff',alphaMap:t,transparent:true,opacity:0,depthWrite:false,roughness:.6,emissive:'#bfeef5',emissiveIntensity:.15}),n=new T.Mesh(sG,m);n.position.set(X,.606+JY+i*.008,Z);n.renderOrder=2+i;scene.add(n);SEFFAF.push(n);return{t,m,n}})}
// pergola: jakuzinin ustunde ince siyah cerceve ve citalar
{const x0=JK[0]-JH-.06,x1=JK[0]+JH+.06,z0=JK[1]-JH-.06,z1=JK[1]+JH+.06,y=2.54;for(const x of[x0,x1])for(const z of[z0,z1])kutu(x-.035,-.03,z-.035,.07,y+.03,.07,DM.koyu,1,false,catiG);for(const z of[z0,z1])kutu(x0-.035,y,z-.035,x1-x0+.07,.1,.07,DM.koyu,1,false,catiG);for(const x of[x0,x1])kutu(x-.035,y,z0,.07,.1,z1-z0,DM.koyu,1,false,catiG);for(let z=z0+.2;z<z1-.1;z+=.24)kutu(x0,y+.03,z,x1-x0,.09,.035,DM.ahsap,1.1,false,catiG)}
// sezlonglar ve sehpa
for(const x of[2.72,3.56]){const g=grup(x,11.45,-PI/2);yum(-.85,.16,-.3,1.7,.05,.6,M.koyu,.01,g);for(const a of[-.7,.65])kutu(a,-.03,-.27,.04,.19,.54,M.koyu,1,false,g);minder(.25,.25,0,1.15,.1,.58,M.bej,{n:6,b:.1},g);const m=minder(-.57,.4,0,.62,.1,.58,M.bej,{n:6,b:.1},g);m.rotation.z=-.62}
sil(3.14,-.03,10.36,.16,.13,.4,M.ahsap);sil(3.14,.37,10.36,.175,.175,.014,M.koyu);{const g=grup(3.14,10.36);yum(-.1,.384,-.07,.2,.05,.14,M.krem,.02,g)}
birles(catiG);
// ---- bitkiler: yaprak kartlari, normalleri tacin disina bakar (yumusak isik) ----
const otM=new T.MeshStandardMaterial({roughness:1,envMapIntensity:.25,side:T.DoubleSide});
const yaprakD=(()=>{const t=cizim(256,(x,n)=>{const r=rnd(77);x.clearRect(0,0,n,n);for(let i=0;i<92;i++){const a=r()*6.283,q=Math.sqrt(r())*104,k=150+r()*90|0;x.save();x.translate(n/2+Math.cos(a)*q,n/2+Math.sin(a)*q);x.rotate(r()*6.283);x.fillStyle=`rgb(${k*.94|0},${k},${k*.78|0})`;x.beginPath();x.moveTo(-13,0);x.quadraticCurveTo(0,-8.5,14,0);x.quadraticCurveTo(0,8.5,-13,0);x.fill();x.restore()}});return t})();
const cekM=new T.MeshStandardMaterial({roughness:1,envMapIntensity:.2,map:cizim(512,(x,n)=>{const r=rnd(19);x.fillStyle='#333e28';x.fillRect(0,0,n,n);for(let i=0;i<2600;i++){const X=r()*n,Y=r()*n,a=r()*6.283,k=80+(i/2600)*125*(.6+r()*.4)|0;for(const p of[-n,0,n])for(const q of[-n,0,n]){if(X+p<-14||X+p>n+14||Y+q<-14||Y+q>n+14)continue;x.save();x.translate(X+p,Y+q);x.rotate(a);x.fillStyle=`rgb(${k*.94|0},${k},${k*.76|0})`;x.beginPath();x.moveTo(-11,0);x.quadraticCurveTo(0,-8,11,0);x.quadraticCurveTo(0,8,-11,0);x.fill();x.restore()}}})}),yaprakM=new T.MeshStandardMaterial({map:yaprakD,alphaTest:.42,vertexColors:true,roughness:1,envMapIntensity:.3}),govdeM=duz('#4d443a',{roughness:1,envMapIntensity:.2});
const kart=(B,tohum,boy)=>{const r=rnd(tohum),P=[],N=[],U=[],C=[],d=new T.Vector3(),n=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),y=new T.Vector3();
 for(const[cx,cy,cz,rx,ry,rz,ad,kutuMu]of B)for(let i=0;i<ad;i++){let ro=1;if(kutuMu){d.set(r()*2-1,r()*2-1,r()*2-1);const e=r()<.32?1:2;d.setComponent(e,Math.sign(d.getComponent(e))*(.9+r()*.1))}else{d.set(r()*2-1,r()*2-1,r()*2-1).normalize();ro=.62+.38*Math.sqrt(r())}
  n.set(d.x/rx,d.y/ry,d.z/rz).normalize();y.set(cx+d.x*rx*ro,cy+d.y*ry*ro,cz+d.z*rz*ro);a.set(r()-.5,r()-.5,r()-.5).normalize();const yon=n.clone().multiplyScalar(kutuMu?1.6:.9).add(a).normalize();a.crossVectors(yon,Math.abs(yon.y)>.9?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize();b.crossVectors(yon,a);const s=boy*(.75+r()*.5)/2,g=(.42+.58*(ro-.3)/.7)*(.66+.34*(n.y*.5+.5))*(.86+r()*.28);
  const nn=n.clone().multiplyScalar(.85).add(new T.Vector3(0,.35,0)).normalize(),K=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const t of[0,1,2,0,2,3,0,2,1,0,3,2]){const[p,q]=K[t];P.push(y.x+(a.x*p+b.x*q)*s,y.y+(a.y*p+b.y*q)*s,y.z+(a.z*p+b.z*q)*s);N.push(nn.x,nn.y,nn.z);U.push(p/2+.5,q/2+.5);C.push(g,g,g)}}
 const g=new T.BufferGeometry();for(const[k,v,s]of[['position',P,3],['normal',N,3],['uv',U,2],['color',C,3]])g.setAttribute(k,new T.Float32BufferAttribute(v,s));return g};
const DIKIM=(g,m,L,golge=true)=>{const n=new T.InstancedMesh(g,m,L.length),q=new T.Object3D(),c=new T.Color();L.forEach(([x,z,o=1,r=0,renk='#6f8f45',oy=o,oz=o,y=YB],i)=>{q.position.set(x,y,z);q.rotation.y=r;q.scale.set(o,oy,oz);q.updateMatrix();n.setMatrixAt(i,q.matrix);if(m===yaprakM||m.userData.renk)n.setColorAt(i,c.set(renk))});n.castShadow=golge;n.receiveShadow=true;scene.add(n);if(m===yaprakM)SEFFAF.push(n);return n};
{const dal=(L)=>mergeGeometries(L.map(([x0,y0,z0,x1,y1,z1,a,b])=>{const v=new T.Vector3(x1-x0,y1-y0,z1-z0),g=new T.CylinderGeometry(b,a,v.length(),9);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()));return g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)}));
 // bahce agaclari esit aralikli iki sirada (arka ve sol cit boyu), digerleri uzakta
 const AG=[];for(let i=0;i<5;i++)AG.push([-3.7+i*5,-3.4,1,i*2.1,'#6f8d44']);for(let i=1;i<5;i++)AG.push([-3.7,-3.4+i*4.7,.86,i*1.7+1,'#789649']);
 AG.push([-13,-9,1.4,1,'#66843f'],[-2,-12,1.5,3,'#6d8c42'],[12,-12,1.45,0,'#66843f'],[25,-9,1.5,4,'#6d8c42'],[28,6,1.3,2,'#7d9a4a'],[-15,6,1.35,5,'#6d8c42'],[-14,19,1.2,1,'#7d9a4a'],[31,18,1.4,3,'#66843f'],[5,-19,1.6,2,'#66843f'],[20,-19,1.6,1,'#6d8c42'],[-14,-20,1.7,0,'#66843f'],[36,-6,1.6,4,'#6d8c42'],[-24,-3,1.6,2,'#66843f'],[-23,14,1.5,1,'#6d8c42']);
 DIKIM(kart([[0,3.5,0,1.45,1.15,1.4,190],[.85,2.95,.35,.95,.8,.9,90],[-.8,3.05,-.4,1,.85,.95,90],[.1,4.35,-.15,.95,.8,.95,80],[-.35,2.75,.85,.8,.62,.75,60]],5,.74),yaprakM,AG);
 DIKIM(dal([[0,0,0,.06,2.3,.02,.15,.1],[.05,2,0,.75,3.1,.3,.08,.04],[.05,1.9,0,-.7,3.1,-.35,.08,.04],[.05,2.2,0,.1,4,-.1,.09,.03]]),govdeM,AG);
 // cit: ayni dilim yan yana
 const CT_=[],cit=(x0,z0,x1,z1,h)=>{const u=Math.hypot(x1-x0,z1-z0),n=Math.round(u/1),r=x0===x1?PI/2:0;for(let i=0;i<n;i++){const f=(i+.5)/n;CT_.push([x0+(x1-x0)*f,z0+(z1-z0)*f,u/n,r+(i%2)*PI,i%3?'#55733a':'#5e7d3f',h,1])}};
 cit(-6,-5.2,19,-5.2,1.3);cit(-6,-5.2,-6,18.6,1.3);cit(19,-5.2,19,18.6,1.3);cit(-5.7,18.6,3.5,18.6,.55);cit(14.98,3.85,14.98,8.7,.5);cit(14.45,18.6,18.7,18.6,.55);cit(-1.1,13.05,2.0,13.05,.5); // kapi yolunun iki yani bostur; sonuncusu jakuzinin onundeki alcak cit
 DIKIM(kart([[0,.5,0,.5,.49,.31,145,true]],13,.2),yaprakM,CT_);
 // citin ici: sik yaprak dokulu, kenarlari yumusak, hafif yamuk govde. Uclarda yamukluk sifir, dilimler tam oturur
 {const g=new T.BoxGeometry(1,.97,.56,6,4,3).translate(0,.485,0),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),e=1-Math.pow(Math.abs(x*2),6),q=z*(1-.2*Math.pow(y/.97,5))+e*.03*Math.sin(x*11+y*8)*Math.sign(z);p.setXYZ(i,x,y-.07*Math.pow(Math.abs(z)/.28,4)*(y/.97)+e*.025*Math.sin(x*13+z*9)*(y>.9?1:0),q);u.setXY(i,u.getX(i)*1.6,u.getY(i)*1.6)}g.computeVertexNormals();
  cekM.userData.renk=1;DIKIM(g,cekM,CT_)}
 // yuvarlak calilar
}
// ---- bahce tabani: tarhlar, evin dibindeki cakil, cim otlari ----
const tarhM=new T.MeshStandardMaterial({roughness:1,envMapIntensity:.15,color:'#6b5445',map:cizim(512,(x,n)=>{const r=rnd(71);x.fillStyle='#3a332c';x.fillRect(0,0,n,n);for(let i=0;i<4200;i++){const k=50+r()*130|0;x.save();x.translate(r()*n,r()*n);x.rotate(r()*6.3);x.fillStyle=`rgb(${k},${k*.86|0},${k*.72|0})`;x.fillRect(-6-r()*8,-2,12+r()*14,2+r()*4);x.restore()}})});
const TARH=[[14.31,3.7,1.35,5.15]],CAKIL=[[-1.62,-.86,.55,9.55],[-1.07,-.86,11.72,.59],[10.13,-.27,.52,3.98],[10.65,3.16,4.06,.55]];
{const Y=YB,kenar=([x,z,w,d],m,h)=>{kutu(x,Y,z,w,h,d,m,m===tarhM?.8:.9);for(const[a,b,c,e]of[[x,z,w,.012],[x,z+d-.012,w,.012],[x,z,.012,d],[x+w-.012,z,.012,d]])kutu(a,Y,b,c,h+.016,e,M.koyu,1)};for(const r of TARH)kenar(r,tarhM,.028);for(const r of CAKIL)kenar(r,cakilM,.022);
 const dolu=[...TARH,...CAKIL,[-1.2,-.4,15.5,9.3],[-1.2,8.7,5.3,3.95],[3.9,8.6,4.8,2],[8.6,8.6,5.6,10.6],[4.65,10.4,1.7,8.8],[-1.2,12.7,3.3,.7],[9.8,3,4.9,1]],r=rnd(97),L=[],P=[],N=[];
 while(L.length<8500){const x=-5.6+r()*24.2,z=-4.8+r()*23.2;if(!dolu.some(q=>x>q[0]-.04&&x<q[0]+q[2]+.04&&z>q[1]-.04&&z<q[1]+q[3]+.04))L.push([x,z,.7+r()*.7,r()*6.283,['#4d6130','#5b6c38','#435828','#68713f'][r()*4|0]])}
 for(let i=0;i<5;i++){const a=r()*6.283,x=(r()-.5)*.2,z=(r()-.5)*.2,h=.028+r()*.034,w=.0045,c=Math.cos(a),q=Math.sin(a),e=.02+r()*.03;P.push(x-q*w,0,z+c*w,x+q*w,0,z-c*w,x+c*e,h,z+q*e);for(let k=0;k<3;k++)N.push(c*.2,.95,q*.2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));otM.userData.renk=1;SEFFAF.push(DIKIM(g,otM,L,false));
 // isi pompasi ve arka duvar feneri
 kutu(8.2,Y,-1.02,1.16,.06,.56,M.tas,1);yum(8.3,Y+.1,-.92,.96,.74,.34,M.koyu,.025);{const izgM=duz('#4a4d50',{roughness:.6}),p=grup(8.64,-.925);for(const[a,h,m,z]of[[.29,.012,M.siyah,0],[.05,.012,M.koyu,-.012]]){const n=sil(0,0,0,a,a,h,m,p);n.rotation.x=PI/2;n.position.set(0,Y+.47,z)}for(const a of[.1,.17,.24,.3]){const n=ekle(new T.TorusGeometry(a,.004,5,36),izgM,0,Y+.47,-.012,p);n.castShadow=false}for(let i=0;i<4;i++){const n=kutu(-.3,-.004,-.004,.6,.007,.007,izgM,1,false,p);n.position.set(0,Y+.47,-.012);n.rotation.z=i*PI/4}}kutu(8.98,Y+.2,-.6,.09,.09,.27,M.koyu,1);for(let i=0;i<9;i++)kutu(9.0,Y+.2+i*.06,-.926,.19,.012,.01,M.siyah,1);
 yum(2.28,1.8,-.405,.1,.22,.07,M.koyu,.004);canli(kutu(2.295,1.792,-.39,.07,.008,.04,LD,1)).castShadow=false}
// ---- yol, kaldirim, sokak ----
{const Y=YB,b0=vz+vd+.05,n=9,a=(19.15-b0)/n;for(let i=0;i<n;i++)yum(4.8,Y,b0+i*a,1.4,.045,a-.09,M.tas,.008);
 const kal=duz('#85847e',{roughness:.95,envMapIntensity:.25,map:purD}),asf=duz('#3a3d40',{roughness:1,envMapIntensity:.15,map:purD});for(let i=0;i<46;i++)kutu(-28+i*1.5+.006,Y,19.15,1.488,.05,1.5,kal,1);kutu(-28,Y,20.65,69,.06,.16,duz('#b9b8b2',{roughness:.9}),1);kutu(-60,Y-.035,20.81,140,.04,6.2,asf,1);for(let i=0;i<24;i++)canli(kutu(-28+i*3,Y+.006,23.85,1.5,.003,.12,M.cizgi,1)).castShadow=false;kutu(-28,Y,27.01,69,.06,.16,duz('#b9b8b2',{roughness:.9}),1);
 // posta kutusu ve cop kutusu
 kutu(7.62,Y,18.9,.05,1.05,.05,M.koyu,1);yum(7.46,Y+1,18.76,.37,.26,.3,M.koyu,.03);yum(7.5,Y+1.12,19.062,.29,.02,.006,LD,.002)}
// bahce isiklari: yolun iki yaninda zemine gomulu cizgi, cim kenarinda birkac kisa direk, gece yerde yumusak isik havuzu
const BI={amp:new T.MeshStandardMaterial({color:'#fff1d8',emissive:'#ffc27a',emissiveIntensity:3})};{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=10;i++)g.addColorStop(i/10,`rgba(255,${204-i*2},${142-i*3},${(.95*Math.pow(1-i/10,2.3)).toFixed(3)})`);x.fillStyle=g;x.fillRect(0,0,128,128);
 BI.yer=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:0,depthWrite:false,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,premultipliedAlpha:true});const L=[[-1.6,12.95],[-1.6,17.6],[2.4,17.6],[15.2,11],[15.2,14.3],[15.2,17.6]];
 for(const[a,z]of L){sil(a,YB,z,.035,.035,.42,M.koyu);sil(a,YB+.455,z,.06,.06,.02,M.koyu);const n=canli(sil(a,YB+.4,z,.034,.034,.055,BI.amp));n.castShadow=false}for(const x of[4.72,6.25])canli(kutu(x,YB,vz+vd+.05,.03,.04,8.5,BI.amp,1)).castShadow=false;
 const H2=[...[0,1,2,3,4].map(i=>[-3.7+i*5,-3.4]),...[1,2,3,4].map(i=>[-3.7,-3.4+i*4.7]),[15,6.2],[2.33,-.75],...[11.3,13.2,15.1,17].flatMap(z=>[[4.74,z],[6.26,z]]),...L],m=new T.InstancedMesh(new T.PlaneGeometry(3.6,3.6).rotateX(-PI/2),BI.yer,H2.length+1),q=new T.Matrix4();H2.forEach(([a,z],i)=>m.setMatrixAt(i,q.makeTranslation(a,-.028+i*.0002,z)));{const o=new T.Object3D();o.position.set(2.33,1.66,-.343);o.rotation.x=-PI/2;o.scale.setScalar(.5);o.updateMatrix();m.setMatrixAt(H2.length,o.matrix)}m.renderOrder=1;scene.add(m);SEFFAF.push(m);BI.m=m}
// ufuk: disaridan bakinca evin arkasindaki uzak agaclar
const ufukD=[orman(true,1),orman(false,1)],ufuk=(()=>{const g=new T.CylinderGeometry(88,88,30,72,1,true),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*4);for(const o of ufukD)o.wrapS=T.RepeatWrapping;const m=new T.Mesh(g,ormanM.clone());m.position.set(7,11.5,6);scene.add(m);SEFFAF.push(m);return m})();
// gunduz ile gece arasinda yumusak gecen dis malzemeler
const GKR=(a,b)=>[new T.Color(a),new T.Color(b)],LK=GKR('#fff6e8','#55524d'),GB=[0,new T.Color('#9cc4dd').multiply(new T.Color('#d9dcd6'))],GU=GKR('#ffffff','#d9dcd6'),GY=GKR('#8794a0','#ffffff'),GO=GKR('#b2bdb6','#ffffff'),gunKare=d=>{const g=+gunduz,q=1-Math.exp(-4*d),ic=kip==='ic';
 for(const m of[yaprakM,cekM])m.color.lerp(GY[g],q);otM.color.lerp(GO[g],q);for(const[m,ad]of[[LD,'Bahçe ışıkları'],[DM.led,'Veranda lambası']]){const s=g||!CZ.find(c=>c.ad===ad).acik?1:0;m.emissiveIntensity+=((s?0:2.2)-m.emissiveIntensity)*q;m.color.lerp(LK[s],q)}toprakM.emissiveMap??=toprakM.map;toprakM.emissiveIntensity+=((g?0:1)-toprakM.emissiveIntensity)*q;BI.yer.color.setScalar(g?1.5:11);
 const u=ufuk.material;u.map=ufukD[g];u.color.copy(GU[g]);if(g&&!ic)scene.background.copy(GB[1]);
 const cam_=g&&!ic&&catiK>.5;M.cam.opacity+=((cam_?.42:.1)-M.cam.opacity)*q;M.cam.roughness=cam_?.07:.35;M.cam.envMapIntensity=cam_?1.1:.3};
// ---- cati: 1 kapali, 0 acik. Yatay bir kesit yukaridan asagi iner ----
let catiK=1,catiKal=false;const catiKare=d=>{gunKare(d);const h=kip==='ic'?1:kip==='gecis'?+catiKal:mod==='dis'?1:0;if(catiK!==h){catiK=az||kip==='ic'?h:T.MathUtils.clamp(catiK+Math.sign(h-catiK)*d/1.05,0,1)}const k=catiK,e=k*k*(3-2*k);kesit.constant=k===1?9:H-.35+e*(AY-H+.75);catiG.visible=k>0;tavanG.visible=kip==='ic'||k===1;ufuk.visible=kip!=='ic'};
