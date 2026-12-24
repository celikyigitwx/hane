// ---- duvarlar: plan verisinden, tam yukseklik ----
const H=2.6,KP=2.45,dl=EV.ac.map(o=>{const pen=o.k==='pen',h=o.o==='h',b=!pen?0:h&&o.p>8?1.02:h?(o.a<5?.03:.95):o.p<0?(o.a>5?1.02:.03):(o.a>5?.72:.03);return{...o,pen,b,h:o.k==='bos'?H:KP-b}}); // butun acikliklar tek cizgide biter: 2,15
const parca=(a0,a1,y0,y1,L)=>{const r=[];let c=a0;for(const d of L.filter(d=>d.a+d.w>a0&&d.a<a1).sort((a,b)=>a.a-b.a)){if(d.a>c)r.push([c,d.a,y0,y1]);if(d.b>y0)r.push([d.a,d.a+d.w,y0,Math.min(d.b,y1)]);if(d.b+d.h<y1)r.push([d.a,d.a+d.w,Math.max(y0,d.b+d.h),y1]);c=d.a+d.w}if(c<a1)r.push([c,a1,y0,y1]);return r};
const K=(o,u0,u1,y0,y1,n0,n1,m,k=1.2,dik=false,ust)=>o==='h'?kutu(u0,y0,n0,u1-u0,y1-y0,n1-n0,m,k,dik,ust):kutu(n0,y0,u0,n1-n0,y1-y0,u1-u0,m,k,dik,ust);
const duvarK=[]; // tiklama icin
for(const[o,u0,u1,n0,n1]of EV.duv){
 const D=dl.filter(d=>d.o===o&&Math.abs(d.p-n0)<.01);
 for(const[a,b,y0,y1]of parca(u0,u1,0,H,D)){K(o,a,b,y0,y1,n0,n1,M.yesil,1.8);duvarK.push(o==='h'?new T.Box3(new T.Vector3(a,y0,n0),new T.Vector3(b,y1,n1)):new T.Box3(new T.Vector3(n0,y0,a),new T.Vector3(n1,y1,b)))}
 K(o,u0-(o==='h'?.05:0),u1+(o==='h'?.05:0),H,H+.04,n0-.01,n1+.01,M.tepe,1.2)}
// dis kaplama ve kose direkleri
for(const[o,u0,u1,n,s]of EV.dis){const D=dl.filter(d=>d.o===o&&(Math.abs(d.p-n)<.01||Math.abs(d.q-n)<.01));for(const[a,b,y0,y1]of parca(u0,u1,0,H,D))K(o,a,b,y0,y1,s<0?n-.035:n,s<0?n:n+.035,M.dis,1.5)}
// ic yuzler: odanin boyasi 12 mm kabuk, altinda 2 cm golge derzi, supurgelik yok
const ODA=EV.oda.map(o=>({ad:o.ad,r:o.r[0]}));
for(const o of ODA){const[x,z,w,d]=o.r,ban=o.ad==='Banyo',t=.012;
 for(const[e,u0,u1,n,s,D]of[['h',x,x+w,z,1,dl.filter(q=>q.o==='h'&&Math.abs(q.q-z)<.01)],['h',x,x+w,z+d,-1,dl.filter(q=>q.o==='h'&&Math.abs(q.p-z-d)<.01)],['v',z,z+d,x,1,dl.filter(q=>q.o==='v'&&Math.abs(q.q-x)<.01)],['v',z,z+d,x+w,-1,dl.filter(q=>q.o==='v'&&Math.abs(q.p-x-w)<.01)]]){
  const B=(a,b,y0,y1,k,mt,uk)=>ban&&mt===M.fayans?e==='h'?karo(a,y0,s>0?n:n-k,b-a,y1-y0,k,mt,1.5):karo(s>0?n:n-k,y0,a,k,y1-y0,b-a,mt,1.5):K(e,a,b,y0,y1,s>0?n:n-k,s>0?n+k:n,mt,uk);
  for(const[a,b,y0,y1]of parca(u0,u1,.02,H,D))B(a,b,y0,y1,t,ban?M.fayans:M.yesil,1.8);
  for(const[a,b,y0,y1]of parca(u0,u1,0,.02,D))B(a,b,y0,y1,.002,M.koyu,1)}}
// kapilar ve pencereler
for(const o of dl){if(o.k==='bos')continue;const e=o.o,a=o.a,b=o.a+o.w,ust=o.b+o.h,dis=o.q-o.p>.2,k0=o.p-.004,k1=o.q+.004;
 if(o.pen){const n=o.p<0?o.p+.09:o.q-.09,F=(u0,u1,y0,y1,k=.035)=>K(e,u0,u1,y0,y1,n-k,n+k,M.koyu,1),c0=.045;F(a,b,o.b,o.b+c0);F(a,b,ust-c0,ust);F(a,a+c0,o.b,ust);F(b-c0,b,o.b,ust);{const n_=Math.round(o.w/1.25);for(let i=1;i<n_;i++){const q=a+o.w*i/n_;F(q-.018,q+.018,o.b,ust)}}
  const sol=o.p<0;K(e,a+.002,b-.002,o.b,o.b+.022,sol?n+.03:o.p-.03,sol?o.q+.03:n-.03,M.mese,1);
  const c=K(e,a+.04,b-.04,o.b+.04,ust-.04,n-.004,n+.004,M.cam);canli(c).castShadow=false}
 else{for(const[u0,u1,y0,y1]of[[a,a+.018,0,ust],[b-.018,b,0,ust],[a,b,ust-.018,ust]])K(e,u0,u1,y0,y1,k0-.01,k1+.01,dis?M.koyu:M.mese,1,true);
  if(o.k==='kapi'){const u=o.m==='a'?a+.021:b-.021,f=dis?(o.p+o.q)/2:o.t>0?o.q:o.p,g=new T.Group();e==='h'?g.position.set(u,0,f):g.position.set(f,0,u);
  const W=o.w-.042,yon=o.m==='a'?1:-1;if(e==='h')g.rotation.y=dis?(yon>0?0:PI):-o.t*PI/2;else g.rotation.y=dis?0:(o.t>0?0:PI);scene.add(g);
  kutu(0,.008,-.02,W,KP-.03,.04,M.mese,1.2,true,g);for(const q of[-1,1]){if(dis){kutu(W-.12,.7,q>0?.05:-.075,.025,1.1,.025,M.koyu,1,false,g);for(const y of[.8,1.65])kutu(W-.117,y,q>0?.02:-.05,.018,.018,.03,M.koyu,1,false,g)}else{kutu(W-.075,.99,q>0?.02:-.05,.02,.02,.03,M.koyu,1,false,g);yum(W-.18,.99,q>0?.045:-.063,.125,.02,.018,M.koyu,.006,g)}}}}}
// perdeler
const perde=(o,s)=>{const n=s>0?o.q:o.p,y1=2.56,h=y1-.03;for(const[c,w]of[[o.a-.12,.42],[o.a+o.w+.12,.42]]){const g=new T.PlaneGeometry(w,h,48,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)/w*PI*11)*.028);g.computeVertexNormals();const m=o.o==='h'?ekle(g,M.keten,c,.03+h/2,n+s*.12):ekle(g,M.keten,n+s*.12,.03+h/2,c);if(o.o==='v')m.rotation.y=PI/2;canli(m);PERDE.push({m,ek:o.o==='h'?'x':'z',kenar:c+(c<o.a+.1?-.21:.21),yon:c<o.a+.1?1:-1,kap:o.w/2+.35,oda:o.p<0?'Salon':o.p<13?'Oda':'Oda2'})}
 const r=ekle(new T.CylinderGeometry(.014,.014,o.w+.85,12),M.pirinc,0,y1+.01,0);o.o==='h'?(r.rotation.z=PI/2,r.position.set(o.a+o.w/2,y1+.01,n+s*.12)):(r.rotation.x=PI/2,r.position.set(n+s*.12,y1+.01,o.a+o.w/2))};
for(const o of dl)if(o.pen&&((o.o==='v'&&o.p<0&&o.a<4)||(o.o==='v'&&o.p>9&&(o.a<4||o.p>13))))perde(o,o.p<0?1:-1);

