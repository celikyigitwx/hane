// Liquid Glass UI kitinin (github.com/bilalgursen/liquid-glass, MIT) cam motoru React'siz kullanilir.
// engine.ts ve glass-surface.tsx kitten birebir kopyadir, degistirilmez. Yeniden paketlemek icin:
// npx esbuild@0.25.12 arac/cam/giris.ts --bundle --minify --format=iife --global-name=CAM --alias:react=./arac/cam/react-yok.ts --jsx=transform --legal-comments=inline --outfile=varlik/cam.js
export { getGlassEngine, stepSpring } from './engine'
export { faceOf } from './glass-surface'
