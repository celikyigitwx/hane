// Hane Seti'nin beş parcasi: site resimlerini ureten sahne. Sitede calismaz, yalniz resim cekmek icin: esbuild ile paketlenir, window.setCek ile kare kare cekilir
import*as T from'three';import{RoomEnvironment}from'three/addons/environments/RoomEnvironment.js';import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';import{FullScreenQuad}from'three/addons/postprocessing/Pass.js';
const r=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;document.body.append(r.domElement);
const S=new T.Scene();S.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.05).texture;S.environmentIntensity=.25;
const doku=(f,srgb,x,y)=>{const t=new T.TextureLoader().load('varlik/doku/'+f);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
const M=(renk,rough=.5,ek={})=>new T.MeshPhysicalMaterial({color:renk,roughness:rough,...ek});
const beyaz=M('#EFEBE2',.42,{clearcoat:.25,clearcoatRoughness:.5}),siyah=M('#15181B',.34,{clearcoat:.5,clearcoatRoughness:.25}),metal=M('#B9BCBE',.28,{metalness:1}),kor=new T.MeshBasicMaterial({color:new T.Color('#FFB23E').multiplyScalar(2.1)});
const ag=(g,m,x=0,y=0,z=0,ust=S)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;ust.add(o);return o};
// duvar ve ceviz raf
ag(new T.PlaneGeometry(200,120),M('#D3C09B',.94),0,20,-7).castShadow=false;
const ceviz=M('#b39c84',.56,{map:doku(window.AHSAP+'_d.webp',true,6,.55),normalMap:doku(window.AHSAP+'_n.webp',false,6,.55),clearcoat:.06,clearcoatRoughness:.6});ag(new RoundedBoxGeometry(160,3.2,22,4,.25),ceviz,0,-1.6,3.8);
const G={};const grup=(ad,x,z,ry=0)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;S.add(g);return G[ad]=g};
const tuvalD=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
// merkez: Hane'nin uc catisi, kapisi yanar
{const g=grup('merkez',-3,.6,.16),s=new T.Shape(),P=[[0,0],[0,5.6],[4.05,8.7],[6.3,6.95],[10.05,11.2],[14,6.8],[16,8.1],[20,5.3],[20,0]].map(p=>[(p[0]-10)*.82,p[1]*.82]);s.moveTo(...P[0]);P.slice(1).forEach(p=>s.lineTo(...p));s.closePath();
 const d=new T.Path();const kx=.35;d.moveTo(-1.15+kx,.55);d.lineTo(1.15+kx,.55);d.lineTo(1.15+kx,4.3);d.lineTo(-1.15+kx,4.3);d.closePath();s.holes.push(d);
 ag(new T.ExtrudeGeometry(s,{depth:4.2,bevelEnabled:true,bevelSize:.32,bevelThickness:.32,bevelSegments:8,curveSegments:8}),beyaz,0,.32,-2.1,g);ag(new T.BoxGeometry(2.6,4.2,.3),kor,kx,2.7,.6,g).castShadow=false;const l=new T.PointLight('#FFB85C',26,26,1.8);l.position.set(kx,2.2,3.4);g.add(l)}
// termostat: petek basligi, onunde derece
{const g=grup('termostat',11.6,1.2,-.12);ag(new T.CylinderGeometry(2.15,2.35,1.5,64),metal,0,.75,0,g);const p=[[0,0],[2.55,0],[2.72,.18],[2.72,6.9],[2.4,7.45],[1.7,7.62],[0,7.62]].map(q=>new T.Vector2(...q));ag(new T.LatheGeometry(p,96),beyaz,0,1.5,0,g);
 const e=tuvalD(512,512,(c,w,h)=>{c.fillStyle='#101417';c.fillRect(0,0,w,h);c.fillStyle='#FFF4DF';c.font='700 210px "Familjen Grotesk"';c.textAlign='center';c.textBaseline='middle';c.fillText('21°',w/2+18,h/2-26);c.fillStyle='#F5B335';c.beginPath();c.roundRect(w/2-95,h-138,190,22,11);c.fill()});
 const k=new T.CylinderGeometry(2.76,2.76,4.3,64,1,true,-.72,1.44),m=M('#000',.2,{emissive:'#fff',emissiveMap:e,emissiveIntensity:.95,clearcoat:.8,clearcoatRoughness:.12});ag(k,m,0,5.1,0,g)}
// akilli priz
{const g=grup('priz',19.2,1.5,-.24);ag(new RoundedBoxGeometry(6.4,6.4,3.6,8,.95),beyaz,0,3.2,0,g);const ic=[[0,0],[1.95,0],[2.12,.12],[2.12,1.3],[2.34,1.42],[2.55,1.34],[2.55,1.2]].map(q=>new T.Vector2(...q));const o=ag(new T.LatheGeometry(ic,96),M('#E3DED3',.5,{side:T.DoubleSide}),0,3.2,.46,g);o.rotation.x=Math.PI/2;
 ag(new T.CylinderGeometry(2.12,2.12,.04,64),M('#2b2f33',.6),0,3.2,1.79,g).rotation.x=Math.PI/2;const kap=ag(new T.CylinderGeometry(2.1,2.1,.1,64),M('#CFC9BC',.5),0,3.2,1.8,g);kap.rotation.x=Math.PI/2;for(const q of[-.95,.95])ag(new T.CylinderGeometry(.27,.27,.12,32),M('#0b0d0f',.7),q,3.2,1.83,g).rotation.x=Math.PI/2;for(const q of[-1.9,1.9])ag(new T.BoxGeometry(.5,.34,.35),metal,0,3.2+q,1.9,g);
 ag(new T.CylinderGeometry(.16,.16,.08,24),new T.MeshBasicMaterial({color:new T.Color('#2FA36B').multiplyScalar(1.8)}),2.35,5.55,1.8,g).rotation.x=Math.PI/2}
// ampul: siyah duyun ustunde yanar
{const g=grup('ampul',-15.4,.4);ag(new T.CylinderGeometry(3.1,3.2,.9,72),siyah,0,.45,0,g);ag(new T.CylinderGeometry(1.75,1.75,3.6,64),siyah,0,2.6,0,g);const y=[[1.7,0],[1.78,.9],[2.15,2.1],[2.9,3.6],[3.25,5.1],[3.05,6.6],[2.35,7.8],[1.2,8.55],[0,8.75]].map(q=>new T.Vector2(...q)),e=new T.SplineCurve(y).getPoints(60);e[60].x=0;ag(new T.CylinderGeometry(1.74,1.6,1.5,64),beyaz,0,4.75,0,g);
 ag(new T.LatheGeometry(e,96),new T.MeshPhysicalMaterial({color:'#FFF0D8',emissive:'#FFD08A',emissiveIntensity:1.15,roughness:.35,clearcoat:.4}),0,5.4,0,g).castShadow=false;const l=new T.PointLight('#FFC98C',120,60,1.75);l.position.set(0,10.4,2.5);g.add(l)}
// sensor: yassi yuvarlak, damla isareti, ceviz takoza yaslanir
{const g=grup('sensor',27,2.6,-.3),b=new T.Group();b.rotation.x=-.42;b.position.set(0,2.62,0);g.add(b);const p=[[0,0],[2.5,0],[2.78,.2],[2.78,.95],[2.45,1.3],[0,1.34]].map(q=>new T.Vector2(...q));const d=ag(new T.LatheGeometry(p,96),beyaz,0,0,0,b);d.rotation.x=Math.PI/2;
 const yz=tuvalD(512,512,(c,w)=>{c.fillStyle='#0E656D';c.beginPath();c.moveTo(256,120);c.bezierCurveTo(300,190,350,240,350,300);c.arc(256,300,94,0,Math.PI);c.bezierCurveTo(162,240,212,190,256,120);c.fill()});ag(new T.CircleGeometry(2.1,64),M('#fff',.45,{map:yz,transparent:true}),0,0,1.352,b).castShadow=false;ag(new RoundedBoxGeometry(3.4,3.2,1.6,3,.12),ceviz,0,1.6,-1.5,g)}
// isik: pencere gibi genis, golge yumusasin diye her karede az kayar
const gun=new T.DirectionalLight('#FFF1DC',3);gun.castShadow=true;gun.shadow.mapSize.set(2048,2048);Object.assign(gun.shadow.camera,{left:-46,right:46,top:34,bottom:-20,near:1,far:140});gun.shadow.bias=-.0004;gun.shadow.normalBias=.03;S.add(gun,gun.target);
const cam=new T.PerspectiveCamera(20,1,1,400);
const birik=new FullScreenQuad(new T.ShaderMaterial({uniforms:{a:{value:null},k:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D a;uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(a,u).rgb*k,1.);}',blending:T.AdditiveBlending,depthTest:false,depthWrite:false,transparent:true}));
const son=new FullScreenQuad(new T.ShaderMaterial({uniforms:{a:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D a;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(a,u).rgb,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',depthTest:false}));
// yer:[x,y,z] bakis:[x,y,z] fov, kaydir: kadrajin yatay kaymasi (ekran genisligi orani), goster: cizilecek parcalar
window.setCek=async(ad,w,h,{yer,bak,fov=20,kaydir=0,goster=Object.keys(G),n=48})=>{for(const k in G)G[k].visible=goster.includes(k);r.setSize(w,h,false);cam.aspect=w/h;cam.fov=fov;cam.position.set(...yer);cam.lookAt(...bak);
 const A=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType}),B=new T.WebGLRenderTarget(w,h,{type:T.FloatType,depthBuffer:false});r.toneMapping=T.NoToneMapping;r.autoClear=true;r.setRenderTarget(B);r.setClearColor(0,1);r.clear();
 const hal=(i,b)=>{let f=1,v=0;while(i){f/=b;v+=f*(i%b);i=Math.floor(i/b)}return v};
 for(let i=1;i<=n;i++){const a=hal(i,2)*2*Math.PI,q=Math.sqrt(hal(i,3))*9;gun.position.set(-34+Math.cos(a)*q,40+Math.sin(a)*q,44);cam.setViewOffset(w,h,kaydir*w+hal(i,5)-.5,hal(i,7)-.5,w,h);r.autoClear=true;r.setRenderTarget(A);r.render(S,cam);birik.material.uniforms.a.value=A.texture;birik.material.uniforms.k.value=1/n;r.autoClear=false;r.setRenderTarget(B);birik.render(r);if(i%8===0)await new Promise(f=>setTimeout(f))}
 r.setRenderTarget(null);r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1;son.material.uniforms.a.value=B.texture;son.render(r);A.dispose();B.dispose();const b=await new Promise(f=>r.domElement.toBlob(f,'image/webp',.86));await fetch('/kaydet/'+ad+'.webp',{method:'POST',body:b});return ad+' '+Math.round(b.size/1024)+'K'};
T.DefaultLoadingManager.onLoad=()=>window.setHazir=true;
