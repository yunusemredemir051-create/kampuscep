# Site kalabalıklaşırsa ya da bir hizmet durursa

Final haftası için kısa rehber. Her satır tek başına uygulanabilir; hiçbiri kullanıcı verisini silmez.

| Belirti | Neden | Yapılacak |
|---|---|---|
| Yorum, puan ve Yol Arkadaşı kimsede açılmıyor; menü ve notlar açılıyor | Günlük reCAPTCHA sınırı doldu (App Check anahtar alamıyor) | Google Cloud → reCAPTCHA → günlük sınırı yükselt. Hemen açılsın istersen: Firebase → App Check → Cloud Firestore → **Unenforce**. Güvenlik kuralları yine çalışır; yalnızca "istek siteden mi geliyor" denetimi kapanır. Yoğunluk bitince **Enforce** ile geri aç |
| Aynı belirti, reCAPTCHA sınırı dolu değil | Firestore günlük okuma hakkı (50.000) doldu | Hak her gün Türkiye saatiyle 10.00–11.00 gibi yenilenir. O ana kadar menü ve notlar çalışır |
| Oyunlarda çevrim içi masa açılmıyor | Cloudflare günlük hakkı doldu | Hak gece 03.00'te yenilenir. Botlarla oyun çalışmaya devam eder |
| Oyunlar siteyi zorluyor ya da bir sorun çıktı | — | `oyunlar/acik.js` dosyasında `true` yerine `false` yaz, kaydet. Birkaç dakikada bütün oyunlar kapanır, sitenin kalanı çalışır. Geri açmak için `true` yaz |
| Site hiç açılmıyor | GitHub Pages sorunu | githubstatus.com'a bak. Siteyi daha önce açmış telefonlarda menü, takvim ve son açılan sayfalar internetsiz de açılır |
| Yayındaki bir değişiklik bozdu | — | O PR'ın sayfasında **Revert** → açılan PR'ı birleştir (`GERI-DONUS.md`) |

## Günlük sınırlar ve hesap (29 Aralık 2026)

Yeni özellikler (müzikler, bölümler, Elmas Yılan, karşılıklı oyun, Vampir Köylü, yeni görseller) sayılarak yeniden hesaplandı.
Ücretsiz sınırlar (hizmetlerin kendi sayfalarından, 29 Aralık 2026):

| Hizmet | Sınır | Dolunca ne olur |
|---|---|---|
| Firestore (yorum, puan, ilan) | 50.000 okuma, 20.000 yazma/gün | Yorumlar durur, menü ve notlar çalışır. Türkiye saatiyle 10.00–11.00 gibi yenilenir |
| reCAPTCHA (App Check) | 10.000 doğrulama/ay, bizim koyduğumuz 500/gün | Yorum, puan ve Yol Arkadaşı açılmaz |
| Cloudflare Workers | 100.000 istek/gün | Skor kartı ve oyun sunucusu durur; oyunlar bota karşı ve bölümlerle çalışır. 03.00'te yenilenir |
| Cloudflare çevrim içi oda süresi | 13.000 GB-sn/gün = bütün odalar toplam 28 saat | Çevrim içi masa, karşılıklı oyun ve Vampir Köylü açılmaz |
| Cloudflare veritabanı | 5 milyon okuma, 100.000 yazma/gün, 5 GB | "En iyi 10" ve elmas kaydı durur |
| GitHub Pages | ayda 100 GB (esnek), site en çok 1 GB | GitHub uyarır. Site bugün yaklaşık 0,4 GB |

| Günlük ziyaretçi | Firestore okuma | Cloudflare istek | Oda süresi (28 saat) | GitHub trafiği (100 GB/ay) |
|---|---|---|---|---|
| 500 | 4 bin | 5 bin | 4 saat | 15 GB |
| 2.000 | 16 bin | 20 bin | 15 saat | 60 GB |
| 5.000 | 40 bin | 50 bin | 32 saat → **aşar** | 150 GB → **aşar** |

- **İlk dolan yine reCAPTCHA'dır**, yeni özelliklerin payı yoktur. Süre 1 saatken 500 ziyaretçide günlük sınır dolar; 7 güne çıkarılınca 500 ziyaretçide
  ilk gün 500, sonra 100–200; 2.000 ziyaretçide ilk gün 2.000, sonra 300–600 olur. Yer: Firebase → App Check → Uygulamalar → Web → **Token time to live**.
  ("Süre", bir telefonun bir kez doğrulandıktan sonra ne kadar yeniden doğrulanmadığıdır.)
- Yeni özellikler Firestore'a hiçbir okuma eklemez: bölümler ve yıldızlar telefonda, elmas ve odalar Cloudflare'de tutulur.
- Bir müzik 1,1–1,7 MB'tır ama telefona yalnızca bir kez ve yalnızca müzik açıkken iner. Oyunların ilk açılışı: Elmas Yılan 1,1 MB, Yalancılar Kahvesi yaklaşık 5,6 MB.
- Çeviri dosyası (dil başına yaklaşık 80 KB) yalnızca o dili seçen telefona iner; Türkçe kullanan indirmez.
- **Yayın günü** değişen dosyalar her telefona bir kez yeniden iner: 2.000 kişide yaklaşık 4 GB, sınırı zorlamaz.

Bunlar ölçüm değil hesaptır. Varsayımlar: ziyaretçi başına yaklaşık 8 Firestore okuması; ziyaretçilerin dörtte biri ilk kez geliyor (yaklaşık 2 MB:
ana sayfa 0,8 MB, bir PDF 0,44 MB, %30'u bir oyun ve müziği), kalanı 0,6 MB indiriyor; %30'u günde üç puanlı oyun, %5'i iki karşılıklı maç (4 dakika) oynuyor;
%3'ü 20 dakika Yalancılar Kahvesi masasında; günde 2, 5 ve 10 sınıf Vampir Köylü oynuyor (yarım saat). Oda açık kaldığı sürece süre sayılır, kimse yokken sayılmaz.
