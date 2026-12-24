# Hane

Evin içindeki akıllı eşyaların 3 boyutlu bir ev üzerinden izlenip yönetildiği web sitesi. Işıklar, ısıtma, musluklar, kapı kilidi ve araç şarjı hem evin üstünden hem sağdaki pencereden açılıp kapanır. Bir odaya tıklayınca içine girilir ve yürünür.

Web Tasarımı dersi final projesidir. Evdeki değerler örnektir, gerçek bir cihaza bağlı değildir.

## Teknolojiler
- HTML, CSS, JavaScript (ES modülleri)
- Three.js 0.170
- Node.js, yalnız derleme ve deneme için
- Claude Code, kod yazımında yardımcı

## Canlı site
Yayınlanınca buraya eklenecek.

## Kurulum
1. Depoyu indir.
2. `index.html` dosyasını tarayıcıda aç. Modeller internetten geldiği için bağlantı gerekir.

Kod `kaynak/` klasöründe parça parçadır. Değişiklikten sonra `index.html` şöyle yeniden kurulur:

    node arac/kur.mjs

Model, doku ve yazı tipi kaynakları: [KAYNAKLAR.md](KAYNAKLAR.md)
