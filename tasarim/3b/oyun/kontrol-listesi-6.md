# Yalancılar Kahvesi, yayın öncesi son tur: kontrol listesi

✅ yapıldı ve denendi · ⚠️ yapıldı ama eksik denendi, nedeni yanında

**Her satır için geçerli:** denemeler bilgisayarda, ekran kartı olmayan bir tarayıcıda yapıldı. **Gerçek telefonda denenmedi, sesler kulakla dinlenmedi.** Telefon boyutları ve yavaş internet taklit edildi.

| # | Madde | Durum | Nasıl denendi |
|---|---|---|---|
| 1 | Oda kurma, kodla ve linkle girme, 4 kişi | ✅ | İki ayrı tarayıcı sayfası |
| 1 | Bot ekleme ve çıkarma (1, 2, 3), kim geldi, kim hazır, hangisi bot | ✅ | Sunucu testi ve görüntü |
| 1 | Kopanın yerine bot, dönünce aynı yerden devam | ✅ | Maç ortasında bağlantı kesildi, aynı kodla dönüldü |
| 1 | Oda sahibi çıkınca sahiplik geçiyor | ✅ | Çıkınca hemen, interneti kesilince 8-12 saniyede |
| 1 | Telefon çalması, ekran kilidi, arka plan | ⚠️ | Sayfa arka plana alınarak denendi; gerçek arama ve kilitle denenmedi |
| 1 | Herkes aynı kartı, sırayı, sonucu, patlamayı, eşyayı aynı anda görüyor | ✅ | Ayrı sayfaların olayları tek tek karşılaştırıldı (aşağıda) |
| 1 | Dolu oda, yanlış kod, başlamış oyun, kopan internet mesajları | ✅ | Dört dilde |
| 1 | Tablo puanı için en az 2 gerçek oyuncu | ✅ | Puanı sunucu veriyor |
| 1 | Aynı anda 20'den fazla oda | ✅ | 22 oda birlikte |
| 2 | Kart masaya oturunca 1-1,5 saniye sonra sıra geçiyor | ✅ | Ölçüldü: 1,2-1,55 saniye |
| 2 | Bot düşünme hızı aynı | ✅ | Değiştirilmedi |
| 2 | "Yalancı!" sonrası gerilim, kartların tek tek açılması, tepkilere zaman | ✅ | Ölçüldü: sözden ilk karta 2,2 sn, kartlar arası yaklaşık 0,8 sn |
| 3 | Kamera yumuşakça takip ediyor, masa görüntüde, sıra bizdeyken kendi kartlarımız | ✅ | Dönüş hızının ortası saniyede 1,5°, yüzde 95'i 29°'nin altında |
| 3 | Parmakla bakarken çekişmiyor | ✅ | Sürükleme sırasında takip duruyor, bırakınca dönüyor |
| 4 | Cızırtılı dar ses kalktı, doğal oda yankısı | ⚠️ | Ses kaydında ölçüldü (14 kHz'e kadar dolu); kulakla dinlenmedi |
| 4 | Her maçta karışık sıra, komik konuşmalar | ⚠️ | Sıra denendi; kulakla dinlenmedi |
| 5 | Garsonun yürüyüşü baştan | ✅ | Kare kare görüntü, video |
| 5 | Müşteriler farklı süre ve hareketlerle, birbirine bakarak | ✅ | Görüntü |
| 6 | Büyük ve ışıklı menü, okunur tabelalar | ✅ | Oturulan yerden ve yakından görüntü |
| 6 | Cam, duy ve parlayan telli ampul; pürüzsüz abajur | ✅ | Bütün lambalara yakından bakıldı |
| 6 | Ahşap, kumaş, ışık ve eşyalar | ✅ | Salonun her yönünden görüntü |
| 7 | Altı ayrı yüz | ✅ | Önce/sonra yakın çekim |
| 7 | Ağız sesle tam tutuyor, eller kafaya girmiyor | ⚠️ | Ölçüldü. Alın silerken el, tilki ve kurtta kürkün içine en çok 2,4 cm giriyor; deriye girmiyor |
| 8 | Boran'ın karışan son sözü, 3 hali; kimse araya girmiyor; Rıfkı'nın sorusu | ⚠️ | Maçlarda çaldı, sırasında başka söz yok; kulakla dinlenmedi |
| 9 | Hata kaydı, kişisel bilgi yok | ✅ | Yalnızca yönetici görüyor; bu turda gerçek bir hatayı bu kayıtla buldum |

## Kendim bulup düzelttiğim 13 yer
1. Eşya fırlatırken nadiren kod hatası çıkıyordu (hata kaydından bulundu)
2. Yavaş telefon ilk eli 5-8 saniye geriden izliyordu. Karakterler artık bekleme odasında iniyor; sunucu da kartları herkesin ekranı açılınca dağıtıyor (en yavaş telefonu en çok 10 saniye bekler)
3. İşletmecinin ya da garsonun sözü bir telefonda oyunu 1-2 saniye bekletiyor, öbüründe bekletmiyordu
4. Girişsiz oyuncunun puanı saklandığı hâlde "puan çıkmadı" yazıyordu
5. Dar telefonda son kart "Şüphelen" düğmesinin altına giriyordu
6. Ayının alnında yarık, panda ile aslanın yakasında kırmızı lekeler vardı
7. Alın silerken tilki ile kurdun eli yüzüne giriyordu
8. Patlayanın çığlığı son sözüyle üst üste biniyordu; Boran konuşurken salondan söz geliyordu
9. Salondaki sesler masadakiler kadar yüksekti
10. 120 Hz telefonda oyun boşuna iki kat çizim yapıyordu; saniyede 60 ile sınırlandı (pil ve ısınma)
11. "Yalancı!" anında kopup dönen oyuncu, açılan kartları göremiyordu
12. Menüde oyunun adı arkadaki tabela yazısıyla üst üste biniyordu
13. Dört dilde eksik çeviriler tamamlandı

## Test sonuçları
| Test | Sonuç |
|---|---|
| Bot maçı, baştan sona | 25 maç (son 4 tanesi son kodla), hepsi bitti; donma, sayfa hatası, fazladan bomba yok |
| Çevrim içi maç, her oyuncu ayrı tarayıcı sayfasında | 10 maç (4 tane 2 kişilik, 3 tane 3 kişilik, 3 tane 4 kişilik), hepsi bitti; sonuç farkı yok |
| Yavaş internet (bir oyuncuya gelen her mesaj 0,25-1,25 saniye geç) | Yukarıdaki 10 maçın 7'si |
| Maç ortasında 14 saniye kopup dönme | Yukarıdaki 10 maçın 3'ü; dönen oyuncu aynı sonucu gördü |
| Aynı anın iki cihazda görünme farkı | Ortası 2-4 milisaniye; yavaş internette yaklaşık 0,4 saniye. Zorlanan bilgisayarda bir hamlede en çok 3 saniye görüldü |
| Aynı anda açık oda | 22 oda, 152 el; 6 odada kopup dönen vardı; fark yok |
| Sunucunun maç ortasında kapanıp açılması | Maç aynı elle sürdü |
| Kural, konuşma, altın, masa, tablo ve çeviri testleri | Temiz |

## ElevenLabs
10 üretim, 1.223 kredi. Kalan: 3.055 (toplam 39.070). Var olan hiçbir ses yeniden üretilmedi.

## Bilinmesi gerekenler
- Odalar, sunucu (`kc-oyun`) yayınlanmadan çalışmaz.
- Cloudflare'in ücretsiz hesabında odaların günlük bir süre sınırı var: bütün odalar toplamında yaklaşık 29 saat, yani günde birkaç yüz maç (hesaplandı, canlıda ölçülmedi). Aşılırsa odalar ertesi güne kadar açılmaz, bot masası çalışmaya devam eder.
