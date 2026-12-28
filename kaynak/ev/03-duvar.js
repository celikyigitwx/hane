// ---- duvarlar: plan verisinden, tam yukseklik ----
const H=2.6,KP=2.45,dl=EV.ac.map(o=>{const pen=o.k==='pen',h=o.o==='h',b=!pen?0:h&&o.p>8?1.02:h?(o.a<5?.03:.95):o.p<0?(o.a>5?1.02:.03):(o.a>5?.72:.03);return{...o,pen,b,h:o.k==='bos'?H:(o.u||KP)-b}}); // acikliklar ayni cizgide biter; o.u verilirse (mutfak: ustunden dolap gecer) orada
const parca=(a0,a1,y0,y1,L)=>{const r=[];let c=a0;for(const d of L.filter(d=>d.a+d.w>a0&&d.a<a1).sort((a,b)=>a.a-b.a)){if(d.a>c)r.push([c,d.a,y0,y1]);if(d.b>y0)r.push([d.a,d.a+d.w,y0,Math.min(d.b,y1)]);if(d.b+d.h<y1)r.push([d.a,d.a+d.w,Math.max(y0,d.b+d.h),y1]);c=d.a+d.w}if(c<a1)r.push([c,a1,y0,y1]);return r};
const K=(o,u0,u1,y0,y1,n0,n1,m,k=1.2,dik=false,ust)=>o==='h'?kutu(u0,y0,n0,u1-u0,y1-y0,n1-n0,m,k,dik,ust):kutu(n0,y0,u0,n1-n0,y1-y0,u1-u0,m,k,dik,ust);
const duvarK=[]; // tiklama icin
for(const[o,u0,u1,n0,n1]of EV.duv){
 const D=dl.filter(d=>d.o===o&&Math.abs(d.p-n0)<.01);
 for(const[a,b,y0,y1]of parca(u0,u1,0,H,D)){K(o,a,b,y0,y1,n0,n1,M.yesil,1.8);duvarK.push(o==='h'?new T.Box3(new T.Vector3(a,y0,n0),new T.Vector3(b,y1,n1)):new T.Box3(new T.Vector3(n0,y0,a),new T.Vector3(n1,y1,b)))}
 K(o,u0-(o==='h'?.03:0),u1+(o==='h'?.03:0),H,H+.04,n0-.01,n1+.01,M.tepe,1.2)}
// dis kaplama ve kose direkleri
for(const[o,u0,u1,n,s]of EV.dis){const D=dl.filter(d=>d.o===o&&(Math.abs(d.p-n)<.01||Math.abs(d.q-n)<.01));for(const[a,b,y0,y1]of parca(u0,u1,0,H,D))K(o,a,b,y0,y1,s<0?n-.035:n,s<0?n:n+.035,M.dis,1.5)}
// ic yuzler: odanin boyasi 12 mm kabuk, altinda 2 cm golge derzi, supurgelik yok
const ODA=EV.oda.map(o=>({ad:o.ad,r:o.r[0]}));
for(const o of ODA){const[x,z,w,d]=o.r,ban=o.ad==='Banyo',t=.012;
 for(const[e,u0,u1,n,s,D]of[['h',x,x+w,z,1,dl.filter(q=>q.o==='h'&&Math.abs(q.q-z)<.01)],['h',x,x+w,z+d,-1,dl.filter(q=>q.o==='h'&&Math.abs(q.p-z-d)<.01)],['v',z,z+d,x,1,dl.filter(q=>q.o==='v'&&Math.abs(q.q-x)<.01)],['v',z,z+d,x+w,-1,dl.filter(q=>q.o==='v'&&Math.abs(q.p-x-w)<.01)]]){
  const B=(a,b,y0,y1,k,mt,uk)=>ban&&mt===M.fayans?e==='h'?karo(a,y0,s>0?n:n-k,b-a,y1-y0,k,mt,1.43):karo(s>0?n:n-k,y0,a,k,y1-y0,b-a,mt,1.43):K(e,a,b,y0,y1,s>0?n:n-k,s>0?n+k:n,mt,uk);
  for(const[a,b,y0,y1]of parca(u0,u1,.02,H,D))B(a,b,y0,y1,t,ban?M.fayans:M.yesil,1.8);
  for(const[a,b,y0,y1]of parca(u0,u1,0,.02,D))B(a,b,y0,y1,.002,M.koyu,1)}}
// kapilar ve pencereler
const KAPI=[];
for(const o of dl){if(o.k==='bos')continue;const e=o.o,a=o.a,b=o.a+o.w,ust=o.b+o.h,dis=o.q-o.p>.2,k0=o.p-.004,k1=o.q+.004;
 if(o.pen){const n=o.p<0?o.p+.09:o.q-.09,F=(u0,u1,y0,y1,k=.035)=>K(e,u0,u1,y0,y1,n-k,n+k,M.koyu,1),c0=.045;F(a,b,o.b,o.b+c0);F(a,b,ust-c0,ust);F(a,a+c0,o.b,ust);F(b-c0,b,o.b,ust);{const n_=Math.round(o.w/1.25);for(let i=1;i<n_;i++){const q=a+o.w*i/n_;F(q-.018,q+.018,o.b,ust)}}
  const sol=o.p<0;K(e,a+.002,b-.002,o.b,o.b+.022,sol?n+.03:o.p-.03,sol?o.q+.03:n-.03,M.mese,1);
  const c=K(e,a+.04,b-.04,o.b+.04,ust-.04,n-.004,n+.004,M.cam);canli(c).castShadow=false}
 else{for(const[u0,u1,y0,y1]of[[a,a+.018,0,ust],[b-.018,b,0,ust],[a,b,ust-.018,ust]])K(e,u0,u1,y0,y1,k0-.01,k1+(dis?.048:.01),dis?M.koyu:M.mese,1,true);
  if(o.k==='kapi'){const u=o.m==='a'?a+(dis?.042:.021):b-.021,f=dis?(o.p+o.q)/2:o.t>0?o.q:o.p,g=new T.Group();e==='h'?g.position.set(u,0,f):g.position.set(f,0,u);
  const W=o.w-(dis?.064:.042),kapaliA=e==='h'?(o.m==='a'?0:PI):(o.m==='a'?-PI/2:PI/2),acikA=e==='h'?-o.t*PI/2:o.t>0?0:PI;g.rotation.y=dis?kapaliA:acikA;scene.add(g);
  kutu(0,.008,-.02,W,KP-.03,.04,dis?M.kapi:M.mese,1.2,true,g);for(const q of[-1,1]){if(dis){kutu(W-.12,.7,q>0?.05:-.075,.025,1.1,.025,M.koyu,1,false,g);for(const y of[.8,1.65])kutu(W-.117,y,q>0?.02:-.05,.018,.018,.03,M.koyu,1,false,g)}else{kutu(W-.075,.99,q>0?.02:-.05,.02,.02,.03,M.koyu,1,false,g);yum(W-.18,.99,q>0?.045:-.063,.125,.02,.018,M.koyu,.006,g)}}
  canliG(g);const yan=n=>{const[x,z]=e==='h'?[a+o.w/2,n]:[n,a+o.w/2];return ODA.find(q=>x>q.r[0]&&x<q.r[0]+q.r[2]&&z>q.r[1]&&z<q.r[1]+q.r[3])?.ad},od=[yan(o.p-.3),yan(o.q+.3)].find(q=>q&&(dis||q!=='Antre')),bol=e==='h'?[a,o.p-.3,o.w,o.q-o.p+.6]:[o.p-.3,a,o.q-o.p+.6,o.w],kol=o.m==='a'?b-.14:a+.14;
  KAPI.push({g,oda:od,dis,kapaliA,acikA,bol,orta:[bol[0]+bol[2]/2,bol[1]+bol[3]/2],kol:e==='h'?[kol,1.05,f]:[f,1.05,kol],kutu:e==='h'?new T.Box3(new T.Vector3(a,0,f-.03),new T.Vector3(b,KP,f+.03)):new T.Box3(new T.Vector3(f-.03,0,a),new T.Vector3(f+.03,KP,b))})}}}
// perdeler: hep acik durur, yalniz pencerenin iki yaninda
const perde=(o,s)=>{const n=s>0?o.q:o.p,y1=2.56,h=y1-.03,w=.42;for(const c of[o.a-.12,o.a+o.w+.12]){const g=new T.PlaneGeometry(w,h,48,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)/w*PI*11)*.028);g.computeVertexNormals();const m=o.o==='h'?ekle(g,M.keten,c,.03+h/2,n+s*.12):ekle(g,M.keten,n+s*.12,.03+h/2,c);if(o.o==='v')m.rotation.y=PI/2}
 const r=ekle(new T.CylinderGeometry(.014,.014,o.w+.85,12),M.pirinc,0,y1+.01,0);o.o==='h'?(r.rotation.z=PI/2,r.position.set(o.a+o.w/2,y1+.01,n+s*.12)):(r.rotation.x=PI/2,r.position.set(n+s*.12,y1+.01,o.a+o.w/2))};
for(const o of dl)if(o.pen&&((o.o==='v'&&o.p<0&&o.a<4)||(o.o==='v'&&o.p>9&&(o.a<4||o.p>13))))perde(o,o.p<0?1:-1);
// panjurlar: camin disinda, kutudan asagi inen citalar. ciz(k): k=1 tam acik, 0 tam kapali
const PANJUR=[],panjurM=duz('#33363a',{metalness:.35,roughness:.5,envMapIntensity:.6});
for(const o of dl)if(o.pen){const dis=o.p<0?o.p:o.q,s=o.p<0?1:-1,ust=o.b+o.h-.1,ort=o.a+o.w/2,B=(u0,u1,y0,y1,a,b)=>K(o.o,u0,u1,y0,y1,Math.min(dis+s*a,dis+s*b),Math.max(dis+s*a,dis+s*b),M.koyu,1);
 B(o.a,o.a+o.w,ust,ust+.1,-.03,.05);for(const u of[o.a,o.a+o.w-.028])B(u,u+.028,o.b,ust,.002,.045);
 const top=ust-o.b,N=Math.round(top/.055),a=top/N,g=o.o==='h'?new T.BoxGeometry(o.w-.06,a-.003,.014):new T.BoxGeometry(.014,a-.003,o.w-.06),m=new T.InstancedMesh(g,panjurM,N),x4=new T.Matrix4();let son=-1;m.castShadow=m.receiveShadow=true;scene.add(m);
 const ciz=k=>{if(Math.abs(k-son)<.0015)return;son=k;const in_=(1-k)*top;for(let i=0;i<N;i++){const y=ust-in_+(i+.5)*a;y>ust+a*.4?x4.makeScale(0,0,0):x4.identity();o.o==='h'?x4.setPosition(ort,y,dis+s*.024):x4.setPosition(dis+s*.024,y,ort);m.setMatrixAt(i,x4)}m.instanceMatrix.needsUpdate=true};
 ciz(0);m.computeBoundingSphere();ciz(1);const ic=o.p<0?o.q+.3:o.p-.3,[px,pz]=o.o==='h'?[ort,ic]:[ic,ort];PANJUR.push({oda:ODA.find(q=>px>q.r[0]&&px<q.r[0]+q.r[2]&&pz>q.r[1]&&pz<q.r[1]+q.r[3])?.ad,ciz})}
