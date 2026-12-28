/* Hane. Kaynak: https://github.com/celikyigitwx/hane . Three.js 0.170, MIT */
(()=>{var qd="170",br={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Sr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},O1=0,om=1,F1=2;var L0=1,Yd=2,cs=3,Yi=0,en=1,Ct=2,tn=0,fo=1,sc=2,am=3,lm=4,Ba=5,si=100,B1=101,z1=102,V1=103,H1=104,Oo=200,jd=201,G1=202,W1=203,Cu=204,Ru=205,Uc=206,X1=207,Fo=208,q1=209,Y1=210,j1=211,Z1=212,K1=213,$1=214,Iu=0,Pu=1,Du=2,_o=3,Lu=4,ku=5,Nu=6,Uu=7,k0=0,J1=1,Q1=2,Os=0,Zd=1,Kd=2,$d=3,za=4,e_=5,Jd=6,Qd=7,cm="attached",t_="detached",N0=300,yo=301,vo=302,Ou=303,Fu=304,Oc=306,xn=1e3,hs=1001,Ma=1002,nn=1003,ef=1004;var co=1005;var zn=1006,ma=1007;var qi=1008;var Ri=1009,U0=1010,O0=1011,ba=1012,tf=1013,_r=1014,Ci=1015,an=1016,nf=1017,sf=1018,Bs=1020,F0=35902,B0=1021,z0=1022,Vn=1023,V0=1024,H0=1025,po=1026,zs=1027,rf=1028,of=1029,G0=1030,af=1031;var lf=1033,Ql=33776,ec=33777,tc=33778,nc=33779,Bu=35840,zu=35841,Vu=35842,Hu=35843,Gu=36196,Wu=37492,Xu=37496,qu=37808,Yu=37809,ju=37810,Zu=37811,Ku=37812,$u=37813,Ju=37814,Qu=37815,ed=37816,td=37817,nd=37818,id=37819,sd=37820,rd=37821,ic=36492,od=36494,ad=36495,W0=36283,ld=36284,cd=36285,hd=36286;var xo=2300,Mo=2301,qh=2302,hm=2400,um=2401,dm=2402,n_=2500;var X0=0,Fc=1,Va=2,i_=3200,s_=3201;var cf=0,r_=1,Xi="",St="srgb",gn="srgb-linear",Bc="linear",bt="srgb";var Wr=7680;var fm=519,o_=512,a_=513,l_=514,q0=515,c_=516,h_=517,u_=518,d_=519,ud=35044;var pm="300 es",us=2e3,rc=2001,fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mm=1234567,ga=Math.PI/180,bo=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function hf(i,e){return(i%e+e)%e}function f_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function p_(i,e,t){return i!==e?(t-i)/(e-i):0}function _a(i,e,t){return(1-t)*i+t*e}function m_(i,e,t,n){return _a(i,e,1-Math.exp(-t*n))}function g_(i,e=1){return e-Math.abs(hf(i,e*2)-e)}function __(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function y_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function v_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function x_(i,e){return i+Math.random()*(e-i)}function M_(i){return i*(.5-Math.random())}function b_(i){i!==void 0&&(mm=i);let e=mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function S_(i){return i*ga}function T_(i){return i*bo}function w_(i){return(i&i-1)===0&&i!==0}function A_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function E_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function C_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sn={DEG2RAD:ga,RAD2DEG:bo,generateUUID:ri,clamp:jt,euclideanModulo:hf,mapLinear:f_,inverseLerp:p_,lerp:_a,damp:m_,pingpong:g_,smoothstep:__,smootherstep:y_,randInt:v_,randFloat:x_,randFloatSpread:M_,seededRandom:b_,degToRad:S_,radToDeg:T_,isPowerOfTwo:w_,ceilPowerOfTwo:A_,floorPowerOfTwo:E_,setQuaternionFromProperEuler:C_,normalize:wt,denormalize:Ei},Y=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],x=s[4],y=s[7],A=s[2],S=s[5],P=s[8];return r[0]=o*_+a*v+l*A,r[3]=o*g+a*x+l*S,r[6]=o*m+a*y+l*P,r[1]=c*_+h*v+u*A,r[4]=c*g+h*x+u*S,r[7]=c*m+h*y+u*P,r[2]=d*_+f*v+p*A,r[5]=d*g+f*x+p*S,r[8]=d*m+f*y+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yh.makeScale(e,t)),this}rotate(e){return this.premultiply(Yh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new st;function Y0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R_(){let i=Sa("canvas");return i.style.display="block",i}var gm={};function fa(i){i in gm||(gm[i]=!0,console.warn(i))}function I_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function P_(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function D_(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(i.r=mo(i.r),i.g=mo(i.g),i.b=mo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?Bc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _m=[.64,.33,.3,.6,.15,.06],ym=[.2126,.7152,.0722],vm=[.3127,.329],xm=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[gn]:{primaries:_m,whitePoint:vm,transfer:Bc,toXYZ:xm,fromXYZ:Mm,luminanceCoefficients:ym,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:_m,whitePoint:vm,transfer:bt,toXYZ:xm,fromXYZ:Mm,luminanceCoefficients:ym,outputColorSpaceConfig:{drawingBufferColorSpace:St}}});var Xr,dd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xr===void 0&&(Xr=Sa("canvas")),Xr.width=e.width,Xr.height=e.height;let n=Xr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},L_=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jh(s[o].image)):r.push(jh(s[o]))}else r=jh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var k_=0,pn=class i extends fs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hs,s=hs,r=zn,o=qi,a=Vn,l=Ri,c=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=ri(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==N0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=N0;pn.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,A=(m+1)/2,S=(h+d)/4,P=(u+_)/4,R=(p+g)/4;return x>y&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=P/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=R/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fd=class extends fs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new So(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends fd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oc=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pd=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*_,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let A=Math.sqrt(x),S=Math.atan2(A,m*v);g=Math.sin(g*S)/A,a=Math.sin(a*S)/A}let y=a*v;if(l=l*g+d*y,c=c*g+f*y,h=h*g+p*y,u=u*g+_*y,g===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zh=new E,bm=new Zt,sn=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Ml.subVectors(this.max,na),qr.subVectors(e.a,na),Yr.subVectors(e.b,na),jr.subVectors(e.c,na),Rs.subVectors(Yr,qr),Is.subVectors(jr,Yr),cr.subVectors(qr,jr);let t=[0,-Rs.z,Rs.y,0,-Is.z,Is.y,0,-cr.z,cr.y,Rs.z,0,-Rs.x,Is.z,0,-Is.x,cr.z,0,-cr.x,-Rs.y,Rs.x,0,-Is.y,Is.x,0,-cr.y,cr.x,0];return!Kh(t,qr,Yr,jr,Ml)||(t=[1,0,0,0,1,0,0,0,1],!Kh(t,qr,Yr,jr,Ml))?!1:(bl.crossVectors(Rs,Is),t=[bl.x,bl.y,bl.z],Kh(t,qr,Yr,jr,Ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},is=[new E,new E,new E,new E,new E,new E,new E,new E],Ti=new E,xl=new sn,qr=new E,Yr=new E,jr=new E,Rs=new E,Is=new E,cr=new E,na=new E,Ml=new E,bl=new E,hr=new E;function Kh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hr.fromArray(i,r);let a=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),l=e.dot(hr),c=t.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var N_=new sn,ia=new E,$h=new E,Mn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add($h)),this.expandByPoint(ia.copy(e.center).sub($h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ss=new E,Jh=new E,Sl=new E,Ps=new E,Qh=new E,Tl=new E,eu=new E,Ii=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jh.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(Jh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sl),a=Ps.dot(this.direction),l=-Ps.dot(Sl),c=Ps.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jh).addScaledVector(Sl,d),f}intersectSphere(e,t){ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){Qh.subVectors(t,e),Tl.subVectors(n,e),eu.crossVectors(Qh,Tl);let o=this.direction.dot(eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,e);let l=a*this.direction.dot(Tl.crossVectors(Ps,Tl));if(l<0)return null;let c=a*this.direction.dot(Qh.cross(Ps));if(c<0||l+c>o)return null;let h=-a*Ps.dot(eu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Zr.setFromMatrixColumn(e,0).length(),r=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U_,e,O_)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ds.crossVectors(n,Yn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ds.crossVectors(n,Yn)),Ds.normalize(),wl.crossVectors(Yn,Ds),s[0]=Ds.x,s[4]=wl.x,s[8]=Yn.x,s[1]=Ds.y,s[5]=wl.y,s[9]=Yn.y,s[2]=Ds.z,s[6]=wl.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],x=n[7],y=n[11],A=n[15],S=s[0],P=s[4],R=s[8],b=s[12],M=s[1],C=s[5],N=s[9],k=s[13],O=s[2],X=s[6],z=s[10],ne=s[14],H=s[3],$=s[7],de=s[11],_e=s[15];return r[0]=o*S+a*M+l*O+c*H,r[4]=o*P+a*C+l*X+c*$,r[8]=o*R+a*N+l*z+c*de,r[12]=o*b+a*k+l*ne+c*_e,r[1]=h*S+u*M+d*O+f*H,r[5]=h*P+u*C+d*X+f*$,r[9]=h*R+u*N+d*z+f*de,r[13]=h*b+u*k+d*ne+f*_e,r[2]=p*S+_*M+g*O+m*H,r[6]=p*P+_*C+g*X+m*$,r[10]=p*R+_*N+g*z+m*de,r[14]=p*b+_*k+g*ne+m*_e,r[3]=v*S+x*M+y*O+A*H,r[7]=v*P+x*C+y*X+A*$,r[11]=v*R+x*N+y*z+A*de,r[15]=v*b+x*k+y*ne+A*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=u*g*c-_*d*c+_*l*f-a*g*f-u*l*m+a*d*m,x=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,y=h*_*c-p*u*c+p*a*f-o*_*f-h*a*m+o*u*m,A=p*u*l-h*_*l-p*a*d+o*_*d+h*a*g-o*u*g,S=t*v+n*x+s*y+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return e[0]=v*P,e[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*m-n*d*m)*P,e[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*m+n*l*m)*P,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*P,e[4]=x*P,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*P,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*P,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*P,e[8]=y*P,e[9]=(p*u*r-h*_*r-p*n*f+t*_*f+h*n*m-t*u*m)*P,e[10]=(o*_*r-p*a*r+p*n*c-t*_*c-o*n*m+t*a*m)*P,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*P,e[12]=A*P,e[13]=(h*_*s-p*u*s+p*n*d-t*_*d-h*n*g+t*u*g)*P,e[14]=(p*a*s-o*_*s-p*n*l+t*_*l+o*n*g-t*a*g)*P,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,v=l*c,x=l*h,y=l*u,A=n.x,S=n.y,P=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+y)*A,s[2]=(p-x)*A,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+x)*P,s[9]=(g-v)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Zr.set(s[0],s[1],s[2]).length(),o=Zr.set(s[4],s[5],s[6]).length(),a=Zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wi.copy(this);let c=1/r,h=1/o,u=1/a;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=us){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,p;if(a===us)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===rc)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=us){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,f=(n+s)*h,p,_;if(a===us)p=(o+r)*u,_=-2*u;else if(a===rc)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zr=new E,wi=new ke,U_=new E(0,0,0),O_=new E(1,1,1),Ds=new E,wl=new E,Yn=new E,Sm=new ke,Tm=new Zt,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F_=0,wm=new E,Kr=new Zt,rs=new ke,Al=new E,sa=new E,B_=new E,z_=new Zt,Am=new E(1,0,0),Em=new E(0,1,0),Cm=new E(0,0,1),Rm={type:"added"},V_={type:"removed"},$r={type:"childadded",child:null},tu={type:"childremoved",child:null},Rt=class i extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new E,t=new oi,n=new Zt,s=new E(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new st}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(Am,e)}rotateY(e){return this.rotateOnAxis(Em,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return wm.copy(e).applyQuaternion(this.quaternion),this.position.add(wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Am,e)}translateY(e){return this.translateOnAxis(Em,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Al.copy(e):Al.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(sa,Al,this.up):rs.lookAt(Al,sa,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(rs),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rm),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V_),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rm),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,B_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,z_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new E(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new E,os=new E,nu=new E,as=new E,Jr=new E,Qr=new E,Im=new E,iu=new E,su=new E,ru=new E,ou=new ft,au=new ft,lu=new ft,Ns=class i{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ai.subVectors(s,t),os.subVectors(n,t),nu.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(os),l=Ai.dot(nu),c=os.dot(os),h=os.dot(nu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ou.setScalar(0),au.setScalar(0),lu.setScalar(0),ou.fromBufferAttribute(e,t),au.fromBufferAttribute(e,n),lu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ou,r.x),o.addScaledVector(au,r.y),o.addScaledVector(lu,r.z),o}static isFrontFacing(e,t,n,s){return Ai.subVectors(n,t),os.subVectors(e,t),Ai.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ai.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,n),Qr.subVectors(r,n),iu.subVectors(e,n);let l=Jr.dot(iu),c=Qr.dot(iu);if(l<=0&&c<=0)return t.copy(n);su.subVectors(e,s);let h=Jr.dot(su),u=Qr.dot(su);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Jr,o);ru.subVectors(e,r);let f=Jr.dot(ru),p=Qr.dot(ru);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Qr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Im.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Im,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Jr,o).addScaledVector(Qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},El={h:0,s:0,l:0};function cu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=hf(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cu(o,r,e+1/3),this.g=cu(o,r,e),this.b=cu(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=j0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return at.fromWorkingColorSpace(An.copy(this),e),Math.round(jt(An.r*255,0,255))*65536+Math.round(jt(An.g*255,0,255))*256+Math.round(jt(An.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=St){at.fromWorkingColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(El);let n=_a(Ls.h,El.h,t),s=_a(Ls.s,El.s,t),r=_a(Ls.l,El.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new ue;ue.NAMES=j0;var H_=0,Nn=class extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=ri(),this.name="",this.blending=fo,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Ru,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cu&&(n.blendSrc=this.blendSrc),this.blendDst!==Ru&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends Nn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=k0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new E,Cl=new Y,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ud,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ud&&(e.usage=this.usage),e}};var ac=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lc=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},G_=0,ii=new ke,hu=new Rt,eo=new E,jn=new sn,ra=new sn,fn=new E,yt=class i extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?lc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(jn.min,ra.min),jn.expandByPoint(fn),fn.addVectors(jn.max,ra.max),jn.expandByPoint(fn)):(jn.expandByPoint(ra.min),jn.expandByPoint(ra.max))}jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(e,c),fn.add(eo)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new E,l[R]=new E;let c=new E,h=new E,u=new E,d=new Y,f=new Y,p=new Y,_=new E,g=new E;function m(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[R].add(_),a[b].add(_),a[M].add(_),l[R].add(g),l[b].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,b=v.length;R<b;++R){let M=v[R],C=M.start,N=M.count;for(let k=C,O=C+N;k<O;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new E,y=new E,A=new E,S=new E;function P(R){A.fromBufferAttribute(s,R),S.copy(A);let b=a[R];x.copy(b),x.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(S,b);let C=y.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,b=v.length;R<b;++R){let M=v[R],C=M.start,N=M.count;for(let k=C,O=C+N;k<O;k+=3)P(e.getX(k+0)),P(e.getX(k+1)),P(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new E,r=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pm=new ke,ur=new Ii,Rl=new Mn,Dm=new E,Il=new E,Pl=new E,Dl=new E,uu=new E,Ll=new E,Lm=new E,kl=new E,Xe=class extends Rt{constructor(e=new yt,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ll.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(uu.fromBufferAttribute(u,e),o?Ll.addScaledVector(uu,h):Ll.addScaledVector(uu.sub(t),h))}t.add(Ll)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(r),ur.copy(e.ray).recast(e.near),!(Rl.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Rl,Dm)===null||ur.origin.distanceToSquared(Dm)>(e.far-e.near)**2))&&(Pm.copy(r).invert(),ur.copy(e.ray).applyMatrix4(Pm),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,A=x;y<A;y+=3){let S=a.getX(y),P=a.getX(y+1),R=a.getX(y+2);s=Nl(this,m,e,n,c,h,u,S,P,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=Nl(this,o,e,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,A=x;y<A;y+=3){let S=y,P=y+1,R=y+2;s=Nl(this,m,e,n,c,h,u,S,P,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,x=g+1,y=g+2;s=Nl(this,o,e,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function W_(i,e,t,n,s,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Yi,a),l===null)return null;kl.copy(a),kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kl);return c<t.near||c>t.far?null:{distance:c,point:kl.clone(),object:i}}function Nl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Il),i.getVertexPosition(l,Pl),i.getVertexPosition(c,Dl);let h=W_(i,e,t,n,Il,Pl,Dl,Lm);if(h){let u=new E;Ns.getBarycoord(Lm,Il,Pl,Dl,u),s&&(h.uv=Ns.getInterpolatedAttribute(s,a,l,c,u,new Y)),r&&(h.uv1=Ns.getInterpolatedAttribute(r,a,l,c,u,new Y)),o&&(h.normal=Ns.getInterpolatedAttribute(o,a,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new E,materialIndex:0};Ns.getNormal(Il,Pl,Dl,d.normal),h.face=d,h.barycoord=u}return h}var Kt=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2));function p(_,g,m,v,x,y,A,S,P,R,b){let M=y/P,C=A/R,N=y/2,k=A/2,O=S/2,X=P+1,z=R+1,ne=0,H=0,$=new E;for(let de=0;de<z;de++){let _e=de*C-k;for(let Ne=0;Ne<X;Ne++){let ct=Ne*M-N;$[_]=ct*v,$[g]=_e*x,$[m]=O,c.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[m]=S>0?1:-1,h.push($.x,$.y,$.z),u.push(Ne/P),u.push(1-de/R),ne+=1}}for(let de=0;de<R;de++)for(let _e=0;_e<P;_e++){let Ne=d+_e+X*de,ct=d+_e+X*(de+1),j=d+(_e+1)+X*(de+1),le=d+(_e+1)+X*de;l.push(Ne,ct,le),l.push(ct,j,le),H+=6}a.addGroup(f,H,b),f+=H,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function To(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=To(i[t]);for(let s in n)e[s]=n[s]}return e}function X_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Z0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Rn={clone:To,merge:kn},q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Nn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q_,this.fragmentShader=Y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=X_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cc=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ks=new E,km=new Y,Nm=new Y,Xt=class extends cc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,km,Nm),t.subVectors(Nm,km)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},to=-90,no=1,md=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(to,no,e,t);s.layers=this.layers,this.add(s);let r=new Xt(to,no,e,t);r.layers=this.layers,this.add(r);let o=new Xt(to,no,e,t);o.layers=this.layers,this.add(o);let a=new Xt(to,no,e,t);a.layers=this.layers,this.add(a);let l=new Xt(to,no,e,t);l.layers=this.layers,this.add(l);let c=new Xt(to,no,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hc=class extends pn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:yo,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gd=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Kt(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:To(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:tn});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=zn),new md(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},du=new E,j_=new E,Z_=new st,En=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(j_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(du),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z_.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new Mn,Ul=new E,wa=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=us){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],_=s[10],g=s[11],m=s[12],v=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,g-f,y-m).normalize(),n[1].setComponents(l+r,d+c,g+f,y+m).normalize(),n[2].setComponents(l+o,d+h,g+p,y+v).normalize(),n[3].setComponents(l-o,d-h,g-p,y-v).normalize(),n[4].setComponents(l-a,d-u,g-_,y-x).normalize(),t===us)n[5].setComponents(l+a,d+u,g+_,y+x).normalize();else if(t===rc)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function K0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function K_(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cn=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let x=0;x<c;x++){let y=x*u-r;p.push(y,-v,0),_.push(0,0,1),g.push(x/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let x=v+c*m,y=v+c*(m+1),A=v+1+c*(m+1),S=v+1+c*m;f.push(x,y,S),f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Q_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ry=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,uy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,My=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,by=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ry=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Py=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Gy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ky=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$y=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ov=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ix=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_x=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ax=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:$_,alphahash_pars_fragment:J_,alphamap_fragment:Q_,alphamap_pars_fragment:ey,alphatest_fragment:ty,alphatest_pars_fragment:ny,aomap_fragment:iy,aomap_pars_fragment:sy,batching_pars_vertex:ry,batching_vertex:oy,begin_vertex:ay,beginnormal_vertex:ly,bsdfs:cy,iridescence_fragment:hy,bumpmap_pars_fragment:uy,clipping_planes_fragment:dy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:py,clipping_planes_vertex:my,color_fragment:gy,color_pars_fragment:_y,color_pars_vertex:yy,color_vertex:vy,common:xy,cube_uv_reflection_fragment:My,defaultnormal_vertex:by,displacementmap_pars_vertex:Sy,displacementmap_vertex:Ty,emissivemap_fragment:wy,emissivemap_pars_fragment:Ay,colorspace_fragment:Ey,colorspace_pars_fragment:Cy,envmap_fragment:Ry,envmap_common_pars_fragment:Iy,envmap_pars_fragment:Py,envmap_pars_vertex:Dy,envmap_physical_pars_fragment:Gy,envmap_vertex:Ly,fog_vertex:ky,fog_pars_vertex:Ny,fog_fragment:Uy,fog_pars_fragment:Oy,gradientmap_pars_fragment:Fy,lightmap_pars_fragment:By,lights_lambert_fragment:zy,lights_lambert_pars_fragment:Vy,lights_pars_begin:Hy,lights_toon_fragment:Wy,lights_toon_pars_fragment:Xy,lights_phong_fragment:qy,lights_phong_pars_fragment:Yy,lights_physical_fragment:jy,lights_physical_pars_fragment:Zy,lights_fragment_begin:Ky,lights_fragment_maps:$y,lights_fragment_end:Jy,logdepthbuf_fragment:Qy,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:tv,logdepthbuf_vertex:nv,map_fragment:iv,map_pars_fragment:sv,map_particle_fragment:rv,map_particle_pars_fragment:ov,metalnessmap_fragment:av,metalnessmap_pars_fragment:lv,morphinstance_vertex:cv,morphcolor_vertex:hv,morphnormal_vertex:uv,morphtarget_pars_vertex:dv,morphtarget_vertex:fv,normal_fragment_begin:pv,normal_fragment_maps:mv,normal_pars_fragment:gv,normal_pars_vertex:_v,normal_vertex:yv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:xv,clearcoat_normal_fragment_maps:Mv,clearcoat_pars_fragment:bv,iridescence_pars_fragment:Sv,opaque_fragment:Tv,packing:wv,premultiplied_alpha_fragment:Av,project_vertex:Ev,dithering_fragment:Cv,dithering_pars_fragment:Rv,roughnessmap_fragment:Iv,roughnessmap_pars_fragment:Pv,shadowmap_pars_fragment:Dv,shadowmap_pars_vertex:Lv,shadowmap_vertex:kv,shadowmask_pars_fragment:Nv,skinbase_vertex:Uv,skinning_pars_vertex:Ov,skinning_vertex:Fv,skinnormal_vertex:Bv,specularmap_fragment:zv,specularmap_pars_fragment:Vv,tonemapping_fragment:Hv,tonemapping_pars_fragment:Gv,transmission_fragment:Wv,transmission_pars_fragment:Xv,uv_pars_fragment:qv,uv_pars_vertex:Yv,uv_vertex:jv,worldpos_vertex:Zv,background_vert:Kv,background_frag:$v,backgroundCube_vert:Jv,backgroundCube_frag:Qv,cube_vert:ex,cube_frag:tx,depth_vert:nx,depth_frag:ix,distanceRGBA_vert:sx,distanceRGBA_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:dx,meshlambert_frag:fx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:_x,meshphong_vert:yx,meshphong_frag:vx,meshphysical_vert:xx,meshphysical_frag:Mx,meshtoon_vert:bx,meshtoon_frag:Sx,points_vert:Tx,points_frag:wx,shadow_vert:Ax,shadow_frag:Ex,sprite_vert:Cx,sprite_frag:Rx},ye={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Wi={basic:{uniforms:kn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:kn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ue(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:kn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:kn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:kn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:kn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:kn([ye.points,ye.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:kn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:kn([ye.common,ye.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:kn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:kn([ye.sprite,ye.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:kn([ye.common,ye.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:kn([ye.lights,ye.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Wi.physical={uniforms:kn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Ol={r:0,b:0,g:0},fr=new oi,Ix=new ke;function Px(i,e,t,n,s,r,o){let a=new ue(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,y=p(v);y===null?m(a,l):y&&y.isColor&&(m(y,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,x){let y=p(x);y&&(y.isCubeTexture||y.mapping===Oc)?(h===void 0&&(h=new Xe(new Kt(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:To(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fr.copy(x.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(fr)),h.material.toneMapped=at.getTransfer(y.colorSpace)!==bt,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Xe(new Cn(2,2),new At({name:"BackgroundMaterial",uniforms:To(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=at.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,x){v.getRGB(Ol,Z0(i)),n.buffers.color.setClear(Ol.r,Ol.g,Ol.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:_,addToRenderList:g}}function Dx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,C,N,k,O){let X=!1,z=u(k,N,C);r!==z&&(r=z,c(r.object)),X=f(M,k,N,O),X&&p(M,k,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,C,N,k),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,N){let k=N.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let X=O[C.id];X===void 0&&(X={},O[C.id]=X);let z=X[k];return z===void 0&&(z=d(l()),X[k]=z),z}function d(M){let C=[],N=[],k=[];for(let O=0;O<t;O++)C[O]=0,N[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,C,N,k){let O=r.attributes,X=C.attributes,z=0,ne=N.getAttributes();for(let H in ne)if(ne[H].location>=0){let de=O[H],_e=X[H];if(_e===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),de===void 0||de.attribute!==_e||_e&&de.data!==_e.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function p(M,C,N,k){let O={},X=C.attributes,z=0,ne=N.getAttributes();for(let H in ne)if(ne[H].location>=0){let de=X[H];de===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));let _e={};_e.attribute=de,de&&de.data&&(_e.data=de.data),O[H]=_e,z++}r.attributes=O,r.attributesNum=z,r.index=k}function _(){let M=r.newAttributes;for(let C=0,N=M.length;C<N;C++)M[C]=0}function g(M){m(M,0)}function m(M,C){let N=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;N[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),O[M]!==C&&(i.vertexAttribDivisor(M,C),O[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let N=0,k=C.length;N<k;N++)C[N]!==M[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function x(M,C,N,k,O,X,z){z===!0?i.vertexAttribIPointer(M,C,N,O,X):i.vertexAttribPointer(M,C,N,k,O,X)}function y(M,C,N,k){_();let O=k.attributes,X=N.getAttributes(),z=C.defaultAttributeValues;for(let ne in X){let H=X[ne];if(H.location>=0){let $=O[ne];if($===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let de=$.normalized,_e=$.itemSize,Ne=e.get($);if(Ne===void 0)continue;let ct=Ne.buffer,j=Ne.type,le=Ne.bytesPerElement,Te=j===i.INT||j===i.UNSIGNED_INT||$.gpuType===tf;if($.isInterleavedBufferAttribute){let ce=$.data,De=ce.stride,He=$.offset;if(ce.isInstancedInterleavedBuffer){for(let Be=0;Be<H.locationSize;Be++)m(H.location+Be,ce.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Be=0;Be<H.locationSize;Be++)g(H.location+Be);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Be=0;Be<H.locationSize;Be++)x(H.location+Be,_e/H.locationSize,j,de,De*le,(He+_e/H.locationSize*Be)*le,Te)}else{if($.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce,$.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ce=0;ce<H.locationSize;ce++)g(H.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let ce=0;ce<H.locationSize;ce++)x(H.location+ce,_e/H.locationSize,j,de,_e*le,_e/H.locationSize*ce*le,Te)}}else if(z!==void 0){let de=z[ne];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(H.location,de);break;case 3:i.vertexAttrib3fv(H.location,de);break;case 4:i.vertexAttrib4fv(H.location,de);break;default:i.vertexAttrib1fv(H.location,de)}}}}v()}function A(){R();for(let M in n){let C=n[M];for(let N in C){let k=C[N];for(let O in k)h(k[O].object),delete k[O];delete C[N]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let N in C){let k=C[N];for(let O in k)h(k[O].object),delete k[O];delete C[N]}delete n[M.id]}function P(M){for(let C in n){let N=n[C];if(N[M.id]===void 0)continue;let k=N[M.id];for(let O in k)h(k[O].object),delete k[O];delete N[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Lx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Vn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let R=P===an&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ri&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ci&&!R)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function Nx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new En,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,x=v*4,y=m.clippingState||null;l.value=y,y=h(p,d,x,f);for(let A=0;A!==x;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Ux(i){let e=new WeakMap;function t(o,a){return a===Ou?o.mapping=yo:a===Fu&&(o.mapping=vo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ou||a===Fu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gd(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vs=class extends cc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ho=4,Um=[.125,.215,.35,.446,.526,.582],gr=20,fu=new Vs,Om=new ue,pu=null,mu=0,gu=0,_u=!1,mr=(1+Math.sqrt(5))/2,io=1/mr,Fm=[new E(-mr,io,0),new E(mr,io,0),new E(-io,0,mr),new E(io,0,mr),new E(0,mr,-io),new E(0,mr,io),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pu,mu,gu),this._renderer.xr.enabled=_u,e.scissorTest=!1,Fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yo||e.mapping===vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:an,format:Vn,colorSpace:gn,depthBuffer:!1},s=Bm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=Fx(r,e,t)}return s}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,fu)}_sceneToCubeUV(e,t,n,s){let a=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Om),h.toneMapping=Os,h.autoClear=!1;let f=new Gt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new Xe(new Kt,f),_=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(Om),_=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let x=this._cubeSize;Fl(s,v*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===yo||e.mapping===vo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Fl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fm[(s-r-1)%Fm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gr-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):gr;g>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gr}`);let m=[],v=0;for(let P=0;P<gr;++P){let R=P/_,b=Math.exp(-R*R/2);m.push(b),P===0?v+=b:P<g&&(v+=2*b)}for(let P=0;P<m.length;P++)m[P]=m[P]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;let y=this._sizeLods[s],A=3*y*(s>x-ho?s-x+ho:0),S=4*(this._cubeSize-y);Fl(t,A,S,3*y,2*y),l.setRenderTarget(t),l.render(u,fu)}};function Ox(i){let e=[],t=[],n=[],s=i,r=i-ho+1+Um.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ho?l=Um[o-i+ho-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,v=new Float32Array(_*p*f),x=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let S=0;S<f;S++){let P=S%3*2/3-1,R=S>2?0:-1,b=[P,R,0,P+2/3,R,0,P+2/3,R+1,0,P,R,0,P+2/3,R+1,0,P,R+1,0];v.set(b,_*p*S),x.set(d,g*p*S);let M=[S,S,S,S,S,S];y.set(M,m*p*S)}let A=new yt;A.setAttribute("position",new Ft(v,_)),A.setAttribute("uv",new Ft(x,g)),A.setAttribute("faceIndex",new Ft(y,m)),e.push(A),s>ho&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bm(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=Oc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Fx(i,e,t){let n=new Float32Array(gr),s=new E(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function zm(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Vm(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function uf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Bx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ou||l===Fu,h=l===yo||l===vo;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new wo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new wo(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let _=d.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)e.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let _=f[p];for(let g=0,m=_.length;g<m;g++)e.update(_[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){let A=v[x+0],S=v[x+1],P=v[x+2];d.push(A,S,S,P,P,A)}}else if(p!==void 0){let v=p.array;_=p.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let A=x+0,S=x+1,P=x+2;d.push(A,S,S,P,P,A)}}else return;let g=new(Y0(d)?lc:ac)(d,1);g.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Hx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,_){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*_[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wx(i,e,t){let n=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*u),P=new oc(S,y,A,u);P.type=Ci,P.needsUpdate=!0;let R=x*4;for(let M=0;M<u;M++){let C=g[M],N=m[M],k=v[M],O=y*A*4*M;for(let X=0;X<C.count;X++){let z=X*R;f===!0&&(s.fromBufferAttribute(C,X),S[O+z+0]=s.x,S[O+z+1]=s.y,S[O+z+2]=s.z,S[O+z+3]=0),p===!0&&(s.fromBufferAttribute(N,X),S[O+z+4]=s.x,S[O+z+5]=s.y,S[O+z+6]=s.z,S[O+z+7]=0),_===!0&&(s.fromBufferAttribute(k,X),S[O+z+8]=s.x,S[O+z+9]=s.y,S[O+z+10]=s.z,S[O+z+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Y(y,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ao=class extends pn{constructor(e,t,n,s,r,o,a,l,c,h=po){if(h!==po&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===po&&(n=_r),n===void 0&&h===zs&&(n=Bs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$0=new pn,Hm=new Ao(1,1),J0=new oc,Q0=new pd,eg=new hc,Gm=[],Wm=[],Xm=new Float32Array(16),qm=new Float32Array(9),Ym=new Float32Array(4);function Bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gm[s];if(r===void 0&&(r=new Float32Array(s),Gm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zc(i,e){let t=Wm[e];t===void 0&&(t=new Int32Array(e),Wm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Ym.set(n),i.uniformMatrix2fv(this.addr,!1,Ym),on(t,n)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;qm.set(n),i.uniformMatrix3fv(this.addr,!1,qm),on(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Xm.set(n),i.uniformMatrix4fv(this.addr,!1,Xm),on(t,n)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function iM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function aM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hm.compareFunction=q0,r=Hm):r=$0,t.setTexture2D(e||r,s)}function lM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Q0,s)}function cM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||eg,s)}function hM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||J0,s)}function uM(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return jx;case 35666:return Zx;case 35674:return Kx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return Qx;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}function dM(i,e){i.uniform1fv(this.addr,e)}function fM(i,e){let t=Bo(e,this.size,2);i.uniform2fv(this.addr,t)}function pM(i,e){let t=Bo(e,this.size,3);i.uniform3fv(this.addr,t)}function mM(i,e){let t=Bo(e,this.size,4);i.uniform4fv(this.addr,t)}function gM(i,e){let t=Bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _M(i,e){let t=Bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yM(i,e){let t=Bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vM(i,e){i.uniform1iv(this.addr,e)}function xM(i,e){i.uniform2iv(this.addr,e)}function MM(i,e){i.uniform3iv(this.addr,e)}function bM(i,e){i.uniform4iv(this.addr,e)}function SM(i,e){i.uniform1uiv(this.addr,e)}function TM(i,e){i.uniform2uiv(this.addr,e)}function wM(i,e){i.uniform3uiv(this.addr,e)}function AM(i,e){i.uniform4uiv(this.addr,e)}function EM(i,e,t){let n=this.cache,s=e.length,r=zc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||$0,r[o])}function CM(i,e,t){let n=this.cache,s=e.length,r=zc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Q0,r[o])}function RM(i,e,t){let n=this.cache,s=e.length,r=zc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||eg,r[o])}function IM(i,e,t){let n=this.cache,s=e.length,r=zc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||J0,r[o])}function PM(i){switch(i){case 5126:return dM;case 35664:return fM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return _M;case 35676:return yM;case 5124:case 35670:return vM;case 35667:case 35671:return xM;case 35668:case 35672:return MM;case 35669:case 35673:return bM;case 5125:return SM;case 36294:return TM;case 36295:return wM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return IM}}var _d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uM(t.type)}},yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PM(t.type)}},vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function jm(i,e){i.seq.push(e),i.map[e.id]=e}function DM(i,e,t){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),o=yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jm(t,c===void 0?new _d(a,i,e):new yd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new vd(a),jm(t,u)),t=u}}}var go=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);DM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Zm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var LM=37297,kM=0;function NM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Km=new st;function UM(i){at._getMatrix(Km,at.workingColorSpace,i);let e=`mat3( ${Km.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Bc:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $m(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+NM(i.getShaderSource(e),o)}else return s}function OM(i,e){let t=UM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function FM(i,e){let t;switch(e){case Zd:t="Linear";break;case Kd:t="Reinhard";break;case $d:t="Cineon";break;case za:t="ACESFilmic";break;case Jd:t="AgX";break;case Qd:t="Neutral";break;case e_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new E;function BM(){at.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function VM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function HM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pa(i){return i!==""}function Jm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(i){return i.replace(GM,XM)}var WM=new Map;function XM(i,e){let t=ot[e];if(t===void 0){let n=WM.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xd(t)}var qM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(i){return i.replace(qM,YM)}function YM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===L0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function ZM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yo:case vo:e="ENVMAP_TYPE_CUBE";break;case Oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function KM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vo:e="ENVMAP_MODE_REFRACTION";break}return e}function $M(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case k0:e="ENVMAP_BLENDING_MULTIPLY";break;case J1:e="ENVMAP_BLENDING_MIX";break;case Q1:e="ENVMAP_BLENDING_ADD";break}return e}function JM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function QM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jM(t),c=ZM(t),h=KM(t),u=$M(t),d=JM(t),f=zM(t),p=VM(r),_=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pa).join(`
`),m.length>0&&(m+=`
`)):(g=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),m=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Os?"#define TONE_MAPPING":"",t.toneMapping!==Os?ot.tonemapping_pars_fragment:"",t.toneMapping!==Os?FM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,OM("linearToOutputTexel",t.outputColorSpace),BM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=xd(o),o=Jm(o,t),o=Qm(o,t),a=xd(a),a=Jm(a,t),a=Qm(a,t),o=e0(o),a=e0(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=v+g+o,y=v+m+a,A=Zm(s,s.VERTEX_SHADER,x),S=Zm(s,s.FRAGMENT_SHADER,y);s.attachShader(_,A),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(S).trim(),X=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,S);else{let ne=$m(s,A,"vertex"),H=$m(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+ne+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||O==="")&&(z=!1);z&&(C.diagnostics={runnable:X,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:m}})}s.deleteShader(A),s.deleteShader(S),R=new go(s,_),b=HM(s,_)}let R;this.getUniforms=function(){return R===void 0&&P(this),R};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,LM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=S,this}var eb=0,Md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bd(e),t.set(e,n)),n}},bd=class{constructor(e){this.id=eb++,this.code=e,this.usedTimes=0}};function tb(i,e,t,n,s,r,o){let a=new Ta,l=new Md,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,C,N,k){let O=N.fog,X=k.geometry,z=b.isMeshStandardMaterial?N.environment:null,ne=(b.isMeshStandardMaterial?t:e).get(b.envMap||z),H=ne&&ne.mapping===Oc?ne.image.height:null,$=p[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=de!==void 0?de.length:0,Ne=0;X.morphAttributes.position!==void 0&&(Ne=1),X.morphAttributes.normal!==void 0&&(Ne=2),X.morphAttributes.color!==void 0&&(Ne=3);let ct,j,le,Te;if($){let Tt=Wi[$];ct=Tt.vertexShader,j=Tt.fragmentShader}else ct=b.vertexShader,j=b.fragmentShader,l.update(b),le=l.getVertexShaderID(b),Te=l.getFragmentShaderID(b);let ce=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),He=k.isInstancedMesh===!0,Be=k.isBatchedMesh===!0,ut=!!b.map,ee=!!b.matcap,he=!!ne,L=!!b.aoMap,Le=!!b.lightMap,oe=!!b.bumpMap,we=!!b.normalMap,pe=!!b.displacementMap,Ge=!!b.emissiveMap,Me=!!b.metalnessMap,D=!!b.roughnessMap,T=b.anisotropy>0,V=b.clearcoat>0,Z=b.dispersion>0,ie=b.iridescence>0,K=b.sheen>0,Pe=b.transmission>0,me=T&&!!b.anisotropyMap,ve=V&&!!b.clearcoatMap,tt=V&&!!b.clearcoatNormalMap,ae=V&&!!b.clearcoatRoughnessMap,Re=ie&&!!b.iridescenceMap,We=ie&&!!b.iridescenceThicknessMap,Ke=K&&!!b.sheenColorMap,Ie=K&&!!b.sheenRoughnessMap,dt=!!b.specularMap,$e=!!b.specularColorMap,gt=!!b.specularIntensityMap,U=Pe&&!!b.transmissionMap,ge=Pe&&!!b.thicknessMap,q=!!b.gradientMap,te=!!b.alphaMap,Ae=b.alphaTest>0,be=!!b.alphaHash,nt=!!b.extensions,Ht=Os;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let Tn={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:ct,fragmentShader:j,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:Te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Be,batchingColor:Be&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:gn,alphaToCoverage:!!b.alphaToCoverage,map:ut,matcap:ee,envMap:he,envMapMode:he&&ne.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:Le,bumpMap:oe,normalMap:we,displacementMap:d&&pe,emissiveMap:Ge,normalMapObjectSpace:we&&b.normalMapType===r_,normalMapTangentSpace:we&&b.normalMapType===cf,metalnessMap:Me,roughnessMap:D,anisotropy:T,anisotropyMap:me,clearcoat:V,clearcoatMap:ve,clearcoatNormalMap:tt,clearcoatRoughnessMap:ae,dispersion:Z,iridescence:ie,iridescenceMap:Re,iridescenceThicknessMap:We,sheen:K,sheenColorMap:Ke,sheenRoughnessMap:Ie,specularMap:dt,specularColorMap:$e,specularIntensityMap:gt,transmission:Pe,transmissionMap:U,thicknessMap:ge,gradientMap:q,opaque:b.transparent===!1&&b.blending===fo&&b.alphaToCoverage===!1,alphaMap:te,alphaTest:Ae,alphaHash:be,combine:b.combine,mapUv:ut&&_(b.map.channel),aoMapUv:L&&_(b.aoMap.channel),lightMapUv:Le&&_(b.lightMap.channel),bumpMapUv:oe&&_(b.bumpMap.channel),normalMapUv:we&&_(b.normalMap.channel),displacementMapUv:pe&&_(b.displacementMap.channel),emissiveMapUv:Ge&&_(b.emissiveMap.channel),metalnessMapUv:Me&&_(b.metalnessMap.channel),roughnessMapUv:D&&_(b.roughnessMap.channel),anisotropyMapUv:me&&_(b.anisotropyMap.channel),clearcoatMapUv:ve&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:tt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:We&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(b.sheenRoughnessMap.channel),specularMapUv:dt&&_(b.specularMap.channel),specularColorMapUv:$e&&_(b.specularColorMap.channel),specularIntensityMapUv:gt&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:ge&&_(b.thicknessMap.channel),alphaMapUv:te&&_(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(we||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(ut||te),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:ut&&b.map.isVideoTexture===!0&&at.getTransfer(b.map.colorSpace)===bt,decodeVideoTextureEmissive:Ge&&b.emissiveMap.isVideoTexture===!0&&at.getTransfer(b.emissiveMap.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ct,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:nt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&b.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Tn.vertexUv1s=c.has(1),Tn.vertexUv2s=c.has(2),Tn.vertexUv3s=c.has(3),c.clear(),Tn}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(v(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=p[b.type],C;if(M){let N=Wi[M];C=Rn.clone(N.uniforms)}else C=b.uniforms;return C}function A(b,M){let C;for(let N=0,k=h.length;N<k;N++){let O=h[N];if(O.cacheKey===M){C=O,++C.usedTimes;break}}return C===void 0&&(C=new QM(i,M,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function P(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:P,programs:h,dispose:R}}function nb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ib(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function n0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function i0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,p,_,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||ib),n.length>1&&n.sort(d||n0),s.length>1&&s.sort(d||n0)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function sb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new i0,i.set(n,[o])):s>=r.length?(o=new i0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function rb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new ue};break;case"SpotLight":t={position:new E,direction:new E,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new E,halfWidth:new E,halfHeight:new E};break}return i[e.id]=t,t}}}function ob(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ab=0;function lb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cb(i){let e=new rb,t=ob(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);let s=new E,r=new ke,o=new ke;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,v=0,x=0,y=0,A=0,S=0,P=0;c.sort(lb);for(let b=0,M=c.length;b<M;b++){let C=c[b],N=C.color,k=C.intensity,O=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*k,u+=N.g*k,d+=N.b*k;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],k);P++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ne=C.shadow,H=t.get(C);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=z,f++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(N).multiplyScalar(k),z.distance=O,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[_]=z;let ne=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,ne.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[_]=ne.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=X,y++}_++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(N).multiplyScalar(k),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=z,g++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let ne=C.shadow,H=t.get(C);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,H.shadowCameraNear=ne.camera.near,H.shadowCameraFar=ne.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=C.shadow.matrix,x++}n.point[p]=z,p++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(k),z.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[m]=z,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=P,R.directionalLength=f,R.pointLength=p,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=P,n.version=ab++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let x=c[m];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(x.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function s0(i){let e=new cb(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new s0(i),e.set(s,[a])):r>=o.length?(a=new s0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sd=class extends Nn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=i_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Td=class extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,db=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function fb(i,e,t){let n=new wa,s=new Y,r=new Y,o=new ft,a=new Sd({depthPacking:s_}),l=new Td,c={},h=t.maxTextureSize,u={[Yi]:en,[en]:Yi,[Ct]:Ct},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:ub,fragmentShader:db}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L0;let m=this.type;this.render=function(S,P,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(tn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=m!==cs&&this.type===cs,O=m===cs&&this.type!==cs;for(let X=0,z=S.length;X<z;X++){let ne=S[X],H=ne.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();if(s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y)),H.map===null||k===!0||O===!0){let _e=this.type!==cs?{minFilter:nn,magFilter:nn}:{};H.map!==null&&H.map.dispose(),H.map=new Bt(s.x,s.y,_e),H.map.texture.name=ne.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let de=H.getViewportCount();for(let _e=0;_e<de;_e++){let Ne=H.getViewport(_e);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),N.viewport(o),H.updateMatrices(ne,_e),n=H.getFrustum(),y(P,R,H.camera,ne,this.type)}H.isPointLightShadow!==!0&&this.type===cs&&v(H,R),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,C)};function v(S,P){let R=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Bt(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(P,null,R,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(P,null,R,f,_,null)}function x(S,P,R,b){let M=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let N=M.uuid,k=P.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let X=O[k];X===void 0&&(X=M.clone(),O[k]=X,P.addEventListener("dispose",A)),M=X}if(M.visible=P.visible,M.wireframe=P.wireframe,b===cs?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=R}return M}function y(S,P,R,b,M){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===cs)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let k=e.update(S),O=S.material;if(Array.isArray(O)){let X=k.groups;for(let z=0,ne=X.length;z<ne;z++){let H=X[z],$=O[H.materialIndex];if($&&$.visible){let de=x(S,$,b,M);S.onBeforeShadow(i,S,P,R,k,de,H),i.renderBufferDirect(R,null,k,de,S,H),S.onAfterShadow(i,S,P,R,k,de,H)}}}else if(O.visible){let X=x(S,O,b,M);S.onBeforeShadow(i,S,P,R,k,X,null),i.renderBufferDirect(R,null,k,X,S,null),S.onAfterShadow(i,S,P,R,k,X,null)}}let N=S.children;for(let k=0,O=N.length;k<O;k++)y(N[k],P,R,b,M)}function A(S){S.target.removeEventListener("dispose",A);for(let R in c){let b=c[R],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var pb={[Iu]:Pu,[Du]:Nu,[Lu]:Uu,[_o]:ku,[Pu]:Iu,[Nu]:Du,[Uu]:Lu,[ku]:_o};function mb(i,e){function t(){let U=!1,ge=new ft,q=null,te=new ft(0,0,0,0);return{setMask:function(Ae){q!==Ae&&!U&&(i.colorMask(Ae,Ae,Ae,Ae),q=Ae)},setLocked:function(Ae){U=Ae},setClear:function(Ae,be,nt,Ht,Tn){Tn===!0&&(Ae*=Ht,be*=Ht,nt*=Ht),ge.set(Ae,be,nt,Ht),te.equals(ge)===!1&&(i.clearColor(Ae,be,nt,Ht),te.copy(ge))},reset:function(){U=!1,q=null,te.set(-1,0,0,0)}}}function n(){let U=!1,ge=!1,q=null,te=null,Ae=null;return{setReversed:function(be){if(ge!==be){let nt=e.get("EXT_clip_control");ge?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let Ht=Ae;Ae=null,this.setClear(Ht)}ge=be},getReversed:function(){return ge},setTest:function(be){be?ce(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(be){q!==be&&!U&&(i.depthMask(be),q=be)},setFunc:function(be){if(ge&&(be=pb[be]),te!==be){switch(be){case Iu:i.depthFunc(i.NEVER);break;case Pu:i.depthFunc(i.ALWAYS);break;case Du:i.depthFunc(i.LESS);break;case _o:i.depthFunc(i.LEQUAL);break;case Lu:i.depthFunc(i.EQUAL);break;case ku:i.depthFunc(i.GEQUAL);break;case Nu:i.depthFunc(i.GREATER);break;case Uu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=be}},setLocked:function(be){U=be},setClear:function(be){Ae!==be&&(ge&&(be=1-be),i.clearDepth(be),Ae=be)},reset:function(){U=!1,q=null,te=null,Ae=null,ge=!1}}}function s(){let U=!1,ge=null,q=null,te=null,Ae=null,be=null,nt=null,Ht=null,Tn=null;return{setTest:function(Tt){U||(Tt?ce(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(Tt){ge!==Tt&&!U&&(i.stencilMask(Tt),ge=Tt)},setFunc:function(Tt,bi,ts){(q!==Tt||te!==bi||Ae!==ts)&&(i.stencilFunc(Tt,bi,ts),q=Tt,te=bi,Ae=ts)},setOp:function(Tt,bi,ts){(be!==Tt||nt!==bi||Ht!==ts)&&(i.stencilOp(Tt,bi,ts),be=Tt,nt=bi,Ht=ts)},setLocked:function(Tt){U=Tt},setClear:function(Tt){Tn!==Tt&&(i.clearStencil(Tt),Tn=Tt)},reset:function(){U=!1,ge=null,q=null,te=null,Ae=null,be=null,nt=null,Ht=null,Tn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,v=null,x=null,y=null,A=null,S=null,P=new ue(0,0,0),R=0,b=!1,M=null,C=null,N=null,k=null,O=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ne=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=ne>=1):H.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=ne>=2);let $=null,de={},_e=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),ct=new ft().fromArray(_e),j=new ft().fromArray(Ne);function le(U,ge,q,te){let Ae=new Uint8Array(4),be=i.createTexture();i.bindTexture(U,be),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<q;nt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(ge+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return be}let Te={};Te[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(_o),oe(!1),we(om),ce(i.CULL_FACE),L(tn);function ce(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function De(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function He(U,ge){return u[U]!==ge?(i.bindFramebuffer(U,ge),u[U]=ge,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Be(U,ge){let q=f,te=!1;if(U){q=d.get(ge),q===void 0&&(q=[],d.set(ge,q));let Ae=U.textures;if(q.length!==Ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let be=0,nt=Ae.length;be<nt;be++)q[be]=i.COLOR_ATTACHMENT0+be;q.length=Ae.length,te=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,te=!0);te&&i.drawBuffers(q)}function ut(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let ee={[si]:i.FUNC_ADD,[B1]:i.FUNC_SUBTRACT,[z1]:i.FUNC_REVERSE_SUBTRACT};ee[V1]=i.MIN,ee[H1]=i.MAX;let he={[Oo]:i.ZERO,[jd]:i.ONE,[G1]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[Y1]:i.SRC_ALPHA_SATURATE,[Fo]:i.DST_COLOR,[Uc]:i.DST_ALPHA,[W1]:i.ONE_MINUS_SRC_COLOR,[Ru]:i.ONE_MINUS_SRC_ALPHA,[q1]:i.ONE_MINUS_DST_COLOR,[X1]:i.ONE_MINUS_DST_ALPHA,[j1]:i.CONSTANT_COLOR,[Z1]:i.ONE_MINUS_CONSTANT_COLOR,[K1]:i.CONSTANT_ALPHA,[$1]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,ge,q,te,Ae,be,nt,Ht,Tn,Tt){if(U===tn){_===!0&&(De(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),U!==Ba){if(U!==g||Tt!==b){if((m!==si||y!==si)&&(i.blendEquation(i.FUNC_ADD),m=si,y=si),Tt)switch(U){case fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.ONE,i.ONE);break;case am:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case am:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,x=null,A=null,S=null,P.set(0,0,0),R=0,g=U,b=Tt}return}Ae=Ae||ge,be=be||q,nt=nt||te,(ge!==m||Ae!==y)&&(i.blendEquationSeparate(ee[ge],ee[Ae]),m=ge,y=Ae),(q!==v||te!==x||be!==A||nt!==S)&&(i.blendFuncSeparate(he[q],he[te],he[be],he[nt]),v=q,x=te,A=be,S=nt),(Ht.equals(P)===!1||Tn!==R)&&(i.blendColor(Ht.r,Ht.g,Ht.b,Tn),P.copy(Ht),R=Tn),g=U,b=!1}function Le(U,ge){U.side===Ct?De(i.CULL_FACE):ce(i.CULL_FACE);let q=U.side===en;ge&&(q=!q),oe(q),U.blending===fo&&U.transparent===!1?L(tn):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let te=U.stencilWrite;a.setTest(te),te&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function we(U){U!==O1?(ce(i.CULL_FACE),U!==C&&(U===om?i.cullFace(i.BACK):U===F1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),C=U}function pe(U){U!==N&&(z&&i.lineWidth(U),N=U)}function Ge(U,ge,q){U?(ce(i.POLYGON_OFFSET_FILL),(k!==ge||O!==q)&&(i.polygonOffset(ge,q),k=ge,O=q)):De(i.POLYGON_OFFSET_FILL)}function Me(U){U?ce(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function D(U){U===void 0&&(U=i.TEXTURE0+X-1),$!==U&&(i.activeTexture(U),$=U)}function T(U,ge,q){q===void 0&&($===null?q=i.TEXTURE0+X-1:q=$);let te=de[q];te===void 0&&(te={type:void 0,texture:void 0},de[q]=te),(te.type!==U||te.texture!==ge)&&($!==q&&(i.activeTexture(q),$=q),i.bindTexture(U,ge||Te[U]),te.type=U,te.texture=ge)}function V(){let U=de[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(U){ct.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ct.copy(U))}function Ie(U){j.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function dt(U,ge){let q=c.get(ge);q===void 0&&(q=new WeakMap,c.set(ge,q));let te=q.get(U);te===void 0&&(te=i.getUniformBlockIndex(ge,U.name),q.set(U,te))}function $e(U,ge){let te=c.get(ge).get(U);l.get(ge)!==te&&(i.uniformBlockBinding(ge,te,U.__bindingPointIndex),l.set(ge,te))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,de={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,v=null,x=null,y=null,A=null,S=null,P=new ue(0,0,0),R=0,b=!1,M=null,C=null,N=null,k=null,O=null,ct.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:De,bindFramebuffer:He,drawBuffers:Be,useProgram:ut,setBlending:L,setMaterial:Le,setFlipSided:oe,setCullFace:we,setLineWidth:pe,setPolygonOffset:Ge,setScissorTest:Me,activeTexture:D,bindTexture:T,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:ie,texImage2D:Re,texImage3D:We,updateUBOMapping:dt,uniformBlockBinding:$e,texStorage2D:tt,texStorage3D:ae,texSubImage2D:K,texSubImage3D:Pe,compressedTexSubImage2D:me,compressedTexSubImage3D:ve,scissor:Ke,viewport:Ie,reset:gt}}function r0(i,e,t,n){let s=gb(n);switch(t){case B0:return i*e;case V0:return i*e;case H0:return i*e*2;case rf:return i*e/s.components*s.byteLength;case of:return i*e/s.components*s.byteLength;case G0:return i*e*2/s.components*s.byteLength;case af:return i*e*2/s.components*s.byteLength;case z0:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case lf:return i*e*4/s.components*s.byteLength;case Ql:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zu:case Hu:return Math.max(i,16)*Math.max(e,8)/4;case Bu:case Vu:return Math.max(i,8)*Math.max(e,8)/2;case Gu:case Wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ju:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $u:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ed:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case td:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case id:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ic:case od:case ad:return Math.ceil(i/4)*Math.ceil(e/4)*16;case W0:case ld:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cd:case hd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gb(i){switch(i){case Ri:case U0:return{byteLength:1,components:1};case ba:case O0:case an:return{byteLength:2,components:1};case nf:case sf:return{byteLength:2,components:4};case _r:case tf:case Ci:return{byteLength:4,components:1};case F0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _b(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Y,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return f?new OffscreenCanvas(D,T):Sa("canvas")}function _(D,T,V){let Z=1,ie=Me(D);if((ie.width>V||ie.height>V)&&(Z=V/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let K=Math.floor(Z*ie.width),Pe=Math.floor(Z*ie.height);u===void 0&&(u=p(K,Pe));let me=T?p(K,Pe):u;return me.width=K,me.height=Pe,me.getContext("2d").drawImage(D,0,0,K,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Pe+")."),me}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(D,T,V,Z,ie=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=T;if(T===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),T===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),T===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),T===i.RGBA){let Pe=ie?Bc:at.getTransfer(Z);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Pe===bt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(D,T){let V;return D?T===null||T===_r||T===Bs?V=i.DEPTH24_STENCIL8:T===Ci?V=i.DEPTH32F_STENCIL8:T===ba&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_r||T===Bs?V=i.DEPTH_COMPONENT24:T===Ci?V=i.DEPTH_COMPONENT32F:T===ba&&(V=i.DEPTH_COMPONENT16),V}function A(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==nn&&D.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function S(D){let T=D.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&h.delete(T)}function P(D){let T=D.target;T.removeEventListener("dispose",P),M(T)}function R(D){let T=n.get(D);if(T.__webglInit===void 0)return;let V=D.source,Z=d.get(V);if(Z){let ie=Z[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(D),Object.keys(Z).length===0&&d.delete(V)}n.remove(D)}function b(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let V=D.source,Z=d.get(V);delete Z[T.__cacheKey],o.memory.textures--}function M(D){let T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let ie=0;ie<T.__webglFramebuffer[Z].length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[Z][ie]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=D.textures;for(let Z=0,ie=V.length;Z<ie;Z++){let K=n.get(V[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[Z])}n.remove(D)}let C=0;function N(){C=0}function k(){let D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function O(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function X(D,T){let V=n.get(D);if(D.isVideoTexture&&pe(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){let Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,D,T);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function z(D,T){let V=n.get(D);if(D.version>0&&V.__version!==D.version){j(V,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function ne(D,T){let V=n.get(D);if(D.version>0&&V.__version!==D.version){j(V,D,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function H(D,T){let V=n.get(D);if(D.version>0&&V.__version!==D.version){le(V,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let $={[xn]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},de={[nn]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},_e={[o_]:i.NEVER,[d_]:i.ALWAYS,[a_]:i.LESS,[q0]:i.LEQUAL,[l_]:i.EQUAL,[u_]:i.GEQUAL,[c_]:i.GREATER,[h_]:i.NOTEQUAL};function Ne(D,T){if(T.type===Ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===ma||T.magFilter===co||T.magFilter===qi||T.minFilter===zn||T.minFilter===ma||T.minFilter===co||T.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,$[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,$[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,$[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,de[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,de[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,_e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==co&&T.minFilter!==qi||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ct(D,T){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",S));let Z=T.source,ie=d.get(Z);ie===void 0&&(ie={},d.set(Z,ie));let K=O(T);if(K!==D.__cacheKey){ie[K]===void 0&&(ie[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[K].usedTimes++;let Pe=ie[D.__cacheKey];Pe!==void 0&&(ie[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(T)),D.__cacheKey=K,D.__webglTexture=ie[K].texture}return V}function j(D,T,V){let Z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=i.TEXTURE_3D);let ie=ct(D,T),K=T.source;t.bindTexture(Z,D.__webglTexture,i.TEXTURE0+V);let Pe=n.get(K);if(K.version!==Pe.__version||ie===!0){t.activeTexture(i.TEXTURE0+V);let me=at.getPrimaries(at.workingColorSpace),ve=T.colorSpace===Xi?null:at.getPrimaries(T.colorSpace),tt=T.colorSpace===Xi||me===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ae=_(T.image,!1,s.maxTextureSize);ae=Ge(T,ae);let Re=r.convert(T.format,T.colorSpace),We=r.convert(T.type),Ke=x(T.internalFormat,Re,We,T.colorSpace,T.isVideoTexture);Ne(Z,T);let Ie,dt=T.mipmaps,$e=T.isVideoTexture!==!0,gt=Pe.__version===void 0||ie===!0,U=K.dataReady,ge=A(T,ae);if(T.isDepthTexture)Ke=y(T.format===zs,T.type),gt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Ke,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ke,ae.width,ae.height,0,Re,We,null));else if(T.isDataTexture)if(dt.length>0){$e&&gt&&t.texStorage2D(i.TEXTURE_2D,ge,Ke,dt[0].width,dt[0].height);for(let q=0,te=dt.length;q<te;q++)Ie=dt[q],$e?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ie.width,Ie.height,Re,We,Ie.data):t.texImage2D(i.TEXTURE_2D,q,Ke,Ie.width,Ie.height,0,Re,We,Ie.data);T.generateMipmaps=!1}else $e?(gt&&t.texStorage2D(i.TEXTURE_2D,ge,Ke,ae.width,ae.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Re,We,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Ke,ae.width,ae.height,0,Re,We,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$e&&gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ke,dt[0].width,dt[0].height,ae.depth);for(let q=0,te=dt.length;q<te;q++)if(Ie=dt[q],T.format!==Vn)if(Re!==null)if($e){if(U)if(T.layerUpdates.size>0){let Ae=r0(Ie.width,Ie.height,T.format,T.type);for(let be of T.layerUpdates){let nt=Ie.data.subarray(be*Ae/Ie.data.BYTES_PER_ELEMENT,(be+1)*Ae/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,be,Ie.width,Ie.height,1,Re,nt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ie.width,Ie.height,ae.depth,Re,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ke,Ie.width,Ie.height,ae.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ie.width,Ie.height,ae.depth,Re,We,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ke,Ie.width,Ie.height,ae.depth,0,Re,We,Ie.data)}else{$e&&gt&&t.texStorage2D(i.TEXTURE_2D,ge,Ke,dt[0].width,dt[0].height);for(let q=0,te=dt.length;q<te;q++)Ie=dt[q],T.format!==Vn?Re!==null?$e?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ie.width,Ie.height,Re,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ie.width,Ie.height,Re,We,Ie.data):t.texImage2D(i.TEXTURE_2D,q,Ke,Ie.width,Ie.height,0,Re,We,Ie.data)}else if(T.isDataArrayTexture)if($e){if(gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ke,ae.width,ae.height,ae.depth),U)if(T.layerUpdates.size>0){let q=r0(ae.width,ae.height,T.format,T.type);for(let te of T.layerUpdates){let Ae=ae.data.subarray(te*q/ae.data.BYTES_PER_ELEMENT,(te+1)*q/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,Re,We,Ae)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Re,We,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,ae.width,ae.height,ae.depth,0,Re,We,ae.data);else if(T.isData3DTexture)$e?(gt&&t.texStorage3D(i.TEXTURE_3D,ge,Ke,ae.width,ae.height,ae.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Re,We,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,ae.width,ae.height,ae.depth,0,Re,We,ae.data);else if(T.isFramebufferTexture){if(gt)if($e)t.texStorage2D(i.TEXTURE_2D,ge,Ke,ae.width,ae.height);else{let q=ae.width,te=ae.height;for(let Ae=0;Ae<ge;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Ke,q,te,0,Re,We,null),q>>=1,te>>=1}}else if(dt.length>0){if($e&&gt){let q=Me(dt[0]);t.texStorage2D(i.TEXTURE_2D,ge,Ke,q.width,q.height)}for(let q=0,te=dt.length;q<te;q++)Ie=dt[q],$e?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Re,We,Ie):t.texImage2D(i.TEXTURE_2D,q,Ke,Re,We,Ie);T.generateMipmaps=!1}else if($e){if(gt){let q=Me(ae);t.texStorage2D(i.TEXTURE_2D,ge,Ke,q.width,q.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,We,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Re,We,ae);g(T)&&m(Z),Pe.__version=K.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function le(D,T,V){if(T.image.length!==6)return;let Z=ct(D,T),ie=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let K=n.get(ie);if(ie.version!==K.__version||Z===!0){t.activeTexture(i.TEXTURE0+V);let Pe=at.getPrimaries(at.workingColorSpace),me=T.colorSpace===Xi?null:at.getPrimaries(T.colorSpace),ve=T.colorSpace===Xi||Pe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let tt=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,Re=[];for(let te=0;te<6;te++)!tt&&!ae?Re[te]=_(T.image[te],!0,s.maxCubemapSize):Re[te]=ae?T.image[te].image:T.image[te],Re[te]=Ge(T,Re[te]);let We=Re[0],Ke=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),dt=x(T.internalFormat,Ke,Ie,T.colorSpace),$e=T.isVideoTexture!==!0,gt=K.__version===void 0||Z===!0,U=ie.dataReady,ge=A(T,We);Ne(i.TEXTURE_CUBE_MAP,T);let q;if(tt){$e&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,dt,We.width,We.height);for(let te=0;te<6;te++){q=Re[te].mipmaps;for(let Ae=0;Ae<q.length;Ae++){let be=q[Ae];T.format!==Vn?Ke!==null?$e?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,0,0,be.width,be.height,Ke,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,dt,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,0,0,be.width,be.height,Ke,Ie,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,dt,be.width,be.height,0,Ke,Ie,be.data)}}}else{if(q=T.mipmaps,$e&&gt){q.length>0&&ge++;let te=Me(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,dt,te.width,te.height)}for(let te=0;te<6;te++)if(ae){$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Re[te].width,Re[te].height,Ke,Ie,Re[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,dt,Re[te].width,Re[te].height,0,Ke,Ie,Re[te].data);for(let Ae=0;Ae<q.length;Ae++){let nt=q[Ae].image[te].image;$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,0,0,nt.width,nt.height,Ke,Ie,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,dt,nt.width,nt.height,0,Ke,Ie,nt.data)}}else{$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ke,Ie,Re[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,dt,Ke,Ie,Re[te]);for(let Ae=0;Ae<q.length;Ae++){let be=q[Ae];$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,0,0,Ke,Ie,be.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,dt,Ke,Ie,be.image[te])}}}g(T)&&m(i.TEXTURE_CUBE_MAP),K.__version=ie.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Te(D,T,V,Z,ie,K){let Pe=r.convert(V.format,V.colorSpace),me=r.convert(V.type),ve=x(V.internalFormat,Pe,me,V.colorSpace),tt=n.get(T),ae=n.get(V);if(ae.__renderTarget=T,!tt.__hasExternalTextures){let Re=Math.max(1,T.width>>K),We=Math.max(1,T.height>>K);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,ve,Re,We,T.depth,0,Pe,me,null):t.texImage2D(ie,K,ve,Re,We,0,Pe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ie,ae.__webglTexture,0,oe(T)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ie,ae.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(D,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let Z=T.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,K=y(T.stencilBuffer,ie),Pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=oe(T);we(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,K,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,D)}else{let Z=T.textures;for(let ie=0;ie<Z.length;ie++){let K=Z[ie],Pe=r.convert(K.format,K.colorSpace),me=r.convert(K.type),ve=x(K.internalFormat,Pe,me,K.colorSpace),tt=oe(T);V&&we(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,ve,T.width,T.height):we(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,ve,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ve,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);let ie=Z.__webglTexture,K=oe(T);if(T.depthTexture.format===po)we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(T.depthTexture.format===zs)we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function He(D){let T=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let Z=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=Z}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");De(T.__webglFramebuffer,D)}else if(V){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=i.createRenderbuffer(),ce(T.__webglDepthbuffer[Z],D,!1);else{let ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ce(T.__webglDepthbuffer,D,!1);else{let Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(D,T,V){let Z=n.get(D);T!==void 0&&Te(Z.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&He(D)}function ut(D){let T=D.texture,V=n.get(D),Z=n.get(T);D.addEventListener("dispose",P);let ie=D.textures,K=D.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=T.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[me]=[];for(let ve=0;ve<T.mipmaps.length;ve++)V.__webglFramebuffer[me][ve]=i.createFramebuffer()}else V.__webglFramebuffer[me]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let me=0;me<T.mipmaps.length;me++)V.__webglFramebuffer[me]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let me=0,ve=ie.length;me<ve;me++){let tt=n.get(ie[me]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&we(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){let ve=ie[me];V.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[me]);let tt=r.convert(ve.format,ve.colorSpace),ae=r.convert(ve.type),Re=x(ve.internalFormat,tt,ae,ve.colorSpace,D.isXRRenderTarget===!0),We=oe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Re,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,V.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,T);for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)Te(V.__webglFramebuffer[me][ve],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ve);else Te(V.__webglFramebuffer[me],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let me=0,ve=ie.length;me<ve;me++){let tt=ie[me],ae=n.get(tt);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Ne(i.TEXTURE_2D,tt),Te(V.__webglFramebuffer,D,tt,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),g(tt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Z.__webglTexture),Ne(me,T),T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)Te(V.__webglFramebuffer[ve],D,T,i.COLOR_ATTACHMENT0,me,ve);else Te(V.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,me,0);g(T)&&m(me),t.unbindTexture()}D.depthBuffer&&He(D)}function ee(D){let T=D.textures;for(let V=0,Z=T.length;V<Z;V++){let ie=T[V];if(g(ie)){let K=v(D),Pe=n.get(ie).__webglTexture;t.bindTexture(K,Pe),m(K),t.unbindTexture()}}}let he=[],L=[];function Le(D){if(D.samples>0){if(we(D)===!1){let T=D.textures,V=D.width,Z=D.height,ie=i.COLOR_BUFFER_BIT,K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(D),me=T.length>1;if(me)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[ve]);let tt=n.get(T[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,ie,i.NEAREST),l===!0&&(he.length=0,L.length=0,he.push(i.COLOR_ATTACHMENT0+ve),D.depthBuffer&&D.resolveDepthBuffer===!1&&(he.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[ve]);let tt=n.get(T[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function oe(D){return Math.min(s.maxSamples,D.samples)}function we(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Ge(D,T){let V=D.colorSpace,Z=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==gn&&V!==Xi&&(at.getTransfer(V)===bt?(Z!==Vn||ie!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Me(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=ne,this.setTextureCube=H,this.rebindTextures=Be,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=we}function yb(i,e){function t(n,s=Xi){let r,o=at.getTransfer(s);if(n===Ri)return i.UNSIGNED_BYTE;if(n===nf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===F0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===U0)return i.BYTE;if(n===O0)return i.SHORT;if(n===ba)return i.UNSIGNED_SHORT;if(n===tf)return i.INT;if(n===_r)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===B0)return i.ALPHA;if(n===z0)return i.RGB;if(n===Vn)return i.RGBA;if(n===V0)return i.LUMINANCE;if(n===H0)return i.LUMINANCE_ALPHA;if(n===po)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===rf)return i.RED;if(n===of)return i.RED_INTEGER;if(n===G0)return i.RG;if(n===af)return i.RG_INTEGER;if(n===lf)return i.RGBA_INTEGER;if(n===Ql||n===ec||n===tc||n===nc)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ql)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bu||n===zu||n===Vu||n===Hu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gu||n===Wu||n===Xu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gu||n===Wu)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qu||n===Yu||n===ju||n===Zu||n===Ku||n===$u||n===Ju||n===Qu||n===ed||n===td||n===nd||n===id||n===sd||n===rd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ju)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ku)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$u)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ju)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ed)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===td)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nd)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===id)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sd)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rd)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===od||n===ad)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===od)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ad)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===W0||n===ld||n===cd||n===hd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ld)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wd=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Nt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vb={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new pn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:xb,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends fs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=new Ad,g=t.getContextAttributes(),m=null,v=null,x=[],y=[],A=new Y,S=null,P=new Xt;P.viewport=new ft;let R=new Xt;R.viewport=new ft;let b=[P,R],M=new wd,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let le=x[j];return le===void 0&&(le=new ya,x[j]=le),le.getTargetRaySpace()},this.getControllerGrip=function(j){let le=x[j];return le===void 0&&(le=new ya,x[j]=le),le.getGripSpace()},this.getHand=function(j){let le=x[j];return le===void 0&&(le=new ya,x[j]=le),le.getHandSpace()};function k(j){let le=y.indexOf(j.inputSource);if(le===-1)return;let Te=x[le];Te!==void 0&&(Te.update(j.inputSource,j.frame,c||o),Te.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let j=0;j<x.length;j++){let le=y[j];le!==null&&(y[j]=null,x[j].disconnect(le))}C=null,N=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,v=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Bt(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,Te=null,ce=null;g.depth&&(ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?zs:po,Te=g.stencil?Bs:_r);let De={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Bt(d.textureWidth,d.textureHeight,{format:Vn,type:Ri,depthTexture:new Ao(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(j){for(let le=0;le<j.removed.length;le++){let Te=j.removed[le],ce=y.indexOf(Te);ce>=0&&(y[ce]=null,x[ce].disconnect(Te))}for(let le=0;le<j.added.length;le++){let Te=j.added[le],ce=y.indexOf(Te);if(ce===-1){for(let He=0;He<x.length;He++)if(He>=y.length){y.push(Te),ce=He;break}else if(y[He]===null){y[He]=Te,ce=He;break}if(ce===-1)break}let De=x[ce];De&&De.connect(Te)}}let z=new E,ne=new E;function H(j,le,Te){z.setFromMatrixPosition(le.matrixWorld),ne.setFromMatrixPosition(Te.matrixWorld);let ce=z.distanceTo(ne),De=le.projectionMatrix.elements,He=Te.projectionMatrix.elements,Be=De[14]/(De[10]-1),ut=De[14]/(De[10]+1),ee=(De[9]+1)/De[5],he=(De[9]-1)/De[5],L=(De[8]-1)/De[0],Le=(He[8]+1)/He[0],oe=Be*L,we=Be*Le,pe=ce/(-L+Le),Ge=pe*-L;if(le.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ge),j.translateZ(pe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),De[10]===-1)j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Me=Be+pe,D=ut+pe,T=oe-Ge,V=we+(ce-Ge),Z=ee*ut/D*Me,ie=he*ut/D*Me;j.projectionMatrix.makePerspective(T,V,Z,ie,Me,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function $(j,le){le===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(le.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let le=j.near,Te=j.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(Te=_.depthFar)),M.near=R.near=P.near=le,M.far=R.far=P.far=Te,(C!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,N=M.far),P.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,M.layers.mask=P.layers.mask|R.layers.mask;let ce=j.parent,De=M.cameras;$(M,ce);for(let He=0;He<De.length;He++)$(De[He],ce);De.length===2?H(M,P,R):M.projectionMatrix.copy(P.projectionMatrix),de(j,M,ce)};function de(j,le,Te){Te===null?j.matrix.copy(le.matrixWorld):(j.matrix.copy(Te.matrixWorld),j.matrix.invert(),j.matrix.multiply(le.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=bo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let _e=null;function Ne(j,le){if(h=le.getViewerPose(c||o),p=le,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ce=!1;Te.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let He=0;He<Te.length;He++){let Be=Te[He],ut=null;if(f!==null)ut=f.getViewport(Be);else{let he=u.getViewSubImage(d,Be);ut=he.viewport,He===0&&(e.setRenderTargetTextures(v,he.colorTexture,d.ignoreDepthValues?void 0:he.depthStencilTexture),e.setRenderTarget(v))}let ee=b[He];ee===void 0&&(ee=new Xt,ee.layers.enable(He),ee.viewport=new ft,b[He]=ee),ee.matrix.fromArray(Be.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Be.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ut.x,ut.y,ut.width,ut.height),He===0&&(M.matrix.copy(ee.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(ee)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){let He=u.getDepthInformation(Te[0]);He&&He.isValid&&He.texture&&_.init(e,He,s.renderState)}}for(let Te=0;Te<x.length;Te++){let ce=y[Te],De=x[Te];ce!==null&&De!==void 0&&De.update(ce,le,c||o)}_e&&_e(j,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}let ct=new K0;ct.setAnimationLoop(Ne),this.setAnimationLoop=function(j){_e=j},this.dispose=function(){}}},pr=new oi,bb=new ke;function Sb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Z0(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===en&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===en&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),x=v.envMap,y=v.envMapRotation;x&&(g.envMap.value=x,pr.copy(y),pr.x*=-1,pr.y*=-1,pr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),g.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(pr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let A=x.program;n.updateUBOMapping(v,A);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let x=u();v.__bindingPointIndex=x;let y=i.createBuffer(),A=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,P=y.length;S<P;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=R.length;b<M;b++){let C=R[b];if(f(C,S,b,A)===!0){let N=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],O=0;for(let X=0;X<k.length;X++){let z=k[X],ne=_(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,N+O,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,O),O+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,y,A){let S=v.value,P=x+"_"+y;if(A[P]===void 0)return typeof S=="number"||typeof S=="boolean"?A[P]=S:A[P]=S.clone(),!0;{let R=A[P];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[P]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function p(v){let x=v.uniforms,y=0,A=16;for(let P=0,R=x.length;P<R;P++){let b=Array.isArray(x[P])?x[P]:[x[P]];for(let M=0,C=b.length;M<C;M++){let N=b[M],k=Array.isArray(N.value)?N.value:[N.value];for(let O=0,X=k.length;O<X;O++){let z=k[O],ne=_(z),H=y%A,$=H%ne.boundary,de=H+$;y+=$,de!==0&&A-de<ne.storage&&(y+=A-de),N.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=ne.storage}}}let S=y%A;return S>0&&(y+=A-S),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){let x=v.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var uc=class{constructor(e={}){let{canvas:t=R_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=Os,this.toneMappingExposure=1;let y=this,A=!1,S=0,P=0,R=null,b=-1,M=null,C=new ft,N=new ft,k=null,O=new ue(0),X=0,z=t.width,ne=t.height,H=1,$=null,de=null,_e=new ft(0,0,z,ne),Ne=new ft(0,0,z,ne),ct=!1,j=new wa,le=!1,Te=!1,ce=new ke,De=new ke,He=new E,Be=new ft,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function he(){return R===null?H:1}let L=n;function Le(w,F){return t.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qd}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",be,!1),L===null){let F="webgl2";if(L=Le(F,w),L===null)throw Le(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let oe,we,pe,Ge,Me,D,T,V,Z,ie,K,Pe,me,ve,tt,ae,Re,We,Ke,Ie,dt,$e,gt,U;function ge(){oe=new zx(L),oe.init(),$e=new yb(L,oe),we=new kx(L,oe,e,$e),pe=new mb(L,oe),we.reverseDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),Ge=new Gx(L),Me=new nb,D=new _b(L,oe,pe,Me,we,$e,Ge),T=new Ux(y),V=new Bx(y),Z=new K_(L),gt=new Dx(L,Z),ie=new Vx(L,Z,Ge,gt),K=new Xx(L,ie,Z,Ge),Ke=new Wx(L,we,D),ae=new Nx(Me),Pe=new tb(y,T,V,oe,we,gt,ae),me=new Sb(y,Me),ve=new sb,tt=new hb(oe),We=new Px(y,T,V,pe,K,f,l),Re=new fb(y,K,we),U=new Tb(L,Ge,we,pe),Ie=new Lx(L,oe,Ge),dt=new Hx(L,oe,Ge),Ge.programs=Pe.programs,y.capabilities=we,y.extensions=oe,y.properties=Me,y.renderLists=ve,y.shadowMap=Re,y.state=pe,y.info=Ge}ge();let q=new Ed(y,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(z,ne,!1))},this.getSize=function(w){return w.set(z,ne)},this.setSize=function(w,F,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,ne=F,t.width=Math.floor(w*H),t.height=Math.floor(F*H),G===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(z*H,ne*H).floor()},this.setDrawingBufferSize=function(w,F,G){z=w,ne=F,H=G,t.width=Math.floor(w*G),t.height=Math.floor(F*G),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(_e)},this.setViewport=function(w,F,G,W){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,F,G,W),pe.viewport(C.copy(_e).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Ne)},this.setScissor=function(w,F,G,W){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,F,G,W),pe.scissor(N.copy(Ne).multiplyScalar(H).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(w){pe.setScissorTest(ct=w)},this.setOpaqueSort=function(w){$=w},this.setTransparentSort=function(w){de=w},this.getClearColor=function(w){return w.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(w=!0,F=!0,G=!0){let W=0;if(w){let B=!1;if(R!==null){let fe=R.texture.format;B=fe===lf||fe===af||fe===of}if(B){let fe=R.texture.type,Se=fe===Ri||fe===_r||fe===ba||fe===Bs||fe===nf||fe===sf,Ue=We.getClearColor(),Oe=We.getClearAlpha(),Je=Ue.r,it=Ue.g,Fe=Ue.b;Se?(p[0]=Je,p[1]=it,p[2]=Fe,p[3]=Oe,L.clearBufferuiv(L.COLOR,0,p)):(_[0]=Je,_[1]=it,_[2]=Fe,_[3]=Oe,L.clearBufferiv(L.COLOR,0,_))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ve.dispose(),tt.dispose(),Me.dispose(),T.dispose(),V.dispose(),K.dispose(),gt.dispose(),U.dispose(),Pe.dispose(),q.dispose(),q.removeEventListener("sessionstart",Jp),q.removeEventListener("sessionend",Qp),lr.stop()};function te(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=Ge.autoReset,F=Re.enabled,G=Re.autoUpdate,W=Re.needsUpdate,B=Re.type;ge(),Ge.autoReset=w,Re.enabled=F,Re.autoUpdate=G,Re.needsUpdate=W,Re.type=B}function be(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function nt(w){let F=w.target;F.removeEventListener("dispose",nt),Ht(F)}function Ht(w){Tn(w),Me.remove(w)}function Tn(w){let F=Me.get(w).programs;F!==void 0&&(F.forEach(function(G){Pe.releaseProgram(G)}),w.isShaderMaterial&&Pe.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,G,W,B,fe){F===null&&(F=ut);let Se=B.isMesh&&B.matrixWorld.determinant()<0,Ue=k1(w,F,G,W,B);pe.setMaterial(W,Se);let Oe=G.index,Je=1;if(W.wireframe===!0){if(Oe=ie.getWireframeAttribute(G),Oe===void 0)return;Je=2}let it=G.drawRange,Fe=G.attributes.position,_t=it.start*Je,Pt=(it.start+it.count)*Je;fe!==null&&(_t=Math.max(_t,fe.start*Je),Pt=Math.min(Pt,(fe.start+fe.count)*Je)),Oe!==null?(_t=Math.max(_t,0),Pt=Math.min(Pt,Oe.count)):Fe!=null&&(_t=Math.max(_t,0),Pt=Math.min(Pt,Fe.count));let Lt=Pt-_t;if(Lt<0||Lt===1/0)return;gt.setup(B,W,Ue,G,Oe);let Bn,xt=Ie;if(Oe!==null&&(Bn=Z.get(Oe),xt=dt,xt.setIndex(Bn)),B.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*he()),xt.setMode(L.LINES)):xt.setMode(L.TRIANGLES);else if(B.isLine){let ze=W.linewidth;ze===void 0&&(ze=1),pe.setLineWidth(ze*he()),B.isLineSegments?xt.setMode(L.LINES):B.isLineLoop?xt.setMode(L.LINE_LOOP):xt.setMode(L.LINE_STRIP)}else B.isPoints?xt.setMode(L.POINTS):B.isSprite&&xt.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)xt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))xt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ze=B._multiDrawStarts,ns=B._multiDrawCounts,Mt=B._multiDrawCount,Si=Oe?Z.get(Oe).bytesPerElement:1,Gr=Me.get(W).currentProgram.getUniforms();for(let qn=0;qn<Mt;qn++)Gr.setValue(L,"_gl_DrawID",qn),xt.render(ze[qn]/Si,ns[qn])}else if(B.isInstancedMesh)xt.renderInstances(_t,Lt,B.count);else if(G.isInstancedBufferGeometry){let ze=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ns=Math.min(G.instanceCount,ze);xt.renderInstances(_t,Lt,ns)}else xt.render(_t,Lt)};function Tt(w,F,G){w.transparent===!0&&w.side===Ct&&w.forceSinglePass===!1?(w.side=en,w.needsUpdate=!0,vl(w,F,G),w.side=Yi,w.needsUpdate=!0,vl(w,F,G),w.side=Ct):vl(w,F,G)}this.compile=function(w,F,G=null){G===null&&(G=w),m=tt.get(G),m.init(F),x.push(m),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),w!==G&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let W=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let fe=B.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let Ue=fe[Se];Tt(Ue,G,B),W.add(Ue)}else Tt(fe,G,B),W.add(fe)}),x.pop(),m=null,W},this.compileAsync=function(w,F,G=null){let W=this.compile(w,F,G);return new Promise(B=>{function fe(){if(W.forEach(function(Se){Me.get(Se).currentProgram.isReady()&&W.delete(Se)}),W.size===0){B(w);return}setTimeout(fe,10)}oe.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let bi=null;function ts(w){bi&&bi(w)}function Jp(){lr.stop()}function Qp(){lr.start()}let lr=new K0;lr.setAnimationLoop(ts),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(w){bi=w,q.setAnimationLoop(w),w===null?lr.stop():lr.start()},q.addEventListener("sessionstart",Jp),q.addEventListener("sessionend",Qp),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,F,R),m=tt.get(w,x.length),m.init(F),x.push(m),De.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(De),Te=this.localClippingEnabled,le=ae.init(this.clippingPlanes,Te),g=ve.get(w,v.length),g.init(),v.push(g),q.enabled===!0&&q.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&Xh(fe,F,-1/0,y.sortObjects)}Xh(w,F,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort($,de),ee=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ee&&We.addToRenderList(g,w),this.info.render.frame++,le===!0&&ae.beginShadows();let G=m.state.shadowsArray;Re.render(G,w,F),le===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,B=g.transmissive;if(m.setupLights(),F.isArrayCamera){let fe=F.cameras;if(B.length>0)for(let Se=0,Ue=fe.length;Se<Ue;Se++){let Oe=fe[Se];tm(W,B,w,Oe)}ee&&We.render(w);for(let Se=0,Ue=fe.length;Se<Ue;Se++){let Oe=fe[Se];em(g,w,Oe,Oe.viewport)}}else B.length>0&&tm(W,B,w,F),ee&&We.render(w),em(g,w,F);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,F),gt.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],le===!0&&ae.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Xh(w,F,G,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){W&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(De);let Se=K.update(w),Ue=w.material;Ue.visible&&g.push(w,Se,Ue,G,Be.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){let Se=K.update(w),Ue=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Be.copy(Se.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(De)),Array.isArray(Ue)){let Oe=Se.groups;for(let Je=0,it=Oe.length;Je<it;Je++){let Fe=Oe[Je],_t=Ue[Fe.materialIndex];_t&&_t.visible&&g.push(w,Se,_t,G,Be.z,Fe)}}else Ue.visible&&g.push(w,Se,Ue,G,Be.z,null)}}let fe=w.children;for(let Se=0,Ue=fe.length;Se<Ue;Se++)Xh(fe[Se],F,G,W)}function em(w,F,G,W){let B=w.opaque,fe=w.transmissive,Se=w.transparent;m.setupLightsView(G),le===!0&&ae.setGlobalState(y.clippingPlanes,G),W&&pe.viewport(C.copy(W)),B.length>0&&yl(B,F,G),fe.length>0&&yl(fe,F,G),Se.length>0&&yl(Se,F,G),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function tm(w,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Bt(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?an:Ri,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let fe=m.state.transmissionRenderTarget[W.id],Se=W.viewport||C;fe.setSize(Se.z,Se.w);let Ue=y.getRenderTarget();y.setRenderTarget(fe),y.getClearColor(O),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),ee&&We.render(G);let Oe=y.toneMapping;y.toneMapping=Os;let Je=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),le===!0&&ae.setGlobalState(y.clippingPlanes,W),yl(w,G,W),D.updateMultisampleRenderTarget(fe),D.updateRenderTargetMipmap(fe),oe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Fe=0,_t=F.length;Fe<_t;Fe++){let Pt=F[Fe],Lt=Pt.object,Bn=Pt.geometry,xt=Pt.material,ze=Pt.group;if(xt.side===Ct&&Lt.layers.test(W.layers)){let ns=xt.side;xt.side=en,xt.needsUpdate=!0,nm(Lt,G,W,Bn,xt,ze),xt.side=ns,xt.needsUpdate=!0,it=!0}}it===!0&&(D.updateMultisampleRenderTarget(fe),D.updateRenderTargetMipmap(fe))}y.setRenderTarget(Ue),y.setClearColor(O,X),Je!==void 0&&(W.viewport=Je),y.toneMapping=Oe}function yl(w,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,fe=w.length;B<fe;B++){let Se=w[B],Ue=Se.object,Oe=Se.geometry,Je=W===null?Se.material:W,it=Se.group;Ue.layers.test(G.layers)&&nm(Ue,F,G,Oe,Je,it)}}function nm(w,F,G,W,B,fe){w.onBeforeRender(y,F,G,W,B,fe),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(y,F,G,W,w,fe),B.transparent===!0&&B.side===Ct&&B.forceSinglePass===!1?(B.side=en,B.needsUpdate=!0,y.renderBufferDirect(G,F,W,B,w,fe),B.side=Yi,B.needsUpdate=!0,y.renderBufferDirect(G,F,W,B,w,fe),B.side=Ct):y.renderBufferDirect(G,F,W,B,w,fe),w.onAfterRender(y,F,G,W,B,fe)}function vl(w,F,G){F.isScene!==!0&&(F=ut);let W=Me.get(w),B=m.state.lights,fe=m.state.shadowsArray,Se=B.state.version,Ue=Pe.getParameters(w,B.state,fe,F,G),Oe=Pe.getProgramCacheKey(Ue),Je=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?V:T).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Je===void 0&&(w.addEventListener("dispose",nt),Je=new Map,W.programs=Je);let it=Je.get(Oe);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===Se)return sm(w,Ue),it}else Ue.uniforms=Pe.getUniforms(w),w.onBeforeCompile(Ue,y),it=Pe.acquireProgram(Ue,Oe),Je.set(Oe,it),W.uniforms=Ue.uniforms;let Fe=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=ae.uniform),sm(w,Ue),W.needsLights=U1(w),W.lightsStateVersion=Se,W.needsLights&&(Fe.ambientLightColor.value=B.state.ambient,Fe.lightProbe.value=B.state.probe,Fe.directionalLights.value=B.state.directional,Fe.directionalLightShadows.value=B.state.directionalShadow,Fe.spotLights.value=B.state.spot,Fe.spotLightShadows.value=B.state.spotShadow,Fe.rectAreaLights.value=B.state.rectArea,Fe.ltc_1.value=B.state.rectAreaLTC1,Fe.ltc_2.value=B.state.rectAreaLTC2,Fe.pointLights.value=B.state.point,Fe.pointLightShadows.value=B.state.pointShadow,Fe.hemisphereLights.value=B.state.hemi,Fe.directionalShadowMap.value=B.state.directionalShadowMap,Fe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Fe.spotShadowMap.value=B.state.spotShadowMap,Fe.spotLightMatrix.value=B.state.spotLightMatrix,Fe.spotLightMap.value=B.state.spotLightMap,Fe.pointShadowMap.value=B.state.pointShadowMap,Fe.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=it,W.uniformsList=null,it}function im(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=go.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function sm(w,F){let G=Me.get(w);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function k1(w,F,G,W,B){F.isScene!==!0&&(F=ut),D.resetTextureUnits();let fe=F.fog,Se=W.isMeshStandardMaterial?F.environment:null,Ue=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gn,Oe=(W.isMeshStandardMaterial?V:T).get(W.envMap||Se),Je=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,it=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!G.morphAttributes.position,_t=!!G.morphAttributes.normal,Pt=!!G.morphAttributes.color,Lt=Os;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Lt=y.toneMapping);let Bn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=Bn!==void 0?Bn.length:0,ze=Me.get(W),ns=m.state.lights;if(le===!0&&(Te===!0||w!==M)){let ni=w===M&&W.id===b;ae.setState(W,w,ni)}let Mt=!1;W.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==ns.state.version||ze.outputColorSpace!==Ue||B.isBatchedMesh&&ze.batching===!1||!B.isBatchedMesh&&ze.batching===!0||B.isBatchedMesh&&ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ze.instancing===!1||!B.isInstancedMesh&&ze.instancing===!0||B.isSkinnedMesh&&ze.skinning===!1||!B.isSkinnedMesh&&ze.skinning===!0||B.isInstancedMesh&&ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ze.instancingMorph===!1&&B.morphTexture!==null||ze.envMap!==Oe||W.fog===!0&&ze.fog!==fe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ae.numPlanes||ze.numIntersection!==ae.numIntersection)||ze.vertexAlphas!==Je||ze.vertexTangents!==it||ze.morphTargets!==Fe||ze.morphNormals!==_t||ze.morphColors!==Pt||ze.toneMapping!==Lt||ze.morphTargetsCount!==xt)&&(Mt=!0):(Mt=!0,ze.__version=W.version);let Si=ze.currentProgram;Mt===!0&&(Si=vl(W,F,B));let Gr=!1,qn=!1,ea=!1,kt=Si.getUniforms(),Gi=ze.uniforms;if(pe.useProgram(Si.program)&&(Gr=!0,qn=!0,ea=!0),W.id!==b&&(b=W.id,qn=!0),Gr||M!==w){pe.buffers.depth.getReversed()?(ce.copy(w.projectionMatrix),P_(ce),D_(ce),kt.setValue(L,"projectionMatrix",ce)):kt.setValue(L,"projectionMatrix",w.projectionMatrix),kt.setValue(L,"viewMatrix",w.matrixWorldInverse);let Es=kt.map.cameraPosition;Es!==void 0&&Es.setValue(L,He.setFromMatrixPosition(w.matrixWorld)),we.logarithmicDepthBuffer&&kt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&kt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,qn=!0,ea=!0)}if(B.isSkinnedMesh){kt.setOptional(L,B,"bindMatrix"),kt.setOptional(L,B,"bindMatrixInverse");let ni=B.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),kt.setValue(L,"boneTexture",ni.boneTexture,D))}B.isBatchedMesh&&(kt.setOptional(L,B,"batchingTexture"),kt.setValue(L,"batchingTexture",B._matricesTexture,D),kt.setOptional(L,B,"batchingIdTexture"),kt.setValue(L,"batchingIdTexture",B._indirectTexture,D),kt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&kt.setValue(L,"batchingColorTexture",B._colorsTexture,D));let ta=G.morphAttributes;if((ta.position!==void 0||ta.normal!==void 0||ta.color!==void 0)&&Ke.update(B,G,Si),(qn||ze.receiveShadow!==B.receiveShadow)&&(ze.receiveShadow=B.receiveShadow,kt.setValue(L,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Gi.envMap.value=Oe,Gi.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Gi.envMapIntensity.value=F.environmentIntensity),qn&&(kt.setValue(L,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&N1(Gi,ea),fe&&W.fog===!0&&me.refreshFogUniforms(Gi,fe),me.refreshMaterialUniforms(Gi,W,H,ne,m.state.transmissionRenderTarget[w.id]),go.upload(L,im(ze),Gi,D)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(go.upload(L,im(ze),Gi,D),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&kt.setValue(L,"center",B.center),kt.setValue(L,"modelViewMatrix",B.modelViewMatrix),kt.setValue(L,"normalMatrix",B.normalMatrix),kt.setValue(L,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let ni=W.uniformsGroups;for(let Es=0,Cs=ni.length;Es<Cs;Es++){let rm=ni[Es];U.update(rm,Si),U.bind(rm,Si)}}return Si}function N1(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function U1(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,F,G){Me.get(w.texture).__webglTexture=F,Me.get(w.depthTexture).__webglTexture=G;let W=Me.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let G=Me.get(w);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,G=0){R=w,S=F,P=G;let W=!0,B=null,fe=!1,Se=!1;if(w){let Oe=Me.get(w);if(Oe.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Oe.__webglFramebuffer===void 0)D.setupRenderTarget(w);else if(Oe.__hasExternalTextures)D.rebindTextures(w,Me.get(w.texture).__webglTexture,Me.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Fe=w.depthTexture;if(Oe.__boundDepthTexture!==Fe){if(Fe!==null&&Me.has(Fe)&&(w.width!==Fe.image.width||w.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(w)}}let Je=w.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Se=!0);let it=Me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(it[F])?B=it[F][G]:B=it[F],fe=!0):w.samples>0&&D.useMultisampledRTT(w)===!1?B=Me.get(w).__webglMultisampledFramebuffer:Array.isArray(it)?B=it[G]:B=it,C.copy(w.viewport),N.copy(w.scissor),k=w.scissorTest}else C.copy(_e).multiplyScalar(H).floor(),N.copy(Ne).multiplyScalar(H).floor(),k=ct;if(pe.bindFramebuffer(L.FRAMEBUFFER,B)&&W&&pe.drawBuffers(w,B),pe.viewport(C),pe.scissor(N),pe.setScissorTest(k),fe){let Oe=Me.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Oe.__webglTexture,G)}else if(Se){let Oe=Me.get(w.texture),Je=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.__webglTexture,G||0,Je)}b=-1},this.readRenderTargetPixels=function(w,F,G,W,B,fe,Se){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){pe.bindFramebuffer(L.FRAMEBUFFER,Ue);try{let Oe=w.texture,Je=Oe.format,it=Oe.type;if(!we.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&G>=0&&G<=w.height-B&&L.readPixels(F,G,W,B,$e.convert(Je),$e.convert(it),fe)}finally{let Oe=R!==null?Me.get(R).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,F,G,W,B,fe,Se){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){let Oe=w.texture,Je=Oe.format,it=Oe.type;if(!we.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-W&&G>=0&&G<=w.height-B){pe.bindFramebuffer(L.FRAMEBUFFER,Ue);let Fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.bufferData(L.PIXEL_PACK_BUFFER,fe.byteLength,L.STREAM_READ),L.readPixels(F,G,W,B,$e.convert(Je),$e.convert(it),0);let _t=R!==null?Me.get(R).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,_t);let Pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await I_(L,Pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,fe),L.deleteBuffer(Fe),L.deleteSync(Pt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,G=0){w.isTexture!==!0&&(fa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let W=Math.pow(2,-G),B=Math.floor(w.image.width*W),fe=Math.floor(w.image.height*W),Se=F!==null?F.x:0,Ue=F!==null?F.y:0;D.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,Se,Ue,B,fe),pe.unbindTexture()},this.copyTextureToTexture=function(w,F,G=null,W=null,B=0){w.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],F=arguments[2],B=arguments[3]||0,G=null);let fe,Se,Ue,Oe,Je,it,Fe,_t,Pt,Lt=w.isCompressedTexture?w.mipmaps[B]:w.image;G!==null?(fe=G.max.x-G.min.x,Se=G.max.y-G.min.y,Ue=G.isBox3?G.max.z-G.min.z:1,Oe=G.min.x,Je=G.min.y,it=G.isBox3?G.min.z:0):(fe=Lt.width,Se=Lt.height,Ue=Lt.depth||1,Oe=0,Je=0,it=0),W!==null?(Fe=W.x,_t=W.y,Pt=W.z):(Fe=0,_t=0,Pt=0);let Bn=$e.convert(F.format),xt=$e.convert(F.type),ze;F.isData3DTexture?(D.setTexture3D(F,0),ze=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(D.setTexture2DArray(F,0),ze=L.TEXTURE_2D_ARRAY):(D.setTexture2D(F,0),ze=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let ns=L.getParameter(L.UNPACK_ROW_LENGTH),Mt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Si=L.getParameter(L.UNPACK_SKIP_PIXELS),Gr=L.getParameter(L.UNPACK_SKIP_ROWS),qn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Lt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,it);let ea=w.isDataArrayTexture||w.isData3DTexture,kt=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Gi=Me.get(w),ta=Me.get(F),ni=Me.get(Gi.__renderTarget),Es=Me.get(ta.__renderTarget);pe.bindFramebuffer(L.READ_FRAMEBUFFER,ni.__webglFramebuffer),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Es.__webglFramebuffer);for(let Cs=0;Cs<Ue;Cs++)ea&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(w).__webglTexture,B,it+Cs),w.isDepthTexture?(kt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(F).__webglTexture,B,Pt+Cs),L.blitFramebuffer(Oe,Je,fe,Se,Fe,_t,fe,Se,L.DEPTH_BUFFER_BIT,L.NEAREST)):kt?L.copyTexSubImage3D(ze,B,Fe,_t,Pt+Cs,Oe,Je,fe,Se):L.copyTexSubImage2D(ze,B,Fe,_t,Pt+Cs,Oe,Je,fe,Se);pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else kt?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(ze,B,Fe,_t,Pt,fe,Se,Ue,Bn,xt,Lt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(ze,B,Fe,_t,Pt,fe,Se,Ue,Bn,Lt.data):L.texSubImage3D(ze,B,Fe,_t,Pt,fe,Se,Ue,Bn,xt,Lt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Fe,_t,fe,Se,Bn,xt,Lt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Fe,_t,Lt.width,Lt.height,Bn,Lt.data):L.texSubImage2D(L.TEXTURE_2D,B,Fe,_t,fe,Se,Bn,xt,Lt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ns),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Si),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qn),B===0&&F.generateMipmaps&&L.generateMipmap(ze),pe.unbindTexture()},this.copyTextureToTexture3D=function(w,F,G=null,W=null,B=0){return w.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,w=arguments[2],F=arguments[3],B=arguments[4]||0),fa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,G,W,B)},this.initRenderTarget=function(w){Me.get(w).__webglFramebuffer===void 0&&D.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?D.setTextureCube(w,0):w.isData3DTexture?D.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?D.setTexture2DArray(w,0):D.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){S=0,P=0,R=null,pe.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Eo=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ud,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new E,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ro=class extends Nn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},so,oa=new E,ro=new E,oo=new E,ao=new Y,aa=new Y,tg=new ke,zl=new E,la=new E,Vl=new E,o0=new Y,vu=new Y,a0=new Y,Aa=class extends Rt{constructor(e=new Ro){if(super(),this.isSprite=!0,this.type="Sprite",so===void 0){so=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Co(t,5);so.setIndex([0,1,2,0,2,3]),so.setAttribute("position",new yr(n,3,0,!1)),so.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=so,this.material=e,this.center=new Y(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ro.setFromMatrixScale(this.matrixWorld),tg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ro.multiplyScalar(-oo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Hl(zl.set(-.5,-.5,0),oo,o,ro,s,r),Hl(la.set(.5,-.5,0),oo,o,ro,s,r),Hl(Vl.set(.5,.5,0),oo,o,ro,s,r),o0.set(0,0),vu.set(1,0),a0.set(1,1);let a=e.ray.intersectTriangle(zl,la,Vl,!1,oa);if(a===null&&(Hl(la.set(-.5,.5,0),oo,o,ro,s,r),vu.set(0,1),a=e.ray.intersectTriangle(zl,Vl,la,!1,oa),a===null))return;let l=e.ray.origin.distanceTo(oa);l<e.near||l>e.far||t.push({distance:l,point:oa.clone(),uv:Ns.getInterpolation(oa,zl,la,Vl,o0,vu,a0,new Y),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Hl(i,e,t,n,s,r){ao.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(aa.x=r*ao.x-s*ao.y,aa.y=s*ao.x+r*ao.y):aa.copy(ao),i.copy(e),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(tg)}var l0=new E,c0=new ft,h0=new ft,wb=new E,u0=new ke,Gl=new E,xu=new Mn,d0=new ke,Mu=new Ii,dc=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cm,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gl),this.boundingBox.expandByPoint(Gl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gl),this.boundingSphere.expandByPoint(Gl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(s),e.ray.intersectsSphere(xu)!==!1&&(d0.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(d0),!(this.boundingBox!==null&&Mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;c0.fromBufferAttribute(s.attributes.skinIndex,e),h0.fromBufferAttribute(s.attributes.skinWeight,e),l0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=h0.getComponent(r);if(o!==0){let a=c0.getComponent(r);u0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(wb.copy(l0).applyMatrix4(u0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=nn,h=nn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},f0=new ke,Ab=new ke,fc=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ab;f0.multiplyMatrices(a,t[r]),f0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hs(t,e,e,Vn,Ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ea),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},vr=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lo=new ke,p0=new ke,Wl=[],m0=new sn,Eb=new ke,ca=new Xe,ha=new Mn,ji=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),m0.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(m0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),ha.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lo),p0.multiplyMatrices(n,lo),ca.matrixWorld=p0,ca.raycast(e,Wl);for(let o=0,a=Wl.length;o<a;o++){let l=Wl[o];l.instanceId=r,l.object=this,t.push(l)}Wl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,rf,Ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ca=class extends Nn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pc=new E,mc=new E,g0=new ke,ua=new Ii,Xl=new Mn,bu=new E,_0=new E,Io=class extends Rt{constructor(e=new yt,t=new Ca){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pc.fromBufferAttribute(t,s-1),mc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pc.distanceTo(mc);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;g0.copy(s).invert(),ua.copy(e.ray).applyMatrix4(g0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),v=h.getX(_+1),x=ql(this,e,ua,l,m,v);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=ql(this,e,ua,l,_,g);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=c){let m=ql(this,e,ua,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){let _=ql(this,e,ua,l,p-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ql(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(pc.fromBufferAttribute(o,s),mc.fromBufferAttribute(o,r),t.distanceSqToSegment(pc,mc,bu,_0)>n)return;bu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bu);if(!(l<e.near||l>e.far))return{distance:l,point:_0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var y0=new E,v0=new E,gc=class extends Io{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)y0.fromBufferAttribute(t,s),v0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+y0.distanceTo(v0);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_c=class extends Io{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ra=class extends Nn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},x0=new ke,Cd=new Ii,Yl=new Mn,jl=new E,yc=class extends Rt{constructor(e=new yt,t=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,e.ray.intersectsSphere(Yl)===!1)return;x0.copy(s).invert(),Cd.copy(e.ray).applyMatrix4(x0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);jl.fromBufferAttribute(u,g),M0(jl,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)jl.fromBufferAttribute(u,p),M0(jl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function M0(i,e,t,n,s,r,o){let a=Cd.distanceSqToPoint(i);if(a<t){let l=new E;Cd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ai=class extends pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Y:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new E,s=[],r=[],o=[],a=new E,l=new ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(jt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ia=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Y){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rd=class extends Ia{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function df(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zl=new E,Su=new df,Tu=new df,wu=new df,Pa=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new E){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Zl.subVectors(s[0],s[1]).add(s[0]),c=Zl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Su.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),Tu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),wu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Tu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Su.calc(l),Tu.calc(l),wu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function b0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Cb(i,e){let t=1-i;return t*t*e}function Rb(i,e){return 2*(1-i)*i*e}function Ib(i,e){return i*i*e}function va(i,e,t,n){return Cb(i,e)+Rb(i,t)+Ib(i,n)}function Pb(i,e){let t=1-i;return t*t*t*e}function Db(i,e){let t=1-i;return 3*t*t*i*e}function Lb(i,e){return 3*(1-i)*i*i*e}function kb(i,e){return i*i*i*e}function xa(i,e,t,n,s){return Pb(i,e)+Db(i,t)+Lb(i,n)+kb(i,s)}var vc=class extends li{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Id=class extends li{constructor(e=new E,t=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new E){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y),xa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends li{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pd=class extends li{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends li{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(va(e,s.x,r.x,o.x),va(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends li{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(va(e,s.x,r.x,o.x),va(e,s.y,r.y,o.y),va(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Y){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(b0(a,l.x,c.x,h.x,u.x),b0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:Rd,CatmullRomCurve3:Pa,CubicBezierCurve:vc,CubicBezierCurve3:Id,EllipseCurve:Ia,LineCurve:xc,LineCurve3:Pd,QuadraticBezierCurve:Mc,QuadraticBezierCurve3:bc,SplineCurve:Sc}),Dd=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Tc[s.type]().fromJSON(s))}return this}},Gs=class extends Dd{constructor(e){super(),this.type="Path",this.currentPoint=new Y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xc(this.currentPoint.clone(),new Y(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Mc(this.currentPoint.clone(),new Y(e,t),new Y(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new vc(this.currentPoint.clone(),new Y(e,t),new Y(n,s),new Y(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ia(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wc=class i extends yt{constructor(e=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new E,d=new Y,f=new E,p=new E,_=new E,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let x=n+v*h*s,y=Math.sin(x),A=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*A,o.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),a.push(d.x,d.y);let P=l[3*S+0]*y,R=l[3*S+1],b=l[3*S+0]*A;c.push(P,R,b)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let y=x+v*e.length,A=y,S=y+e.length,P=y+e.length+1,R=y+1;r.push(A,S,R),r.push(P,R,S)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Po=class i extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new E,h=new Y;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mn=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function v(){let y=new E,A=new E,S=0,P=(t-e)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,C=M*(t-e)+e;for(let N=0;N<=s;N++){let k=N/s,O=k*l+a,X=Math.sin(O),z=Math.cos(O);A.x=C*X,A.y=-M*n+g,A.z=C*z,u.push(A.x,A.y,A.z),y.set(X,P,z).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-M),b.push(p++)}_.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=_[b][R],C=_[b+1][R],N=_[b+1][R+1],k=_[b][R+1];(e>0||b!==0)&&(h.push(M,C,k),S+=3),(t>0||b!==r-1)&&(h.push(C,N,k),S+=3)}c.addGroup(m,S,0),m+=S}function x(y){let A=p,S=new Y,P=new E,R=0,b=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let O=N/s*l+a,X=Math.cos(O),z=Math.sin(O);P.x=b*z,P.y=g*M,P.z=b*X,u.push(P.x,P.y,P.z),d.push(0,M,0),S.x=X*.5+.5,S.y=z*.5*M+.5,f.push(S.x,S.y),p++}for(let N=0;N<s;N++){let k=A+N,O=C+N;y===!0?h.push(O,O+1,k):h.push(O+1,O,k),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ac=class i extends mn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zi=class extends Gs{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Gs().fromJSON(s))}return this}},Nb={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ng(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=zb(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let p=t;p<s;p+=t)u=i[p],d=i[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Da(r,o,t,a,l,f,0),o}};function ng(i,e,t,n,s){let r,o;if(s===$b(i,e,t,n)>0)for(r=e;r<t;r+=n)o=S0(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=S0(r,i[r],i[r+1],o);return o&&Vc(o,o.next)&&(ka(o),o=o.next),o}function xr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vc(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Xb(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ob(i,n,s,r):Ub(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ka(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Fb(xr(i),e,t),Da(i,e,t,n,s,r,2)):o===2&&Bb(i,e,t,n,s,r):Da(xr(i),e,t,n,s,r,1);break}}}function Ub(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&uo(s,a,r,l,o,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ob(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,m=Ld(f,p,e,t,n),v=Ld(_,g,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=m&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&uo(a,h,l,u,c,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&uo(a,h,l,u,c,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&uo(a,h,l,u,c,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&uo(a,h,l,u,c,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fb(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Vc(s,r)&&ig(s,n,n.next,r)&&La(s,r)&&La(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ka(n),ka(n.next),n=i=r),n=n.next}while(n!==i);return xr(n)}function Bb(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jb(o,a)){let l=sg(o,a);o=xr(o,o.next),l=xr(l,l.next),Da(o,e,t,n,s,r,0),Da(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zb(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ng(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Yb(c));for(s.sort(Vb),r=0;r<s.length;r++)t=Hb(s[r],t);return t}function Vb(i,e){return i.x-e.x}function Hb(i,e){let t=Gb(i,e);if(!t)return e;let n=sg(t,i);return xr(n,n.next),xr(t,t.next)}function Gb(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&uo(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),La(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Wb(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Wb(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function Xb(i,e,t,n){let s=i;do s.z===0&&(s.z=Ld(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qb(s)}function qb(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Ld(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uo(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zb(i,e)&&(La(i,e)&&La(e,i)&&Kb(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Vc(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vc(i,e){return i.x===e.x&&i.y===e.y}function ig(i,e,t,n){let s=$l(Ot(i,e,t)),r=$l(Ot(i,e,n)),o=$l(Ot(t,n,i)),a=$l(Ot(t,n,e));return!!(s!==r&&o!==a||s===0&&Kl(i,t,e)||r===0&&Kl(i,n,e)||o===0&&Kl(t,i,n)||a===0&&Kl(t,e,n))}function Kl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $l(i){return i>0?1:i<0?-1:0}function Zb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ig(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function Kb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sg(i,e){let t=new kd(i.i,i.x,i.y),n=new kd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function S0(i,e,t,n){let s=new kd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kd(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $b(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];T0(e),w0(n,e);let o=e.length;t.forEach(T0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,w0(n,t[l]);let a=Nb.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function T0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function w0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Do=class i extends yt{constructor(e=new Zi([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Jb,x,y=!1,A,S,P,R;m&&(x=m.getSpacedPoints(h),y=!0,d=!1,A=m.computeFrenetFrames(h,!1),S=new E,P=new E,R=new E),d||(g=0,f=0,p=0,_=0);let b=a.extractPoints(c),M=b.shape,C=b.holes;if(!Fs.isClockWise(M)){M=M.reverse();for(let ee=0,he=C.length;ee<he;ee++){let L=C[ee];Fs.isClockWise(L)&&(C[ee]=L.reverse())}}let k=Fs.triangulateShape(M,C),O=M;for(let ee=0,he=C.length;ee<he;ee++){let L=C[ee];M=M.concat(L)}function X(ee,he,L){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,L)}let z=M.length,ne=k.length;function H(ee,he,L){let Le,oe,we,pe=ee.x-he.x,Ge=ee.y-he.y,Me=L.x-ee.x,D=L.y-ee.y,T=pe*pe+Ge*Ge,V=pe*D-Ge*Me;if(Math.abs(V)>Number.EPSILON){let Z=Math.sqrt(T),ie=Math.sqrt(Me*Me+D*D),K=he.x-Ge/Z,Pe=he.y+pe/Z,me=L.x-D/ie,ve=L.y+Me/ie,tt=((me-K)*D-(ve-Pe)*Me)/(pe*D-Ge*Me);Le=K+pe*tt-ee.x,oe=Pe+Ge*tt-ee.y;let ae=Le*Le+oe*oe;if(ae<=2)return new Y(Le,oe);we=Math.sqrt(ae/2)}else{let Z=!1;pe>Number.EPSILON?Me>Number.EPSILON&&(Z=!0):pe<-Number.EPSILON?Me<-Number.EPSILON&&(Z=!0):Math.sign(Ge)===Math.sign(D)&&(Z=!0),Z?(Le=-Ge,oe=pe,we=Math.sqrt(T)):(Le=pe,oe=Ge,we=Math.sqrt(T/2))}return new Y(Le/we,oe/we)}let $=[];for(let ee=0,he=O.length,L=he-1,Le=ee+1;ee<he;ee++,L++,Le++)L===he&&(L=0),Le===he&&(Le=0),$[ee]=H(O[ee],O[L],O[Le]);let de=[],_e,Ne=$.concat();for(let ee=0,he=C.length;ee<he;ee++){let L=C[ee];_e=[];for(let Le=0,oe=L.length,we=oe-1,pe=Le+1;Le<oe;Le++,we++,pe++)we===oe&&(we=0),pe===oe&&(pe=0),_e[Le]=H(L[Le],L[we],L[pe]);de.push(_e),Ne=Ne.concat(_e)}for(let ee=0;ee<g;ee++){let he=ee/g,L=f*Math.cos(he*Math.PI/2),Le=p*Math.sin(he*Math.PI/2)+_;for(let oe=0,we=O.length;oe<we;oe++){let pe=X(O[oe],$[oe],Le);ce(pe.x,pe.y,-L)}for(let oe=0,we=C.length;oe<we;oe++){let pe=C[oe];_e=de[oe];for(let Ge=0,Me=pe.length;Ge<Me;Ge++){let D=X(pe[Ge],_e[Ge],Le);ce(D.x,D.y,-L)}}}let ct=p+_;for(let ee=0;ee<z;ee++){let he=d?X(M[ee],Ne[ee],ct):M[ee];y?(P.copy(A.normals[0]).multiplyScalar(he.x),S.copy(A.binormals[0]).multiplyScalar(he.y),R.copy(x[0]).add(P).add(S),ce(R.x,R.y,R.z)):ce(he.x,he.y,0)}for(let ee=1;ee<=h;ee++)for(let he=0;he<z;he++){let L=d?X(M[he],Ne[he],ct):M[he];y?(P.copy(A.normals[ee]).multiplyScalar(L.x),S.copy(A.binormals[ee]).multiplyScalar(L.y),R.copy(x[ee]).add(P).add(S),ce(R.x,R.y,R.z)):ce(L.x,L.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let he=ee/g,L=f*Math.cos(he*Math.PI/2),Le=p*Math.sin(he*Math.PI/2)+_;for(let oe=0,we=O.length;oe<we;oe++){let pe=X(O[oe],$[oe],Le);ce(pe.x,pe.y,u+L)}for(let oe=0,we=C.length;oe<we;oe++){let pe=C[oe];_e=de[oe];for(let Ge=0,Me=pe.length;Ge<Me;Ge++){let D=X(pe[Ge],_e[Ge],Le);y?ce(D.x,D.y+x[h-1].y,x[h-1].x+L):ce(D.x,D.y,u+L)}}}j(),le();function j(){let ee=s.length/3;if(d){let he=0,L=z*he;for(let Le=0;Le<ne;Le++){let oe=k[Le];De(oe[2]+L,oe[1]+L,oe[0]+L)}he=h+g*2,L=z*he;for(let Le=0;Le<ne;Le++){let oe=k[Le];De(oe[0]+L,oe[1]+L,oe[2]+L)}}else{for(let he=0;he<ne;he++){let L=k[he];De(L[2],L[1],L[0])}for(let he=0;he<ne;he++){let L=k[he];De(L[0]+z*h,L[1]+z*h,L[2]+z*h)}}n.addGroup(ee,s.length/3-ee,0)}function le(){let ee=s.length/3,he=0;Te(O,he),he+=O.length;for(let L=0,Le=C.length;L<Le;L++){let oe=C[L];Te(oe,he),he+=oe.length}n.addGroup(ee,s.length/3-ee,1)}function Te(ee,he){let L=ee.length;for(;--L>=0;){let Le=L,oe=L-1;oe<0&&(oe=ee.length-1);for(let we=0,pe=h+g*2;we<pe;we++){let Ge=z*we,Me=z*(we+1),D=he+Le+Ge,T=he+oe+Ge,V=he+oe+Me,Z=he+Le+Me;He(D,T,V,Z)}}}function ce(ee,he,L){l.push(ee),l.push(he),l.push(L)}function De(ee,he,L){Be(ee),Be(he),Be(L);let Le=s.length/3,oe=v.generateTopUV(n,s,Le-3,Le-2,Le-1);ut(oe[0]),ut(oe[1]),ut(oe[2])}function He(ee,he,L,Le){Be(ee),Be(he),Be(Le),Be(he),Be(L),Be(Le);let oe=s.length/3,we=v.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);ut(we[0]),ut(we[1]),ut(we[3]),ut(we[1]),ut(we[2]),ut(we[3])}function Be(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function ut(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Tc[s.type]().fromJSON(s)),new i(n,e.options)}},Jb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Y(r,o),new Y(a,l),new Y(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Y(o,1-l),new Y(c,1-u),new Y(d,1-p),new Y(_,1-m)]:[new Y(a,1-l),new Y(h,1-u),new Y(f,1-p),new Y(g,1-m)]}};function Qb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Na=class i extends yt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new E,p=new Y;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,x=v,y=v+n+1,A=v+n+2,S=v+1;a.push(x,y,S),a.push(y,A,S)}}this.setIndex(a),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mr=class i extends yt{constructor(e=new Zi([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Fs.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Fs.isClockWise(v)===!0&&(p[g]=v.reverse())}let _=Fs.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];f=f.concat(v)}for(let g=0,m=f.length;g<m;g++){let v=f[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],x=v[0]+u,y=v[1]+u,A=v[2]+u;n.push(x,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return e2(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function e2(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ci=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new E,d=new E,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],x=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(S+y,1-x),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let x=h[m][v+1],y=h[m][v],A=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&f.push(x,y,S),(m!==n-1||l<Math.PI)&&f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hi=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let _=p/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let _=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,v=(s+1)*f+p;o.push(_,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ec=class i extends yt{constructor(e=new bc(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new E,l=new E,c=new Y,h=new E,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function _(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),v(),m()}function g(x){h=e.getPointAt(x/t,h);let y=o.normals[x],A=o.binormals[x];for(let S=0;S<=s;S++){let P=S/s*Math.PI*2,R=Math.sin(P),b=-Math.cos(P);l.x=b*y.x+R*A.x,l.y=b*y.y+R*A.y,l.z=b*y.z+R*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let A=(s+1)*(x-1)+(y-1),S=(s+1)*x+(y-1),P=(s+1)*x+y,R=(s+1)*(x-1)+y;p.push(A,S,R),p.push(S,P,R)}}function v(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Cc=class extends At{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ye=class extends Nn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cf,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends Ye{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rc=class extends Nn{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cf,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};function Jl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function t2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function n2(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function A0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function rg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nd=class extends Ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hm,endingEnd:hm}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case um:r=e,a=2*t-n;break;case dm:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case um:o=e,l=2*n-t;break;case dm:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,x=(-1-f)*g+(1.5+f)*_+.5*p,y=f*g-f*_;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+v*o[c+A]+x*o[l+A]+y*o[u+A];return r}},Ud=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Od=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jl(t,this.TimeBufferType),this.values=Jl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jl(e.times,Array),values:Jl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xo:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case qh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&t2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Mo;var Xs=class extends ui{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=xo;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends ui{};Ic.prototype.ValueTypeName="color";var ps=class extends ui{};ps.prototype.ValueTypeName="number";var Fd=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ms=class extends ui{InterpolantFactoryMethodLinear(e){return new Fd(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends ui{constructor(e,t,n){super(e,t,n)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=xo;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ui{};gs.prototype.ValueTypeName="vector";var Pc=class{constructor(e="",t=-1,n=[],s=n_){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ri(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(s2(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ui.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=n2(l);l=A0(l,1,h),c=A0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ps(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,_){if(f.length!==0){let g=[],m=[];rg(f,g,m,p),g.length!==0&&_.push(new u(d,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let _=0;_<d[p].morphTargets.length;_++)f[d[p].morphTargets[_]]=-1;for(let _ in f){let g=[],m=[];for(let v=0;v!==d[p].morphTargets.length;++v){let x=d[p];g.push(x.time),m.push(x.morphTarget===_?1:0)}s.push(new ps(".morphTargetInfluence["+_+"]",g,m))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(gs,f+".position",d,"pos",s),n(ms,f+".quaternion",d,"rot",s),n(gs,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function i2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return Ic;case"quaternion":return ms;case"bool":case"boolean":return Xs;case"string":return qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function s2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=i2(i.type);if(i.times===void 0){let t=[],n=[];rg(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Us={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ua=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},r2=new Ua,Pi=class{constructor(e){this.manager=e!==void 0?e:r2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},Bd=class extends Error{constructor(e,t){super(e),this.response=t}},Ys=class extends Pi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Us.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:s});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ls[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:x,value:y})=>{if(x)m.close();else{_+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let S=0,P=h.length;S<P;S++){let R=h[S];R.onProgress&&R.onProgress(A)}m.enqueue(y),v()}},x=>{m.error(x)})}}});return new Response(g)}else throw new Bd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Us.add(e,c);let h=ls[e];delete ls[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),c;delete ls[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var zd=class extends Pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Us.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Sa("img");function l(){h(),Us.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Lo=class extends Pi{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new zd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ko=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Dc=class extends ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Au=new ke,E0=new E,C0=new E,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;E0.setFromMatrixPosition(e.matrixWorld),t.position.copy(E0),C0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(C0),t.updateMatrixWorld(),Au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vd=class extends Oa{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=bo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Lc=class extends ko{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},R0=new ke,da=new E,Eu=new E,Hd=class extends Oa{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Y(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),n.position.copy(da),Eu.copy(n.position),Eu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Eu),n.updateMatrixWorld(),s.makeTranslation(-da.x,-da.y,-da.z),R0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(R0)}},Ki=class extends ko{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gd=class extends Oa{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Gd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var js=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var kc=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Us.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Us.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Us.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Us.add(e,l),r.manager.itemStart(e)}};var Uo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=I0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=I0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function I0(){return performance.now()}var ff="\\[\\]\\.:\\/",o2=new RegExp("["+ff+"]","g"),pf="[^"+ff+"]",a2="[^"+ff.replace("\\.","")+"]",l2=/((?:WC+[\/:])*)/.source.replace("WC",pf),c2=/(WCOD+)?/.source.replace("WCOD",a2),h2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pf),u2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pf),d2=new RegExp("^"+l2+c2+h2+u2+"$"),f2=["material","materials","bones","map"],Wd=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o2,"")}static parseTrackName(e){let t=d2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Wd;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vT=new Float32Array(1);var P0=new ke,Fa=class{constructor(e,t,n=0,s=1/0){this.ray=new Ii(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return P0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(P0),this}intersectObject(e,t=!0,n=[]){return Xd(e,this,n,t),n.sort(D0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xd(e[s],this,n,t);return n.sort(D0),n}};function D0(i,e){return i.distance-e.distance}function Xd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xd(r[o],e,t,!0)}}var _s=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nc=class extends fs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qd);var og={type:"change"},gf={type:"start"},lg={type:"end"},Hc=new Ii,ag=new En,m2=Math.cos(70*Sn.DEG2RAD),ln=new E,Hn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mf=1e-6,Gc=class extends Nc{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.enabled=!0,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:br.ROTATE,MIDDLE:br.DOLLY,RIGHT:br.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new Zt,this._lastTargetPosition=new E,this._quat=new Zt().setFromUnitVectors(e.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _s,this._sphericalDelta=new _s,this._scale=1,this._panOffset=new E,this._rotateStart=new Y,this._rotateEnd=new Y,this._rotateDelta=new Y,this._panStart=new Y,this._panEnd=new Y,this._panDelta=new Y,this._dollyStart=new Y,this._dollyEnd=new Y,this._dollyDelta=new Y,this._dollyDirection=new E,this._mouse=new Y,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_2.bind(this),this._onPointerDown=g2.bind(this),this._onPointerUp=y2.bind(this),this._onContextMenu=w2.bind(this),this._onMouseWheel=M2.bind(this),this._onKeyDown=b2.bind(this),this._onTouchStart=S2.bind(this),this._onTouchMove=T2.bind(this),this._onMouseDown=v2.bind(this),this._onMouseMove=x2.bind(this),this._interceptControlDown=A2.bind(this),this._interceptControlUp=E2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(og),this.update(),this.state=Et.NONE}update(e=null){let t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Hn:n>Math.PI&&(n-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ln.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new E(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hc.origin.copy(this.object.position),Hc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hc.direction))<m2?this.object.lookAt(this.target):(ag.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hc.intersectPlane(ag,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>mf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mf||this._lastTargetPosition.distanceToSquared(this.target)>mf?(this.dispatchEvent(og),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Hn/60*this.autoRotateSpeed*e:Hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Y,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function g2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function _2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function y2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lg),this.state=Et.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function v2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case br.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Et.DOLLY;break;case br.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}break;case br.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(gf)}function x2(i){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function M2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(i.preventDefault(),this.dispatchEvent(gf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lg))}function b2(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function S2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Sr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Et.TOUCH_ROTATE;break;case Sr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case Sr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Et.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(gf)}function T2(i){switch(this._trackPointer(i),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Et.NONE}}function w2(i){this.enabled!==!1&&i.preventDefault()}function A2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function E2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new yt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=cg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=cg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function cg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ft(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function _f(i,e){if(e===X0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Va||e===Fc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Va)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Xc=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Tf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Ff(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=js.extractUrlBase(e);o=js.resolveURL(c,this.path)}else o=js.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ys(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===pg){try{o[ht.KHR_BINARY_GLTF]=new Bf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:o[u]=new bf;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[u]=new zf(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[u]=new Vf;break;case ht.KHR_MESH_QUANTIZATION:o[u]=new Hf;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function C2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Mf=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new No(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ki(h),c.distance=u;break;case"spot":c=new Lc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ys(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},bf=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){let s=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Y(a,a)}return Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,St)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(a[0],a[1],a[2],gn),Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,St)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Nf=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Uf=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Of=class{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Ff=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let _=new ke,g=new E,m=new Zt,v=new E(1,1,1),x=new ji(p.geometry,p.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(g,m,v));for(let y in l)if(y==="_COLOR_0"){let A=l[y];x.instanceColor=new vr(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Rt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},pg="glTF",Ha=12,hg={JSON:1313821514,BIN:5130562},Bf=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ha,r=new DataView(e,Ha),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===hg.JSON){let c=new Uint8Array(e,Ha+o,a);this.content=n.decode(c)}else if(l===hg.BIN){let c=Ha+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Wf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Wf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=zo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}u(f)},a,c,gn,d)})})}},Vf=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Hf=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},qc=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,_=p-c,g=-2*f+3*d,m=f-d,v=1-g,x=m-d+u;for(let y=0;y!==a;y++){let A=o[_+y+a],S=o[_+y+l]*h,P=o[p+y+a],R=o[p+y]*h;r[y]=v*A+x*S+g*P+m*R}return r}},R2=new Zt,Gf=class extends qc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return R2.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ug={9728:nn,9729:zn,9984:ef,9985:ma,9986:co,9987:qi},dg={33071:hs,33648:Ma,10497:xn},yf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},I2={CUBICSPLINE:void 0,LINEAR:Mo,STEP:xo},vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function P2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ye({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yi})),i.DefaultMaterial}function Tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ys(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function D2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function L2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k2(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xf(t.attributes):e=i.indices+":"+xf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xf(i.targets[n]);return e}function xf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var U2=new ke,qf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new C2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Lo(this.options.manager):this.textureLoader=new kc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ys(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Tr(r,a,s),ys(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(js.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=yf[s.type],a=zo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ft(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=yf[s.type],c=zo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,g;if(f&&f!==u){let m=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,x=t.cache.get(v);x||(_=new c(a,m*f,s.count*f/h),x=new Co(_,f/h),t.cache.add(v,x)),g=new yr(x,l,d%f/h,p)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),g=new Ft(_,l,p);if(s.sparse!==void 0){let m=yf.SCALAR,v=zo[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,A=new v(o[1],x,s.sparse.count*m),S=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let P=0,R=A.length;P<R;P++){let b=A[P];if(g.setX(b,S[P*l]),l>=2&&g.setY(b,S[P*l+1]),l>=3&&g.setZ(b,S[P*l+2]),l>=4&&g.setW(b,S[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=ug[d.magFilter]||zn,h.minFilter=ug[d.minFilter]||qi,h.wrapS=dg[d.wrapS]||xn,h.wrapT=dg[d.wrapT]||xn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==nn&&h.minFilter!==zn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(_){let g=new pn(_);g.needsUpdate=!0,d(g)}),t.load(js.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ys(u,o),u.userData.mimeType=o.mimeType||N2(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ra,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ca,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ye}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let u=s[ht.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],gn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,St)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);let h=r.alphaMode||vf.OPAQUE;if(h===vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Y(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Gt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gt){let u=r.emissiveFactor;a.emissive=new ue().setRGB(u[0],u[1],u[2],gn)}return r.emissiveTexture!==void 0&&o!==Gt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,St)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ys(u,r),t.associations.set(u,{materials:e}),r.extensions&&Tr(s,u,r),u})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return fg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=k2(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=fg(new yt,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?P2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],g=o[f],m,v=c[f];if(g.mode===di.TRIANGLES||g.mode===di.TRIANGLE_STRIP||g.mode===di.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new dc(_,v):new Xe(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===di.TRIANGLE_STRIP?m.geometry=_f(m.geometry,Fc):g.mode===di.TRIANGLE_FAN&&(m.geometry=_f(m.geometry,Va));else if(g.mode===di.LINES)m=new gc(_,v);else if(g.mode===di.LINE_STRIP)m=new Io(_,v);else if(g.mode===di.LINE_LOOP)m=new _c(_,v);else if(g.mode===di.POINTS)m=new yc(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&L2(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ys(m,r),g.extensions&&Tr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Tr(s,u[0],r),u[0];let d=new Nt;r.extensions&&Tr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Sn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ys(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fc(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],_=f.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let v=0,x=d.length;v<x;v++){let y=d[v],A=f[v],S=p[v],P=_[v],R=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let b=n._createAnimationTracks(y,A,S,P,R);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}return new Pc(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,U2)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ea:c.length>1?h=new Nt:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ys(h,r),r.extensions&&Tr(n,h,r),r.matrix!==void 0){let u=new ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nt;n.name&&(r.name=s.createUniqueName(n.name)),ys(r,n),n.extensions&&Tr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Nn||d instanceof pn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Zs[r.path]===Zs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Zs[r.path]){case Zs.weights:c=ps;break;case Zs.rotation:c=ms;break;case Zs.position:case Zs.scale:c=gs;break;default:switch(n.itemSize){case 1:c=ps;break;case 2:case 3:default:c=gs;break}break}let h=s.interpolation!==void 0?I2[s.interpolation]:Mo,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let p=new c(l[d]+"."+Zs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ms?Gf:qc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function O2(i,e,t){let n=e.attributes,s=new sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){let h=Xf(zo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new E,l=new E;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=Xf(zo[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function fg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Wf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),ys(i,e),O2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?D2(i,e.targets,t):i})}var Yf=new WeakMap,Yc=class extends Pi{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Ys(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,St,n).catch(n)}decodeDracoFile(e,t,n,s,r=gn,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Yf.has(e)){let l=Yf.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(s=l,new Promise((c,h)=>{s._callbacks[r]={resolve:c,reject:h},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),Yf.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new yt;e.index&&t.setIndex(new Ft(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let s=e.attributes[n],r=s.name,o=s.array,a=s.itemSize,l=new Ft(o,a);r==="color"&&(this._assignVertexColorSpace(l,s.vertexColorSpace),l.normalized=!(o instanceof Float32Array)),t.setAttribute(r,l)}return t}_assignVertexColorSpace(e,t){if(t!==St)return;let n=new ue;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),at.toWorkingColorSpace(n,St),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Ys(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let r=F2.toString(),o=["/* draco decoder */",s,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function F2(){let i,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(l),c),p=f.attributes.map(_=>_.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{u.destroy(d)}});break}};function t(o,a,l,c){let h=c.attributeIDs,u=c.attributeTypes,d,f,p=a.GetEncodedGeometryType(l);if(p===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(p===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let _={index:null,attributes:[]};for(let g in h){let m=self[u[g]],v,x;if(c.useUniqueIDs)x=h[g],v=a.GetAttributeByUniqueId(d,x);else{if(x=a.GetAttributeId(d,o[h[g]]),x===-1)continue;v=a.GetAttribute(d,x)}let y=s(o,a,d,g,m,v);g==="color"&&(y.vertexColorSpace=c.vertexColorSpace),_.attributes.push(y)}return p===o.TRIANGULAR_MESH&&(_.index=n(o,a,d)),o.destroy(d),_}function n(o,a,l){let h=l.num_faces()*3,u=h*4,d=o._malloc(u);a.GetTrianglesUInt32Array(l,u,d);let f=new Uint32Array(o.HEAPF32.buffer,d,h).slice();return o._free(d),{array:f,itemSize:1}}function s(o,a,l,c,h,u){let d=u.num_components(),p=l.num_points()*d,_=p*h.BYTES_PER_ELEMENT,g=r(o,h),m=o._malloc(_);a.GetAttributeDataArrayForAllPoints(l,u,g,_,m);let v=new h(o.HEAPF32.buffer,m,p).slice();return o._free(m),{name:c,array:v,itemSize:d}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Ga=new E;function fi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ga.copy(e),Ga[n]=0,Ga.normalize();let c=.5*o/(o+a),h=1-Ga.angleTo(i)/l;return Math.sign(Ga[t])===1?h*c:a/(o+a)+c+c*(1-h)}var jc=class extends Kt{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new E,l=new E,c=new E(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new E,_=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),d[m+0]=fi(p,l,"z","y",r,n),d[m+1]=1-fi(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),d[m+0]=1-fi(p,l,"z","y",r,n),d[m+1]=1-fi(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),d[m+0]=1-fi(p,l,"x","z",r,e),d[m+1]=fi(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),d[m+0]=1-fi(p,l,"x","z",r,e),d[m+1]=1-fi(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),d[m+0]=1-fi(p,l,"x","y",r,e),d[m+1]=1-fi(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),d[m+0]=fi(p,l,"x","y",r,e),d[m+1]=1-fi(p,l,"y","x",r,t);break}}};var Zc=class extends Eo{constructor(){super();let e=new Kt;e.deleteAttribute("uv");let t=new Ye({side:en}),n=new Ye,s=new Ki(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Xe(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Xe(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Xe(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Xe(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Xe(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Xe(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Xe(e,Vo(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Xe(e,Vo(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new Xe(e,Vo(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let _=new Xe(e,Vo(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new Xe(e,Vo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new Xe(e,Vo(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Vo(i){let e=new Gt;return e.color.setScalar(i),e}var Ks={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},B2=new Vs(-1,1,1,-1,0,1),jf=class extends yt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},z2=new jf,$i=class{constructor(e){this._mesh=new Xe(z2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Kc=class extends Un{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rn.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new $i(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Wa=class extends Un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$c=class extends Un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Jc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Y);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kc(Ks),this.copyPass.material.blending=tn,this.clock=new Uo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wa!==void 0&&(o instanceof Wa?n=!0:o instanceof $c&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Y);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qc=class extends Un{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ue}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Xa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Y},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ke},cameraProjectionMatrixInverse:{value:new ke},cameraWorldMatrix:{value:new ke},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new E(-1,-1,-1)},sceneBoxMax:{value:new E(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},qa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},eh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function mg(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=V2(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new E(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Hs(s,e,e);return r.wrapS=xn,r.wrapT=xn,r.needsUpdate=!0,r}function V2(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Ya={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Zf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Y},cameraProjectionMatrixInverse:{value:new ke},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Zf(i,e,t){let n=H2(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function H2(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new E(Math.cos(r),Math.sin(r),o))}return n}var th=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=e-d,_=t-f,g,m;p>_?(g=1,m=0):(g=0,m=1);let v=p-g+h,x=_-m+h,y=p-1+2*h,A=_-1+2*h,S=l&255,P=c&255,R=this.perm[S+this.perm[P]]%12,b=this.perm[S+g+this.perm[P+m]]%12,M=this.perm[S+1+this.perm[P+1]]%12,C=.5-p*p-_*_;C<0?n=0:(C*=C,n=C*C*this.dot(this.grad3[R],p,_));let N=.5-v*v-x*x;N<0?s=0:(N*=N,s=N*N*this.dot(this.grad3[b],v,x));let k=.5-y*y-A*A;return k<0?r=0:(k*=k,r=k*k*this.dot(this.grad3[M],y,A)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(n+c),f=1/6,p=(h+u+d)*f,_=h-p,g=u-p,m=d-p,v=e-_,x=t-g,y=n-m,A,S,P,R,b,M;v>=x?x>=y?(A=1,S=0,P=0,R=1,b=1,M=0):v>=y?(A=1,S=0,P=0,R=1,b=0,M=1):(A=0,S=0,P=1,R=1,b=0,M=1):x<y?(A=0,S=0,P=1,R=0,b=1,M=1):v<y?(A=0,S=1,P=0,R=0,b=1,M=1):(A=0,S=1,P=0,R=1,b=1,M=0);let C=v-A+f,N=x-S+f,k=y-P+f,O=v-R+2*f,X=x-b+2*f,z=y-M+2*f,ne=v-1+3*f,H=x-1+3*f,$=y-1+3*f,de=h&255,_e=u&255,Ne=d&255,ct=this.perm[de+this.perm[_e+this.perm[Ne]]]%12,j=this.perm[de+A+this.perm[_e+S+this.perm[Ne+P]]]%12,le=this.perm[de+R+this.perm[_e+b+this.perm[Ne+M]]]%12,Te=this.perm[de+1+this.perm[_e+1+this.perm[Ne+1]]]%12,ce=.6-v*v-x*x-y*y;ce<0?s=0:(ce*=ce,s=ce*ce*this.dot3(this.grad3[ct],v,x,y));let De=.6-C*C-N*N-k*k;De<0?r=0:(De*=De,r=De*De*this.dot3(this.grad3[j],C,N,k));let He=.6-O*O-X*X-z*z;He<0?o=0:(He*=He,o=He*He*this.dot3(this.grad3[le],O,X,z));let Be=.6-ne*ne-H*H-$*$;return Be<0?a=0:(Be*=Be,a=Be*Be*this.dot3(this.grad3[Te],ne,H,$)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,_=(e+t+n+s)*l,g=Math.floor(e+_),m=Math.floor(t+_),v=Math.floor(n+_),x=Math.floor(s+_),y=(g+m+v+x)*c,A=g-y,S=m-y,P=v-y,R=x-y,b=e-A,M=t-S,C=n-P,N=s-R,k=b>M?32:0,O=b>C?16:0,X=M>C?8:0,z=b>N?4:0,ne=M>N?2:0,H=C>N?1:0,$=k+O+X+z+ne+H,de=o[$][0]>=3?1:0,_e=o[$][1]>=3?1:0,Ne=o[$][2]>=3?1:0,ct=o[$][3]>=3?1:0,j=o[$][0]>=2?1:0,le=o[$][1]>=2?1:0,Te=o[$][2]>=2?1:0,ce=o[$][3]>=2?1:0,De=o[$][0]>=1?1:0,He=o[$][1]>=1?1:0,Be=o[$][2]>=1?1:0,ut=o[$][3]>=1?1:0,ee=b-de+c,he=M-_e+c,L=C-Ne+c,Le=N-ct+c,oe=b-j+2*c,we=M-le+2*c,pe=C-Te+2*c,Ge=N-ce+2*c,Me=b-De+3*c,D=M-He+3*c,T=C-Be+3*c,V=N-ut+3*c,Z=b-1+4*c,ie=M-1+4*c,K=C-1+4*c,Pe=N-1+4*c,me=g&255,ve=m&255,tt=v&255,ae=x&255,Re=a[me+a[ve+a[tt+a[ae]]]]%32,We=a[me+de+a[ve+_e+a[tt+Ne+a[ae+ct]]]]%32,Ke=a[me+j+a[ve+le+a[tt+Te+a[ae+ce]]]]%32,Ie=a[me+De+a[ve+He+a[tt+Be+a[ae+ut]]]]%32,dt=a[me+1+a[ve+1+a[tt+1+a[ae+1]]]]%32,$e=.6-b*b-M*M-C*C-N*N;$e<0?h=0:($e*=$e,h=$e*$e*this.dot4(r[Re],b,M,C,N));let gt=.6-ee*ee-he*he-L*L-Le*Le;gt<0?u=0:(gt*=gt,u=gt*gt*this.dot4(r[We],ee,he,L,Le));let U=.6-oe*oe-we*we-pe*pe-Ge*Ge;U<0?d=0:(U*=U,d=U*U*this.dot4(r[Ke],oe,we,pe,Ge));let ge=.6-Me*Me-D*D-T*T-V*V;ge<0?f=0:(ge*=ge,f=ge*ge*this.dot4(r[Ie],Me,D,T,V));let q=.6-Z*Z-ie*ie-K*K-Pe*Pe;return q<0?p=0:(q*=q,p=q*q*this.dot4(r[dt],Z,ie,K,Pe)),27*(h+u+d+f+p)}};var ja=class i extends Un{constructor(e,t,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=mg(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Bt(this.width,this.height,{type:an}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},Xa.defines),uniforms:Rn.clone(Xa.uniforms),vertexShader:Xa.vertexShader,fragmentShader:Xa.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Rc,this.normalMaterial.blending=tn,this.pdMaterial=new At({defines:Object.assign({},Ya.defines),uniforms:Rn.clone(Ya.uniforms),vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},qa.defines),uniforms:Rn.clone(qa.uniforms),vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader,blending:tn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:Rn.clone(Ks.uniforms),vertexShader:Ks.vertexShader,fragmentShader:Ks.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Fo,blendDst:Oo,blendEquation:si,blendSrcAlpha:Uc,blendDstAlpha:Oo,blendEquationAlpha:si}),this.blendMaterial=new At({uniforms:Rn.clone(eh.uniforms),vertexShader:eh.vertexShader,fragmentShader:eh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ba,blendSrc:Fo,blendDst:Oo,blendEquation:si,blendSrcAlpha:Uc,blendDstAlpha:Oo,blendEquationAlpha:si}),this.fsQuad=new $i(null),this.originalClearColor=new ue,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Ao,this.depthTexture.format=zs,this.depthTexture.type=Bs,this.normalRenderTarget=new Bt(this.width,this.height,{minFilter:nn,magFilter:nn,type:an,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Zf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=tn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=tn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=tn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){let t=new th,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Hs(s,e,e,Vn,Ri);return r.wrapS=xn,r.wrapT=xn,r.needsUpdate=!0,r}};ja.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var gg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ho=class i extends Un{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Y(e.x,e.y):new Y(256,256),this.clearColor=new ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,o,{type:an}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Bt(r,o,{type:an});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Bt(r,o,{type:an});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=gg;this.highPassUniforms=Rn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Y(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ks;this.copyUniforms=Rn.clone(h.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:sc,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ue,this.oldClearAlpha=1,this.basic=new Gt,this.fsQuad=new $i(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Y(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new At({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Y(.5,.5)},direction:{value:new Y(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ho.BlurDirectionX=new Y(1,0);Ho.BlurDirectionY=new Y(0,1);var _g={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var nh=class extends Un{constructor(){super();let e=_g;this.uniforms=Rn.clone(e.uniforms),this.material=new Cc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new $i(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$d?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===za?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Za=class i extends Xe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Xt;let n=this,s=t.color!==void 0?new ue(t.color):new ue(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new En,u=new E,d=new E,f=new E,p=new ke,_=new E(0,0,-1),g=new ft,m=new E,v=new E,x=new ft,y=new ke,A=this.camera,S=new Bt(r,o,{samples:c,type:an}),P=new At({name:l.name!==void 0?l.name:"unspecified",uniforms:Rn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});P.uniforms.tDiffuse.value=S.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=y,this.material=P,this.onBeforeRender=function(R,b,M){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(d,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(d),p.extractRotation(M.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(f),v.subVectors(d,_),v.reflect(u).negate(),v.add(d),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(v),A.far=M.far,A.updateMatrixWorld(),A.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=A.projectionMatrix;x.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],x.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],x.z=-1,x.w=(1+C.elements[10])/C.elements[14],g.multiplyScalar(2/g.dot(x)),C.elements[2]=g.x,C.elements[6]=g.y,C.elements[10]=g.z+1-a,C.elements[14]=g.w,n.visible=!1;let N=R.getRenderTarget(),k=R.xr.enabled,O=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(S),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(b,A),R.xr.enabled=k,R.shadowMap.autoUpdate=O,R.setRenderTarget(N);let X=M.viewport;X!==void 0&&R.state.viewport(X),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Za.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};if(window.evsiz&&typeof EVSIZ>"u")throw Error("Ev ge\xE7 y\xFCklendi, pencere zaten 3B olmadan a\xE7\u0131k");window.basladi=!0;var Zn=(()=>{let i=new URLSearchParams(location.search),e=i.get("hal");if(!/^(gunduz|gece|sicaklik)$/.test(e||""))return null;let t=20261;return Math.random=()=>(t=t*16807%2147483647)/2147483647,i.has("temiz")&&document.body.classList.add("temiz"),{ad:e,sabit:!0,oturdu:!1,gunduz:e!=="gece",mod:e==="sicaklik"?"isi":"ev",T:3.2}})(),Dh=["Salon","Mutfak","Oda","Oda2","Banyo","Antre","Bahce"],kr=(()=>{let i="hane-durum",n={musluk:6e4,ocak:12e4,buz:3e4},s=new Set,r="",o="",a=!1,l=y=>y.oda+"/"+y.ad,c=(y,A,S,P)=>typeof y=="number"&&Number.isFinite(y)?Math.min(S,Math.max(A,y)):P,h=y=>y&&typeof y=="object"&&!Array.isArray(y)?y:{},u=()=>{try{let y=h(JSON.parse(localStorage.getItem(i)));return y.surum===1?y:null}catch{return null}},d=y=>(y.hal[+Ut]=!!y.acik,[...y.hal]),f=y=>Array.isArray(y)&&y.length===2&&y.every(A=>typeof A=="boolean"),p=()=>{if(!a||Zn)return;let y={};for(let S of lt)y[l(S)]=S.tur==="lamba"?{hal:d(S),p:+S.p.toFixed(2)}:S.tur==="isi"?{hedef:S.hedef,eski:S.eski,simdi:+S.simdi.toFixed(1)}:{acik:!!S.acik,den:S.den||0};let A=JSON.stringify({surum:1,gunduz:Ut,cihaz:y,kuvet:{dolu:+mt.dolu.toFixed(2),bosal:!!mt.bosal}});if(A!==r){r=A;try{localStorage.setItem(i,A)}catch{}}},_=()=>{let y=Zn?null:u(),A=Date.now();if(y){typeof y.gunduz=="boolean"&&!new URLSearchParams(location.search).has("gunduz")&&(Ut=y.gunduz,jp());let S=h(y.cihaz),P=h(y.kuvet);for(let R of lt){let b=h(S[l(R)]);R.tur==="lamba"?(f(b.hal)&&(R.hal=[...b.hal]),R.p=c(b.p,.05,1,R.p),R.acik=R.hal[+Ut]):R.tur==="isi"?(R.hedef=c(b.hedef,17,30,R.hedef),R.eski=c(b.eski,18,30,R.eski),R.simdi=c(b.simdi,10,30,R.simdi),R.acik=R.hedef>17):typeof b.acik=="boolean"&&(R.acik=b.acik,R.den=b.acik?c(b.den,1,A,A):0),R.k=+R.acik}mt.dolu=c(P.dolu,0,1,mt.dolu),mt.bosal=P.bosal===!0}a=!0,Wt(),x(),addEventListener("pagehide",p),document.addEventListener("visibilitychange",()=>document.hidden&&p())},g=y=>y<60*6e4?METIN.uyari.dakika(Math.max(1,Math.floor(y/6e4))):METIN.uyari.saat(Math.floor(y/6e4/60)),m=()=>{let y=Date.now(),A=[],S=METIN.uyari,P=R=>R.ad==="Musluk"?S.mutfakMuslugu:METIN.cihaz[R.ad]||R.ad;for(let R of lt){let b=n[R.tur],M=R.acik&&R.den?y-R.den:0;b&&M>=b&&A.push({id:l(R),oda:R.oda,metin:S.acik(P(R),g(M),R.tur)})}return A},v=y=>{try{y({uyarilar:m()})}catch(A){console.error("Durum dinleyicisi",A)}},x=()=>{if(!a)return;let y=Date.now();for(let S of lt)S.acik?S.den||(S.den=y):S.den=0;p();let A=JSON.stringify(m());A!==o&&(o=A,s.forEach(v))};return{kur:_,bak:x,uyarilar:m,dinle:y=>(s.add(y),queueMicrotask(()=>a&&v(y)),()=>s.delete(y))}})(),jo=(()=>{let i={Salon:"salon",Mutfak:"mutfak",Oda:"oda-1",Oda2:"oda-2",Banyo:"banyo",Antre:"antre",Bahce:"bahce"},e=()=>{let r=location.hash.toLowerCase();return r==="#park"?"Bahce":Object.keys(i).find(o=>"#"+i[o]===r)||null},t=!1,n=(r,o)=>{if(e()!==r)try{history[o](null,"",r?"#"+i[r]:location.pathname+location.search)}catch{}},s=()=>{if(je==="gecis"){t=!0;return}t=!1;let r=e();r?(je==="ust"||vt!==r||re.yol.length)&&sr(r):Wh()};return{git:r=>n(r,"pushState"),basla(){addEventListener("popstate",s),e()&&s()},kare(r){t?je!=="gecis"&&s():r&&je==="ic"&&!re.yol.length&&!gl.size&&n(vt,"replaceState")}}})(),hh=window.KOK||"",Hg=location.protocol==="file:",Kf={m:{B073755HVS:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/S/B073755HVS.glb",i:{}},B073P1CJGC:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/C/B073P1CJGC.glb",i:{}},B074VMBGCR:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/R/B074VMBGCR.glb",i:{}},B075QFCHM9:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/9/B075QFCHM9.glb",i:{}},B075X3WD5T:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/T/B075X3WD5T.glb",i:{}},B07B4ZQXKT:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/T/B07B4ZQXKT.glb",i:{}},B07B7B244W:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/W/B07B7B244W.glb",i:{}},B07BZNXCWX:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/X/B07BZNXCWX.glb",i:{}},B07DBB1S8N:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/N/B07DBB1S8N.glb",i:{}},B07HSF58DN:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/N/B07HSF58DN.glb",i:{}},B07HSLTLGP:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/P/B07HSLTLGP.glb",i:{}},B07J2R9Y7F:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/F/B07J2R9Y7F.glb",i:{}},B07JW72ZQ8:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/8/B07JW72ZQ8.glb",i:{}},B0825F3GC7:{u:"https://amazon-berkeley-objects.s3.amazonaws.com/3dmodels/original/7/B0825F3GC7.glb",i:{}},calathea_orbifolia_01:{u:"https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/calathea_orbifolia_01/calathea_orbifolia_01_1k.gltf",i:{"textures/calathea_orbifolia_01_arm_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/calathea_orbifolia_01/calathea_orbifolia_01_arm_1k.jpg","textures/calathea_orbifolia_01_diff_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/calathea_orbifolia_01/calathea_orbifolia_01_diff_1k.jpg","calathea_orbifolia_01.bin":"https://dl.polyhaven.org/file/ph-assets/Models/gltf/8k/calathea_orbifolia_01/calathea_orbifolia_01.bin","textures/calathea_orbifolia_01_nor_gl_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/calathea_orbifolia_01/calathea_orbifolia_01_nor_gl_1k.jpg"}},pachira_aquatica_01:{u:"https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/pachira_aquatica_01/pachira_aquatica_01_1k.gltf",i:{"textures/pachira_aquatica_01_bark_nor_gl_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/pachira_aquatica_01/pachira_aquatica_01_bark_nor_gl_1k.jpg","textures/pachira_aquatica_01_leaves_nor_gl_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/pachira_aquatica_01/pachira_aquatica_01_leaves_nor_gl_1k.jpg","textures/pachira_aquatica_01_leaves_diff_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/pachira_aquatica_01/pachira_aquatica_01_leaves_diff_1k.jpg","textures/pachira_aquatica_01_bark_arm_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/pachira_aquatica_01/pachira_aquatica_01_bark_arm_1k.jpg","textures/pachira_aquatica_01_bark_diff_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/pachira_aquatica_01/pachira_aquatica_01_bark_diff_1k.jpg","textures/pachira_aquatica_01_leaves_arm_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/pachira_aquatica_01/pachira_aquatica_01_leaves_arm_1k.jpg","pachira_aquatica_01.bin":"https://dl.polyhaven.org/file/ph-assets/Models/gltf/8k/pachira_aquatica_01/pachira_aquatica_01.bin"}},potted_plant_04:{u:"https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/potted_plant_04/potted_plant_04_1k.gltf",i:{"potted_plant_04.bin":"https://dl.polyhaven.org/file/ph-assets/Models/gltf/8k/potted_plant_04/potted_plant_04.bin","textures/potted_plant_04_nor_gl_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/potted_plant_04/potted_plant_04_nor_gl_1k.jpg","textures/potted_plant_04_arm_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/potted_plant_04/potted_plant_04_arm_1k.jpg","textures/potted_plant_04_diff_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/potted_plant_04/potted_plant_04_diff_1k.jpg"}},shrub_02:{u:"https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/shrub_02/shrub_02_1k.gltf",i:{"textures/shrub_02_arm_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/shrub_02/shrub_02_arm_1k.jpg","textures/shrub_02_nor_gl_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/shrub_02/shrub_02_nor_gl_1k.jpg","shrub_02.bin":"https://dl.polyhaven.org/file/ph-assets/Models/gltf/4k/shrub_02/shrub_02.bin","textures/shrub_02_diff_1k.jpg":"https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/shrub_02/shrub_02_diff_1k.jpg"}}},t:{curly_teddy_natural:{d:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/curly_teddy_natural/curly_teddy_natural_diff_1k.jpg",n:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/curly_teddy_natural/curly_teddy_natural_nor_gl_1k.jpg",r:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/curly_teddy_natural/curly_teddy_natural_rough_1k.jpg"},laminate_floor_02:{d:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/laminate_floor_02/laminate_floor_02_diff_1k.jpg",n:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/laminate_floor_02/laminate_floor_02_nor_gl_1k.jpg",r:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/laminate_floor_02/laminate_floor_02_rough_1k.jpg"},painted_plaster_wall:{d:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/painted_plaster_wall/painted_plaster_wall_diff_1k.jpg",n:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/painted_plaster_wall/painted_plaster_wall_nor_gl_1k.jpg",r:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/painted_plaster_wall/painted_plaster_wall_rough_1k.jpg"},walnut_veneer:{d:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/walnut_veneer/walnut_veneer_diff_1k.jpg",n:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/walnut_veneer/walnut_veneer_nor_gl_1k.jpg",r:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/walnut_veneer/walnut_veneer_rough_1k.jpg"},wool_boucle:{d:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/wool_boucle/wool_boucle_diff_1k.jpg",n:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/wool_boucle/wool_boucle_nor_gl_1k.jpg",r:"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/wool_boucle/wool_boucle_rough_1k.jpg"}}},uh=Hg?Kf:{m:Object.fromEntries(Object.keys(Kf.m).map(i=>[i,{u:hh+"varlik/model/"+i+".glb",i:{}}])),t:Object.fromEntries(Object.entries(Kf.t).map(([i,e])=>[i,Object.fromEntries(Object.keys(e).map(t=>[t,hh+"varlik/doku/"+i+"_"+t+".webp"]))]))},G2=Hg?"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/":hh+"varlik/draco/",rr={oda:[{ad:"Salon",r:[[-.8,0,6.2,4.7]]},{ad:"Oda",r:[[5.52,0,4.3,4.7]]},{ad:"Mutfak",r:[[-.8,4.82,5,3.6]]},{ad:"Antre",r:[[4.32,4.82,2.28,3.6]]},{ad:"Antre",r:[[6.6,4.82,3.22,1.2]]},{ad:"Banyo",r:[[6.72,6.14,3.1,2.28]],k:1},{ad:"Oda2",r:[[9.94,4,3.9,4.42]]}],ac:[{o:"h",k:"pen",a:-.45,w:1.25,p:-.3,q:0},{o:"h",k:"pen",a:4.05,w:1.25,p:-.3,q:0},{o:"v",k:"pen",a:.45,w:3.8,p:-1.1,q:-.8},{o:"h",k:"pen",a:5.75,w:1.15,p:-.3,q:0},{o:"v",k:"pen",a:.55,w:2.9,p:9.82,q:10.12},{o:"h",k:"pen",a:.3,w:1.4,p:8.42,q:8.72,u:2.03},{o:"h",k:"pen",a:9,w:.7,p:8.42,q:8.72},{o:"h",k:"pen",a:11.1,w:1.9,p:8.42,q:8.72},{o:"v",k:"pen",a:5,w:2.3,p:13.84,q:14.14},{o:"h",k:"kapi",a:4.4,w:.9,p:4.7,q:4.82,m:"b",t:-1},{o:"h",k:"kapi",a:5.6,w:.9,p:4.7,q:4.82,m:"a",t:-1},{o:"v",k:"kapi",a:5,w:.9,p:4.2,q:4.32,m:"a",t:-1},{o:"h",k:"kapi",a:6.9,w:.8,p:6.02,q:6.14,m:"a",t:1},{o:"v",k:"kapi",a:4.97,w:.9,p:9.82,q:9.94,m:"a",t:1},{o:"h",k:"kapi",a:5,w:1,p:8.42,q:8.72,m:"a",t:-1},{o:"v",k:"bos",a:4.82,w:1.2,p:6.6,q:6.6}],es:[["tv",1.2,0,2.2,.42],["hali",1.1,1.1,2.4,2.1],["kol",1.2,3,2.2,.9,"g"],["seh",1.67,1.62,1.34,1.06],["berj",-.15,1.8,.8,.8],["berj",3.95,2.05,.8,.8],["cic",-.34,.34,.45,.45],["cic",-.48,4.11,.45,.45],["raf",1.4,4.5,1.7,.2],["tab",5.34,2.85,.06,.75],["pc",5.52,0,.65,1.75],["pck",6.17,0,.92,.6],["san",6.33,.8,.45,.45],["yat",7.6,0,1.6,2.05,"k"],["kom",7.12,0,.45,.4],["kom",9.22,0,.45,.4],["kit",5.52,2.25,.35,1.4],["gar",7.1,4.1,2.1,.6],["cic",9.32,4.13,.45,.45],["raf",9.58,3.82,.24,.85],["tab",6.55,4.64,.5,.06],["buz",-.8,4.87,.65,.7],["tezk",-.8,5.57,.6,2.25],["tez",-.8,7.82,4.2,.6,"evye"],["masa",1,5.6,1.8,.9],["san",1.1,5.2,.42,.4],["san",1.69,5.2,.42,.4],["san",2.28,5.2,.42,.4],["san",1.1,6.5,.42,.4],["san",1.69,6.5,.42,.4],["san",2.28,6.5,.42,.4],["raf",.8,4.82,1.6,.18],["cic",3.56,7.87,.45,.45],["tab",4.14,6.15,.06,.5],["sif",4.32,7,.35,1],["aski",6.26,6.45,.34,1.5],["tab",4.32,6.1,.06,.6],["cic",6.18,7.98,.36,.36],["kuv",9.07,6.7,.75,1.7],["lav",7.6,7.92,1.1,.5],["cam",6.77,7.79,.6,.6],["cic",4.72,.12,.5,.5],["raf",6.72,7.02,.18,.7],["wc",8.35,6.14,.4,.65,"u"],["yat",11.75,4,1.45,2.05,"k"],["kom",11.25,4,.45,.4],["gar",9.94,6.1,.6,1.9],["mas2",11.3,7.82,1.5,.6],["san",11.83,7.25,.45,.45],["cic",13.25,7.74,.45,.45],["tab",12,4,.9,.06],["cic",4.12,8.85,.5,.5],["cic",7.98,8.85,.5,.5],["bank",6.3,8.78,1.4,.45]],ver:[4,8.72,4.6,1.8],duv:[["h",-1.1,10.12,-.3,0],["h",-1.1,14.14,8.42,8.72],["v",0,8.42,-1.1,-.8],["v",0,4,9.82,10.12],["h",10.12,14.14,3.7,4],["v",4,8.42,13.84,14.14],["v",4,8.42,9.82,9.94],["v",0,4.7,5.4,5.52],["h",-.8,9.82,4.7,4.82],["v",4.82,8.42,4.2,4.32],["h",6.6,9.82,6.02,6.14],["v",6.14,8.42,6.6,6.72]],dis:[["h",-1.1,10.12,-.3,-1],["h",-1.1,14.14,8.72,1],["v",-.3,8.72,-1.1,-1],["v",-.3,3.7,10.12,1],["h",10.12,14.14,3.7,-1],["v",3.7,8.72,14.14,1]],park:[8.7,8.76,5.44,5.84],araba:[10.2,9.5,2,4.79],havuz:[-.54,9.81,4.24,2.15]},J=Math.PI,se=i=>document.getElementById(i),ei=matchMedia("(prefers-reduced-motion: reduce)").matches,qt=new uc({antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});qt.setPixelRatio(Math.min(devicePixelRatio,1.5));qt.shadowMap.enabled=!0;qt.shadowMap.type=Yd;qt.toneMapping=za;qt.toneMappingExposure=1.3;se("sahne").prepend(qt.domElement);var un=qt.domElement;un.tabIndex=0;un.setAttribute("role","application");un.setAttribute("aria-label",METIN.sahne);var Ze=new Eo;Ze.background=new ue("#17201b");Ze.environment=new wo(qt).fromScene(new Zc,.04).texture;var Qe=new Xt(24,1,.06,420),Oi=new E(6.75,.3,7.9),ti=new Gc(Qe,un);Object.assign(ti,{enablePan:!1,enableDamping:!0,minPolarAngle:.15,maxPolarAngle:1.12,minDistance:12,maxDistance:145});ti.target.copy(Oi);var Gg={};for(let i of Object.values(uh.m)){let e=i.u.slice(0,i.u.lastIndexOf("/")+1);for(let[t,n]of Object.entries(i.i))Gg[e+t]=n}var Ss=new Ua;Ss.setURLModifier(i=>Gg[decodeURI(i)]||i);Ss.onProgress=(i,e,t)=>{se("yuk").textContent=METIN.yukleniyor(Math.round(e/t*100))};var Wg=new Yc(Ss).setDecoderPath(G2),W2=new Xc(Ss).setDRACOLoader(Wg),X2=new Lo(Ss),dh={},$f=(i,e)=>dh[i]??=(()=>{let t=X2.load(i);return t.wrapS=t.wrapT=xn,t.anisotropy=8,e&&(t.colorSpace=St),t})(),Nr=(i,e="#fff",t={})=>{let n=uh.t[i];return new Ye({map:t.duz?null:$f(n.d,1),normalMap:$f(n.n),roughnessMap:n.r?$f(n.r):null,color:e,envMapIntensity:.35,...t.ek})},Ce=(i,e={})=>new Ye({color:i,roughness:.8,envMapIntensity:.35,...e}),Qt=i=>()=>(i=i*16807%2147483647)/2147483647,vi=(i,e)=>{let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new ai(t);return n.wrapS=n.wrapT=xn,n.colorSpace=St,n.anisotropy=8,n},Wo=(i,e,t,n,s,r=.16)=>vi(1024,(o,a)=>{o.fillStyle=i,o.fillRect(0,0,a,a);for(let l=0;l<70;l++){let c=t()*a,h=t()*a,u=80+t()*220,d=o.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,l%2?"rgba(20,26,28,"+r*.6+")":"rgba(255,255,255,"+r+")"),d.addColorStop(1,"rgba(128,128,128,0)");for(let f of[-a,0,a])for(let p of[-a,0,a])o.setTransform(1,0,0,1,f,p),o.fillStyle=d,o.fillRect(c-u,h-u,2*u,2*u)}o.setTransform(1,0,0,1,0,0);for(let l=0;l<n;l++){let c=t()*a,h=t()*a,u=.55+t()*.5,d=[[c,h]];for(let p=0;p<70;p++)u+=(t()-.5)*.55,u+=(.75-u)*.12,c+=Math.cos(u)*17,h+=Math.sin(u)*17,d.push([c,h]);let f=l%4===0;for(let[p,_]of f?[[16,.05],[6,.12],[2.2,.5]]:[[5,.05],[1,.3]]){o.lineWidth=p,o.globalAlpha=_,o.strokeStyle=e;for(let g of[-a,0,a])for(let m of[-a,0,a])o.beginPath(),d.forEach(([v,x],y)=>o[y?"lineTo":"moveTo"](v+g,x+m)),o.stroke()}}if(o.globalAlpha=1,s){o.fillStyle=s;for(let l of[0,a/2])o.fillRect(l,0,3,a),o.fillRect(0,l,a,3)}}),op=i=>Nr("painted_plaster_wall",i,{duz:1,ek:{normalScale:new Y(.25,.25)}}),wr=(i,e=.45)=>Nr("curly_teddy_natural",i,{duz:1,ek:{normalScale:new Y(e,e)}}),Ir=(i,e)=>{let t=Nr("walnut_veneer",i,{ek:{envMapIntensity:.45,...e}});for(let n of[t.map,t.normalMap,t.roughnessMap])n.rotation=J/2;return t},Fi="b",_n={acik:"#D8CBAF",koyuD:"#1B1D20",zem:"#918c84",dam:"#736e65",dis:"#A08E74",tepe:"#17181a",ahsap:"#94745a",mese:"walnut_veneer",ada:"#1d1f22",pas:"#A65A24",kumas:"#B8793F",tas:"#7e7c78",fay:"#2a2d31",fayD:"#5d6268",giris:"#8a6a50",ban:"#8d8983",derz:"#8b857b"},q2=_n.acik,I={zemin:Nr("laminate_floor_02","#f3dcc0"),mese:Ir("#94806f"),kiris:Ir("#94806f"),koyu:Ce("#1C1D1F",{metalness:.35,roughness:.42,envMapIntensity:.7}),dis:op("#D3CEC4"),tavan:Ce("#EFEDE7",{roughness:.95}),lata:Ir("#a88a72"),yesil:op(q2),tepe:Ce("#C6C1B7",{roughness:.9}),tas:Ce("#A9A8A4",{roughness:.9}),mermer:new Ye({map:Wo("#ECEAE5","#4b4a48",Qt(9),26),roughness:.16,envMapIntensity:.9}),kayrak:new Ye({map:Wo("#B7B2A8","#7d776c",Qt(4),14,"#9a968d",.05),roughness:.34,envMapIntensity:.55}),fayans:new Ye({map:Wo(_n.fay,"#3a6a77",Qt(17),9,"#062029",.022),roughness:.6,envMapIntensity:.35}),fayansA:new Ye({map:Wo("#D9D5CC","#a8a49b",Qt(23),9,"#b9b5ac"),roughness:.25,envMapIntensity:.6}),ekose:wr("#5E2914"),kirmizi:wr("#E2DACB",.8),bej:wr("#E4DCCD"),lacivert:wr("#5E2914"),zeytin:wr("#5E2914"),kanepe:wr("#7A3A1C"),siyah:Ce("#0E0F10",{roughness:.2,envMapIntensity:.5}),emaye:Ce("#F3F2EE",{roughness:.1,envMapIntensity:1}),pirinc:Ce("#1C1D1F",{metalness:.6,roughness:.32,envMapIntensity:1}),tezgah:Ce("#F3F2EE",{roughness:.25,envMapIntensity:.8}),ada:Ce("#0D3A49",{roughness:.24,envMapIntensity:.9}),keten:Ce("#F0EDE6",{roughness:1,side:Ct}),krem:Ce("#F3F2EE",{roughness:.3,envMapIntensity:.8}),pas:Ce("#7A3018",{roughness:.3,envMapIntensity:.8}),celik:Ce("#9fa3a6",{metalness:.9,roughness:.28,envMapIntensity:1}),cam:new Ye({color:"#24303a",transparent:!0,opacity:.1,roughness:.35,envMapIntensity:.3,depthWrite:!1}),hasir:Ce("#c7ab7c",{roughness:1})};{let i=e=>_n.mese==="walnut_veneer"?Ir(e):Nr("laminate_floor_02",e,{ek:{envMapIntensity:.45}});I.mese=i(_n.ahsap),I.kiris=I.mese,I.lata=i(_n.ahsap),I.zemin=new Ye({map:Wo(_n.zem,_n.dam,Qt(4),10,_n.derz,.05),roughness:.3,envMapIntensity:.55}),I.kayrak=I.zemin,I.parke=Nr("laminate_floor_02","#b98d63",{ek:{envMapIntensity:.4}}),I.beton=Ce("#54575b",{roughness:.88,envMapIntensity:.25}),I.cizgi=Ce("#dfe1e2",{roughness:.8}),I.dis=op(_n.dis),I.tepe=Ce(_n.tepe,{roughness:.7}),I.tas=Ce(_n.tas,{roughness:.85}),I.tavan=Ce("#F4F2EE",{roughness:.95}),I.fayans=new Ye({map:Wo(_n.fay,_n.fayD,Qt(17),9,"#0b1a18",.022),roughness:.45,envMapIntensity:.4}),I.ada=Ce(_n.ada,{roughness:.4,envMapIntensity:.7}),I.gri=Ce("#b4b2ae",{roughness:.45,envMapIntensity:.55}),I.pas=Ce(_n.pas,{roughness:.3,envMapIntensity:.8});for(let e of["ekose","lacivert","zeytin","kanepe"])I[e]=wr(_n.kumas);I.ahsap=Ir("#fff"),I.ahsap.color.setRGB(.33,.345,.31),I.kapi=Ce("#1d1f21",{roughness:.5}),I.giris=Fi==="a"?Ce(_n.giris,{roughness:.45}):Ir(_n.giris),I.led=new Ye({color:"#fff6e8",emissive:"#ffdcae",emissiveIntensity:2.2}),I.su=new Ye({map:vi(512,(e,t)=>{let n=Qt(5);e.fillStyle="#1b7f98",e.fillRect(0,0,t,t),e.lineCap="round";for(let s=0;s<150;s++){let r=n()*t,o=n()*t,a=n()*6.3;e.globalAlpha=.1+n()*.22,e.lineWidth=1+n()*4,e.strokeStyle=s%3?"#7fd6e2":"#0d5f78",e.beginPath(),e.moveTo(r,o);for(let l=0;l<7;l++)a+=(n()-.5)*1.7,r+=Math.cos(a)*26,o+=Math.sin(a)*26,e.lineTo(r,o);e.stroke()}}),color:"#7fa6ad",emissive:"#0a6f86",emissiveIntensity:.22,roughness:.06,envMapIntensity:1.2})}var Y2=(i,e,t,n,s,r)=>{let o=i.attributes.uv,a=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]],l=Math.random(),c=Math.random();for(let h=0;h<o.count;h++){let[u,d]=a[Math.floor(h/4)],f=o.getX(h)*u/s+l,p=o.getY(h)*d/s+c;r&&([f,p]=[p,f]),o.setXY(h,f,p)}return i},il=[],Kn=new Nt;Ze.add(Kn);var zi=0,Ve=(i,e,t,n,s,r=Ze)=>{let o=new Xe(i,e);return o.position.set(r===Ze?t+zi:t,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),il.push(o),o},rt=i=>{let e=il.indexOf(i);return e>=0&&il.splice(e,1),i},Lh=i=>(i.traverse(e=>e.isMesh&&rt(e)),i),mt={},lt=[],Vi=[],Q=(i,e,t,n,s,r,o,a=1.6,l=!1,c)=>Ve(Y2(new Kt(n,s,r),n,s,r,a,l),o,i+n/2,e+s/2,t+r/2,c),Ee=(i,e,t,n,s,r,o,a=.05,l)=>{let c=new jc(n,s,r,4,Math.min(a,n/2.01,s/2.01,r/2.01));if(o.map||o.normalMap){let h=c.attributes.uv,u=o.map?1.1:.5,d=h.count/6,f=[[r,s],[r,s],[n,r],[n,r],[n,s],[n,s]],p=Math.random();for(let _=0;_<h.count;_++){let[g,m]=f[_/d|0],v=h.getX(_)*g/u,x=h.getY(_)*m/u;m>g&&([v,x]=[x,v]),h.setXY(_,v+p,x+p)}}return Ve(c,o,i+n/2,e+s/2,t+r/2,l)},It=(i,e,t,n,s,r,o,a)=>Ve(new mn(n,s,r,28),o,i,e+r/2,t,a),dn=(i,e,t=0)=>{let n=new Nt;return n.position.set(i+zi,0,e),n.rotation.y=t,Ze.add(n),n},Xn=(i,e,t,n,s,r,o=40)=>Ve(new wc(i.map(a=>new Y(...a)),o),e,t,n,s,r),Hi=(i,e,t,n,s,r,o=I.mermer,a=1.5)=>{let l=new Kt(n,s,r),c=l.attributes.position,h=l.attributes.uv;for(let u=0;u<24;u++){let d=u>>2,f=c.getX(u)+i+n/2,p=c.getY(u)+e+s/2,_=c.getZ(u)+t+r/2;h.setXY(u,(d<2?_:f)/a,(d<2||d>3?p+(d<2?.13:0):_)/a)}return Ve(l,o,i+n/2,e+s/2,t+r/2)},ap=(i,e,t,n,s,r,o,a,l)=>{let c=new Kt(n,s,r),h=c.attributes.position,u=c.attributes.uv;for(let d=0;d<24;d++){let f=d>>2,p=h.getX(d)+i+n/2,_=h.getY(d)+e+s/2,g=h.getZ(d)+t+r/2;u.setXY(d,(f<2?g:p)/a,(f<2||f>3?_:g)/a)}return Ve(c,o,i+n/2,e+s/2,t+r/2,l)},lp=(i,e,t,n,s,r,o,a={},l=Ze)=>{let c=new Kt(2,2,2,22,10,22),h=c.attributes.position,u=c.attributes.uv,d=a.n||7,f=a.b??.3,p=.34,_=[[r,s],[r,s],[n,r],[n,r],[n,s],[n,s]];c.groups.forEach((m,v)=>{for(let x of new Set(c.index.array.slice(m.start,m.start+m.count)))u.setXY(x,u.getX(x)*_[v][0]/p,u.getY(x)*_[v][1]/p)});for(let m=0;m<h.count;m++){let v=h.getX(m),x=h.getY(m),y=h.getZ(m),A=1/Math.pow(Math.abs(v)**d+Math.abs(x)**d+Math.abs(y)**d,1/d);v*=A,x*=A,y*=A;let S=1+f*(1-v*v)*(1-y*y)-f*.35;h.setXYZ(m,v*n/2,x*s/2*S,y*r/2)}c.computeVertexNormals();let g=Ve(c,o,i,e,t,l);return a.rx&&(g.rotation.x=a.rx),a.rz&&(g.rotation.z=a.rz),g},Pr=new Set,yg=1024,j2=(()=>{let i=new Map,e=[],t=performance.now()+15e4,n=0;Ss.onError=c=>Pr.add(c);let s=(c,h)=>{let u;return Promise.race([c,new Promise((d,f)=>u=setTimeout(f,h,Error("s\xFCre doldu")))]).finally(()=>clearTimeout(u))},r=async c=>{let h=new Map,u=new Set;c.traverse(d=>{if(d.isMesh)for(let f of[d.material].flat())for(let p in f)f[p]?.isTexture&&u.add(f[p])}),await Promise.all([...u].map(async d=>{let f=d.image;if(!f||Math.max(f.width,f.height)<=yg)return;let p=yg/Math.max(f.width,f.height);h.has(f)||h.set(f,createImageBitmap(f,{resizeWidth:Math.max(1,Math.round(f.width*p)),resizeHeight:Math.max(1,Math.round(f.height*p)),resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"})),d.source=new So(await h.get(f)),d.needsUpdate=!0}));for(let d of h.keys())d.close?.()},o=c=>c.traverse(h=>{h.isMesh&&!Array.isArray(h.material)&&h.material.isMeshPhysicalMaterial&&!(h.material.transmission>0)&&(h.material=new Ye().copy(h.material))}),a=async c=>{let h=uh.m[c];if(!h)return console.warn("manifestte yok",c),Pr.add(c),null;for(let u=0;u<4&&performance.now()<t;u++)try{let d=(await s(W2.loadAsync(h.u),6e4)).scene;return o(d),await r(d).catch(()=>{}),d}catch(d){if(u===3){console.warn("model atland\u0131",c,d.message);break}await new Promise(f=>setTimeout(f,[400,1500,4e3][u]))}return Pr.add(c),null},l=()=>{for(;n<6&&e.length;){n++;let[c,h]=e.shift();a(c).then(h,()=>h(null)).finally(()=>{n--,l()})}};return c=>(i.has(c)||i.set(c,/\.glb$/.test(uh.m[c]?.u||"")?new Promise(h=>{e.push([c,h]),l()}):a(c).catch(()=>null)),i.get(c))})(),Vt=2.6,ah=2.45,Wn=rr.ac.map(i=>{let e=i.k==="pen",t=i.o==="h",n=e?t&&i.p>8?1.02:t?i.a<5?.03:.95:i.p<0?i.a>5?1.02:.03:i.a>5?.72:.03:0;return{...i,pen:e,b:n,h:i.k==="bos"?Vt:(i.u||ah)-n}}),sl=(i,e,t,n,s)=>{let r=[],o=i;for(let a of s.filter(l=>l.a+l.w>i&&l.a<e).sort((l,c)=>l.a-c.a))a.a>o&&r.push([o,a.a,t,n]),a.b>t&&r.push([a.a,a.a+a.w,t,Math.min(a.b,n)]),a.b+a.h<n&&r.push([a.a,a.a+a.w,Math.max(t,a.b+a.h),n]),o=a.a+a.w;return o<e&&r.push([o,e,t,n]),r},$n=(i,e,t,n,s,r,o,a,l=1.2,c=!1,h)=>i==="h"?Q(e,n,r,t-e,s-n,o-r,a,l,c,h):Q(r,n,e,o-r,s-n,t-e,a,l,c,h),Ep=[];for(let[i,e,t,n,s]of rr.duv){let r=Wn.filter(o=>o.o===i&&Math.abs(o.p-n)<.01);for(let[o,a,l,c]of sl(e,t,0,Vt,r))$n(i,o,a,l,c,n,s,I.yesil,1.8),Ep.push(i==="h"?new sn(new E(o,l,n),new E(a,c,s)):new sn(new E(n,l,o),new E(s,c,a)));$n(i,e-(i==="h"?.03:0),t+(i==="h"?.03:0),Vt,Vt+.04,n-.01,s+.01,I.tepe,1.2)}for(let[i,e,t,n,s]of rr.dis){let r=Wn.filter(o=>o.o===i&&(Math.abs(o.p-n)<.01||Math.abs(o.q-n)<.01));for(let[o,a,l,c]of sl(e,t,0,Vt,r))$n(i,o,a,l,c,s<0?n-.035:n,s<0?n:n+.035,I.dis,1.5)}var xi=rr.oda.map(i=>({ad:i.ad,r:i.r[0]}));for(let i of xi){let[e,t,n,s]=i.r,r=i.ad==="Banyo",o=.012;for(let[a,l,c,h,u,d]of[["h",e,e+n,t,1,Wn.filter(f=>f.o==="h"&&Math.abs(f.q-t)<.01)],["h",e,e+n,t+s,-1,Wn.filter(f=>f.o==="h"&&Math.abs(f.p-t-s)<.01)],["v",t,t+s,e,1,Wn.filter(f=>f.o==="v"&&Math.abs(f.q-e)<.01)],["v",t,t+s,e+n,-1,Wn.filter(f=>f.o==="v"&&Math.abs(f.p-e-n)<.01)]]){let f=(p,_,g,m,v,x,y)=>r&&x===I.fayans?a==="h"?ap(p,g,u>0?h:h-v,_-p,m-g,v,x,1.43):ap(u>0?h:h-v,g,p,v,m-g,_-p,x,1.43):$n(a,p,_,g,m,u>0?h:h-v,u>0?h+v:h,x,y);for(let[p,_,g,m]of sl(l,c,.02,Vt,d))f(p,_,g,m,o,r?I.fayans:I.yesil,1.8);for(let[p,_,g,m]of sl(l,c,0,.02,d))f(p,_,g,m,.002,I.koyu,1)}}var Fr=[];for(let i of Wn){if(i.k==="bos")continue;let e=i.o,t=i.a,n=i.a+i.w,s=i.b+i.h,r=i.q-i.p>.2,o=i.p-.004,a=i.q+.004;if(i.pen){let l=i.p<0?i.p+.09:i.q-.09,c=(f,p,_,g,m=.035)=>$n(e,f,p,_,g,l-m,l+m,I.koyu,1),h=.045;c(t,n,i.b,i.b+h),c(t,n,s-h,s),c(t,t+h,i.b,s),c(n-h,n,i.b,s);{let f=Math.round(i.w/1.25);for(let p=1;p<f;p++){let _=t+i.w*p/f;c(_-.018,_+.018,i.b,s)}}let u=i.p<0;$n(e,t+.002,n-.002,i.b,i.b+.022,u?l+.03:i.p-.03,u?i.q+.03:l-.03,I.mese,1);let d=$n(e,t+.04,n-.04,i.b+.04,s-.04,l-.004,l+.004,I.cam);rt(d).castShadow=!1}else{for(let[l,c,h,u]of[[t,t+.018,0,s],[n-.018,n,0,s],[t,n,s-.018,s]])$n(e,l,c,h,u,o-.01,a+(r?.048:.01),r?I.koyu:I.mese,1,!0);if(i.k==="kapi"){let l=i.m==="a"?t+(r?.042:.021):n-.021,c=r?(i.p+i.q)/2:i.t>0?i.q:i.p,h=new Nt;e==="h"?h.position.set(l,0,c):h.position.set(c,0,l);let u=i.w-(r?.064:.042),d=e==="h"?i.m==="a"?0:J:i.m==="a"?-J/2:J/2,f=e==="h"?-i.t*J/2:i.t>0?0:J;h.rotation.y=r?d:f,Ze.add(h),Q(0,.008,-.02,u,ah-.03,.04,r?I.kapi:I.mese,1.2,!0,h);for(let v of[-1,1])if(r){Q(u-.12,.7,v>0?.05:-.075,.025,1.1,.025,I.koyu,1,!1,h);for(let x of[.8,1.65])Q(u-.117,x,v>0?.02:-.05,.018,.018,.03,I.koyu,1,!1,h)}else Q(u-.075,.99,v>0?.02:-.05,.02,.02,.03,I.koyu,1,!1,h),Ee(u-.18,.99,v>0?.045:-.063,.125,.02,.018,I.koyu,.006,h);Lh(h);let p=v=>{let[x,y]=e==="h"?[t+i.w/2,v]:[v,t+i.w/2];return xi.find(A=>x>A.r[0]&&x<A.r[0]+A.r[2]&&y>A.r[1]&&y<A.r[1]+A.r[3])?.ad},_=[p(i.p-.3),p(i.q+.3)].find(v=>v&&(r||v!=="Antre")),g=e==="h"?[t,i.p-.3,i.w,i.q-i.p+.6]:[i.p-.3,t,i.q-i.p+.6,i.w],m=i.m==="a"?n-.14:t+.14;Fr.push({g:h,oda:_,dis:r,kapaliA:d,acikA:f,bol:g,orta:[g[0]+g[2]/2,g[1]+g[3]/2],kol:e==="h"?[m,1.05,c]:[c,1.05,m],kutu:e==="h"?new sn(new E(t,0,c-.03),new E(n,ah,c+.03)):new sn(new E(c-.03,0,t),new E(c+.03,ah,n))})}}}var Z2=(i,e)=>{let t=e>0?i.q:i.p,n=2.56,s=n-.03,r=.42;for(let a of[i.a-.12,i.a+i.w+.12]){let l=new Cn(r,s,48,1),c=l.attributes.position;for(let u=0;u<c.count;u++)c.setZ(u,Math.sin(c.getX(u)/r*J*11)*.028);l.computeVertexNormals();let h=i.o==="h"?Ve(l,I.keten,a,.03+s/2,t+e*.12):Ve(l,I.keten,t+e*.12,.03+s/2,a);i.o==="v"&&(h.rotation.y=J/2)}let o=Ve(new mn(.014,.014,i.w+.85,12),I.pirinc,0,n+.01,0);i.o==="h"?(o.rotation.z=J/2,o.position.set(i.a+i.w/2,n+.01,t+e*.12)):(o.rotation.x=J/2,o.position.set(t+e*.12,n+.01,i.a+i.w/2))};for(let i of Wn)i.pen&&(i.o==="v"&&i.p<0&&i.a<4||i.o==="v"&&i.p>9&&(i.a<4||i.p>13))&&Z2(i,i.p<0?1:-1);var Cp=[],K2=Ce("#33363a",{metalness:.35,roughness:.5,envMapIntensity:.6});for(let i of Wn)if(i.pen){let e=i.p<0?i.p:i.q,t=i.p<0?1:-1,n=i.b+i.h-.1,s=i.a+i.w/2,r=(m,v,x,y,A,S)=>$n(i.o,m,v,x,y,Math.min(e+t*A,e+t*S),Math.max(e+t*A,e+t*S),I.koyu,1);r(i.a,i.a+i.w,n,n+.1,-.03,.05);for(let m of[i.a,i.a+i.w-.028])r(m,m+.028,i.b,n,.002,.045);let o=n-i.b,a=Math.round(o/.055),l=o/a,c=i.o==="h"?new Kt(i.w-.06,l-.003,.014):new Kt(.014,l-.003,i.w-.06),h=new ji(c,K2,a),u=new ke,d=-1;h.castShadow=h.receiveShadow=!0,Ze.add(h);let f=m=>{if(Math.abs(m-d)<.0015)return;d=m;let v=(1-m)*o;for(let x=0;x<a;x++){let y=n-v+(x+.5)*l;y>n+l*.4?u.makeScale(0,0,0):u.identity(),i.o==="h"?u.setPosition(s,y,e+t*.024):u.setPosition(e+t*.024,y,s),h.setMatrixAt(x,u)}h.instanceMatrix.needsUpdate=!0};f(0),h.computeBoundingSphere(),f(1);let p=i.p<0?i.q+.3:i.p-.3,[_,g]=i.o==="h"?[s,p]:[p,s];Cp.push({oda:xi.find(m=>_>m.r[0]&&_<m.r[0]+m.r[2]&&g>m.r[1]&&g<m.r[1]+m.r[3])?.ad,ciz:f})}var fh=vi(512,(i,e)=>{let t=Qt(88);i.fillStyle="#e6e5e2",i.fillRect(0,0,e,e);for(let n=0;n<46;n++){let s=t()*e,r=t()*e,o=40+t()*110;for(let a of[-e,0,e])for(let l of[-e,0,e]){let c=i.createRadialGradient(s+a,r+l,0,s+a,r+l,o),h=n%2?"255,255,255":"120,118,112";c.addColorStop(0,"rgba("+h+",.075)"),c.addColorStop(1,"rgba("+h+",0)"),i.fillStyle=c,i.fillRect(s+a-o,r+l-o,2*o,2*o)}}for(let n=0;n<7e3;n++){i.fillStyle=n%3?"rgba(70,68,64,"+(.05+t()*.16)+")":"rgba(255,255,255,.3)";let s=.6+t()*1.5;i.fillRect(t()*e,t()*e,s,s)}});I.beton.map=fh;I.tas.map=fh;var Br=I.led.clone(),bs=-.085,vn=[.62,10.828],Pn=1.329,$2=new Nt;Ze.add($2);var cp=(i,e,t,n,s,r,o,a=-.06)=>Q(i,a,e,t,.06,n,s,r,o);for(let i of xi)cp(...i.r,/^Oda/.test(i.ad)?I.parke:I.zemin,1.7,!0);for(let i of Wn)i.k==="kapi"&&(i.o==="h"?cp(i.a,i.p,i.w,i.q-i.p,I.mese,1):cp(i.p,i.a,i.q-i.p,i.w,I.mese,1));Q(-1.07,-.4,-.27,11.16,.33,8.96,I.koyu,1.8);Q(10.09,-.4,3.73,4.02,.33,4.96,I.koyu,1.8);var[kh,zr,rl,ir]=rr.ver;for(let i=0;i<6;i++)for(let e=0;e<2;e++)Ee(kh+i*rl/6+.004,-.09,zr+e*ir/2+.004,rl/6-.008,.06,ir/2-.008,I.tas,.006);Q(kh+.02,-.4,zr,rl-.04,.355,ir-.02,I.koyu,1);for(let[i,e,t,n]of[[-1.06,-.42,11.16,.02],[10.21,-.26,.02,3.9]])rt(Q(i,-.07,e,t,.02,n,Br,1)).castShadow=!1;{let[i,e,t,n]=rr.park,s=6,r=19.15-e;for(let o=0;o<3;o++)for(let a=0;a<s;a++)Ee(i+o*t/3+.008,-.1,e+a*r/s+.008,t/3-.016,.06,r/s-.016,I.beton,.005);Q(i+.02,-.4,e,t-.04,.345,r,I.koyu,1);for(let o of[9.85,12.5])rt(Q(o,-.04,e+.35,.07,.004,n-.7,I.cizgi,1)).castShadow=!1;for(let[o,a]of[[i-.034,zr+ir+.03],[i+t+.002,e+.06]])rt(Q(o,-.075,a,.03,.032,19.1-a,Br,1)).castShadow=!1;for(let o of[10.12,11.73])Ee(o,-.04,9.98,.55,.09,.13,I.koyu,.02)}var J2=[[.4,1.1,3.8],[6.4,.95,2.6],[.2,5.5,3.2],[4.9,5.3,.9],[7.2,7.225,.7],[8.5,7.225,.7],[7,5.395,1],[8.6,5.395,1],[10.8,5.6,2.4]];for(let[i,e,t]of J2)rt(Q(i,Vt-.02,e,t,.018,.05,I.koyu,1,!1,Kn)),rt(Q(i+.02,Vt-.024,e+.012,t-.04,.006,.026,I.led,1,!1,Kn)).castShadow=!1;var Xg,Cr=new Ye({color:"#1a241e",roughness:1,envMapIntensity:.25,emissive:"#17241a",emissiveIntensity:0,map:(()=>{let i=vi(1024,(e,t)=>{let n=Qt(63);e.fillStyle="#c4c8b4",e.fillRect(0,0,t,t);for(let s=0;s<90;s++){let r=n()*t,o=n()*t,a=40+n()*90,l=["120,140,90","230,232,190","150,165,110","205,200,150"][s%4];for(let c of[-t,0,t])for(let h of[-t,0,t]){let u=e.createRadialGradient(r+c,o+h,0,r+c,o+h,a);u.addColorStop(0,"rgba("+l+",.2)"),u.addColorStop(1,"rgba("+l+",0)"),e.fillStyle=u,e.fillRect(r+c-a,o+h-a,2*a,2*a)}}e.lineWidth=1.5;for(let s=0;s<3e4;s++){e.globalAlpha=.16+n()*.4,e.strokeStyle=["#6b7a48","#f4f6d2","#46552f","#a9b57c"][s%4];let r=n()*t,o=n()*t;e.beginPath(),e.moveTo(r,o),e.lineTo(r+n()*10-5,o-4-n()*11),e.stroke()}e.globalAlpha=1});return i.repeat.set(62,62),i})()}),qg=rt(Ve((()=>{let i=new Zi,e=new Gs,t=Pn-.02,n=vn[0]-5,s=4.3-vn[1];i.absarc(0,0,200,0,J*2),e.moveTo(n-t,s-t),e.lineTo(n+t,s-t),e.lineTo(n+t,s+t),e.lineTo(n-t,s+t),i.holes.push(e);let r=new Mr(i,32),o=r.attributes.position,a=r.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,o.getX(l)/400+.5,o.getY(l)/400+.5);return r})(),Cr,5,bs,4.3));qg.rotation.x=-J/2;qg.castShadow=!1;{let i=new Cn(11.22,9.02);i.rotateX(J/2);let e=i.attributes.uv;for(let n=0;n<e.count;n++)e.setXY(n,e.getY(n)*6,e.getX(n)*6);I.tavan.shadowSide=Ct;let t=rt(Ve(i,I.tavan,4.51,Vt-.002,4.21,Kn));t.receiveShadow=!0,rt(Q(-1.1,Vt+.045,-.3,11.22,.08,9.02,I.koyu,1,!1,Kn));{let n=new Cn(4.02,5.02);n.rotateX(J/2);let s=rt(Ve(n,I.tavan,12.13,Vt-.002,6.21,Kn));s.receiveShadow=!0}rt(Q(10.12,Vt+.045,3.7,4.02,.08,5.02,I.koyu,1,!1,Kn))}{let i=document.createElement("canvas");i.width=i.height=1536;let e=i.getContext("2d"),t=26,n=1536/t,s=u=>(u-4.9+t/2)*n,r=u=>(u-5+t/2)*n,o=11,a=()=>(o=o*16807%2147483647)/2147483647;e.fillStyle="#5d6a45",e.fillRect(0,0,1536,1536);for(let u=0;u<260;u++){let d=a()*1536,f=a()*1536,p=50+a()*130,_=e.createRadialGradient(d,f,0,d,f,p),g=["86,104,62","110,116,74","74,90,56","128,120,84"][u%4];_.addColorStop(0,"rgba("+g+",.4)"),_.addColorStop(1,"rgba("+g+",0)"),e.fillStyle=_,e.fillRect(d-p,f-p,2*p,2*p)}e.lineWidth=1.3;for(let u=0;u<46e3;u++){e.globalAlpha=.16+a()*.32,e.strokeStyle=["#6f7f4c","#849157","#55643c","#8f8f5c","#64744a"][u%5];let d=a()*1536,f=a()*1536;e.beginPath(),e.moveTo(d,f),e.lineTo(d+a()*7-3.5,f-2-a()*6),e.stroke()}e.globalAlpha=1;{let u=1536/(t*1.42),d=p=>(p-7+t*.71)*u,f=p=>(p-6.6+t*.71)*u;for(let p=0;p<23;p++)e.fillStyle=p%2?"rgba(214,226,160,.13)":"rgba(24,38,14,.15)",e.fillRect(d(-5.8+p*1.08),f(-5),1.08*u,23.2*u)}e.globalCompositeOperation="destination-in";let l=e.createRadialGradient(768,768,430,768,768,768);l.addColorStop(0,"rgba(0,0,0,.6)"),l.addColorStop(.55,"rgba(0,0,0,.45)"),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,1536,1536);{let u=1536/(t*1.42),d=_=>(_-7+t*.71)*u,f=_=>(_-6.6+t*.71)*u,p=Pn-.02;e.globalCompositeOperation="source-over",e.clearRect(d(vn[0]-p),f(vn[1]-p),2*p*u,2*p*u)}let c=new ai(i);c.colorSpace=St,c.anisotropy=8;let h=rt(Ve(new Cn(t*1.42,t*1.42),Xg=new Ye({map:c,transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:.25}),7,bs+.008,6.6));h.rotation.x=-J/2,h.castShadow=!1}var ph=(i,e)=>{let t=document.createElement("canvas");t.width=4096,t.height=1024;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,1024);if((i?[[0,"#0b1424"],[.55,"#1d3350"],[1,"#2b4660"]]:[[0,"#9cc4dd"],[.6,"#dcebea"],[1,"#e9eee2"]]).forEach(([c,h])=>s.addColorStop(c,h)),n.fillStyle=s,n.fillRect(0,0,4096,1024),i){n.fillStyle="#dfe8f5";for(let c=0;c<260;c++)n.globalAlpha=Math.random()*.7,n.fillRect(Math.random()*4096,Math.random()*480,2,2);n.globalAlpha=1}let r=7,o=()=>(r=r*16807%2147483647)/2147483647;if((i?["#20344a","#192b3c","#10202c","#0a161d"]:["#b4c5bd","#8ea79a","#64806c","#3f5a45"]).forEach((c,h)=>{let u=document.createElement("canvas");u.width=4096,u.height=1024;let d=n;{let f=u.getContext("2d");f.fillStyle=c;let p=130-h*12,_=1024-(330-h*62);for(let g=0;g<p;g++){let m=(g+o())/p*4096,v=(120+h*62)*(.55+o()*.8),x=v*(.26+o()*.08),y=11;for(let A of[-4096,0,4096])if(!(m+A<-300||m+A>4396)){if(e){for(let S=0;S<26;S++){let P=S*2.4+g,R=Math.sqrt(S/26),b=v*(.09+.045*Math.sin(S*3+g));f.beginPath(),f.arc(m+A+Math.cos(P)*v*.34*R,_-v*.46+Math.sin(P)*v*.3*R,b,0,7),f.fill()}f.fillRect(m+A-v*.02,_-v*.3,v*.04,v*.3);continue}f.beginPath(),f.moveTo(m+A,_-v);for(let S=1;S<=y;S++){let P=_-v+v*S/y,R=x/2*S/y;f.lineTo(m+A+R*(.8+.35*Math.sin(S*5+g)),P+v*.018),f.lineTo(m+A+R*.5,P-v*.012)}for(let S=y;S>=1;S--){let P=_-v+v*S/y,R=x/2*S/y;f.lineTo(m+A-R*.5,P-v*.012),f.lineTo(m+A-R*(.8+.35*Math.cos(S*4+g)),P+v*.018)}f.fill()}}f.fillRect(0,_-6,4096,500)}d.filter=`blur(${[12,9,7,5][h]}px)`,d.drawImage(u,0,0),d.filter="none"}),!i){let c=n.createLinearGradient(0,600,0,1e3);c.addColorStop(0,"rgba(206,220,204,0)"),c.addColorStop(1,"rgba(172,190,158,.9)"),n.fillStyle=c,n.fillRect(0,600,4096,424)}let a=t;e&&(a=document.createElement("canvas"),a.width=2048,a.height=512,a.getContext("2d").drawImage(t,0,0,2048,512));let l=new ai(a);return l.colorSpace=St,l},Yg=ph(!0),Q2=ph(!1),mh=new Gt({map:Yg,side:en}),As=new Xe(new mn(19,19,12,64,1,!0),mh);As.position.set(7,4.915,6.5);As.scale.set(1.5,1,1.5);var jg=new Gt({color:"#0b1424",side:Ct});{let i=new Xe(new Po(19.1,64).rotateX(J/2),jg);i.position.y=5.98,As.add(i)}As.visible=!1;{let i=new ci(1,28,20),e=i.attributes.position,t=Qt(21);for(let a=0;a<e.count;a++){let l=1+.07*Math.sin(e.getX(a)*13+e.getY(a)*9)*Math.cos(e.getZ(a)*12)+.05*Math.sin(e.getY(a)*23+e.getZ(a)*19);e.setXYZ(a,e.getX(a)*l,e.getY(a)*l,e.getZ(a)*l)}i.computeVertexNormals();let n=150,s=new ji(i,Ce("#2f4429",{roughness:1,envMapIntensity:.1}),n),r=new ke,o=new ue;for(let a=0;a<n;a++){let l=a/n*J*2,c=16.6+t()*1.6,h=.55+t()*.4;r.makeScale(h,h*(.8+t()*.5),h).setPosition(Math.cos(l)*c,-4.75+h*.35,Math.sin(l)*c),s.setMatrixAt(a,r),s.setColorAt(a,o.setHSL(.27+t()*.05,.28,.55+t()*.35))}As.add(s)}Ze.add(As);{let[i,e,t,n]=[-1.14,8.76,15.28,5.84];xi.push({ad:"Bahce",r:[i,e,t,n]},{ad:"Bahce",r:[kh,zr,rl+.16,ir],yol:!0},{ad:"Bahce",r:[i,e+n-.1,t,3.5],yol:!0})}Ee(kh+rl+.002,-.09,zr+.04,.1,.05,ir-.06,I.tas,.005);var ki=new Nt,Zg=new En(new E(0,-1,0),9);Ze.add(ki);qt.localClippingEnabled=!0;var pi=i=>{let e=i.clone();return e.clippingPlanes=[Zg],e.clipShadows=!0,e.side=Ct,e},Kg=(i,e,t,n,s,r)=>(i.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vCz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCz=(modelMatrix*vec4(position,1.)).`+e+";"),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vCz;`).replace("#include <map_fragment>",`#include <map_fragment>
 {float p=${t.toFixed(4)},e=${s.toFixed(4)},w=max(fwidth(vCz),1e-5),q=abs(fract((vCz-(${n.toFixed(4)}))/p+.5)-.5)*p;float k=min(1.,e/w)*clamp((max(e,w)*.5-q)/w+.5,0.,1.);diffuseColor.rgb*=1.-${r.toFixed(3)}*mix(k,e/p,smoothstep(.25,.6,w/p));}`)},i.customProgramCacheKey=()=>"cizgi"+[e,t,n,s,r],i),eS=new Ye({roughness:.95,envMapIntensity:.25,color:"#a5a099",map:vi(512,(i,e)=>{let t=Qt(72);i.fillStyle="#3c3a37",i.fillRect(0,0,e,e);for(let n=0;n<3e3;n++){let s=95+t()*140|0,r=4+t()*7,o=t()*e,a=t()*e;i.fillStyle="rgba(20,18,16,.5)",i.beginPath(),i.ellipse(o+1.5,a+2,r,r*.75,t()*3,0,7),i.fill(),i.fillStyle=`rgb(${s},${s*.97|0},${s*.92|0})`,i.beginPath(),i.ellipse(o,a,r,r*.72,t()*3,0,7),i.fill()}})}),vg=vi(512,(i,e)=>{let t=e/3,n=Qt(41);for(let s=0;s<3;s++)for(let r=0;r<3;r++){let o=s*t,a=r*t,l=.86+n()*.14,c=i.createLinearGradient(o,0,o+t,0);for(let[u,d]of[[0,95],[.1,150],[.38,236],[.62,214],[.88,140],[1,88]]){let f=d*l|0;c.addColorStop(u,`rgb(${f},${f},${f})`)}i.fillStyle=c,i.fillRect(o,a,t+1,t+1);let h=i.createLinearGradient(0,a,0,a+t);h.addColorStop(0,"rgba(0,0,0,.85)"),h.addColorStop(.09,"rgba(0,0,0,.55)"),h.addColorStop(.13,"rgba(255,255,255,.22)"),h.addColorStop(.3,"rgba(255,255,255,0)"),h.addColorStop(1,"rgba(0,0,0,.28)"),i.fillStyle=h,i.fillRect(o,a,t+1,t+1)}}),xg=vi(512,(i,e)=>{let t=Qt(58);i.fillStyle="#4b4742",i.fillRect(0,0,e,e);let n=6,s=e/n;for(let r=0;r<n;r++){let o=r%2?-s*.6:0;for(;o<e;){let a=s*(.8+t()*.9),l=135+t()*105|0;i.fillStyle=`rgb(${l},${l*.96|0},${l*.9|0})`,i.beginPath(),i.roundRect(o+4,r*s+4+t()*4,Math.min(a,e+s-o)-8,s-9-t()*4,14+t()*10),i.fill(),o+=a}}}),et={cati:pi(Ce("#2f3437",{metalness:.3,roughness:.55,envMapIntensity:.6})),ahsap:pi(I.ahsap),dis:pi(I.dis),cephe:Kg(pi(I.ahsap),"x",.14,3.96,.008,.75),kiremit:pi(Ce("#3a4046",{metalness:.05,roughness:.62,envMapIntensity:.55,map:vg,bumpMap:vg,bumpScale:1.6})),tas:pi(Ce("#a49c90",{roughness:.95,envMapIntensity:.25,map:xg,bumpMap:xg,bumpScale:2})),koyu:pi(I.koyu),kenar:pi(Ce("#a3a9aa",{roughness:.6})),cita:pi(Ce("#17191b",{roughness:1,envMapIntensity:.15})),led:pi(Br),panel:pi(new Ye({map:vi(256,(i,e)=>{i.fillStyle="#0b1526",i.fillRect(0,0,e,e),i.strokeStyle="#3c5272",i.lineWidth=2;for(let t=0;t<=6;t++)i.beginPath(),i.moveTo(t*e/6,0),i.lineTo(t*e/6,e),i.stroke();for(let t=0;t<=10;t++)i.beginPath(),i.moveTo(0,t*e/10),i.lineTo(e,t*e/10),i.stroke()}),roughness:.12,metalness:.3,envMapIntensity:1.1})),cam:pi(new Ye({color:"#1b2730",roughness:.06,metalness:.3,envMapIntensity:1.6}))},tS=i=>{Lh(i),i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(s=>{if(s.isMesh&&!s.isInstancedMesh){let r=s.material.uuid+s.castShadow;(t.get(r)||t.set(r,[]).get(r)).push(s)}});let n=[...t.values()].map(s=>{let r=s.map(a=>{let l=(a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()).applyMatrix4(new ke().multiplyMatrices(e,a.matrixWorld));for(let c of Object.keys(l.attributes))/^(position|normal|uv)$/.test(c)||l.deleteAttribute(c);return l}),o=new Xe(Wc(r),s[0].material);return o.castShadow=s[0].castShadow,o.receiveShadow=!0,o});return i.clear(),i.add(...n),i};for(let[i,e]of[[I.cam,"#ffb765"],[et.cam,"#b8743a"]])i.emissive=new ue(e),i.emissiveIntensity=0;var gi=(i,e,t,n,s,r,o,a=1,l=!1)=>Q(i,e,t,n,s,r,o,a,l,ki),nS=7.7,mi=(i,e,t,n,s,r,o,a,l,c="abs",h)=>{let u=new Nt,d=Math.cos(l),f=s/d,p=(r-s)/d,_=a-o;u.position.set(i?0:e,t,i?e:0),i?u.rotation.x=n*l:u.rotation.z=-n*l,ki.add(u);let g=(m,v,x,y,A,S,P,R=1,b=!1)=>i?Q(m,x,Math.min(n*v,n*(v+A)),y,S,A,P,R,b,u):Q(Math.min(n*v,n*(v+A)),x,m,A,S,y,P,R,b,u);{let m=g(o,f,0,_,p,.09,et.kiremit),v=m.geometry.attributes.position,x=m.geometry.attributes.uv;for(let y=0;y<v.count;y++){let A=v.getX(y)+m.position.x,S=v.getZ(y)+m.position.z;x.setXY(y,(i?A:S)/.9,Math.abs(i?S:A)/.9)}}/a/.test(c)&&g(o-.03,f,-.09,.035,p,.2,et.kenar),/b/.test(c)&&g(a-.005,f,-.09,.035,p,.2,et.kenar),/s/.test(c)&&g(o-.03,f+p-.02,-.09,_+.06,.05,.19,et.kenar),/t/.test(c)&&g(o,f,-.03,_,p,.03,et.ahsap,1.1),h?.(g,f,p)},Jf=(i,e,t,n,s)=>i?gi(n,t+.05,e-.12,s-n,.08,.24,et.cati):gi(e-.12,t+.05,n,.24,.08,s-n,et.cati),Qf=(i,e,t)=>n=>e-Math.abs(n-i)*Math.tan(t),gh=(i,e,t,n,s)=>{let r=new Do(new Zi(e.map(([o,a])=>new Y(o,a))),{depth:n,bevelEnabled:!1});return i?r.translate(0,0,-t-n).rotateY(-J/2):r.translate(0,0,t),Ve(r,s,0,0,0,ki)},Ka=(i,e,t,n,s,r,o,a)=>gh(i,[[n,Vt],[s,Vt],[s,o(s)],[r,o(r)],[n,o(n)]],e,t,a),ep=(i,e,t,n,s,r,o,a,l)=>{let c=s(n),h=(d,f,p,_,g)=>{let m=(c-f-d)/Math.tan(r);return gh(i,[[n-m,d],[n+m,d],[n,c-f]],Math.min(e+t*p,e+t*_),Math.abs(_-p),g),m};h(o-.06,a-.09,0,.05,et.koyu);let u=h(o,a,.05,.06,et.cam);for(let d=1;d<l;d++){let f=n-u+d*2*u/l,p=s(f)-a;$n(i?"v":"h",f-.025,f+.025,o,p,Math.min(e+t*.05,e+t*.09),Math.max(e+t*.05,e+t*.09),et.koyu,1,!1,ki)}},Mg=(i,e,t,n,s)=>{for(let r=0;r<s;r++)for(let o=0;o<n;o++)i(e+o*1.07,t+r*1.78,.13,1.04,1.74,.035,et.cita),i(e+.02+o*1.07,t+.02+r*1.78,.166,1,1.7,.004,et.panel)};for(let[i,e]of[[-1.135,8.72],[-1.135,-.335],[10.12,-.335],[14.14,8.72],[14.14,3.665]])Q(i,0,e,.035,Vt,.035,I.dis,1.5);var iS=(i,e,t,n,s,r,o=-.06,a=Vt)=>{let l=Wn.filter(h=>h.o===i&&Math.abs((s>0?h.q:h.p)-n)<.05),c=(h,u,d,f,p,_,g,m,v)=>$n(i,h,u,d,f,Math.min(n+s*p,n+s*_),Math.max(n+s*p,n+s*_),g,m,v);for(let h=e;h<t-.02;h+=.14)for(let[u,d,f,p]of sl(h,Math.min(h+.14,t),o,a,l))d-u>.002&&c(u,d,f,p,0,.03,r,1.1,!0)},sS=i=>{for(let[e,t,n,s,r]of i)gi(e,t,n,s,.01,r,et.led).castShadow=!1};{let n=3+4.510000000000001*Math.tan(.68),s=6.21,r=n-(s-4.21)*Math.tan(.68),o=5.5,a=2.85+1.93*Math.tan(1),l=Qf(4.21,n,.68),c=Qf(s,r,.68),h=Qf(o,a,1),u=o-1.93,d=o+1.93,f=-1.75,p=14.75,_=9.12;mi(1,4.21,n,1,0,s-4.21,f,10.6,.68,"ab",v=>Mg(v,7.85,.72,2,1)),mi(1,4.21,n,1,s-4.21,8.56-4.21,f,10.12,.68,"at"),mi(1,4.21,n,1,8.56-4.21,_-4.21,f,3.42,.68,"ast"),mi(1,4.21,n,1,8.56-4.21,_-4.21,7.58,10.12,.68,"st"),mi(1,4.21,n,1,s-4.21,_-4.21,10.12,p,.68,"bst",v=>Mg(v,7.85,2.75,6,1)),mi(1,4.21,n,-1,0,5,f,10.6,.68,"abst"),mi(1,s,r,-1,0,3,10.12,p,.68,"bst"),Jf(1,4.21,n,f,10.6),Jf(1,s,r,10.12,p);for(let v of[-1,1])mi(0,o,a,v,0,2,5.05,8.76,1,""),mi(0,o,a,v,0,2.05,8.76,10,1,"bst");Jf(0,o,a,5.1,10.02);for(let v=8.56;v<_-.01;v+=.07){let x=(a-l(v+.07))/Math.tan(1);mi(1,4.21,n,1,v-4.21,v+.07-4.21,3.42,o-x,.68,""),mi(1,4.21,n,1,v-4.21,v+.07-4.21,o+x,7.58,.68,"")}let g=Vt-.02,m=(v,x,y,A,S)=>gh(1,[[v,g],[x,g],[x,y(x)],[v,y(v)]],A,S-A,et.dis);m(8.42,8.755,l,-1.135,u),m(8.42,8.755,l,d,14.175),m(-.335,0,l,-1.135,10.155),m(3.665,4,c,10.155,14.175),Ka(1,-1.135,.335,-.335,8.755,4.21,l,et.dis),Ka(1,9.82,.335,-.335,8.755,4.21,l,et.dis),Ka(1,13.84,.335,3.665,8.755,s,c,et.dis),Ka(0,8.42,.335,u,d,o,h,et.dis),gi(-1.135,2.58,-.335,.335,.03,9.09,et.dis,1.5),gi(9.82,2.58,-.335,.335,.03,4,et.dis,1.5),gi(13.84,2.58,3.665,.335,.03,5.09,et.dis,1.5);{let v=Ka(0,8.755,.03,u,d,o,h,et.cephe),x=v.geometry.attributes.uv;for(let y=0;y<x.count;y++)x.setXY(y,x.getY(y)/1.1,x.getX(y)/1.1)}ep(0,8.785,1,o,h,1,3,.55,4),ep(1,-1.135,-1,4.21,l,.68,3.05,1.35,6),ep(1,14.175,1,s,c,.68,3.05,.6,4);{let R=O=>4.9+(7.5-O)*Math.tan(.17),b=(n+4.21*Math.tan(.68)-4.9-7.5*Math.tan(.17))/(Math.tan(.68)-Math.tan(.17));mi(1,5.9,R(5.9),1,0,1.98,-.55-.3,-.55+3.2+.3,.17,"abst");for(let O of[-.55,-.55+3.2-.12])gh(1,[[7.5,l(7.5)-.1],[7.5,4.9],[b,R(b)]],O,.12,et.dis);gi(-.55,l(7.5)-.12,7.5-.1,3.2,4.9-l(7.5)+.12,.1,et.dis,1.5);let M=l(7.5)+.16,C=4.9-.1,N=4,k=(3.2-.3)/N;gi(-.55+.1,M-.05,7.5,3.2-.2,C-M+.1,.035,et.koyu);for(let O=0;O<N;O++)gi(-.55+.15+O*k+.025,M,7.5+.03,k-.05,C-M,.015,et.cam)}gi(3.2,5.2,4.55,.85,2.2,.75,et.tas,1.3),gi(3.12,7.38,4.47,1.01,.09,.91,et.kenar),gi(3.3,7.47,4.65,.65,.12,.55,et.koyu),iS("h",u,d,8.755,1,Kg(I.ahsap.clone(),"x",.14,3.96,.008,.75)),sS([[u+.1,2.6,8.83,d-u-.2,.02]])}for(let i of Wn)if(i.pen){let e=i.p<0?-1:1,t=i.p<0?i.p-.035:i.q+.035,n=t-e*.05,s=t+e*.12,r=.05,o=i.a-r,a=i.a+i.w+r,l=(c,h,u,d)=>$n(i.o,c,h,u,d,Math.min(n,s),Math.max(n,s),I.koyu,1);l(o,a,i.b+i.h,i.b+i.h+r),l(o,o+r,i.b,i.b+i.h),l(a-r,a,i.b,i.b+i.h);{let c=i.p<0?i.p+.056:i.q-.056,h=.012,u=(d,f,p,_)=>$n(i.o,d,f,p,_,Math.min(c,s-e*.004),Math.max(c,s-e*.004),I.koyu,1);u(i.a,o+r+h,i.b,i.b+i.h),u(a-r-h,i.a+i.w,i.b,i.b+i.h),u(i.a,i.a+i.w,i.b+i.h-h,i.b+i.h),u(i.a-.02,i.a+i.w+.02,i.b-(i.b>.1?.03:.028),i.b+.014)}i.b>.1&&l(o,a,i.b-r,i.b-.002)}Ee(5.05,-.03,9,.9,.012,.55,Ce("#2b2a28",{roughness:1}),.005);var rS=[-1.14,8.76,5.12,3.84],Ji=-.74;{let[i,e,t,n]=rS,s=vn[0]-Pn,r=vn[0]+Pn,o=vn[1]-Pn,a=vn[1]+Pn;for(let[h,u,d,f]of[[i+.02,e,s-i-.02,n-.02],[r,e,i+t-.02-r,n-.02],[s,e,r-s,o-e],[s,a,r-s,e+n-.02-a]])Q(h,-.4,u,d,.345,f,I.koyu,1);let l=Math.round(n/.145),c=Ir("#fff",{roughness:.7,envMapIntensity:.3});c.color.setRGB(.28,.304,.295);for(let h=0;h<l;h++){let u=i+t*(h%2?.58:.78),d=e+h*n/l,f=d>o-.01&&d<a-.01?[[i,s],[r,i+t]]:[[i,u],[u,i+t]];for(let[p,_]of f)Ee(p+.002,-.09,d+.003,_-p-.004,.06,n/l-.007,c,.006)}for(let[h,u,d,f]of[[s,o,2*Pn,.171],[s,a-.171,2*Pn,.171],[s,o+.175,.171,2*Pn-.35],[r-.171,o+.175,.171,2*Pn-.35]])Ee(h+.003,-.09,u+.003,d-.006,.064,f-.006,I.koyu,.006);for(let h of[[i,e+n+.005,t,.02],[i-.025,e,.02,n]])rt(Q(h[0],-.07,h[1],h[2],.035,h[3],Br,1)).castShadow=!1;Q(-1.12,-.03,8.95,.05,.05,3.55,I.koyu,1),Q(-1.12,1.86,8.95,.05,.05,3.55,I.koyu,1);for(let h of[8.95,10.7,12.45])Q(-1.12,-.03,h,.05,1.94,.05,I.koyu,1);for(let h=9.03;h<12.42;h+=.1)Q(-1.115,.02,h,.04,1.84,.055,I.ahsap,1.1,!0)}var Di={};{let[i,e]=vn,t=1.12,n=(u,d,f=Zi)=>{let p=new f;return p.moveTo(-u+d,-u),p.lineTo(u-d,-u),p.quadraticCurveTo(u,-u,u,-u+d),p.lineTo(u,u-d),p.quadraticCurveTo(u,u,u-d,u),p.lineTo(-u+d,u),p.quadraticCurveTo(-u,u,-u,u-d),p.lineTo(-u,-u+d),p.quadraticCurveTo(-u,-u,-u+d,-u),p},s=(u,d,f,p,_,g,m,v=0)=>{let x=n(u,f);x.holes.push(n(d,p,Gs));let y=new Do(x,{depth:g,bevelEnabled:v>0,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:14});return y.rotateX(-J/2),Ve(y,m,i,_+Ji,e)},r=Ce("#e9ebea",{roughness:.16,envMapIntensity:1});s(t-.04,.98,.24,.2,-.03,.68,I.koyu),s(t+.015,.93,.3,.26,.66,.05,r,.02),s(.95,.925,.24,.22,.1,.58,r),s(.94,.5,.24,.16,.1,.2,r),Q(i-.95,.06+Ji,e-.95,1.9,.05,1.9,r,1);for(let[u,d,f]of[[0,-.93,0],[-.93,0,J/2],[0,.93,0]]){let p=dn(i+u,e+d,f);Ee(-.2,.69+Ji,-.05,.4,.075,.11,I.siyah,.03,p)}let o=Ce("#d3dbdc",{roughness:.25,envMapIntensity:1}),a=Ce("#8b979a",{roughness:.4});for(let u=0;u<4;u++)for(let[d,f]of[[-.42,.42],[-.14,.36],[.14,.36],[.42,.42]]){let p=dn(i,e,u*J/2);for(let[_,g,m]of[[.034,o,0],[.018,a,.004]]){let v=It(d,0,0,_,_,.012,g,p);v.rotation.x=J/2,v.position.set(d,f+Ji,.915-m)}}Di.isik=new Ye({color:"#bff4ff",emissive:"#5fe0ff",emissiveIntensity:.8});{let u=n(.936,.23);u.holes.push(n(.926,.225,Gs));let d=rt(Ve(new Mr(u,14).rotateX(-J/2),Di.isik,i,.612+Ji,e));d.castShadow=!1}let l=vi(512,(u,d)=>{let f=Qt(31);u.fillStyle="#000",u.fillRect(0,0,d,d);for(let p=0;p<9e3;p++){let _=f()*d,g=f()*d,m=1.2+f()*f()*6,v=Math.min(1,.05+1.25*Math.pow(.5+.5*Math.sin(_*.0245+.8*Math.sin(g*.0123))*Math.cos(g*.0245+.6*Math.sin(_*.0123)),2.6)),x=u.createRadialGradient(_,g,m*.2,_,g,m);x.addColorStop(0,`rgba(255,255,255,${.12*v})`),x.addColorStop(.75,`rgba(255,255,255,${.5*v})`),x.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=x,u.fillRect(_-m,g-m,2*m,2*m)}});l.colorSpace=Xi;let c=new Mr(n(.928,.225),14).rotateX(-J/2);{let u=c.attributes.position,d=c.attributes.uv;for(let f=0;f<u.count;f++)d.setXY(f,u.getX(f)/1.9+.5,u.getZ(f)/1.9+.5)}Di.suD=I.su.map.clone(),Di.su=new Ye({map:Di.suD,color:"#b9f1f6",emissive:"#1aa7bf",emissiveIntensity:.3,roughness:.04,envMapIntensity:1.5,transparent:!0,opacity:.62});let h=rt(Ve(c,Di.su,i,.6+Ji,e));h.castShadow=!1,Di.kopuk=[0,1].map(u=>{let d=l.clone();d.needsUpdate=!0,d.center.set(.5,.5),d.repeat.set(1.25-u*.4,1.25-u*.4);let f=new Ye({color:"#fff",alphaMap:d,transparent:!0,opacity:0,depthWrite:!1,roughness:.6,emissive:"#bfeef5",emissiveIntensity:.15}),p=new Xe(c,f);return p.position.set(i,.606+Ji+u*.008,e),p.renderOrder=2+u,Ze.add(p),Vi.push(p),{t:d,m:f,n:p}})}{let i=vn[0]-Pn-.06,e=vn[0]+Pn+.06,t=vn[1]-Pn-.06,n=vn[1]+Pn+.06,s=2.54;for(let r of[i,e])for(let o of[t,n])Q(r-.035,-.03,o-.035,.07,s+.03,.07,et.koyu,1,!1,ki);for(let r of[t,n])Q(i-.035,s,r-.035,e-i+.07,.1,.07,et.koyu,1,!1,ki);for(let r of[i,e])Q(r-.035,s,t,.07,.1,n-t,et.koyu,1,!1,ki);for(let r=t+.2;r<n-.1;r+=.24)Q(i,s+.03,r,e-i,.09,.035,et.ahsap,1.1,!1,ki)}for(let i of[2.72,3.56]){let e=dn(i,11.45,-J/2);Ee(-.85,.16,-.3,1.7,.05,.6,I.koyu,.01,e);for(let n of[-.7,.65])Q(n,-.03,-.27,.04,.19,.54,I.koyu,1,!1,e);lp(.25,.25,0,1.15,.1,.58,I.bej,{n:6,b:.1},e);let t=lp(-.57,.4,0,.62,.1,.58,I.bej,{n:6,b:.1},e);t.rotation.z=-.62}It(3.14,-.03,10.36,.16,.13,.4,I.ahsap);It(3.14,.37,10.36,.175,.175,.014,I.koyu);{let i=dn(3.14,10.36);Ee(-.1,.384,-.07,.2,.05,.14,I.krem,.02,i)}tS(ki);var hp=new Ye({roughness:1,envMapIntensity:.25,side:Ct}),oS=vi(256,(e,t)=>{let n=Qt(77);e.clearRect(0,0,t,t);for(let s=0;s<92;s++){let r=n()*6.283,o=Math.sqrt(n())*104,a=150+n()*90|0;e.save(),e.translate(t/2+Math.cos(r)*o,t/2+Math.sin(r)*o),e.rotate(n()*6.283),e.fillStyle=`rgb(${a*.94|0},${a},${a*.78|0})`,e.beginPath(),e.moveTo(-13,0),e.quadraticCurveTo(0,-8.5,14,0),e.quadraticCurveTo(0,8.5,-13,0),e.fill(),e.restore()}}),up=new Ye({roughness:1,envMapIntensity:.2,map:vi(512,(i,e)=>{let t=Qt(19);i.fillStyle="#333e28",i.fillRect(0,0,e,e);for(let n=0;n<2600;n++){let s=t()*e,r=t()*e,o=t()*6.283,a=80+n/2600*125*(.6+t()*.4)|0;for(let l of[-e,0,e])for(let c of[-e,0,e])s+l<-14||s+l>e+14||r+c<-14||r+c>e+14||(i.save(),i.translate(s+l,r+c),i.rotate(o),i.fillStyle=`rgb(${a*.94|0},${a},${a*.76|0})`,i.beginPath(),i.moveTo(-11,0),i.quadraticCurveTo(0,-8,11,0),i.quadraticCurveTo(0,8,-11,0),i.fill(),i.restore())}})}),ol=new Ye({map:oS,alphaTest:.42,vertexColors:!0,roughness:1,envMapIntensity:.3}),aS=Ce("#4d443a",{roughness:1,envMapIntensity:.2}),bg=(i,e,t)=>{let n=Qt(e),s=[],r=[],o=[],a=[],l=new E,c=new E,h=new E,u=new E,d=new E;for(let[p,_,g,m,v,x,y,A]of i)for(let S=0;S<y;S++){let P=1;if(A){l.set(n()*2-1,n()*2-1,n()*2-1);let k=n()<.32?1:2;l.setComponent(k,Math.sign(l.getComponent(k))*(.9+n()*.1))}else l.set(n()*2-1,n()*2-1,n()*2-1).normalize(),P=.62+.38*Math.sqrt(n());c.set(l.x/m,l.y/v,l.z/x).normalize(),d.set(p+l.x*m*P,_+l.y*v*P,g+l.z*x*P),h.set(n()-.5,n()-.5,n()-.5).normalize();let R=c.clone().multiplyScalar(A?1.6:.9).add(h).normalize();h.crossVectors(R,Math.abs(R.y)>.9?new E(1,0,0):new E(0,1,0)).normalize(),u.crossVectors(R,h);let b=t*(.75+n()*.5)/2,M=(.42+.58*(P-.3)/.7)*(.66+.34*(c.y*.5+.5))*(.86+n()*.28),C=c.clone().multiplyScalar(.85).add(new E(0,.35,0)).normalize(),N=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let k of[0,1,2,0,2,3,0,2,1,0,3,2]){let[O,X]=N[k];s.push(d.x+(h.x*O+u.x*X)*b,d.y+(h.y*O+u.y*X)*b,d.z+(h.z*O+u.z*X)*b),r.push(C.x,C.y,C.z),o.push(O/2+.5,X/2+.5),a.push(M,M,M)}}let f=new yt;for(let[p,_,g]of[["position",s,3],["normal",r,3],["uv",o,2],["color",a,3]])f.setAttribute(p,new qe(_,g));return f},Ja=(i,e,t,n=!0)=>{let s=new ji(i,e,t.length),r=new Rt,o=new ue;return t.forEach(([a,l,c=1,h=0,u="#6f8f45",d=c,f=c,p=bs],_)=>{r.position.set(a,p,l),r.rotation.y=h,r.scale.set(c,d,f),r.updateMatrix(),s.setMatrixAt(_,r.matrix),(e===ol||e.userData.renk)&&s.setColorAt(_,o.set(u))}),s.castShadow=n,s.receiveShadow=!0,Ze.add(s),e===ol&&Vi.push(s),s};{let i=s=>Wc(s.map(([r,o,a,l,c,h,u,d])=>{let f=new E(l-r,c-o,h-a),p=new mn(d,u,f.length(),9);return p.applyQuaternion(new Zt().setFromUnitVectors(new E(0,1,0),f.clone().normalize())),p.translate((r+l)/2,(o+c)/2,(a+h)/2)})),e=[];for(let s=0;s<5;s++)e.push([-3.7+s*5,-3.4,1,s*2.1,"#6f8d44"]);for(let s=1;s<5;s++)e.push([-3.7,-3.4+s*4.7,.86,s*1.7+1,"#789649"]);e.push([-13,-9,1.4,1,"#66843f"],[-2,-12,1.5,3,"#6d8c42"],[12,-12,1.45,0,"#66843f"],[25,-9,1.5,4,"#6d8c42"],[28,6,1.3,2,"#7d9a4a"],[-15,6,1.35,5,"#6d8c42"],[-14,19,1.2,1,"#7d9a4a"],[31,18,1.4,3,"#66843f"],[5,-19,1.6,2,"#66843f"],[20,-19,1.6,1,"#6d8c42"],[-14,-20,1.7,0,"#66843f"],[36,-6,1.6,4,"#6d8c42"],[-24,-3,1.6,2,"#66843f"],[-23,14,1.5,1,"#6d8c42"]),Ja(bg([[0,3.5,0,1.45,1.15,1.4,190],[.85,2.95,.35,.95,.8,.9,90],[-.8,3.05,-.4,1,.85,.95,90],[.1,4.35,-.15,.95,.8,.95,80],[-.35,2.75,.85,.8,.62,.75,60]],5,.74),ol,e),Ja(i([[0,0,0,.06,2.3,.02,.15,.1],[.05,2,0,.75,3.1,.3,.08,.04],[.05,1.9,0,-.7,3.1,-.35,.08,.04],[.05,2.2,0,.1,4,-.1,.09,.03]]),aS,e);let t=[],n=(s,r,o,a,l)=>{let c=Math.hypot(o-s,a-r),h=Math.round(c/1),u=s===o?J/2:0;for(let d=0;d<h;d++){let f=(d+.5)/h;t.push([s+(o-s)*f,r+(a-r)*f,c/h,u+d%2*J,d%3?"#55733a":"#5e7d3f",l,1])}};n(-6,-5.2,19,-5.2,1.3),n(-6,-5.2,-6,18.6,1.3),n(19,-5.2,19,18.6,1.3),n(-5.7,18.6,3.5,18.6,.55),n(14.98,3.85,14.98,8.7,.5),n(14.45,18.6,18.7,18.6,.55),n(-1.1,13.05,2,13.05,.5),Ja(bg([[0,.5,0,.5,.49,.31,145,!0]],13,.2),ol,t);{let s=new Kt(1,.97,.56,6,4,3).translate(0,.485,0),r=s.attributes.position,o=s.attributes.uv;for(let a=0;a<r.count;a++){let l=r.getX(a),c=r.getY(a),h=r.getZ(a),u=1-Math.pow(Math.abs(l*2),6),d=h*(1-.2*Math.pow(c/.97,5))+u*.03*Math.sin(l*11+c*8)*Math.sign(h);r.setXYZ(a,l,c-.07*Math.pow(Math.abs(h)/.28,4)*(c/.97)+u*.025*Math.sin(l*13+h*9)*(c>.9?1:0),d),o.setXY(a,o.getX(a)*1.6,o.getY(a)*1.6)}s.computeVertexNormals(),up.userData.renk=1,Ja(s,up,t)}}var Sg=new Ye({roughness:1,envMapIntensity:.15,color:"#6b5445",map:vi(512,(i,e)=>{let t=Qt(71);i.fillStyle="#3a332c",i.fillRect(0,0,e,e);for(let n=0;n<4200;n++){let s=50+t()*130|0;i.save(),i.translate(t()*e,t()*e),i.rotate(t()*6.3),i.fillStyle=`rgb(${s},${s*.86|0},${s*.72|0})`,i.fillRect(-6-t()*8,-2,12+t()*14,2+t()*4),i.restore()}})}),Tg=[[14.31,3.7,1.35,5.15]],wg=[[-1.62,-.86,.55,9.55],[-1.07,-.86,11.72,.59],[10.13,-.27,.52,3.98],[10.65,3.16,4.06,.55]];{let i=bs,e=([l,c,h,u],d,f)=>{Q(l,i,c,h,f,u,d,d===Sg?.8:.9);for(let[p,_,g,m]of[[l,c,h,.012],[l,c+u-.012,h,.012],[l,c,.012,u],[l+h-.012,c,.012,u]])Q(p,i,_,g,f+.016,m,I.koyu,1)};for(let l of Tg)e(l,Sg,.028);for(let l of wg)e(l,eS,.022);let t=[...Tg,...wg,[-1.2,-.4,15.5,9.3],[-1.2,8.7,5.3,3.95],[3.9,8.6,4.8,2],[8.6,8.6,5.6,10.6],[4.65,10.4,1.7,8.8],[-1.2,12.7,3.3,.7],[9.8,3,4.9,1]],n=Qt(97),s=[],r=[],o=[];for(;s.length<8500;){let l=-5.6+n()*24.2,c=-4.8+n()*23.2;t.some(h=>l>h[0]-.04&&l<h[0]+h[2]+.04&&c>h[1]-.04&&c<h[1]+h[3]+.04)||s.push([l,c,.7+n()*.7,n()*6.283,["#4d6130","#5b6c38","#435828","#68713f"][n()*4|0]])}for(let l=0;l<5;l++){let c=n()*6.283,h=(n()-.5)*.2,u=(n()-.5)*.2,d=.028+n()*.034,f=.0045,p=Math.cos(c),_=Math.sin(c),g=.02+n()*.03;r.push(h-_*f,0,u+p*f,h+_*f,0,u-p*f,h+p*g,d,u+_*g);for(let m=0;m<3;m++)o.push(p*.2,.95,_*.2)}let a=new yt;a.setAttribute("position",new qe(r,3)),a.setAttribute("normal",new qe(o,3)),hp.userData.renk=1,Vi.push(Ja(a,hp,s,!1)),Q(8.2,i,-1.02,1.16,.06,.56,I.tas,1),Ee(8.3,i+.1,-.92,.96,.74,.34,I.koyu,.025);{let l=Ce("#4a4d50",{roughness:.6}),c=dn(8.64,-.925);for(let[h,u,d,f]of[[.29,.012,I.siyah,0],[.05,.012,I.koyu,-.012]]){let p=It(0,0,0,h,h,u,d,c);p.rotation.x=J/2,p.position.set(0,i+.47,f)}for(let h of[.1,.17,.24,.3]){let u=Ve(new hi(h,.004,5,36),l,0,i+.47,-.012,c);u.castShadow=!1}for(let h=0;h<4;h++){let u=Q(-.3,-.004,-.004,.6,.007,.007,l,1,!1,c);u.position.set(0,i+.47,-.012),u.rotation.z=h*J/4}}Q(8.98,i+.2,-.6,.09,.09,.27,I.koyu,1);for(let l=0;l<9;l++)Q(9,i+.2+l*.06,-.926,.19,.012,.01,I.siyah,1);Ee(2.28,1.8,-.405,.1,.22,.07,I.koyu,.004),rt(Q(2.295,1.792,-.39,.07,.008,.04,Br,1)).castShadow=!1}{let i=bs,e=zr+ir+.05,t=9,n=(19.15-e)/t;for(let o=0;o<t;o++)Ee(4.8,i,e+o*n,1.4,.045,n-.09,I.tas,.008);let s=Ce("#85847e",{roughness:.95,envMapIntensity:.25,map:fh}),r=Ce("#3a3d40",{roughness:1,envMapIntensity:.15,map:fh});for(let o=0;o<46;o++)Q(-28+o*1.5+.006,i,19.15,1.488,.05,1.5,s,1);Q(-28,i,20.65,69,.06,.16,Ce("#b9b8b2",{roughness:.9}),1),Q(-60,i-.035,20.81,140,.04,6.2,r,1);for(let o=0;o<24;o++)rt(Q(-28+o*3,i+.006,23.85,1.5,.003,.12,I.cizgi,1)).castShadow=!1;Q(-28,i,27.01,69,.06,.16,Ce("#b9b8b2",{roughness:.9}),1),Q(7.62,i,18.9,.05,1.05,.05,I.koyu,1),Ee(7.46,i+1,18.76,.37,.26,.3,I.koyu,.03),Ee(7.5,i+1.12,19.062,.29,.02,.006,Br,.002)}var Li={amp:new Ye({color:"#fff1d8",emissive:"#ffc27a",emissiveIntensity:3})};{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let a=0;a<=10;a++)t.addColorStop(a/10,`rgba(255,${204-a*2},${142-a*3},${(.95*Math.pow(1-a/10,2.3)).toFixed(3)})`);e.fillStyle=t,e.fillRect(0,0,128,128),Li.yer=new Gt({map:new ai(i),transparent:!0,opacity:0,depthWrite:!1,blending:Ba,blendSrc:Fo,blendDst:jd,premultipliedAlpha:!0});let n=[[-1.6,12.95],[-1.6,17.6],[2.4,17.6],[15.2,11],[15.2,14.3],[15.2,17.6]];for(let[a,l]of n){It(a,bs,l,.035,.035,.42,I.koyu),It(a,bs+.455,l,.06,.06,.02,I.koyu);let c=rt(It(a,bs+.4,l,.034,.034,.055,Li.amp));c.castShadow=!1}for(let a of[4.72,6.25])rt(Q(a,bs,zr+ir+.05,.03,.04,8.5,Li.amp,1)).castShadow=!1;let s=[...[0,1,2,3,4].map(a=>[-3.7+a*5,-3.4]),...[1,2,3,4].map(a=>[-3.7,-3.4+a*4.7]),[15,6.2],[2.33,-.75],...[11.3,13.2,15.1,17].flatMap(a=>[[4.74,a],[6.26,a]]),...n],r=new ji(new Cn(3.6,3.6).rotateX(-J/2),Li.yer,s.length+1),o=new ke;s.forEach(([a,l],c)=>r.setMatrixAt(c,o.makeTranslation(a,-.028+c*2e-4,l)));{let a=new Rt;a.position.set(2.33,1.66,-.343),a.rotation.x=-J/2,a.scale.setScalar(.5),a.updateMatrix(),r.setMatrixAt(s.length,a.matrix)}r.renderOrder=1,Ze.add(r),Vi.push(r),Li.m=r}var $g=[ph(!0,1),ph(!1,1)],Jg=(()=>{let i=new mn(88,88,30,72,1,!0),e=i.attributes.uv;for(let n=0;n<e.count;n++)e.setX(n,e.getX(n)*4);for(let n of $g)n.wrapS=xn;let t=new Xe(i,mh.clone());return t.position.set(7,11.5,6),Ze.add(t),Vi.push(t),t})(),Nh=(i,e)=>[new ue(i),new ue(e)],lS=Nh("#fff6e8","#55524d"),cS=[0,new ue("#9cc4dd").multiply(new ue("#d9dcd6"))],hS=Nh("#ffffff","#d9dcd6"),uS=Nh("#8794a0","#ffffff"),dS=Nh("#b2bdb6","#ffffff"),fS=i=>{let e=+Ut,t=1-Math.exp(-4*i),n=je==="ic";for(let o of[ol,up])o.color.lerp(uS[e],t);hp.color.lerp(dS[e],t);for(let[o,a]of[[Br,"Bah\xE7e \u0131\u015F\u0131klar\u0131"],[et.led,"Veranda lambas\u0131"]]){let l=e||!lt.find(c=>c.ad===a).acik?1:0;o.emissiveIntensity+=((l?0:2.2)-o.emissiveIntensity)*t,o.color.lerp(lS[l],t)}Cr.emissiveMap??=Cr.map,Cr.emissiveIntensity+=((e?0:1)-Cr.emissiveIntensity)*t,Li.yer.color.setScalar(e?1.5:11);let s=Jg.material;s.map=$g[e],s.color.copy(hS[e]),e&&!n&&Ze.background.copy(cS[1]);let r=e&&!n&&Ms>.5;I.cam.opacity+=((r?.42:.1)-I.cam.opacity)*t,I.cam.roughness=r?.07:.35,I.cam.envMapIntensity=r?1.1:.3},Ms=1,_h=!1,pS=i=>{fS(i);let e=je==="ic"?1:je==="gecis"?+_h:xe==="dis"?1:0;Ms!==e&&(Ms=ei||je==="ic"?e:Sn.clamp(Ms+Math.sign(e-Ms)*i/1.05,0,1));let t=Ms,n=t*t*(3-2*t);Zg.constant=t===1?9:Vt-.35+n*(nS-Vt+.75),ki.visible=t>0,Kn.visible=je==="ic"||t===1,Jg.visible=je!=="ic"},or=(i,e,t,n,s,r,o,a=.08,l=I.ada,c=r)=>{let h=dn(i,e,t);a&&Q(-n/2,0,-s/2,n,a,s-.07,I.koyu,1,!1,h),Q(-n/2,a,-s/2,n,c-a,s-.022,I.koyu,1.1,!0,h);for(let u=0;u<o;u++){let d=n/o;Ee(-n/2+u*d+.0015,a,s/2-.02,d-.003,r-a-.03,.02,l,.002,h)}return h},Ur=(Fi==="a"?["#26282a","#EDEBE6","#D9D3C6","#8d8a84","#c8ab85","#44474b"]:Fi==="b"?["#26282a","#8F4A1A","#D9D3C6","#55585c","#A9773F","#101113"]:["#0F4236","#C98A2B","#E6DAC2","#3a2c22","#7a5a3c","#EDE6D6"]).map(i=>Ce(i,{roughness:.75,envMapIntensity:.25})),ih=Qt(33),$o=(i,e,t,n,s=!1,r=.16)=>{let o=0;for(;o<n;){let a=.016+ih()*.024,l=.17+ih()*.09,c=r-ih()*.03,h=Ur[ih()*6|0];if(o+a>n)break;s?Q(i-c/2,e,t+o,c,l,a,h,1):Q(i+o,e,t-c/2,a,l,c,h,1),o+=a+.0015}},pl=(i,e,t,n,s)=>Ee(i,e-.03,t,n,.03,s,I.mese,.003),Rp=(i,e,t,n,s,r)=>Xn([[0,0],[n*.7,0],[n*.92,s*.35],[n,s],[n-.006,s],[n*.86,s*.4],[n*.6,.014],[0,.012]],r,i,e,t),Uh=(i,e,t,n)=>{Xn([[0,0],[.036,0],[.04,.09],[.036,.09],[.033,.01],[0,.01]],n,i,e,t),Ve(new hi(.024,.005,8,20),n,i+.045,e+.047,t)},Ip=(i,e,t,n,s)=>Xn([[0,0],[.05,0],[.085,.07],[.08,.15],[.03,.23],[.026,.29],[.032,.3],[.024,.3],[.02,.24],[0,.2]].map(r=>[r[0]*n,r[1]*n]),s,i,e,t),mS=Ce("#08090a",{roughness:.6,envMapIntensity:.15});zi=-.4;{let i=dn(2.7,.212,0);Q(-1.18,.25,-.2,2.36,.27,.37,I.koyu,1,!1,i);for(let e of[-1.2,1.182])Q(e,.22,-.2,.018,.31,.4,I.mese,1,!0,i);Ee(-1.2,.515,-.2,2.4,.018,.4,I.mese,.003,i),Q(-1.2,.22,-.2,2.4,.018,.4,I.mese,1,!1,i);for(let e=0;e<3;e++)Q(-1.18+e*.7875,.242,.175,.784,.245,.02,I.mese,1.1,!1,i);Q(-.77,.7,-.1,1.54,.88,.028,mS,1,!1,i),Q(-.35,.9,-.2,.7,.4,.11,I.koyu,1,!1,i),Ee(-.45,.533,-.02,.9,.05,.085,I.koyu,.012,i)}$o(1.62,.533,.2,.2);Rp(3.55,.533,.2,.12,.07,I.pas);var Qg=(()=>{let i=document.createElement("canvas");i.width=960,i.height=540;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,360);[[0,"#1b2a4e"],[.45,"#a2466b"],[.8,"#f08a4b"],[1,"#ffd08a"]].forEach(s=>t.addColorStop(...s)),e.fillStyle=t,e.fillRect(0,0,960,540);let n=e.createRadialGradient(620,300,10,620,300,190);return n.addColorStop(0,"#fff3cf"),n.addColorStop(.25,"rgba(255,220,150,.9)"),n.addColorStop(1,"rgba(255,170,90,0)"),e.fillStyle=n,e.fillRect(0,0,960,540),[["#8a3f4d",318,34,.006,1],["#6b2c3c",360,46,.0045,3],["#41192b",415,52,.0036,5],["#1e0d1b",478,40,.005,2]].forEach(([s,r,o,a,l])=>{e.fillStyle=s,e.beginPath(),e.moveTo(0,540);for(let c=0;c<=960;c+=8)e.lineTo(c,r-o*Math.sin(c*a+l)-o*.35*Math.sin(c*a*2.7+l*2));e.lineTo(960,540),e.fill()}),e.fillStyle="#000",e.fillRect(0,0,960,46),e.fillRect(0,494,960,46),new ai(i)})();Qg.colorSpace=St;var Oh=document.createElement("canvas");Oh.width=512;Oh.height=300;{let i=Oh.getContext("2d");i.fillStyle="#0F3D33",i.fillRect(0,0,512,300),i.fillStyle="#FBF5E9",i.fillRect(330,0,182,300),i.fillStyle="#E9A24B",i.beginPath(),i.moveTo(60,190),i.lineTo(165,120),i.lineTo(270,190),i.lineTo(270,250),i.lineTo(60,250),i.fill(),i.fillStyle="#F4EBDC",i.font="700 40px sans-serif",i.fillText("Hane",40,62),i.fillStyle="#1F3A2C";for(let e=0;e<5;e++)i.fillRect(350,40+e*48,e%2?90:130,12)}var e1=new ai(Oh);e1.colorSpace=St;var t1=new Ye({color:"#0a0f12",emissive:"#ffffff",emissiveMap:e1,emissiveIntensity:0,roughness:.2}),Pp=new Ye({emissive:"#ffffff",emissiveMap:Qg,emissiveIntensity:0,color:"#000",roughness:1,envMapIntensity:0});Pp.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=totalEmissiveRadiance+vec3(.0055,.007,.008)*(.55+.9*smoothstep(.25,.95,vEmissiveMapUv.y*.6+vEmissiveMapUv.x*.4));
#include <opaque_fragment>`)};rt(Ve(new Cn(1.5,.845),Pp,2.7,1.13,.142)).castShadow=!1;zi=0;Ee(8,0,7.1,.85,.03,.6,I.ekose,.013);zi=-.4;{let i=Fi==="a"?I.mermer:Fi==="b"?I.siyah:I.fayansA,e=(t,n,s,r,o)=>{Xn([[0,0],[s*.9,0],[s*.9,r-.035],[s-.006,r-.035],[s,r-.03],[s,r-.005],[s-.005,r],[0,r]],o,t,0,n,void 0,64)};e(2.5,2.05,.43,.435,i),e(3.14,2.41,.27,.37,I.koyu)}zi=-.35;{Hi(1.33,.722,5.6,1.84,.03,.9,Fi==="b"?I.mese:I.mermer),Q(1.36,.7,5.63,1.78,.022,.84,I.koyu,1);for(let i of[1.72,2.74])Ee(i,0,5.75,.05,.7,.6,I.koyu,.004)}zi=-.4;Ee(2.4,.437,2.02,.25,.024,.18,Ur[0],.003);Ee(2.415,.461,2.03,.21,.02,.15,Ur[2],.003);Uh(3.07,.372,2.4,I.pas);pl(1.8,1.43,4.46,1.7,.24);$o(1.9,1.43,4.59,.42);$o(2.95,1.43,4.59,.24);zi=-.6;pl(1.4,1.5,4.82,1.6,.22);for(let i=0;i<4;i++)Xn([[0,0],[.06,0],[.105,.016],[.1,.018],[.055,.006],[0,.006]],I.emaye,1.62,1.5+i*.011,4.94);Uh(1.86,1.5,4.94,I.pas);Uh(1.99,1.5,4.93,I.emaye);Rp(2.3,1.5,4.94,.09,.075,I.koyu);Ip(2.85,1.5,4.94,.75,I.ada);zi=-.8;or(.3,5.99,J/2,.84,.6,.86,2);or(.3,7.355,J/2,.87,.6,.86,2);or(1.02,8.12,J,.84,.6,.86,1);or(1.8,8.12,J,.72,.6,.86,2,.08,I.ada,.68);or(2.78,8.12,J,1.24,.6,.86,2);Q(0,0,7.79,.6,.86,.63,I.koyu,1);Q(4.2,0,7.82,.018,2.59,.6,I.ada,1);or(.3,6.665,J/2,.51,.6,.86,1);{let i=dn(3.8,8.12,J),e=(t,n,s)=>Ee(-.398,t,.28,.796,n,.02,s,.002,i);Q(-.4,0,-.3,.8,.08,.53,I.koyu,1,!1,i),Q(-.4,.08,-.3,.8,2.51,.578,I.koyu,1.1,!0,i),e(.08,.55,I.ada),e(1.76,.83,I.ada);for(let[t,n]of[[.64,.62],[1.27,.48]]){e(t,n,I.siyah),Q(-.398,t+n-.13,.3,.796,.012,.004,I.celik,1,!1,i),Q(-.398,t,.3,.796,.03,.004,I.celik,1,!1,i),Ee(-.34,t+n-.175,.325,.68,.018,.018,I.celik,.007,i);for(let s of[-.3,.284])Q(s,t+n-.173,.3,.016,.014,.03,I.celik,1,!1,i)}}Hi(0,.86,5.57,.63,.03,2.85);Hi(.63,.86,7.79,.83,.03,.63);Hi(2.14,.86,7.79,1.26,.03,.63);Hi(1.46,.86,7.79,.68,.03,.15);Hi(1.46,.86,8.27,.68,.03,.15);for(let[i,e,t,n,s,r]of[[1.45,.69,7.93,.7,.012,.35],[1.448,.7,7.93,.012,.16,.35],[2.14,.7,7.93,.012,.16,.35],[1.45,.7,7.928,.7,.16,.012],[1.45,.7,8.27,.7,.16,.012]])Q(i,e,t,n,s,r,I.celik,1);It(1.8,.702,8.1,.035,.035,.004,I.koyu);It(1.8,.89,8.38,.024,.024,.012,I.pirinc);It(1.8,.9,8.38,.012,.012,.28,I.pirinc);{let i=Ve(new hi(.075,.012,12,28,J),I.pirinc,1.8,1.18,8.305);i.rotation.y=J/2}Q(1.812,.95,8.374,.05,.012,.012,I.pirinc);Ee(.06,.889,6.4,.5,.007,.53,I.siyah,.003);for(let[i,e,t]of[[.3,6.55,.095],[.42,6.8,.075],[.18,6.8,.075]]){let n=Ve(new hi(t,.0012,4,48),Ce("#6a6d70"),i,.8965,e);n.rotation.x=J/2}Xn([[0,0],[.1,0],[.108,.01],[.108,.125],[.112,.13],[.1,.136],[.02,.15],[0,.15]],I.pas,.3,.899,6.55);It(.3,1.048,6.55,.012,.016,.022,I.koyu);for(let i of[-1,1])Ee(.285,1,6.55+i*.12-.015,.03,.012,.03,I.pas,.005);Xn([[0,0],[.085,0],[.09,.012],[.075,.16],[.062,.2],[.02,.215],[0,.215]],I.krem,.32,.89,7.2);It(.32,1.103,7.2,.01,.013,.02,I.koyu);{Ve(new hi(.075,.009,10,24,J),I.koyu,.32,1,7.275).rotation.set(0,-J/2,-J/2);let e=Ve(new Ac(.018,.07,14),I.krem,.32,1.03,7.11);e.rotation.x=-.9}Hi(.012,.89,5.57,.012,.56,2.85);Hi(.024,.89,8.396,1.076,.56,.012);Hi(1.1,.89,8.396,1.4,.13,.012);Hi(2.5,.89,8.396,.9,.56,.012);var n1=new Ye({color:"#fff1d8",emissive:"#ffd29a",emissiveIntensity:3});{let i=(t,n,s,r,o,a,l,c,h)=>{let u=dn(t,n,s);Q(-r/2,a,0,r,l-a,c-.022,h===I.gri?h:I.koyu,1,!1,u);for(let d=0;d<o;d++)Ee(-r/2+d*r/o+.002,a,c-.02,r/o-.004,l-a,.02,h,.002,u);return u},e=(t,n)=>rt(Q(-n/2+.02,1.436,.2,n-.04,.012,.02,n1,1,!1,t)).castShadow=!1;e(i(.012,6.98,J/2,2.82,5,1.45,2.03,.33,I.gri),2.8),i(.012,6.995,J/2,2.85,5,2.045,2.59,.4,I.ada),e(i(.725,8.408,J,.75,1,1.45,2.03,.33,I.gri),.7),e(i(2.96,8.408,J,.88,2,1.45,2.03,.33,I.gri),.86),i(1.9,8.408,J,3,5,2.045,2.59,.4,I.ada),Q(0,2.16,4.87,.6,.43,.7,I.koyu,1),Ee(.6,2.16,4.872,.02,.43,.696,I.ada,.002)}var i1={};{let i=dn(.33,5.22,J/2),e=Ce("#eef0ea",{roughness:.3});Q(-.35,1.79,-.31,.7,.36,.6,I.ada,1,!1,i),Q(-.34,.04,-.31,.68,1.72,.05,I.ada,1,!1,i);for(let t of[-.34,.3])Q(t,.04,-.3,.04,1.72,.54,I.ada,1,!1,i);Q(-.34,1.71,-.3,.68,.05,.54,I.ada,1,!1,i),Q(-.34,.04,-.3,.68,.08,.54,I.ada,1,!1,i),Q(-.3,1.16,-.28,.6,.04,.5,e,1,!1,i),Q(-.3,.12,-.262,.6,1.04,.012,e,1,!1,i);for(let t of[-.302,.29])Q(t,.12,-.26,.012,1.04,.48,e,1,!1,i);for(let t of[.38,.65,.92])Q(-.29,t,-.25,.58,.012,.44,Ce("#cfd8d6",{roughness:.2}),1,!1,i);for(let[t,n,s,r,o]of[[-.2,.932,.035,.19,"#f3f0e6"],[-.1,.932,.03,.13,"#b4532a"],[.02,.932,.035,.1,"#d9a441"],[.16,.932,.032,.2,"#35523f"],[-.17,.662,.05,.09,"#c98f55"],[0,.662,.045,.12,"#e5dcc4"],[.17,.662,.04,.15,"#7d3b2a"],[.1,.392,.06,.08,"#d9c9a3"]])It(t,n,.02,s,s,r,Ce(o,{roughness:.4}),i);for(let[t,n,s]of[[-.2,.05,"#a8322a"],[-.11,.09,"#a8322a"],[-.15,-.02,"#7e9a3c"],[-.05,.02,"#a8322a"]])Ve(new ci(.045,16,12),Ce(s,{roughness:.35}),t,.437,n,i);Q(-.26,.14,-.16,.52,.17,.36,Ce("#b9c9c4",{roughness:.2}),1,!1,i);for(let[t,n,s]of[["ust",1.175,.585],["alt",.05,1.115]]){let r=new Nt;if(r.position.set(.34,0,.3),i.add(r),Ee(-.68,n,-.06,.68,s,.06,I.ada,.004,r),Ee(-.669,t==="ust"?1.2:.75,-.008,.014,t==="ust"?.3:.38,.022,I.celik,.005,r),t==="alt")for(let o of[.3,.62])Q(-.6,o,-.105,.54,.05,.047,e,1,!1,r);Lh(r),i1[t]=r}}zi=-.35;Rp(2.2,.752,6.08,.15,.08,Ce("#1C1D1F",{roughness:.5,side:Ct,shadowSide:Ct}));for(let[i,e,t]of[[2.14,6.05,"#b3261e"],[2.24,6.04,"#d08a1c"],[2.2,6.14,"#b3261e"],[2.27,6.12,"#6f8f2e"]])Ve(new ci(.04,18,14),Ce(t,{roughness:.35}),i,.815,e);zi=0;{let i=new Zi;i.moveTo(0,0),i.lineTo(1.565,0),i.lineTo(1.565,-.59),i.lineTo(.65,-.59),i.lineTo(.65,-1.738),i.lineTo(0,-1.738);let e=Ve(new Do(i,{depth:.024,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2}),I.mese,5.535,.725,.014);e.rotation.x=-J/2;for(let t=e.geometry.attributes.uv,n={v:0};n.v<t.count;n.v++)t.setXY(n.v,t.getX(n.v)/1.1,t.getY(n.v)/1.1);Q(5.56,0,1.7,.59,.722,.03,I.koyu,1);for(let t=0;t<3;t++)Ee(6.68,.08+t*.213,.555,.4,.21,.02,I.mese,.002);Q(6.68,.06,.04,.4,.662,.515,I.koyu,1)}or(8.15,4.4,J,2.1,.58,2.4,4,.06,Fi==="a"?I.krem:I.ada);Q(7.1,2.4,4.11,2.1,.012,.58,I.krem);{let i=dn(5.88,.36,J/4);Ee(-.31,.86,-.012,.62,.37,.018,I.siyah,.004,i),Q(-.02,.75,-.045,.04,.2,.02,I.koyu,1,!1,i),Ee(-.11,.751,-.09,.22,.008,.16,I.koyu,.003,i),Ee(-.2,.752,.2,.4,.012,.12,I.krem,.004,i),Ee(.25,.752,.22,.055,.022,.095,I.koyu,.011,i),rt(Ve(new Cn(.6,.35),t1,0,1.045,.0065,i)).castShadow=!1}Ee(5.62,.751,1.2,.21,.014,.29,Ur[1],.003);Ee(5.63,.765,1.22,.19,.004,.25,I.krem,.001);pl(9.58,1.62,3.82,.24,.85);$o(9.7,1.62,3.87,.4,!0);Ip(9.7,1.62,4.5,.7,I.pas);for(let i of[8,8.8])lp(i,.56,.4,.62,.17,.4,I.keten,{n:3.2,b:.5,rx:.75});var gS=[[.27,[2.42,.5],[3.1,.3]],[.65,[2.4,.32],[2.95,.45]],[1.03,[2.7,.55]],[1.41,[2.4,.4],[3.2,.22]]];for(let[i,...e]of gS)for(let[t,n]of e)$o(5.7,i,t,n,!0,.2);{let i=dn(6.588,7.2,-J/2);Ee(-.75,1.6,0,1.5,.11,.022,I.mese,.003,i);for(let r=0;r<6;r++){let o=Ve(new mn(.008,.008,.09,14),I.pirinc,-.62+r*.248,1.655,.065,i);o.rotation.x=J/2;let a=Ve(new mn(.019,.019,.012,20),I.pirinc,-.62+r*.248,1.655,.112,i);a.rotation.x=J/2}let e=(r,o,a)=>{let l=new yt,c=[],h=[],u=[];for(let d=0;d<=o;d++)for(let f=0;f<=r;f++)c.push(...a(f/r*J*2,d/o)),h.push(f/r*5,d/o*5);for(let d=0;d<o;d++)for(let f=0;f<r;f++){let p=d*(r+1)+f;u.push(p,p+r+1,p+1,p+1,p+r+1,p+r+2)}return l.setAttribute("position",new qe(c,3)),l.setAttribute("uv",new qe(h,2)),l.setIndex(u),l.computeVertexNormals(),l},t=(r,o)=>{for(let a=1;a<o.length;a++)if(r<=o[a][0]){let l=(r-o[a-1][0])/(o[a][0]-o[a-1][0]),c=l*l*(3-2*l);return o[a-1][1]+(o[a][1]-o[a-1][1])*c}return o.at(-1)[1]},n=(r,o,a,l)=>{Ve(e(72,40,(h,u)=>{let d=t(u,[[0,.035],[.05,.07],[.17,.175],[.35,.165],[.6,.17],[1,.205]]),f=t(u,[[0,.03],[.12,.05],[.4,.065],[1,.085]]),p=1+(.05+u*.13)*Math.sin(h*7+l+u*1.4)*u+.03*Math.sin(h*13+u*9+l);return[Math.cos(h)*d*p,-u*a+.012*Math.sin(h*5+l)*u,Math.sin(h)*f*p]}),o,r,1.6,.115,i);for(let h of[-1,1])Ve(e(28,30,(u,d)=>{let f=t(d,[[0,.03],[.12,.058],[.5,.05],[1,.042]]),p=1+.035*Math.sin(d*34+Math.cos(u)*2+l)*(d>.25?1:.3);return[h*(.125+t(d,[[0,0],[.2,.045],[1,.075]]))+Math.cos(u)*f*p,-.045-d*a*.78,.02+Math.sin(u)*f*p*.9]}),o,r,1.6,.115,i);let c=Ve(new hi(.055,.022,10,26),o,r,1.585,.115,i);c.rotation.x=J/2-.35,c.scale.y=.75;for(let h=0;h<4;h++)Ve(new ci(.011,10,8),I.siyah,r+.03,1.36-h*.13,.198+h*.006,i)},s=r=>Nr("wool_boucle",r,{duz:1,ek:{side:Ct,envMapIntensity:.15}});n(-.36,s("#27303b"),.88,.4),n(.14,s("#8d6238"),.76,2.1);for(let r=0;r<3;r++){let o=Ve(new hi(.016,.003,6,16),I.pirinc,.62,1.585,.13,i);o.rotation.y=.4,Q(.612+r*.01,1.48+r*.012,.125+r*.006,.008,.085,.012,r?I.emaye:I.pirinc,1,!1,i)}}{let i=dn(6.585,7.2,-J/2),e=1.3,t=.31;for(let y of[-e/2,e/2-.02]){for(let A of[.004,t-.02])Q(y,0,A,.02,.52,.02,I.koyu,1,!1,i);for(let A of[.1,.32])Q(y,A,.02,.02,.016,t-.04,I.koyu,1,!1,i)}for(let y of[.112,.332])Ee(-e/2+.002,y,.006,e-.004,.018,t-.012,I.mese,.003,i);Ee(-e/2-.01,.52,.002,e+.02,.024,t+.006,I.mese,.004,i);let n=(y,A)=>{for(let S=1;S<A.length;S++)if(y<=A[S][0]){let P=(y-A[S-1][0])/(A[S][0]-A[S-1][0]),R=P*P*(3-2*P);return A[S-1][1]+(A[S][1]-A[S-1][1])*R}return A.at(-1)[1]},s=y=>n(y,[[0,.012],[.08,.03],[.3,.033],[.45,.031],[.72,.043],[1,.043]])*Math.sqrt(Math.max(0,1-(Math.max(0,y-.72)/.28)**2)),r=(y,A,S)=>{let P=new yt,R=[],b=[];for(let M=0;M<=A;M++)for(let C=0;C<=y;C++)R.push(...S(C/y,M/A));for(let M=0;M<A;M++)for(let C=0;C<y;C++){let N=M*(y+1)+C;b.push(N,N+1,N+y+1,N+1,N+y+2,N+y+1)}return P.setAttribute("position",new qe(R,3)),P.setAttribute("uv",new qe(new Float32Array(R.length/3*2),2)),P.setIndex(b),P.computeVertexNormals(),P},o=.265,a=y=>r(18,26,(A,S)=>{let P=A*J,R=n(S,[[0,.05],[.06,y?.15:.078],[.3,y?.16:.07],[.42,y?.1:.072],[.62,.055],[.88,.04],[1,.012]]);return[Math.cos(P)*s(S)*(y&&S<.4?1-.12*Math.sin(P):1),.02+Math.pow(Math.sin(P),.7)*R,S*o]}),l=r(48,10,(y,A)=>{let S=y*2,P=S<1,R=(1-Math.cos((P?S:2-S)*J))/2;return[(P?1:-1)*(s(R)+.004)*Math.min(1,A*8,(1-A)*8+0),A<.5?0:.022,R*(o+.008)-.004]}),c=[a(!1),a(!0)],h=new ci(1,18,10),u=new Kt(.038,.004,.006),d=(y,A,S,P,R,b=I.siyah)=>{for(let M of[-1,1]){let C=new Nt;C.position.set(y+M*.052,A,.018),C.rotation.y=M*.05,i.add(C);let N=(O,X)=>{let z=new Xe(O,X);return z.castShadow=z.receiveShadow=!0,C.add(z),il.push(z),z};N(c[+R],S),N(l,P);let k=N(h,b);if(k.scale.set(.024,.007,.042),k.position.set(0,R?.177:.088,.05),k.rotation.x=R?0:.08,!R)for(let O=0;O<4;O++){let X=N(u,P);X.position.set(0,.09-O*.0045,.108+O*.016),X.rotation.x=.3}}},f=(y,A)=>Ce(y,{roughness:.65,side:Ct,...A}),p=f("#efece4"),_=f("#6b3c1f",{roughness:.4}),g=f("#22304a"),m=f("#17181a",{roughness:.35}),v=f("#8b9096"),x=f("#a5561f");d(-.49,.13,m,m,!1),d(-.19,.13,p,p,!1),d(.12,.13,_,m,!0),d(.45,.13,v,p,!1),d(-.45,.35,g,p,!1),d(-.12,.35,_,m,!1),d(.2,.35,x,p,!1),Xn([[0,0],[.07,0],[.09,.03],[.084,.03],[.064,.008],[0,.008]],I.pas,-.42,.544,.16,i),Ee(.2,.544,.07,.24,.03,.17,Ur[1],.004,i)}{let i=dn(9.43,7.55,J/2),e=[];for(let a=0;a<=14;a++){let l=a/14;e.push([.72+.28*Math.pow(l,.55),l*.6])}for(let a=0;a<=5;a++)e.push([1-.02*(1-Math.cos(a/5*J))/1,.6+.012*Math.sin(a/5*J)]);for(let a=0;a<=14;a++){let l=1-a/14;e.push([.68+.28*Math.pow(l,.5),.08+l*.52])}e.push([0,.08]),Xn(e,I.emaye,0,0,0,i,72).scale.set(.82,1,.375);let n=Ve(new Po(1,48),Ce("#5FA3AE",{roughness:.04,envMapIntensity:1.6}),0,.44,0,i);n.scale.set(.76,.335,1),n.rotation.x=-J/2,rt(n),mt.s=n,n.onBeforeRender=()=>{let a=.97*(.68+.28*Math.sqrt(Math.max(0,n.position.y-.08)/.52));n.scale.set(a*.82,a*.375,1)},It(-.7,0,-.24,.04,.04,.01,I.celik,i),It(-.7,0,-.24,.013,.013,.9,I.celik,i),Ee(-.712,.88,-.252,.024,.024,.27,I.celik,.008,i),It(-.7,.85,.005,.011,.011,.03,I.celik,i),Q(-.76,.74,-.246,.12,.012,.012,I.celik,1,!1,i);let s=dn(8.55,6.455,0);ap(8.22,0,6.145,.66,1.1,.16,I.fayans,1.5),Ee(-.34,1.1,-.312,.68,.02,.175,I.mermer,.003,s),Ee(-.11,.9,-.151,.22,.14,.008,I.koyu,.003,s);let r=Xn([[0,.14],[.09,.14],[.15,.2],[.185,.3],[.19,.39],[0,.39]],I.emaye,0,0,.08,s,48);r.scale.z=1.32,Q(-.13,.2,-.15,.26,.19,.16,I.emaye,1,!1,s);let o=Ve(new mn(.19,.192,.022,48),I.emaye,0,.404,.08,s);o.scale.z=1.32}{let i=dn(8.15,8.17,J);Q(-.534,.36,-.24,1.068,.44,.455,I.koyu,1,!1,i);for(let e=0;e<2;e++)Ee(-.5485+e*.55,.35,.215,.547,.42,.02,I.mese,.002,i);Q(-.55,.35,-.24,.018,.45,.47,I.mese,1,!0,i),Q(.532,.35,-.24,.018,.45,.47,I.mese,1,!0,i),Hi(7.58,.8,7.92,1.14,.035,.488),Xn([[0,0],[.15,0],[.185,.03],[.2,.125],[.193,.128],[.175,.04],[.02,.018],[0,.018]],I.emaye,8.15,.836,8.13),It(8.15,.836,8.36,.013,.013,.24,I.pirinc),Ee(8.138,1.066,8.2,.024,.018,.17,I.pirinc,.006),Q(8.163,.95,8.354,.045,.011,.011,I.pirinc)}{let n=new Zi;n.moveTo(-.98/2+.03,-.86/2),n.lineTo(.98/2-.03,-.86/2),n.quadraticCurveTo(.98/2,-.86/2,.98/2,-.86/2+.03),n.lineTo(.98/2,.86/2-.03),n.quadraticCurveTo(.98/2,.86/2,.98/2-.03,.86/2),n.lineTo(-.98/2+.03,.86/2),n.quadraticCurveTo(-.98/2,.86/2,-.98/2,.86/2-.03),n.lineTo(-.98/2,-.86/2+.03),n.quadraticCurveTo(-.98/2,-.86/2,-.98/2+.03,-.86/2);let s=new Za(new Mr(n),{textureWidth:640,textureHeight:560,color:"#c9cfd0",multisample:4});s.position.set(8.15,1.52,8.377),s.rotation.y=J,Ze.add(s),Ee(8.15-.98/2-.006,1.52-.86/2-.006,8.378,.98+.012,.86+.012,.028,I.koyu,.012);let r=0,o=s.onBeforeRender;s.onBeforeRender=(...a)=>{let l=performance.now();vt!=="Banyo"||l-r<12||(r=l,o.apply(s,a))}}{Ee(6.77,.02,7.81,.6,.83,.58,I.emaye,.012);let i=Ve(new hi(.17,.018,16,48),I.koyu,7.07,.42,7.8),e=Ve(new Po(.155,40),I.siyah,7.07,.42,7.806);e.rotation.y=J,mt.mb=new Nt,mt.mb.position.set(7.07,.42,7.8),Ze.add(mt.mb);for(let[t,n]of["#4a4e54","#8d8f90","#22304A","#5b3a2c"].entries()){let s=Ve(new ci(.078,20,14),Ce(n,{roughness:1}),Math.cos(t*1.05-2.9)*.066,Math.sin(t*1.05-2.9)*.066,0,mt.mb);s.scale.set(1.25,.85,.12),rt(s)}Ee(6.79,.735,7.803,.56,.09,.012,I.koyu,.004),Ee(6.75,.85,7.8,.64,.03,.6,I.mese,.003),It(6.9,.88,8.15,.05,.05,.17,I.ada)}pl(6.732,1.5,7.02,.22,.7);for(let[i,e]of[[1.5,I.bej],[1.565,I.ekose],[1.63,I.bej]])Ee(6.75,i,7.07,.19,.062,.3,e,.028);Ip(6.85,1.5,7.55,.6,I.pas);It(7.74,.836,8.16,.032,.034,.13,I.pas);It(7.74,.966,8.16,.006,.006,.04,I.pirinc);Q(7.733,1,8.12,.014,.01,.05,I.pirinc);Ee(8.44,.836,8,.2,.05,.27,I.bej,.022);{It(9.58,0,6.46,.16,.13,.42,I.mese);for(let[t,n,s]of[[-.062,.48,I.bej],[.062,.48,I.ekose]]){let r=Ve(new mn(.058,.058,.25,24),s,9.58+t,n,6.46);r.rotation.x=J/2}}var _S=Ce("#2c211a",{roughness:1}),Vr=(i,e,t,n,s,r=0)=>(Xn([[0,0],[t*.86,0],[t,n],[t-.014,n],[t-.02,n-.04],[0,n-.04]],s,i,r,e),r+n-.04);Vr(-.12,.56,.19,.34,I.emaye);Vr(9.54,4.35,.16,.32,I.pas);Vr(3.785,8.09,.17,.3,I.emaye);Vr(4.98,.4,.19,.34,I.emaye);Vr(13.47,7.96,.19,.34,I.emaye);Vr(-.26,4.33,.15,.28,I.pas);Vr(6.36,8.16,.15,.34,I.koyu);for(let i of[4.12,7.98])Ee(i,-.03,8.85,.5,.42,.5,I.koyu,.006),Q(i+.02,.36,8.87,.46,.02,.46,_S,1);{for(let i=0;i<4;i++)Ee(6.3,.385,8.79+i*.107,1.4,.035,.1,I.ahsap,.004);for(let i of[6.42,7.5])Q(i,-.03,8.81,.08,.41,.38,I.koyu,1)}var yS=(i,e,t)=>{let n=document.createElement("canvas");n.width=512,n.height=Math.round(512*e/i);let s=n.getContext("2d");t(s,512,n.height);let r=new ai(n);return r.colorSpace=St,new Ye({map:r,color:"#b5b0a6",roughness:.9,envMapIntensity:.2})};var vS=(i,e,t,n,s)=>{i.fillStyle=s;for(let r=0;r<4;r++)i.beginPath(),i.moveTo(e,t-n+r*n*.2),i.lineTo(e+n*(.12+r*.06),t-n*.62+r*n*.2),i.lineTo(e-n*(.12+r*.06),t-n*.62+r*n*.2),i.fill()},s1=(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#c98f55"),n.addColorStop(1,"#ecd9ae"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#8b8f86",i.beginPath(),i.moveTo(0,t*.6),i.lineTo(e*.25,t*.25),i.lineTo(e*.45,t*.5),i.lineTo(e*.7,t*.18),i.lineTo(e,t*.58),i.fill(),i.fillStyle="#6f8f97",i.fillRect(0,t*.58,e,t);for(let s=0;s<9;s++)vS(i,e*s/8,t*(.78+s%2*.06),t*(.3+s%3*.1),s%2?"#35523f":"#24402f");i.fillStyle="#1d3428",i.fillRect(0,t*.82,e,t)},r1=(i,e,t)=>{i.fillStyle="#eadfc6",i.fillRect(0,0,e,t),i.strokeStyle=i.fillStyle="#35523f",i.lineWidth=5,i.beginPath(),i.moveTo(e*.5,t*.92),i.quadraticCurveTo(e*.44,t*.5,e*.52,t*.12),i.stroke();for(let n=0;n<9;n++)for(let s of[-1,1])i.save(),i.translate(e*(.49+.01*Math.sin(n)),t*(.8-n*.075)),i.rotate(s*(1.05-n*.04)),i.beginPath(),i.ellipse(0,-e*.13,e*.045,e*(.14-n*.006),0,0,7),i.fill(),i.restore()},Fh=(i,e,t,n,s,r,o)=>{let a=dn(i+Math.sin(n)*.012,t+Math.cos(n)*.012,n),l=.014,c=.05;Q(-s/2-c,e-r/2-c,0,s+2*c,r+2*c,.012,I.emaye,1,!1,a);for(let u of[-r/2-c-l,r/2+c])Q(-s/2-c-l,e+u,0,s+2*c+2*l,l,.026,I.koyu,1,!1,a);for(let u of[-s/2-c-l,s/2+c])Q(u,e-r/2-c,0,l,r+2*c,.026,I.koyu,1,!0,a);let h=rt(Ve(new Cn(s,r),yS(s,r,o),0,e,.017,a));h.castShadow=!1};Fh(4.332,1.6,7.5,J/2,.42,.56,r1);or(10.24,7.05,J/2,1.9,.58,2.4,3,.06,Fi==="a"?I.krem:I.ada);Q(9.95,2.4,6.1,.58,.012,1.9,I.krem);{Ee(11.3,.725,7.82,1.5,.028,.58,I.mese,.004);for(let i of[11.34,12.72])for(let e of[7.86,8.34])Q(i,0,e,.04,.725,.04,I.koyu,1);Q(11.34,.66,8.34,1.42,.05,.03,I.koyu,1),Ee(11.86,.754,7.96,.34,.014,.24,I.celik,.005);{let i=dn(12.03,8.21,J);Ee(-.17,.758,0,.34,.22,.01,I.celik,.004,i),Q(-.16,.768,.008,.32,.2,.006,I.siyah,1,!1,i),i.rotation.x=0}Ee(12.4,.754,7.95,.2,.02,.27,Ur[1],.003),Ee(12.41,.774,7.97,.18,.016,.23,Ur[2],.003),Uh(11.5,.754,8.1,I.pas)}Fh(12.02,1.62,4,0,.46,.62,r1);Fh(12.92,1.62,4,0,.46,.62,s1);pl(13.24,1.02,4,.58,.22);$o(13.28,1.02,4.11,.4);Fh(8.3,1.6,4.82,0,.8,.52,s1);var Ag=[["B07JW72ZQ8",2.3,0,3.5,J,1.02],["B07J2R9Y7F",.31,0,2.2,J/2,1,"#7d8186"],["B07J2R9Y7F",4.36,0,2.45,-J/2,1,"#7d8186"],["B07B4ZQXKT",2.3,.002,1.98,0,[1.5,1,1.5]],...[1.31,1.9,2.49].flatMap((i,e)=>[["B07B7B244W",i,0,5.4,.03*e,.92],["B07B7B244W",i,0,6.7,J-.04*e,.92]]),["B073755HVS",.64,0,3.02,-2.68,1],["B073P1CJGC",5.374,1.55,1.5,-J/2,1.15,,"orta"],["B074VMBGCR",2.92,.44,3.42,J-.25,.92],["B073P1CJGC",4.166,1.62,6.4,-J/2,.85,,"orta"],["B075QFCHM9",8.4,0,1.08,0,.9],["B075X3WD5T",7.32,0,.24,0,.78],["B075X3WD5T",9.448,0,.24,0,[.76,.78,.78]],["B0825F3GC7",7.32,.452,.2,0,.8],["B0825F3GC7",9.448,.452,.2,0,.8],["B073P1CJGC",8.4,1.78,.035,0,1.25,,"orta"],["B07HSLTLGP",5.73,0,2.95,J/2,1,Fi==="a"?"#d9c4a6":"#80604c"],["B07BZNXCWX",6.55,0,1.05,-2.37,.95],["B07HSF58DN",8.2,.002,2.92,0,[.78,1,.56]],["B074VMBGCR",8.4,.47,.66,0,.85],["B075QFCHM9",12.47,0,5.08,0,[.78,.9,.9]],["B075X3WD5T",11.47,0,4.24,0,.78],["B07BZNXCWX",12.03,0,7.5,0,.92],["B07HSF58DN",12.35,.002,6.45,0,[.8,1,.6]],["B07DBB1S8N",4.51,0,7.5,J/2,[.84,1,.95]],["B07HSF58DN",5.5,.002,6.25,J/2,[.62,1,.45]],["pachira_aquatica_01",-.12,.3,.56,.4,.95,,"d"],["pachira_aquatica_01",9.54,.28,4.35,2,.6,,"d"],["calathea_orbifolia_01",3.785,.26,8.09,.5,1.25,,"a"],["calathea_orbifolia_01",-.26,.24,4.33,1,1.2,,"a"],["pachira_aquatica_01",4.98,.3,.4,1.2,.85,,"d"],["pachira_aquatica_01",13.47,.3,7.96,3,.74,,"d"],["calathea_orbifolia_01",6.36,.3,8.16,2,.85,,"a"],["potted_plant_04",2.9,1.43,4.59,0,.9],["potted_plant_04",1.7,.89,8.25,0,1],["shrub_02",4.4,.37,9.16,1,.42,,"c"],["shrub_02",4.32,.37,9.16,3,.42,,"a"],["shrub_02",8.23,.37,9.19,2.2,.42,,"c"],["shrub_02",8.28,.37,9.05,4,.4,,"a"]],tp={},np=new sn,sh=new E,xS=Promise.all([...new Set(Ag.map(i=>i[0]))].map(i=>j2(i).then(e=>{e&&(tp[i]=e)}))).then(()=>{let i=new Map;for(let[e,t,n,s,r=0,o=1,a,l="alt"]of Ag){if(!tp[e])continue;let c=tp[e].clone(),h=l.length===1;if(h)for(let d of[...c.children])d.name.endsWith("_"+l)?d.position.set(0,0,0):c.remove(d);Array.isArray(o)?c.scale.set(...o):c.scale.setScalar(o),c.rotation.y=r,c.updateMatrixWorld(!0),np.setFromObject(c).getCenter(sh),c.position.set(t-sh.x,n-(l==="alt"?np.min.y:l==="ust"?np.max.y:sh.y),s-sh.z),h&&c.position.set(t,n,s);let u=!/^(B073755HVS|B0825F3GC7|B07B4ZQXKT|B07HSF58DN)$/.test(e);c.traverse(d=>{if(!d.isMesh)return;d.castShadow=u,d.receiveShadow=!0;let f=d.material.uuid+(a||"");if(!i.has(f)){let p=d.material.clone();p.envMapIntensity=.45,p.transparent&&(p.forceSinglePass=!0),a&&p.color.set(a),i.set(f,p)}d.material=i.get(f)}),Ze.add(c),e==="B075QFCHM9"&&MS(c,t-8.4,s-1.08)}}),MS=(i,e,t)=>{i.updateMatrixWorld(!0);let n=7.5+e,s=9.3+e,r=1.3+t,o=1.86+t,a=60,l=12,c=[],h=new Fa,u=new E(0,-1,0),d=new Cn(1,1,a,l),f=d.attributes.position,p=d.attributes.uv;for(let M=0;M<=a;M++)h.set(new E(n+(s-n)*M/a,2,(r+o)/2),u),c.push(h.intersectObject(i,!0)[0]?.point.y??0);let _=Math.max(...c),g=c.map((M,C)=>M>_-.05?C:-1).filter(M=>M>=0),m=g[0],v=g.at(-1),x=n+(s-n)*m/a-.012,y=n+(s-n)*v/a+.012,A=y-x,S=.2,P=A+2*S;for(let M=0;M<f.count;M++){let C=M%(a+1),N=M/(a+1)|0,k=C/a*P,O=r+(o-r)*N/l+.012*Math.sin(k*5+N*.3),X,z,ne=.035,H=_+.012+.004*Math.sin(k*17+N*1.1);if(k<S)X=x-.006*Math.sin(N*1.7),z=H-(S-k);else if(k>S+A)X=y+.006*Math.sin(N*1.3+1),z=H-(k-S-A);else{X=x+k-S;let $=Math.min(k-S,S+A-k);z=H-($<ne?ne-Math.sqrt(ne*ne-(ne-$)**2):0)}f.setXYZ(M,X,z,O),p.setXY(M,k/.25,(O-r)/.25)}d.computeVertexNormals();let R=I.ekose.clone();R.side=Ct;let b=new Xe(d,R);b.castShadow=b.receiveShadow=!0,Ze.add(b)},Qa=rr.araba,bS=(async()=>{if(!(typeof EVSIZ<"u"))try{await new Promise((s,r)=>{let o=document.createElement("script");o.src=hh+"varlik/tesla.js",o.onload=s,o.onerror=()=>r(Error("dosya yok")),document.head.append(o)});let i=Wg,e=(s,r)=>new bn({color:s,roughness:.32,metalness:.25,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1,...r}),t={govde:e("#c3c7c9"),koyu:Ce("#0b0c0e",{roughness:.45,envMapIntensity:.7}),cam:new bn({color:"#07090b",roughness:.04,metalness:.1,envMapIntensity:1.5,transparent:!0,opacity:.62,depthWrite:!1}),farcam:new bn({color:"#dfe6ea",roughness:.05,envMapIntensity:1.3,transparent:!0,opacity:.1,depthWrite:!1}),far:new Ye({color:"#f4f8fb",emissive:"#eaf3ff",emissiveIntensity:1.6,roughness:.2}),stop:new Ye({color:"#7a0705",emissive:"#e00800",emissiveIntensity:.75,roughness:.25}),ayna:Ce("#cfd6da",{metalness:1,roughness:.04,envMapIntensity:1.4}),plaka:Ce("#eef0ee",{roughness:.5}),jant:Ce("#9da2a7",{metalness:.85,roughness:.26,envMapIntensity:1.2}),yazi:Ce("#3a3d41",{metalness:.8,roughness:.25,envMapIntensity:1.1}),disk:Ce("#6f7377",{metalness:.7,roughness:.4}),lastik:Ce("#121314",{roughness:.94,envMapIntensity:.2}),ic:Ce("#26282b",{roughness:.75,envMapIntensity:.45})},n=new Nt;await Promise.all(Object.entries(window.TESLA).map(([s,r])=>new Promise((o,a)=>i.parse(Uint8Array.from(atob(r),l=>l.charCodeAt(0)).buffer,l=>{let c=new Xe(l,t[s]),h=/cam$/.test(s);c.castShadow=!/^(farcam|far|stop|ic|disk)$/.test(s),c.receiveShadow=!h,s==="govde"&&(c.material.side=Ct),h&&Vi.push(c),n.add(c),o()},a)))),delete window.TESLA,n.position.set(Qa[0]+Qa[2]/2,-.04,Qa[1]+Qa[3]/2),Ze.add(n)}catch(i){console.warn("araba atland\u0131",i.message),Pr.add("araba")}})(),Xo=new Dc("#8fa9c9","#4a3524",.35),hn=new No("#a9c1e8",.7);hn.position.set(17,18,13);hn.target.position.copy(Oi);hn.castShadow=!0;hn.shadow.mapSize.set(3072,3072);Object.assign(hn.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:2,far:55});hn.shadow.bias=-5e-4;hn.shadow.normalBias=.03;hn.shadow.radius=4;Ze.add(Xo,hn,hn.target);var Ui=[],dp=[],Bh=(i,e,t,n,s,r)=>{let o={intensity:0,color:new ue(i),position:new E(e,t,n),distance:s,castShadow:!1,oda:r};return dp.push(o),o},Mi=(i,e,t,n,s,r,o,a={})=>{let l=a.golge===!1?Bh(a.c||"#ffd9b3",t,n,s,a.m||8,e):new Ki(a.c||"#ffd9b3",r,a.m||8,1.6);l.isLight&&(l.position.set(t,n,s),l.castShadow=!0,l.shadow.mapSize.set(512,512),l.shadow.bias=-.004,l.shadow.normalBias=.018,l.shadow.radius=5,l.shadow.camera.near=.1,Ze.add(l));let c={tur:"lamba",ad:i,oda:e==="Veranda"?"Antre":e,dis:e==="Veranda",l,tam:r,ek:a.ek||[],vur2:a.vur2,amp:o,p:1,acik:!0,hal:[!0,!1],vur:new Mn(new E(t,a.vy??n,s),a.r||.26)};Ui.push(c),lt.push(c)},Dp=()=>new Ye({color:"#efe2cf",emissive:"#ffc488",emissiveIntensity:1,roughness:1,side:Ct}),Lp=(i,e,t,n=.035)=>{let s=new Ye({color:"#fff1d8",emissive:"#ffc27a",emissiveIntensity:3}),r=rt(Ve(new ci(n,16,12),s,i,e,t));return r.castShadow=!1,s},o1=(i,e,t,n)=>{let s=Dp();s.color.set("#fff6ea");let r=rt(Ve(new ci(n,32,24),s,i,e,t));return r.castShadow=!1,s},zh=(i,e,t)=>{rt(It(i,Vt-.05,e,t,t,.05,I.koyu,Kn));let n=Dp(),s=rt(Ve(new mn(t-.012,t-.02,.035,48),n,i,Vt-.066,e,Kn));return s.castShadow=!1,n};{let i=Dp(),e=rt(Ve(new mn(.256,.256,.36,48,1,!0),i,.431,1.64,2.601));e.castShadow=!1,Mi("Lambader","Salon",.44,1.62,2.62,15,[i],{r:.3})}{let t=[...Array(19)].map((r,o)=>{let a=o/18*J/2;return[.21*Math.sin(a)+.004,.18*Math.cos(a)]}),n=rt(Xn(t,Ce("#1C1D1F",{roughness:.35,metalness:.3,side:en,envMapIntensity:.8}),1.9,1.8,6.05)),s=rt(Xn(t,Ce("#e8d9bd",{roughness:.6,emissive:"#ffb866",emissiveIntensity:.12}),1.9,1.8,6.05));n.castShadow=!0,s.castShadow=!1,It(1.9,1.975,6.05,.032,.032,.05,I.koyu),It(1.9,2.02,6.05,.004,.004,Vt-2.02,I.koyu),It(1.9,Vt-.025,6.05,.055,.055,.025,I.koyu),Mi("Masa lambas\u0131","Mutfak",1.9,1.82,6.05,15,[Lp(1.9,1.87,6.05,.04),n1],{r:.3,ek:[[-.42,7],[2,8.02]].map(([r,o])=>({l:Bh("#ffd29a",r,1.36,o,2.6,"Mutfak"),tam:1.5}))})}Mi("Sol gece lambas\u0131","Oda",7.32,.78,.25,5.4,[o1(7.32,.775,.25,.083)],{r:.2});Mi("Sa\u011F gece lambas\u0131","Oda",9.448,.78,.25,5.4,[o1(9.448,.775,.25,.083)],{r:.2});Mi("Antre lambas\u0131","Antre",5.46,2.42,6.2,8,[zh(5.46,6.2,.2)],{r:.3});Mi("Banyo lambas\u0131","Banyo",8.2,2.42,7.25,9,[zh(8.2,7.25,.2)],{vy:2.45,r:.26});{Q(7.75,2,8.36,.8,.022,.05,I.koyu,1);let i=new Ye({color:"#fff1d8",emissive:"#ffd9a8",emissiveIntensity:3}),e=rt(Ve(new Kt(.78,.008,.036),i,8.15,1.996,8.385-.012));e.castShadow=!1,Mi("Ayna \u0131\u015F\u0131\u011F\u0131","Banyo",8.15,1.94,8.2,2.4,[i],{golge:!1,m:3,r:.16})}{Ee(6.31,1.8,8.785,.1,.2,.07,I.koyu,.004);let i=Lp(6.36,1.79,8.82,.026);Mi("Veranda lambas\u0131","Veranda",6.36,1.75,9.05,9,[i],{golge:!1,m:5})}{It(6.95,.751,.2,.07,.07,.012,I.koyu),It(6.95,.76,.2,.006,.006,.36,I.koyu),Ee(6.66,1.11,.185,.31,.012,.03,I.koyu,.004);let i=new Ye({color:"#fff1d8",emissive:"#ffd9a8",emissiveIntensity:3}),e=rt(Ve(new Kt(.2,.004,.02),i,6.78,1.108,.2));e.castShadow=!1,Mi("\xC7al\u0131\u015Fma lambas\u0131","Oda",6.76,1.06,.24,1.8,[i],{golge:!1,m:2,r:.2})}Mi("Tavan lambas\u0131","Oda2",12,2.42,6.4,10,[zh(12,6.4,.22)],{r:.3});Mi("Koridor lambas\u0131","Antre",8.3,2.3,5.42,6,[zh(8.3,5.42,.15)],{golge:!1,m:4.5,r:.3});{Ee(13.42,1.86,8.755,.1,.22,.07,I.koyu,.004);let i=Lp(13.47,1.85,8.79,.026),e=Bh("#ffd9b3",13.47,1.8,9.15,8,"Bahce");Mi("Bah\xE7e \u0131\u015F\u0131klar\u0131","Bahce",4.74,.35,12.2,7,[Li.amp,i],{golge:!1,m:6,r:.3,vy:.1,ek:[{l:e,tam:6}],vur2:new Mn(new E(13.47,1.8,8.85),.3)})}var Fn=(i,e,t,n,s,r)=>{let o={tur:i,ad:e,oda:t,acik:!1,k:0,vur:new Mn(new E(...n),s),...r};return lt.push(o),o},Jo=(i,e,t,n,s)=>Bh(i,e,t,n,s,xi.find(r=>e>r.r[0]&&e<r.r[0]+r.r[2]&&n>r.r[1]&&n<r.r[1]+r.r[3])?.ad),SS=[0,1,2].map(()=>{let i=new Ki("#fff",0,3,1.6);return Ze.add(i),i}),TS=()=>{let i=e=>e.intensity*(je==="ic"&&e.oda===vt?100:1);dp.sort((e,t)=>i(t)-i(e)),SS.forEach((e,t)=>{let n=dp[t];e.position.copy(n.position),e.color.copy(n.color),e.distance=n.distance,e.intensity=n.intensity})},lh=new At({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},p:{value:.6}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float t,p;void main(){float n=sin(v.x*25.+sin(v.y*9.+t*16.)*1.5)*.5+.5,m=sin(v.y*34.+t*38.+v.x*12.)*.5+.5;gl_FragColor=vec4(mix(vec3(.5,.66,.72),vec3(1.),n*.55+m*.25)*p,.34+.4*n);}"}),wS=new Gt({color:"#dfeef2",transparent:!0,opacity:.35,depthWrite:!1}),kp=(i,e,t,n)=>{let s=new Nt;s.position.set(i,t,e);let r=new Xe(new mn(.009,.013,1,14,1,!0),lh),o=[0,1,2].map(()=>{let l=new Xe(new Na(.8,1,28).rotateX(-J/2),wS.clone());return s.add(l),l});s.add(r),Ze.add(s),Vi.push(s);let a=n;return{alt:l=>a=l,ciz:(l,c)=>{s.visible=l>.02;let h=(t-a)*Math.min(1,l*1.4);r.scale.set(.5+l*.5,h,.5+l*.5),r.position.y=-h/2,o.forEach((u,d)=>{let f=(c*1.6+d/3)%1;u.position.y=a-t+.004,u.scale.setScalar(.012+f*.07),u.material.opacity=(1-f)*.4*l})}}},a1=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new ai(i)})(),l1=(i,e,t)=>{let n=[...Array(8)].map(()=>{let s=new Aa(new Ro({map:a1,transparent:!0,depthWrite:!1,opacity:0,color:"#c9c2b6"}));return Ze.add(s),Vi.push(s),s});return(s,r)=>n.forEach((o,a)=>{let l=(r*.35+a/8)%1;o.visible=s>.02,o.position.set(i+Math.sin(r+a*2)*.03*l,e+l*.42,t+Math.cos(r*.8+a)*.03*l),o.scale.setScalar(.05+l*.16),o.material.opacity=Math.sin(l*J)*.3*s})},AS=Jo("#a9c4c9",2.3,1.05,.55,4);Fn("tv","Televizyon","Salon",[2.3,1.05,.2],.5,{not:i=>i.acik?"Film oynuyor":"",ciz(i){Pp.emissiveIntensity=i.k*.9,AS.intensity=i.k*2}});for(let[i,e]of[["Salon",[-.7,1.6,2.05]],["Mutfak",[1,1.7,8.4]],["Oda",[9.72,1.6,1.9]],["Oda2",[13.74,1.6,6.15]],["Banyo",[9.35,1.75,8.4]]]){let t=Cp.filter(n=>n.oda===i);Fn("panjur","Panjurlar",i,e,.42,{acik:!0,k:1,hiz:2.2,ciz(n){let s=n.k>.998?1:n.k<.002?0:n.k;for(let r of t)r.ciz(s)}})}{let i=kp(1,8.23,1.18,.71);Fn("musluk","Musluk","Mutfak",[1,1.1,8.28],.2,{not:e=>e.acik?"Su ak\u0131yor":"",ciz(e,t){i.ciz(e.k,t)}})}{let i=new Ye({color:"#2a1510",emissive:"#ff3b0a",emissiveIntensity:0}),e=rt(Ve(new mn(.115,.115,.006,40),i,-.5,.9,6.55)),t=l1(-.5,1.05,6.55);e.castShadow=!1;let n=Jo("#ff6a2a",-.5,.95,6.78,.9);Fn("ocak","Ocak","Mutfak",[-.47,.9,6.6],.25,{hiz:1.5,not:s=>s.acik?"Yemek pi\u015Fiyor":"",ciz(s,r){i.emissiveIntensity=s.k*2.6,e.visible=s.k>.02,n.intensity=s.k*.7,t(s.k*s.k,r)}})}{let i=l1(-.44,1.18,7.2);Fn("isitici","Su \u0131s\u0131t\u0131c\u0131s\u0131","Mutfak",[-.48,1.05,7.2],.2,{hiz:.6,not:e=>e.acik?"Kaynat\u0131yor":"",ciz(e,t,n){i(e.k*e.k,t),e.acik&&(e.sure=(e.sure||0)+n)>14&&(e.acik=!1,e.sure=0,ar(METIN.suKaynadi),Wt()),e.acik||(e.sure=0)}})}{let i=Jo("#fff1da",-.38,.95,5.22,1.5);Fn("buz","Buzdolab\u0131 kapa\u011F\u0131","Mutfak",[-.12,.95,5.25],.36,{hiz:4,not:e=>e.acik?"A\xE7\u0131k kald\u0131":"Kapal\u0131",ciz(e){i1.alt.rotation.y=1.55*e.k,i.intensity=e.k*.9}})}{let i=kp(8.15,8.21,1.07,.87);Fn("musluk","Lavabo muslu\u011Fu","Banyo",[8.15,1.03,8.22],.2,{not:e=>e.acik?"Su ak\u0131yor":"",ciz(e,t){i.ciz(e.k,t)}})}{let i=kp(9.435,8.25,.85,.1);mt.dolu=.12,Fn("kuvet","K\xFCvet muslu\u011Fu","Banyo",[9.3,.8,8.1],.24,{not:e=>e.acik?`Doluyor, %${Math.round(mt.dolu*100)}`:mt.bosal?"Bo\u015Fal\u0131yor":mt.dolu>.95?"Dolu, kapat\u0131nca bo\u015Fal\u0131r":"",bas(e){!e.acik&&mt.dolu>.95?mt.bosal=!0:(e.acik=!e.acik,mt.bosal=!1)},ciz(e,t,n){e.acik?(mt.dolu=Math.min(1,mt.dolu+n/14),mt.dolu>=1&&(e.acik=!1,ar(METIN.kuvetDoldu),Wt())):mt.bosal&&(mt.dolu=Math.max(0,mt.dolu-n/7),mt.dolu||(mt.bosal=!1,Wt()));let s=.1+mt.dolu*.38;mt.s.position.y=s+(e.k>.1?Math.sin(t*7)*.002:0),mt.s.visible=mt.dolu>.01,i.alt(s),i.ciz(e.k,t)}})}Fn("camasir","\xC7ama\u015F\u0131r makinesi","Banyo",[7.07,.5,7.85],.32,{hiz:1.2,not:i=>i.acik?"Y\u0131k\u0131yor":"",ciz(i,e,t){mt.mb.rotation.z+=t*7*i.k*(Math.sin(e*.5)>-.2?1:-1)}});{let i=Jo("#9fc3b2",6.15,1.05,.62,1.6);Fn("pc","Bilgisayar","Oda",[5.9,1.04,.38],.3,{not:()=>"",ciz(e){t1.emissiveIntensity=e.k*.85,i.intensity=e.k*.7}})}var Er,yh;{let i=new Ye({color:"#111",emissive:"#5bd08a",emissiveIntensity:1.6}),e=Fr.find(r=>r.dis).g,t=rt(Ve(new ci(.012,12,8),i,5.755,1.26,8.534));t.castShadow=!1;for(let r of[rt(Ee(5.71,1.14,8.535,.09,.17,.028,I.siyah,.012)),t])e.attach(r);let n=new ue("#5bd08a"),s=new ue("#ff7a3c");Er=Fn("kilit","Kap\u0131 kilidi","Antre",[5.755,1.3,8.52],.2,{acik:!0,k:1,bas(r){yh.acik?(yh.acik=!1,r.acik=!0):r.acik=!r.acik},not:r=>r.acik?"Kilitli":"Kilit a\xE7\u0131k",ciz(r){i.emissive.lerpColors(s,n,r.k)}})}var Qo=(i,e,t,n,s,r,o)=>{let a=dn(e,t,n),l=Ce("#E6E4DE",{roughness:.35,envMapIntensity:.6,emissive:"#ff4a12",emissiveIntensity:0}),c=0;Ee(-s/2,.1,-.035,s,r,.022,l,.006,a),Ee(-s/2,.1,.018,s,r,.022,l,.006,a),Q(-s/2+.02,.1+r-.012,-.015,s-.04,.006,.035,I.koyu,1,!1,a);for(let h of[-1,1])Q(h*(s/2-.08)-.012,0,-.012,.024,.12,.024,l,1,!1,a);Fn("isi","Is\u0131tma",i,[e,.45,t],.32,{hedef:o,simdi:o-.6,acik:!0,hiz:.8,bas(h){h.hedef>17?(h.eski=h.hedef,h.hedef=17):h.hedef=h.eski||21},ciz(h,u,d){h.acik=h.hedef>17,h.simdi+=Math.sign(h.hedef-h.simdi)*Math.min(Math.abs(h.hedef-h.simdi),d*.06),l.emissiveIntensity=In(l.emissiveIntensity,Math.max(0,h.hedef-17)*.006,1.5,d)}})};Qo("Salon",-.705,2.05,J/2,1.05,.2,21);Qo("Mutfak",4.11,7.2,-J/2,.68,.62,20);Qo("Oda",9.725,1.9,-J/2,1.05,.2,20);Qo("Banyo",6.815,7.37,J/2,.6,.95,22);Qo("Oda2",13.745,6.15,-J/2,1.05,.2,18);Qo("Antre",4.41,6.3,J/2,.68,.62,19);var rh=[12.1,.93,9.98];{Ee(13.32-.13,.95,8.79-.03,.26,.4,.11,I.siyah,.03);let t=new Ye({color:"#0c1a14",emissive:"#3fd08a",emissiveIntensity:0});rt(Q(13.32-.08,1.24,8.79+.081,.16,.02,.004,t,1)).castShadow=!1;let n=new Pa([[13.32,.98,8.79+.06],[13.32-.01,.5,8.79+.17],[13.32-.12,.03,8.79+.42],[13.32-.42,0,8.79+.72],[12.62,.12,9.72],[12.42,.6,9.86],[rh[0]+.13,rh[1]-.01,rh[2]]].map(a=>new E(...a))),s=rt(Ve(new Ec(n,48,.016,10),Ce("#15181a",{roughness:.6}),0,0,0)),r=Lh((()=>{let a=new Nt;a.position.set(...rh),Ze.add(a);let l=Ve(new mn(.026,.022,.15,20),I.siyah,.07,0,0,a);l.rotation.z=J/2;let c=rt(Ve(new hi(.027,.004,8,24),t,.004,0,0,a));return c.rotation.y=J/2,a})()),o=Jo("#4fe0a0",13.32,1.2,8.79+.35,2.2);Fn("sarj","Ara\xE7 \u015Farj\u0131","Bahce",[13.32,1.18,8.79+.1],.32,{pil:62,acik:!0,not:()=>"",ciz(a,l,c){a.acik&&(a.pil=Math.min(100,a.pil+c*.05),a.pil>=100&&(a.acik=!1,ar(METIN.sarjDoldu),Wt())),s.visible=r.visible=a.k>.5;let h=a.k*(.75+.25*Math.sin(l*2.4));t.emissiveIntensity=h*3,o.intensity=h*1.6}})}var el=new Ki("#ffb877",0,6,1.4);Ze.add(el);for(let i of Fr){let e=(i.acikA-i.kapaliA+3*J)%(2*J)-J,t=i.dis?"D\u0131\u015F kap\u0131":{Salon:"Salon kap\u0131s\u0131",Mutfak:"Mutfak kap\u0131s\u0131",Oda:"Oda 1 kap\u0131s\u0131",Oda2:"Oda 2 kap\u0131s\u0131",Banyo:"Banyo kap\u0131s\u0131"}[i.oda],n=-1;i.g.rotation.y=i.kapaliA,i.g.updateMatrixWorld(!0);let s=(i.dis?[i.kol,Er.vur.center.toArray()]:[i.kol]).map(r=>i.g.worldToLocal(new E(...r)));i.c=Fn("kapi",t,i.oda,i.kol,.3,{acik:!i.dis,k:+!i.dis,hiz:4,oda2:i.dis?"Bahce":"Antre",disK:i.dis,ciz(r){if(i.g.rotation.y=i.kapaliA+e*r.k,i.g.updateMatrixWorld(!0),[r,Er].slice(0,s.length).forEach((o,a)=>i.g.localToWorld(o.vur.center.copy(s[a]))),Math.abs(r.k-n)>.06||r.k!==n&&Math.abs(r.k-r.acik)<.004){n=r.k;for(let o of Ui)o.l.castShadow&&o.l.shadow&&(o.oda===r.oda||o.oda===r.oda2)&&(o.l.shadow.needsUpdate=!0)}},...i.dis&&{bas(r){r.acik?(r.acik=!1,r.kilitli&&(Er.acik=!0)):(r.kilitli=Er.acik,Er.acik=!1,r.acik=!0)}}}),i.dis&&(yh=i.c)}lt.find(i=>i.ad==="Veranda lambas\u0131").oda2="Bahce";{let[i,e]=vn,t=[...Array(12)].map(()=>{let s=new Aa(new Ro({map:a1,transparent:!0,depthWrite:!1,opacity:0,color:"#e8eef0"}));return Ze.add(s),Vi.push(s),s}),n=Jo("#5fe0ff",i,1.05+Ji,e,3.6);Fn("jakuzi","Jakuzi","Bahce",[i,.95+Ji,e],.95,{hiz:1.4,ciz(s,r){let o=+Ut;Di.isik.emissiveIntensity=.4+s.k*(o?1:2.6),Di.su.emissiveIntensity=(o?.18:.1)+s.k*(o?.14:.6),n.intensity=s.k*(o?.3:2.4),Di.suD.offset.set(r*.012,Math.sin(r*.3)*.03),Di.kopuk.forEach(({t:a,m:l,n:c},h)=>{c.visible=s.k>.02,a.rotation=(h?-.5:.32)*r,a.offset.set(Math.sin(r*(1.3+h*.4))*.05,Math.cos(r*(1.1+h*.5))*.05),l.opacity=s.k*(.95-.2*h)}),t.forEach((a,l)=>{let c=(r*.16+l/12)%1,h=l*2.4;a.visible=s.k>.02,a.position.set(i+Math.cos(h)*.55+Math.sin(r*.6+l)*.1*c,.72+Ji+c*1.15,e+Math.sin(h)*.55),a.scale.setScalar(.35+c*.75),a.material.opacity=Math.sin(c*J)*.2*s.k})}})}var al=.05,Gn=316,Eg=372,c1=-1.3,h1=-.5,vh=(i,e)=>Math.floor((e-h1)/al)*Gn+Math.floor((i-c1)/al),ll=i=>[c1+(i%Gn+.5)*al,h1+(Math.floor(i/Gn)+.5)*al],qo=(i,e,t)=>e>i[0]&&e<i[0]+i[2]&&t>i[1]&&t<i[1]+i[3],xh=rr.es.filter(i=>!/^(raf|tab|hali)$/.test(i[0])).map(i=>[...i.slice(1,5),i[0]]);xh.push([.1,2.85,.3,.3,"lamb"],[-.8,1.5,.16,1.1,"p"],[4.04,6.85,.16,.7,"p"],[6.72,7.02,.2,.7,"p"],[13.68,5.6,.16,1.1,"p"],[...Qa,"araba"],[13.1,8.76,.42,.2,"sarj"],[12.3,9.6,.95,.45,"kablo"],[vn[0]-1.16,vn[1]-1.16,2.32,2.32,"jakuzi"],...[-1,1].flatMap(i=>[-1,1].map(e=>[vn[0]+i*(Pn+.06)-.05,vn[1]+e*(Pn+.06)-.05,.1,.1,"direk"])),[2.4,10.55,1.5,1.8,"sezlong"],[-1.14,12.72,3.24,.66,"cit"],[2.34,17.54,.12,.12,"direk"],[-1.14,8.9,.12,3.6,"perde"],[4.32,5.95,.15,.7,"p"],[9.41,6.29,.34,.34,"tabure"]);for(let i of Wn)if(i.k==="kapi"){if(i.q-i.p>.2){xh.push([i.a,(i.p+i.q)/2-i.w,.09,i.w]);continue}let t=i.m==="a"?i.a:i.a+i.w-.05,n=i.t>0?i.q:i.p-i.w;xh.push(i.o==="h"?[t,n,.05,i.w]:[n,t,i.w,.05])}var ES=(i,e)=>xi.some(t=>qo(t.r,i,e))||Wn.some(t=>!t.pen&&(t.o==="h"?qo([t.a,t.p-.03,t.w,t.q-t.p+.06],i,e):qo([t.p-.03,t.a,t.q-t.p+.06,t.w],i,e))),CS=(i,e=/^$/)=>{let t=new Uint8Array(Gn*Eg),n=xh.filter(o=>!e.test(o[4]||"x"));for(let o=0;o<t.length;o++){let[a,l]=ll(o);t[o]=ES(a,l)&&!n.some(c=>qo(c,a,l))?1:0}let s=t.slice(),r=Math.round(i/al);for(let o=0;o<t.length;o++)if(!t[o]){let a=o%Gn,l=o/Gn|0;for(let c=-r;c<=r;c++)for(let h=-r;h<=r;h++)if(h*h+c*c<=r*r){let u=a+h,d=l+c;u>=0&&d>=0&&u<Gn&&d<Eg&&(s[d*Gn+u]=0)}}return s},Dr=CS(.22),Mh=(i,e,t)=>{let n=-1,s=1e9;for(let r=0;r<i.length;r++)if(i[r]){let[o,a]=ll(r),l=(o-e)**2+(a-t)**2;l<s&&(s=l,n=r)}return n},RS=(i,e,t)=>{let n=Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])/.03);for(let s=0;s<=n;s++)if(!i[vh(e[0]+(t[0]-e[0])*s/n,e[1]+(t[1]-e[1])*s/n)])return!1;return!0},Np=(i,e,t,n,s)=>{let r=Mh(i,e,t),o=Mh(i,n,s);if(r<0||o<0)return[];let a=new Int32Array(i.length).fill(-1),l=[o];a[o]=o;for(let u=0;u<l.length&&a[r]<0;u++){let d=l[u];for(let f of[1,-1,Gn,-Gn,Gn+1,Gn-1,1-Gn,-Gn-1])i[d+f]&&a[d+f]<0&&(a[d+f]=d,l.push(d+f))}if(a[r]<0)return[];let c=[];for(let u=r;c.push(ll(u)),u!==o;u=a[u]);let h=[c[0]];for(let u=0;u<c.length-1;){let d=c.length-1;for(;d>u+1&&!RS(i,c[u],c[d]);)d--;h.push(c[d]),u=d}return h},Up=(i,e)=>xi.find(t=>qo([t.r[0]-.06,t.r[1]-.06,t.r[2]+.12,t.r[3]+.12],i,e))?.ad||"Antre",ip=(i,e,t,n)=>{let s=Math.hypot(t,n)||1;for(let r of[0,.3,.6,.9]){let o=Fr.find(l=>qo(l.bol,i+t/s*r,e+n/s*r));if(!o)continue;let a=o.c;if(a.acik||(a.bas?a.bas(a):a.acik=!0,a.oto=!0,Wt()),a.k<.75)return!1}return!0},IS=()=>{for(let i of Fr)i.c.oto&&(je==="ust"||je==="ic"&&Math.hypot(re.x-i.orta[0],re.z-i.orta[1])>1.45)&&(i.c.oto=!1,i.c.acik&&(i.c.bas?i.c.bas(i.c):i.c.acik=!1,Wt()))},PS=(()=>{let i=document.createElement("canvas");i.width=4,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);return t.addColorStop(0,"#000"),t.addColorStop(.35,"#1c1c1c"),t.addColorStop(1,"#d0d0d0"),e.fillStyle=t,e.fillRect(0,0,4,128),new ai(i)})(),DS=xi.filter(i=>!i.yol).map(i=>{let[e,t,n,s]=i.r,r=new Gt({transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),o=new Gt({transparent:!0,opacity:0,depthWrite:!1,side:Ct,alphaMap:PS}),a=new Nt,l=i.ad==="Bahce",c=l?.5:1.9,h=new Xe(new Cn(n,s).rotateX(-J/2),r);h.position.set(e+n/2,l?-.022:.022,t+s/2),a.add(h);let u=[[n,e+n/2,t+.03,0],[n,e+n/2,t+s-.03,0],[s,e+.03,t+s/2,J/2],[s,e+n-.03,t+s/2,J/2]].filter((d,f)=>!(i.ad==="Antre"&&(n<3?f===3:f===2)));for(let[d,f,p,_]of u){let g=new Xe(new Cn(d,c),o);g.position.set(f,h.position.y+c/2,p),g.rotation.y=_,a.add(g)}return a.visible=!1,a.renderOrder=3,Ze.add(a),Vi.push(a),{ad:i.ad,g:a,yer:r,dik:o,ol:0,renk:new ue("#fff")}}),Zo=(i,e)=>{for(let t=1;t<i.length;t++)if(e<=i[t][0]||t===i.length-1){let n=Sn.clamp((e-i[t-1][0])/(i[t][0]-i[t-1][0]),0,1);return new ue(i[t-1][1]).lerp(new ue(i[t][1]),n)}},Vh=[[17,"#1f5bff"],[19,"#1fb0d8"],[20.5,"#5fc36a"],[22,"#ffa51f"],[24,"#f0401c"]],Hh=[[0,"#1f8a5b"],[.35,"#9ac23c"],[.7,"#ffb01f"],[1,"#e8431c"]],cl=i=>lt.find(e=>e.oda===i&&e.tur==="isi"),fp={lamba:9,tv:110,pc:160,ocak:1800,isitici:2e3,camasir:500,sarj:3700,jakuzi:2200},u1=i=>i.tur==="lamba"?i.acik?fp.lamba*i.p:0:i.tur==="isi"?Math.max(0,i.hedef-17)*70:i.tur==="buz"?i.acik?120:60:i.acik&&fp[i.tur]||0,hl=i=>lt.reduce((e,t)=>e+(t.oda===i?u1(t):0),0),LS=i=>{for(let e of DS){let t=null,n=0;if(je==="ust"&&!$t){if(lt.some(r=>r.oda===e.ad&&es(r)))t=new ue("#ff1f14"),n=.62+(ei?0:.2*Math.sin(nr*3.2));else if(xe==="isi"){let r=cl(e.ad);r&&(t=Zo(Vh,r.simdi),n=.78)}else xe==="enerji"&&(t=Zo(Hh,Math.min(1,Math.sqrt(hl(e.ad)/2200))),n=.78);Eh===e.ad&&(xe!=="dis"||e.ad==="Bahce")&&(t?n=Math.min(.92,n+.14):(t=new ue(Fp("--isik")),n=.3))}t&&e.renk.lerp(t,e.ol<.02?1:1-Math.exp(-6*i)),e.ol=In(e.ol,n,ei?60:7,i),e.g.visible=e.ol>.01,e.yer.color.copy(e.renk),e.dik.color.copy(e.renk),e.yer.opacity=e.ol*.82,e.dik.opacity=e.ol}},pt=(i,e)=>`<path d="${i}" fill="none" stroke="currentColor" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`,cn=i=>`<path d="${i}" fill-rule="evenodd"/>`,vs=(i,e,t,n,s)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="${s}"/>`,xs=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="${t}"/>`,kS=cn("M214 102a86 86 0 0 1-33 67.800A26 26 0 0 0 171 190v2a10 10 0 0 1-10 10H95a10 10 0 0 1-10-10v-2a26 26 0 0 0-10-20.200A86 86 0 1 1 214 102z"),Cg=cn("M70 100h116a28 28 0 0 1 28 28v76a28 28 0 0 1-28 28H70a28 28 0 0 1-28-28v-76a28 28 0 0 1 28-28zM128 136a18 18 0 0 0-9 33.600V190a9 9 0 0 0 18 0v-20.400A18 18 0 0 0 128 136z"),Rg=cn("M30 92h98a78 78 0 0 1 78 78v6a10 10 0 0 1-10 10h-38a10 10 0 0 1-10-10v-6a20 20 0 0 0-20-20H30a10 10 0 0 1-10-10v-38a10 10 0 0 1 10-10z"),Ig=pt("M84 88V54M52 46h64",22),Pg=cn("M26 124h204v18a66 66 0 0 1-66 66H92a66 66 0 0 1-66-66z"),Dg=pt("M22 124h212",22)+pt("M54 120V62a27 27 0 0 1 53-8",18)+pt("M84 212v16M172 212v16",18),NS={lamba:[kS,'<g class="tel">'+pt("M98 108l30 26 30-26M128 136v58",16)+"</g>"+pt("M96 228h64",22)],musluk:[Rg,Ig],musluk1:[Rg,Ig+cn("M177 200c11 14 17 23 17 32a17 17 0 0 1-34 0c0-9 6-18 17-32z")],kuvet:[Pg,Dg],kuvet1:[Pg+xs(136,88,13)+xs(176,72,17)+xs(204,100,10),Dg],alev:[cn("M103 66C100 98 48 110 48 162a80 74 0 0 0 160 0C208 98 150 82 145 20C120 42 115 76 123 106C111 98 105 84 103 66Z"),cn("M130 138c-22 20-38 36-38 58a37 36 0 0 0 74 0c0-20-16-32-36-58z")],buz:[vs(56,20,144,216,30),pt("M56 98h144",14)+pt("M88 50v22M88 124v44",18)],kilit:[pt("M84 104V76a44 44 0 0 1 88 0v28",24),Cg],kilitA:[pt("M84 104V68a44 44 0 0 1 84-19",24),Cg],kapi:[vs(58,22,140,212,20),xs(164,132,14)+pt("M30 234h196",18)],kapiA:[vs(58,22,140,212,20),cn("M72 40l70-22a14 14 0 0 1 18 13v202a14 14 0 0 1-18 13l-70-22a14 14 0 0 1-10-13V53a14 14 0 0 1 10-13zM132 116a13 13 0 1 0 0 26a13 13 0 0 0 0-26z")],isi:[cn("M128 16a38 38 0 0 1 38 38v92a60 60 0 1 1-76 0V54a38 38 0 0 1 38-38z"),xs(128,190,33)+pt("M128 190V86",20)],ekran:[vs(18,42,220,146,28),cn("M112 84.500a7 7 0 0 1 10.700-6l42 30.500a7 7 0 0 1 0 12l-42 30.500a7 7 0 0 1-10.700-6z")+pt("M88 220h80",20)],pc:[vs(22,30,212,154,26),cn("M22 142h212v16a26 26 0 0 1-26 26H48a26 26 0 0 1-26-26z")+pt("M128 186v34M84 222h88",20)],simsek:["",cn("M151 14 44 134a12 12 0 0 0 4.500 19l54 21.500L93 236a11 11 0 0 0 19 9.500l106-121a12 12 0 0 0-4.500-19L159 84l11-61a11 11 0 0 0-19-9z")],sarj:[vs(30,22,128,212,28),cn("M106 58 60 128a7 7 0 0 0 6 11h24l-7 52a6 6 0 0 0 11 4l41-68a7 7 0 0 0-6-11h-23l7-54a6 6 0 0 0-7-4z")+pt("M160 128h10a16 16 0 0 1 16 16v38a19 19 0 0 0 38 0V96l-26-26",17)],camasir:[vs(34,20,188,216,32),'<circle cx="128" cy="148" r="47" fill="none" stroke="currentColor" stroke-width="20"/>'+pt("M72 62h34",18)+xs(180,62,12)],caydanlik:[cn("M78 92h92l24 110a26 26 0 0 1-25 32H79a26 26 0 0 1-25-32z")+pt("M66 116 32 98",22),pt("M70 90h108",20)+xs(124,56,16)+pt("M192 116h8a28 28 0 0 1 28 28v14a32 32 0 0 1-20 30",18)],jakuzi:[cn("M26 136h204v72a22 22 0 0 1-22 22H48a22 22 0 0 1-22-22z"),xs(88,42,25)+cn("M40 124c0-28 20-46 48-46s48 18 48 46z")+pt("M20 136h216",24)+pt("M174 30c-17 18 17 36 0 58M216 30c-17 18 17 36 0 58",18)+pt("M80 172v30M128 172v30M176 172v30",16)],panjur:[vs(38,40,180,190,20),pt("M34 40h188",30)+pt("M62 80h132M62 108h132",16)+pt("M128 136v82M50 178h156",14)],panjur0:[vs(38,40,180,190,20),pt("M34 40h188",30)+pt("M66 82h124M66 114h124M66 146h124M66 178h124M66 210h124",16)],fis:[cn("M62 92h132v38a66 66 0 0 1-132 0z")+pt("M128 196v38",24),pt("M50 92h156",24)+pt("M98 88V32M158 88V32",24)],guc:["",pt("M128 28v92",28)+pt("M76 66a86 86 0 1 0 104 0",28)],unlem:["",cn("M128 26a22 22 0 0 1 19 11l92 161a22 22 0 0 1-19 33H36a22 22 0 0 1-19-33l92-161a22 22 0 0 1 19-11zM128 88a13 13 0 0 0-13 13v48a13 13 0 0 0 26 0v-48a13 13 0 0 0-13-13zM128 176a15 15 0 1 0 0 30a15 15 0 0 0 0-30z")],kalkan:[cn("M128 16c30 22 60 32 86 34a10 10 0 0 1 10 10v62c0 64-44 102-92 121a12 12 0 0 1-8 0c-48-19-92-57-92-121V60a10 10 0 0 1 10-10c26-2 56-12 86-34z"),pt("M88 128l28 28 54-56",24)],gunes:[pt("M128 20v14M128 222v14M20 128h14M222 128h14M52 52l10 10M194 194l10 10M52 204l10-10M194 62l10-10",20),xs(128,128,56)],ay:["",'<path d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"/>'],ok:["",'<path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"/>'],arti:["",'<path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"/>'],eksi:["",'<path d="M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z"/>']},US={tv:"ekran",ocak:"alev",isitici:"caydanlik"},Op=i=>i.tur==="kilit"?i.acik?"kilit":"kilitA":i.tur==="kapi"?i.acik?"kapiA":"kapi":i.tur==="panjur"?i.acik?"panjur":"panjur0":(US[i.tur]||i.tur)+(i.acik&&/^(musluk|kuvet)$/.test(i.tur)?1:""),Ts=i=>{let[e,t]=NS[i];return`<svg viewBox="0 0 256 256" aria-hidden="true">${e&&`<g class="k1">${e}</g>`}<g class="k2">${t}</g></svg>`},Gh=(i,e)=>`<i class="karo" data-r="${e}">${Ts(i)}</i>`,yi=i=>METIN.oda[i]||i,Ni=i=>METIN.cihaz[i.ad]||i.ad,pp=()=>matchMedia("(pointer:coarse)").matches,Fp=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim(),_i=(i,e,t="")=>{let n=document.createElement("button");return n.className=i,n.innerHTML=t,n.onclick=e,n},es=i=>i.tur==="kilit"?!i.acik&&!yh.oto:i.acik&&/^(musluk|kuvet|ocak|buz)$/.test(i.tur),mp=i=>METIN.durum[i.tur]?.(i,Math.round(mt.dolu*100),mt.bosal)??i.not?.(i)??"",Or=i=>i?.focus?.({preventScroll:!0}),d1=()=>{let i=document.activeElement;return!i||i===document.body||i.checkVisibility?.({visibilityProperty:!0})===!1},bh=1.58,f1={Salon:[4.95,4.2,2,.75,1.1],Mutfak:[3.85,5.3,.5,1.05,6.9],Oda:[5.97,4.35,7.47,1,1.75],Banyo:[7.1,6.62,8.75,.95,7.95],Oda2:[10.85,7.45,12.75,.95,5],Antre:[5.3,5.15,5.85,1.1,8.3],Bahce:[12.9,17.6,6,.4,10]},Ut=new URLSearchParams(location.search).has("gunduz")||(()=>{try{return!Zn&&JSON.parse(localStorage.getItem("hane-durum")).gunduz===!0}catch{return!1}})(),je="ust",xe=Zn?.mod||"dis",vt=null,re={x:0,z:0,yaw:0,pitch:0,yol:[],son:null},tr=null,gp=null,OS=i=>{for(let e of Ui)e.hal[+Ut]=e.acik,e.acik=e.hal[+i];Ut=i,jp()};for(let i of Ui)i.acik=i.hal[+Ut];var FS=(i,e,t,n,s)=>[Math.atan2(-(t-i),-(s-e)),Math.atan2(n-bh,Math.hypot(t-i,s-e))],_p=()=>On/Qn<.8?78:64,Bi=()=>{for(let t of se("odalar").querySelectorAll("button"))t.setAttribute("aria-pressed",t.dataset.o===vt);let i=je!=="ust";se("odalar").hidden=!i,se("etler").hidden=se("modlar").hidden=i,se("panel").dataset.mod=xe,jS(!i);for(let t of se("modlar").querySelectorAll("button"))t.setAttribute("aria-pressed",t.dataset.mod===xe);HS(),_1(),document.body.classList.toggle("acik",Ut),typeof Ph<"u"&&Ph.sec(),se("panel").classList.toggle("ic",i&&!!vt),se("panel").classList.toggle("ust",!i||!vt),se("panel").dataset.oda=i&&vt||"",ZS(i&&vt);for(let t of document.querySelectorAll("section[data-o]"))t.classList.toggle("secili",t.dataset.o===vt);let e=se("odalar").querySelector("[aria-pressed=true]");e&&se("odalar").scrollWidth>se("odalar").clientWidth&&(se("odalar").scrollLeft=e.offsetLeft-120),Yp()},ul=()=>Wt(),Ko=(i,e)=>{se("ipucu").textContent=i,se("ipucu").style.opacity=1,clearTimeout(Ko.t),e&&(Ko.t=setTimeout(()=>se("ipucu").style.opacity=0,e))},Nw=new Zt,yp=new oi(0,0,0,"YXZ"),vp=(i,e,t,n)=>{tr={t:0,p0:Qe.position.clone(),q0:Qe.quaternion.clone(),f0:Qe.fov,p:i,q:e,fov:t,bit:n},ei&&(tr.t=1)},sr=(i,e)=>{let t=se("panel").contains(document.activeElement);(t||e)&&(se("panel").scrollTop=0,scrollY&&scrollTo({top:0,behavior:ei?"auto":"smooth"}));let[n,s,r,o,a]=f1[i],[l,c]=FS(n,s,r,o,a);if(je==="ic"){xp(i);let u=Np(Dr,re.x,re.z,n,s);if(!u.length&&!ei){je="gecis",_h=!0,vt=i;let d=ll(Mh(Dr,n,s));Object.assign(re,{x:d[0],z:d[1],yaw:l,pitch:c,yol:[],son:null}),vp(new E(re.x,bh,re.z),new Zt().setFromEuler(yp.set(c,l,0)),_p(),()=>je="ic"),Bi(),ul();return}re.yol=u.slice(1),re.son=[l,c],re.don=!0,ei&&([re.x,re.z]=[n,s],re.yaw=l,re.pitch=c,re.yol=[],re.son=null);return}if(je!=="ust")return;_l(),xp(i),(!t||e?.detail)&&Or(un),gp=Qe.position.clone(),je="gecis",_h=i==="Bahce",vt=i,ti.enabled=!1;let h=ll(Mh(Dr,n,s));Object.assign(re,{x:h[0],z:h[1],yaw:l,pitch:c,yol:[],son:null}),vp(new E(re.x,bh,re.z),new Zt().setFromEuler(yp.set(c,l,0)),_p(),()=>{je="ic",As.visible=!0,Ko(pp()?METIN.gezDokun:METIN.gez,7e3),d1()&&Or(un)}),Bi(),ul()},xp=i=>{typeof jo<"u"&&jo.git(i)},Bp=()=>Ko(xe==="dis"?pp()?METIN.disSecDokun:METIN.disSec:pp()?METIN.odaSecDokun:METIN.odaSec),Wh=()=>{if(je!=="ic")return;xp(null);let i=vt,e=se("panel").contains(document.activeElement);je="gecis",_h=i==="Bahce"&&xe==="dis",vt=null,As.visible=!1;let t=new ke().lookAt(gp,Oi,Qe.up);vp(gp.clone(),new Zt().setFromRotationMatrix(t),24,()=>{je="ust",ti.enabled=!0,Bp(),Bi(),ul(),Kp(),d1()&&Or(document.querySelector(e?`section[data-o='${i}'] .odaB`:`.et[data-o='${i}']`))})};for(let i of Dh){let e=_i("",n=>sr(i,n));e.textContent=yi(i),e.dataset.o=i,se("odalar").append(e);let t=_i("et",n=>sr(i,n),"<i></i><b></b><span></span>");t.dataset.o=i,t.querySelector("b").textContent=yi(i),se("etler").append(t)}var BS=["dis","ev","isik","isi","enerji","guven"],p1={dis:i=>/^(Kapı kilidi|Veranda lambası|Araç şarjı|Jakuzi|Bahçe ışıkları)$/.test(i.ad),ev:i=>/^(Lambader|Televizyon|Masa lambası|Sağ gece lambası|Tavan lambası|Antre lambası|Banyo lambası|Kapı kilidi|Araç şarjı|Jakuzi)$/.test(i.ad),isik:i=>i.tur==="lamba",isi:()=>!1,enerji:i=>/^(tv|pc|ocak|isitici|camasir|sarj|jakuzi)$/.test(i.tur),guven:i=>/^(musluk|kuvet|ocak|buz|kilit)$/.test(i.tur)};for(let i of BS){let e=_i("",()=>Sh(i));e.dataset.mod=i,e.textContent=METIN.mod[i],se("modlar").append(e)}var Sh=i=>{let e=xe;xe=i,_l(),e==="dis"!=(i==="dis")&&nT(i==="dis"),e!==i&&(Jn=null),se("panel").scrollTop=0,Bi(),Wt(),i==="dis"?Bp():Ko(METIN.modNe[i],5e3)},Th=()=>On<700||Qn<540,zS=i=>p1[xe](i)&&(!Th()||/^(isik|guven|dis)$/.test(xe)),VS=i=>xe==="dis"?i==="Bahce":Th()?!/^(isik|guven)$/.test(xe):xe==="isi"?!!cl(i):xe!=="guven"||lt.some(e=>e.oda===i&&p1.guven(e)),HS=()=>{let i=se("olcek"),e=METIN.olcek[xe];i.hidden=je!=="ust"||!e,e&&(i.style.setProperty("--renkler",(xe==="isi"?Vh:Hh).map(t=>t[1]).join(",")),i.firstElementChild.textContent=e[0],i.lastElementChild.textContent=e[1])};{let i=document.createElement("button");i.textContent=METIN.tumEv,i.onclick=Wh,se("odalar").prepend(i)}un.setAttribute("aria-label",METIN.sahne);Bp();{let i=Ss.onProgress;Ss.onProgress=(e,t,n)=>{i?.(e,t,n),se("yuk")?.style.setProperty("--oran",t/n),window.yukOran=t/n}}var ar=i=>Ko(i,4500),m1=i=>i.oda===vt&&!i.dis||i.oda2===vt,Hr=i=>{Vp(),i.oto=!1,i.bas?i.bas(i):i.acik=!i.acik,Wt()},yn=[17,30];for(let i of Dh){let e=document.createElement("section"),t=document.createElement("h2"),n=_i("odaB",o=>sr(i,o)),s=document.createElement("span"),r=document.createElement("div");e.dataset.o=i,n.append(yi(i)," ",s),n.insertAdjacentHTML("beforeend",Ts("ok")),t.append(n),r.className="liste",e.append(t,r),e.oz=s;for(let o of lt.filter(a=>a.oda===i)){let a=o.tur==="isi",l=a?document.createElement("div"):_i("satir",()=>Hr(o)),c=document.createElement("small");if(l.className="satir "+o.tur,l.innerHTML=Gh(Op(o),o.tur),l.append(Ni(o)," ",c),o.kucuk=c,a){let h=document.createElement("div"),u=document.createElement("output");h.className="sayi",h.setAttribute("role","group"),h.setAttribute("aria-label",METIN.isitma(yi(i))),o.isiD=[[-1,"eksi",METIN.isiDus],[1,"arti",METIN.isiArt]].map(([d,f,p])=>{let _=_i("",()=>{Vp(),o.hedef=Sn.clamp(o.hedef+d,...yn),Wt()},Ts(f));return _.setAttribute("aria-label",p),_}),h.append(o.isiD[0],u,o.isiD[1]),o.cikti=u,l.append(h)}else{let h=document.createElement("span");h.className="anahtar",l.append(h),o.satir=l}o.kutu=l,r.append(l)}se("odaL").append(e)}for(let i of lt){let e=_i("nokta "+i.tur,()=>Hr(i));e.innerHTML="<span></span>"+Ts(Op(i)),e.firstChild.textContent=Ni(i),e.dataset.tur=i.tur,i.nokta=e,se("noktalar").append(e)}addEventListener("resize",()=>Wt());var zt=(i,e)=>{i&&i.textContent!==e&&(i.textContent=e)},Dn=(i,e,t)=>{i.getAttribute(e)!==t&&i.setAttribute(e,t)},zp=(i,e)=>{if(i&&i.dataset.i!==e){i.dataset.i=e;let t=i.querySelector("svg");t&&(t.outerHTML=Ts(e))}},Wt=()=>{for(let s of lt){let r=String(s.acik),o=es(s),a=mp(s);s.satir&&Dn(s.satir,"aria-pressed",r),Dn(s.nokta,"aria-pressed",r),Dn(s.nokta,"aria-label",o?Ni(s)+": "+a:Ni(s)),zt(s.kucuk,a),zt(s.nokta.firstChild,o?METIN.risk[s.tur](Ni(s)):Ni(s));for(let l of[s.kutu,s.nokta])l&&(l.classList.toggle("riskli",o),zp(l,o&&l===s.nokta?"unlem":Op(s)));s.tur==="isi"&&(zt(s.cikti,METIN.derece(s.hedef)),s.isiD.forEach((l,c)=>Dn(l,"aria-disabled",String(s.hedef===yn[c]))))}for(let s of document.querySelectorAll("section[data-o]"))zt(s.oz,Mp(s.dataset.o,!0));for(let s of se("etler").children){let r=s.dataset.o,o=lt.find(u=>u.oda===r&&es(u));s.hidden=!VS(r),s.classList.toggle("riskli",!!o),zt(s.querySelector("span"),o?g1(r):Mp(r));let a=lt.some(u=>u.oda===r&&u.tur==="lamba"&&u.acik),l=o?"unlem":xe==="isik"?"lamba":xe==="enerji"?"simsek":xe==="guven"?"kalkan":xe==="isi"?"isi":r==="Bahce"?"simsek":"",c=l!=="lamba"||a,h=s.firstChild;h.dataset.i!==l+c&&(h.dataset.i=l+c,h.hidden=!l,h.innerHTML=l?Ts(l):""),h.style.background=o?"":xe==="isi"&&cl(r)?"#"+Zo(Vh,cl(r).simdi).getHexString():xe==="enerji"?"#"+Zo(Hh,Math.min(1,Math.sqrt(hl(r)/2200))).getHexString():"",Dn(s,"aria-label",yi(r)+", "+s.querySelector("span").textContent),s.dataset.yan=xe==="isik"?String(a):""}let i=lt.filter(s=>s.tur==="isi"),e=Ui.filter(s=>s.acik).length,t=lt.find(s=>s.tur==="kilit"),n=Dh.reduce((s,r)=>s+hl(r),0);zt(se("oIsi"),METIN.derece(Math.round(i.reduce((s,r)=>s+r.simdi,0)/i.length))),zt(se("oIsik"),METIN.isikKisa(e)),zt(se("oKapi"),t.acik?METIN.kapali:METIN.kapiAcik),se("oKapi").classList.toggle("riskli",!t.acik),zt(se("oEnerji"),METIN.kw(n)),_1(),Yp(),GS(),qp()},g1=i=>{let e=lt.filter(t=>t.oda===i&&es(t));return e.length>1?METIN.uyariKisa(e.length):METIN.risk[e[0].tur](Ni(e[0]))},Mp=(i,e)=>{let t=lt.filter(a=>a.oda===i),n=t.filter(a=>a.tur==="lamba"&&a.acik).length,s=cl(i),r=t.find(a=>a.tur==="sarj"),o=s&&METIN.derece(xe==="isi"?s.simdi.toFixed(1).replace(".",METIN.ondalik):Math.round(s.simdi));return xe==="enerji"?METIN.kw(hl(i)):xe==="isik"?METIN.isikKisa(n):xe==="isi"?o||METIN.disari:xe==="guven"?t.some(es)?g1(i):METIN.guvende:r?e?METIN.isik(n)+", "+METIN.araba(Math.floor(r.pil)):METIN.yuzde(Math.floor(r.pil)):e?METIN.isik(n)+(o?", "+o:""):o||METIN.isikEt(n)},_1=()=>{let i=je!=="ust"&&vt,e=lt.filter(es).length;zt(se("bas"),i?yi(vt):METIN.evim),zt(se("durum"),i?(()=>{let t=xe;xe="ev";let n=Mp(vt,!0);return xe=t,n})():e?METIN.uyariVar(e):METIN.yolunda)},Jt=null,bp=/^(tv|pc|ocak|isitici|camasir|jakuzi)$/,Lr={isik:{i:()=>"lamba",s:i=>i.tur==="lamba",cift:!0},panjur:{i:i=>i?"panjur":"panjur0",s:i=>i.tur==="panjur",cift:!0},alet:{i:()=>"fis",s:i=>bp.test(i.tur)},hepsi:{i:()=>"guc",s:i=>/^(lamba|musluk|kuvet|buz)$/.test(i.tur)||bp.test(i.tur)}},GS=()=>{for(let i of se("sahneler").children){let e=i.dataset.s,t=lt.filter(Lr[e].s),n=t.filter(s=>s.acik).length;zp(i,Lr[e].i(n)),i.dataset.yan=String(n>0),zt(i.querySelector("b"),METIN.tekAd[e](n)),zt(i.querySelector("small"),METIN.tekAlt[e](n,t.length)),Dn(i,"aria-disabled",String(!n&&!Lr[e].cift))}se("geriAl").hidden=!Jt,zt(se("sahneN"),Jt?Jt.metin:METIN.sahneSec),XS()},Vp=()=>{Jt=null},Hp=(i,e)=>{let t=lt.filter(s=>Lr[i].s(s)&&(!e||s.oda===e)),n=t.filter(s=>s.acik).length;if(!(!n&&!Lr[i].cift)){_l(),Jt={metin:e?METIN.odaOldu[i+(n?"":"Ac")](yi(e)):METIN.tekOldu[i+(n?"":"Ac")],L:t.map(s=>[s,s.acik])};for(let s of t)s.oto=!1,s.acik=!n,s.hal&&(s.hal[+Ut]=s.acik);Bi(),Wt(),ar(Jt.metin)}},Gp=()=>lt.filter(i=>i.tur==="isi"),y1=()=>{let i=Gp();return Math.round(i.reduce((e,t)=>e+t.hedef,0)/i.length)},WS=i=>{let e=Gp(),t=Sn.clamp(y1()+i,...yn);if(!e.every(n=>n.hedef===t)){_l(),Jt={isi:!0,metin:METIN.tekOldu.isi(t),L:Jt?.isi?Jt.L:e.map(n=>[n,n.hedef])};for(let n of e)n.hedef=t;Wt(),ar(Jt.metin)}},Sp=[[-1,"eksi",METIN.evIsiDus],[1,"arti",METIN.evIsiArt]].map(([i,e,t])=>{let n=_i("",()=>WS(i),Ts(e));return n.setAttribute("aria-label",t),n});{let i=se("evIsi"),e=document.createElement("div");i.innerHTML=Gh("isi","isi")+"<span><b></b><small></small></span>",i.querySelector("b").textContent=METIN.evIsi,e.className="sayi",e.append(Sp[0],document.createElement("output"),Sp[1]),i.append(e)}var XS=()=>{let i=Gp().map(n=>n.hedef),e=Math.min(...i),t=Math.max(...i);zt(se("evIsi").querySelector("output"),METIN.derece(y1())),zt(se("evIsi").querySelector("small"),METIN.evIsiAlt(e,t)),Sp.forEach((n,s)=>Dn(n,"aria-disabled",String(e===t&&e===yn[s])))},Wp=()=>{let i=Jt;if(!i)return;let e=document.activeElement===se("geriAl"),t=document.activeElement===se("kGeri");Jt=null;for(let[n,s,r]of i.L){if(i.isi){n.hedef=s;continue}n.acik=s,r&&(n.p=r),n.hal&&(n.hal[+Ut]=s)}Bi(),Wt(),ar(METIN.geriAlindi),e&&Or(se("sahneler").firstChild),t&&Or(se("kGuc"))};for(let i in Lr){let e=_i("",()=>Hp(i),Gh(Lr[i].i(1),i)+"<span><b></b><small></small></span>");e.dataset.s=i,se("sahneler").append(e)}se("geriAl").onclick=Wp;se("geriAl").textContent=METIN.geriAl;var qS=/^(isik|isi|enerji|guven)$/,nl=/^(isik|isi)$/,Tp=i=>[150+134*Math.cos(i*J/180),150+134*Math.sin(i*J/180)].map(e=>e.toFixed(2)).join(" "),Lg={d:"",mod:""},Jn=null;for(let i of se("kSurgu").querySelectorAll("path"))i.setAttribute("d",`M${Tp(120)}A134 134 0 1 1 ${Tp(60)}`);var Rr=(i,e=Jn)=>lt.filter(t=>i(t)&&(!e||t.oda===e)),Xp=i=>i.tur==="lamba",ml=i=>i.tur==="isi",v1=i=>/^(musluk|kuvet|ocak|buz|kilit)$/.test(i.tur),ch=(i,e)=>i.reduce((t,n)=>t+n[e],0)/i.length,YS=i=>i.tur==="isi"?(yn[1]-yn[0])*70:i.tur==="buz"?120:fp[i.tur]||0,wh=i=>{if(xe==="isik"){let s=Rr(Xp,i),r=s.filter(a=>a.acik),o=r.length?Math.round(ch(r,"p")*100):0;return{k:o/100,v:o,n:r.length,yazi:o?METIN.yuzde(o):METIN.tekAlt.isikYok,alt:METIN.kadran.isik,ust:METIN.isik(r.length),renk:Fp("--isik"),guc:METIN.tekAd.isik(r.length),yanik:o>0}}if(xe==="isi"){let s=Rr(ml,i),r=Math.round(ch(s,"hedef")),o=s.some(a=>a.hedef>yn[0]);return{k:(r-yn[0])/(yn[1]-yn[0]),v:r,yazi:METIN.derece(r),alt:o?METIN.kadran.isi:METIN.kadran.isiYok,ust:METIN.kadran.simdi(METIN.derece(ch(s,"simdi").toFixed(1).replace(".",METIN.ondalik))),renk:"#"+Zo(Vh,r).getHexString(),guc:METIN.kadran.isiGuc(o),yanik:o}}if(xe==="enerji"){let s=Rr(()=>!0,i),r=s.reduce((l,c)=>l+u1(c),0),o=Math.min(1,r/s.reduce((l,c)=>l+YS(c),0)),a=s.filter(l=>bp.test(l.tur)&&l.acik).length;return{k:o,yazi:METIN.kw(r),alt:METIN.harcama,ust:METIN.tekAlt.alet(a),renk:"#"+Zo(Hh,o).getHexString(),guc:METIN.tekAd.alet(),yanik:a>0,yok:!a}}let e=Rr(v1,null),t=e.filter(es).length,n=e.find(s=>s.tur==="kilit");return{k:1-t/e.length,yazi:n.acik?METIN.kapali:METIN.kapiAcik,alt:METIN.kapi,ust:t?METIN.uyariVar(t):METIN.yolunda,renk:t?"#FF7A6E":"#46C78A",guc:METIN.kadran.kilitGuc(n.acik),yanik:!0,ikon:n.acik?"kilit":"kilitA"}},jS=i=>{let e=i&&qS.test(xe),t=se("kOda");if(se("panel").classList.toggle("kd",e),se("kadranB").hidden=!e,!e||Lg.mod===xe)return;Lg.mod=xe,zt(se("kBas"),METIN.mod[xe]),t.replaceChildren(),t.dataset.mod=xe,t.setAttribute("aria-label",xe==="guven"?METIN.kadran.esya:METIN.kadran.nerede);let n=se("kSurgu"),s=nl.test(xe);for(let[o,a]of Object.entries({role:s?"slider":"meter",tabindex:s?"0":null,"aria-valuemin":xe==="isi"?yn[0]:0,"aria-valuemax":xe==="isi"?yn[1]:100}))a===null?n.removeAttribute(o):n.setAttribute(o,a);let r=(o,a,l)=>{let c=_i("",a,"<b></b><small></small>");c.firstChild.textContent=o,c.veri=l,t.append(c)};if(xe==="guven")for(let o of lt.filter(v1))r(o.ad==="Musluk"?METIN.uyari.mutfakMuslugu:Ni(o),()=>Hr(o),o);else{let o=xe==="isik"?Xp:xe==="isi"?ml:()=>!0;for(let a of[null,...Dh.filter(l=>lt.some(c=>c.oda===l&&o(c)))])r(a?yi(a):METIN.tumEv,()=>{Jn=a,qp()},a)}},qp=()=>{if(se("kadranB").hidden)return;let i=wh(Jn),e=se("kSurgu"),t=120+300*i.k,n=Jn?yi(Jn):METIN.tumEv,s=se("kadran");s.style.setProperty("--k",i.renk),s.style.setProperty("--kf",i.k.toFixed(3)),s.dataset.yanik=String(i.yanik),e.querySelector(".dolu").style.strokeDasharray=(i.k*100).toFixed(2)+" 200",e.querySelector(".dolu").style.opacity=i.k?1:0;let r=Tp(t).split(" "),o=e.querySelector(".topuz");o.setAttribute("cx",r[0]),o.setAttribute("cy",r[1]),o.style.display=nl.test(xe)?"":"none",zt(se("kAlt"),xe==="guven"?i.ust:n+" \xB7 "+i.ust),zt(se("kYazi").firstChild,i.yazi),zt(se("kYazi").lastChild,i.alt),Dn(e,"aria-label",METIN.mod[xe]+", "+n),Dn(e,"aria-valuenow",String(i.v??Math.round(i.k*100))),Dn(e,"aria-valuetext",xe==="guven"?i.ust:i.yazi);let a=se("kGuc"),l=i.ikon||"guc";a.firstChild||(a.innerHTML=Ts(l),a.dataset.i=l),zp(a,l),Dn(a,"aria-label",i.guc),Dn(a,"title",i.guc),Dn(a,"aria-disabled",String(!!i.yok)),se("kGeri").hidden=!Jt;for(let c of se("kOda").children){let h=c.veri;xe==="guven"?(zt(c.lastChild,mp(h)),Dn(c,"aria-label",Ni(h)+": "+mp(h)),c.classList.toggle("riskli",es(h))):(zt(c.lastChild,xe==="isi"?METIN.derece(Math.round(ch(Rr(ml,h),"hedef"))):wh(h).yazi),Dn(c,"aria-pressed",String(h===Jn)))}},kg=i=>{let e="kd"+xe+Jn,t=xe==="isi",n=Rr(t?ml:Xp);if(Jt?.im!==e&&(Jt={im:e,isi:t,L:n.map(s=>t?[s,s.hedef]:[s,s.acik,s.p])}),t){i=Sn.clamp(Math.round(i),...yn);for(let s of n)s.hedef=i;Jt.metin=Jn?METIN.odaOldu.isi(yi(Jn),i):METIN.tekOldu.isi(i)}else{i=Sn.clamp(Math.round(i/5)*5,0,100);let s=Jt.L.some(r=>r[1]);for(let[r,o,a]of Jt.L)(o||!s)&&(r.acik=i>0,r.p=i?i/100:a,r.hal[+Ut]=r.acik);Jt.metin=METIN.parlakOldu(i)}qp()};{let i=se("kSurgu"),e=i.querySelector(".tut"),t=null,n=s=>{let r=i.getBoundingClientRect(),o=((Math.atan2(s.clientY-r.top-r.height/2,s.clientX-r.left-r.width/2)*180/J-120)%360+360)%360,a=o<=300?o/300:o>330?0:1;t!==null&&Math.abs(a-t)>.5&&(a=t>.5?1:0),t=a,kg(xe==="isi"?yn[0]+a*(yn[1]-yn[0]):a*100)};e.addEventListener("pointerdown",s=>{!nl.test(xe)||s.button||(e.setPointerCapture(s.pointerId),t=null,i.classList.add("cekiyor"),n(s))}),e.addEventListener("pointermove",s=>t!==null&&n(s));for(let s of["pointerup","pointercancel"])e.addEventListener(s,()=>{t!==null&&(t=null,i.classList.remove("cekiyor"),Wt())});e.addEventListener("touchstart",s=>nl.test(xe)&&s.preventDefault(),{passive:!1}),i.addEventListener("keydown",s=>{if(!nl.test(xe))return;let r=xe==="isi"?1:5,o=wh(Jn).v,a={ArrowUp:o+r,ArrowRight:o+r,ArrowDown:o-r,ArrowLeft:o-r,PageUp:o+r*4,PageDown:o-r*4,Home:0,End:100}[s.key];a!==void 0&&(s.preventDefault(),kg(a),Wt())}),se("kGuc").onclick=()=>{if(xe==="guven")return Hr(lt.find(s=>s.tur==="kilit"));if(xe==="isi"){let s=wh(Jn).yanik,r=Rr(ml);Jt={isi:!0,metin:METIN.kadran.isiOldu(!s),L:r.map(o=>[o,o.hedef])};for(let o of r)s?(o.hedef>yn[0]&&(o.eski=o.hedef),o.hedef=yn[0]):o.hedef=o.eski||21;return Wt()}Hp(xe==="isik"?"isik":"alet",Jn)},se("kGeri").onclick=Wp}var ZS=i=>{let e=se("uyari"),t=i&&document.querySelector(`section[data-o='${i}']`);t?t.nextElementSibling!==e&&t.after(e):e.previousElementSibling&&se("evB").prepend(e)},x1=[],oh=new Map,Yp=()=>{let i=se("uyariL"),e=lt.filter(n=>es(n)&&!(je==="ic"&&n.oda===vt)),t=!1;for(let[n,s]of oh)e.includes(n)||(t||=s.contains(document.activeElement),s.remove(),oh.delete(n));for(let n of e){let s=oh.get(n);if(!s){s=document.createElement("li");let o=_i("git",l=>{sr(n.oda,l),Or(un)},Gh("unlem","risk")+"<div><span></span><small></small></div>"),a=_i("ikincil",()=>Hr(n));a.textContent=n.tur==="kilit"?METIN.kilitle:n.tur==="buz"?METIN.kapatKapak:METIN.kapat,a.setAttribute("aria-label",METIN.isle(Ni(n),a.textContent)),s.append(o,a),o.querySelector("small").textContent=yi(n.oda),oh.set(n,s),i.append(s)}let r=x1.find(o=>o.id===n.oda+"/"+n.ad)?.metin||METIN.risk[n.tur](Ni(n));zt(s.querySelector("span"),r),Dn(s.firstChild,"aria-label",METIN.odayaGit(r,yi(n.oda)))}se("uyari").hidden=!e.length,t&&Or(i.querySelector(".ikincil")||(je==="ic"?document.querySelector("section.secili .odaB"):document.querySelector(".odaB")))};{let i=null;kr.dinle(({uyarilar:e})=>{x1=e,Yp();let t=i&&e.find(n=>!i.has(n.id));i=new Set(e.map(n=>n.id)),t&&ar(t.metin)})}var jp=()=>{{let i=se("gun"),e=i.querySelector(".cam");i.innerHTML=Ts(Ut?"ay":"gunes"),i.append(Ut?METIN.geceGor:METIN.gunduzGor),e&&i.append(e)}mh.map=Ut?Q2:Yg,jg.color.set(Ut?"#9cc4dd":"#0b1424").multiply(new ue(Ut?"#a8b0a4":"#ffffff")),mh.color.set(Ut?"#a8b0a4":"#ffffff")};se("gun").onclick=()=>{Vp(),OS(!Ut),Bi(),Wt()};jp();var Ng=new Fa,Ug=new Y,KS=new En(new E(0,1,0),0),$S=new E,Go=new E,wp=i=>{Ug.set(i.offsetX/On*2-1,1-i.offsetY/Qn*2),Ng.setFromCamera(Ug,Qe);let e=Ng.ray,t=e.intersectPlane(KS,$S)?.clone(),n=t?t.distanceTo(e.origin):1e9,s=null;for(let r of Ep)if(e.intersectBox(r,Go)){let o=Go.distanceTo(e.origin);o<n&&(n=o,s=Go.clone())}for(let r of Fr)if(r.c.k<.5&&e.intersectBox(r.kutu,Go)){let o=Go.distanceTo(e.origin);o<n&&(n=o,s=Go.clone())}return{R:e,m:n,yer:s?null:t,p:s||t}},JS=[[-1.2,-.4,10.2,8.82,5.6],[10,3.6,14.26,8.9,4.4]].map(([i,e,t,n,s])=>new sn(new E(i,-.4,e),new E(t,s,n))),Ah=i=>JS.some(e=>i.R.intersectsBox(e)),M1=i=>{if(!i)return null;let e=null,t=.9;for(let n of xi){if(n.yol)continue;let[s,r,o,a]=n.r,l=Math.hypot(Math.max(s-i.x,0,i.x-s-o),Math.max(r-i.z,0,i.z-r-a));l<t&&(t=l,e=n.ad)}return e},dl=new Xe(new Na(.1,.14,40).rotateX(-J/2),new Gt({color:Fp("--isik"),transparent:!0,opacity:0,depthWrite:!1}));Ze.add(dl);var Eh=null,b1=i=>{let e=null,t=1e9;for(let n of lt)if(m1(n)){for(let s of[n.vur,n.vur2])if(s&&i.R.intersectsSphere(s)){let r=s.center.distanceTo(i.R.origin);r<i.m+.35&&r<t&&(t=r,e=n)}}return e},Qi=null;un.addEventListener("pointerdown",i=>{Qi={x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t:performance.now()},je==="ic"&&un.setPointerCapture(i.pointerId)});un.addEventListener("pointermove",i=>{if(je==="ic")if(Qi){let e=Qe.fov/57/Qn;re.yaw+=(i.clientX-Qi.x)*e,re.pitch=Sn.clamp(re.pitch+(i.clientY-Qi.y)*e,-1.25,1.1),re.don=!1,re.son=null,Qi.x=i.clientX,Qi.y=i.clientY}else{let e=wp(i),t=b1(e);for(let n of lt)n.nokta.classList.toggle("uz",n===t);un.style.cursor=t||e.yer?"pointer":"grab"}else if(je==="ust"&&!Qi&&i.pointerType==="mouse"){let e=wp(i);Eh=xe==="dis"&&Ah(e)?null:M1(e.p),un.style.cursor=Eh||xe==="dis"&&Ah(e)?"pointer":"grab"}});un.addEventListener("pointerleave",()=>Eh=null);un.addEventListener("pointercancel",()=>Qi=null);un.addEventListener("pointerup",i=>{let e=Qi;if(Qi=null,!e||Math.hypot(i.clientX-e.x0,i.clientY-e.y0)>7||performance.now()-e.t>600)return;let t=wp(i);if(je==="ust"){let s=M1(t.p);xe==="dis"?s!=="Bahce"?Ah(t)&&Sh("ev"):Ah(t)?Sh("ev"):sr(s):s&&sr(s);return}if(je!=="ic")return;let n=b1(t);if(n){Hr(n);return}if(t.yer){re.yol=Np(Dr,re.x,re.z,t.yer.x,t.yer.z).slice(1),re.don=!1,re.son=null;let s=re.yol.at(-1);s&&(dl.position.set(s[0],.03,s[1]),dl.material.opacity=.9,ei&&([re.x,re.z]=s,re.yol=[]))}});var gl=new Set;addEventListener("keydown",i=>{je==="ic"&&i.key==="Escape"&&Wh(),document.activeElement===un&&/^(Arrow|Key[WASD])/.test(i.code)&&(gl.add(i.code),i.preventDefault())});addEventListener("keyup",i=>gl.delete(i.code));addEventListener("blur",()=>gl.clear());var On=1,Qn=1,QS=new Bt(1,1,{type:an,samples:4}),ws=new Jc(qt,QS);ws.addPass(new Qc(Ze,Qe));var Yo=new ja(Ze,Qe,1,1);Yo.updateGtaoMaterial({radius:.25,distanceExponent:1,thickness:.25,scale:1,samples:16});Yo.blendIntensity=.9;{let i=Yo.overrideVisibility.bind(Yo);Yo.overrideVisibility=()=>{i();for(let e of Vi)e.visible=!1}}ws.addPass(Yo);ws.addPass(new Ho(new Y(1,1),.18,.5,1.35));ws.addPass(new nh);var fl=()=>Math.max(51,56/Qe.aspect),S1=(i,e,t)=>new _s().setFromVector3(new E(i,e,t).normalize()),eT=S1(.5,1.55,1),tT=S1(.62,.6,1),Zp=()=>xe==="dis"?tT:eT,$t=null,Ch=(i,e)=>{let t=Zp().clone();t.radius=i,t.theta+=.95*e,t.phi+=(xe==="dis"?-.16:.28)*e,Qe.position.setFromSpherical(t).add(Oi),Qe.lookAt(Oi),P1()},T1=()=>{let i=xe==="dis";ti.maxPolarAngle=i?1.5:1.12,ti.minDistance=i?16:12},Rh=null,nT=()=>{if(je!=="ust")return;let i=new _s().setFromVector3(Qe.position.clone().sub(Oi)),e=Zp().clone();e.radius=fl(),e.theta=i.theta+Ap(e.theta,i.theta),Rh={t:ei?1:0,s0:i,s1:e},ti.enabled=!1},iT=i=>{let e=Rh;e.t=Math.min(1,e.t+i/1.25);let t=e.t*e.t*(3-2*e.t),n=new _s(...["radius","phi","theta"].map(s=>e.s0[s]+(e.s1[s]-e.s0[s])*t));Qe.position.setFromSpherical(n).add(Oi),Qe.lookAt(Oi),e.t===1&&(Rh=null,ti.enabled=!0,T1())},_l=()=>{$t&&($t=null,Ch(fl(),0),ti.enabled=!0,document.body.classList.remove("giris"),se("ev").classList.add("hazir"))};T1();function Kp(){if(On=se("sahne").clientWidth,Qn=se("sahne").clientHeight,qt.setSize(On,Qn),ws.setPixelRatio(qt.getPixelRatio()),ws.setSize(On,Qn),Qe.aspect=On/Qn,je==="ic"&&(Qe.fov=_p()),Qe.updateProjectionMatrix(),je==="ust"&&!$t){let i=fl(),e=Qe.position.lengthSq()?Qe.position.clone().sub(Oi).normalize():new E().setFromSpherical(Zp());Qe.position.copy(Oi).addScaledVector(e,i),ti.update()}}addEventListener("resize",Kp);Kp();var sT=new Uo,$s=new E,In=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Ap=(i,e)=>{let t=(i-e)%(2*J);return t>J&&(t-=2*J),t<-J&&(t+=2*J),t},nr=0;var Og=0,rT=new ue("#b39a80"),oT=new ue("#7d8560"),$p=(i,e)=>[new ue(i),new ue(e)],w1=$p("#8fa9c9","#fff4e2"),A1=$p("#a9c1e8","#ffe7c4"),E1=[new ue("#0b1424"),new ue("#9cc4dd").multiply(new ue("#a8b0a4"))],C1=$p("#0d1318","#4d6034"),aT=new E(17,18,13),lT=new E(-9,11,-12),cT=new E(20,11,-10),R1=[[Xg,"#97a878","#39475a"],[I.tas,I.tas.color,Fi==="b"?"#3a3b3f":"#56555a"],[I.dis,I.dis.color,"#8d7d66"],[et.dis,et.dis.color,"#8d7d66"],[et.cati,et.cati.color,"#1e2225"],[et.kiremit,et.kiremit.color,"#1e2225"],[I.tepe,I.tepe.color,Fi==="a"?"#a9a8ab":"#2a2624"]].map(([i,e,t])=>({m:i,r:[new ue(t),new ue(e)]})),Js={f:0,g:0};function hT(i){let e=re.x,t=re.z,n=0,s=0,r=h=>gl.has(h);if(r("ArrowLeft")&&(re.yaw+=1.9*i),r("ArrowRight")&&(re.yaw-=1.9*i),(r("KeyW")||r("ArrowUp"))&&(s=1),(r("KeyS")||r("ArrowDown"))&&(s=-1),r("KeyA")&&(n=-1),r("KeyD")&&(n=1),n||s){re.yol=[],re.son=null;let h=Math.hypot(n,s),u=1.7*i/h,d=Math.sin(re.yaw),f=Math.cos(re.yaw),p=(-d*s+f*n)*u,_=(-f*s-d*n)*u;ip(re.x,re.z,p,_)&&Dr[vh(re.x+p,re.z)]&&(re.x+=p),ip(re.x,re.z,p,_)&&Dr[vh(re.x,re.z+_)]&&(re.z+=_)}else if(re.yol.length){let[h,u]=re.yol[0],d=h-re.x,f=u-re.z,p=Math.hypot(d,f),_=1.75*i;p<=_?(re.x=h,re.z=u,re.yol.shift()):(ip(re.x,re.z,d,f)&&(re.x+=d/p*_,re.z+=f/p*_),re.don&&(re.yaw+=Ap(Math.atan2(-d,-f),re.yaw)*Math.min(1,4*i),re.pitch=In(re.pitch,-.12,3,i)))}else if(re.son){let h=Ap(re.son[0],re.yaw);re.yaw+=h*Math.min(1,4*i),re.pitch=In(re.pitch,re.son[1],4,i),Math.abs(h)<.01&&(re.son=null)}let o=Up(re.x,re.z);o!==vt&&(vt=o,Bi(),ul());let a=Math.min(Math.hypot(re.x-e,re.z-t),2.5*i);Js.f=(Js.f+a*2*J/1.6)%(2*J),Js.g=ei?0:In(Js.g,a>.2*i?1:0,a>.2*i?5:7,i);let l=-Math.cos(2*Js.f)*.01*Js.g,c=Math.sin(Js.f)*.0075*Js.g;Qe.position.set(re.x+Math.cos(re.yaw)*c,bh+l,re.z-Math.sin(re.yaw)*c),Qe.quaternion.setFromEuler(yp.set(re.pitch+l*.12,re.yaw,-c*.22))}var Ih=[...se("etler").children].map(i=>({b:i,ad:i.dataset.o,r:xi.find(e=>e.ad===i.dataset.o).r})),$a=new Ii,Fg=new E,uT=i=>{$a.origin.copy(Qe.position),$a.direction.copy(i).sub(Qe.position);let e=$a.direction.length()-.3;return $a.direction.normalize(),!Ep.some(t=>$a.intersectBox(t,Fg)&&Fg.distanceTo(Qe.position)<e)},sp=46,er=[],dT=i=>{let e=i?Ih.map(t=>t.b).filter(t=>t.k&&t.k.w):[];for(let t=0;t<14;t++){let n=!1;for(let s=0;s<e.length;s++)for(let r=s+1;r<e.length;r++){let o=e[s].k,a=e[r].k,l=a.x-o.x,c=a.y-o.y,h=(o.w+a.w)/2+4-Math.abs(l),u=(o.h+a.h)/2+4-Math.abs(c);if(!(h<=0||u<=0))if(n=!0,u<=h){let d=u/2*(c<0?-1:1);o.y-=d,a.y+=d}else{let d=h/2*(l<0?-1:1);o.x-=d,a.x+=d}}for(let s of e)s.k.x=Sn.clamp(s.k.x,s.k.w/2+4,On-s.k.w/2-4),s.k.y=Sn.clamp(s.k.y,On<700?84:110,Qn-(On<700?84:110));if(!n)break}for(let t=0;t<40;t++){let n=!1;for(let s=0;s<er.length;s++){let r=er[s];for(let o=s+1;o<er.length;o++){let a=er[o],l=a.px-r.px,c=a.py-r.py,h=Math.hypot(l,c);if(h>=sp-.2)continue;n=!0,h<.01&&(l=1,c=0,h=1);let u=(sp-Math.min(h,sp))/2/h;r.px-=l*u,r.py-=c*u,a.px+=l*u,a.py+=c*u}for(let o of e){let a=r.px-o.k.x,l=r.py-o.k.y,c=o.k.w/2+18-Math.abs(a),h=o.k.h/2+18-Math.abs(l);c<=0||h<=0||(n=!0,h<=c&&t<20?r.py+=h*(l<0?-1:1):r.px+=c*(a<0?-1:1))}}for(let s of er)s.px=Sn.clamp(s.px,24,On-24),s.py=Sn.clamp(s.py,70,Qn-86);if(!n)break}};hn.shadow.autoUpdate=!1;hn.shadow.needsUpdate=!0;var rp=0,Bg=null,fT=i=>{rp+=i;let e=lt.some(t=>t.ciz&&t.tur!=="isi"&&Math.abs(t.k-t.acik)>.004);(Bg!==Kn.visible||rp>(e?.03:.25))&&(Bg=Kn.visible,rp=0,hn.shadow.needsUpdate=!0)},I1={ara:13},zg=0;function pT(i=0){if(i-zg<I1.ara)return;zg=i;let e=Math.min(sT.getDelta(),.05);if(Zn?.sabit){if(!Zn.oturdu){Zn.oturdu=!0;for(let t=0;t<240;t++)nr=Zn.T,Vg(.05);se("ipucu").style.opacity=je==="ust"?1:0,setTimeout(()=>window.halHazir=!0,2500)}nr=Zn.T-e}Vg(e),P1(),ws.render(e),Ph.ciz?.()}function P1(){let i=je==="ic"?.06:Sn.clamp((Qe.position.distanceTo(Oi)-14)*.12,.06,3);Math.abs(i-Qe.near)>.02*Qe.near&&(Qe.near=i,Qe.updateProjectionMatrix())}function Vg(i){nr+=i;let e=je==="ic",t=e&&vt!=="Bahce",n=+Ut,s=t&&n?lt.find(h=>h.tur==="panjur"&&h.oda===vt)?.k??1:1;if(IS(),$t){$t.t=Math.min(1,$t.t+i/2.8);let h=1-$t.t,u=h*h*h;Ch(fl()+($t.u-fl())*u,$t.k*u),$t.t===1&&_l()}else if(je==="ust")Rh?iT(i):ti.update();else if(tr){let h=tr;h.t=Math.min(1,h.t+i/1.7);let u=h.t*h.t*(3-2*h.t);Qe.position.lerpVectors(h.p0,h.p,u),Qe.quaternion.slerpQuaternions(h.q0,h.q,u),Qe.fov=h.f0+(h.fov-h.f0)*u,Qe.updateProjectionMatrix(),h.t===1&&(tr=null,h.bit())}else e&&hT(i);for(let h of Ui){let u=h.p**1.4;for(let d of[h,...h.ek])d.l.intensity=In(d.l.intensity,h.acik?u*d.tam*(n?.22:1)*(e?1:1+.9*Ms):0,7,i);for(let d of h.amp)d.emissiveIntensity=In(d.emissiveIntensity,h.acik?u*(d.side===Ct?n?.35:.5:3):0,7,i)}let r=Ui.filter(h=>h.oda===vt&&!h.dis&&h.amp.length),o=e?r.reduce((h,u)=>h+(u.acik?u.p**1.4:0),0)/Math.max(1,r.length):0,a=xi.find(h=>h.ad===vt)?.r;a&&el.position.set(a[0]+a[2]/2,1.5,a[1]+a[3]/2),el.intensity=In(el.intensity,e?o*(/Salon|Banyo/.test(vt)?3.2:2.1)+n*({Salon:6,Banyo:5.7,Mutfak:3.8}[vt]||2.2)*(.12+.88*s):0,5,i),el.color.set(n&&!o?"#fff4e6":"#ffcf9f"),Xo.intensity=In(Xo.intensity,t?n?.3+1.3*s:.34:n?.85:.5+.35*Ms,3,i),Xo.color.lerp(t&&!n?rT:w1[n],.08),hn.intensity=In(hn.intensity,n?t?6.2:3.4:.75,3,i),hn.color.lerp(A1[n],.05),hn.position.lerp(n&&t?/Oda|Banyo/.test(vt)?cT:lT:aT,.12),Ze.background.lerp(E1[n],.05),Cr.color.lerp(e&&n?oT:C1[n],.08);for(let h of R1)h.m.color.lerp(h.r[n],.06);Ze.environmentIntensity=In(Ze.environmentIntensity,n?.14+.36*s:t?.2:.5,3,i),dl.material.opacity=re.yol.length&&!re.don?.9:In(dl.material.opacity,0,5,i);{let h=!n&&!e?Ui.filter(u=>u.acik&&!u.dis&&u.oda!=="Bahce").length/10*Ms:0;I.cam.emissiveIntensity=In(I.cam.emissiveIntensity,h*2.4,4,i),et.cam.emissiveIntensity=In(et.cam.emissiveIntensity,h*1.5,4,i)}pS(i),Li.yer.opacity=Li.amp.emissiveIntensity/3*(n?.12:1),Li.m.visible=Li.yer.opacity>.01,LS(i);for(let h of lt)h.ciz&&(h.k=In(h.k,+h.acik,h.hiz||6,i),h.ciz(h,ei?0:nr,i));TS(),lh.uniforms.t.value=ei?0:nr,lh.uniforms.p.value=In(lh.uniforms.p.value,n?.95:.3+o*.45,4,i);let l=(Og+=i)>.5;l&&(Og=0,Wt(),kr.bak()),jo.kare(l),fT(i),Qe.updateMatrixWorld();let c=je==="ust"&&!$t;if(je==="ust")for(let{b:h,ad:u,r:d}of Ih)(u==="Bahce"?$s.set(7.4,.1,14.2):$s.set(d[0]+d[2]/2,.6,d[1]+d[3]*.66)).project(Qe),h.k={x:($s.x+1)/2*On,y:(1-$s.y)/2*Qn,w:h.offsetWidth-(Th()&&h.offsetWidth?10:0),h:h.offsetHeight-(Th()?12:0)};er.length=0;for(let h of lt){if(e?m1(h)&&uT(h.vur.center):c&&zS(h)){$s.copy(h.vur.center).project(Qe);let f=($s.x+1)/2*On,p=(1-$s.y)/2*Qn;h.gor=$s.z<1&&f>20&&f<On-20&&p>(e?90:50)&&p<Qn-(e?90:70),h.gor&&(h.px=f,h.py=p,er.push(h))}else h.gor=!1;let d=h.gor?"visible":"hidden";h.nokta.style.visibility!==d&&(h.nokta.style.visibility=d)}if(dT(je==="ust"),je==="ust")for(let{b:h}of Ih)h.style.transform=`translate(${(h.k.x-h.k.w/2).toFixed(1)}px,${(h.k.y-h.k.h/2).toFixed(1)}px)`;for(let h of er)h.nokta.style.transform=`translate(${(h.px-22).toFixed(1)}px,${(h.py-22).toFixed(1)}px)`;Ph.kare(i)}var Ph=(()=>{let i={kare(){},sec(){}};if(typeof EVSIZ<"u"||!window.CAM||matchMedia("(prefers-reduced-transparency: reduce)").matches||matchMedia("(prefers-contrast: more)").matches)return i;let e=CAM.getGlassEngine();if(!e)return i;e.prepare();let t=document.createElement("canvas"),n=t.getContext("2d",{alpha:!1}),s=[],r=b=>{let M=new ue(b).convertLinearToSRGB();return[M.r,M.g,M.b]},o={isik:r("#ffc247"),risk:r("#d3231f"),beyaz:r("#ffffff")},a=null,l=0,c=r("#0d161b"),h={koyu:!0},u=document.createElement("canvas"),d=u.getContext("2d",{willReadFrequently:!0}),f=null;u.width=192;let p=b=>{let M=b.pressArea.getBoundingClientRect(),C=f.width/a.width,N=Math.max(0,Math.floor((M.left-a.left)*C)),k=Math.max(0,Math.floor((M.top-a.top)*C)),O=Math.min(f.width,Math.ceil((M.right-a.left)*C)),X=Math.min(f.height,Math.ceil((M.bottom-a.top)*C)),z=[];for(let $=k;$<X;$++)for(let de=N;de<O;de++){let _e=($*f.width+de)*4;z.push((.2126*f.data[_e]+.7152*f.data[_e+1]+.0722*f.data[_e+2])/255)}if(!z.length)return b.a;z.sort(($,de)=>$-de);let ne=z[Math.floor(z.length*.85)],H=.118+ne*(.955-.466*ne);return Math.max(0,Math.min(.5,(H-.43)/(H-.08)))},_=(b,M)=>{let C=document.createElement("canvas"),N={a:.2,canvas:C,ctx:C.getContext("2d"),dirty:!0,visible:!1,flash:M.flash??1,pressArea:b,step:()=>!1,drawn(){b.dataset.cam="var"},lost(){delete b.dataset.cam}};C.className="cam",C.setAttribute("aria-hidden","true"),b.append(C);let k=0,O=0,X=()=>{k=M.boy||b.offsetWidth,O=M.boy||b.offsetHeight-(M.kis||0),N.dirty=!0,e.wake()};return new ResizeObserver(X).observe(b),N.lens=()=>{if(!k||!O)return null;let z=M.hal(),ne=O/120,H=CAM.faceOf("frosted",k,O,z.koyu,!1,l),$=Math.ceil(2.5*Math.max(10,H.shadow.sigma))+2,de=k+2*$,_e=O+2*$+H.shadow.y;H.tint=z.tint?{color:z.tint,alpha:z.a}:{color:c,alpha:N.a},M.boy&&(H.shine*=1.7,H.sheen*=2.4,H.shadow={y:3,sigma:5,alpha:.3});let Ne=b.getBoundingClientRect(),ct=Ne.left+(Ne.width-k)/2-$,j=Ne.top+(Ne.height-O)/2-$,le=z.koyu?[.07,.1,.12]:[.92,.94,.94];return{left:(b.offsetWidth-k)/2-$-b.clientLeft,top:(b.offsetHeight-O)/2-$-b.clientTop,width:de,height:_e,unit:ne,cx:$+k/2,cy:$+O/2,hx:k/2,hy:O/2,radius:999,bodyX:0,bevel:50.4,face:H,shadow:.066,shadowSoftness:20.4,shadowOffset:11,strength:1,color:le,surface:le,edgeClear:.2,cursorLight:!0,pointerLight:!0,refraction:{paint(Te){Te.fillStyle="#223",Te.fillRect(0,0,de,_e),Te.drawImage(t,a.left-ct,a.top-j,a.width,a.height)},refract:44,magnify:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frost:0,blur:H.frost},screenX:Ne.left+Ne.width/2,screenY:Ne.top+Ne.height/2,scale:1}},N.gor=M.gor,N.hal=M.hal,N.son="",s.push(N),e.add(N),N},g=()=>h;for(let b of lt)_(b.nokta,{boy:42,gor:()=>b.gor&&!$t,hal:()=>es(b)?{koyu:!0,tint:o.risk,a:.88}:b.acik&&b.tur!=="kilit"?{koyu:!1,tint:b.tur==="lamba"?o.isik:o.beyaz,a:b.tur==="lamba"?.84:.86}:h});for(let b of Ih)_(b.b,{kis:8,gor:()=>je==="ust"&&!$t&&!b.b.hidden,hal:()=>b.b.classList.contains("riskli")?{koyu:!0,tint:o.risk,a:.88}:g()});let m=document.querySelector(".panel header"),v=matchMedia("(min-width:900px)");_(m,{flash:0,gor:()=>v.matches,hal:g}),_(se("gun"),{gor:()=>!0,hal:g});for(let b of["modlar","odalar"]){let M=document.createElement("i");M.className="mercek",se(b).prepend(M),_(se(b),{flash:0,gor:()=>!se(b).hidden&&On>=600,hal:g})}let x=()=>{for(let b of["modlar","odalar"]){let M=se(b).querySelector(".mercek"),C=se(b).querySelector("[aria-pressed=true]");M&&C&&C.offsetWidth?(M.style.width=C.offsetWidth+"px",M.style.transform="translateX("+C.offsetLeft+"px)",M.style.opacity=1):M&&(M.style.opacity=0)}};new ResizeObserver(x).observe(se("sahne")),document.fonts?.ready.then(x);let y=0,A=new ke,S=()=>{if(a=se("sahne").getBoundingClientRect(),!a.width)return;let b=!A.equals(Qe.matrixWorld);A.copy(Qe.matrixWorld);let M=!1;for(let C of s){let N=!!C.gor();if(N!==C.visible&&(C.visible=N,C.dirty=!0,M=!0),!N)continue;let k=C.hal(),O=k.koyu+"|"+(k.tint?k.tint.join()+k.a:"");O!==C.son&&(C.son=O,C.dirty=!0,M=!0)}(b||M||++y%4===0)&&(P=!0)},P=!1,R=0;return{kare:S,sec:x,ciz(){if(!P)return;P=!1;let b=Math.round(a.width),M=Math.round(a.height);if((t.width!==b||t.height!==M)&&(t.width=b,t.height=M),n.drawImage(un,0,0,b,M),++R%3===1){let C=Math.max(1,Math.round(192*M/b));u.height!==C&&(u.height=C),d.drawImage(t,0,0,192,C),f=d.getImageData(0,0,192,C)}if(f)for(let C of s)C.visible&&(C.a+=(p(C)-C.a)*.3);for(let C of s)C.visible&&(C.repaint=!0);e.wake()}}})(),D1=new Bt(4,4,{type:an,samples:4}),mT=new Set(Ze.children),gT=()=>{let i=new Set,e=new Set([...Pr].map(t=>dh[t]).filter(Boolean));e.size&&Ze.traverse(t=>{for(let n of[t.material].flat())if(n&&!i.has(n)){i.add(n);for(let s of["map","normalMap","roughnessMap","metalnessMap","aoMap"])e.has(n[s])&&(n[s]=null,n.needsUpdate=!0)}})};function _T(){let i=n=>JSON.stringify([n.type,n.name,n.color?.getHex(),n.roughness,n.metalness,n.side,n.alphaTest,n.envMapIntensity,n.normalScale?.toArray(),n.emissive?.getHex(),...["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","alphaMap"].map(s=>n[s]?.uuid)]),e=new Map,t=new E;for(let n of Ze.children)mT.has(n)||(n.updateMatrixWorld(!0),n.traverse(s=>{if(!s.isMesh||s.isSkinnedMesh||s.isInstancedMesh||Array.isArray(s.material)||s.material.transparent||!s.visible)return;t.setFromMatrixPosition(s.matrixWorld);let r=[s.geometry.uuid,i(s.material),Up(t.x,t.z),s.castShadow,s.matrixWorld.determinant()<0].join();(e.get(r)||e.set(r,[]).get(r)).push(s)}));for(let n of e.values()){if(n.length<2)continue;let s=n[0],r=new ji(s.geometry,s.material,n.length);r.castShadow=s.castShadow,r.receiveShadow=s.receiveShadow,n.forEach((o,a)=>{r.setMatrixAt(a,o.matrixWorld),o.removeFromParent()}),Ze.add(r)}}var yT=new Promise(i=>{Ss.onLoad=i,setTimeout(i,45e3)}),Ar=null,Qs=76,tl=i=>(i-48)/102,L1=!ei&&!Zn&&!location.hash;L1&&(async()=>{let i=s=>new Promise(r=>{let o=()=>dh[s].image?.width||Pr.has(s)?r():setTimeout(o,60);o()});if(await Promise.all(Object.keys(dh).map(i)),window.hazir||Ar===!1)return;{let s=+Ut;Ze.background.copy(E1[s]),Cr.color.copy(C1[s]);for(let r of R1)r.m.color.copy(r.r[s]);Xo.color.copy(w1[s]),hn.color.copy(A1[s]),Xo.intensity=s?.85:.5,hn.intensity=s?3:.75,Ze.environmentIntensity=.5;for(let r of Ui){let o=r.p**1.4;for(let a of[r,...r.ek])a.l.intensity=r.acik?o*a.tam:0;for(let a of r.amp)a.emissiveIntensity=r.acik?o*(a.side===Ct?.5:3):0}}for(let s of["etler","noktalar"])se(s).style.visibility="hidden";document.body.classList.add("giris"),$t={u:Qs,k:tl(Qs),t:0},Ch(Qs,tl(Qs)),qt.setRenderTarget(D1);let e=qt.compileAsync(Ze,Qe);if(qt.setRenderTarget(null),await e,Ar===!1)return;let t=Qs,n=0;Ar=s=>{if(!Ar)return;let r=Math.min(.05,(s-n)/1e3||0);if(s-n>28){n=s;let o=Qs-8*(window.yukOran||0);t+=(o-t)*(1-Math.exp(-1.6*r)),Ch(t,tl(t)),$t.u=t,$t.k=tl(t),ws.render(r),se("ev").classList.add("cizili")}requestAnimationFrame(Ar)},requestAnimationFrame(Ar)})();Promise.all([xS,yT,bS]).then(async()=>{performance.mark("indi"),gT(),Ze.updateMatrixWorld(!0),_T();let i=new Map;for(let e of il){let t=e.material.uuid+e.castShadow;(i.get(t)||i.set(t,{m:e.material,c:e.castShadow,L:[]}).get(t)).L.push(e)}for(let{m:e,c:t,L:n}of i.values()){let s=Wc(n.map(o=>{let a=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);for(let l of Object.keys(a.attributes))/^(position|normal|uv)$/.test(l)||a.deleteAttribute(l);return a.morphAttributes={},a})),r=new Xe(s,e);r.castShadow=t,r.receiveShadow=!0,Ze.add(r);for(let o of n)o.geometry.dispose(),o.removeFromParent()}for(let e of Ui)e.l.castShadow&&(e.l.shadow.autoUpdate=!1,e.l.shadow.needsUpdate=!0);se("yuk").textContent=METIN.isikYak;{let e=[Kn,As];e.forEach(n=>n.visible=!0),qt.setRenderTarget(D1);let t=qt.compileAsync(Ze,Qe);qt.setRenderTarget(null),e.forEach(n=>n.visible=!1),await t}if(performance.mark("derlendi"),L1&&($t||($t={u:Qs,k:tl(Qs),t:0}),Ar=!1,ti.enabled=!1),ws.render(0),performance.mark("cizildi"),kr.kur(),Zn){Ut!==Zn.gunduz&&se("gun").click();let e=()=>{Zn.sabit=!1};addEventListener("pointerdown",e),addEventListener("keydown",e)}Bi(),ul(),qt.setAnimationLoop(pT),jo.basla();for(let e of["etler","noktalar"])se(e).style.visibility="";se("yuk").style.opacity=0,setTimeout(()=>se("yuk").remove(),900),window.hazir=!0,se("ev").classList.add("cizili","yakin"),$t||se("ev").classList.add("hazir"),Pr.size&&ar(METIN.eksikEsya)}).catch(i=>{console.error(i),window.evMesaj?.(METIN.hata.baslik,METIN.hata.indirme),kr.kur()});un.addEventListener("webglcontextlost",()=>{qt.setAnimationLoop(null),window.evMesaj?.(METIN.hata.durdu,METIN.hata.durduNe)});if(typeof EVSIZ<"u"){document.body.classList.add("evsiz");for(let t of["etler","noktalar","modlar","olcek","ipucu"])se(t).style.display="none";kr.kur(),Bi();let i=0,e=()=>{if(tr){let n=tr;tr=null,n.bit()}let t=re.yol.at(-1);if(t&&([re.x,re.z]=t,re.yol=[]),re.son=null,je==="ic"){let n=Up(re.x,re.z);n!==vt&&(vt=n,Bi(),Wt())}};setInterval(()=>{e(),nr+=.1;for(let n of lt)n.ciz&&(n.k=+n.acik,n.ciz(n,nr,.1));let t=++i%5===0;t&&(Wt(),kr.bak()),jo.kare(t)},100),jo.basla(),window.hazir=!0}window.hane={KAPI:Fr,PANJUR:Cp,kilit:Er,Durum:kr,HIZ:I1,CZ:lt,cevir:Hr,tub:mt,renderer:qt,scene:Ze,cam:Qe,kontrol:ti,ben:re,LMB:Ui,odaya:sr,yukari:Wh,sahneSec:Hp,geriAl:Wp,modSec:Sh,Gi:Dr,hucre:vh,yolBul:Np,BAK:f1,odaWatt:hl,get kip(){return je},get oda(){return vt},get mod(){return xe},get gunduz(){return Ut}};})();
