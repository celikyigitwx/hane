// ---- yurume haritasi: planla ayni engeller ----
const g_=.05,GW=316,GH=372,X0=-1.3,Z0=-.5,hucre=(x,z)=>Math.floor((z-Z0)/g_)*GW+Math.floor((x-X0)/g_),nokta=i=>[X0+(i%GW+.5)*g_,Z0+(Math.floor(i/GW)+.5)*g_];
const icte=(r,x,z)=>x>r[0]&&x<r[0]+r[2]&&z>r[1]&&z<r[1]+r[3];
const engel=EV.es.filter(e=>!/^(raf|tab|hali)$/.test(e[0])).map(e=>[...e.slice(1,5),e[0]]);engel.push([.1,2.85,.3,.3,'lamb'],[-.8,1.5,.16,1.1,'p'],[4.04,6.85,.16,.7,'p'],[6.72,7.02,.2,.7,'p'],[13.68,5.6,.16,1.1,'p'],[...ARABA,'araba'],[13.1,8.76,.42,.2,'sarj'],[12.3,9.6,.95,.45,'kablo'],[JK[0]-1.16,JK[1]-1.16,2.32,2.32,'jakuzi'],[JK[0]+1.16,JK[1]-1.08,.76,.8,'basamak'],[2.4,10.55,1.5,1.8,'sezlong'],[-1.14,8.9,.12,3.6,'perde'],[4,10.38,.12,.12,'direk'],[8.54,10.38,.12,.12,'direk'],[4.32,5.95,.15,.7,'p'],[9.41,6.29,.34,.34,'tabure']);
for(const o of dl)if(o.k==='kapi'){const dis=o.q-o.p>.2;if(dis){engel.push([o.a,(o.p+o.q)/2-o.w,.09,o.w]);continue}const u=o.m==='a'?o.a:o.a+o.w-.05,f=o.t>0?o.q:o.p-o.w;engel.push(o.o==='h'?[u,f,.05,o.w]:[f,u,o.w,.05])}
const acik=(x,z)=>(ODA.some(o=>icte(o.r,x,z))||dl.some(o=>!o.pen&&(o.o==='h'?icte([o.a,o.p-.03,o.w,o.q-o.p+.06],x,z):icte([o.p-.03,o.a,o.q-o.p+.06,o.w],x,z))));
const harit=(yr,haric=/^$/)=>{const F=new Uint8Array(GW*GH),E=engel.filter(e=>!haric.test(e[4]||'x'));for(let i=0;i<F.length;i++){const[x,z]=nokta(i);F[i]=acik(x,z)&&!E.some(e=>icte(e,x,z))?1:0}const G=F.slice(),k=Math.round(yr/g_);for(let i=0;i<F.length;i++)if(!F[i]){const a=i%GW,b=i/GW|0;for(let q=-k;q<=k;q++)for(let p=-k;p<=k;p++)if(p*p+q*q<=k*k){const c=a+p,d=b+q;if(c>=0&&d>=0&&c<GW&&d<GH)G[d*GW+c]=0}}return G};
const Gi=harit(.22);
const yakin=(G,x,z)=>{let e=-1,m=1e9;for(let i=0;i<G.length;i++)if(G[i]){const[a,b]=nokta(i),d=(a-x)**2+(b-z)**2;if(d<m){m=d;e=i}}return e};
const gorur=(G,a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.03);for(let i=0;i<=n;i++)if(!G[hucre(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)])return false;return true};
const yolBul=(G,x,z,hx,hz)=>{const s=yakin(G,x,z),h=yakin(G,hx,hz);if(s<0||h<0)return[];const on=new Int32Array(G.length).fill(-1),q=[h];on[h]=h;for(let k=0;k<q.length&&on[s]<0;k++){const c=q[k];for(const d of[1,-1,GW,-GW,GW+1,GW-1,1-GW,-GW-1])if(G[c+d]&&on[c+d]<0){on[c+d]=c;q.push(c+d)}}if(on[s]<0)return[];const y=[];for(let c=s;;c=on[c]){y.push(nokta(c));if(c===h)break}const r=[y[0]];for(let i=0;i<y.length-1;){let j=y.length-1;while(j>i+1&&!gorur(G,y[i],y[j]))j--;r.push(y[j]);i=j}return r};
const odaBul=(x,z)=>ODA.find(o=>icte([o.r[0]-.06,o.r[1]-.06,o.r[2]+.12,o.r[3]+.12],x,z))?.ad||'Antre';

// yurunen yonde kapali kapi varsa acar; kapi yeterince acilana kadar false doner. Uzaklasinca kendi actigini kapatir
const kapiYol=(x,z,dx,dz)=>{const n=Math.hypot(dx,dz)||1;for(const u of[0,.3,.6,.9]){const q=KAPI.find(q=>icte(q.bol,x+dx/n*u,z+dz/n*u));if(!q)continue;const c=q.c;if(!c.acik){c.bas?c.bas(c):c.acik=true;c.oto=true;guncelle()}if(c.k<.75)return false}return true};
const kapiKapat=()=>{for(const q of KAPI)if(q.c.oto&&(kip==='ust'||(kip==='ic'&&Math.hypot(ben.x-q.orta[0],ben.z-q.orta[1])>1.45))){q.c.oto=false;if(q.c.acik){q.c.bas?q.c.bas(q.c):q.c.acik=false;guncelle()}}};
