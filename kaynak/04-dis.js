// ---- evin disi: cati, cephe, teras, jakuzi, bahce, sokak. Catiyla birlikte kalkan her sey catiG'de ----
const catiG=new T.Group(),kesit=new T.Plane(new T.Vector3(0,-1,0),9);scene.add(catiG);renderer.localClippingEnabled=true;
const CK=m=>{const c=m.clone();c.clippingPlanes=[kesit];c.clipShadows=true;c.side=T.DoubleSide;return c};
const DM={cati:CK(duz('#25292d',{metalness:.1,roughness:.9,envMapIntensity:.6})),dis:CK(M.dis),ceviz:CK(M.giris),koyu:CK(M.koyu),led:CK(LD),
 panel:CK(new T.MeshStandardMaterial({map:cizim(256,(x,n)=>{x.fillStyle='#0b1526';x.fillRect(0,0,n,n);x.strokeStyle='#3c5272';x.lineWidth=2;for(let i=0;i<=6;i++){x.beginPath();x.moveTo(i*n/6,0);x.lineTo(i*n/6,n);x.stroke()}for(let i=0;i<=10;i++){x.beginPath();x.moveTo(0,i*n/10);x.lineTo(n,i*n/10);x.stroke()}}),roughness:.12,metalness:.3,envMapIntensity:1.1})),
 cam:CK(new T.MeshStandardMaterial({color:'#1b2730',roughness:.06,metalness:.3,envMapIntensity:1.6}))};
// ayni malzemeli parcalari tek cizimde toplar
const birles=g=>{canliG(g);g.updateMatrixWorld(true);const ters=g.matrixWorld.clone().invert(),K=new Map();g.traverse(n=>{if(n.isMesh&&!n.isInstancedMesh){const k=n.material.uuid+n.castShadow;(K.get(k)||K.set(k,[]).get(k)).push(n)}});
 const Y=[...K.values()].map(L=>{const q=L.map(n=>{const a=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(ters,n.matrixWorld));for(const k of Object.keys(a.attributes))if(!/^(position|normal|uv)$/.test(k))a.deleteAttribute(k);return a}),m=new T.Mesh(mergeGeometries(q),L[0].material);m.castShadow=L[0].castShadow;m.receiveShadow=true;return m});g.clear();g.add(...Y);return g};
for(const[m,c]of[[M.cam,'#ffb765'],[DM.cam,'#6a3f1c']]){m.emissive=new T.Color(c);m.emissiveIntensity=0}
const CT=H+.05; // catinin duvara oturdugu cizgi
// besik cati. eks: mahyanin yonu. Kenetli metal, her dikis gercek cita
const besik=(x0,x1,z0,z1,eks,aci,ek=()=>{})=>{const X=eks==='x',yari=(X?z1-z0:x1-x0)/2,boy=X?x1-x0:z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,ust=CT+yari*Math.tan(aci),L=yari/Math.cos(aci);
 for(const s of[1,-1]){const g=new T.Group();g.position.set(cx,ust,cz);X?g.rotation.x=s*aci:g.rotation.z=-s*aci;catiG.add(g);
  const B=(u,v,y,a,b,h,m)=>X?kutu(u-a/2,y,Math.min(s*v,s*(v+b)),a,h,b,m,1,false,g):kutu(Math.min(s*v,s*(v+b)),y,u-a/2,b,h,a,m,1,false,g);
  B(0,0,0,boy,L,.09,DM.cati);const n=Math.round(boy/.44);for(let i=0;i<=n;i++)B(-boy/2+.012+i*(boy-.024)/n,.02,.09,.022,L-.02,.032,DM.cati);for(const u of[-boy/2,boy/2-.03])B(u,0,-.11,.03,L,.12,DM.koyu);ek(s,B,L,boy)}
 X?kutu(x0,ust+.06,cz-.11,boy,.07,.22,DM.cati,1,false,catiG):kutu(cx-.11,ust+.05,z0,.22,.07,boy,DM.cati,1,false,catiG);return ust};
const ucgen=(eks,p,k,a0,a1,aci,m)=>{const c=(a0+a1)/2,s=new T.Shape([new T.Vector2(a0,H),new T.Vector2(a1,H),new T.Vector2(c,CT+(a1-a0)/2*Math.tan(aci))]),g=new T.ExtrudeGeometry(s,{depth:k,bevelEnabled:false});eks==='x'?g.translate(0,0,-p-k).rotateY(-PI/2):g.translate(0,0,p);const q=ekle(g,m,0,0,0,catiG);return q};
const A1=.46,A2=.66; // ana cati ~26, kanat ~38 derece
const AY=besik(-1.2,10.2,-.4,8.82,'x',A1,(s,B,L)=>{if(s<0)return;
 for(let r=0;r<2;r++)for(let i=0;i<5;i++){B(.35+i*1.07,.62+r*1.78,.15,1.04,1.74,.035,DM.koyu);B(.35+i*1.07,.64+r*1.78,.186,1,1.7,.004,DM.panel)} // gunes panelleri
 for(const u of[-4.1,-2.35]){B(u,1.5,.08,.86,1.3,.1,DM.koyu);B(u,1.56,.181,.74,1.18,.006,DM.cam)}}); // cati pencereleri
besik(10.0,14.26,3.6,9.3,'z',A2);
for(const[x,z]of[[-1.135,8.72],[-1.135,-.335],[10.12,-.335]])kutu(x,0,z,.035,H,.035,M.dis,1.5); // cephe koselerindeki bosluk
ucgen('x',-1.152,.352,-.3,8.72,A1,DM.dis);ucgen('x',9.82,.3,-.3,8.72,A1,DM.koyu);ucgen('z',3.7,.3,10.12,14.14,A2,DM.dis);ucgen('z',8.42,.345,10.12,14.14,A2,DM.koyu);
for(let z=-.27;z<8.66;z+=.078){const y=CT+(4.51-Math.abs(z+.025-4.21))*Math.tan(A1)-.03;if(y>CT+.03)kutu(10.12,CT,z,.024,y-CT,.05,DM.ceviz,1.1,true,catiG)}kutu(10.12,CT-.05,-.33,.045,.07,4.03,DM.koyu,1,false,catiG); // sag ucgen: on cepheyle ayni ceviz

{const x=8.7,z=3.1;kutu(x-.27,3.6,z-.27,.54,1.75,.54,DM.koyu,1,false,catiG);kutu(x-.33,5.35,z-.33,.66,.05,.66,DM.cati,1,false,catiG);kutu(x-.2,5.4,z-.2,.4,.1,.4,DM.koyu,1,false,catiG);kutu(x-.33,5.5,z-.33,.66,.04,.66,DM.cati,1,false,catiG)} // baca
// oluklar ve inis borulari
kutu(-1.2,CT-.07,8.8,11.2,.1,.1,DM.koyu,1,false,catiG);kutu(-1.2,CT-.07,-.5,11.4,.1,.1,DM.koyu,1,false,catiG);for(const[x,z]of[[-1.0,8.8],[-1.0,-.38],[9.9,-.38]])sil(x,-.38,z,.035,.035,H+.35,M.koyu);
// dikey ceviz cita: bosluklari (pencere, kapi) atlar
const citala=(x0,x1,z,s=1)=>{const D=dl.filter(d=>d.o==='h'&&Math.abs(s>0?d.q-8.72:d.p+.3)<.01);for(const[a,b,y0,y1]of parca(x0,x1,-.06,H,D))kutu(a,y0,z,b-a,y1-y0,.01,M.koyu,1);
 for(let x=x0+.01;x<x1-.03;x+=.078)for(const[,,y0,y1]of parca(x,x+.05,-.06,H,D).filter((q,i,L)=>L.findIndex(w=>w[2]===q[2])===i))kutu(x,y0,s>0?z+.01:z-.024,.05,y1-y0,.024,M.giris,1.1,true)};
citala(4,8.62,8.755);citala(10.12,14.14,8.755);citala(3.86,7.1,-.345,-1); // arka cephede iki pencereyi birlestiren ceviz kusak
// kanat: cati yandan yere kadar iner, onde ev bicimli siyah cerceve olur
{const t=.09,on=9.3,D=dl.filter(d=>d.o==='v'&&Math.abs(d.q-14.14)<.01),n=13;
 for(const[a,b,y0,y1]of parca(3.6,on,-.38,CT,D))K('v',a,b,y0,y1,14.175,14.26,M.catiY??=DMyer(),1);
 for(let i=0;i<=n;i++){const z=3.612+i*(5.7-.024)/n;for(const[,,y0,y1]of parca(z-.011,z+.011,-.38,CT,D).slice(0,2))kutu(14.26,y0,z-.011,.03,y1-y0,.022,M.catiY,1)}
 kutu(10.0,-.38,8.79,t,CT+.38,on-8.79,M.catiY,1);kutu(14.14,-.38,8.72,.05,CT+.38,on-8.72,M.catiY,1);
 // ucgenin citalari ve cercevenin ici
 for(let x=10.13;x<14.1;x+=.078){const y=CT+(2.01-Math.abs(x+.025-12.13))*Math.tan(A2)+.02;kutu(x,CT-.05,8.765,.05,y-CT+.05,.024,DM.ceviz,1.1,true,catiG)}
 const L=2.02/Math.cos(A2);for(const s of[1,-1]){const g=new T.Group();g.position.set(12.13,CT+2.02*Math.tan(A2)+.05,0);g.rotation.z=-s*A2;catiG.add(g);kutu(s>0?0:-L,-.05,8.76,L,.03,.52,DM.ceviz,1.1,false,g);kutu(s>0?.03:-L+.03,-.062,9.23,L-.06,.012,.02,DM.led,1,false,g).castShadow=false}
 for(const x of[10.092,14.128])canli(kutu(x,.02,9.23,.012,CT-.05,.02,LD,1)).castShadow=false}
function DMyer(){return duz('#25292d',{metalness:.1,roughness:.9,envMapIntensity:.6})}
// pencerelerin cevresindeki ince siyah kutu
for(const o of dl)if(o.pen){const s=o.p<0?-1:1,y=o.p<0?o.p-.035:o.q>14?14.26:o.q+.035,ic=y-s*.05,d=y+s*.1,t=.05,a=o.a-t,b=o.a+o.w+t,F=(u0,u1,y0,y1)=>K(o.o,u0,u1,y0,y1,Math.min(ic,d),Math.max(ic,d),M.koyu,1);F(a,b,o.b+o.h,o.b+o.h+t);F(a,a+t,o.b,o.b+o.h);F(b-t,b,o.b,o.b+o.h);{const c=o.p<0?o.p+.056:o.q-.056,q=.012,G=(u0,u1,y0,y1)=>K(o.o,u0,u1,y0,y1,Math.min(c,d-s*.004),Math.max(c,d-s*.004),M.koyu,1);G(o.a,a+t+q,o.b,o.b+o.h);G(b-t-q,o.a+o.w,o.b,o.b+o.h);G(o.a,o.a+o.w,o.b+o.h-q,o.b+o.h);G(o.a-.02,o.a+o.w+.02,o.b-(o.b>.1?.03:.028),o.b+.014)}if(o.b>.1)F(a,b,o.b-t,o.b-.002)}
// giris sundurmasi: siyah celik, alti ceviz
kutu(3.95,2.5,8.79,4.75,.11,1.8,DM.koyu,1,false,catiG);for(let z=8.86;z<10.5;z+=.105)kutu(4.02,2.478,z,4.61,.024,.08,DM.ceviz,1.1,false,catiG);for(const x of[4.35,8.3])kutu(x,2.468,8.95,.03,.01,1.45,DM.led,1,false,catiG).castShadow=false;
for(const x of[4.02,8.56])kutu(x,-.03,10.4,.07,2.53,.07,DM.koyu,1,false,catiG);
yum(5.05,-.03,9.0,.9,.012,.55,duz('#2b2a28',{roughness:1}),.005);
// ---- teras: ahsap doseme, jakuzi, pergola ----
const BH=[-1.14,8.76,5.12,3.84],JK=[.62,10.82]; // bahce alani, jakuzinin ortasi
{const[x,z,w,d]=BH;kutu(x+.05,-.4,z,w-.1,.31,d-.05,M.koyu,1);const n=Math.round(d/.145),dM=ceviz('#a5836a',{roughness:.7,envMapIntensity:.3});for(let i=0;i<n;i++){const p=i%2?.38:.62;yum(x,-.09,z+i*d/n+.003,w*p-.003,.06,d/n-.007,dM,.006);yum(x+w*p+.003,-.09,z+i*d/n+.003,w*(1-p)-.003,.06,d/n-.007,dM,.006)}
 for(const a of[[x,z+d+.005,w,.02],[x-.025,z,.02,d]])canli(kutu(a[0],-.13,a[1],a[2],.02,a[3],LD,1)).castShadow=false;
 kutu(1.64,-.4,z+d-.02,1.52,.13,.38,M.koyu,1);for(let i=0;i<3;i++)yum(1.6,-.27,z+d-.015+i*.142,1.6,.04,.136,dM,.006); // bahceye inen basamak
 // sol kenarda ceviz perde duvar
 kutu(-1.12,-.03,8.95,.05,.05,3.55,M.koyu,1);kutu(-1.12,1.86,8.95,.05,.05,3.55,M.koyu,1);for(const q of[8.95,10.7,12.45])kutu(-1.12,-.03,q,.05,1.94,.05,M.koyu,1);for(let q=9.03;q<12.42;q+=.1)kutu(-1.115,.02,q,.04,1.84,.055,M.giris,1.1,true)}
const JM={};{const[X,Z]=JK,a=1.12,kare=(r,k,S=T.Shape)=>{const s=new S();s.moveTo(-r+k,-r);s.lineTo(r-k,-r);s.quadraticCurveTo(r,-r,r,-r+k);s.lineTo(r,r-k);s.quadraticCurveTo(r,r,r-k,r);s.lineTo(-r+k,r);s.quadraticCurveTo(-r,r,-r,r-k);s.lineTo(-r,-r+k);s.quadraticCurveTo(-r,-r,-r+k,-r);return s};
 const halka=(d,i,kd,ki,y,h,m,bv=0)=>{const s=kare(d,kd);s.holes.push(kare(i,ki,T.Path));const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:4,curveSegments:14});g.rotateX(-PI/2);return ekle(g,m,X,y,Z)};
 const akrilik=duz('#e9ebea',{roughness:.16,envMapIntensity:1});halka(a-.04,.98,.24,.2,-.03,.68,M.koyu);halka(a+.015,.93,.3,.26,.66,.05,akrilik,.02);halka(.95,.925,.24,.22,.1,.58,akrilik);halka(.94,.5,.24,.16,.1,.2,akrilik);
 kutu(X-.95,.06,Z-.95,1.9,.05,1.9,akrilik,1);for(const[q,r]of[[0,0],[1,PI/2],[2,PI],[3,-PI/2]])for(let u=-.86;u<.87;u+=.082){const g=grup(X,Z,r);kutu(u-.027,.0,a-.045,.054,.62,.026,M.giris,1.1,true,g)} // disi dikey ceviz
 for(const[x,z,r]of[[0,-.93,0],[-.93,0,PI/2],[0,.93,0]]){const g=grup(X+x,Z+z,r);yum(-.2,.69,-.05,.4,.075,.11,M.siyah,.03,g)} // baslik yastiklari
 for(const[i,h]of[[0,.2],[1,.4]]){const x=X+a+.42-i*.36,z=Z-1.08;kutu(x+.02,-.03,z+.02,.34,h-.04,.76,M.koyu,1);for(let k=0;k<4;k++)yum(x+.355,-.02+k*(h-.05)/4,z,.024,(h-.05)/4-.006,.8,M.giris,.004);for(const q of[z,z+.776])for(let k=0;k<4;k++)yum(x+.005,-.02+k*(h-.05)/4,q,.352,(h-.05)/4-.006,.024,M.giris,.004);for(let k=0;k<3;k++)yum(x-.005+k*.129,h-.065,z-.01,.123,.035,.82,M.giris,.006)}
 const jetM=duz('#d3dbdc',{roughness:.25,envMapIntensity:1}),jetK=duz('#8b979a',{roughness:.4});for(let k=0;k<4;k++)for(const[u,y]of[[-.42,.42],[-.14,.36],[.14,.36],[.42,.42]]){const g=grup(X,Z,k*PI/2);for(const[r,m,o]of[[.034,jetM,0],[.018,jetK,.004]]){const n=sil(u,0,0,r,r,.012,m,g);n.rotation.x=PI/2;n.position.set(u,y,.915-o)}} // su jetleri // basamak
 JM.isik=new T.MeshStandardMaterial({color:'#bff4ff',emissive:'#5fe0ff',emissiveIntensity:.8});{const s=kare(.936,.23);s.holes.push(kare(.926,.225,T.Path));const m=canli(ekle(new T.ShapeGeometry(s,14).rotateX(-PI/2),JM.isik,X,.612,Z));m.castShadow=false}
 const kup=cizim(512,(x,n)=>{const r=rnd(31);x.fillStyle='#000';x.fillRect(0,0,n,n);for(let i=0;i<9000;i++){const X=r()*n,Y=r()*n,R=1.2+r()*r()*6,k=Math.min(1,.05+1.25*Math.pow(.5+.5*Math.sin(X*.0245+.8*Math.sin(Y*.0123))*Math.cos(Y*.0245+.6*Math.sin(X*.0123)),2.6)),g=x.createRadialGradient(X,Y,R*.2,X,Y,R);g.addColorStop(0,`rgba(255,255,255,${.12*k})`);g.addColorStop(.75,`rgba(255,255,255,${.5*k})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}});kup.colorSpace=T.NoColorSpace;
 const sG=new T.ShapeGeometry(kare(.928,.225),14).rotateX(-PI/2);{const p=sG.attributes.position,u=sG.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.9+.5,p.getZ(i)/1.9+.5)}
 JM.suD=M.su.map.clone();JM.su=new T.MeshStandardMaterial({map:JM.suD,color:'#b9f1f6',emissive:'#1aa7bf',emissiveIntensity:.3,roughness:.04,envMapIntensity:1.5,transparent:true,opacity:.62});const su=canli(ekle(sG,JM.su,X,.6,Z));su.castShadow=false;
 JM.kopuk=[0,1].map(i=>{const t=kup.clone();t.needsUpdate=true;t.center.set(.5,.5);t.repeat.set(1.25-i*.4,1.25-i*.4);const m=new T.MeshStandardMaterial({color:'#fff',alphaMap:t,transparent:true,opacity:0,depthWrite:false,roughness:.6,emissive:'#bfeef5',emissiveIntensity:.15}),n=new T.Mesh(sG,m);n.position.set(X,.606+i*.008,Z);n.renderOrder=2+i;scene.add(n);SEFFAF.push(n);return{t,m,n}})}
// pergola: jakuzinin ustunde ince siyah cerceve ve citalar
{const x0=-.72,x1=1.96,z0=9.42,z1=12.2,y=2.36;for(const x of[x0,x1])for(const z of[z0,z1])kutu(x-.035,-.03,z-.035,.07,y+.03,.07,DM.koyu,1,false,catiG);for(const z of[z0,z1])kutu(x0-.035,y,z-.035,x1-x0+.07,.1,.07,DM.koyu,1,false,catiG);for(const x of[x0,x1])kutu(x-.035,y,z0,.07,.1,z1-z0,DM.koyu,1,false,catiG);for(let z=z0+.2;z<z1-.1;z+=.24)kutu(x0,y+.03,z,x1-x0,.09,.035,DM.ceviz,1.1,false,catiG)}
// sezlonglar ve sehpa
for(const x of[2.72,3.56]){const g=grup(x,11.45,-PI/2);yum(-.85,.16,-.3,1.7,.05,.6,M.koyu,.01,g);for(const a of[-.7,.65])kutu(a,-.03,-.27,.04,.19,.54,M.koyu,1,false,g);minder(.25,.25,0,1.15,.1,.58,M.bej,{n:6,b:.1},g);const m=minder(-.57,.4,0,.62,.1,.58,M.bej,{n:6,b:.1},g);m.rotation.z=-.62}
sil(3.14,-.03,10.36,.16,.13,.4,M.giris);sil(3.14,.37,10.36,.175,.175,.014,M.koyu);{const g=grup(3.14,10.36);yum(-.1,.384,-.07,.2,.05,.14,M.krem,.02,g)}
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
const DIKIM=(g,m,L,golge=true)=>{const n=new T.InstancedMesh(g,m,L.length),q=new T.Object3D(),c=new T.Color();L.forEach(([x,z,o=1,r=0,renk='#6f8f45',oy=o,oz=o,y=-.4],i)=>{q.position.set(x,y,z);q.rotation.y=r;q.scale.set(o,oy,oz);q.updateMatrix();n.setMatrixAt(i,q.matrix);if(m===yaprakM||m.userData.renk)n.setColorAt(i,c.set(renk))});n.castShadow=golge;n.receiveShadow=true;scene.add(n);if(m===yaprakM)SEFFAF.push(n);return n};
{const dal=(L)=>mergeGeometries(L.map(([x0,y0,z0,x1,y1,z1,a,b])=>{const v=new T.Vector3(x1-x0,y1-y0,z1-z0),g=new T.CylinderGeometry(b,a,v.length(),9);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()));return g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)}));
 // genis tacli agac, ince uzun agac
 const AG=[[-4.4,-2.2,1.05,.4,'#7d9a4a'],[3.4,-4.3,1.2,2,'#6d8c42'],[9.4,-3.7,.95,4,'#86a04f'],[16.7,-2.9,1.15,1.2,'#6d8c42'],[-4.6,7.4,.8,3,'#8aa552'],[-4.3,15.8,.92,5,'#7d9a4a'],[17.6,5.2,.72,2.5,'#86a04f'],[-12,-8,1.4,1,'#66843f'],[-2,-11,1.5,3,'#6d8c42'],[12,-11,1.45,0,'#66843f'],[24,-8,1.5,4,'#6d8c42'],[27,6,1.3,2,'#7d9a4a'],[-14,6,1.35,5,'#6d8c42'],[-13,19,1.2,1,'#7d9a4a'],[30,18,1.4,3,'#66843f'],[5,-19,1.6,2,'#66843f'],[20,-19,1.6,1,'#6d8c42'],[-14,-20,1.7,0,'#66843f'],[36,-6,1.6,4,'#6d8c42'],[-24,-3,1.6,2,'#66843f'],[-23,14,1.5,1,'#6d8c42']];
 DIKIM(kart([[0,3.5,0,1.45,1.15,1.4,190],[.85,2.95,.35,.95,.8,.9,90],[-.8,3.05,-.4,1,.85,.95,90],[.1,4.35,-.15,.95,.8,.95,80],[-.35,2.75,.85,.8,.62,.75,60]],5,.74),yaprakM,AG);
 DIKIM(dal([[0,0,0,.06,2.3,.02,.15,.1],[.05,2,0,.75,3.1,.3,.08,.04],[.05,1.9,0,-.7,3.1,-.35,.08,.04],[.05,2.2,0,.1,4,-.1,.09,.03]]),govdeM,AG);
 const IN=[];for(let i=0;i<7;i++)IN.push([-2.9,-.6+i*1.45,.92+(i%3)*.05,i*2,'#5d7a40']);for(let i=0;i<4;i++)IN.push([16.4,3.9+i*1.35,.7+(i%2)*.05,i,'#5d7a40']);DIKIM(kart([[0,1.55,0,.42,1.5,.42,150]],9,.42),yaprakM,IN);DIKIM(dal([[0,0,0,0,1.2,0,.05,.04]]),govdeM,IN,false);
 // cit: ayni dilim yan yana
 const CT_=[],cit=(x0,z0,x1,z1,h)=>{const u=Math.hypot(x1-x0,z1-z0),n=Math.round(u/1),r=x0===x1?PI/2:0;for(let i=0;i<n;i++){const f=(i+.5)/n;CT_.push([x0+(x1-x0)*f,z0+(z1-z0)*f,u/n,r+(i%2)*PI,i%3?'#55733a':'#5e7d3f',h,1])}};
 cit(-6,-5.2,19,-5.2,1.7);cit(-6,-5.2,-6,18.4,1.35);cit(19,-5.2,19,18.4,1.1);cit(-6,18.6,4.7,18.6,.62);cit(6.7,18.6,9.4,18.6,.62);cit(14.2,18.6,19,18.6,.62);
 DIKIM(kart([[0,.5,0,.5,.49,.31,145,true]],13,.2),yaprakM,CT_);
 // citin ici: sik yaprak dokulu, kenarlari yumusak, hafif yamuk govde. Uclarda yamukluk sifir, dilimler tam oturur
 {const g=new T.BoxGeometry(1,.97,.56,6,4,3).translate(0,.485,0),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),e=1-Math.pow(Math.abs(x*2),6),q=z*(1-.2*Math.pow(y/.97,5))+e*.03*Math.sin(x*11+y*8)*Math.sign(z);p.setXYZ(i,x,y-.07*Math.pow(Math.abs(z)/.28,4)*(y/.97)+e*.025*Math.sin(x*13+z*9)*(y>.9?1:0),q);u.setXY(i,u.getX(i)*1.6,u.getY(i)*1.6)}g.computeVertexNormals();
  cekM.userData.renk=1;DIKIM(g,cekM,CT_)}
 // yuvarlak calilar
 const YC=[[4.35,11.0,.5],[8.25,11.05,.55],[15.1,9.0,.6],[15.25,10.1,.45],[-2.2,12.9,.7],[-1.6,13.6,.5],[4.5,13.0,.42],[7.3,13.9,.45],[4.4,17.6,.6],[7.2,17.5,.55],[9.0,17.6,.5],[14.7,17.4,.6],[-1.9,9.2,.5]].map(([x,z,o],i)=>[x,z,o,i,['#6f8f45','#5f8048','#87a24e'][i%3]]);DIKIM(kart([[0,.62,0,.78,.66,.78,120]],21,.34),yaprakM,YC);
 // uzun otlar: ince, kivrik yapraklar
 {const r=rnd(51),P=[],N=[],C=[];for(let i=0;i<80;i++){const a=r()*6.283,e=.3+r()*1.25,h=.42+r()*.5,w=.0065,kx=(r()+r()-1)*.1,kz=(r()+r()-1)*.1,ca=Math.cos(a),sa=Math.sin(a),q=t=>[ca*e*.42*t*t+kx,h*(t-.3*t*t*e),sa*e*.42*t*t+kz];for(let k=0;k<4;k++){const[A,B]=[q(k/4),q((k+1)/4)],wa=w*(1-k/4.4),wb=w*(1-(k+1)/4.4),F=[[A,-wa],[A,wa],[B,wb],[B,-wb]].map(([p,o])=>[p[0]-sa*o,p[1],p[2]+ca*o]);for(const t of[0,1,2,0,2,3,0,2,1,0,3,2]){P.push(...F[t]);N.push(ca*.3,.9,sa*.3);const g=.07+1.05*F[t][1];C.push(g*(.72+.3*F[t][1]),g*.92,g*.6)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));const m=new T.MeshStandardMaterial({color:'#aea878',vertexColors:true,roughness:1,envMapIntensity:.3}),L=[];for(let i=0;i<8;i++)L.push([14.85+(i%2)*.3,3.9+i*.6,.95+(i%3)*.15,i]);for(let i=0;i<7;i++){L.push([4.55+(i%2)*.15,11.9+i*.82,.7+(i%3)*.12,i*2]);L.push([6.95-(i%2)*.15,11.7+i*.84,.7+(i%2)*.14,i*3])}for(let i=0;i<5;i++)L.push([-.6+i*.62,13.05+(i%2)*.18,.8+(i%2)*.2,i]);SEFFAF.push(DIKIM(g,m,L))}}
// ---- bahce tabani: tarhlar, evin dibindeki cakil, cim otlari ----
const tarhM=new T.MeshStandardMaterial({roughness:1,envMapIntensity:.15,color:'#6b5445',map:cizim(512,(x,n)=>{const r=rnd(71);x.fillStyle='#3a332c';x.fillRect(0,0,n,n);for(let i=0;i<4200;i++){const k=50+r()*130|0;x.save();x.translate(r()*n,r()*n);x.rotate(r()*6.3);x.fillStyle=`rgb(${k},${k*.86|0},${k*.72|0})`;x.fillRect(-6-r()*8,-2,12+r()*14,2+r()*4);x.restore()}})}),
 cakilM=new T.MeshStandardMaterial({roughness:.95,envMapIntensity:.25,color:'#a5a099',map:cizim(512,(x,n)=>{const r=rnd(72);x.fillStyle='#3c3a37';x.fillRect(0,0,n,n);for(let i=0;i<3000;i++){const k=95+r()*140|0,q=4+r()*7,X=r()*n,Y=r()*n;x.fillStyle='rgba(20,18,16,.5)';x.beginPath();x.ellipse(X+1.5,Y+2,q,q*.75,r()*3,0,7);x.fill();x.fillStyle=`rgb(${k},${k*.97|0},${k*.92|0})`;x.beginPath();x.ellipse(X,Y,q,q*.72,r()*3,0,7);x.fill()}})});
const TARH=[[4.28,11.45,.74,6.15],[6.42,11.45,.74,6.15],[-1.2,12.63,2.72,.8],[14.27,3.7,1.35,5.15]],CAKIL=[[-1.62,-.86,.55,9.55],[-1.07,-.86,11.72,.59],[10.13,-.27,.52,3.98],[10.65,3.16,4.06,.55]];
{const Y=-.4,kenar=([x,z,w,d],m,h)=>{kutu(x,Y,z,w,h,d,m,m===tarhM?.8:.9);for(const[a,b,c,e]of[[x,z,w,.012],[x,z+d-.012,w,.012],[x,z,.012,d],[x+w-.012,z,.012,d]])kutu(a,Y,b,c,h+.016,e,M.koyu,1)};for(const r of TARH)kenar(r,tarhM,.028);for(const r of CAKIL)kenar(r,cakilM,.022);
 const dolu=[...TARH,...CAKIL,[-1.2,-.4,15.5,9.3],[-1.2,8.7,5.3,4.4],[3.9,8.6,10.4,6.1],[9.8,14.5,4.1,5],[5.1,10.9,1.2,8],[9.8,3,4.9,1]],r=rnd(97),L=[],P=[],N=[];
 while(L.length<8500){const x=-5.6+r()*24.2,z=-4.8+r()*23.2;if(!dolu.some(q=>x>q[0]-.04&&x<q[0]+q[2]+.04&&z>q[1]-.04&&z<q[1]+q[3]+.04))L.push([x,z,.7+r()*.7,r()*6.283,['#4d6130','#5b6c38','#435828','#68713f'][r()*4|0]])}
 for(let i=0;i<5;i++){const a=r()*6.283,x=(r()-.5)*.2,z=(r()-.5)*.2,h=.028+r()*.034,w=.0045,c=Math.cos(a),q=Math.sin(a),e=.02+r()*.03;P.push(x-q*w,0,z+c*w,x+q*w,0,z-c*w,x+c*e,h,z+q*e);for(let k=0;k<3;k++)N.push(c*.2,.95,q*.2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));otM.userData.renk=1;SEFFAF.push(DIKIM(g,otM,L,false));
 // isi pompasi ve arka duvar feneri
 kutu(8.2,Y,-1.02,1.16,.06,.56,M.tas,1);yum(8.3,-.3,-.92,.96,.74,.34,M.koyu,.025);{const izgM=duz('#4a4d50',{roughness:.6}),p=grup(8.64,-.925);for(const[a,h,m,z]of[[.29,.012,M.siyah,0],[.05,.012,M.koyu,-.012]]){const n=sil(0,0,0,a,a,h,m,p);n.rotation.x=PI/2;n.position.set(0,.07,z)}for(const a of[.1,.17,.24,.3]){const n=ekle(new T.TorusGeometry(a,.004,5,36),izgM,0,.07,-.012,p);n.castShadow=false}for(let i=0;i<4;i++){const n=kutu(-.3,-.004,-.004,.6,.007,.007,izgM,1,false,p);n.position.set(0,.07,-.012);n.rotation.z=i*PI/4}}kutu(8.98,-.2,-.6,.09,.09,.27,M.koyu,1);for(let i=0;i<9;i++)kutu(9.0,-.2+i*.06,-.926,.19,.012,.01,M.siyah,1);
 yum(2.28,1.8,-.405,.1,.22,.07,M.koyu,.004);canli(kutu(2.295,1.792,-.39,.07,.008,.04,LD,1)).castShadow=false}
// ---- yol, kaldirim, sokak ----
{const Y=-.4;for(let i=0;i<9;i++)yum(vx+1.2,Y,vz+vd+.62+i*.85,1,.035,.6,M.tas,.01);
 const kal=duz('#85847e',{roughness:.95,envMapIntensity:.25,map:purD}),asf=duz('#3a3d40',{roughness:1,envMapIntensity:.15,map:purD});kutu(9.9,Y,19.15,3.9,.054,1.5,M.beton,1);for(let i=0;i<46;i++)kutu(-28+i*1.5+.006,Y,19.15,1.488,.05,1.5,kal,1);kutu(-28,Y,20.65,69,.06,.16,duz('#b9b8b2',{roughness:.9}),1);kutu(-60,Y-.035,20.81,140,.04,6.2,asf,1);for(let i=0;i<24;i++)canli(kutu(-28+i*3,Y+.006,23.85,1.5,.003,.12,M.cizgi,1)).castShadow=false;kutu(-28,Y,27.01,69,.06,.16,duz('#b9b8b2',{roughness:.9}),1);
 // posta kutusu ve cop kutusu
 kutu(7.62,Y,18.9,.05,1.05,.05,M.koyu,1);yum(7.46,.6,18.76,.37,.26,.3,M.koyu,.03);yum(7.5,.72,19.062,.29,.02,.006,LD,.002)}
// bahce isiklari: kisa direkler, gece yerde yumusak isik havuzu
const BI={amp:new T.MeshStandardMaterial({color:'#fff1d8',emissive:'#ffc27a',emissiveIntensity:3})};{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=10;i++)g.addColorStop(i/10,`rgba(255,${204-i*2},${142-i*3},${(.95*Math.pow(1-i/10,2.3)).toFixed(3)})`);x.fillStyle=g;x.fillRect(0,0,128,128);
 BI.yer=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:0,depthWrite:false,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,premultipliedAlpha:true});const L=[[4.85,11.9],[6.55,13.4],[4.85,14.9],[6.55,16.4],[4.85,17.9],[9.5,15.6],[14.15,17.2],[-1.6,12.95],[2.2,13.1]];
 for(const[a,z]of L){sil(a,-.4,z,.035,.035,.42,M.koyu);sil(a,.055,z,.06,.06,.02,M.koyu);const n=canli(sil(a,.0,z,.034,.034,.05,BI.amp));n.castShadow=false}
 const H2=[[-4.4,-2.2],[-4.6,7.4],[-4.3,15.8],[16.7,-2.9],[15.2,6.2],[2.33,-.75],...L],m=new T.InstancedMesh(new T.PlaneGeometry(3.6,3.6).rotateX(-PI/2),BI.yer,H2.length+1),q=new T.Matrix4();H2.forEach(([a,z],i)=>m.setMatrixAt(i,q.makeTranslation(a,-.352+i*.0003,z)));{const o=new T.Object3D();o.position.set(2.33,1.66,-.343);o.rotation.x=-PI/2;o.scale.setScalar(.5);o.updateMatrix();m.setMatrixAt(H2.length,o.matrix)}m.renderOrder=1;scene.add(m);SEFFAF.push(m);BI.m=m}
// ufuk: disaridan bakinca evin arkasindaki uzak agaclar
const ufukD=[orman(true,1),orman(false,1)],ufuk=(()=>{const g=new T.CylinderGeometry(88,88,30,72,1,true),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*4);for(const o of ufukD)o.wrapS=T.RepeatWrapping;const m=new T.Mesh(g,ormanM.clone());m.position.set(7,11.5,6);scene.add(m);SEFFAF.push(m);return m})();
ODA.push({ad:'Bahce',r:BH});
// gunduz ile gece arasinda yumusak gecen dis malzemeler
const GKR=(a,b)=>[new T.Color(a),new T.Color(b)],LK=GKR('#fff6e8','#55524d'),GB=[0,new T.Color('#9cc4dd').multiply(new T.Color('#d9dcd6'))],GU=GKR('#ffffff','#d9dcd6'),GY=GKR('#8794a0','#ffffff'),GO=GKR('#b2bdb6','#ffffff'),gunKare=d=>{const g=+gunduz,q=1-Math.exp(-4*d),ic=kip==='ic';
 for(const m of[yaprakM,cekM])m.color.lerp(GY[g],q);otM.color.lerp(GO[g],q);for(const m of[LD,DM.led]){m.emissiveIntensity+=((g?0:2.2)-m.emissiveIntensity)*q;m.color.lerp(LK[g],q)}toprakM.emissiveMap??=toprakM.map;toprakM.emissiveIntensity+=((g?0:1)-toprakM.emissiveIntensity)*q;BI.yer.color.setScalar(g?1.5:11);
 const u=ufuk.material;u.map=ufukD[g];u.color.copy(GU[g]);if(g&&!ic)scene.background.copy(GB[1]);
 const cam_=g&&!ic&&catiK>.5;M.cam.opacity+=((cam_?.42:.1)-M.cam.opacity)*q;M.cam.roughness=cam_?.07:.35;M.cam.envMapIntensity=cam_?1.1:.3};
// ---- cati: 1 kapali, 0 acik. Yatay bir kesit yukaridan asagi iner ----
let catiK=1;const catiKare=d=>{gunKare(d);const h=kip==='ic'?1:kip==='gecis'?0:mod==='dis'?1:0;if(catiK!==h){catiK=az||kip==='ic'?h:T.MathUtils.clamp(catiK+Math.sign(h-catiK)*d/1.05,0,1)}const k=catiK,e=k*k*(3-2*k);kesit.constant=k===1?9:H-.35+e*(AY-H+.75);catiG.visible=k>0;tavanG.visible=kip==='ic'||(kip==='ust'&&k===1);ufuk.visible=kip!=='ic'};
