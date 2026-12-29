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
- [~] 3. Ana sayfa ve alt bilgi; YBS'yi varsayılan gösteren yerlerin genelleştirilmesi (dal `yenileme/4-ana-sayfa`, 4. bölümün dalı üstüne kurulu; site sahibinin bakması ve testler bekleniyor. "Not gönder" 5. bölüm bitene kadar hazır e-posta açar; PR 136 taslak, GitHub testlerinin sonucuna bakılacak)
- [~] 4. Yedi yurt sayfası tek ortak yapıda (adresler aynı) (dal `yenileme/3-yurt-sayfasi`; PR 135 taslak, GitHub testlerinin sonucuna bakılacak. Eksik: sevilen yemek bildirimi, internetsiz son menü ve hız ölçümü)
- [~] 5. Notlar ve Not gönder (dal `yenileme/5-notlar`, 3. bölümün dalı üstüne kurulu; PR 137 taslak, GitHub testlerinin sonucuna bakılacak, gerçek telefonda denenmedi. Not gönder sunucusu yazıldı ama kurulmadı: site sahibi `workers/kc-not/KURULUM.md` adımlarını yapacak, sonra `not-gonder.js` içindeki adres yazılacak ve gerçek Google girişiyle denenecek)
- [~] 6. Araçlar (site sahibi 27 Aralık'ta onayladı; dal `yenileme/6-araclar`, 5. bölümün dalı üstüne kurulu; PR 138 taslak, GitHub testlerinin sonucuna bakılacak, gerçek telefonda denenmedi. Eksik: Android uygulaması dosya kaydedemiyor, resim ve PDF kaydetmek için `_uygulama/` güncellemesi gerekir; o zamana kadar "Siteyi Chrome’da aç" der)
- [~] 7. Takım temaları ve özel günler (28 Aralık'ta site sahibinin görselleriyle baştan yapıldı: 20 özel gün ve 14 takım; 6 Şubat, 15 Temmuz ve 19 Mayıs'ın yeni görselleri 29 Aralık'ta kondu; dal `yenileme/7-temalar`, 6. bölümün dalı üstüne kurulu; site sahibinin bakması bekleniyor. PR 139 taslak, GitHub testlerinin sonucuna bakılacak, gerçek telefonda denenmedi)
- 29 Aralık 2026: 3–8. bölümler taslak PR oldu (135–140, her biri bir öncekinin üstüne kurulu; yayınlanırken bu sırayla). Canlı sitedeki yeni yemek fotoğrafları altı dala da alındı, sürümler kc-v423–kc-v428 (menü porsiyon çevirileri eklendi); altısında otomatik düzeltme açık. Önce/sonra görüntüleri `tasarim/pr-goruntu/`. Oyunların hepsi PR 140'ta.
- [ ] 8a. Oyunlar vitrini, ortak kabuk, karşılıklı oyun altyapısı
  - Yapıldı (`yenileme/8-oyunlar`, kc-v409, yayında değil): dönen vitrin, düz liste, kapaklar, yedi oyunun mekânı.
  - Yapıldı (kc-v410, yayında değil): altı oyunda arkadaşınla kodla, rastgele rakip, bot, kopunca geri dönme, rövanş. Yılan'ınki 8c ile gelir.
  - Yapıldı (kc-v411, yayında değil): altı oyunda 1100 bölüm, bölüm haritası, yıldızlar, üç sekmeli giriş; bitirilebilirlik testi. Yılan'ın bölümleri 8c ile gelir. Bilgi soruları gözden geçirildi, dış kaynakla tek tek karşılaştırılmadı.
  - Kaldı: sunucunun GitHub'daki gerçek Cloudflare aracıyla denenmesi (PR açılınca), gerçek telefon; Kelime Avı'nın kapağı 29 Aralık'ta kondu.
- [ ] 8b. 2048, Sudoku, Hafıza, Kelime Avı, Refleks, Bilgi Yarışması bölümleri ve çözülebilirlik testleri
- [ ] 8c. Yılan
  - 29 Aralık 2026, site sahibinin isteği (kc-v429, yayında değil): canlıdaki sade Yılan kendi adresinde (`/oyunlar/yilan/`), rekorları ve tablosuyla kalır; bölümlü olan ayrı oyundur: **Elmas Yılan** (`/oyunlar/elmas-yilan/`). Sade Yılan'ın kapağı 29 Aralık'ta kondu.
  - Beklenen görsel kalmadı: son yedi çizim 29 Aralık 2026'da geldi ve yerleştirildi (7. dal kc-v428, 8. dal kc-v430; yayında değil). Dik telefonda Vampir Köylü'nün meydanı artık telefona özel çizimdir.
  - Yapıldı (kc-v412, yayında değil): serbest dönen yılan, 150 bölüm, sonsuz mod (4 harita), 24 yılan, elmas mağazası, günlük görevler, 2–8 kişilik ortak alan. Kaldı: gerçek telefonda deneme, GitHub'daki gerçek Cloudflare aracıyla deneme, Google girişiyle deneme.
  - Yapıldı (kc-v413, yayında değil; site sahibinin 28 Aralık isteği): bölümlerde tek kural (tabakları topla, yuvaya gir), ışıklı kapılar, mantar, kapan, itici taş, gölge yılan, altı güç (her sınıfta aynı, ortak alanda yok), yeni giriş, oyun içi, duraklatma, sonuç ve mağaza ekranları; geçmiş oyunlar hiçbir oyunda gösterilmez; bütün oyunlar için Oyunlar sayfasında tek Google girişi (`oyunlar/kapi.js`). Tarayıcı testleri girişe göre güncellendi, yalnızca GitHub'da çalışır; henüz çalışmadı. İstenen görseller gelirse mantar, kapan, yuva, itici taş, güç küreleri ve kapı çizimlerinin yerine konur (`sahne.js`, `ekdoku`).
  - Site sahibinin 10 nesne çizimi (`Oyun_Nesneleri_10_PNG.zip`, bilgisayarında İndirilenler klasöründe) 28 Aralık'ta oyuna kondu: `tasarim/oyun/yilan-nesne.py`. Mantarın yandan görünen sapı kesildi.
- [~] 8d. Vampir Köylü
  - Yapıldı (kc-v414, yayında değil): oyuncu, hakem ve tahta ekranları, gece–sabah geçişi, 5–60 kişi, dört dil, deneme oyuncuları, müzik (8e). 5, 20 ve 60 sanal oyuncuyla bütün iletiler okundu, başkasının rolü hiçbirinde yok. Kaldı: gerçek telefonlarla ve sınıfta deneme, hakemin gerçek Google girişi, GitHub'daki gerçek Cloudflare aracı. Yayınlanırken oyun sunucusu da yeniden yayınlanmalı (yeni `Koy` parçası).
- [~] 8e. Müzik: önce eldeki sesler, kalan kredi ve tahmini kredi listelenir; onaysız üretilmez
  - Vampir Köylü yapıldı (kc-v415, yayında değil, 28 Aralık 2026'da onaylandı): 5 müzik ve 4 doğa sesi birer kez üretildi, 2.364 kredi. Asıl kayıtlar `tasarim/oyun/vampir-ses/`, hazırlayan `tasarim/oyun/vampir-ses.py`. Tarzı site sahibi beğendi. Öbür yedi oyun yapıldı (kc-v416, yayında değil): 7 müzik ve 17 kısa ses birer kez üretildi, 5.001 kredi. Asıl kayıtlar `tasarim/oyun/oyun-ses/`, hazırlayan `tasarim/oyun/oyun-ses.py`, çalan `oyunlar/muzik.js`; müzik ve efekt ayrı ayrı kapanır. Sesleri site sahibi onayladı (29 Aralık 2026), değiştirilmez. Kaldı: gerçek telefonda deneme, GitHub'daki çeviri ve güvenlik testleri. Yeni ses dosyaları da `.ses` biçiminde olmalı: indirme yöneticileri mp3'ü yakalayıp sayfaya boş cevap veriyor.
- [~] 9. Askerî yemek sayfasının kaldırılması, kök klasörün düzeni, kullanılmayan dosyalar (kanıtla; emin olunmayan sorulur)
  - Yapıldı (**29 Aralık 2026'da canlıya çıktı**, PR 144): askerî yemek sayfası, on kullanılmayan dosya, `yemekfoto.js`'deki hiç açılmayan panel, `ana.css`'deki 266 kural. 40 ekran eski hâliyle aynı çıktı.
  - Kaldı: kök klasörün düzeni ve aynı işi yapan kodların birleştirilmesi (bütün sayfaları değiştirdiği için `yenileme/9-kitaplik` onaylandıktan sonra ayrı taslakta). `gorseller/reklam/5-notlar-banner.jpg` ve `odev/` sayfası site sahibinin kararıyla 29 Aralık 2026'da silindi.
- [~] 10. Hız ve sağlamlık, ücretsiz sınır hesabı
  - Yapıldı (kc-v448, **29 Aralık 2026'da canlıya çıktı**, PR 145): ana sayfa 2037 KB'tan 831 KB'a indi, açılışta zıplama 1,18'den 0,03'ün altına; çeviriler dile göre; zayıf internette son menü yaklaşık 1,2 saniyede. Sınır hesabı `ACIL-DURUM.md`. Kaldı: gerçek telefonda ölçüm.
- 29 Aralık 2026 akşamı 1–8. bölümler ve kitaplık (143) `main`'e girdi, **canlıda**. Yukarıdaki "yayında değil" notları o tarihten öncesine aittir. 9 (144) ve 10 (145) da aynı gece yayınlandı; geri dönüş `yedek/temizlik-hiz-oncesi`. Kalan: 2. bölüm, 9'un ikinci yarısı, 11 ve teslim denetimi.
- [ ] 11. Bütün testler
- [ ] Teslim: istek metni baştan okunur, her madde tek tek işaretlenir

## Görseller gelince
28 Aralık 2026: site sahibi 148 görseli tek zip olarak verdi (`Sohbet_Gorselleri_Full_HD_Konu_Adli.zip`, site sahibinin bilgisayarında İndirilenler klasöründe; 390 MB olduğu için depoya konmadı).
Dosya adları listedekinden farklıdır, baştaki sıra numarasıyla tanınır: 001–004 ana sayfa, 005–011 gökyüzü (006 tekrar), 012–018 yurtlar, 019–025 oyun kapakları, 026–036 sayfa sahneleri, 037–040 yurt listesi ve Oyunlar,
041–060 özel günler (061 tekrar), 062–071 Vampir Köylü, 072–077 Yılan zemin ve nesneleri, 078–089 oyun içi arka planlar, 090–093 hafıza kartları, 094–120 yılanlar, 121–148 takım temaları.
Kullanılanlar: özel günler (`tasarim/ozel/uret.py`), takım temaları (`tasarim/tema/sehir.py`), ana sayfa ve bölüm sayfaları (`tasarim/sayfa/uret.py`: 002, 004, 026–030, 032, 034–036, 038). Oyunlar (`tasarim/oyun/uret.py`): 019–024, 039–040, 072, 078–092. Sırada yılanlar (8c) ve Vampir Köylü (8d). Yerine yenisi gelen eski çizimler (`karsilama-ogrenciler`, `ders-notlari`, `ortalama`, `takvim`, `yol-arkadasi`, `rehber`, `sinav-kocum`, `bos-ekran`, `bos-durum`, `yurtlar-kampus`, `ders-sayfasi`) yayından sonra, 9. maddede kullanılmadığı kanıtlanıp silinecek. Eksik dört görsel: `ozel-19-mayis`, `kapak-kelime-avi`, `vampir-gece-telefon`, `vampir-sabah-telefon`.
Yurt binası görsellerinden 017 ve 018'deki bayrakların ay yıldızı yok; kullanılacaksa düzeltilmeli.
Aslı `tasarim/gorseller/` altına, sıkıştırılmış kopyası `gorseller/` altına konur. Yemek fotoğrafı çizdirilmez (27 Aralık kararı): site sahibinin yükledikleri kalır, fotoğrafı olmayan yemekte temsili görsel
durur, fotoğraf `AGENTS.md` 12. bölümdeki tarifle eklenince temsili görsel kendiliğinden kalkar.
Yurt binaları şeffaf katmandır; arkalarına öğüne göre `gok-*` gökyüzü katmanı gelir.
Yalancılar Kahvesi'nin kapağı için prompt yoktur: oyunun kendi görüntüsünden alınır, oyuna dokunulmaz.
