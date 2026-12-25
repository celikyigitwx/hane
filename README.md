# Hane

Evin içindeki akıllı eşyaların 3 boyutlu bir ev üzerinden izlenip yönetildiği web sitesi. Işıklar, ısıtma, musluklar, kapı kilidi, jakuzi ve araç şarjı hem evin üstünden hem sağdaki pencereden açılıp kapanır. Site evin dıştan görünümüyle açılır; eve tıklayınca çatı kalkar, içi görünür. Bir odaya tıklayınca içine girilir ve yürünür.

Web Tasarımı dersi final projesidir. Evdeki değerler örnektir, gerçek bir cihaza bağlı değildir.

## Teknolojiler
- HTML, CSS, JavaScript (ES modülleri)
- Three.js 0.170
- Liquid Glass UI (cam düğmeler, WebGL2), bu proje için çizilmiş simgeler
- Node.js, yalnız derleme ve deneme için
- Claude Code, kod yazımında yardımcı

## Canlı site
https://celikyigitwx.github.io/hane/

## Kurulum
1. Depoyu indir: `git clone https://github.com/celikyigitwx/hane.git`
2. `index.html` dosyasını tarayıcıda aç. Modeller internetten geldiği için bağlantı gerekir.

Kod `kaynak/` klasöründe parça parçadır. Değişiklikten sonra `index.html` şöyle yeniden kurulur:

    node arac/kur.mjs

Model, doku ve yazı tipi kaynakları: [KAYNAKLAR.md](KAYNAKLAR.md)
