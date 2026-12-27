# Kaynaklar

Modeller `varlik/model/`, dokular `varlik/doku/` içinde küçültülmüş halleriyle durur. Araba `varlik/tesla.js` içindedir. Sayfa diskten çift tıklanarak açılırsa modeller asıl adreslerinden yüklenir.

- **Amazon Berkeley Objects (ABO)**, Amazon.com. Lisans: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ . Kaynak: https://amazon-berkeley-objects.s3.amazonaws.com/index.html . Atıf zorunlu. Veri setini hazırlayanlar: Collins ve ark., "ABO: Dataset and Benchmarks for Real-World 3D Object Understanding", CVPR 2022 (tam yazar listesi kaynak sayfasında). Değişiklik: ölçek ve yön ayarlandı, dokular küçültülüp WebP yapıldı, geometri Draco ile sıkıştırıldı, bazı malzemeler sadeleştirildi; bazı koltuk ve halıların rengi değiştirildi. Ürün ve marka adı sayfada gösterilmez, yalnız burada yazılır.
- **Poly Haven**, CC0. Atıf zorunlu değil. Dokular ve modeller küçültülüp sıkıştırıldı.

- **Araba: 2025 Tesla Model Y**, BloxBloger. Lisans: CC BY-NC 4.0, https://creativecommons.org/licenses/by-nc/4.0/ . Kaynak: https://sketchfab.com/3d-models/2025-tesla-model-y-619601e7800d418da5922c4fa7833f74 . Atıf zorunlu, ticari kullanım yok (bu proje ders ödevidir). Değişiklik: parçalar malzemeye göre birleştirildi, üçgen sayısı azaltıldı, Draco ile sıkıştırıldı, malzemeler ve boya rengi yeniden yapıldı. Tesla adı ve modeli sahibinindir; sitenin Tesla ile bağlantısı yoktur.

## Tek tek
- B07B4ZQXKT: Amazon Brand – Rivet Contemporary Striated Jute Area Rug, 7' 5" x 5' 3", Off White. Amazon Berkeley Objects, CC BY 4.0
- B07J2R9Y7F: Amazon Brand – Rivet Willard Contemporary Accent Lounge Chair, 26"W, Slate. Amazon Berkeley Objects, CC BY 4.0
- B07JW72ZQ8: Amazon Brand – Rivet Thomas Modern Leather Sofa Couch, 81.5"W, Caramel. Amazon Berkeley Objects, CC BY 4.0
- B073755HVS: Amazon Brand – Stone & Beam Modern Arc Living Room Floor Lamp With Light Bulb And White Shade - 10 x 56 x 76 Inches, Black. Amazon Berkeley Objects, CC BY 4.0
- B074VMBGCR: Amazon Brand – Rivet Mudcloth-Inspired Decorative Throw Pillow, 17" x 17", Navy. Amazon Berkeley Objects, CC BY 4.0
- B07B7B244W: Amazon Brand – Rivet Allie Leather Industrial Mid-Century Dining Room Kitchen Chair, 33"H, Brown and Black. Amazon Berkeley Objects, CC BY 4.0
- B073P1CJGC: Amazon Brand – Rivet Black and White Abstract Canvas Print Wall Art, 24" x 36". Amazon Berkeley Objects, CC BY 4.0
- B075QFCHM9: Rivet York Modern Extended Platform Queen Bed, 90.2"L, Grey. Amazon Berkeley Objects, CC BY 4.0
- B075X3WD5T: Amazon Brand – Rivet Mid-Century Modern Leonard 2-Tone Nightstand Table, 22"W, Walnut, Birch Finish. Amazon Berkeley Objects, CC BY 4.0
- B0825F3GC7: Amazon Brand – Rivet Modern Integrated-LED Metal Table Lamp with Adjustable Shade, LED Bulb Included, 22"H, Matte Black. Amazon Berkeley Objects, CC BY 4.0
- B07HSLTLGP: Amazon Brand – Stone & Beam Industrial Bookcase, 72 Inch Height, Natural Wood, Black Metal Frame. Amazon Berkeley Objects, CC BY 4.0
- B07BZNXCWX: Amazon Brand – Rivet Contemporary Leather Office Chair, 31"H, Black. Amazon Berkeley Objects, CC BY 4.0
- B07HSF58DN: Rivet Wool Rug, 8' x 10', Gray, White. Amazon Berkeley Objects, CC BY 4.0
- B07DBB1S8N: Amazon Brand – Ravenna Home Upholstered Entryway Cushioned Storage Bench - 47 1/4-Inch, Espresso. Amazon Berkeley Objects, CC BY 4.0
- calathea_orbifolia_01: https://polyhaven.com/a/calathea_orbifolia_01, CC0
- pachira_aquatica_01: https://polyhaven.com/a/pachira_aquatica_01, CC0
- potted_plant_04: https://polyhaven.com/a/potted_plant_04, CC0
- shrub_02: https://polyhaven.com/a/shrub_02, CC0
- curly_teddy_natural: https://polyhaven.com/a/curly_teddy_natural, CC0
- laminate_floor_02: https://polyhaven.com/a/laminate_floor_02, CC0
- painted_plaster_wall: https://polyhaven.com/a/painted_plaster_wall, CC0
- walnut_veneer: https://polyhaven.com/a/walnut_veneer, CC0
- wool_boucle: https://polyhaven.com/a/wool_boucle, CC0

Evin dışı (çatı, cephe, jakuzi, teras, ağaçlar, çit, sokak) bu proje için kodla modellendi, hazır model değildir. Verandadaki saksı bitkileri yukarıdaki shrub_02 modelidir.

Sayfalardaki bütün resimler (`varlik/resim/`) bu evden ve Hane Seti sahnesinden (`kaynak/set/set.js`) çekildi. Hane Seti'nin beş parçası bu proje için kodla modellendi; rafın ahşabı walnut_veneer dokusudur.

## Kod, simge ve yazı tipleri
- Three.js 0.170, MIT, https://threejs.org
- **Cam düğmeler: Liquid Glass UI**, Bilal Abdullah Gürsen, MIT, https://github.com/bilalgursen/liquid-glass . Motorun iki dosyası `arac/cam/` içinde birebir durur, değiştirilmedi; esbuild ile `varlik/cam.js` olarak paketlendi. Buzlu yüzey: Glass HQ, unzoid, ktiays, MIT. Lisans metni: `arac/cam/LICENSE`. Motoru sahneye bağlayan kod (`kaynak/ev/12-dcam.js`) bu projeye aittir.
- **Simgeler:** iki katmanlı cihaz simgeleri bu proje için çizildi (`kaynak/ev/11-a-simge.js`). Yalnız ay, ok, artı ve eksi Phosphor Icons 2.1.1 setindendir, MIT, https://phosphoricons.com .
- Familjen Grotesk ve Figtree, SIL Open Font License, Google Fonts

