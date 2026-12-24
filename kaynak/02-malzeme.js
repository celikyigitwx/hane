// ---- yukleyici ve malzeme ----
const harita={};for(const m of Object.values(KAYNAK.m)){const b=m.u.slice(0,m.u.lastIndexOf('/')+1);for(const[a,u]of Object.entries(m.i))harita[b+a]=u}
const yonet=new T.LoadingManager();yonet.setURLModifier(u=>harita[decodeURI(u)]||u);yonet.onProgress=(_,a,b)=>{$('yuk').textContent=`Ev hazırlanıyor… %${Math.round(a/b*100)}`};
const gltf=new GLTFLoader(yonet),tex=new T.TextureLoader(yonet),tx={};
const doku=(u,srgb)=>tx[u]??=(()=>{const t=tex.load(u);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t})();
const mal=(ad,renk='#fff',o={})=>{const s=KAYNAK.t[ad];return new T.MeshStandardMaterial({map:o.duz?null:doku(s.d,1),normalMap:doku(s.n),roughnessMap:s.r?doku(s.r):null,color:renk,envMapIntensity:.35,...o.ek})};
const duz=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.8,envMapIntensity:.35,...o});
const rnd=t=>()=>(t=t*16807%2147483647)/2147483647,cizim=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
// damarli tas: acik zemin, koyu ince damar. derz>0 ise iri karo (doku = 2x2 karo)
const damar=(zem,koyu_,r,n,derz,bulut=.16)=>cizim(1024,(x,N)=>{x.fillStyle=zem;x.fillRect(0,0,N,N);for(let i=0;i<70;i++){const X=r()*N,Y=r()*N,q=80+r()*220,g=x.createRadialGradient(X,Y,0,X,Y,q);g.addColorStop(0,i%2?'rgba(20,26,28,'+bulut*.6+')':'rgba(255,255,255,'+bulut+')');g.addColorStop(1,'rgba(128,128,128,0)');for(const a of[-N,0,N])for(const b of[-N,0,N]){x.setTransform(1,0,0,1,a,b);x.fillStyle=g;x.fillRect(X-q,Y-q,2*q,2*q)}}x.setTransform(1,0,0,1,0,0);
 for(let i=0;i<n;i++){let X=r()*N,Y=r()*N,A=.55+r()*.5;const P=[[X,Y]];for(let k=0;k<70;k++){A+=(r()-.5)*.55;A+=(.75-A)*.12;X+=Math.cos(A)*17;Y+=Math.sin(A)*17;P.push([X,Y])}const ana=i%4===0;for(const[w,al]of ana?[[16,.05],[6,.12],[2.2,.5]]:[[5,.05],[1,.3]]){x.lineWidth=w;x.globalAlpha=al;x.strokeStyle=koyu_;for(const a of[-N,0,N])for(const b of[-N,0,N]){x.beginPath();P.forEach(([p,q],k)=>x[k?'lineTo':'moveTo'](p+a,q+b));x.stroke()}}}x.globalAlpha=1;
 if(derz){x.fillStyle=derz;for(const p of[0,N/2]){x.fillRect(p,0,3,N);x.fillRect(0,p,N,3)}}});
const siva=c=>mal('painted_plaster_wall',c,{duz:1,ek:{normalScale:new T.Vector2(.25,.25)}}),kumasM=(c,q=.45)=>mal('curly_teddy_natural',c,{duz:1,ek:{normalScale:new T.Vector2(q,q)}}),ceviz=(c,e)=>{const m=mal('walnut_veneer',c,{ek:{envMapIntensity:.45,...e}});for(const t of[m.map,m.normalMap,m.roughnessMap])t.rotation=PI/2;return m};
const TARZ='b',TS={acik:'#D8CBAF',koyuD:'#1B1D20',zem:'#918c84',dam:'#736e65',dis:'#CDBFA2',tepe:'#17181a',ahsap:'#94745a',mese:'walnut_veneer',ada:'#141518',pas:'#A65A24',kumas:'#B8793F',tas:'#7e7c78',fay:'#2a2d31',fayD:'#5d6268',giris:'#8a6a50',ban:'#8d8983',derz:'#8b857b'};
const ACIK=TS.acik; // butun duvarlar krem
const M={zemin:mal('laminate_floor_02','#f3dcc0'),mese:ceviz('#94806f'),kiris:ceviz('#94806f'),koyu:duz('#1C1D1F',{metalness:.35,roughness:.42,envMapIntensity:.7}),dis:siva('#D3CEC4'),tavan:duz('#EFEDE7',{roughness:.95}),lata:ceviz('#a88a72'),
 yesil:siva(ACIK),tepe:duz('#C6C1B7',{roughness:.9}),tas:duz('#A9A8A4',{roughness:.9}),mermer:new T.MeshStandardMaterial({map:damar('#ECEAE5','#4b4a48',rnd(9),26),roughness:.16,envMapIntensity:.9}),kayrak:new T.MeshStandardMaterial({map:damar('#B7B2A8','#7d776c',rnd(4),14,'#9a968d',.05),roughness:.34,envMapIntensity:.55}),
 fayans:new T.MeshStandardMaterial({map:damar(TS.fay,'#3a6a77',rnd(17),9,'#062029',.022),roughness:.6,envMapIntensity:.35}),fayansA:new T.MeshStandardMaterial({map:damar('#D9D5CC','#a8a49b',rnd(23),9,'#b9b5ac'),roughness:.25,envMapIntensity:.6}),ekose:kumasM('#5E2914'),kirmizi:kumasM('#E2DACB',.8),bej:kumasM('#E4DCCD'),lacivert:kumasM('#5E2914'),zeytin:kumasM('#5E2914'),kanepe:kumasM('#7A3A1C'),
 siyah:duz('#0E0F10',{roughness:.2,envMapIntensity:.5}),emaye:duz('#F3F2EE',{roughness:.1,envMapIntensity:1}),pirinc:duz('#1C1D1F',{metalness:.6,roughness:.32,envMapIntensity:1}),tezgah:duz('#F3F2EE',{roughness:.25,envMapIntensity:.8}),ada:duz('#0D3A49',{roughness:.24,envMapIntensity:.9}),keten:duz('#F0EDE6',{roughness:1,side:T.DoubleSide}),krem:duz('#F3F2EE',{roughness:.3,envMapIntensity:.8}),pas:duz('#7A3018',{roughness:.3,envMapIntensity:.8}),celik:duz('#9fa3a6',{metalness:.9,roughness:.28,envMapIntensity:1}),
 cam:new T.MeshStandardMaterial({color:'#24303a',transparent:true,opacity:.1,roughness:.35,envMapIntensity:.3,depthWrite:false}),hasir:duz('#c7ab7c',{roughness:1})};
{const ah=(c)=>TS.mese==='walnut_veneer'?ceviz(c):mal('laminate_floor_02',c,{ek:{envMapIntensity:.45}});M.mese=ah(TS.ahsap);M.kiris=M.mese;M.lata=ah(TS.ahsap);
 M.zemin=new T.MeshStandardMaterial({map:damar(TS.zem,TS.dam,rnd(4),10,TS.derz,.05),roughness:.3,envMapIntensity:.55});M.kayrak=M.zemin;M.parke=mal('laminate_floor_02','#b98d63',{ek:{envMapIntensity:.4}});M.beton=duz('#54575b',{roughness:.88,envMapIntensity:.25});M.cizgi=duz('#dfe1e2',{roughness:.8});M.dis=siva(TS.dis);M.tepe=duz(TS.tepe,{roughness:.7});M.tas=duz(TS.tas,{roughness:.85});M.tavan=duz('#F4F2EE',{roughness:.95});
 M.fayans=new T.MeshStandardMaterial({map:damar(TS.fay,TS.fayD,rnd(17),9,'#0b1a18',.022),roughness:.45,envMapIntensity:.4});
 M.ada=duz(TS.ada,{roughness:.28,envMapIntensity:.8});M.pas=duz(TS.pas,{roughness:.3,envMapIntensity:.8});for(const k of['ekose','lacivert','zeytin','kanepe'])M[k]=kumasM(TS.kumas);M.giris=TARZ==='a'?duz(TS.giris,{roughness:.45}):ceviz(TS.giris);
 M.led=new T.MeshStandardMaterial({color:'#fff6e8',emissive:'#ffdcae',emissiveIntensity:2.2});M.su=new T.MeshStandardMaterial({map:cizim(512,(x,n)=>{const r=rnd(5);x.fillStyle='#1b7f98';x.fillRect(0,0,n,n);x.lineCap='round';for(let k=0;k<150;k++){let X=r()*n,Y=r()*n,A=r()*6.3;x.globalAlpha=.1+r()*.22;x.lineWidth=1+r()*4;x.strokeStyle=k%3?'#7fd6e2':'#0d5f78';x.beginPath();x.moveTo(X,Y);for(let i=0;i<7;i++){A+=(r()-.5)*1.7;X+=Math.cos(A)*26;Y+=Math.sin(A)*26;x.lineTo(X,Y)}x.stroke()}}),color:'#7fa6ad',emissive:'#0a6f86',emissiveIntensity:.22,roughness:.06,envMapIntensity:1.2})}

const uv=(g,w,h,d,k,dik)=>{const u=g.attributes.uv,y=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],ox=Math.random(),oy=Math.random();for(let i=0;i<u.count;i++){const[a,b]=y[Math.floor(i/4)];let p=u.getX(i)*a/k+ox,q=u.getY(i)*b/k+oy;if(dik)[p,q]=[q,p];u.setXY(i,p,q)}return g};
const sabit=[],tavanG=new T.Group();scene.add(tavanG);
let kay=0; // bir esya obegini topluca x yonunde kaydirir (yalniz sahneye dogrudan eklenenler)
const ekle=(g,m,x,y,z,ust=scene)=>{const n=new T.Mesh(g,m);n.position.set(ust===scene?x+kay:x,y,z);n.castShadow=n.receiveShadow=true;ust.add(n);sabit.push(n);return n};
const canli=n=>{const i=sabit.indexOf(n);if(i>=0)sabit.splice(i,1);return n},canliG=g=>{g.traverse(n=>n.isMesh&&canli(n));return g};
const tub={},CZ=[],SEFFAF=[];
const kutu=(x,y,z,w,h,d,m,k=1.6,dik=false,ust)=>ekle(uv(new T.BoxGeometry(w,h,d),w,h,d,k,dik),m,x+w/2,y+h/2,z+d/2,ust);
const yum=(x,y,z,w,h,d,m,r=.05,ust)=>{const g=new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01));if(m.map||m.normalMap){const u=g.attributes.uv,k=m.map?1.1:.5,n=u.count/6,Y=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],o=Math.random();for(let i=0;i<u.count;i++){const[a,b]=Y[i/n|0];let p=u.getX(i)*a/k,q=u.getY(i)*b/k;if(b>a)[p,q]=[q,p];u.setXY(i,p+o,q+o)}}return ekle(g,m,x+w/2,y+h/2,z+d/2,ust)}; // damar uzun kenar boyunca
const sil=(x,y,z,a,b,h,m,ust)=>ekle(new T.CylinderGeometry(a,b,h,28),m,x,y+h/2,z,ust);
const grup=(x,z,r=0)=>{const g=new T.Group();g.position.set(x+kay,0,z);g.rotation.y=r;scene.add(g);return g}; // yerel on yuz +z


// dikisli, bombeli minder: kutu -> super elips. x,y,z orta nokta
const donel=(P,m,x,y,z,ust,n=40)=>ekle(new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n),m,x,y,z,ust);
const mer=(x,y,z,w,h,d,m=M.mermer,k=1.5)=>{const g=new T.BoxGeometry(w,h,d),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<24;i++){const f=i>>2,X=p.getX(i)+x+w/2,Y=p.getY(i)+y+h/2,Z=p.getZ(i)+z+d/2;u.setXY(i,(f<2?Z:X)/k,(f<2||f>3?Y+(f<2?.13:0):Z)/k)}return ekle(g,m,x+w/2,y+h/2,z+d/2)}; // damar parcadan parcaya kesintisiz
// karo: doku evin olcusune gore oturur, derzler parcadan parcaya surer
const karo=(x,y,z,w,h,d,m,k,ust)=>{const g=new T.BoxGeometry(w,h,d),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<24;i++){const f=i>>2,X=p.getX(i)+x+w/2,Y=p.getY(i)+y+h/2,Z=p.getZ(i)+z+d/2;u.setXY(i,(f<2?Z:X)/k,(f<2||f>3?Y:Z)/k)}return ekle(g,m,x+w/2,y+h/2,z+d/2,ust)};
const minder=(x,y,z,w,h,d,m,o={},ust=scene)=>{const g=new T.BoxGeometry(2,2,2,22,10,22),p=g.attributes.position,u=g.attributes.uv,n=o.n||7,b=o.b??.3,k=.34,yuz=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
 g.groups.forEach((gr,fi)=>{for(const i of new Set(g.index.array.slice(gr.start,gr.start+gr.count)))u.setXY(i,u.getX(i)*yuz[fi][0]/k,u.getY(i)*yuz[fi][1]/k)});
 for(let i=0;i<p.count;i++){let a=p.getX(i),c=p.getY(i),e=p.getZ(i);const s=1/Math.pow(Math.abs(a)**n+Math.abs(c)**n+Math.abs(e)**n,1/n);a*=s;c*=s;e*=s;const f=1+b*(1-a*a)*(1-e*e)-b*.35;p.setXYZ(i,a*w/2,c*h/2*f,e*d/2)}g.computeVertexNormals();const q=ekle(g,m,x,y,z,ust);if(o.rx)q.rotation.x=o.rx;if(o.rz)q.rotation.z=o.rz;return q};
