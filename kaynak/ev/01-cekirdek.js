import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
// modeller ve dokular varlik/ icinde, kucultulmus. Sayfa diskten acilirsa (file:) tarayici yerel dosyayi okutmaz, asil adreslerinden iner
const KOK=window.KOK||'',DISK=location.protocol==='file:',UZAK=/*MANIFEST*/;
const KAYNAK=DISK?UZAK:{m:Object.fromEntries(Object.keys(UZAK.m).map(k=>[k,{u:KOK+'varlik/model/'+k+'.glb',i:{}}])),t:Object.fromEntries(Object.entries(UZAK.t).map(([k,v])=>[k,Object.fromEntries(Object.keys(v).map(a=>[a,KOK+'varlik/doku/'+k+'_'+a+'.webp']))]))};
const DRACO=DISK?'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/':KOK+'varlik/draco/';
const EV=/*EV*/; // ev plani: olculer metre
const PI=Math.PI,$=id=>document.getElementById(id),az=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;$('sahne').prepend(renderer.domElement);
const tuval=renderer.domElement;tuval.tabIndex=0;tuval.setAttribute('role','application');tuval.setAttribute('aria-label',METIN.sahne);
const scene=new T.Scene();scene.background=new T.Color('#17201b');scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;
const cam=new T.PerspectiveCamera(24,1,.06,420),merkez=new T.Vector3(6.75,.3,7.9);
const kontrol=new OrbitControls(cam,tuval);Object.assign(kontrol,{enablePan:false,enableDamping:true,minPolarAngle:.15,maxPolarAngle:1.12,minDistance:12,maxDistance:145});kontrol.target.copy(merkez);
// fare tekerlegi once sayfayi kaydirir; eve bir kez basinca yakinlastirir, fare evden cikinca yine sayfayi kaydirir
kontrol.enableZoom=false;tuval.addEventListener('pointerdown',()=>kontrol.enableZoom=true,true);tuval.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')kontrol.enableZoom=false});

