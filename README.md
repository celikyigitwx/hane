# Hane

Evin içindeki akıllı eşyaların 3 boyutlu bir ev üzerinden izlenip yönetildiği web sitesi. Işıklar, ısıtma, musluklar, kapı kilidi, jakuzi ve araç şarjı hem modelin üzerinden hem de sağdaki kontrol panelinden yönetilir. Evim sayfası evin dıştan görünümüyle açılır; eve tıklayınca çatı kalkar, içi görünür. Bir odaya tıklayınca içine girilir ve yürünür.

Sayfalar: Ana sayfa (tanıtım), Evim (3 boyutlu ev), Hane Seti, İletişim ve 404. Hepsi Türkçe ve İngilizce.

Web Tasarımının Temelleri dersi final projesidir. Evdeki değerler örnektir, gerçek bir cihaza bağlı değildir.

## Teknolojiler
- HTML, CSS, JavaScript
- Three.js 0.170
- Liquid Glass UI (cam düğmeler, WebGL2), bu proje için çizilmiş simgeler
- Node.js ve esbuild, yalnız derleme için. Site düz dosyalardan oluşur, sunucu kodu yoktur
- Claude Code, kod yazımında yardımcı

## Canlı site
https://celikyigitwx.github.io/hane/

## Kurulum
1. Depoyu indir: `git clone https://github.com/celikyigitwx/hane.git`
2. Derleme araçlarını kur: `npm install`
3. Siteyi bilgisayarında aç: `npm run ac`, sonra http://127.0.0.1:5190/hane/

Değişiklikten sonra sayfalar şöyle yeniden kurulur: `npm run kur`

## Klasörler
- `kaynak/site/`: stil rehberi (`ortak.css`), sayfa stilleri, iki dilin yazıları (`metin.mjs`), ortak parçalar (`parca.mjs`) ve sayfalar
- `kaynak/ev/`: 3 boyutlu evin kodu, sırayla birleşen parçalar
- `kaynak/set/`: Hane Seti resimlerinin 3 boyutlu sahnesi
- `arac/`: derleme, yerel sunucu ve resim küçültme
- `varlik/`: sitenin kullandığı stil, kod, model, doku ve resimler
- Kökteki `.html` dosyaları ve `en/`: derlemenin çıktısı, elle değiştirilmez

Model, doku ve yazı tipi kaynakları: [KAYNAKLAR.md](KAYNAKLAR.md)
