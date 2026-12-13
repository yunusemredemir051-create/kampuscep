# Arayüz yenileme planı

Bu dosya, KampüsCepte arayüzünün sayfa sayfa yenilenmesi için görev tanımlarını içerir.
Ajan, kendisine "ARAYUZ-PLANI.md'deki Adım N'yi yap" dendiğinde **önce `AGENTS.md`'yi, sonra bu dosyada "Her adımda"
bölümünü ve ilgili adımı** okur ve yalnızca o adımı yapar.

Sıra önemlidir: Adım 0 ve 1 bütün sitenin tasarım dilini kurar, sonraki adımlar bu dili kullanır.
Bir adım site sahibi tarafından onaylanıp `main`'e birleştirilmeden sonraki adıma geçilmez.

**Uygulama sırası ve durum:** `ILERLEME.md` ("Sıradaki adımı yap" komutu bu dosyaya göre yürür; AGENTS.md 10. bölüm).

Arayüz adımlarından bağımsız ek görevler: **Ek 1 (temiz adresler)**, **Ek 2 (Üniversite Evi menüsünün otomatik
çekilmesi)** **Ek 3 (güvenli yönetici paneli)** **Ek 4 (altyapı sağlamlığı)** **Ek 5 (yalnızca yöneticiye açık RAG asistanı)** **Ek 6 (kod temizliği ve güvenlik denetimi)** **Ek 7 (gerçek Android uygulaması deneyimi)** **Ek 8 (özel günler, Ramazan ve mevsimsel temalar)** **Ek 9 (Sponsorluk ve Reklam Merkezi)**, **Ek 10 (site içi reklam alanları)**, **Ek 11 (arka planlar ve tema atmosferleri)** ve **Ek 12 (Oyun Merkezi)**. Bunlar dosyanın sonundadır ve arayüz adımlarından önce ya da arada yapılabilir.

---

## Her adımda (ortak protokol)

1. **İncele.** İlgili sayfayı yerelde aç (`python3 -m http.server 8000`) ve 390 px ile 1440 px genişlikte, açık ve koyu modda
   ekran görüntüsü al. Sayfayı kullanan bütün HTML/CSS/JS dosyalarını oku.
2. **Eleştir.** PR açıklamasının başına "Mevcut sorunlar" başlığıyla, sayfanın neden amatör ya da yapay zekâ şablonu gibi
   durduğunu madde madde yaz. Genel laf değil, somut gözlem: "Başlık ile alt metin arasında boyut farkı yok",
   "Altı kart aynı ağırlıkta, hangisinin önemli olduğu anlaşılmıyor", "Sağ tarafta 300 px boş alan var" gibi.
3. **Planla.** "Yeni düzen" başlığıyla şunları yaz: sayfada kullanıcının en çok ne yapmak istediği, bilgi hiyerarşisi
   (1. 2. 3. öncelik), mobil ve masaüstü yerleşim (hangi blok nereye), kaldırılan/birleştirilen öğeler ve nedeni.
4. **Uygula.** Yalnızca o adımın dosyalarına dokun. `kc.css` belirteçlerini kullan. JS'nin kullandığı id/class adlarını koru.
   `?v=` numaralarını ve `sw.js` `SURUM` değerini artır.
5. **Kendini denetle.** Sonuç ekran görüntülerini al ve aşağıdaki kontrol listesinden geçir. Geçmeyen madde varsa düzelt.
6. **PR aç.** Başlık: `Arayüz – Adım N: <sayfa>`. Açıklamada eleştiri, plan, önce/sonra ekran görüntüleri
   (390 px ve 1440 px, açık ve koyu), denenen işlevlerin listesi.

### Kontrol listesi

- [ ] Sayfaya 3 saniye bakan biri en önemli bilgiyi hemen buluyor mu?
- [ ] Yazı boyutlarında net bir hiyerarşi var mı (en fazla 5–6 farklı boyut, hepsi belirteçten)?
- [ ] Her şey aynı beyaz kart değil mi? Önem sırasına göre farklı ağırlıkta bileşenler var mı?
- [ ] Gradient leke, cam efekti, emoji, gereksiz rozet, toast yok mu?
- [ ] Masaüstünde ekran dolu ve dengeli mi; mobilde tek elle kullanılabiliyor mu (dokunma hedefi ≥ 44 px)?
- [ ] Koyu mod ve en az iki takım temasında (örn. Galatasaray, Beşiktaş) okunaklı mı?
- [ ] Logo ve yemek fotoğrafları aynen duruyor mu? (Diğer görseller değiştiyse PR'da önce/sonra gösterildi mi?)
- [ ] Bütün düğmeler, linkler, giriş, yorum, puanlama eskisi gibi çalışıyor mu? Konsolda hata yok mu?
- [ ] Mobilde Ek 7'deki "web sitesi gibi davranmıyor" kabul testinden geçti mi (Android uygulamasında, gerçek telefonda)?
- [ ] Özel gün temaları yeni tasarımda bozulmadı mı? En az şu önizlemelerle kontrol et: `?tarih=2026-11-24` (Öğretmenler Günü),
      `?tarih=2027-02-15` (Ramazan), `?tarih=2027-11-10` (10 Kasım); sonra `?tarih=kapat`.
- [ ] Önceki adımlarda kurulan bileşenler (başlık, liste satırı, düğme, sekme) yeniden kullanıldı mı, yenisi icat edilmedi mi?

---

## Adım 0 — Tasarım dili (kod yazmadan önce temel)

**Dosyalar:** `kc.css`, `tema.js` (yalnızca belirteç değerleri), yeni `TASARIM.md`

Bütün siteyi gez (ana sayfanın bütün sekmeleri, `ders.html`, `yol-arkadasi/`, `magaza.html`, bir yurt sayfası) ve
tek bir tutarlı tasarım dili kur:

- **Tipografi ölçeği:** başlık 1–3, gövde, küçük metin, etiket. Satır yüksekliği ve harf aralığı. Yazı tipi Nunito kalır;
  daha olgun bir alternatif uygun görülürse yalnızca PR'da öneri olarak yazılır, site sahibi onaylamadan değiştirilmez.
- **Renk:** marka rengi ve ikincil rengin hangi durumda kullanılacağı. Renk az ve anlamlı kullanılır; sayfa çoğunlukla nötr.
- **Boşluk ölçeği** (4/8 tabanlı) ve sayfa ızgarası (mobil kenar boşluğu, masaüstü içerik genişliği ve sütunları).
- **Köşe ve gölge:** en fazla 3 köşe değeri, en fazla 2 gölge seviyesi. Her şey yuvarlak ve gölgeli olmak zorunda değil;
  çizgi ve zemin farkıyla da ayrım yapılabilir.
- **Bileşen envanteri:** sayfa başlığı, bölüm başlığı, liste satırı, birincil/ikincil düğme, sekme/segment, rozet, boş durum.
- **İkon seti:** satır içi SVG arayüz ikonları için kural (24 px ızgara, tek çizgi kalınlığı, `currentColor`, köşe stili).

`TASARIM.md` dosyasına bu kararları kısa ve net yaz. `kc.css`'teki belirteçleri bu kararlara göre güncelle.
Bu adımda sayfalar görsel olarak bozulabilir ya da az değişebilir; amaç zemini kurmak. PR'a örnek olarak yalnızca
yeni tipografi ve bileşenleri gösteren bir ekran görüntüsü yeterli.

## Adım 1 — Çerçeve ve gezinme

**Dosyalar:** `index.html` (yan menü, mobil üst/alt çubuk), `ana.css`, `masaustu.css`, `uygulama.css`

Masaüstü yan menüsü ve mobil gezinme (alt sekme çubuğu / üst çubuk). Hangi sekmenin aktif olduğu çok net görünmeli.
Masaüstünde içerik alanının genişliği ve sağdaki boş alanın nasıl kullanılacağı bu adımda kararlaştırılır
(arka plan çizimleri ya da yan sütun; mevcut arka plan çizimleri gerekiyorsa yenilenebilir).
Satır içi gezinme ikonlarını Adım 0'daki ikon setine göre yeniden çiz.

## Adım 2 — Ana sayfa

**Dosyalar:** `index.html` (`#ana`), `ana.css`, `masaustu.css`, ana sayfada blok basan JS dosyaları (`ana.js`, `vitrin.js`,
`program.js`, `vize.js`, `ozelgun.js`, `duyuru.js` — yalnızca HTML çıktısı/sınıf adları, mantık değil)

Öğrencinin günlük "kontrol paneli". Sabah açtığında bugünkü menü, sıradaki ders, yaklaşan sınav/tatil sayacı ve
duyurular bir bakışta görünmeli. Bölüm/sınıfa göre görünen ve görünmeyen bloklar (ders programı yoksa hiçbir şey
gösterilmez kuralı) korunur. Vitrin ve sponsor alanı içeriği ezmeden yerleşmeli.

## Adım 3 — Yurtlar ve yemek menüsü

**Dosyalar:** `index.html` (`#yurtlar`), `ana.css`, `masaustu.css`, `yemekfoto.js`, `skor.js`, `yorum.js` (yalnızca görünüm)

Yemek menüsü sitenin en çok kullanılan yeri. Yemek fotoğrafları büyük ve iştah açıcı; kalori/makro değerleri okunaklı
ama ikincil; puan ve beğeni net. Günler arası kitap sayfası gibi kaydırma korunur. Yorumlar bölümü sohbet uygulaması
kalitesinde olmalı.

## Adım 4 — Notlar ve ders listesi

**Dosyalar:** `index.html` (`#notlar`), `dersler.html`, ilgili CSS

Bölüm → sınıf → ders seçimi hızlı olmalı. Ortak dersler ayrı ve belirgin. Ders listesi kart duvarı değil, taranabilir bir
liste/ızgara: ders adı, ne içerik olduğu (ünite sayısı, test, çıkmış soru, prova, Sınav Koçum) bir bakışta görünsün.

## Adım 5 — Ders sayfası

**Dosyalar:** `ders.html`, `masaustu.css`, `cikmis.js`

Üniteler, Kendini Test Et, çıkmış sorular, vize provaları ve PDF indirmeleri. Test çözme ekranı odaklı ve sade
(soru, şıklar, ilerleme). Masaüstünde iki sütun ızgarası yeniden düşünülebilir.

## Adım 6 — Sınav Koçum

**Dosyalar:** `koc.html`, `koc/koc.js` (yalnızca görünüm)

Kişisel koç hissi: kullanıcının ilerlemesi, sıradaki konu, güçlü/zayıf yönler net. Ders sayfasıyla aynı bileşenler.

## Adım 7 — Takvim

**Dosyalar:** `index.html` (`#takvim`), `takvim-izgara.js`, ilgili CSS

Akademik takvim, sınav haftaları ve tatiller. Ay görünümü okunaklı; bugünden sonraki önemli tarihler liste olarak öne
çıkar. Tıp ve Diş Hekimliği takvim farkı korunur.

## Adım 8 — Araçlar

**Dosyalar:** `index.html` (`#araclar`), ilgili JS'nin HTML çıktısı, ilgili CSS

Araçların listesi ve her aracın kendi ekranı (ortalama hesaplama vb.). Her araç gerçek bir uygulama ekranı gibi:
net giriş alanları, büyük sonuç, sade açıklama.

## Adım 9 — Ayarlar

**Dosyalar:** `index.html` (`#ayarlar`), `ayarlar.js` (yalnızca HTML çıktısı ve ikonlar), `tema.js` (tema seçici görünümü), ilgili CSS

iOS/Android ayarlar ekranı kalitesinde. Profil başlığı (avatar, ad, yurt/bölüm/sınıf) daha güçlü. Liste satırlarının
renkli ikon kutuları Adım 0 ikon setine göre yeniden çizilir; her satıra farklı renk vermek yerine tutarlı ve sakin bir
ikon dili kullanılır. Gruplar (Tercihler, Destek, Hakkında) arasında net ritim. Tekrarlayan satırlar birleştirilebilir
(örn. "İletişim" ile "Hakkımızda ve iletişim" — PR'da öner, kaldırmadan önce sor). Masaüstünde bu ekran tam genişliğe
yayılmamalı; okunaklı genişlikte ya da iki sütunlu (sol: kategori listesi, sağ: seçilen ayar) olabilir.

## Adım 10 — Yol Arkadaşı

**Dosyalar:** `yol-arkadasi/index.html` ve içindeki stiller

İlan listesi, ilan verme formu, giriş. Güven veren, düzenli bir ilan düzeni: nereden → nereye, saat, kişi sayısı en önde.
Firebase/giriş/ban mantığına dokunulmaz.

## Adım 11 — Mağaza ve sponsorlar

**Dosyalar:** `magaza.html`, `sponsorlar.js` (yalnızca görünüm), `sponsor/index.html`, `reklam/index.html`

Sponsor işletmenin mağazası gerçek bir sipariş/menü sayfası gibi; işletmelere satılabilecek kalitede. Sponsorluk
tanıtım sayfaları işletme sahibine güven veren, sade bir satış sayfası.

## Adım 12 — Yan sayfalar

**Dosyalar:** yurt kısa sayfaları (`ahmet-kabakli/` … `sare-ana/`), `notlar/**/unite-N.html`, `gizlilik.html`,
`hakkimizda.html`, `404.html`, `odev/`

WhatsApp'tan gelen kişinin ilk gördüğü sayfalar (yurt sayfaları) hızlı ve net olmalı. Ünite özet sayfaları okuma
deneyimi için: rahat satır uzunluğu, iyi başlıklar. Bu sayfalar betiklerle üretildiyse, ortak bir CSS dosyası üzerinden
değiştir; içerik metinlerine dokunma.

## Adım 13 — Son tutarlılık turu

**Dosyalar:** hepsi (yalnızca CSS ve küçük düzeltmeler)

Bütün sayfaları sırayla gez. Aynı bileşenin farklı yerlerde farklı görünüp görünmediğini, kullanılmayan CSS'i,
belirteç dışı sabit renkleri (`grep -n "#[0-9a-fA-F]\{3,6\}"`), koyu mod ve takım temalarındaki bozuklukları tespit edip
düzelt. PR'a bütün sayfaların 390 px ve 1440 px ekran görüntülerini koy.

---

## Ek 1 — Temiz adresler (adres çubuğunda `.html` görünmesin)

**Sorun:** Adres çubuğunda `kampuscepte.com.tr/index.html`, `/ders.html?d=…`, `/notlar/…/unite-3.html` gibi adresler
görünüyor. Bu, sitenin amatör durmasına yol açıyor.

**Hedef:** `kampuscepte.com.tr/`, `/dersler`, `/ders?d=…`, `/koc`, `/magaza`, `/gizlilik`, `/hakkimizda`,
`/notlar/ybs/1/bilisim-sistemleri/unite-3` biçiminde adresler.

**Yapılacaklar:**
1. Barındırmanın (GitHub Pages / Cloudflare Pages) uzantısız adresi `.html` dosyasına çözdüğünü yerelde değil canlıda
   doğrula (örn. `/dersler` açılıyor mu). Açılmıyorsa uygun klasör yapısını (`dersler/index.html`) PR'da öner, sormadan taşıma.
2. Sitedeki bütün iç bağlantıları (`href`, `location.href`, `window.open`, JS içinde üretilen linkler, `sitemap.xml`,
   `<link rel="canonical">`, Open Graph `og:url`) uzantısız biçime çevir. `index.html` linkleri `/` olur.
3. Eski `.html` adresleri **çalışmaya devam etmeli** (WhatsApp gruplarında ve Google'da duruyorlar). Her sayfanın başına,
   adres `.html` ile bitiyorsa `history.replaceState` ile adres çubuğunu uzantısız hâle getiren küçük bir betik ekle
   (sorgu dizesi ve `#` korunur). Ortak bir dosyada olsun, her sayfaya kopyalanmasın.
4. Service worker (`sw.js`) önbellek listesi ve yönlendirmeleri yeni adreslerle de çalışmalı. Android uygulaması
   (`?kaynak=uygulama`) bozulmamalı.
5. Ünite sayfaları betikle üretildiyse, betiğe değil üretilmiş HTML'e uygula ve bunu PR'da belirt.

Bu görev `AGENTS.md` 4. bölümdeki "URL'ler değiştirilmez" kuralının tek istisnasıdır: yeni adresler eklenir,
eskiler kaldırılmaz.

**Not:** Sitenin "HTML ile yazılmış" olması sorun değildir; her web sitesi tarayıcıya HTML olarak gelir. Görünen sorun
yalnızca adres biçimidir. Siteyi bir framework ile sıfırdan yazmak gerekmez ve yapılmaz.

## Ek 2 — Üniversite Evi menüsünün otomatik çekilmesi

**Durum:** `.github/workflows/unievi.yml` ve `.github/scripts/unievi_guncelle.py` menüyü https://unievi.firat.edu.tr/
adresinden okuyup `veri.js` içindeki `uniEviMenuleri` bloğuna yazmak için zaten var. Ancak **en az 9 Kasım 2026'dan beri her
çalışma başarısız**: kayıtlarda (`unievi-kayit` dalı, `unievi.log`) üç denemenin de `TimeoutError` ile bittiği görülüyor.
Site Türkiye'den açılıyor; GitHub Actions sunucuları yurt dışında. En olası neden üniversite sitesinin yurt dışı
IP'lerini engellemesi.

**Menünün yayımlanma düzeni:** Haftalık menü cumartesi, pazar ya da pazartesi günlerinden birinde siteye girilir.

**Yapılacaklar:**
1. Önce nedeni kanıtla: GitHub Actions içinden `curl -v` ile bağlantının nerede takıldığını (DNS, TCP, TLS) kayda yaz.
2. Yurt dışından erişim engelliyse, çekme işinin **Türkiye'deki bir IP'den** çalışmasını sağlayacak çözümleri karşılaştırıp
   PR'da site sahibine sun (maliyet, bakım, güvenilirlik):
   - Türkiye'de bir makinede çalışan **self-hosted GitHub Actions runner** (ör. küçük bir Türkiye VPS'i),
   - Türkiye'de barındırılan küçük bir sunucuda zamanlanmış görev (cron) — çıktıyı GitHub API ile depoya yazar,
   - başka bir uygun yol.
   Ücretli hizmet açmayı, hesap oluşturmayı ve gizli anahtar eklemeyi site sahibi yapar; ajan yalnızca adımları ve kodu hazırlar.
3. Zamanlamayı yayımlanma düzenine göre ayarla: **cumartesi, pazar ve pazartesi** günleri gün boyunca birkaç saatte bir
   (ör. 08:00–22:00 arası 2 saatte bir) dene; o haftanın menüsü bulunduktan sonra aynı hafta için tekrar denemeyi bırak.
   Diğer günlerde günde bir kontrol yeterli (sonradan yapılan düzeltmeler için).
4. Ayrıştırıcıyı sağlamlaştır: sayfa yapısı değişirse ya da menü eksik gelirse `veri.js`'e **hiçbir şey yazma**; mevcut
   menüleri silme ya da boşaltma. Yalnızca yeni ve eksiksiz günleri ekle, var olan günleri ancak sitede gerçekten
   değiştiyse güncelle.
5. unievi.firat.edu.tr'deki **kalori, protein, karbonhidrat, yağ** değerlerini de oku ve menüyle birlikte kaydet
   (veri biçimini eski kayıtları bozmadan genişlet; sitede gösterim arayüz adımlarında yapılır).
6. **Yemek fotoğraflarına zarar gelmesin:** yemek adları `yemekfoto.js` eşleşmeleriyle aynı biçimde yazılmalı
   (`guzel()` normalizasyonu korunur). Yeni çekilen bir yemek adı mevcut bir fotoğrafla eşleşmiyorsa fotoğraf dosyasına
   dokunma; eşleşmeyen adları kayda ve PR'a liste olarak yaz, site sahibi fotoğrafı sonra ekler.
7. Menü puanları ve beğeniler (Firestore) menü güncellenince kaybolmamalı; anahtar yapısına dokunma.
8. Başarısız olursa sessizce geçme: iş akışı kırmızı bitsin ve kayıt `unievi-kayit` dalına yazılsın (mevcut davranış).

## Ek 3 — Güvenli yönetici paneli

**Arka plan:** Sitede daha önce bir yönetici paneli vardı; güvenlik kaygısıyla tamamen kaldırıldı ve moderasyon Firebase
konsoluna taşındı. Site sahibi şimdi pratik ama **güvenlik açığı yaratmayan** yeni bir panel istiyor.
Bu görev arayüz adımlarından büyüktür; tek PR'da değil, aşağıdaki aşamalarla yapılır. **Kod yazmadan önce 1. aşamadaki
tasarım belgesi site sahibine sunulur ve onay beklenir.**

**Panelde yapılabilecekler:**
- **Not ekleme:** derse PDF/ünite ekleme, not linklerini düzenleme.
- **Yorum moderasyonu:** yorum silme/gizleme, kullanıcı banlama (Yol Arkadaşı'ndaki süresiz ban dahil).
- **Menü ekleme:** yurt ve Üniversite Evi menülerini elle girme ve düzeltme.
- **Görselden menü aktarma:** site sahibi menü görselini (örn. KYK aylık menü fotoğrafı) yükler; yapay zekâ görseldeki
  tarihleri ve yemekleri okuyup ilgili günlere dağıtılmış bir tablo hazırlar; site sahibi tabloyu ekranda kontrol edip
  düzeltir ve **"Kaydet"e bastığında** yayına girer. Yapay zekâ çıktısı onaysız asla yayına girmez.
- Duyuru ekleme/kaldırma.

**Güvenlik kuralları (pazarlık konusu değil):**
1. Yetki **sunucu tarafında** denetlenir. Yalnızca Google ile giriş yapmış ve yönetici listesindeki hesap
   (başlangıçta tek hesap: site sahibinin yönetici Google hesabı) yazabilir. Denetim Firestore/Storage güvenlik kurallarında
   ve sunucu fonksiyonunda yapılır; sayfadaki JavaScript'in "bu kişi yönetici mi" kontrolü yalnızca görünüm içindir.
   Tercihen Firebase **custom claim** (`admin: true`) ya da UID listesi kullanılır, e-posta metni tek başına yeterli sayılmaz.
2. Depoya, sayfaya ya da tarayıcıya **hiçbir gizli anahtar** (GitHub token, yapay zekâ API anahtarı, servis hesabı) konmaz.
   Bunlar yalnızca sunucu tarafındaki gizli ortam değişkenlerinde durur ve site sahibi tarafından girilir.
3. Panel sayfası gizlilik için `noindex` olur ve sitemap'e eklenmez; ama güvenlik adresin gizli olmasına dayanmaz.
4. Yüklenen dosyalarda tür ve boyut sınırı (PDF ≤ 25 MB, görsel ≤ 10 MB), App Check zorunlu.
5. Her yönetici işlemi bir denetim kaydına yazılır (kim, ne zaman, ne değişti) ve geri alınabilir olmalıdır.
6. Firestore kurallarındaki değişiklikler PR'da ayrı başlık altında, satır satır açıklanır; mevcut kullanıcıların
   yorum/puan/ilan yetkileri daralmaz ya da genişlemez.

**Aşamalar:**
1. **Tasarım belgesi (kod yok):** İçeriğin nerede tutulacağı (bugün `veri.js`'de; panelden düzenlenebilmesi için
   Firestore'a taşınması ve sitenin Firestore'dan okuması, okunamazsa `veri.js` yedeğine düşmesi önerilir), dosyaların
   nereye yükleneceği, yapay zekâ çağrısının nerede çalışacağı (Firebase Cloud Functions / Cloudflare Worker vb.),
   hangi yapay zekâ modelinin kullanılacağı ve **aylık tahmini maliyet** (Firebase Blaze planı gerekip gerekmediği dahil).
   En az iki seçenek, artı/eksileriyle. Site sahibi seçer.
2. **Yetki ve kurallar:** yönetici yetkisi, güvenlik kuralları, denetim kaydı. Kuralları Firebase Emulator ile test et
   (yönetici yazabiliyor, normal kullanıcı ve girişsiz kişi yazamıyor) ve test çıktısını PR'a koy.
3. **İçeriğin Firestore'a taşınması:** menüler, not linkleri, duyurular. Site görünüşü ve adresleri değişmez;
   `veri.js` yedek olarak kalır. Ek 2'deki otomatik Üniversite Evi çekme işi de buraya yazacak şekilde uyarlanır.
4. **Panel ekranları:** menü, not, yorum, duyuru. Telefonda tek elle kullanılabilecek kadar pratik: az dokunuş,
   büyük düğmeler, anlık önizleme. Arayüz `AGENTS.md` tasarım çıtasına uyar.
5. **Görselden menü aktarma:** görsel yükle → yapay zekâ okur → gün gün düzenlenebilir tablo → kontrol → kaydet.
   Yemek adları `yemekfoto.js` eşleşmeleriyle aynı biçimde normalize edilir; eşleşmeyen yemekler tabloda işaretlenir.
   Okunamayan ya da emin olunamayan hücreler boş ve işaretli bırakılır, uydurulmaz.

## Ek 4 — Altyapı sağlamlığı

Her madde ayrı PR olabilir. Ücretli hizmet açma, hesap oluşturma ve gizli anahtar girme işlerini site sahibi yapar;
ajan adımları ve kodu hazırlar.

1. **Hata bildirimi:** `.github/workflows/` altındaki zamanlanmış işler (Üniversite Evi menüsü, vakitler, Android derleme)
   başarısız olduğunda site sahibine bildirim gitmeli (GitHub'ın e-posta bildirimi yeterli değilse iş akışının kendisi
   bir bildirim göndersin — yöntem PR'da önerilir). Aynı iş art arda başarısız oluyorsa her seferinde değil, durum
   değiştiğinde bildir. Ayrıca sitenin çalışıp çalışmadığını dışarıdan izleyen ücretsiz bir çalışma süresi (uptime)
   izleme hizmeti öner ve kurulum adımlarını yaz.
2. **Veritabanı yedeği:** Firestore'daki yorumlar, puanlar, beğeniler, ilanlar ve (Ek 3'ten sonra) menüler/notlar için
   düzenli otomatik yedek. Seçenekleri (Firestore zamanlanmış yedekleme, dışa aktarma işi vb.) maliyetiyle PR'da sun.
   Yedekten geri yüklemenin nasıl yapılacağını adım adım yaz ve bir kez dene.
3. **Önizlemede giriş:** PR önizleme adreslerinde Google ile giriş çalışmalı. Hangi alan adının Firebase konsolunda
   "Authorized domains" listesine (ve App Check / reCAPTCHA alan adlarına) eklenmesi gerektiğini site sahibine yaz.
4. **Hız turu (arayüz adımları bittikten sonra):** Lighthouse ile mobil ölçüm yap (önce/sonra puanlarını PR'a koy).
   Ana sayfada yüklenen dosya sayısını ve boyutunu azalt: kullanılmayan CSS/JS'i temizle, kritik olmayan betikleri
   `defer` et, görselleri doğru boyutta ve tembel yükle. Derleme adımı ekleme (AGENTS.md). Yemek fotoğraflarına
   dokunma kuralı burada da geçerli.

## Ek 5 — RAG tabanlı Türkçe bilgi asistanı (yalnızca yönetici panelinde)

**Önkoşul:** Ek 3'ün 2. aşaması (yönetici yetkisi ve güvenlik kuralları) birleştirilmiş olmalı.

**Amaç:** KampüsCepte içeriği üzerinde çalışan, Türkçe sorulara kaynak göstererek doğru cevap veren, araştırma
kalitesinde bir RAG (Retrieval-Augmented Generation) asistanı. **Ölçülebilir, belgelenmiş ve tekrar üretilebilir**
olmalı. Hızlı bir demo değil, eksiksiz bir sistem. Asistanın adı site sahibi tarafından seçilir; seçilene kadar kodda
ve arayüzde yer tutucu ad kullanılır (`ASISTAN_ADI` gibi tek bir ayardan değişebilir olmalı).

### Mutlak kural: kamuya açılmaz

- Asistan **yalnızca yönetici panelinde** görünür ve çalışır. Sitenin hiçbir herkese açık sayfasında, menüsünde,
  Android uygulamasında, sitemap'te, duyuruda ya da kaynak kodunda görünen bir giriş noktası (düğme, sohbet balonu,
  link, "yakında" rozeti) olmaz.
- Asistan uç noktası (API) her istekte yönetici yetkisini **sunucu tarafında** doğrular; yönetici olmayan her isteği reddeder.
  App Check zorunlu.
- Herkese açık hâle getirmek yalnızca site sahibinin açık talimatıyla, ayrı bir PR'da yapılır.

### Bilgi kaynakları

- **Durağan içerik (RAG ile):** ünite özet sayfaları (`notlar/**/unite-N.html`), `ders.json` dosyaları (ünite adları, test
  soruları), SSS, hakkımızda/gizlilik, yurt bilgileri, Yol Arkadaşı kuralları, akademik takvim açıklamaları.
- **Değişken veri (RAG ile değil, yapılandırılmış sorgu/araç çağrısı ile):** bugünün ve haftanın menüleri, ders ve vize
  programı, sınav tarihleri, sayaçlar. "Bugün Üniversite Evi'nde ne var?" sorusu güncel veriden cevaplanır, eski bir
  metin parçasından değil. Tarih/saat Europe/Istanbul'a göre.
- Depoda olmayan özel kaynak metinler (kitap PDF'leri vb.) site sahibi verirse eklenir; verilmezse yalnızca açık içerik kullanılır.
- Yeni içerik eklendiğinde (panelden not/menü) dizin otomatik güncellenir.

### Site sahibinin vereceği dosyalar (`asistan/` klasörü)

Model yeniden eğitilmez (fine-tuning yapılmaz); asistanın bilgisi ve kişiliği aşağıdaki dosyalardan gelir.
**Bu dosyaları ajan doldurur**, site sahibi sıfırdan yazmaz: ajan sitedeki mevcut içerikten (veri.js, ders.json, ünite
sayfaları, SSS, hakkımızda, yurt sayfaları, sponsor sayfaları) ve aşağıdaki kurallardan eksiksiz ilk sürümleri hazırlar.
Site sahibi yalnızca okur, düzeltir ve eksik gördüğü bilgiyi ekler. Ajanın emin olmadığı ya da sitede bulamadığı bilgiler
dosyada `<!-- KONTROL: ... -->` notuyla işaretlenir ve PR'da liste olarak verilir; uydurulmaz.
Dosyalar değişince asistan yeniden dizinlenir/güncellenir, kod değişikliği gerekmez.

- `asistan/bilgi/*.md` — bilgi dosyaları: SSS, yurtlar ve kampüs bilgileri, ulaşım, sık sorulan öğrenci soruları,
  site kullanım rehberi vb. RAG dizinine girer.
- `asistan/karakter.md` — asistanın kişiliği ve üslubu: nasıl hitap eder, ne kadar samimi, cevap uzunluğu, kullanmayacağı
  kelimeler. Sistem talimatına girer.
- `asistan/ornek-sohbetler.md` — en az 40 iyi/kötü cevap örneği (soru → beklenen cevap); üslup örneği ve test setine kaynak.
- `asistan/argo-sozlugu.md` — öğrenci argosu, kısaltmalar, ders kısaltmaları ve kampüse özgü yer/kurum adları; yalnızca
  **anlamak** için kullanılır.

### Sohbet ve üslup

- **Dil:** asistan her zaman standart, düzgün ve samimi Türkçe ile konuşur. **Yöresel şive taklidi yapmaz** (Elazığ ya da
  başka bir yörenin ağzıyla, harf değiştirerek ya da "yöresel espri" amaçlı konuşmaz). Kullanıcı şiveyle yazsa da asistan
  standart Türkçe cevap verir.
- **Hatalı yazımı anlama:** kullanıcı yazım hatası yapsa, Türkçe karakter kullanmasa ya da ağız özelliğiyle yazsa da
  asistan ne demek istediğini anlar ve bunu düzeltme yapmadan, alay etmeden cevaplar. Örnekler:
  - Türkçe karakter eksik: "canim sikiliyor" → "canım sıkılıyor"; "yarin unievide ne var" → "yarın Üniversite Evi'nde ne var".
    Türkçe karakter eksikliğinden doğan ve kaba bir kelimeye benzeyen yazımlar **küfür sanılmaz**; bağlamdan anlam çıkarılır.
  - Harf hatası / ağız etkisi: "bügün bıze geleçek musun" → "bugün bize gelecek misin"; "vize ne zman" → "vize ne zaman".
  - Bitişik/ayrı yazım, noktalama yokluğu, kısaltmalar ("slm", "nbr", "tşk", "yms", "ybs 2 sınıf istatistik vize ne zmn").
  Arama ve RAG erişimi için sorgu önce normalize edilir (Türkçe karakter geri kazanımı, yazım düzeltme, kısaltma açma);
  normalize edilmiş sorgu kayıtlarda görülebilir. Bu davranış test setinde ayrı kategori olarak ölçülür
  (en az 30 hatalı yazımlı soru).

- **Doğal sohbet:** önceki mesajları hatırlayarak konuşur ("peki yarın?" sorusunu önceki soruya bağlar), selamlaşma ve
  kısa sohbete doğal karşılık verir, sonra konuyu nazikçe yardım edebileceği alana getirir. Robot gibi kalıp cümleler
  ("Size nasıl yardımcı olabilirim?") tekrar tekrar kullanılmaz.
- **Küfür ve argo:** asistan küfürlü ve argo mesajları **anlar** ve niyete göre cevap verir; kendisi küfür etmez.
  - Sinirli ama soru soran kullanıcı ("bu menü ne ya, yine mi bu yemek amk") → küfrü büyütmeden, sakin ve hafif esprili
    bir dille asıl soruyu cevaplar.
  - Asistana ya da başkalarına yönelik hakaret → sakin bir sınır koyar, tartışmaya girmez, yardım teklifini açık tutar.
  - Nefret söylemi, taciz, başkasını hedef alma → kibarca reddeder.
  - Bu davranışlar test setinde ayrı bir kategori olarak ölçülür.
- **Hassas durumlar:** kullanıcı kendine zarar verme, intihar düşüncesi, şiddet ya da acil durum belirtirse asistan
  konuyu geçiştirmez; şefkatli kısa bir cevapla 112 Acil Çağrı'yı ve üniversitenin psikolojik danışmanlık birimine
  başvurmayı önerir. Bu davranış test setinde ayrı kategori olarak ölçülür ve site sahibine sunulur.

### Kalite gereksinimleri

1. **Türkçeye özgü işleme:** Türkçe karakterler ve büyük/küçük harf (İ/ı) doğru; çekim ekleri nedeniyle anahtar kelime
   aramasında kök/normalizasyon. Parçalama (chunking) başlık ve paragraf sınırlarına saygılı, parça başına kaynak
   sayfa ve başlık bilgisi saklanır.
2. **Hibrit erişim:** anlamsal (embedding, çok dilli/Türkçe destekli model) + anahtar kelime (BM25) araması, ardından
   yeniden sıralama (reranking). Seçimler PR'da gerekçelendirilir ve değerlendirmeyle karşılaştırılır.
3. **Kaynak gösterme:** her cevap, dayandığı sayfalara tıklanabilir atıf verir. Kaynaklarda olmayan bilgi uydurulmaz;
   bulunamayan soruya "Bu konuda sitede bilgi bulamadım" denir. Ders konularında yanlış bilgi vermemek, cevap vermekten önemlidir.
4. **Kapsam dışı ve kötüye kullanım:** kapsam dışı soruları kibarca reddeder; istem enjeksiyonuna (prompt injection)
   karşı sistem talimatı ile kaynak metin ayrılır, kaynak metindeki talimatlar uygulanmaz.
5. **Kişisel veri:** yorumlar, kullanıcı adları, e-postalar, ilan sahipleri gibi kişisel veriler dizine **girmez** ve
   dil modeline gönderilmez. Kayıtlarda kullanıcı kimliği tutulmaz (yalnızca yönetici kullanıyor olsa da).
6. **Maliyet ve güvenlik sınırı:** günlük istek ve harcama tavanı (sunucu tarafında), aşılınca durur. API anahtarları
   yalnızca sunucu gizli değişkenlerinde.

### Değerlendirme (araştırma için zorunlu)

- En az 150 soruluk Türkçe **test seti**: ders içeriği, menü/tarih, site kullanımı, kapsam dışı ve cevabı olmayan sorular;
  her biri için beklenen cevap ve beklenen kaynak. Sorular gerçekçi öğrenci diliyle (yazım hatası, kısaltma, argo ve
  küfür dahil); ayrıca çok turlu sohbet örnekleri ve hassas durum örnekleri.
  Test seti depoda ayrı bir dosyada, sürümlü.
- Ölçütler: erişim için recall@k ve MRR; cevap için doğruluk, kaynağa sadakat (faithfulness), atıf doğruluğu,
  doğru reddetme oranı; ayrıca ortalama yanıt süresi ve soru başına maliyet.
- Tek komutla çalışan değerlendirme betiği; sonuçları tarihli rapor olarak kaydeder. Farklı yapılandırmalar
  (yalnız vektör / hibrit / yeniden sıralamalı; farklı parça boyutları; farklı modeller) karşılaştırma tablosuyla raporlanır.
- Yönetici panelinde: asistanla sohbet ekranı, her cevabın altında kullanılan kaynak parçalar ve skorları,
  cevaba doğru/yanlış işaretleme ve not ekleme (geri bildirim kaydı), değerlendirme sonuçlarının özet ekranı.
- İleride öğrencilerle yapılacak kullanıcı çalışması için hazırlık: anket soruları taslağı ve KVKK'ya uygun bilgilendirme/onam
  metni taslağı (çalışma bu görev kapsamında **başlatılmaz**).

### Belgeleme

`asistan/BELGE.md` (Türkçe): mimari şeması, veri akışı, her teknik seçimin gerekçesi ve alternatifleri, değerlendirme
yöntemi ve sonuçları, bilinen sınırlılıklar, maliyet tablosu, kurulum ve yeniden dizinleme adımları. Ayrıca her önemli
kararın tarihli kaydı (karar günlüğü). Site sahibi bu belgeyle sistemi anlatabilmeli ve savunabilmeli.

### Aşamalar (her biri ayrı PR, kod yazmadan önce 1. aşama onaylanır)

1. **Tasarım belgesi:** mimari, model ve vektör deposu seçenekleri (en az iki seçenek, maliyetiyle), Firebase planı
   gereksinimi, aylık tahmini maliyet, test seti taslağının ilk 30 sorusu.
2. **Dizinleme:** içerik toplama, temizleme, parçalama, embedding, dizin; otomatik güncelleme.
3. **Erişim:** hibrit arama + yeniden sıralama, erişim değerlendirmesi (recall@k, MRR) raporu.
4. **Cevap üretimi:** kaynak gösteren, uydurmayan, değişken veriyi araçla çeken cevap katmanı; güvenlik sınırları.
5. **Değerlendirme:** tam test seti, değerlendirme betiği, yapılandırma karşılaştırma raporu.
6. **Yönetici paneli ekranları:** sohbet, kaynak görünümü, geri bildirim, değerlendirme özeti. Arayüz AGENTS.md
   tasarım çıtasına uyar.

## Ek 6 — Kod temizliği ve güvenlik denetimi

**Arka plan:** Daha önce bir kullanıcı, site sahibinin e-posta adresini görüp kendini yönetici paneline eklemeyi başardı.
Bu, yetki kontrolünün yanlış yerde yapıldığını gösterir. Bu tür açıkların **hiçbiri** kalmamalı. Ayrıca kod yıllar içinde
farklı yapay zekâ oturumlarıyla büyüdüğü için dağınık; temiz, sade ve anlaşılır hâle gelmeli.
Ek 3'ten (yönetici paneli) **önce** yapılması önerilir: panel temiz ve denetlenmiş bir zemine kurulmalı.

### A. Güvenlik denetimi (önce rapor, sonra düzeltme)

1. **Rapor PR'ı (kod değişikliği yok):** `GUVENLIK-RAPORU.md` — bulunan her açık için: ne, nerede, nasıl istismar edilir,
   önem derecesi (kritik/yüksek/orta/düşük), önerilen düzeltme. Rapor herkese açık depoya **istismar ayrıntısı yazılmadan**
   konur; ayrıntılar site sahibine PR açıklamasında değil, özel olarak iletilmek üzere ayrı tutulur.
2. Denetlenecekler en az şunlar:
   - **Yetki yükseltme:** bir kullanıcının kendine yönetici, moderatör ya da başka bir kullanıcının yetkisini verebildiği her yol.
     Yetki yalnızca sunucu tarafında (güvenlik kuralları, sunucu fonksiyonu, custom claim) verilir ve denetlenir;
     istemci tarafında yazılabilir bir "yönetici listesi" ya da "rol" alanı olmaz. Kullanıcının kendi profil belgesinde
     rol/yetki alanını değiştirmesi kurallarla engellenir.
   - **Firestore/Storage kuralları** (`firebase/firestore.rules`): her koleksiyon için kim okur, kim yazar, hangi alanlar
     değişebilir, alan türü ve uzunluk sınırı. Emulator testleriyle kanıtlanır. Firebase Storage **kullanılmıyor** ve proje ücretsiz
     Spark planında (16 Kasım 2026); Storage ya da Cloud Functions gerektiren her öneri Blaze planına geçiş ve maliyet
     bilgisiyle site sahibine sunulur. İlk incelemede öne çıkan konular (ayrıntılı doğrulanmalı):
     - Yönetici yetkisi e-posta karşılaştırmasıyla veriliyor → custom claim'e taşınmalı.
     - Puan, beğeni, indirme sayacı ve çıkmış soru puanları anonim oturumla da yazılabiliyor → sınırsız yeni kimlikle
       oy şişirme riski; Google girişi şartı ya da başka bir önlem değerlendirilmeli (mevcut kullanıcı deneyimini bozmadan).
     - Çıkmış soru puanlarında zaman/hız sınırı yok.
     - Yol Arkadaşı'nda yurt ve kız/erkek türü kullanıcının kendi beyanı ve sonradan değiştirilebiliyor → değişiklik sıklığı
       sınırı ya da başka bir önlem değerlendirilmeli; seçenekler site sahibine sunulur.
     - İlan güncellemede `zaman` ve `ucret` alanları oluşturmadaki sınırlarla yeniden denetlenmiyor.
   - **Herkese açık kodda kişisel/özel bilgi:** e-posta adresleri, hesap adları, iç adresler, yorum satırlarında kalmış
     notlar. Yetki kararları e-posta karşılaştırmasına dayanmaz.
   - **XSS:** kullanıcı girdisinin (yorum, takma ad, ilan metni) sayfaya basıldığı her yer; `innerHTML` kullanımları tek tek
     gözden geçirilir, kaçışlama (escaping) eksiksiz olmalı.
   - **Cloudflare Worker'lar** (`workers/kc-skor.js`): yalnızca okuma yapan maç skoru vekili; anahtar gizli değişkende.
     Kontrol edilecekler: CORS yalnızca tarayıcıyı sınırlar, doğrudan istekleri değil — API-Football günlük kotasının
     dışarıdan tüketilip tüketilemeyeceği (önbellek her veri merkezinde ayrı), hata mesajlarında sağlayıcı ayrıntısının
     dışarı sızması, istek sınırı gereksinimi.
   - **Spam ve kötüye kullanım:** App Check kapsamı, istek sınırları, ban'ın atlatılabildiği yollar.
   - **Depo hijyeni:** herkese açık depoda ve dallarında gizli bilgi kalmış mı (anahtar, keystore, yapılandırma);
     eski ve gereksiz dallar (`_kaynak/...`, eski tasarım dalları); GitHub Actions izinleri en az yetki ilkesine uygun mu.
   - **Güvenlik başlıkları:** Content-Security-Policy, Referrer-Policy vb. barındırmanın izin verdiği ölçüde.
3. **Düzeltme PR'ları:** önem sırasına göre, her açık ya da açık grubu ayrı PR. Her düzeltmeye, açığın artık
   çalışmadığını gösteren test ya da adım eklenir. Kural değişiklikleri mevcut kullanıcıların normal işlerini bozmamalı.

### B. Kod temizliği

1. **Envanter:** kullanılmayan dosyaları, fonksiyonları, CSS kurallarını, eski "önceki kuşak" belirteç adlarını,
   kopyalanmış kod bloklarını ve `index.html` içindeki satır içi betikleri listele. Silmeden önce `grep -rn` ile hiçbir
   yerde kullanılmadığını doğrula; şüpheliyse silme, PR'da sor.
2. **Düzen:** satır içi betikleri anlamlı adlı dosyalara taşı; ortak yardımcı işlevleri (kaçışlama, tarih biçimleme,
   Firebase başlatma) tek yerde topla; dosya ve işlev adları tutarlı Türkçe; her dosyanın başında ne işe yaradığını
   anlatan kısa yorum.
3. **Sadelik:** gereksiz soyutlama, ölü kod, yorum satırına alınmış eski kod, `console.log` artıkları kalmaz. Yeni
   kütüphane ya da derleme adımı eklenmez (AGENTS.md).
4. **Davranış değişmez:** temizlik PR'ları görünümü ve işlevi değiştirmez. Her PR'da ana sayfa, ders sayfası, yorumlar,
   puanlama, giriş, Yol Arkadaşı ve mağaza elle denenir; denenenler PR'da listelenir.
5. **Sonuç:** `MIMARI.md` — sitenin dosya yapısı, veri akışı, Firebase'in hangi işler için kullanıldığı, otomatik işler.
  Site sahibinin bir yazılımcıya siteyi anlatabileceği açıklıkta.

## Ek 7 — Gerçek Android uygulaması deneyimi (mobil öncelikli)

**Site sahibinin isteği kelimesi kelimesine:** `istekler/mobil-uygulama.md`. Bu görev o dosyadaki her maddeyi kapsar;
önce o dosyayı oku. Öncelik sırası oradaki gibidir: (1) gerçek Android deneyimi ve teknik altyapı, (2) mobil arayüz,
(3) ders notları ve soru çözme, (4) tema ve kişiselleştirme, (5) ses, animasyon, dokunsal geri bildirim,
(6) performans. **Mobil uygulama, masaüstü sitesinden daha önemlidir**; masaüstü tasarımı bozulmaz ama mobil ayrı bir
ürün gibi ele alınır.

**Bugünkü durum ve "Chrome'da site gibi" hissinin nedeni:** `_uygulama/` bir Capacitor kabuğu ve
`capacitor.config.json`'daki `server.url` ile **canlı siteyi internetten açıyor**. Uygulamada hiçbir sayfa cihazda
yerel değil; her açılışta ve her sayfa geçişinde ağdan yükleniyor, internet yokken `hata.html` görünüyor, sayfalar
arası geçişler tarayıcı sayfa yüklemesi gibi. Kullanılan eklentiler: App, SplashScreen, StatusBar, Firebase Authentication.

**Not:** Google Play, yalnızca bir web sitesini saran ve ek değer sunmayan uygulamaları "asgari işlevsellik" gerekçesiyle
reddedebilir. Bu görev Play yayını için de önemlidir.

### Aşamalar (her biri ayrı PR; 1. aşama kod yazmadan onaylanır)

1. **Mimari karşılaştırma (belge, kod yok):** en az şu seçenekler artı/eksi, iş yükü ve risk ile karşılaştırılır:
   - (a) Mevcut uzak site (server.url) + yerel cilalar,
   - (b) Capacitor ile **site dosyalarının uygulama içine paketlenmesi**, verinin (menü, notlar, yorumlar) ağdan
     çekilmesi ve önbelleğe alınması; içerik güncellemelerinin uygulama güncellemesi gerektirmeden gelmesi için yöntem,
   - (c) TWA / PWA,
   - (d) tamamen yerel (Kotlin/Jetpack Compose) ya da çapraz platform (Flutter / React Native) yeniden yazım.
   Değerlendirmede: yerel his, çevrimdışı çalışma, açılış hızı, güncelleme kolaylığı, Firebase girişi, Play politikası,
   ileride App Store, bakım yükü (site sahibi yazılımcı değil), web sitesiyle kod paylaşımı. Önerilen seçenek ve
   gerekçesi yazılır. **Site sahibi seçmeden uygulanmaz.**
2. **Android altyapısı:** seçilen mimariye göre: yerel açılış ekranı (Android 12+ SplashScreen API), kenardan kenara
   görünüm, durum çubuğu ve gezinme çubuğu renklerinin temaya uyumu, güvenli alanlar (çentik), **geri tuşu**
   (önce açık sayfa/panel kapanır, sonra önceki sekme, ana sayfada iki kez basınca çıkış), çekip yenileme ve aşırı
   kaydırma davranışı, metin seçme/uzun basma menülerinin kapatılması, harici linklerin uygulama içinde değil tarayıcıda
   açılması, **çevrimdışı ve yavaş bağlantı** durumları (son görülen menü/notların önbellekten gösterilmesi, sade bir
   bağlantı uyarısı — toast değil), klavye açılınca düzenin bozulmaması, uygulama sürüm bilgisi.
3. **Mobil arayüz:** Adım 0–13 bu aşamayla birlikte, **mobil önce** tasarlanır: alt sekme çubuğu, uygulama tipi geçişler,
   başlık çubukları, büyük dokunma alanları, tek elle kullanım. `istekler/mobil-uygulama.md` 2. ve 5. bölümlerdeki
   ekranlar (ana sayfa, dersler, konu anlatımı, soru çözme, testler, profil/ayarlar, ilerleme ekranları) eksiksiz ele alınır.
   **İlerleme ve başarı ekranı** yoksa tasarlanıp eklenir (tamamlanan konular, çözülen testler; veri cihazda ya da giriş
   yapılmışsa Firestore'da — güvenlik kurallarıyla).
4. **Tema ve kişiselleştirme:** açık/koyu/sistem teması, takım temaları (`tema.js`) ile uyum, tercih hatırlanır,
   geçiş titremesiz ve yumuşak; durum çubuğu da temaya uyar.
5. **Ses, animasyon ve dokunsal geri bildirim:** `@capacitor/haptics` ile hafif titreşimler (dokunma, seçim, doğru/yanlış
   cevap, tamamlama), web'de destekleniyorsa `navigator.vibrate`. Sesler (`ses.js`) birbiriyle uyumlu, kısa, yumuşak ve
   premium; atari sesi gibi değil. Ayarlarda ses ve titreşim **ayrı ayrı** kapatılabilir; sistem sessiz modundayken ses
   çalınmaz. Animasyonlar 150–300 ms, `prefers-reduced-motion`'a uyar.
6. **Performans ve test:** düşük ve orta segment cihaz profillerinde (emülatörde düşük RAM/CPU profili ve mümkünse gerçek
   bir ucuz cihazda) açılış süresi, kaydırma akıcılığı ve bellek ölçülür; önce/sonra değerleri PR'a yazılır.
   Farklı ekran boyutları (küçük telefon, büyük telefon, tablet) ekran görüntüleriyle kontrol edilir.

### "Web sitesi gibi davranmıyor" kabul testi (her aşamada, gerçek telefonda)

Site sahibinin en önemli beklentisi: kullanıcı uygulamayı açtığında Chrome'da açılmış bir site değil, gerçek bir Android
uygulaması kullandığını hissetmeli. Ek 7'nin her aşaması ve mobilde her ekran (Adım 2–13) şu listeden geçmeden PR açılmaz;
PR'a maddelerin sonucu ve telefon ekran kaydı (kısa video ya da GIF) eklenir:

- [ ] Açılışta beyaz ekran, tarayıcı yükleme çubuğu, adres çubuğu ya da "Chrome'da çalıştırılıyor" türü bir şey görünmüyor; yerel açılış ekranından doğrudan uygulamaya geçiliyor.
- [ ] Sekme/sayfa geçişlerinde sayfa baştan yüklenmiyor, ekran beyaza dönmüyor; geçiş uygulama içi animasyonla oluyor.
- [ ] Geri tuşu: açık panel/sayfa kapanır → önceki ekran → ana sayfada iki kez basınca çıkış. Hiçbir zaman beklenmedik bir web sayfasına dönmüyor.
- [ ] Uzun basınca metin seçimi/bağlam menüsü, dokunurken mavi vurgu, çift dokununca yakınlaşma, sayfanın kenarlardan esnemesi yok (metin kutuları hariç).
- [ ] Durum çubuğu ve gezinme çubuğu temanın renginde; içerik çentiğin ya da gezinme çubuğunun altında kalmıyor.
- [ ] Alt sekme çubuğu sabit; başlık çubuğu kaydırırken uygulama gibi davranıyor; dokunma hedefleri ≥ 48 dp.
- [ ] İnternet yokken son görülen menü ve notlar açılıyor; bağlantı uyarısı sade ve uygulama içi (toast ya da tarayıcı hata sayfası değil).
- [ ] Klavye açılınca alanlar görünür kalıyor, düzen kaymıyor.
- [ ] Harici bağlantılar uygulamanın içinde değil, telefonun tarayıcısında açılıyor; uygulamanın kendi sayfaları ise asla tarayıcıya atmıyor.
- [ ] Orta segment bir telefonda kaydırma takılmıyor; soğuk açılış süresi ölçülüp PR'a yazılıyor.

Tasarımda ölçüt: Play Store'daki iyi yapılmış Türk uygulamaları (bankacılık, yemek siparişi, ulaşım) ile yan yana
konduğunda geride kalmayan, KampüsCepte'ye özgü bir görünüm. Masaüstünün küçültülmüş hâli kabul edilmez.

### Kurallar

- Logo ve uygulama ikonu değiştirilmez. Açılış ekranı (splash) düzeni yenilenebilir ama logoyu olduğu gibi kullanır.
- Paket adı `tr.com.kampuscepte.app` ve imzalama ayarları değiştirilmez; Play Console işlemleri site sahibiyle birlikte yapılır.
- Masaüstü web görünümü bozulmaz (`html.web` kuralları); uygulamaya özel her şey `html.uyg` / `uygulama.css` ya da
  `_uygulama/` altında.
- Her aşamada APK derlenip gerçek bir Android telefonda denenir; denenen senaryolar PR'da listelenir.
- Yerel çalışma için Android Studio ve bir Android emülatörü gerekir (AGENTS.md 9. bölüm).

## Ek 8 — Özel günler, Ramazan ve mevsimsel temalar

**Site sahibinin isteği kelimesi kelimesine:** `istekler/ozel-gunler.md` (önizleme bağlantılarının tam listesi orada).
Önce o dosyayı oku. Site sahibi bu özelliği "çok önemli" olarak işaretledi: kullanıcı uygulamayı açtığında hangi özel
gündeyse bunu hissetmeli — Ramazan'da Ramazan atmosferini, 29 Ekim'de bayram coşkusunu, 10 Kasım'da anma gününün ciddiyetini.

**Bugünkü sistem:** `ozelgun.js` — tarihe göre ana sayfa afişini, renkleri ve süslemeleri değiştirir; `?tarih=YYYY-AA-GG`
ile önizleme (yalnızca o sekmede), `?tarih=kapat` ile çıkış. Görseller `gorseller/ozel/` altında (21 gün). Ramazan sayaçları
ve imsakiye `vakitler.json`'dan beslenir; bu dosyayı `.github/scripts/vakit_guncelle.py` her gün Diyanet verisinden
(yalnızca Elazığ merkez, yaklaşık 30 gün ileri) günceller ve bu iş şu an sorunsuz çalışıyor. Hicri takvime bağlı tarihler
`ozelgun.js` içinde elle güncelleniyor.

### Site sahibinin bildirdiği hatalar (13 Aralık 2026, `?tarih=2027-02-08`, masaüstü koyu tema)

Ekran görüntüsü: `istekler/ekran/onizleme-ramazan-2027-02-08.png`. Bunlar 1. aşamadaki rapora mutlaka girer ve düzeltilir;
aynı türden hatalar diğer günlerde de aranır:

1. **Afiş görseli kutuyu doldurmuyor:** illüstrasyon ortada dar bir şerit olarak kalıyor, solunda boş mor alan var; görsel kartın
   tamamını kaplamalı ya da yerleşimi bilinçli tasarlanmalı (mobil ve masaüstü ayrı).
2. **Süslemeler yazının üstüne biniyor:** asılı yıldız/fener "Ramazan'ın 1. günü" başlığının üzerine düşüyor; süslemeler metin
   alanına girmemeli.
3. **Tema karışması:** Ramazan afişinin altında kar/kış dalgası görünüyor; özel gün temasıyla mevsim efekti çakışıyor. Hangisinin
   önde olacağı Ek 11'deki öncelik sırasına göre belirlenir; Ramazan'da kar dalgası olmaz (kar yağışı açıksa bile ayrı katmanda).
4. **Önizleme bandı okunmuyor:** "Önizleme: 8 Şubat 2027…" yazısı açık gri zemin üzerinde açık gri; kontrast yetersiz ve bant
   ders programının üstüne biniyor. Bant okunaklı olmalı ve içeriği kapatmamalı.
5. **Ders programı önizleme tarihini izlemiyor:** önizleme 8 Şubat 2027 Pazartesi gösterirken haftalık program 14–18 (bugünün
   haftası) görünüyor. Önizlemede tarihe bağlı bütün bloklar (ders/vize programı, menü, sayaçlar, takvim) önizleme tarihini kullanmalı.
6. **İmsak/iftar vakitleri "yaklaşık":** `vakitler.json` yalnızca ~30 gün ileriyi kapsadığı için Şubat vakitleri tahmini. Ramazan
   başlamadan önce tam ay verisi hazır olmalı (3. aşama); önizlemede yaklaşık olduğu açıkça yazmaya devam eder.
7. **Üst menüde okunabilirlik:** koyu temada etkin "Ana sayfa" ve "Ayarlar" yazıları zeminle düşük kontrastlı; logo ile ilk menü
   öğesi bitişik. (Adım 1'de de ele alınır.)

### Aşamalar (her biri ayrı PR)

1. **İnceleme raporu (kod yok):** `istekler/ozel-gunler.md`'deki her önizleme bağlantısını **telefon (390 px), Android
   uygulaması ve masaüstünde** aç; her gün için arka plan, renk, görsel, tipografi, animasyon, sayfa atmosferi, mobil
   görünüm ve sunulan içeriği değerlendir; ekran görüntüleriyle birlikte "eksik / hatalı / uyumsuz / geliştirilebilir"
   listesi çıkar. Ayrıca istekte olup sistemde **olmayan** günleri listele (örn. Dünya Kadınlar Günü, Sevgililer Günü,
   bahar finalleri; Kurban Bayramı arifesi). Hicri tarihleri Diyanet İşleri Başkanlığı'nın yayımladığı dinî günler takvimiyle
   karşılaştır ve farkları yaz.
2. **Altyapı:** özel gün tanımlarını kod içinden ayrı, okunaklı bir veri dosyasına taşı (gün adı, başlangıç–bitiş tarih/saati,
   tür: dinî/millî/anma/sosyal/akademik, tema, görsel, içerikler). Hicri tarihler yıllık olarak bu dosyadan güncellenebilsin;
   ileride yönetici panelinden (Ek 3) düzenlenebilecek yapıda olsun. Tüm hesaplar Europe/Istanbul saatine göre.
   Önizleme sistemi (`?tarih=…`, `?tarih=kapat`, sekmeye özel kalma) **aynen korunur** ve Android uygulamasında da çalışır;
   önizleme hiçbir zaman gerçek kullanıcıyı etkilemez. Ek olarak önizlemede saat de seçilebilsin (örn. `?tarih=2027-02-15T18:30`)
   ki iftar/sahur sayaçları test edilebilsin. Gün bitince tema kendiliğinden normale döner.
3. **Ramazan:** genel atmosferi değiştiren Ramazan teması; ana ekranda imsak ve iftar vakitleri, **sahura kalan** ve
   **iftara kalan** süre için canlı geri sayım (saniye hassasiyetinde, cihaz saati değil Türkiye saati esas); günlük vakitler
   ve **tam ay imsakiyesi** ekranı. **Şehir seçimi:** kullanıcı şehrini ayarlardan seçer (varsayılan Elazığ; konum izni
   istenmez); `vakit_guncelle.py` seçilebilecek şehirler için genişletilir ve Ramazan öncesinde tam ay verisi hazır olur.
   Ramazan'a giriş, Kadir Gecesi, arife ve bayram geçişleri otomatik.
4. **Gün gün tasarım:** her gün kendine özgü tasarlanır; birbirinin kopyası olmaz.
   - **Anma günleri (10 Kasım, 6 Şubat):** son derece sade, saygılı, ölçülü; eğlenceli animasyon, konfeti, parlak renk,
     ses efekti **yok**. 15 Temmuz da ağırbaşlı tutulur.
   - **Millî bayramlar (23 Nisan, 19 Mayıs, 30 Ağustos, 29 Ekim):** günün ruhuna uygun, coşkulu ama kaliteli ve ölçülü.
   - **Kandiller (Regaip, Miraç, Berat, Kadir, Mevlid):** her biri farklı, sade ve anlamına uygun.
   - **Bayramlar (Ramazan, Kurban):** ayrı temalar ve kutlama ekranı.
   - **Diğerleri (Öğretmenler, Anneler, Babalar, Kadınlar, Sevgililer Günü, yılbaşı öncesi, yılbaşı, final ve sınav haftaları):**
     dengeli, abartısız.
   - Yeni tasarım dili (Adım 0) ile bütünleşir; durum çubuğu ve gezinme çubuğu temaya uyar (Ek 7); mobil ekranlara özel
     görsel yerleşimi; küçük ve büyük ekranlarda görsel bozulmaz; sayaçlar ve metinler rahat okunur; animasyonlar
     düşük segment telefonda akıcıdır ve `prefers-reduced-motion`'a uyar.
5. **Test:** her gün için 390 px, Android uygulaması ve 1440 px ekran görüntüleri PR'a eklenir; sayaçlar önizleme saatleriyle
   (iftardan 1 dakika önce, iftar anı, sahur bitişi, gece yarısı geçişi) denenir.

### Görseller

`gorseller/ozel/` içindeki görseller yenilenebilir (logo ve yemek görselleri hariç her görsel değiştirilebilir). Yeni ya da daha kaliteli görsel
gereken günler için ajan, her gün için ölçü (mobil ve masaüstü), konu ve üslup tarifini (ChatGPT ile üretilebilecek
kopyalanabilir istem metni dahil) bir liste olarak site sahibine sunar; görseller gelince yerleştirilir. Görsel gelene kadar
CSS/SVG ile yapılan sade atmosfer öğeleri (desen, renk, çerçeve) kullanılabilir.

## Ek 9 — Sponsorluk ve Reklam Merkezi

**Site sahibinin isteği kelimesi kelimesine:** `istekler/sponsorluk-reklam.md`. Önce o dosyayı oku. Bu sayfa sitenin
gelirini doğrudan etkiler; diğer sayfalardan daha fazla tasarım ve dönüşüm (ziyaretçinin başvuruya geçmesi) özeni ister.
Hedef izlenim: profesyonel yönetilen, öğrencilere ulaşmak için anlamlı, iş birliği kolay ve güvenilir bir platform.
Büyük markaların medya kitleri kalitesinde; hazır şablon görünümü yok. Arayüz Adım 0 (tasarım dili) ve Adım 1 (gezinme)
bittikten sonra yapılır.

**Bugünkü durum:** iki ayrı sayfa var:
- `sponsor/` — genel sponsorluk teklifi (işletme türleri, sponsorluk alanları, site gezintisi, WhatsApp ile iletişim).
- `reklam/` — Cadde Katık'a özel hazırlanmış reklam sayfası (aynı istatistikler + "neden KampüsCepte", yurt yakınlığı vurgusu).
Her ikisindeki istatistikler **Google Analytics'ten elle alınmış, 20 Ekim – 11 Kasım 2026 dönemine ait sabit sayılardır**
(44.509 etkileşim, 2.369 aktif kullanıcı, 1.050 son 7 gün aktif, 23.250 sayfa görüntüleme, 10.222 oturum, %94 doğrudan giriş,
%97 Türkiye, tek yurt menü sayfası 6.629 görüntüleme) ve "dönem sonu hedefi 5.000+ öğrenci — tahmindir, garanti değildir"
notu var. `magaza.html` ve `sponsorlar.js` "İşletmeni burada gör" bağlantılarıyla `/sponsor/`'a yönlendiriyor.

### Yapılacaklar

1. **Tek sayfa, adres korunur:** iki sayfanın bütün değerli içeriği tek bir **"Sponsorluk ve Reklam Merkezi"** sayfasında
   birleşir. Ana adres `/sponsor/` olarak kalır (işletmelere ve sitenin içinde bu link dağıtıldı); `/reklam/` bu sayfaya
   yönlendirir — **eski linkler çalışmaya devam eder**. Belirli bir işletmeye gönderilen link için isteğe bağlı kişiselleştirme
   (örn. `/sponsor/?isletme=cadde-katik` ile işletme adının ve yakınındaki yurdun girişte anılması) önerilir; Cadde Katık'a
   özel içerik bu yolla korunur.
2. **Bölümler** (istekteki A–H): güçlü karşılama alanı ve değer önerisi; istatistikler; sponsorluk/reklam modelleri (ana sayfa
   sponsorluğu, banner alanları, ders ve içerik sayfaları, özel gün/dönem sponsorlukları, öğrenci kampanyaları, marka iş
   birlikleri); sponsorluk paketleri; reklamların sitede gerçek görünümleri; iletişim ve başvuru alanı. Sıralama ve metinler
   dönüşüm için kurgulanır: ilk ekranda değer önerisi ve başvuru düğmesi, sayfa boyunca erişilebilir başvuru çağrısı.
3. **İstatistikler — yalnızca gerçek veri:** uydurma, yuvarlanmış ya da "tahmini" gösterilen sayı yok; her sayının kaynağı
   (Google Analytics / Firestore) ve tarih aralığı yazılır. Hedefler "hedef" olarak açıkça etiketlenir. **Otomatik güncelleme**
   için öneri: günde bir çalışan bir GitHub Actions işi, Google Analytics Data API'den yalnızca toplu sayıları çekip
   `istatistik.json` dosyasına yazar; sayfa bu dosyadan okur. Bunun için Google Analytics'te salt okuma yetkili bir hizmet hesabı
   ve GitHub'da gizli anahtar gerekir — kurulum adımlarını yaz, kurulumu site sahibiyle birlikte yap. Kurulana kadar mevcut
   gerçek sayılar tarih aralığıyla gösterilir. Uygunsa Firestore'dan toplu sayılar da (menü görüntüleme, yorum sayısı) eklenebilir.
   Grafikler sade, okunaklı, mobilde taşmaz.
4. **Paketler ve fiyatlar:** mevcut iş modelinde olmayan hizmet kesinleşmiş gibi sunulmaz. Önerilen paket yapısını (adlar,
   içerikler, süre) site sahibine sun; **fiyat ve içerikler onun onayıyla** yazılır; onaylanmamış bir şey yayına girmez.
5. **Başvuru formu:** firma adı, yetkili kişi, e-posta, telefon, iş birliği türü, mesaj. Statik site olduğu için gönderimin
   nereye gideceği seçenekleriyle önerilir (örn. Firestore'da yalnızca **oluşturulabilen**, kimsenin okuyamadığı bir
   `sponsorBasvurulari` koleksiyonu — alan türü/uzunluk denetimli, App Check ve hız sınırlı; başvurular Firebase konsolundan ve
   Ek 3 sonrası yönetici panelinden görülür. Yeni başvuru bildirimi için e-posta seçeneği varsa maliyetiyle). Spam önlemi
   (bal küpü alanı, hız sınırı). **KVKK aydınlatma metni** ve onay kutusu. Gönderim sonrası sayfa içinde sade bir başarı
   ekranı (toast değil). Formun yanında WhatsApp, telefon ve e-posta (`iletisim@kampuscepte.com.tr`) ile doğrudan iletişim.
6. **Menüye ekleme:** masaüstü menüsünde ve mobil gezinmede **"Reklam & Sponsorluk"** öğesi; gerektiğinde ana sayfadan ve
   altbilgiden erişim. Mevcut "Sponsorlarımız" bölümüyle (sponsorların mağazaları) karıştırılmaz; ikisi ayrı amaçlıdır.
7. **Mobil:** sponsorların sayfayı telefondan açacağı varsayılır; kartlar, grafikler, paketler ve form telefonda kusursuz;
   yatay taşma yok.
8. **Ölçüm:** başvuru düğmesi tıklamaları ve form gönderimleri Google Analytics'te olay olarak izlenir (kişisel veri gönderilmez).

### Kurallar

- Anlaşması olmayan işletme sponsor ya da referans olarak gösterilmez; mevcut sponsor (Cadde Katık) yalnızca izin verdiği
  ölçüde referans olarak anılır — PR'da sor.
- Sitenin logosu değiştirilmez; yeni görsel gerekiyorsa ChatGPT'den istenecek tarifini hazırla.

## Ek 10 — Site içi reklam alanları ve sponsor yerleşimleri

**Site sahibinin isteği kelimesi kelimesine:** `istekler/reklam-alanlari-ve-temalar.md` (10. bölüm). Önce oku.
Reklam alanları sonradan eklenmiş kutular gibi değil, tasarımın baştan parçası olarak kurulur. Sponsor etkili görünür,
kullanıcı rahatsız olmaz; **ders çalışma, soru çözme ve okuma asla zorlaşmaz.**

**Bugünkü durum:** `.reklam` kutuları (AdSense alanları) CSS ile gizli; `sponsorlar.js` ve `magaza.html` sponsor
mağazalarını ve "Sponsorlarımız" bölümünü gösteriyor; Cadde Katık reklamı yayında. AdSense ileride açılacak.

### Aşamalar

1. **Yerleşim planı (kod yok; arayüz Adım 2'den önce):** bütün sayfalar için reklam/sponsor alanlarının yeri, boyutu,
   mobil ve masaüstü biçimi, sayfa başına en fazla alan sayısı ve gerekçesi. Ana sayfada prestijli **ana sponsor alanı**
   (logo, kısa tanıtım, yönlendirme düğmesi). Soru çözme ve ders notu okuma ekranlarında yalnızca içerikle yarışmayan,
   akışı bölmeyen yerler (örn. test sonuç ekranı, ünite sonu). Özel gün sponsorluğu alanı (Ek 8 ile). Sponsorluk
   seviyeleri (ana, öne çıkan, bölüm, banner, özel gün, kampanya) ile alanların eşleşmesi — Ek 9'daki paketlerle
   tutarlı. AdSense yerleşimleriyle sponsor alanlarının birbirini ezmemesi ve AdSense politikalarına uyum (yanlışlıkla
   tıklamaya yol açan yerleşim yok). Site sahibi onaylamadan uygulanmaz.
2. **Reklam bileşenleri ve veri yapısı:** onaylanan alanlar için ortak, tasarım diliyle uyumlu bileşenler (farklı boyutlar,
   mobilde kompakt kart, masaüstünde geniş banner); her reklamda açık **"Sponsorlu"** etiketi; reklam yoksa ya da görsel
   yüklenemezse alan **tamamen gizlenir** (boşluk kalmaz); mobilde ekranı kaplamaz; tembel yükleme. Reklamlar koddan ayrı
   bir veri dosyasında tanımlanır: sponsor, alan, görsel/logo, başlık, açıklama, bağlantı, başlangıç–bitiş tarihi,
   seviye. Tarihi geçen reklam kendiliğinden kalkar. Arayüz adımları bu bileşenleri kullanır.
3. **Yönetim ve ölçüm (Ek 3'ten sonra):** yönetici panelinden reklam ekleme/düzenleme (görsel/logo yükleme, başlık,
   açıklama, bağlantı, alan, tarih aralığı, sponsor bazında liste). **Gösterim ve tıklama** ölçümü (Google Analytics
   olayları ve/veya güvenlik kurallarıyla korunan, hız sınırlı toplu sayaçlar — sahte gösterimle şişirilemeyecek yöntem
   önerilir); sponsor bazında tarih aralıklı **rapor** ekranı ve sponsora gönderilebilir rapor çıktısı.

## Ek 11 — Arka planlar, temalar ve görsel atmosfer (tüm site)

**Site sahibinin isteği kelimesi kelimesine:** `istekler/reklam-alanlari-ve-temalar.md` (11. bölüm). Önce oku.
Her tema yalnızca renk değil, kendine özgü bir **atmosfer**: arka plan dokusu, görsel detaylar, ışık ve derinlik.
Klasik, Türk, Fenerbahçe (ve diğer takım temaları), Ramazan birbirinden gerçekten farklı hissettirmeli; hiçbiri
diğerinden özensiz olmamalı. Arka plan içeriğin önüne geçmez, uzun kullanımda gözü yormaz.

**Bugünkü durum:** `tema.js` — tercih `localStorage "kc-renk"`: klasik, turk, gs, fb, bjk, ts, amed, erzincan, elazig, antep;
koyu mod; `ana.css`'te tüm temalarda ortak `.isik` radial-gradient arka planı.

### Aşamalar

1. **Merkezi tema sistemi (Adım 0 ile birlikte):** bütün temalar tek bir yapıdan yönetilir: her tema için renk
   belirteçleri **ve** arka plan katmanları (doku, desen, ışık), durum çubuğu rengi (Ek 7), animasyon yoğunluğu.
   Yeni tema eklemek tek bir tanım eklemek kadar kolay olmalı. **Öncelik sırası:** anma günleri (10 Kasım, 6 Şubat)
   her şeyin önündedir → diğer özel gün temaları → kullanıcının elle seçtiği tema → varsayılan. Kullanıcı özel gün
   temasını kapatabilir (anma günleri hariç; bunu site sahibine sor). Tercih hatırlanır. Tema geçişi yumuşak:
   arka plan ve bileşenler birlikte değişir, titreme yok, `prefers-reduced-motion`'a uyar, düşük segment telefonda akıcı.
2. **Tema atmosferleri (Ek 7 4. aşama ile birlikte):**
   - **Klasik:** çok hafif doku, yumuşak renk geçişleri, derinlik veren ölçülü ışık, kartlarla uyumlu katmanlar.
   - **Türk:** kırmızı–beyaz uyumu, çok hafif ay-yıldız detayı, zarif ve modern Türk motifleri; her yere bayrak/sembol yok.
   - **Takım temaları (Fenerbahçe ve diğerleri):** takımın renklerini hissettiren özel dokular, hafif ışık geçişleri;
     kartlar ve düğmelerle bütünleşik. Her takım için ayrı atmosfer.
   - Koyu modda her temanın koyu karşılığı.
3. **Özel gün arka planları:** Ek 8 4. aşamada, istekteki tarife göre (Ramazan geometrik desen ve sıcak ışık; Ramazan
   Bayramı ferah; Kurban Bayramı sade ve huzurlu; 29 Ekim kırmızı–beyaz; 30 Ağustos güçlü ama dengeli; 23 Nisan canlı;
   10 Kasım gri tonlu ve ağırbaşlı; 6 Şubat minimal; yılbaşı zarif ışıklar ve kış; her kandil kendine uygun).

### Kurallar

- Arka planlar **KampüsCepte'ye özel** tasarlanır: hazır stok görsel ya da rastgele desen yok. Mümkün olduğunca CSS/SVG
  ile (hafif, her ekran boyutuna uyar, kırpılma/tekrar sorunu yok); görsel gerekiyorsa tarifini site sahibine sun.
- Mobilde arka plan görselleri kırpılmaz, kötü tekrarlanmaz, ekranı gereksiz kaplamaz; metin kontrastı her temada WCAG AA.
- Logo değiştirilmez. Takım amblemleri resmî biçimleriyle kullanılır, üzerlerinde oynanmaz.

## Ek 12 — Oyun Merkezi

**Site sahibinin isteği kelimesi kelimesine:** `istekler/oyun-merkezi.md`. Önce oku. Öğrencilerin boş zamanında birkaç
dakika oynayabileceği, hızlı, çevrimdışı çalışan, eksiksiz oynanabilir bir mini oyun platformu. Maket ya da çalışmayan düğme yok.
Adım 0 (tasarım dili) ve Adım 1 (gezinme) birleştirildikten sonra yapılır; istekteki "mevcut tasarım dilini koru" ifadesi
**o zamanki** tasarım dilini (TASARIM.md, kc.css belirteçleri) kasteder. Ek 7'deki "web sitesi gibi davranmıyor" kabul testi
oyunlar için de geçerlidir (özellikle geri tuşu: oyun sırasında basınca önce "çıkmak istiyor musun?" sorulur).

**Mevcut durum:** Sitede kar yağarken açılan bir kar oyunu/kardan adam var (PR #72–#76). Oyun Merkezi bununla çakışmaz;
uygunsa kar oyunu Oyun Merkezi'nde "mevsimlik" kart olarak da listelenir (site sahibine sor).

### Yapı
- Ayrı sayfa: `/oyunlar/` (Oyun Merkezi) ve her oyun için `/oyunlar/<oyun>/`; menüye "Oyunlar" girişi (mobil ve masaüstü).
- Her oyun bağımsız, kendi JS/CSS modülünde; ortak yardımcılar (skor kaydı, sonuç ekranı, ses/titreşim, duraklatma) tek
  ortak dosyada. Yeni kütüphane ve derleme adımı yok. Oyun dosyaları yalnızca o sayfada yüklenir (ana sayfayı yavaşlatmaz).
- Çevrimdışı: oyun dosyaları service worker önbelleğine alınır; internet olmadan oynanır.
- Ses ve titreşim Ek 7 5. aşamadaki ortak sistemi ve ayarları kullanır (ayarlardan kapatılabilir).
- Kanvas kullanılan oyunlarda (Yılan) yüksek DPI ekranlarda net çizim, `requestAnimationFrame`, sekme arka plana geçince duraklatma.

### Oyunlar
İstekteki altı oyun eksiksiz: **2048, Yılan, Hafıza Kartları, Kelime Avı, Refleks Testi, Bilgi Yarışması.**
- **Kelime Avı:** Türkçe kelime listesi depoda (`oyunlar/veri/kelimeler.json`), uygunsuz kelime yok; İ/ı, Ç, Ğ, Ö, Ş, Ü doğru;
  her oyunda rastgele yerleşim; ızgara her zaman çözülebilir.
- **Bilgi Yarışması:** her kategoride en az 50 soru (genel kültür, bilim, tarih, teknoloji, coğrafya, üniversite hayatı);
  sorular `oyunlar/veri/sorular.json`'da; her sorunun doğruluğu kontrol edilir ve tartışmalı/zamana bağlı bilgi
  (güncel görevdeki kişiler, değişebilen rakamlar) kullanılmaz. "Üniversite hayatı" sorularında belirli bir üniversitenin adı geçmez.
- Her oyun: başlat, duraklat, yeniden başlat, ana menüye dön, bitiş/sonuç ekranı, rekor.

### Skor ve güvenlik
- Giriş yapmayan oynar; skorlar cihazda (`localStorage`, try/catch) tutulur. Giriş yapınca kişisel rekorlar Firestore'a
  senkronize edilir (kişi yalnızca kendi kaydını okur/yazar).
- Proje ücretsiz Spark planında, sunucu fonksiyonu yok; bu yüzden **puan sunucuda tam doğrulanamaz**. Bunu PR'da açıkça
  yaz. Yapılacaklar: Firestore kurallarında oyun başına makul üst sınır, tür ve alan denetimi, hız sınırı (örn. 10 sn'de 1
  kayıt), yalnızca kendi belgesine yazma. **Herkese açık sıralama tablosu (leaderboard) bu aşamada yok**; ileride istenirse
  sunucu doğrulaması (Blaze/Cloudflare Worker) ile ayrı görev olarak önerilir.
- Kural değişiklikleri `firebase/firestore.rules`'ta, emulator testleriyle; konsolda yayınlama site sahibiyle birlikte.
- Oyunlarda reklam, ücretli avantaj, dış istek yok.

### Aşamalar
1. **Oyun Merkezi + 2048, Yılan, Refleks Testi** (yerel skor).
2. **Hafıza Kartları, Kelime Avı, Bilgi Yarışması** (soru ve kelime verileriyle).
3. **Skor senkronizasyonu ve güvenlik kuralları** (emulator testleri) + performans ve mobil/Android testi.
