// ---- cam: Liquid Glass UI motoru (varlik/cam.js) sahnedeki dugmelerin ardindaki goruntuyu buker. Motor yoksa stil.css'teki sade cam kalir ----
const Cam=(()=>{const bos={kare(){},sec(){}};if(typeof EVSIZ!=='undefined'||!window.CAM||matchMedia('(prefers-reduced-transparency: reduce)').matches||matchMedia('(prefers-contrast: more)').matches)return bos;
 const E=CAM.getGlassEngine();if(!E)return bos;E.prepare();
 const kare_=document.createElement('canvas'),kx=kare_.getContext('2d',{alpha:false}),V=[],renk=h=>{const c=new T.Color(h).convertLinearToSRGB();return[c.r,c.g,c.b]};
 const R={isik:renk('#ffc247'),risk:renk('#d3231f'),beyaz:renk('#ffffff')};let sR=null;
 // seffaf sutlu cam: kitin buzlu yuzeyi, sutluluk 0 (0.5 kitin olagani). Gece gunduz ayni cam, yazi hep beyaz. Renk yalniz durum soyler: yanan lamba, acik esya, uyari
 const SUT=0,KOYU=renk('#0d161b'),CAMS={koyu:true},kucuk=document.createElement('canvas'),ox=kucuk.getContext('2d',{willReadFrequently:true});let goz=null;kucuk.width=192;
 // camin ardi ne kadar parlak: beyaz yazi 4.5:1 kalacak kadar koyulugu bul (yuzeyin ton egrisi: glass-surface.tsx, FROSTED.dark)
 const golge=v=>{const e=v.pressArea.getBoundingClientRect(),o=goz.width/sR.width,x0=Math.max(0,Math.floor((e.left-sR.left)*o)),y0=Math.max(0,Math.floor((e.top-sR.top)*o)),x1=Math.min(goz.width,Math.ceil((e.right-sR.left)*o)),y1=Math.min(goz.height,Math.ceil((e.bottom-sR.top)*o)),L=[];
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*goz.width+x)*4;L.push((.2126*goz.data[i]+.7152*goz.data[i+1]+.0722*goz.data[i+2])/255)}
  if(!L.length)return v.a;L.sort((a,b)=>a-b);const l=L[Math.floor(L.length*.85)],t=.118+l*(.955-.466*l);return Math.max(0,Math.min(.5,(t-.43)/(t-.08)))};
 const giydir=(e,o)=>{const c=document.createElement('canvas'),v={a:.2,canvas:c,ctx:c.getContext('2d'),dirty:true,visible:false,flash:o.flash??1,pressArea:e,step:()=>false,drawn(){e.dataset.cam='var'},lost(){delete e.dataset.cam}};c.className='cam';c.setAttribute('aria-hidden','true');e.append(c);let w=0,h=0;
  const olc=()=>{w=o.boy||e.offsetWidth;h=o.boy||e.offsetHeight-(o.kis||0);v.dirty=true;E.wake()};new ResizeObserver(olc).observe(e);
  v.lens=()=>{if(!w||!h)return null;const s=o.hal(),k=h/120,f=CAM.faceOf('frosted',w,h,s.koyu,false,SUT),p=Math.ceil(2.5*Math.max(10,f.shadow.sigma))+2,W2=w+2*p,H2=h+2*p+f.shadow.y;f.tint=s.tint?{color:s.tint,alpha:s.a}:{color:KOYU,alpha:v.a};if(o.boy){f.shine*=1.7;f.sheen*=2.4;f.shadow={y:3,sigma:5,alpha:.3}}
   const r=e.getBoundingClientRect(),x=r.left+(r.width-w)/2-p,y=r.top+(r.height-h)/2-p,z=s.koyu?[.07,.1,.12]:[.92,.94,.94];
   return{left:(e.offsetWidth-w)/2-p-e.clientLeft,top:(e.offsetHeight-h)/2-p-e.clientTop,width:W2,height:H2,unit:k,cx:p+w/2,cy:p+h/2,hx:w/2,hy:h/2,radius:999,bodyX:0,bevel:50.4,face:f,shadow:.066,shadowSoftness:20.4,shadowOffset:11,strength:1,color:z,surface:z,edgeClear:.2,cursorLight:true,pointerLight:true,
    refraction:{paint(b){b.fillStyle='#223';b.fillRect(0,0,W2,H2);b.drawImage(kare_,sR.left-x,sR.top-y,sR.width,sR.height)},refract:44,magnify:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frost:0,blur:f.frost},screenX:r.left+r.width/2,screenY:r.top+r.height/2,scale:1}};
  v.gor=o.gor;v.hal=o.hal;v.son='';V.push(v);E.add(v);return v};
 const tema=()=>CAMS;
 for(const c of CZ)giydir(c.nokta,{boy:42,gor:()=>c.gor,hal:()=>riskli(c)?{koyu:true,tint:R.risk,a:.88}:c.acik&&c.tur!=='kilit'?{koyu:false,tint:c.tur==='lamba'?R.isik:R.beyaz,a:c.tur==='lamba'?.84:.86}:CAMS});
 for(const q of etB)giydir(q.b,{kis:8,gor:()=>kip==='ust'&&!giris&&!q.b.hidden,hal:()=>q.b.classList.contains('riskli')?{koyu:true,tint:R.risk,a:.88}:tema()});
 const bas=document.querySelector('.panel header'),logo=document.querySelector('.logo'),genis=matchMedia('(min-width:900px)');
 giydir(bas,{flash:0,gor:()=>genis.matches,hal:tema});giydir(logo,{flash:0,gor:()=>!genis.matches,hal:tema});giydir($('gun'),{gor:()=>true,hal:tema});
 for(const i of['modlar','odalar']){const m=document.createElement('i');m.className='mercek';$(i).prepend(m);giydir($(i),{flash:0,gor:()=>!$(i).hidden&&W>=600,hal:tema})}
 // secili sekmenin altindaki parlak hap, yeni sekmeye kayar
 const sec=()=>{for(const i of['modlar','odalar']){const m=$(i).querySelector('.mercek'),b=$(i).querySelector('[aria-pressed=true]');if(m&&b&&b.offsetWidth){m.style.width=b.offsetWidth+'px';m.style.transform='translateX('+b.offsetLeft+'px)';m.style.opacity=1}else if(m)m.style.opacity=0}};new ResizeObserver(sec).observe($('sahne'));document.fonts?.ready.then(sec);
 let n=0;const sonK=new T.Matrix4(),kare=()=>{sR=$('sahne').getBoundingClientRect();if(!sR.width)return;const oynadi=!sonK.equals(cam.matrixWorld);sonK.copy(cam.matrixWorld);let is=false;
  for(const v of V){const g=!!v.gor();if(g!==v.visible){v.visible=g;v.dirty=true;is=true}if(!g)continue;const s=v.hal(),k=s.koyu+'|'+(s.tint?s.tint.join()+s.a:'');if(k!==v.son){v.son=k;v.dirty=true;is=true}}
  if(!(oynadi||is||++n%4===0))return;tazele=true};
 let tazele=false,m=0;
 return{kare,sec,ciz(){if(!tazele)return;tazele=false;const w=Math.round(sR.width),h=Math.round(sR.height);if(kare_.width!==w||kare_.height!==h){kare_.width=w;kare_.height=h}kx.drawImage(tuval,0,0,w,h);
  if(++m%3===1){const kh=Math.max(1,Math.round(192*h/w));if(kucuk.height!==kh)kucuk.height=kh;ox.drawImage(kare_,0,0,192,kh);goz=ox.getImageData(0,0,192,kh)}
  if(goz)for(const v of V)if(v.visible)v.a+=(golge(v)-v.a)*.3;
  for(const v of V)if(v.visible)v.repaint=true;E.wake()}}})();
