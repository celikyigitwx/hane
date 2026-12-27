// node arac/sunucu.mjs : siteyi http://127.0.0.1:5190/hane/ adresinde acar (GitHub Pages ile ayni yol, 404 dahil). Ikinci arguman verilirse /kaydet ile gelen resimler o klasore yazilir
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const B=path.join(import.meta.dirname,'..'),R=process.argv[2],PORT=+process.env.PORT||5190,T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.glb':'model/gltf-binary','.wasm':'application/wasm','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
const ver=(r,f,k=200)=>{r.writeHead(k,{'content-type':T[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});fs.createReadStream(f).pipe(r)};
http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),k=/^\/kaydet\/([a-z0-9-]+\.(webp|jpg|png))$/.exec(u);
 if(R&&k&&q.method==='POST'){const P=[];q.on('data',d=>P.push(d)).on('end',()=>{fs.writeFileSync(path.join(R,k[1]),Buffer.concat(P));r.end('ok')});return}
 if(u==='/')return r.writeHead(302,{location:'/hane/'}).end();
 let f=path.join(B,path.posix.normalize(u).replace(/^\/hane\/?/,'/'));if(f.endsWith(path.sep)||f===B)f=path.join(f,'index.html');
 if(u.startsWith('/hane')&&f.startsWith(B)&&!/node_modules|\.git/.test(f)&&fs.existsSync(f)&&fs.statSync(f).isFile())return ver(r,f);ver(r,path.join(B,'404.html'),404)}).listen(PORT,'127.0.0.1',()=>console.log(`http://127.0.0.1:${PORT}/hane/`));
