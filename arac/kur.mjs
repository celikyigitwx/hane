// node arac/kur.mjs : kaynak/ icindeki parcalari tek index.html yapar, sozdizimini denetler
import fs from 'node:fs';import path from 'node:path';import{execFileSync}from'node:child_process';
const K=process.argv[2]||'kaynak',C=process.argv[3]||'.',o=f=>fs.readFileSync(path.join(K,f),'utf8');
let js=fs.readdirSync(K).filter(f=>/^\d\d-.*\.js$/.test(f)).sort().map(o).join('\n');
js=js.replace('/*MANIFEST*/',()=>o('manifest.json')).replace('/*EV*/',()=>o('plan.json'));
const ac=fs.existsSync(path.join(K,'acilis.js'))?o('acilis.js'):'';
fs.mkdirSync(C,{recursive:true});for(const[a,s]of[['kontrol.mjs',js],['kontrol.cjs',ac]]){const d=path.join(C,a);fs.writeFileSync(d,s);try{execFileSync(process.execPath,['--check',d],{stdio:'inherit'})}finally{fs.rmSync(d)}}
fs.writeFileSync(path.join(C,'index.html'),o('bas.html').replace('/*STIL*/',()=>o('stil.css'))+o('govde.html')+(ac&&'<script>\n'+ac+'</script>\n')+'<script type="module" id="uygulama"'+(ac&&' onerror="evsizAc(\'indirme\')"')+'>\n'+js+'\n</script>\n</body>\n</html>\n');console.log('kuruldu',path.join(C,'index.html'));
