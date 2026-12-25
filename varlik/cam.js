/* Liquid Glass UI, (c) 2026 Bilal Abdullah Gursen, MIT. Buzlu cam: moerat's Liquid Glass, (c) 2026 Glass HQ, unzoid, ktiays (UiUi, IPR, Respring), MIT. Tam metin: arac/cam/LICENSE ve glass-surface.tsx */
var CAM=(()=>{var zt=Object.defineProperty;var uo=Object.getOwnPropertyDescriptor;var co=Object.getOwnPropertyNames;var ho=Object.prototype.hasOwnProperty;var fo=(p,a)=>{for(var E in a)zt(p,E,{get:a[E],enumerable:!0})},mo=(p,a,E,S)=>{if(a&&typeof a=="object"||typeof a=="function")for(let X of co(a))!ho.call(p,X)&&X!==E&&zt(p,X,{get:()=>a[X],enumerable:!(S=uo(a,X))||S.enumerable});return p};var bo=p=>mo(zt({},"__esModule",{value:!0}),p);var Mo={};fo(Mo,{faceOf:()=>Aa,getGlassEngine:()=>Ra,stepSpring:()=>Pe});function Pe(p,a,{omega:E,zeta:S},X){let q=p.x-a;if(S>.9995){let K=p.v+E*q,re=Math.exp(-E*X);p.x=a+(q+K*X)*re,p.v=(p.v-E*K*X)*re}else{let K=E*Math.sqrt(1-S*S),re=(p.v+S*E*q)/K,Y=Math.exp(-S*E*X),Ce=Math.cos(K*X),ge=Math.sin(K*X),xe=(q*Ce+re*ge)*Y;p.x=a+xe,p.v=Y*K*(re*Ce-q*ge)-S*E*xe}let V=Math.max(1,Math.abs(a)),oe=Math.abs(p.x-a)<5e-4*V&&Math.abs(p.v)<.005*V;return oe&&(p.x=a,p.v=0),!oe}var Je={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},M={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Ot={...Je,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},po={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ka={...Je,stack:3.5,hold:.5},To={...Ot,stack:ka.stack,hold:ka.hold},j={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var B={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},pe={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function go(p){return pe.on?Math.min(Math.max(pe.reach*p,pe.reachMin),Math.max(pe.reachMin,pe.reachMax)):0}var Ut=new WeakSet;function Fa(p,a,E=.55){return a>0?Math.sign(p)*a*(1-1/(Math.abs(p)*E/a+1)):0}var Ue=(p,a,E)=>p+(a-p)*E,w=(p,a=0,E=1)=>Math.max(a,Math.min(E,p)),gt=(p,a,E)=>{let S=w((E-p)/(a-p));return S*S*(3-2*S)};var xo=120,Ca=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],wo=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,vo=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,La=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
#ifdef FACE
uniform vec4 uTab;
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
// How much its light leans to the pointer's side; under 0, the light is the kit's own.
uniform float uFaceAim;
// How much of the glass is the face (under 1: laid over the lens's own), how far its frost gathers,
// and how far past the body it fades out over a blob.
uniform vec3 uFaceMore;
// Coloured glass: its colour and how much of it. How far the rim parts the colours; 1 = corners that ease into the edges.
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
// The frame of a Card on another glass (GlassLens.frame): its light, its dark line; how much of it the body takes; 1 = there is one.
uniform vec4 uFrame;
uniform vec2 uFrameOn;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
// The lifted lens of a tab bar (GlassTabBar): the optics of github.com/unzoid/liquid-glass (MIT,
// notice in glass-tab-bar-motion.ts), its numbers as they stand, in CSS px. Two rays per point:
// the bar and the page behind it pass round the lens, not magnified, pushed out past the rim
// they were near (so the bar's own edge bends in towards the middle), while the labels on the
// front layer are magnified and curl in at the rim.
// uTab: how far the lens is up, its size with it, the magnification, 1 = dark glass.
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
// A thin line that fades out from the edge towards positive d.
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
// A gaussian edge: 0 far below x, 1 far above it.
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// The light on a frosted face, from straight above: a faint shade inside the lit edge and along
// the flanks, a sheen just inside the top and the bottom, and a thin line of light on the rim.
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  // (Below 0: the kit's own light is laid on it instead, in main.)
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  // (follow: how much of it comes from the pointer's side, on the glass that asks for it.)
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  // The side the pointer is on is the lit one, the far side only answers it.
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
// The dark line just outside the rim, over what lies there: darkest on the flanks.
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
// A capsule: the way out at a point, and how far out it is.
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  // (On dark glass the ink takes some of the light behind it.)
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
// What the lens shows at a point. (Its light, rim and shadow are the kit's own, or tabFace's.)
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  // The colours part along the rim: seven images, each in its share of the spectrum.
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
// The lens over a bar with a frosted face: its light goes with the bar's. Outside it, a soft ring
// of shadow just past its lower edge, and a hairline round it.
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
// Corners that ease into the edges: a squircle at smoothing 0.8125, that of
// github.com/unzoid/liquid-glass (corners.glsl, MIT, notice in glass-surface.tsx), its fit as it
// stands. A corner of radius r keeps a circular arc in its middle and leaves it over a stretch that
// reaches (1 + s) r along each edge; a side too short for that eases in less (s). psi: the angle
// round the arc's centre from the edge's own axis. Returns rho / r and its slope.
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  // The corner lies between the rays (1, -s.y) and (-s.x, 1).
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

#ifdef FACE
// The frost of a frosted face: as frosted, averaged as colour^gamma (uFaceBend.w).
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
// A frosted face at a point (design units) d from the rim, n the way out there. frost: what lies behind,
// already bent and blurred. The tone, the colour around it caught by the rim, and the light.
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  // (No lift: clear glass, which has no tone of its own.)
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  // The outermost point sees both sides of the edge.
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  // Colour brighter than what is under the rim, up to 60px off, spills onto it.
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    // (Read from the picture of the surroundings: the glass's own ends well before that.)
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      // Sharp glass: a narrow fan of points, so that one stroke counts for little.
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  // Laid over the lens's own glass: that one is drawn too, and has the frost's own pass to itself.
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  // Where the frame of a Card goes: all of the shape, or what came out of the body.
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      // The light of a press is the kit's own (GLOW, LIGHT).
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
    }
  }
#endif

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    // Under the kit's own light: everything below is what liquid glass gets.
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    // Colour brighter than what is under the rim spills onto it, as on the Card. (It is read from
    // the glass's own picture of the page, so from no further off than that has room for.)
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function yo(){let p=document.createElement("canvas"),a=p.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a)return null;let E=(e,t)=>{let r=a.createShader(e);return r?(a.shaderSource(r,t),a.compileShader(r),r):null},S=E(a.VERTEX_SHADER,wo),X=E(a.FRAGMENT_SHADER,La),q=a.createProgram();if(!S||!X||!q)return null;if(a.attachShader(q,S),a.attachShader(q,X),a.linkProgram(q),!a.getProgramParameter(q,a.LINK_STATUS)){for(let e of[S,X])a.getShaderParameter(e,a.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",a.getShaderInfoLog(e));return null}a.useProgram(q),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let V=a.getAttribLocation(q,"a");a.enableVertexAttribArray(V),a.vertexAttribPointer(V,2,a.FLOAT,!1,0,0);let oe=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},K=e=>{a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,e?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)},re=e=>{let t=a.createTexture();return a.bindTexture(a.TEXTURE_2D,t),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4)),K(e),e&&a.generateMipmap(a.TEXTURE_2D),t},Y=oe(),Ce=(e,t,r,n)=>e.tex&&e.w===t&&e.h===r?(a.bindTexture(a.TEXTURE_2D,e.tex),!1):(e.tex&&a.deleteTexture(e.tex),e.tex=a.createTexture(),a.bindTexture(a.TEXTURE_2D,e.tex),K(n),a.texStorage2D(a.TEXTURE_2D,n?Math.floor(Math.log2(Math.max(t,r)))+1:1,a.RGBA8,t,r),e.w=t,e.h=r,!0),ge=(e,t,r,n)=>{let l=t.width,s=t.height;if(Ce(e,l,s,r)&&(n=null),n&&Y.ctx){let o=Math.min(l,Math.max(Y.canvas.width,n.w)),d=Math.min(s,Math.max(Y.canvas.height,n.h));(Y.canvas.width!==o||Y.canvas.height!==d)&&(Y.canvas.width=o,Y.canvas.height=d),n={x:Math.min(n.x,l-o),y:Math.min(n.y,s-d),w:o,h:d};let h=Y.ctx;h.globalCompositeOperation="copy",h.imageSmoothingEnabled=!1,h.drawImage(t,n.x,n.y,n.w,n.h,0,0,n.w,n.h),a.texSubImage2D(a.TEXTURE_2D,0,n.x,s-n.y-n.h,a.RGBA,a.UNSIGNED_BYTE,Y.canvas)}else n=null,a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,t);return r&&a.generateMipmap(a.TEXTURE_2D),n??null},xe=oe(),Le=oe();if(!xe.ctx||!Le.ctx)return null;let ke=12,we=new Map,_t=0,Ht=(e,t)=>{let r=oe();return r.canvas.width=e,r.canvas.height=t,r},Pa=(e,t,r,n)=>{let l=`${e}x${t}|${r}x${n}`,s=we.get(l);if(!s){if(we.size>=ke){let o="",d=1/0;for(let[b,g]of we)g.used<d&&([o,d]=[b,g.used]);let h=we.get(o);for(let b of h?[h.back,h.front]:[])b&&(b.canvas.width=b.canvas.height=0);we.delete(o)}we.set(l,s={back:Ht(e,t),front:null,used:0})}return r&&!s.front&&(s.front=Ht(r,n)),s.used=++_t,s},Na={most:2},Ga=(e,t)=>{let r=e.refraction;if(!r||e.blob?.material||w(r.blurMix??1)<1)return 0;let n=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return n>0?w(Math.floor(Math.log2(n*.8)-.5),0,Na.most):0},Qe=new Map,ve=oe();if(!ve.ctx)return null;let vt=[],he=new Map,se=.5,et=new Set,It=.25,Da=2,Re=document.createElement("canvas"),Oe=Re.getContext("2d",{willReadFrequently:!0}),za=e=>{if(!Oe)return null;let t=Math.max(1,Math.round(e.width*It)),r=Math.max(1,Math.round(e.height*It));return(Re.width<t||Re.height<r)&&(Re.width=Math.max(Re.width,t),Re.height=Math.max(Re.height,r)),Oe.globalCompositeOperation="copy",Oe.imageSmoothingQuality="high",Oe.drawImage(e,0,0,e.width,e.height,0,0,t,r),Oe.getImageData(0,0,t,r).data},Ua=(e,t)=>{if(e.length!==t.length)return!0;for(let r=0;r<e.length;r++)if(Math.abs(e[r]-t[r])>Da)return!0;return!1},Xe,yt=()=>{if(Xe!==void 0)return Xe;Xe=null;let e=E(a.FRAGMENT_SHADER,vo),t=a.createProgram(),r=a.createFramebuffer();return!e||!t||!r||(a.attachShader(t,S),a.attachShader(t,e),a.bindAttribLocation(t,V,"a"),a.linkProgram(t),!a.getProgramParameter(t,a.LINK_STATUS))?null:(a.useProgram(t),a.uniform1i(a.getUniformLocation(t,"uWas"),4),a.uniform1i(a.getUniformLocation(t,"uNext"),5),a.useProgram(Q.program),Xe={program:t,at:a.getUniformLocation(t,"uMix"),fbo:r,sure:!1})},tt=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},Oa=(e,t,r,n)=>{let l=yt();if(!l)return tt(e);if(a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,e.was.tex),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,e.next.tex),a.activeTexture(a.TEXTURE2),Ce(e.pic,e.w,e.h,!0),a.bindFramebuffer(a.FRAMEBUFFER,l.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e.pic.tex,0),!l.sure&&(l.sure=!0,a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE))return a.bindFramebuffer(a.FRAMEBUFFER,null),Xe=null,tt(e);a.viewport(0,0,e.w,e.h),a.useProgram(l.program),a.uniform4f(l.at,e.dx,e.dy,t,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(Q.program),a.viewport(0,0,r,n),a.generateMipmap(a.TEXTURE_2D)},Mt=400,Xa=2e3,at=!1,Wt=!1,_e={back:re(!0),front:re(!1)};a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,_e.front),a.activeTexture(a.TEXTURE0);let _a=120,St={reach:48,after:600};a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let ot={area:15e4,sigma:5,texel:2.5,most:3},P={tex:null,fbo:null,w:0,h:0,broken:!1},Ha=(e,t)=>{if(P.broken)return!1;if(P.tex&&P.w>=e&&P.h>=t)return!0;let r=Math.max(P.w,e),n=Math.max(P.h,t);return P.tex&&a.deleteTexture(P.tex),P.tex=a.createTexture(),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,P.tex),K(!1),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,r,n),P.fbo??=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,P.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,P.tex,0),P.broken=a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE,a.bindFramebuffer(a.FRAMEBUFFER,null),P.w=r,P.h=n,!P.broken},qt=e=>(a.useProgram(e),a.uniform1i(a.getUniformLocation(e,"uBack"),0),a.uniform1i(a.getUniformLocation(e,"uFront"),1),a.uniform1i(a.getUniformLocation(e,"uAround"),2),a.uniform1i(a.getUniformLocation(e,"uFrostPic"),3),{program:e,at:new Map,held:new Map,frostPassAt:a.getUniformLocation(e,"uFrostPass"),frostPassHeld:0}),rt=qt(q),Q=rt,ie,Vt=()=>{if(ie!==void 0)return;ie=null;let e=E(a.FRAGMENT_SHADER,La.replace(`
`,`
#define FACE
`)),t=a.createProgram();!e||!t||(a.attachShader(t,S),a.attachShader(t,e),a.bindAttribLocation(t,V,"a"),a.linkProgram(t),ie={started:t})},Ia=()=>(Vt(),ie?ie.ready?ie.ready:a.getProgramParameter(ie.started,a.LINK_STATUS)?ie.ready=Q=qt(ie.started):(console.warn("[liquid-glass] the frosted surface failed to compile",a.getAttachedShaders(ie.started)?.map(e=>a.getShaderInfoLog(e)).join(" ")),ie=null,rt):rt),Wa=e=>{let{at:t}=Q;return t.has(e)||t.set(e,a.getUniformLocation(Q.program,e)),t.get(e)??null},ye=[],Ne=[],He=[],c=(e,t,r,n,l)=>{Ne.push(e),He.push(r===void 0?1:n===void 0?2:l===void 0?3:4),ye.push(t,r??0,n??0,l??0)},qa=()=>{let{held:e}=Q;for(let t=0;t<Ne.length;t++){let r=t*4,n=ye[r],l=ye[r+1],s=ye[r+2],o=ye[r+3],d=e.get(Ne[t]);if(d&&d[0]===n&&d[1]===l&&d[2]===s&&d[3]===o)continue;d?[d[0],d[1],d[2],d[3]]=[n,l,s,o]:e.set(Ne[t],d=[n,l,s,o]);let h=Wa(Ne[t]);He[t]===1?a.uniform1f(h,n):He[t]===2?a.uniform2f(h,n,l):He[t]===3?a.uniform3f(h,n,l,s):a.uniform4f(h,n,l,s,o)}},Yt=new WeakMap,fe=new Set,$t=window.matchMedia("(prefers-reduced-motion: reduce)"),nt=!1,Tt=document.createElement("canvas");Tt.width=Tt.height=1;let Ie=Tt.getContext("2d",{willReadFrequently:!0}),Va=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,st=new Map,Ya=e=>{if(!Ie)return[1,1,1,1];let t=Va.test(e)&&!/currentcolor/i.test(e),r=t?st.get(e):void 0;if(r)return[r[0],r[1],r[2],r[3]];let n=document.createElement("span");n.style.color=e,document.body.appendChild(n);let l=getComputedStyle(n).color;n.remove(),Ie.clearRect(0,0,1,1),Ie.fillStyle=l,Ie.fillRect(0,0,1,1);let[s,o,d,h]=Ie.getImageData(0,0,1,1).data;return t&&(st.size>400&&st.clear(),st.set(e,[s/255,o/255,d/255,h/255])),[s/255,o/255,d/255,h/255]},L={x:0,y:0,active:!1,moved:!1,mix:0},N={x:0,y:0,over:null,id:-1},le=new Map,Et=!1,te=e=>e.canvas.parentElement,jt=e=>!!e.blob&&Math.abs(N.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(N.y-(e.sy+e.blob.y))<=e.blob.hy,Kt=(e,t)=>{if((Math.abs(N.x-t.sx)>t.hx||Math.abs(N.y-t.sy)>t.hy)&&!jt(t))return!1;if(t.free)return!0;let r=te(e);return!!r&&N.over instanceof Node&&r.contains(N.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},$a=e=>{let t=te(e);for(let[r,n]of le){let l=te(r);if(r!==e&&!n.free&&r.visible&&t&&l&&l!==t&&t.contains(l)&&Kt(r,n))return!1}return!0},ja=(e,t,r)=>{let n=le.get(e);if(!n)return!1;let l=n.press||n.key,s=j.on&&l?j.press:0;if(r){let o=n.glow.x!==s;return n.glow.x=s,n.glow.v=0,o}return Pe(n.glow,s,l?{omega:2*Math.PI/Math.max(j.rise,.01),zeta:w(1-j.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(j.fade,.01),zeta:1},t)},Jt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Me=new Map,it=(e,t=!1)=>{if(t)return{...it(e),...po};if(e<=0)return Je;if(e>=1)return Ot;let r={...Je};for(let n of Object.keys(r))r[n]=Ue(Je[n],Ot[n],e);return r},We=(e,t,r,n,l,s=!1,o=!1)=>{let d=te(e);if(!d)return null;let h=Me.get(e);h||Me.set(e,h={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let b=d.getBoundingClientRect();h.glow.x<.08&&(h.spread.x=h.spread.v=0),h.x=t===void 0?0:w(t-(b.left+b.width/2),-b.width/2,b.width/2),h.y=r===void 0?0:w(r-(b.top+b.height/2),-b.height/2,b.height/2),h.choice=!!n,h.halo=s,h.brief=o,h.height=(n??l??d).offsetHeight,h.small=n?0:1-gt(2,2.4,(l??d).offsetWidth/Math.max(h.height,1));let g=it(h.small,h.brief),x=e.button===!0?1:e.flash??1;return h.level=Math.min(Math.max(h.glow.x,0)+(n?g.select:x),g.stack*x),h.hold=g.hold,R(),h},Ka=(e,t,r)=>{let n=Me.get(e);if(!n)return!1;if(r){let b=n.glow.x!==0;return n.glow.x=n.glow.v=n.spread.x=n.spread.v=n.hold=0,b}let l=n.by!==-1||n.key||n.hold>0,s=n.hold>0;n.hold=Math.max(0,n.hold-t);let o=it(n.small,n.brief),d=Pe(n.glow,l?n.level:0,{omega:l?o.riseSpeed:o.fadeSpeed,zeta:1},t),h=Pe(n.spread,l||n.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},t);return s||d||h&&n.glow.x>.004},Zt=e=>{let t=Me.get(e);if(!t||t.glow.x<=.004)return;let r=it(t.small,t.brief),n=Math.max(.5,e.grow??1),l=w(t.spread.x),s=t.choice?r.selectReach+r.selectSpread*l:r.reach+r.spread*l;return{x:t.x/n,y:t.y/n,r:t.height*s,amount:Math.max(0,t.glow.x)*r.amount,blob:1,halo:t.halo?{around:"body",amount:r.halo}:void 0}},me=new Map,Qt=e=>{let t=me.get(e);return t||me.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),t},ea=(e,t)=>{let r=e.getBoundingClientRect();return{x:r.left+r.width/2-t.x.x,y:r.top+r.height/2-t.y.x}},ta=(e,t)=>{t.by=null,e.held=!1},Ja=(e,t,r)=>{let n=me.get(e);if(!n&&e.grow===void 0)return!1;let l=te(e);if(!l)return!1;let s=n??Qt(e);s.by&&(e.pull!==!0||!B.on)&&ta(e,s);let o=1,d=1,h=!1;if(r)s.x.x=s.x.v=s.y.x=s.y.v=s.driftX=s.driftY=0;else if(s.by||s.x.x!==0||s.y.x!==0||s.x.v!==0||s.y.v!==0||s.driftX!==0||s.driftY!==0){let O=Math.max(l.offsetWidth,1),k=Math.max(l.offsetHeight,1),A=Math.max(O,k),_=A<=B.smallUntil,H=0,$=0,y=s.by;if(y){let U=ea(l,s),De=_?y.nowX-y.x-(U.x-y.cx):y.nowX-w(y.nowX,U.x-O/2,U.x+O/2),Se=_?y.nowY-y.y-(U.y-y.cy):y.nowY-w(y.nowY,U.y-k/2,U.y+k/2),je=_?B.smallReach+B.smallReachPerPx*A:Math.min(B.reachMax,B.reach+B.reachPerPx*A);H=Fa(De,je,B.resistance),$=Fa(Se,je,B.resistance),t>0&&(s.driftX+=((U.x-y.lastX)/t-s.driftX)*Math.min(1,t*B.driftIn),s.driftY+=((U.y-y.lastY)/t-s.driftY)*Math.min(1,t*B.driftIn)),y.lastX=U.x,y.lastY=U.y}else s.driftX=Math.abs(s.driftX)<1?0:s.driftX*Math.exp(-t*B.driftOut),s.driftY=Math.abs(s.driftY)<1?0:s.driftY*Math.exp(-t*B.driftOut);let G=y?{omega:2*Math.PI/(B.follow+B.followPerPx*y.size),zeta:1}:{omega:2*Math.PI/B.release,zeta:1-B.releaseBounce},bt=Pe(s.x,H,G,t),Be=Pe(s.y,$,G,t),Ye=_?B.smallStretchMax:B.stretchMax,$e=(U,De,Se)=>Math.min(Ye,B.stretch*Math.abs(U.x)/De+B.stretchPerSpeed*Math.abs(U.v)+B.stretchPerDrift*Math.abs(Se)),J=$e(s.x,O,s.driftX),T=$e(s.y,k,s.driftY);o=(1+J)/Math.sqrt(1+T),d=(1+T)/Math.sqrt(1+J),h=!!y||bt||Be||s.driftX!==0||s.driftY!==0}let b=Math.abs(s.x.x)>.01||Math.abs(s.y.x)>.01,g=`${s.x.x.toFixed(3)}px`,x=`${s.y.x.toFixed(3)}px`,i=b?s.own?`calc(${s.own[0]} + ${g}) calc(${s.own[1]??"0px"} + ${x})`:`${g} ${x}`:"",m=e.grow??1,v=Math.abs(o-1)<1e-4&&Math.abs(d-1)<1e-4,f=v?m===1?"":m.toFixed(4):`${(m*o).toFixed(5)} ${(m*d).toFixed(5)}`;(i!==s.moved||f!==s.scaled)&&(h=!0),i!==s.moved&&(l.style.translate=s.moved=i),f!==s.scaled&&(l.style.scale=s.scaled=f);let F=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return F.x=b?s.x.x:0,F.y=b?s.y.x:0,F.sx=v?1:o,F.sy=v?1:d,h},kt=e=>{let t=L.x-e.screenX,r=L.y-e.screenY,n=Math.hypot(t,r),l=e.cursorLight||e.face?.follow?L.mix:0;return{aim:l>0&&n>.5?Math.round(Math.atan2(r,t)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:l}},aa=(e,t)=>{let r=j.on&&t.pointerLight!==!1?w(e.glow.x):0;if(r<=0)return null;let n=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],l=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),s=w(j.size*2*l,j.sizeMin,Math.max(j.sizeMin,j.sizeMax));return[e.x,e.y,s,r*w(Ue(j.strengthDark,j.strength,gt(.25,.6,n)))]},lt=4,oa=Array.from({length:lt},(e,t)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${t}]`)),Za=Array.from({length:lt},(e,t)=>`uNearPair[${t}]`),Ge=oa[0].length*4+2,Ft=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*w((1-(e.face?.kitLight??e.refraction.frost))/.4):0,Qa=e=>{let t=e.reflection?w(e.reflection.height*M.reach,M.reachMin,Math.max(M.reachMin,M.reachMax)):0;return{deep:Math.max(.01,M.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:Ft(e)>0&&e.reflection?t:0,soft:Math.max(0,M.soft)*t}},ue=new Map,Ct=new Set,ut=!1,eo=(e,t)=>{let r=te(e);if(!r||!t||t.width<2||t.height<2)return null;let n=t.scale&&t.scale>0?t.scale:1,l=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),s=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:r,dialog:r.closest('dialog, [role="dialog"], [role="alertdialog"]'),g:n,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*n,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*n,hy:Math.max(t.hy,.5*t.unit)*n,r:l*n,fr:Math.min(Math.max(l,s),Math.max(0,Math.min(t.hx,t.hy)-.5))*n,rest:xo*t.unit*n,du:t.unit*n}},ra=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,to=(e,t,r,n,l)=>{let s=1/e.du,o=t.m,d=o.refraction,h=o.border?Math.max(0,o.borderWidth??1):0,b=o.border??o.color;l.push((t.x-e.sx)*s,(t.y-e.sy)*s,t.hx*s,t.hy*s),l.push(t.r*s,t.fr*s,Math.max(r*s,.001),Math.max(o.bevel,2)*t.du*s),l.push(o.color[0],o.color[1],o.color[2],d?w(d.frost):0),l.push(b[0],b[1],b[2],h>0?w(o.borderAlpha??1):0),l.push((d?.refract??0)*t.du*s,d?1:0,h*t.g*s,kt(o).aim),l.push(o.shadow*o.strength,o.shadowSoftness*t.du*s,o.shadowOffset*t.du*s,t.du*s);let g=Qa(o),x=Ft(e.m);l.push(g.deep*t.g*s,g.reach*t.g*s,g.soft*t.g*s,x>0?Ft(o)/x:0);let i=o.glow??Zt(t.v);i?l.push((t.sx+i.x*t.g-e.sx)*s,(t.sy+i.y*t.g-e.sy)*s,i.r*t.g*s,Math.max(0,i.amount)):l.push(0,0,1,0);let m=le.get(t.v),v=m?aa(m,o):null;v?l.push((t.sx+v[0]*t.g-e.sx)*s,(t.sy+v[1]*t.g-e.sy)*s,v[2]*t.g*s,v[3]):l.push(0,0,1,0);let[f,F]=[ra(e.host),ra(t.host)];l.push((f!==F?F>f:e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,n)},ao=e=>{let t=[],r=new Set;for(let o of fe){if(o.button!==!0||!o.visible)continue;r.add(o);let d=e.get(o);d===void 0&&e.set(o,d=o.lens(!1));let h=eo(o,d);h&&t.push(h)}Ct=r;let n=new Set,l=new Set,s=new Set;for(let o of t){let d=[];for(let i of t){if(i===o||o.dialog!==i.dialog||o.host.contains(i.host)||i.host.contains(o.host))continue;let m=go(Math.min(o.rest,i.rest));if(m<=0)continue;let v=Math.max(Math.abs(i.x-o.x)-o.hx-i.hx,Math.abs(i.y-o.y)-o.hy-i.hy),f=m*(1-gt(.5,1,v/m));f>.05&&d.push({b:i,gap:v,k:f,join:(1-gt(m/4,m/2,v))*w(pe.light)})}d.sort((i,m)=>i.gap-m.gap);let h=[],b=[];for(let{b:i,k:m,join:v}of d.slice(0,lt))to(o,i,m,v,h),b.push(i.host);let g=ue.get(o.v);((g?.length??0)!==h.length||h.some((i,m)=>i!==g[m]))&&n.add(o.v),h.length?(ue.set(o.v,h),s.add(o.v)):ue.delete(o.v);let x=o.v.near??[];(x.length!==b.length||b.some(i=>!x.includes(i)))&&(o.v.near=b.length?b:void 0,l.add(o.v))}for(let o of[...ue.keys()])s.has(o)||(ue.delete(o),n.add(o));return{changed:n,regrouped:l}},Lt={grain:32,most:.85},oo=(e,t,r,n,l,s)=>{let o=t.refraction;if(!o?.part||s||t.face||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&pe.on&&ue.get(e)?.length)return null;let d=t.unit,h=o.magnify>=0?1:1/(1+o.magnify),b=Math.max(t.hx,d/2)+2,g=Math.max(t.hy,d/2)+2,x=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*d,i=Math.max(o.blurCenter,o.blurEdge)+Math.log2(Math.max(d*r/2.27,.001)),m=2**(Math.ceil(Math.max(i,0))+2)+4,v=(A,_,H)=>{let $=Math.max(0,Math.floor(w(A*r,0,H)-m)),y=Math.min(H,Math.ceil(w(_*r,0,H)+m)),G=Math.min(H,Math.ceil((y-$)/Lt.grain)*Lt.grain);return[Math.max(0,Math.min($,H-G)),G]},[f,F]=v(t.cx+Math.min(0,h*(t.bodyX-b))-x,t.cx+Math.max(0,h*(t.bodyX+b))+x,n),[O,k]=v(t.cy-h*g-x,t.cy+h*g+x,l);return F*k<Lt.most*n*l?{x:f,y:O,w:F,h:k}:null},ro=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,qe={pad:3,most:.85},no=(e,t,r,n,l,s)=>{if(l||s||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,d=Math.max(e.hx/o,.5),h=Math.max(e.hy/o,.5),b=d,g=h,x=h;if(e.face){let A=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;b=d+A,g=h+A,x=h+A}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let A=e.shadowSoftness,_=e.shadowOffset;if(!(A>0)||!Number.isFinite(_))return null;b=Math.max(b,d+1.5*A),g=Math.max(g,h+Math.max(0,A-_,1.5*A-1.6*_)),x=Math.max(x,h+Math.max(0,A+_,1.5*A+1.6*_))}let i=o*t,m=(e.cx+e.bodyX)/o,v=e.cy/o,f=Math.max(0,Math.floor((m-b)*i)-qe.pad),F=Math.min(r,Math.ceil((m+b)*i)+qe.pad),O=Math.max(0,Math.floor((v-g)*i)-qe.pad),k=Math.min(n,Math.ceil((v+x)*i)+qe.pad);return F>f&&k>O&&(F-f)*(k-O)<qe.most*r*n?{x:f,y:O,w:F-f,h:k-O}:null},Rt=(e,t,r,n,l=!1,s=!1)=>{let o=n!==void 0?n:e.lens(t),d=Yt.get(e);if(d||Yt.set(e,d={sent:[],box:""}),!o||o.width<2||o.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),d.sent.length=0;return}let h=`${o.left}|${o.top}|${o.width}|${o.height}`;if(h!==d.box){d.box=h;let u=e.canvas.style;u.left=`${o.left}px`,u.top=`${o.top}px`,u.width=`${o.width}px`,u.height=`${o.height}px`}let b=Math.min(window.devicePixelRatio||1,2),g=Math.max(2,Math.round(o.width*b)),x=Math.max(2,Math.round(o.height*b));(e.canvas.width!==g||e.canvas.height!==x)&&(e.canvas.width=g,e.canvas.height=x,d.sent.length=0);let i=o.unit,m=o.refraction,v=!0,f,F,O=!!m&&m.paint.length>1,k=Ga(o,b),A=m?.part?oo(e,o,b,g,x,k):null;if(m){f=Qe.get(e),f||Qe.set(e,f={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let u=performance.now(),D=f.w===g&&f.h===x&&f.skip===k,W=ro(f.held,A);L.active&&Math.abs(L.x-o.screenX)<=o.width/2+St.reach&&Math.abs(L.y-o.screenY)<=o.height/2+St.reach&&(f.near=u);let ee=s&&u-f.near>St.after;if(v=!r&&D&&W&&(l||ee||u-f.at<_a),!v){let ce=k?Math.max(2,Math.ceil(g/2**k)):g,de=k?Math.max(2,Math.ceil(x/2**k)):x,z=Pa(ce,de,O?g:0,O?x:0);z.back.ctx.setTransform(1,0,0,1,0,0),z.back.ctx.clearRect(0,0,ce,de),k?z.back.ctx.setTransform(ce/o.width,0,0,de/o.height,0,0):z.back.ctx.setTransform(b,0,0,b,0,0),O&&z.front&&(z.front.ctx.setTransform(1,0,0,1,0,0),z.front.ctx.clearRect(0,0,g,x),z.front.ctx.setTransform(b,0,0,b,0,0)),v=m.paint(z.back.ctx,(z.front??Le).ctx)===!1&&D&&W,v||(F=z,f.w=g,f.h=x,f.skip=k,f.at=u)}}ye.length=Ne.length=He.length=0;let _=m?w((1-(o.face?.kitLight??m.frost))/.4):0,H=o.strength*Math.max(0,o.tune?.mirror??1)*_,$=!!o.face&&o.face.kitLight===void 0,y=$||H>.001?o.reflection:void 0;if(t&&o.reflection&&!y){let u=he.get(e);u&&(u.due=!0)}let G,bt=!1,Be,Ye=-1;if(y){let u=he.get(e);u||(M.fade>0&&yt(),he.set(e,u={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Be=u;let D=u,W=w(y.height*M.reach,$?84:M.reachMin,Math.max(M.reachMin,M.reachMax,$?84:0)),ee=Math.max(2,Math.ceil((o.width+2*W)*se)),ce=Math.max(2,Math.ceil((o.height+2*W)*se)),de=performance.now();if((t||y.live&&r||u.w!==ee||u.h!==ce||u.reach!==W)&&(u.due=!0),!(u.due&&u.w&&e.around==="moving"&&!y.live)){if(u.due&&u.w&&at&&!y.live&&de-u.at<Xa)u.busy=!0;else if(u.due&&u.w&&de-u.at<Mt)u.timer||(u.timer=window.setTimeout(()=>{D.timer=0,he.get(e)===D&&(e.repaint=!0,R())},Mt-(de-u.at)));else if(u.due){u.due=!1,(ve.canvas.width!==ee||ve.canvas.height!==ce)&&(ve.canvas.width=ee,ve.canvas.height=ce);let z=ve.ctx;z.setTransform(1,0,0,1,0,0),z.clearRect(0,0,ee,ce),z.setTransform(se,0,0,se,W*se,W*se),y.paint(z,W),G=u,u.since&&de-u.since>=u.over&&tt(u);let Ta=Math.max(0,y.live?Math.min(M.fade,Mt):M.fade),Ea=u.pic.tex!==null&&u.w===ee&&u.h===ce&&u.reach===W,Dt=Ta>0?za(ve.canvas):null;Ea&&Dt&&u.glance&&Ua(Dt,u.glance)&&yt()?(bt=!0,u.since=de,u.over=Ta,u.even=!!y.live,u.dx=(o.left-u.left)*se/ee,u.dy=-(o.top-u.top)*se/ce):Ea||(u.since=0),u.glance=Dt,u.w=ee,u.h=ce,u.at=de,u.left=o.left,u.top=o.top,u.reach=W,vt.push(u),v=!1}}if(u.since){v=!1;let z=(de-u.since)/u.over;Ye=z>=1?1:u.even?z:.5-.5*Math.cos(Math.PI*z),z<1&&et.add(e)}c("uAroundBox",(u.left-o.left-u.reach)/i,(u.top-o.top-u.reach)/i,u.w/se/i,u.h/se/i),c("uAroundScale",se*i),c("uReach",W/i)}else c("uAroundBox",0,0,1,1),c("uAroundScale",1),c("uReach",0);c("uTextured",m?1:0),c("uRefract",m?.refract??0),c("uMag",m?.magnify??0),c("uDisp",m?.dispersion??0),c("uBlurCenter",m?.blurCenter??0),c("uBlurEdge",m?.blurEdge??0),c("uBlurShift",Math.log2(Math.max(i*b/2.27,.001))),c("uFrost",m?.frost??0),c("uBackSkip",k),c("uFrostBlur",Math.max(0,m?.blur??0)/i),c("uFrostMix",w(m?.blurMix??1));let $e=Math.max(0,m?.radial??0);c("uRadial",$e*window.innerWidth/i,$e*window.innerHeight/i);let J=m?.bezel&&m.bezel.depth>0?m.bezel:void 0;c("uBezel",J?J.depth/i:0,J?J.bend/i:0,J?w(J.zoom??1,.25,8):1,J?Math.max(0,J.split??0):0),c("uBezelShine",J?w(J.shine??0):0);let T=o.face;if(T||m?.tab||o.frame){let u=o.frame;c("uFrame",u?.shine??0,u?.sheen??0,u?.hairline??0,u?.hairlineCap??0),c("uFrameOn",w(u?.body??0),u?1:0),c("uTab",m?.tab?.lift??0,m?.tab?.size??0,m?.tab?.zoom??1,m?.tab?.dark?1:0),c("uFace",T?.lift??0,T?.gain??0,T?.curve??0,T?.saturation??0),c("uFaceBend",T?.bezel??0,T?.pull??0,w(T?.dim??0),T?.gamma??1),c("uFaceLight",T?.shine??0,T?.sheen??0,T?.hairline??0,T?.hairlineCap??0),c("uFaceMore",w(T?.share??1),Math.max(0,T?.frost??m?.blur??0)/i,Math.max(1,T?.spread??3)/i);let D=T?.tint;c("uFaceTint",D?.color[0]??0,D?.color[1]??0,D?.color[2]??0,w(D?.alpha??0)),c("uFaceMade",T?.split??0,T?.squircle?1:w(u?.body??0)),c("uFaceAim",T?.kitLight!==void 0?-1:(T?.follow??0)*kt(o).mix),c("uFaceCast",T?.shadow.y??0,T?.shadow.sigma??1,T?.shadow.alpha??0,m?.tab?.px??1)}c("uCssPx",1/i),c("uSize",g,x),c("uRoom",Math.max(0,o.room?.x??0)*b,Math.max(0,o.room?.top??0)*b),c("uUnit",i*b),c("uDevicePx",1/(i*b)),c("uCenter",o.cx/i,o.cy/i),c("uHalf",Math.max(o.hx/i,.5),Math.max(o.hy/i,.5));let U=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/i);c("uRadius",U);let De=m?J?J.depth/i:o.band??0:0;c("uBand",De);let Se=u=>Math.min(Math.max(u,De),Math.max(0,(Math.min(o.hx,o.hy)-.5)/i));c("uFieldRadius",Se(U));let[je,ba,pa,ga]=o.corners?o.corners.map(u=>Math.max(0,Math.min(u,o.hx-.5,o.hy-.5)/i)):[U,U,U,U];c("uCorners",je,ba,pa,ga),c("uFieldCorners",Se(je),Se(ba),Se(pa),Se(ga)),c("uBodyX",o.bodyX/i),c("uDrop",(o.droplet?.x??0)/i,(o.droplet?.r??0)/i,(o.droplet?.k??0)/i);let ze=o.droplets,xa=ze?Math.min(Ca.length,ze.length):0;c("uDropCount",xa);for(let u=0;u<xa;u++)c(Ca[u],ze[u].x/i,ze[u].y/i,ze[u].r/i,ze[u].k/i);let I=o.blob;c("uBlob",(I?.x??0)/i,(I?.y??0)/i,(I?.hx??0)/i,(I?.hy??0)/i),c("uBlobShape",(I?.r??0)/i,(I?.k??0)/i),c("uBlobNeck",(I?.neck?.x??0)/i,(I?.neck?.w??0)/i),c("uBlobFade",I?.fade?.amount??0,I?.fade?.reach??.5);let be=I?.material;c("uBlobMat",w(be?.frost??0),Math.max(0,be?.blur??0)/i,Math.max(.05,be?.bendCurve??1.6),.35*Math.max(.05,be?.bendDepth??1)),c("uBlobLine",Math.max(0,be?.borderWidth??0)/i,w(be?.borderAlpha??0),be?1:0,w(be?.borderShade??1));let At=be?.color??o.color;c("uBlobLook",At[0],At[1],At[2],Math.max(0,be?.saturation??o.tune?.saturation??1)),c("uBevel",Math.max(o.bevel,2));let ne=o.tune??{};c("uRim",.55*o.strength*(ne.rim??1)),c("uCaustic",.08*o.strength*(ne.caustic??1)),c("uInner",.1*o.strength*(ne.inner??1)),c("uTopRefl",.3*o.strength*(ne.reflection??1)),c("uTopBase",.02*o.strength*(ne.reflection??1)),c("uRimWidth",Math.max(.05,ne.rimWidth??1)),c("uFresnel",.02*(ne.fresnel??1));let wa=o.reflection?w(o.reflection.height*M.reach,M.reachMin,Math.max(M.reachMin,M.reachMax)):0,io=Math.max(.01,M.depth)*Math.max(1,Math.min(o.hx,o.hy,wa||1/0))/i;c("uMirror",w(M.line)*H,M.band*H,io,w(M.dim)),c("uSoft",Math.max(0,M.soft)*wa/i);let Pt=Math.max(M.near+M.mid+M.far,.001);c("uSeen",M.near/Pt,M.mid/Pt,M.far/Pt,Math.max(0,M.gain)),c("uBounce",Math.max(0,M.bounce),w(M.tint)*_),c("uFall",Math.max(.05,M.fall)),c("uUnder",Math.max(0,M.under),Math.max(M.under+.001,M.underFull)),c("uBendCurve",Math.max(.05,ne.bendCurve??1.6)),c("uEdgeBand",.35*Math.max(.05,ne.bendDepth??1)),c("uSaturation",Math.max(0,ne.saturation??1)),c("uFrostEdge",Math.max(.05,ne.frostEdge??1)),c("uShadow",o.shadow*o.strength),c("uShadowSoft",o.shadowSoftness),c("uShadowOffset",o.shadowOffset),c("uShadowFlush",o.shadowFlush?1:0),c("uSurface",...o.surface),c("uColor",...o.color),c("uEdgeClear",o.edgeClear),c("uBorder",...o.border??o.color);let Nt=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;c("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+Nt)/i:0),c("uOutline",...o.outline?.color??o.color,Nt?w(o.outline.alpha):0),c("uOutlineWidth",Nt/i),c("uBorderAlpha",w(o.borderAlpha??1));let{aim:va,mix:lo}=kt(o);c("uLightDir",Math.cos(va),Math.sin(va)),c("uLightMix",lo);let Te=o.glow??Zt(e);c("uGlow",(Te?.x??0)/i,(Te?.y??0)/i,(Te?.r??0)/i,Math.max(0,Te?.amount??0)),c("uGlowHalo",Te?.halo?Te.halo.around==="blob"&&I?2:1:0,w(Te?.halo?.amount??0)),c("uGlowBlob",w(Te?.blob??1));let C=le.get(e),Ae=o.lightOf&&o.lightOf!==e?le.get(o.lightOf):void 0;if(Ae)C={...Ae,x:Ae.x+Ae.sx-Ae.bodyX-o.screenX,y:Ae.y+Ae.sy-o.screenY};else if(j.on&&o.pointerLight!==!1){if(!C){let D=te(e);C={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!D&&getComputedStyle(D).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},le.set(e,C)}C.sx=o.screenX+o.bodyX,C.sy=o.screenY,C.hx=o.hx,C.hy=o.hy,C.bodyX=o.bodyX,C.blob=I?{x:I.x,y:I.y,hx:I.hx,hy:I.hy}:null;let u=C.press||N.id!==-1&&Kt(e,C)&&$a(e);u!==C.press&&(Et=!0,u&&(C.x=N.x-o.screenX,C.y=N.y-o.screenY,C.onBlob=jt(C)&&(Math.abs(N.x-C.sx)>C.hx||Math.abs(N.y-C.sy)>C.hy))),C.press=u}let Ke=C?aa(C,o):null;Ke?c("uLight",Ke[0]/i,Ke[1]/i,Ke[2]/i,Ke[3]):c("uLight",0,0,1,0);let Fe=e.button===!0&&pe.on?ue.get(e):void 0,pt=Fe?Math.min(lt,Fe.length/Ge):0;c("uNearCount",pt),pt&&c("uNearFade",Math.max(.01,pe.lightFade));for(let u=0;u<pt;u++){let D=oa[u];for(let W=0;W<D.length;W++){let ee=u*Ge+W*4;c(D[W],Fe[ee],Fe[ee+1],Fe[ee+2],Fe[ee+3])}c(Za[u],Fe[u*Ge+Ge-2],Fe[u*Ge+Ge-1])}if(v&&d.sent.length===ye.length&&ye.every((u,D)=>u===d.sent[D]))return;d.sent=ye.slice(),(p.width<g||p.height<x)&&(p.width=Math.max(p.width,g),p.height=Math.max(p.height,x)),a.viewport(0,0,g,x),a.activeTexture(a.TEXTURE0),f&&F?f.held=ge(f.back,F.back.canvas,!0,A):a.bindTexture(a.TEXTURE_2D,f?.back.tex??_e.back),a.activeTexture(a.TEXTURE1),f&&F?.front&&O?ge(f.front,F.front.canvas,!1):a.bindTexture(a.TEXTURE_2D,O&&f?.front.tex||_e.front),G&&bt?([G.pic,G.was]=[G.was,G.pic],a.activeTexture(a.TEXTURE5),ge(G.next,ve.canvas,!0)):G&&(a.activeTexture(G.since?a.TEXTURE5:a.TEXTURE2),ge(G.since?G.next:G.pic,ve.canvas,!0)),Be?.since&&(Ye>=1?tt(Be):Oa(Be,Ye,g,x)),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Be?.pic.tex||_e.back);let Gt=T||m?.tab||o.frame?Ia():rt;Q!==Gt&&(Q=Gt,a.useProgram(Gt.program)),qa();let ya=m&&!I?.material?Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,ne.frostEdge??1))*b:0,Ee=ya>=ot.sigma&&4*o.hx*o.hy*b*b>=ot.area?Math.min(ot.most,Math.floor(ya/ot.texel)):0,Ma=Ee>=2?Math.ceil(g/Ee)+1:0,Sa=Ee>=2?Math.ceil(x/Ee)+1:0;if(Ee>=2&&Ha(Ma,Sa)){let u=1/(Ee*P.w),D=1/(Ee*P.h);a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,_e.front),a.bindFramebuffer(a.FRAMEBUFFER,P.fbo),a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.viewport(0,0,Ma,Sa),a.uniform4f(Q.frostPassAt,1,Ee,u,D),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,g,x),a.bindTexture(a.TEXTURE_2D,P.tex),a.uniform4f(Q.frostPassAt,2,Ee,u,D),Q.frostPassHeld=2}else Q.frostPassHeld&&(a.uniform4f(Q.frostPassAt,0,1,0,0),Q.frostPassHeld=0);let Z=no(o,b,g,x,pt,!!Te?.halo);Z&&(a.enable(a.SCISSOR_TEST),a.scissor(Z.x,x-Z.y-Z.h,Z.w,Z.h)),a.drawArrays(a.TRIANGLES,0,3),e.ctx.clearRect(0,0,g,x),Z?(a.disable(a.SCISSOR_TEST),e.ctx.drawImage(p,Z.x,p.height-x+Z.y,Z.w,Z.h,Z.x,Z.y,Z.w,Z.h)):e.ctx.drawImage(p,0,p.height-x,g,x,0,0,g,x),e.drawn?.()},Ve=new Set,na=e=>{let t=!1;for(let r of[...Ve])r(e)?t=!0:Ve.delete(r);return t},ct=!1,dt=0,sa=e=>{let t=dt?Math.min((e-dt)/1e3,.03333333333333333):.016666666666666666;dt=e,ct=na(t),ct?requestAnimationFrame(sa):dt=0},ia=()=>{ct||!Ve.size||(ct=!0,requestAnimationFrame(sa))},ht=0,ft=0,so=e=>{if(ht=0,nt)return;let t=ft?Math.min((e-ft)/1e3,1/30):1/60;ft=e;let r=$t.matches,n=L.active&&!r?1:0,l=L.mix;L.mix+=(n-L.mix)*Math.min(1,t*6),Math.abs(L.mix-n)<.002&&(L.mix=n);let s=L.moved||L.mix!==l;L.moved=!1;let o=L.mix!==n;at=Wt||o,na(t)&&(o=at=!0);let d=pe.on;if(!d&&ue.size){for(let i of ue.keys())i.near=void 0,i.dirty=!0;ue.clear()}let h=[],b=!1,g=!1,x=ut;ut=!1;for(let i of fe){let m=i.step(t,r),v=Ja(i,t,r),f=m||v,F=ja(i,t,r),O=Ka(i,t,r),k=F||O;(f||k)&&(o=at=!0);let A=d&&i.button===!0;A&&i.visible!==Ct.has(i)&&(x=!0);let _=et.delete(i);if(!i.visible)continue;let H=i.repaint===!0;if(i.around==="changed"){let $=he.get(i);$&&b?g=!0:(i.around=void 0,$&&(b=_=$.due=!0))}if(f||k||i.dirty||H||s||_){let $=!(f||k||i.dirty||H||s),y=i.dirty;i.dirty=!1,i.repaint=!1;let G=!(f||k||y||H);A?h.push({v:i,refresh:y,repaint:f||y||H,kept:$,lightOnly:G}):Rt(i,y,f||y||H,void 0,$,G)}}if(d&&(h.length||x)){let i=new Map;for(let f of h)i.set(f.v,f.v.lens(f.refresh));let{changed:m,regrouped:v}=ao(i);for(let f of h)Rt(f.v,f.refresh,f.repaint||v.has(f.v),i.get(f.v),f.kept,f.lightOnly&&!m.has(f.v)&&!v.has(f.v));for(let f of m)f.visible&&!h.some(F=>F.v===f)&&Rt(f,!1,v.has(f),i.get(f))}if(Et&&(o=!0),Et=!1,o)for(let i of vt)i.busy=!0;if(vt.length=0,Wt=o,o)R();else{ht||(ft=0);let i=!1;for(let[m,v]of he)v.busy&&(v.busy=!1,v.due=!0,v.at=0,m.repaint=!0,i=!0);i&&R()}(et.size||g)&&R()},R=()=>{!ht&&!nt&&(ht=requestAnimationFrame(so))},mt=()=>{for(let e of fe)e.dirty=!0;R()},la=120,ae={at:0,timer:0,boxes:new Set,beside:new Set},ua=()=>{let e=la-(performance.now()-ae.at);if(e>1){ae.timer=window.setTimeout(ua,e);return}ae.timer=0,ae.boxes.clear();let t=!1;for(let r of ae.beside)fe.has(r)&&(r.around="changed",t=!0);ae.beside.clear(),t&&R()};window.addEventListener("scroll",e=>{let t=e.target instanceof Element?e.target:null;if(!(!t||!he.size)){if(!ae.boxes.has(t)){ae.boxes.add(t);let r;for(let[n,l]of he){if(!n.visible||!l.w||ae.beside.has(n)||t.contains(n.canvas))continue;r??=t.getBoundingClientRect();let s=n.canvas.getBoundingClientRect();r.right>s.left-l.reach&&r.left<s.right+l.reach&&r.bottom>s.top-l.reach&&r.top<s.bottom+l.reach&&(ae.beside.add(n),n.around="moving")}}ae.at=e.timeStamp,ae.timer||(ae.timer=window.setTimeout(ua,la))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(L.x=e.clientX,L.y=e.clientY,L.active=!0,L.moved=!0,R())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{L.active=!1,L.moved=!0,R()}),window.addEventListener("pointerdown",e=>{if(!B.on||e.button!==0||$t.matches||!(e.target instanceof Node)||Ut.has(e))return;let t=null,r=null;for(let s of fe){let o=te(s);if(!(s.pull!==!0||!o||!o.contains(e.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(me.get(s)?.by)return;(!r||r.contains(o))&&(t=s,r=o)}}if(!t||!r)return;let n=Qt(t);if(!n.moved){let s=getComputedStyle(r).translate;n.own=!s||s==="none"?null:s.split(" ")}let l=ea(r,n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:l.x,cy:l.y,lastX:l.x,lastY:l.y,size:Math.max(r.offsetWidth,r.offsetHeight)},n.driftX=n.driftY=0,t.held=!0,R()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let t of me.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,R())},{passive:!0,capture:!0});let ca=e=>{for(let[t,r]of me)r.by?.id===e.pointerId&&(ta(t,r),R())};window.addEventListener("pointerup",ca,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ca,{passive:!0,capture:!0});let Bt=()=>{L.moved=!0,R()};window.addEventListener("pointermove",e=>{!j.on||e.pointerId!==N.id||(N.x=e.clientX,N.y=e.clientY,N.over=e.target,Bt())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!j.on||e.button!==0||Ut.has(e)||(N.x=e.clientX,N.y=e.clientY,N.over=e.target,N.id=e.pointerId,Bt())},{passive:!0,capture:!0});let da=e=>{if(e.pointerId===N.id){N.id=-1;for(let t of le.values())t.press=!1;Bt()}};window.addEventListener("pointerup",da,{passive:!0,capture:!0}),window.addEventListener("pointercancel",da,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||Ut.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(Jt):null,r=t&&!t.matches('[data-disabled], [aria-disabled="true"]')?t:null,n=null,l=null;for(let o of fe){let d=te(o);!d||d.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(o.button===!0||!!o.flash?!(o.pressArea??d).contains(e.target):!r||o.choices===!1||!o.visible||!d.contains(r))||(!l||l.contains(d))&&(n=o,l=d)}let s=n&&We(n,e.clientX,e.clientY,n.button===!0||n.flash?void 0:r??void 0);s&&(s.by=e.pointerId)},{passive:!0,capture:!0});let ha=e=>{for(let t of Me.values())t.by===e.pointerId&&(t.by=-1,R())};window.addEventListener("pointerup",ha,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ha,{passive:!0,capture:!0});let fa=e=>{if(e.key!==" "&&e.key!=="Enter")return;let t=e.type==="keydown";if(t&&e.repeat)return;if(!t){for(let d of Me.values())d.key=!1;return R()}let r=document.activeElement;if(!r)return;let n=r.closest(Jt),l=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null,s=null,o=null;for(let d of fe){let h=te(d);if(!(!h||h.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(d.button===!0){if(!r.contains(d.canvas))continue;let b=We(d);b&&(b.key=!0)}else l&&d.choices!==!1&&d.visible&&h.contains(l)&&(!o||o.contains(h))&&(s=d,o=h)}if(s&&l){let d=l.getBoundingClientRect(),h=We(s,d.left+d.width/2,d.top+d.height/2,l);h&&(h.key=!0)}R()};window.addEventListener("keydown",fa,!0),window.addEventListener("keyup",fa,!0),window.addEventListener("focusout",()=>{for(let e of Me.values())e.key=!1;R()},!0);let ma=e=>{if(e.key!==" "&&e.key!=="Enter")return;let t=e.type==="keydown";if(t&&(!j.on||e.repeat))return;let r=document.activeElement;for(let[n,l]of le){let s=t&&!l.free&&!!r&&r.contains(n.canvas);s&&!l.key&&!l.press&&(l.x=l.bodyX,l.y=0),l.key=s}R()};return window.addEventListener("keydown",ma,!0),window.addEventListener("keyup",ma,!0),window.addEventListener("focusout",()=>{for(let e of le.values())e.key=!1;R()},!0),new MutationObserver(mt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(mt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",mt),window.addEventListener("resize",mt,{passive:!0}),p.addEventListener("webglcontextlost",()=>{nt=!0;for(let e of fe)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,t]of me){let r=te(e);e.held=!1,r&&t.moved&&(r.style.translate=""),r&&t.scaled&&(r.style.scale="")}me.clear(),ia(),xt=void 0}),{prepare:Vt,add:e=>{fe.add(e),ut=!0,R()},remove:e=>{fe.delete(e),le.delete(e),Me.delete(e),e.button===!0&&(ut=!0,R()),ue.delete(e),Ct.delete(e),e.near=void 0;let t=me.get(e);if(t){me.delete(e),e.held=!1;let l=te(e);l&&t.moved&&(l.style.translate=""),l&&t.scaled&&(l.style.scale="")}let r=he.get(e);r&&(he.delete(e),et.delete(e),clearTimeout(r.timer),a.deleteTexture(r.pic.tex),a.deleteTexture(r.was.tex),a.deleteTexture(r.next.tex));let n=Qe.get(e);n&&(Qe.delete(e),a.deleteTexture(n.back.tex),a.deleteTexture(n.front.tex))},wake:R,light:(e,t)=>{e.button===!0||t?.press?We(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):We(e,void 0,void 0,t?.on??te(e)??void 0,void 0,!1,t?.brief)},lit:e=>(Me.get(e)?.glow.x??0)>.004||(le.get(e)?.glow.x??0)>.004,drive:e=>(Ve.add(e),nt?ia():R(),()=>void Ve.delete(e)),resolveColor:Ya}}var xt;function Ra(){return typeof window>"u"?null:(xt===void 0&&(xt=yo()),xt)}var Ba=()=>({Provider:null});var Ro=Ba(null);var wt={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},Ze={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};var Xt={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function Aa(p,a,E,S,X=!1,q=.5){let V=S?wt.dark:wt.light,oe=Math.max(1,Math.min(a,E)),K=w((oe-64)/96),{control:re,panel:Y,floating:Ce,floatingDark:ge}=wt.shadow,xe=p==="hybrid",Le=p==="clear",ke=p==="frosted"?w(q)-.5:0,we=1-(S?.3:.5)*ke;return{...ke?{...V,lift:S?V.lift:w(V.lift*(1+.5*ke)),gain:V.gain*we,curve:V.curve*we,saturation:V.saturation*(1-.4*ke)}:V,...ke?{frost:wt.frost*(1+.8*ke)}:void 0,...Le?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:Ze.split}:void 0,...xe&&S?Xt.dark:void 0,shine:V.shine*(xe?Xt.shine:1),...Le?S?Ze.dark:Ze.light:void 0,dark:S,follow:xe&&!S?Xt.follow:void 0,...xe&&S?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,oe*(Le?Ze.bezel:.25)),pull:Math.min(Le?Ze.pull:1,120/oe),shadow:X?S?ge:Ce:{y:Ue(re.y,Y.y,K),sigma:Ue(re.sigma,Y.sigma,K),alpha:Ue(re.alpha,Y.alpha,K)}}}return bo(Mo);})();
