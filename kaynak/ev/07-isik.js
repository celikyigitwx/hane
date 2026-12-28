// ---- isiklar: her biri akilli lamba ----
const gok=new T.HemisphereLight('#8fa9c9','#4a3524',.35),ay=new T.DirectionalLight('#a9c1e8',.7);ay.position.set(17,18,13);ay.target.position.copy(merkez);ay.castShadow=true;ay.shadow.mapSize.set(3072,3072);Object.assign(ay.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:2,far:55});ay.shadow.bias=-.0005;ay.shadow.normalBias=.03;ay.shadow.radius=4;scene.add(gok,ay,ay.target);
const LMB=[],SANAL=[];const sanal=(c,x,y,z,m,oda)=>{const l={intensity:0,color:new T.Color(c),position:new T.Vector3(x,y,z),distance:m,castShadow:false,oda};SANAL.push(l);return l};
const lamba=(ad,oda,x,y,z,g,amp,o={})=>{const l=o.golge===false?sanal(o.c||'#ffd9b3',x,y,z,o.m||8,oda):new T.PointLight(o.c||'#ffd9b3',g,o.m||8,1.6);if(l.isLight){l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(512,512);l.shadow.bias=-.004;l.shadow.normalBias=.018;l.shadow.radius=5;l.shadow.camera.near=.1;scene.add(l)}const cz={tur:'lamba',ad,oda:oda==='Veranda'?'Antre':oda,dis:oda==='Veranda',l,tam:g,ek:o.ek||[],vur2:o.vur2,amp,p:1,acik:true,hal:[true,false],vur:new T.Sphere(new T.Vector3(x,o.vy??y,z),o.r||.26)};LMB.push(cz);CZ.push(cz)};
const kumas=()=>new T.MeshStandardMaterial({color:'#efe2cf',emissive:'#ffc488',emissiveIntensity:1,roughness:1,side:T.DoubleSide});
const ampul=(x,y,z,r=.035)=>{const m=new T.MeshStandardMaterial({color:'#fff1d8',emissive:'#ffc27a',emissiveIntensity:3});const n=canli(ekle(new T.SphereGeometry(r,16,12),m,x,y,z));n.castShadow=false;return m};
const opal=(x,y,z,r)=>{const m=kumas();m.color.set('#fff6ea');const n=canli(ekle(new T.SphereGeometry(r,32,24),m,x,y,z));n.castShadow=false;return m};
const tavanL=(x,z,r)=>{canli(sil(x,H-.05,z,r,r,.05,M.koyu,tavanG));const m=kumas(),n=canli(ekle(new T.CylinderGeometry(r-.012,r-.02,.035,48),m,x,H-.066,z,tavanG));n.castShadow=false;return m};
// yay lamba: govde 06'da (B073755HVS), isikli kumas silindir burada
{const m=kumas(),n=canli(ekle(new T.CylinderGeometry(.256,.256,.36,48,1,true),m,.431,1.64,2.601));n.castShadow=false;lamba('Lambader','Salon',.44,1.62,2.62,15,[m],{r:.3})}
// masa ustu kubbe
{const x=1.9,z=6.05,P=[...Array(19)].map((_,i)=>{const a=i/18*PI/2;return[.21*Math.sin(a)+.004,.18*Math.cos(a)]}),d=canli(donel(P,duz('#1C1D1F',{roughness:.35,metalness:.3,side:T.BackSide,envMapIntensity:.8}),x,1.8,z)),ic=canli(donel(P,duz('#e8d9bd',{roughness:.6,emissive:'#ffb866',emissiveIntensity:.12}),x,1.8,z));d.castShadow=true;ic.castShadow=false;sil(x,1.975,z,.032,.032,.05,M.koyu);sil(x,2.02,z,.004,.004,H-2.02,M.koyu);sil(x,H-.025,z,.055,.055,.025,M.koyu);lamba('Masa lambası','Mutfak',x,1.82,z,15,[ampul(x,1.87,z,.04),mutfakLed],{r:.3,ek:[[-.42,7],[2,8.02]].map(([a,b])=>({l:sanal('#ffd29a',a,1.36,b,2.6,'Mutfak'),tam:1.5}))})}
lamba('Sol gece lambası','Oda',7.32,.78,.25,5.4,[opal(7.32,.775,.25,.083)],{r:.2});
lamba('Sağ gece lambası','Oda',9.448,.78,.25,5.4,[opal(9.448,.775,.25,.083)],{r:.2});
lamba('Antre lambası','Antre',5.46,2.42,6.2,8,[tavanL(5.46,6.2,.2)],{r:.3});
lamba('Banyo lambası','Banyo',8.2,2.42,7.25,9,[tavanL(8.2,7.25,.2)],{vy:2.45,r:.26});
{kutu(7.75,2.0,8.36,.8,.022,.05,M.koyu,1);const m=new T.MeshStandardMaterial({color:'#fff1d8',emissive:'#ffd9a8',emissiveIntensity:3}),n=canli(ekle(new T.BoxGeometry(.78,.008,.036),m,8.15,1.996,8.385-.012));n.castShadow=false;lamba('Ayna ışığı','Banyo',8.15,1.94,8.2,2.4,[m],{golge:false,m:3,r:.16})}
{yum(6.31,1.8,8.785,.1,.2,.07,M.koyu,.004);const m=ampul(6.36,1.79,8.82,.026);lamba('Veranda lambası','Veranda',6.36,1.75,9.05,9,[m],{golge:false,m:5})}
{sil(6.95,.751,.2,.07,.07,.012,M.koyu);sil(6.95,.76,.2,.006,.006,.36,M.koyu);yum(6.66,1.11,.185,.31,.012,.03,M.koyu,.004);const m=new T.MeshStandardMaterial({color:'#fff1d8',emissive:'#ffd9a8',emissiveIntensity:3}),n=canli(ekle(new T.BoxGeometry(.2,.004,.02),m,6.78,1.108,.2));n.castShadow=false;lamba('Çalışma lambası','Oda',6.76,1.06,.24,1.8,[m],{golge:false,m:2,r:.2})}

lamba('Tavan lambası','Oda2',12,2.42,6.4,10,[tavanL(12,6.4,.22)],{r:.3});
lamba('Koridor lambası','Antre',8.3,2.3,5.42,6,[tavanL(8.3,5.42,.15)],{golge:false,m:4.5,r:.3});
// park yerinin duvar lambasi da bahce isiklarindan: tek dugmeyle yanar. ek: ayni cihaza bagli obur isiklar
{yum(13.42,1.86,8.755,.1,.22,.07,M.koyu,.004);const m=ampul(13.47,1.85,8.79,.026),l=sanal('#ffd9b3',13.47,1.8,9.15,8,'Bahce');
 lamba('Bahçe ışıkları','Bahce',4.74,.35,12.2,7,[BI.amp,m],{golge:false,m:6,r:.3,vy:.1,ek:[{l,tam:6}],vur2:new T.Sphere(new T.Vector3(13.47,1.8,8.85),.3)})}
