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
const KAYNAK=/*MANIFEST*/;
const EV=/*EV*/; // ev plani: olculer metre
const PI=Math.PI,$=id=>document.getElementById(id),az=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;$('sahne').prepend(renderer.domElement);
const tuval=renderer.domElement;tuval.tabIndex=0;tuval.setAttribute('role','application');tuval.setAttribute('aria-label','3 boyutlu ev. Odanın içinde ok tuşlarıyla yürü, Escape ile tüm eve dön.');
const scene=new T.Scene();scene.background=new T.Color('#17201b');scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;
const cam=new T.PerspectiveCamera(24,1,.06,420),merkez=new T.Vector3(6.75,.3,7.9);
const kontrol=new OrbitControls(cam,tuval);Object.assign(kontrol,{enablePan:false,enableDamping:true,minPolarAngle:.15,maxPolarAngle:1.12,minDistance:12,maxDistance:145});kontrol.target.copy(merkez);

