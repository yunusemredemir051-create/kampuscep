# Kararlar günlüğü
# İlerleme takibi

Bu dosya, ARAYUZ-PLANI.md'deki işlerin sırasını ve durumunu tutar. Codex'e verilen **"Sıradaki adımı yap"** komutu
bu dosyaya göre yürür (kurallar: AGENTS.md 10. bölüm). Site sahibinin isteklerinin tam metinleri `istekler/` klasöründedir.

Etiketler: **[Codex]** yalnızca Codex · **[ChatGPT → Codex]** önce ChatGPT görsel yön/görsel/metin hazırlar (`tasarim/`), sonra Codex uygular · **[Codex → ChatGPT → Codex]** Codex ihtiyaç listesini çıkarır, ChatGPT üretir, Codex yerleştirir. İş bölümü: AGENTS.md 11. bölüm ve `CHATGPT.md`.

Not: madde numaraları kimlik içindir; sıra, dosyadaki yukarıdan aşağıya diziliştir (49–51 sonradan eklendi).

Durumlar: `[ ]` bekliyor · `[~]` devam ediyor (PR açık) · `[x]` tamamlandı (PR birleştirildi) · `[!]` karar bekliyor

## 1. Üniversite Evi menüsü (Ek 2)
- [x] 1. **[Codex]** Ek 2: menünün neden çekilemediğini bu bilgisayardan ve GitHub Actions'tan test ederek kanıtla, çözüm seçeneklerini sun; seçilen çözümü uygula — karar gerekir — [PR #1](https://github.com/yunusemredemir051-create/kampuscep/pull/1), [PR #7](https://github.com/yunusemredemir051-create/kampuscep/pull/7)

## 2. Güvenlik ve kod temizliği (Ek 6)
- [x] 2. **[Codex]** Ek 6 / A-1: güvenlik raporu (kod değişikliği yok) — [PR #8](https://github.com/yunusemredemir051-create/kampuscep/pull/8)
- [~] 3. **[Codex]** Ek 6 / A-3: rapordaki açıkları önem sırasıyla kapat (her açık ya da açık grubu ayrı PR; hepsi bitince işaretle) — K-1 [PR #9](https://github.com/yunusemredemir051-create/kampuscep/pull/9), Y-1 [PR #10](https://github.com/yunusemredemir051-create/kampuscep/pull/10); O-1–O-4, D-2, D-5–D-7, E-1, E-2 final güvenlik PR'ında (26 Aralık); O-5, O-6, D-8, D-9 açık (GUVENLIK-RAPORU.md "Son durum")
  - Ek bulgular (Codex sunumu, 30 Kasım): **(E-1)** herkese açık depoda imza anahtarı `_uygulama/test-anahtari.jks` — Play yükleme/uygulama imzası ve Firebase SHA kayıtlarıyla ilişkisi kontrol edilir, ilişkiliyse anahtar yenilenir ve depodan çıkarılır (geçmişten silme kararı site sahibiyle); **(E-2)** self-hosted runner (`turkiye`) yazma yetkili: yalnızca zamanlanmış/elle tetiklenen işlerde kalmalı, PR'larla asla tetiklenmemeli, iş akışı izinleri en aza indirilir.
- [ ] 4. **[Codex]** Ek 6 / B: kod temizliği ve MIMARI.md

## 3. Android altyapısı (Ek 7)
- [ ] 5. **[Codex]** Ek 7 / 1. aşama: mimari karşılaştırma (önce istekler/mobil-uygulama.md) — karar gerekir
- [ ] 6. **[Codex]** Ek 7 / 2. aşama: Android altyapısı (seçilen mimariyle; APK gerçek telefonda denenir)

## 4. Temiz adresler (Ek 1)
- [ ] 7. **[Codex]** Ek 1

## 5. Tasarım dili, tema sistemi ve gezinme
- [ ] 8. **[ChatGPT → Codex]** Adım 0 + Ek 11 / 1. aşama: tasarım dili ve merkezi tema sistemi (mobil öncelikli)
- [ ] 9. **[Codex]** Adım 1: gezinme (mobil öncelikli)

## 6. Sponsorluk ve reklam
- [ ] 10. **[ChatGPT → Codex]** Ek 9: Sponsorluk ve Reklam Merkezi (önce istekler/sponsorluk-reklam.md) — paket, fiyat ve başvuru yöntemi kararı gerekir
- [ ] 11. **[Codex]** Ek 10 / 1. aşama: site içi reklam yerleşim planı (kod yok; önce istekler/reklam-alanlari-ve-temalar.md) — karar gerekir
- [ ] 12. **[Codex]** Ek 10 / 2. aşama: reklam bileşenleri ve veri yapısı
- [ ] 49. **[ChatGPT → Codex]** Ek 12 / 1. aşama: Oyun Merkezi + 2048, Yılan, Refleks Testi (önce istekler/oyun-merkezi.md; oyun kartı görselleri ChatGPT'den, yoksa sade CSS/SVG)
- [ ] 50. **[Codex]** Ek 12 / 2. aşama: Hafıza Kartları, Kelime Avı, Bilgi Yarışması
- [ ] 51. **[Codex]** Ek 12 / 3. aşama: skor senkronizasyonu, güvenlik kuralları, mobil/Android ve performans testi

## 7. Sayfa sayfa arayüz (her biri mobil öncelikli, Ek 7 3. aşama kurallarıyla; Ek 10 reklam bileşenleri kullanılır; özel gün önizlemeleri kontrol edilir)
- [ ] 13. **[ChatGPT → Codex]** Adım 2: ana sayfa
- [ ] 14. **[ChatGPT → Codex]** Adım 3: yurtlar ve yemek menüsü
- [x] 15. **[ChatGPT → Codex]** Adım 4: notlar ve ders listesi (Claude, dal `arayuz/notlar-bolumu`, [PR 123](https://github.com/yunusemredemir051-create/kampuscep/pull/123))
- [x] 16. **[ChatGPT → Codex]** Adım 5: ders sayfası (Claude, dal `arayuz/notlar-bolumu`, [PR 123](https://github.com/yunusemredemir051-create/kampuscep/pull/123))
- [ ] 17. **[ChatGPT → Codex]** Adım 6: Sınav Koçum
- [ ] 18. **[ChatGPT → Codex]** Adım 7: takvim
- [ ] 19. **[ChatGPT → Codex]** Adım 8: araçlar
- [ ] 20. **[ChatGPT → Codex]** Adım 9: ayarlar
- [ ] 21. **[ChatGPT → Codex]** Adım 10: Yol Arkadaşı
- [ ] 22. **[ChatGPT → Codex]** Adım 11: mağaza ve sponsor sayfaları
- [ ] 23. **[ChatGPT → Codex]** Adım 12: yan sayfalar
- [ ] 24. **[Codex]** Adım 13: son tutarlılık turu

## 8. Temalar, ses, titreşim, performans
- [ ] 25. **[ChatGPT → Codex]** Ek 7 / 4. aşama + Ek 11 / 2. aşama: temalar ve arka plan atmosferleri (klasik, Türk, takım temaları; açık/koyu)
- [ ] 26. **[Codex]** Ek 7 / 5. aşama: ses, animasyon, dokunsal geri bildirim
- [ ] 27. **[Codex]** Ek 7 / 6. aşama: performans ve test

## 9. Özel günler ve Ramazan (Ek 8)
- [ ] 28. **[Codex]** Ek 8 / 1. aşama: inceleme raporu (önce istekler/ozel-gunler.md) — site sahibinin bildirdiği 7 hata dahil (ARAYUZ-PLANI.md Ek 8)
- [ ] 29. **[Codex]** Ek 8 / 2. aşama: altyapı ve önizleme
- [ ] 30. **[Codex]** Ek 8 / 3. aşama: Ramazan, sayaçlar, imsakiye, şehir seçimi
- [ ] 31. **[Codex → ChatGPT → Codex]** Ek 8 / 4. aşama + Ek 11 / 3. aşama: gün gün tasarım ve özel gün arka planları
- [ ] 32. **[Codex]** Ek 8 / 5. aşama: test

## 10. Yönetici paneli (Ek 3) ve reklam yönetimi
- [ ] 33. **[Codex]** Ek 3 / 1. aşama: tasarım belgesi ve maliyet — karar gerekir
- [ ] 34. **[Codex]** Ek 3 / 2. aşama: yetki ve güvenlik kuralları
- [ ] 35. **[Codex]** Ek 3 / 3. aşama: içeriğin Firestore'a taşınması
- [ ] 36. **[Codex]** Ek 3 / 4. aşama: panel ekranları
- [ ] 37. **[Codex]** Ek 3 / 5. aşama: görselden menü aktarma
- [ ] 38. **[Codex]** Ek 10 / 3. aşama: reklamların panelden yönetimi, gösterim/tıklama ölçümü ve sponsor raporları

## 11. Yapay zekâ asistanı (Ek 5)
- [ ] 39. **[Codex]** Ek 5 / 1. aşama: tasarım belgesi, maliyet, ilk 30 test sorusu — karar gerekir (asistanın adı dahil)
- [ ] 40. **[Codex + ChatGPT inceleme]** Ek 5 / 2. aşama: dizinleme ve asistan/ dosyalarının ilk sürümleri
- [ ] 41. **[Codex]** Ek 5 / 3. aşama: erişim ve ölçümü
- [ ] 42. **[Codex]** Ek 5 / 4. aşama: cevap üretimi ve güvenlik sınırları
- [ ] 43. **[Codex]** Ek 5 / 5. aşama: tam test seti ve karşılaştırma raporu
- [ ] 44. **[Codex]** Ek 5 / 6. aşama: yönetici paneli ekranları

## 12. Altyapı (Ek 4)
- [ ] 45. **[Codex]** Ek 4 / 1: hata bildirimleri
- [ ] 46. **[Codex]** Ek 4 / 2: veritabanı yedeği
- [ ] 47. **[Codex]** Ek 4 / 3: önizlemede giriş
- [ ] 48. **[Codex]** Ek 4 / 4: hız turu

## Kararlar günlüğü

Verilen kararlar buraya tarihiyle yazılır (örn. "2026-11-20 · Ek 2: Türkiye VPS'i seçildi").

- 2026-11-17 · Ek 2: Neden kanıtlandı (yurt dışından zaman aşımı, Türkiye'den 2,8 sn'de açılıyor; ayrıca site tasarımı değiştiği için eski okuyucu bozuktu). Site sahibi önerilen sırayı seçti: önce ücretsiz Cloudflare Worker aracısı (A) denenecek, olmazsa küçük bir Türkiye VPS'i (B).
- 2026-11-17 · Ek 2: (A) denendi, çalışmadı. Cloudflare Worker GitHub'dan çağrılınca 502, Türkiye'den çağrılınca bile istek Frankfurt'tan (FRA) çıktığı için 522 verdi. Worker artık kullanılmıyor (Cloudflare panelinde kc-unievi olarak duruyor, silinebilir). Karar bekliyor: (B) Türkiye VPS'i + self-hosted runner ya da (C) site sahibinin bilgisayarı.
- 2026-11-17 · Ek 2: Site sahibi (C)'yi seçti: iş akışı site sahibinin Windows bilgisayarındaki self-hosted runner'da (etiket `turkiye`) çalışır. Bilgisayar kapalıysa iş sırada bekler. Depo herkese açık olduğu için dış katkıcıların PR iş akışları onaya bağlanır.
- 2026-11-22 · Ek 2: 19 Kasım'dan beri işler sırada bekleyip 24 saat sonra iptal oluyordu, çünkü runner indirilmiş ama GitHub'a kaydedilmemişti. Runner `EMRE` adıyla, `turkiye` etiketiyle Windows hizmeti olarak kuruldu. İlk iş, Windows'un PowerShell betik engeline takıldı; iş akışına yalnızca bu iş için geçerli izin (`PSExecutionPolicyPreference: Bypass`) eklendi. `setup-python` yönetici izni istediği için kurulumsuz resmî zip Python'a geçildi; gerçek veriye bağlı bozuk bir test ve Türkçe commit mesajının bozulması düzeltildi. Dal üzerinde iş baştan sona başarılı çalıştı (siteden okudu, `veri.js`'i güncelledi).
- 2026-11-22 · Ek 6: Güvenlik raporu (PR #8) birleştirildi. K-1 (Yol Arkadaşı ilan denetimi) PR #9 ile kapatıldı; kural v7 site sahibi tarafından Firebase konsolunda yayınlandı.
- 2026-11-22 · Ek 6 / Y-1: Site sahibi (a) + (b)'yi seçti: kız/erkek seçimi ilk seçimden sonra 30 günde bir değişir (silinemeyen `turKilidi` kaydı), ilana katılma 10 sn'de 1 ve günde en çok 5. (c) numara için sahip onayı Adım 10'da değerlendirilecek.
- 2026-12-23 · Tasarım dili 2 ("sahne"): Site sahibi ilk denemeyi (pastel bölüm renkleri, tuş kalınlığı) acemice buldu, Halk Ekranı ve Finans Ekranı çizgisini referans gösterdi. Yeni dil: siyaha yakın lacivert zemin, köşeden kobalt ışık, 3D nesneler, Montserrat başlık + Manrope metin. 3D nesneler Blender ile üretilir (kaynağı `tasarim/3b/sahne.py`; `python3 sahne.py yemek 1000 72`), nesneler tek başına durur (ilk halindeki dikişli cep kaldırıldı: site sahibi istemedi, nesnelere cep ekleme); karşılamada uygulamanın gerçek ekranını gösteren telefon var. Tema seçmemiş ziyaretçide açılış teması koyu (tema.js `VARSAYILAN`). 1. adım: ortak dil, gezinme, ana sayfa, sekmeler. Sonraki: ders sayfası ve Sınav Koçum; yurt sayfaları ve Yol Arkadaşı; mağaza ve yan sayfalar.
- 2026-12-23 · Arayüz düzeltmeleri (12 madde): 3D cep ve telefon nesneleri site sahibinin isteğiyle kaldırıldı, eski öğrencili görsel geri geldi. Göze batan yeni görsel fikri önce sorulur. Yurt/bölüm/sınıf seçimi, takvim, ayarlar, araçlar, notlar, Yol Arkadaşı ve gelecek menüler ortak parçalarla yenilendi. Haber kapsamı eğitim ve kampüse indirildi, Öğrenci Rehberi ayrıldı.
- 2026-12-23 · Dil: Çeviriler dört dilde `dil-ek.js`'te. Türkçe kalanlar bilinçli: ders notu, soru, PDF, haber ve rehber yazılarının gövdesi, gizlilik ve kullanım koşulları metni, sponsor sayfası. Bunların başında o dilde "yalnızca Türkçe" notu çıkar (sponsor sayfası hariç).
- 2026-12-23 · Ek 12 / Oyun Merkezi: 6 oyun `/oyunlar/` altında yapıldı (2048, Yılan, Hafıza Kartları, Kelime Avı, Refleks Testi, Bilgi Yarışması); internetsiz çalışır, puanlar cihazda kalır. Hesaba puan kaydı ve sıralama yapılmadı: Firestore kuralı yayınlanmasını gerektirir, site sahibinin kararı bekleniyor.
- 2026-12-23 · Oyunlar 2. tur, 1. aşama: rekor tablosu (`oyun/rekor-tablosu`). Sunucu kodu hazır ve yerelde denendi; Cloudflare'de yayınlanması ve site sahibinin onayı bekleniyor. Sıradaki aşamalar: Sudoku, Yalancılar Kahvesi, koşu oyunu.
- 2026-12-23 · Oyunlar 2. tur: site sahibi üç oyunu birden istedi (birleştirme sonra). Sudoku (`oyun/sudoku`), Yalancılar Kahvesi (`oyun/yalancilar-kahvesi`) ve Kampüs Koşusu (`oyun/kampus-kosusu`) yapıldı, PR'lar birbirinin üstüne kurulu. Bekleyen: `kc-oyun` sunucusunun yayınlanması, karakter seslerinin onayı ve üretimi, gerçek telefonlarda akıcılık denemesi, birleştirme onayı.
- 2026-12-23 · Yalancılar Kahvesi baştan yapıldı (`oyun/yalancilar-hayvanlar`): altı hayvan, bomba cezası, Güneş/Ay/Yıldız/Joker kartları, yatay ekran, 250 seslendirme. Bekleyen: ayının sesi (site sahibi A/B/C adaylarından seçecek, 50 replik), gerçek telefonda deneme, `kc-oyun` sunucusunun yayınlanması, birleştirme onayı.
- 2026-12-24 · Yalancılar Kahvesi 2. tur (`istekler/yalancilar-kahvesi-3.md`, dal `oyun/yalancilar-2-tur`), 1. adım: aslan yeni yöntemle baştan modellendi, ağız harflere göre oynuyor, ayının 50 repliği (C sesi) eklendi. Site sahibinin video onayı bekleniyor; onaydan sonra kalan beş hayvan ve sahne işleri.
- 2026-12-24 · Yalancılar Kahvesi 2. tur bitti (`oyun/yalancilar-2-tur`): altı kürklü hayvan, el kol jestleri, yeni mekân, gerçekçi bomba ve patlama, sayı söyleyen yeni sesler, 360° bakış, mesaj, altın, eşya atma, şikâyet/engelleme, dik telefonda da yan açılış. Bekleyen: site sahibinin önizleme onayı, `kc-oyun` sunucusunun yayınlanması (yeni ileti türleri ve tablolar), gerçek telefonda akıcılık denemesi, gizlilik metninin gözden geçirilmesi.
- 2026-12-24 · Yalancılar Kahvesi 3. tur (`istekler/yalancilar-kahvesi-4.md`, dal `oyun/yalancilar-3-tur`): 15 madde. Otomatik şüphe, yeni bot aklı, büyük kahvehane ve arka masalar, "Yalancı!" sahnesi, parmakla kart atma, kavranan pense, yeni bomba, kalıcı patlama hasarı, cevaplaşan sesler (66 yeni söz + bardak sesi, 1.932 kredi), girişsiz oyuncu cüzdanı ve Google birleştirme, ekran kararınca kendini kurtarma. Bekleyen: site sahibinin önizleme onayı, `kc-oyun` sunucusunun yayınlanması (100 altın, cihaz profili ve birleştirme bununla çalışır), gerçek telefonda deneme.
- 2026-12-25 · Yalancılar Kahvesi 4. tur (`istekler/yalancilar-kahvesi-5.md`, dal `claude/optimistic-mayer-09ruis`): 14 madde. Şartlı konuşma, son kablo sahnesi, gerçek ateş ve kan, yeni jestler, yeni kedi, eşya düğmesi, kabloya dokunarak seçme, baştan yapılan kahve, işletmeci, garson, müzisyenler ve müşteriler, yöne göre ortam sesi, 20/15/10/5 altın, 7 günlük ödül, profil fotoğrafı. Bekleyen: site sahibinin önizleme onayı, `kc-oyun` sunucusunun yeniden yayınlanması, gerçek telefonda deneme, birleştirme.
- 2026-12-25 · Yalancılar Kahvesi 5. tur (`istekler/yalancilar-kahvesi-6.md`, dal `claude/optimistic-mayer-09ruis`): 11 madde. Hızlanan akış, ses ve ışığın aynı anda başlaması, göz noktasındaki kamera, yeni bomba, oymalı masa ve deri koltuklar, kahvenin sakin köşesi, her maçta başka koltuk, uzaklığa göre ortam sesi, birbirine bağlı 180 diyalog, son sözler, yeni gece kıyafetleri. Bekleyen: site sahibinin önizleme onayı, `kc-oyun` sunucusunun yeniden yayınlanması (`kural.js` süreleri değişti), gerçek telefonda deneme, birleştirme.
- 2026-12-25 · Yalancılar Kahvesi 6. tur, yayın öncesi son tur (`istekler/yalancilar-kahvesi-7.md`, dal `claude/optimistic-mayer-09ruis`): 9 madde. Bekleme odası, bot ekleme, kopup dönme, sahiplik geçişi, sakin akış, takip eden kamera, doğal salon sesleri, garsonun yürüyüşü, okunaklı menü, gerçek ampuller, altı ayrı yüz, Boran'ın son sözü, hata kaydı. Kontrol listesi `tasarim/3b/oyun/kontrol-listesi-6.md`. Bekleyen: site sahibinin önizleme onayı, `kc-oyun` sunucusunun yeniden yayınlanması, gerçek telefonda deneme, birleştirme.
- 2026-12-25 · Site sahibi "Subway Surfers'a benzeyen oyun hariç tüm oyunları yayınla" dedi. Kampüs Koşusu siteden çıkarıldı (son hâli d299f79c), öbür 8 oyun yayına alındı. Çevrim içi masalar ve ilk 10 tablosu için `kc-oyun` sunucusunun yayınlanması gerekiyor.
- 2026-12-25 · Yalancılar Kahvesi 7. tur (`istekler/yalancilar-kahvesi-8.md`, dal `claude/optimistic-mayer-09ruis`): telefon için önceden çizilmiş kafe, hafif karakterler, üç grafik düzeyi ve otomatik ayar, `?olcum=1` ölçüm ekranı; bütün sitede tek giriş; konuşma sırası, 92 yeni söz, beş yeni eşya, haftalık 100 altın, masada sesli konuşma, yeni menü. PR açık (https://github.com/yunusemredemir051-create/kampuscep/pull/110); site sahibinin telefonda denemesi ve "birleştir" demesi bekleniyor. İlk telefon denemesi: Orta 60, Yüksek 51, Düşük 60 kare/sn. Site sahibinin kararı (25 Aralık): Android uygulamasında mikrofon olsun (izin eklendi, birleşince yeni sürüm Play'e yüklenecek), sesli konuşma her ağda çalışsın (Cloudflare TURN desteği eklendi, anahtarı site sahibi girecek).
- 2026-12-24 · Logo: Site sahibi logonun 3 boyutlu sürümünü onaylayıp her yerde kullanılmasını istedi. Usta dosya ve üretici `tasarim/logo/`, eski logolar `tasarim/logo/eski/`. Aynı işte Android ikonunun daire kesiminde görünen siyah/beyaz kenarı (arka plandaki `inset`) düzeltildi.
- 2026-12-26 · Notlar: Site sahibi dışarıdan gelecek derslerin yeniden yazılmasını, çıkmış soruların ise aynen kalmasını istedi. İlk örnek ders Genel Muhasebe (dal `icerik/notlar-yenileme`). YBS derslerine dokunulmaz, muhasebe dersleri ayrı tutulur. Hoca adı PDF'lerde yazmaz ama aramada dersi bulur. Notlar bölümünün yeni tasarımı (madde 15 ve 16) ayrı PR olacak.
- 2026-12-26 · Notlar: Site sahibi bütün derslerin aynı düzende eklenmesini istedi. İlk grup sekiz mühendislik dersi (dal `icerik/dersler-2`): Matematik I–II, Lineer Cebir, Diferansiyel Denklemler, Fizik I–II, Genel Kimya, Termodinamik. Diğer derslerin kaynakları indirme sınırı dolduğu için henüz inmedi. Site sahibinin önizleme onayı bekleniyor.
- 2026-12-26 · Notlar: İkinci grup üç mühendislik dersi (dal `icerik/dersler-3`): Algoritma ve Programlama, Ayrık Matematik, Olasılık ve İstatistik. Ders sayfasındaki ünite sayısı artık sınav özetini saymaz. Site sahibinin önizleme onayı bekleniyor.
- 2026-12-26 · Yalancılar Kahvesi görüntüsü (dal `claude/final-oyun`): Site sahibi sadeleştirilmiş görüntüyü beğenmedi, eski gerçekçi görüntü Yüksek ve Orta düzeye geri geldi; hafif çizim yalnızca Düşük'te kaldı. Düzey yüklenirken gerçek sahne ölçülerek seçiliyor. Modeller görünüm değişmeden seyreltildi (2,0 milyon üçgenden 0,8–0,95 milyona).
- 2026-12-26 · Site sahibi işleri bundan sonra Claude Code'un yapacağını söyledi; kurallar tek dosyada (`AGENTS.md`) toplandı.
- 2026-12-26 · Notlar: Site sahibi bütün derslerin aynı düzende eklenmesini istedi. İlk grup sekiz mühendislik dersi (dal `icerik/dersler-2`): Matematik I–II, Lineer Cebir, Diferansiyel Denklemler, Fizik I–II, Genel Kimya, Termodinamik. Diğer derslerin kaynakları indirme sınırı dolduğu için henüz inmedi. Yayında.
- 2026-12-26 · Notlar: İkinci grup üç mühendislik dersi (dal `icerik/dersler-3`): Algoritma ve Programlama, Ayrık Matematik, Olasılık ve İstatistik. Ders sayfasındaki ünite sayısı artık sınav özetini saymaz. Yayında.
- 2026-12-26 · Notlar: Sağlık Bilimleri Fakültesi başlığı ve ilk iki dersi (dal `icerik/saglik-dersleri`): Fizyoloji, Tıbbi Biyoloji ve Genetik. Yayında.
- 2026-12-26 · Notlar: İktisadi ve İdari Bilimler Fakültesi başlığına iki ders (dal `icerik/hukuk-iktisat`): Hukuka Giriş, İktisada Giriş. YBS'deki Mikro İktisat dersine dokunulmadı. Yayında.
- 2026-12-26 · Notlar bölümünün yeni tasarımı (dal `arayuz/notlar-bolumu`): kısa ders bulma ekranı, favoriler, ders sayfasında ayrı bölümler, site içi okuyucu, istek ve bildirim düğmeleri. Site sahibi okuyucu için Mozilla pdf.js kitaplığının eklenmesini onayladı. Yayında.
- 2026-12-29 · Notlar: Site sahibi önceki tasarımı karışık buldu ve "kitaplık" tasarımını seçti (dal `yenileme/9-kitaplik`): her ders bir kitap, ders sayfasında içindekiler listesi, ünitenin ayrıntısı dokununca açılır. Notu olmayan dersler gösterilmez. YBS derslerinin içeriğine dokunulmadı, yalnızca kapakları var.
