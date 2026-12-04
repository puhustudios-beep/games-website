Puhu Studios web sitesi
====================

Açmak için: index.html dosyasına çift tıkla (internet gerekmez, fontlar içeride).

Yapı
  index.html               Stüdyo ana sayfası (oyun kartları)
  games/castle-night/index.html          Castle Night: Room Defence oyun sayfası
  privacy.html, terms.html Gizlilik / kullanım şartları (Apple için hazır; uygulamaya bu adresleri yaz)
  assets/css/style.css     Tüm tasarım (renkler en üstte :root içinde)
  assets/js/main.js        Menü, galeri, kaydırma animasyonu
  assets/fonts/            Jolly Lodger + Francois One (oyundaki fontlar, SIL OFL)
  assets/img/              Görseller (webp)

Yeni oyun eklemek
  1. games/castle-night klasörünü kopyala -> games/yeni-oyun
  2. İçindeki metin ve görselleri değiştir (görselleri assets/img içine koy)
  3. index.html'de "GAME CARD" bloğunu kopyala, linki ve görseli değiştir
     ("Next game" kartını istersen sil)

Değiştirilecek yer tutucular
  - Stüdyo adı "Puhu Studios" (tüm .html dosyalarında)
  - Mağaza linkleri yayınlanınca: games/castle-night/index.html içinde
    <span class="store disabled"> -> <a class="store" href="MAĞAZA_LİNKİ">
  - Oyun içi Terms/Privacy adresleri: siteyi yayınlayınca .../privacy.html ve .../terms.html
