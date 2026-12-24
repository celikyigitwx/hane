// ---- cizim ----
let W=1,H_=1;const hedef=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:4}),bes=new EffectComposer(renderer,hedef);bes.addPass(new RenderPass(scene,cam));
const ao=new GTAOPass(scene,cam,1,1);ao.updateGtaoMaterial({radius:.25,distanceExponent:1,thickness:.25,scale:1,samples:16});ao.blendIntensity=.9;{const ov=ao.overrideVisibility.bind(ao);ao.overrideVisibility=()=>{ov();for(const n of SEFFAF)n.visible=false}}bes.addPass(ao);
bes.addPass(new UnrealBloomPass(new T.Vector2(1,1),.18,.5,1.35));bes.addPass(new OutputPass());
// acilis: ev uzaktan gorunur, yuklendikce yaklasir, hazir olunca yerine suzulur
const ustU=()=>Math.max(51,56/cam.aspect),YON=new T.Spherical().setFromVector3(new T.Vector3(.5,1.55,1).normalize());let giris=null;const girisYer=(u,k)=>{const s=YON.clone();s.radius=u;s.theta+=.95*k;s.phi+=.28*k;cam.position.setFromSpherical(s).add(merkez);cam.lookAt(merkez)},girisBit=()=>{if(!giris)return;giris=null;girisYer(ustU(),0);kontrol.enabled=true;document.body.classList.remove('giris')};
function boyut(){W=$('sahne').clientWidth;H_=$('sahne').clientHeight;renderer.setSize(W,H_);bes.setPixelRatio(renderer.getPixelRatio());bes.setSize(W,H_);cam.aspect=W/H_;if(kip==='ic')cam.fov=fovIc();cam.updateProjectionMatrix();if(kip==='ust'&&!giris){const u=ustU(),y=cam.position.lengthSq()?cam.position.clone().sub(merkez).normalize():new T.Vector3(.5,1.55,1).normalize();cam.position.copy(merkez).addScaledVector(y,u);kontrol.update()}}
addEventListener('resize',boyut);boyut();
const saat=new T.Clock(),v=new T.Vector3(),ye=(a,b,h,d)=>a+(b-a)*(1-Math.exp(-h*d)),ac=(a,b)=>{let f=(a-b)%(2*PI);if(f>PI)f-=2*PI;if(f<-PI)f+=2*PI;return f};let t=0,ad=0,sonD='',sayac=0;
const cIc=new T.Color('#b39a80'),cTopIc=new T.Color('#7d8560'),R=(a,b)=>[new T.Color(a),new T.Color(b)],cGok=R('#8fa9c9','#fff4e2'),cAy=R('#a9c1e8','#ffe7c4'),cArka=R('#0d141d','#4f6540'),cTop=R('#0d1318','#47593a');
const gunU=new T.Vector3(17,18,13),gunB=new T.Vector3(-9,11,-12),gunD=new T.Vector3(20,11,-10); // icerideyken gunes odanin penceresinden girer
const GECEM=[[cimM,'#97a878','#39475a'],[M.tas,M.tas.color,TARZ==='b'?'#3a3b3f':'#56555a'],[M.dis,M.dis.color,'#8d8371'],[M.tepe,M.tepe.color,TARZ==='a'?'#a9a8ab':'#2a2624']].map(([m,a,b])=>({m,r:[new T.Color(b),new T.Color(a)]}));
function benKare(d){let ix=0,iz=0;const B=k=>tus.has(k);if(B('ArrowLeft'))ben.yaw+=1.9*d;if(B('ArrowRight'))ben.yaw-=1.9*d;if(B('KeyW')||B('ArrowUp'))iz=1;if(B('KeyS')||B('ArrowDown'))iz=-1;if(B('KeyA'))ix=-1;if(B('KeyD'))ix=1;
 if(ix||iz){ben.yol=[];ben.son=null;const n=Math.hypot(ix,iz),s=1.7*d/n,S=Math.sin(ben.yaw),C=Math.cos(ben.yaw),dx=(-S*iz+C*ix)*s,dz=(-C*iz-S*ix)*s;if(!kapiYol(ben.x,ben.z,dx,dz));else if(Gi[hucre(ben.x+dx,ben.z)])ben.x+=dx;if(kapiYol(ben.x,ben.z,dx,dz)&&Gi[hucre(ben.x,ben.z+dz)])ben.z+=dz}
 else if(ben.yol.length){const[hx,hz]=ben.yol[0],dx=hx-ben.x,dz=hz-ben.z,Q=Math.hypot(dx,dz),s=1.75*d;if(Q<=s){ben.x=hx;ben.z=hz;ben.yol.shift()}else{if(kapiYol(ben.x,ben.z,dx,dz)){ben.x+=dx/Q*s;ben.z+=dz/Q*s}if(ben.don){ben.yaw+=ac(Math.atan2(-dx,-dz),ben.yaw)*Math.min(1,4*d);ben.pitch=ye(ben.pitch,-.12,3,d)}}}
 else if(ben.son){const f=ac(ben.son[0],ben.yaw);ben.yaw+=f*Math.min(1,4*d);ben.pitch=ye(ben.pitch,ben.son[1],4,d);if(Math.abs(f)<.01)ben.son=null}
 const o=odaBul(ben.x,ben.z);if(o!==oda){oda=o;secili();isikYaz()}cam.position.set(ben.x,GOZ+yukseklik(ben.x,ben.z),ben.z);cam.quaternion.setFromEuler(eu.set(ben.pitch,ben.yaw,0))}
const etB=[...$('etler').children].map(b=>({b,ad:b.dataset.o,r:ODA.find(o=>o.ad===b.dataset.o).r}));
// duvarin arkasinda kalan esyanin simgesi gosterilmez
const gIs=new T.Ray(),gN=new T.Vector3(),gorulur=p=>{gIs.origin.copy(cam.position);gIs.direction.copy(p).sub(cam.position);const L=gIs.direction.length()-.3;gIs.direction.normalize();return!duvarK.some(b=>gIs.intersectBox(b,gN)&&gN.distanceTo(cam.position)<L)};
// dokunma noktalari en az 46 px arayla: cakisan ikili birbirinden esit itilir
const ARA=46,gorunen=[],ayir=ust=>{const E=ust?etB.map(e=>e.b).filter(b=>b.k&&b.k.w):[];
 // once oda etiketleri birbirinden, sonra simgeler hem birbirinden hem etiketlerden ayrilir
 for(let n=0;n<14;n++){let is=false;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=E[i].k,b=E[j].k,dx=b.x-a.x,dy=b.y-a.y,ox=(a.w+b.w)/2+4-Math.abs(dx),oy=(a.h+b.h)/2+4-Math.abs(dy);if(ox<=0||oy<=0)continue;is=true;if(oy<=ox){const q=oy/2*(dy<0?-1:1);a.y-=q;b.y+=q}else{const q=ox/2*(dx<0?-1:1);a.x-=q;b.x+=q}}for(const b of E){b.k.x=T.MathUtils.clamp(b.k.x,b.k.w/2+4,W-b.k.w/2-4);b.k.y=T.MathUtils.clamp(b.k.y,W<700?84:110,H_-(W<700?84:110))}if(!is)break}
 for(let n=0;n<40;n++){let is=false;for(let i=0;i<gorunen.length;i++){const a=gorunen[i];for(let j=i+1;j<gorunen.length;j++){const b=gorunen[j];let dx=b.px-a.px,dy=b.py-a.py,u=Math.hypot(dx,dy);if(u>=ARA-.2)continue;is=true;if(u<.01){dx=1;dy=0;u=1}const k=(ARA-Math.min(u,ARA))/2/u;a.px-=dx*k;a.py-=dy*k;b.px+=dx*k;b.py+=dy*k}
  for(const b of E){const dx=a.px-b.k.x,dy=a.py-b.k.y,ox=b.k.w/2+18-Math.abs(dx),oy=b.k.h/2+18-Math.abs(dy);if(ox<=0||oy<=0)continue;is=true;if(oy<=ox)a.py+=oy*(dy<0?-1:1);else a.px+=ox*(dx<0?-1:1)}}
  for(const c of gorunen){c.px=T.MathUtils.clamp(c.px,24,W-24);c.py=T.MathUtils.clamp(c.py,70,H_-86)}if(!is)break}};
// ay/gunes golgesi butun evi yeniden cizer: bir sey kimildiyorsa 30, durgunsa 4 kez/sn
ay.shadow.autoUpdate=false;ay.shadow.needsUpdate=true;let golgeS=0,golgeT=null;
const golgeKare=d=>{golgeS+=d;const h=CZ.some(c=>c.ciz&&c.tur!=='isi'&&Math.abs(c.k-c.acik)>.004);if(golgeT!==tavanG.visible||golgeS>(h?.03:.25)){golgeT=tavanG.visible;golgeS=0;ay.shadow.needsUpdate=true}};
const HIZ={ara:13};let sonK=0; // 120-165 Hz ekranda bos yere iki kat cizme
function kare(an=0){if(an-sonK<HIZ.ara)return;sonK=an;const d=Math.min(saat.getDelta(),.05);
 if(HAL?.sabit){if(!HAL.oturdu){HAL.oturdu=true;for(let i=0;i<240;i++){t=HAL.T;adim(.05)}$('ipucu').style.opacity=kip==='ust'?1:0;setTimeout(()=>window.halHazir=true,2500)}t=HAL.T-d}
 adim(d);bes.render(d)}
function adim(d){t+=d;
 const ic=kip==='ic',ev=ic&&oda!=='Park',g=+gunduz,pk=ev&&g?CZ.find(c=>c.tur==='panjur'&&c.oda===oda)?.k??1:1;kapiKapat();
 if(giris){giris.t=Math.min(1,giris.t+d/2.8);const k=1-giris.t,e=k*k*k;girisYer(ustU()+(giris.u-ustU())*e,giris.k*e);if(giris.t===1)girisBit()}else if(kip==='ust')kontrol.update();else if(gecis){const G=gecis;G.t=Math.min(1,G.t+d/1.7);const k=G.t*G.t*(3-2*G.t);cam.position.lerpVectors(G.p0,G.p,k);cam.quaternion.slerpQuaternions(G.q0,G.q,k);cam.fov=G.f0+(G.fov-G.f0)*k;cam.updateProjectionMatrix();if(G.t===1){gecis=null;G.bit()}}else if(ic)benKare(d);
 for(const l of LMB){l.l.intensity=ye(l.l.intensity,l.acik?l.tam*(g?.22:1):0,7,d);for(const m of l.amp)m.emissiveIntensity=ye(m.emissiveIntensity,l.acik?(m.side===T.DoubleSide?(g?.35:.5):3):0,7,d)}
 const LO=LMB.filter(l=>l.oda===oda&&!l.dis&&l.amp.length),yan=ic?LO.filter(l=>l.acik).length/Math.max(1,LO.length):0,or=ODA.find(o=>o.ad===oda)?.r;if(or)ortam.position.set(or[0]+or[2]/2,1.5,or[1]+or[3]/2);ortam.intensity=ye(ortam.intensity,ic?yan*(/Salon|Banyo/.test(oda)?3.2:2.1)+g*({Salon:6,Banyo:5.7,Mutfak:3.8}[oda]||2.2)*(.12+.88*pk):0,5,d);ortam.color.set(g&&!yan?'#fff4e6':'#ffcf9f');
 gok.intensity=ye(gok.intensity,ev?(g?.3+1.3*pk:.34):g?.85:.5,3,d);gok.color.lerp(ev&&!g?cIc:cGok[g],.08);ay.intensity=ye(ay.intensity,g?(ev?6.2:3.4):.75,3,d);ay.color.lerp(cAy[g],.05);ay.position.lerp(g&&ev?(/Oda|Banyo/.test(oda)?gunD:gunB):gunU,.12);scene.background.lerp(cArka[g],.05);toprakM.color.lerp(ic&&g?cTopIc:cTop[g],.08);for(const q of GECEM)q.m.color.lerp(q.r[g],.06);scene.environmentIntensity=ye(scene.environmentIntensity,g?.14+.36*pk:ev?.2:.5,3,d);
 isaret.material.opacity=ben.yol.length&&!ben.don?.9:ye(isaret.material.opacity,0,5,d);
 katmanKare(d);
 for(const c of CZ)if(c.ciz){c.k=ye(c.k,+c.acik,c.hiz||6,d);c.ciz(c,az?0:t,d)}havuzKare();suM.uniforms.t.value=az?0:t;suM.uniforms.p.value=ye(suM.uniforms.p.value,g?.95:.3+yan*.45,4,d);
 const yarim=(sayac+=d)>.5;if(yarim){sayac=0;guncelle();Durum.bak()}Adres.kare(yarim);golgeKare(d);
 cam.updateMatrixWorld();const ust=kip==='ust'&&!giris;if(kip==='ust')for(const{b,ad,r}of etB){v.set(r[0]+r[2]/2,.6,r[1]+r[3]*(ad==='Park'?.22:.66)).project(cam);b.k={x:(v.x+1)/2*W,y:(1-v.y)/2*H_,w:b.offsetWidth-(dar()&&b.offsetWidth?10:0),h:b.offsetHeight-(dar()?12:0)}}
 gorunen.length=0;for(const c of CZ){const a=ic?burada(c)&&gorulur(c.vur.center):ust&&pinli(c);if(a){v.copy(c.vur.center).project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H_;c.gor=v.z<1&&x>20&&x<W-20&&y>(ic?90:50)&&y<H_-(ic?90:70);if(c.gor){c.px=x;c.py=y;gorunen.push(c)}}else c.gor=false;const s=c.gor?'visible':'hidden';if(c.nokta.style.visibility!==s)c.nokta.style.visibility=s}
 ayir(kip==='ust');if(kip==='ust')for(const{b}of etB)b.style.transform=`translate(${(b.k.x-b.k.w/2).toFixed(1)}px,${(b.k.y-b.k.h/2).toFixed(1)}px)`;for(const c of gorunen)c.nokta.style.transform=`translate(${(c.px-22).toFixed(1)}px,${(c.py-22).toFixed(1)}px)`}
