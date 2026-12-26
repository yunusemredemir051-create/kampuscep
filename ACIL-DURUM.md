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

## Günlük sınırlar ve hesap (26 Aralık 2026)

Ücretsiz sınırlar: Firestore 50.000 okuma ve 20.000 yazma/gün · reCAPTCHA 10.000 doğrulama/ay ve bizim koyduğumuz 500/gün ·
Cloudflare 100.000 istek/gün, çevrim içi masa süresi toplam yaklaşık 28 saat/gün · GitHub Pages ayda 100 GB (esnek sınır).

| Günlük ziyaretçi | reCAPTCHA (süre 1 saat, bugünkü) | reCAPTCHA (süre 7 gün) | Firestore okuma | GitHub trafiği (aylık) | Çevrim içi masa |
|---|---|---|---|---|---|
| 500 | 500+ → **dolar** | ilk gün 500, sonra 100–200 | 4 bin | 15–22 GB | rahat |
| 2.000 | 2.000+ → **öğlene varmadan dolar** | ilk gün 2.000, sonra 300–600 | 16 bin | 60–90 GB | rahat |
| 5.000 | dolar | ilk gün 5.000, sonra 700–1.500; aylık 10.000 de aşılır | 40 bin | 150–225 GB → **aşar** | 17 saat |

Bunlar ölçüm değil hesaptır. Varsayımlar: ziyaretçi başına yaklaşık 8 okuma (yerel denemede iki kutu ilk açılışta 9, tekrarında 2), 1–1,5 MB
trafik (ana sayfanın ilk açılışı 1,1 MB, ortalama PDF 0,44 MB), ziyaretçilerin %3'ünün 20 dakika çevrim içi oynaması. "Süre", bir telefonun
bir kez doğrulandıktan sonra ne kadar yeniden doğrulanmadığıdır: Firebase → App Check → Uygulamalar → Web → **Token time to live**.
