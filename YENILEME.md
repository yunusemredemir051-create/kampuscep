# Büyük yenileme: iş listesi

İstek metni: `istekler/buyuk-yenileme.md` (27 Aralık 2026). Yeni oturum önce onu, sonra bu listeyi okur.
Her bölüm ayrı PR'dır. **Site sahibi onaylamadan hiçbir PR birleştirilmez**; yayın gününü o söyler (finaller 4–17 Ocak 2027).
Durumlar: `[ ]` başlamadı · `[~]` sürüyor · `[x]` bitti (yayında demek değildir) · `[?]` site sahibinin kararı bekleniyor

## Sıra
- [x] Yedek dalı: `yedek/buyuk-yenileme-oncesi`
- [x] Görsel promptları: `tasarim/gorsel-promptlari/` (144 görsel; yemekler listede yok)
- [x] Tasarım yönü: site sahibi bugünkü düzenin korunup kalitesinin yükseltilmesini istedi (27 Aralık); deneme ekranları `yenileme/2-tasarim-yonu` dalında
- Yemek seçme ve toplam tutar yok, "veya" yazılmaz, yurt fotoğrafı ana sayfada yok, afiş küçültülmez (site sahibinin kararları)
- [ ] 2. Tasarım sistemi (renk, yazı, boşluk, köşe, gölge, ikon, hareket; açık ve koyu mod)
- [~] 3. Ana sayfa ve alt bilgi; YBS'yi varsayılan gösteren yerlerin genelleştirilmesi (dal `yenileme/4-ana-sayfa`, 4. bölümün dalı üstüne kurulu; site sahibinin bakması ve testler bekleniyor. "Not gönder" 5. bölüm bitene kadar hazır e-posta açar)
- [~] 4. Yedi yurt sayfası tek ortak yapıda (adresler aynı) (dal `yenileme/3-yurt-sayfasi`; PR açılmadı, GitHub testleri çalışmadı. Eksik: sevilen yemek bildirimi, internetsiz son menü ve hız ölçümü)
- [~] 5. Notlar ve Not gönder (dal `yenileme/5-notlar`, 3. bölümün dalı üstüne kurulu; PR açılmadı, GitHub testleri çalışmadı, gerçek telefonda denenmedi. Not gönder sunucusu yazıldı ama kurulmadı: site sahibi `workers/kc-not/KURULUM.md` adımlarını yapacak, sonra `not-gonder.js` içindeki adres yazılacak ve gerçek Google girişiyle denenecek)
- [~] 6. Araçlar (site sahibi 27 Aralık'ta onayladı; dal `yenileme/6-araclar`, 5. bölümün dalı üstüne kurulu; PR açılmadı, GitHub testleri çalışmadı, gerçek telefonda denenmedi. Eksik: Android uygulaması dosya kaydedemiyor, resim ve PDF kaydetmek için `_uygulama/` güncellemesi gerekir; o zamana kadar "Siteyi Chrome’da aç" der)
- [~] 7. Takım temaları ve özel günler (dal `yenileme/7-temalar`, 6. bölümün dalı üstüne kurulu; site sahibinin bakması bekleniyor. PR açılmadı, GitHub testleri çalışmadı, gerçek telefonda denenmedi)
- [ ] 8a. Oyunlar vitrini, ortak kabuk, karşılıklı oyun altyapısı
- [ ] 8b. 2048, Sudoku, Hafıza, Kelime Avı, Refleks, Bilgi Yarışması bölümleri ve çözülebilirlik testleri
- [ ] 8c. Yılan
- [ ] 8d. Vampir Köylü
- [?] 8e. Müzik: önce eldeki sesler, kalan kredi ve tahmini kredi listelenir; onaysız üretilmez
- [ ] 9. Askerî yemek sayfasının kaldırılması, kök klasörün düzeni, kullanılmayan dosyalar (kanıtla; emin olunmayan sorulur)
- [ ] 10. Hız ve sağlamlık, ücretsiz sınır hesabı
- [ ] 11. Bütün testler
- [ ] Teslim: istek metni baştan okunur, her madde tek tek işaretlenir

## Görseller gelince
Aslı `tasarim/gorseller/` altına, sıkıştırılmış kopyası `gorseller/` altına konur. Yemek fotoğrafı çizdirilmez (27 Aralık kararı): site sahibinin yükledikleri kalır, fotoğrafı olmayan yemekte temsili görsel
durur, fotoğraf `AGENTS.md` 12. bölümdeki tarifle eklenince temsili görsel kendiliğinden kalkar.
Yurt binaları şeffaf katmandır; arkalarına öğüne göre `gok-*` gökyüzü katmanı gelir.
Yalancılar Kahvesi'nin kapağı için prompt yoktur: oyunun kendi görüntüsünden alınır, oyuna dokunulmaz.
