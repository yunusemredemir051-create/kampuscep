# Yeni tasarım yönü (taslak, onay bekliyor)

Canlı site değildir; hiçbir sayfa buraya bağlantı vermez. `index.html` üç ekranı telefon ve bilgisayar boyunda gösterir.

- `ana.html`, `yurt.html`, `2048.html`: ekranlar. Deneme: `?saat=19.30&gun=2026-12-28&tema=koyu`, 2048'de `?ornek=1`
- `yon.css`, `yon.js`: ortak tasarım ve parçalar. Onaydan sonra `kc.css` belirteçlerine taşınır
- `veri_uret.mjs`: menü, fotoğraf ve fiyatları siteden okur, `veri-yon.js` üretir
- `studyo/`: manzara, tepsi, taş ve duvar görsellerini çizen kod. `tasarim/temsili-yemek/sunucu.mjs` ile açılır
- `paket.py`: önizleme için tek klasörlük kopya

Sadeleştirme (27 Aralık 2026, site sahibi "kalabalık ve düzensiz" dedi): bütün listeler tek `.satir` kalıbında; ayrıntı `YON.pencere` ile alttan açılır; telefonda tepsi yok, tepsi yalnızca bilgisayarda ve paylaşım görselinde; tabaklar hizalı.

Örnek olan yerler: "Kaldığın yer" kartı ve `?ornek=1` tahtası. Henüz bağlı olmayanlar: yorum ve puanlar, "En iyi 10", yurt seçimi, var olan kar birikintisi, dört dil, internetsiz çalışma.
