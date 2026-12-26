# AGENTS.md — KampüsCepte için çalışma kuralları

Bu dosya, bu depoda çalışan her yapay zekâ ajanı (Codex, Claude, Cursor vb.) ve geliştirici içindir.
İşe başlamadan önce tamamını oku. Kurallar ile görev çelişirse dur ve site sahibine sor.

## 1. Site nedir

KampüsCepte (https://kampuscepte.com.tr), Elazığ'daki üniversite öğrencileri için bir günlük rehberdir:
yurt ve Üniversite Evi menüleri, ders notları ve testler, çıkmış sorular, vize provaları, Sınav Koçum,
akademik takvim, ders/vize programı, Yol Arkadaşı (taksi paylaşımı), sponsor mağazaları.

- **Teknoloji:** Derleme adımı olmayan düz HTML + CSS + JavaScript. Framework, npm ya da bundler yok (kök dizinde).
  Böyle kalmalı; React/Vue/Tailwind vb. eklenmez.
- **Yayın:** `main` dalı canlı sitedir. `main`'e giren her şey birkaç dakika içinde herkese yayılır.
- **Veri ve giriş:** Firebase (Auth: Google ile giriş, Firestore: yorumlar, puanlar, ilanlar) + App Check (reCAPTCHA).
- **Android uygulaması:** `_uygulama/` bir Capacitor kabuğudur ve **canlı siteyi** açar
  (`https://kampuscepte.com.tr/?kaynak=uygulama`). Yani sitede yapılan her değişiklik uygulamaya da anında yansır.

## 2. Çalışma akışı (zorunlu)

1. `main` dalına **asla doğrudan commit atma.** Her iş için ayrı dal aç (`arayuz/ana-sayfa` gibi) ve pull request gönder.
2. Bir PR = bir konu. Bütün siteyi tek PR'da değiştirme; sayfa sayfa ya da bileşen bileşen ilerle.
3. PR açıklamasına telefon (390 px) ve masaüstü (1440 px) genişliğinde **önce/sonra ekran görüntüsü** koy.
4. Site sahibi önizleme linkinden bakıp onaylamadan PR birleştirilmez.
5. Her PR açıklamasının sonuna **"Sade anlatım"** başlığıyla, yazılım bilmeyen site sahibinin anlayacağı Türkçe ile
   şunları yaz: bu değişiklik ne yaptı, neden bu yol seçildi, hangi dosyalar neyle ilgili, ileride bir yazılımcıyla
   konuşurken işine yarayacak terimler (kısa tanımlarıyla). Site sahibi siteyi bu açıklamalardan öğreniyor.
6. Başka bir ajan da bu depoda çalışıyor olabilir. PR açmadan önce `main`'i çek, çakışmayı sen çöz;
   açık PR'larda değiştirilen dosyalara mümkünse dokunma.

## 3. Dosya haritası

| Dosya / klasör | Ne işe yarar |
|---|---|
| `index.html` | Ana sayfa (tek sayfa, sekmeli: `.sayfa` blokları) |
| `kc.css` | **Tasarım sistemi.** Renk, yazı tipi, köşe, gölge belirteçleri (`--mavi`, `--kart`, `--r-2` …). Bütün sayfalar önce bunu yükler |
| `ana.css` | Ana sayfa stilleri |
| `masaustu.css` | Yalnızca web + geniş ekran kuralları. Her kural `html.web` ile başlar |
| `uygulama.css` | Yalnızca Android uygulaması kuralları. Her kural `html.uyg` ile başlar |
| `tema.js` | Koyu mod ve takım temaları (aynı belirteçleri değiştirir) |
| `veri.js` | Menüler, yurtlar, dersler, takvim — **içerik verisi** |
| `ders.html`, `dersler.html` | Ders listesi ve ders sayfası (üniteler, test, çıkmış sorular, provalar) |
| `koc.html`, `koc/` | Sınav Koçum |
| `magaza.html`, `sponsorlar.js`, `sponsor/`, `reklam/` | Sponsor mağazaları ve sponsorluk tanıtım sayfaları |
| `yol-arkadasi/` | Taksi paylaşımı (Firebase girişli) |
| `viral/` | VİRAL: sınıfta telefonla oynanan canlı oyun (sitede bağlantısı yok, sitemap'te yok). `index.html` oyuncunun telefonu, `ekran/` tahtadaki ekran, `sunucu/` yöneten kişinin telefonu; `oyun.js` kurallar ve puanlama. Kendi `viral.css`'ini kullanır |
| `ahmet-kabakli/`, `firat/`, `harput/` … | Yurtlara özel kısa menü sayfaları (WhatsApp grupları için) |
| `notlar/iibf/` | YBS dışındaki İktisadi ve İdari Bilimler dersleri (Genel Muhasebe, Hukuka Giriş, İktisada Giriş). Liste `notlar.js` içindeki `IIBF` dizisidir; dizideki 4. alan yalnızca aramada kullanılır, ekranda gösterilmez. `ders.json` içinde `tam` notun tek PDF'i, çıkmış sınavda `gorsel` küçük resim, `pdf` sınavın kendisidir. YBS derslerini site sahibi ayrı yönetir |
| `notlar/muhendislik/` | Mühendislik Fakültesi dersleri (Matematik I–II, Lineer Cebir, Diferansiyel Denklemler, Fizik I–II, Genel Kimya, Termodinamik, Algoritma ve Programlama, Ayrık Matematik, Olasılık ve İstatistik). Yapısı `notlar/iibf/` ile aynıdır; liste `notlar.js` içindeki `MUH` dizisidir. Çıkmış sınavlarda okunamayan ya da emin olunmayan yerler PDF'in kendisinde "Cevap doğrulanacak" diye yazar |
| `notlar/saglik/` | Sağlık Bilimleri Fakültesi dersleri (Fizyoloji, Tıbbi Biyoloji ve Genetik). Yapısı `notlar/iibf/` ile aynıdır; liste `notlar.js` içindeki `SAGLIK` dizisidir. Fotoğrafta okunamayan yerler `[…]` ile, emin olunmayan cevaplar "Cevap doğrulanacak" diye gösterilir |
| `notlar/**/unite-N.html` | Ünite özet sayfaları (SEO / AdSense) |
| `yorum.js` | Yorumlar, menü puanları ve beğeniler (Firestore) |
| `skor.js`, `workers/kc-skor.js` | Ana sayfadaki maç skorları. `skor.js` sayfada gösterir; `workers/kc-skor.js` Cloudflare Worker'ın kopyasıdır (API-Football'dan veri çeker, anahtar Cloudflare gizli değişkeninde). Worker depodan otomatik yüklenmez, Cloudflare panelinden elle yayınlanır |
| `ayarlar.js`, `program.js`, `vize.js` | Ayarlar (bölüm/sınıf), ders ve vize programı |
| `ses.js`, `bildirim.js`, `duyuru.js` | Ses efektleri (hepsi kodla üretilir, kayıt yok), tek bildirim çubuğu (`kcBildirim(mesaj, tur, {dugme, tikla})`), duyurular |
| `ders-adi.js`, `sayfa.css` | Ders programındaki kısaltmaların açık adları; bilgi sayfalarının (İletişim, Gizlilik, Hakkımızda…) ortak düzeni |
| `ozelgun.js`, `gorseller/ozel/`, `vakitler.json` | Özel gün temaları (`?tarih=YYYY-AA-GG` önizleme, `?tarih=kapat` çıkış), özel gün görselleri, Ramazan sayaçları için namaz vakitleri. Bkz. ARAYUZ-PLANI.md Ek 8 |
| `.github/scripts/unievi_guncelle.py`, `.github/workflows/unievi.yml` | Üniversite Evi menüsünü otomatik okuma. unievi.firat.edu.tr yurt dışını engellediği için site sahibinin bilgisayarındaki self-hosted runner'da (`runs-on: [self-hosted, Windows, turkiye]`) çalışır. **Başka hiçbir iş akışı self-hosted runner kullanmaz; `pull_request` ile tetiklenen iş akışlarında asla kullanılmaz** (depo herkese açık). Testleri `.github/scripts/test/` |
| `istekler/` | Site sahibinin isteklerinin kendi yazdığı tam metinleri. İlgili göreve başlamadan önce okunur |
| `arayuz.css` | Ortak arayüz parçaları (başlık, kart, liste, bölmeli seçim, düğme, alan). Yeni ekran bunlarla kurulur; yeni renk/gölge uydurulmaz |
| `secim.js` | Yurt, bölüm, sınıf seçimi ve onay pencereleri (`KC_SECIM`); tarayıcının select/prompt/confirm kutuları yerine kullanılır |
| `notlar.css`, `okuyucu.js`, `not-istek.js`, `kitaplik/pdf-…/` | Notlar bölümünün ortak stilleri · site içi PDF okuyucu (gece okuma, yer imi, kaldığın sayfa; ders sayfasında `#oku-3`, `#oku-tam`, `#oku-c-<id>`) · istek, hata ve kaldırma penceresi (sunucusuz, hazır e-posta açar) · Mozilla pdf.js (Apache-2.0, değiştirilmeden). Okuyucu ve kitaplık yalnızca not açılınca iner, `sw.js` listelerine **eklenmez** |
| `notlar/dizin.json`, `notlar/dizin_uret.py`, `notlar/**/kapak.webp` | Kartlardaki sayfa sayısı ve güncelleme tarihi. Not eklenip commit edildikten sonra `python notlar/dizin_uret.py` ile yeniden üretilir, elle yazılmaz. `kapak.webp` bütün notun ilk sayfasıdır |
| `notlar.js`, `araclar.js`, `menu-gun.js`, `takvim-izgara.js` | Notlar listesi ve arama · Araçlar · gelecek günlerin menüsü · takvim |
| `testler/kod-test.mjs`, `firebase/test/` | Kullanıcı metninde kod çalışmadığının testi (`node testler/kod-test.mjs`) ve Firestore kural testleri (emülatörde, `npm test`) |
| `dil.js`, `dil-ek.js`, `testler/ceviri.test.mjs` | Tek çeviri sistemi. Yeni metin dört dilde birlikte `dil-ek.js`'e eklenir; yayından önce `node testler/ceviri.test.mjs` "temiz" vermelidir |
| `rehber/` | Öğrenci Rehberi; `haber_uret.py` üretir, elle düzenlenmez |
| `oyunlar/` | Oyunlar bölümü. `ortak.js` ortak kabuk (başlangıç, duraklatma, sonuç, rekor, geri tuşu), her oyun kendi klasöründe `oyun.js`; soru ve kelimeler `oyunlar/veri/`. İnternetsiz çalışması için dosyalar `sw.js`'deki `OYUN` listesinde; yeni dosya eklenince oraya da yazılır. Kişisel rekorlar cihazda (`kc-oyunlar`) |
| `oyunlar/kurallar.js`, `oyunlar/tablo.js`, `oyunlar/hesap.js`, `workers/kc-oyun/` | "En iyi 10" tablosu. Sayfa puan değil hamle gönderir; Cloudflare Worker (`workers/kc-oyun`) oyunu `kurallar.js` ile baştan oynatıp puanı kendisi hesaplar. `kurallar.js`, `sorular.json` ya da `kelimeler.json` değişince sunucu da yeniden yayınlanmalıdır. Sunucuyu site sahibi yayınlar. Test: `workers/kc-oyun/test.mjs`. Kötüye kullanım testi: `workers/kc-oyun/test-kotu.mjs`. Yönetici, Firebase hesabındaki yetki kaydıyla (`admin`) tanınır: `firebase/yonetici/OKU.md` |
| `oyunlar/yalancilar-kahvesi/`, `workers/kc-oyun/masa.js` | Hayvanlarla oynanan 3 boyutlu blöf oyunu, **yalnızca yatay**. `kural.js` hem sayfada (bota karşı) hem sunucuda (çevrim içi masa) çalışır; kartları, patlayan kabloyu, altını ve 5 saniyelik mesaj kuralını sunucu belirler; mesajlar her yerde `textContent` ile basılır, altın satılmaz ve paraya çevrilmez; başkasının eli ve patlayan kablo hiçbir zaman gönderilmez. `sahne.js` çizim, bakış, jestler ve bomba sahnesi, `karakter.js` hareket, yüz, kürk ve lekeler, `etki.js` patlama ile mekândaki hareketler, `esya.js` domates/yumurta/gül, `ses3.js` ses, `oyun.js` arayüz, bağlantı ve yatay ekran. Kart görselleri `m/kart-*.webp` site sahibinindir, izinsiz değiştirilmez. Sözler `tasarim/3b/oyun/replikler.txt` (çevirisi `replik-ceviri.txt`), değişince `python3 tasarim/3b/oyun/sozler.py`. Konuşma dosyaları `ses/<karakter>-<durum>-<sıra>.mp3`, listesi `ses/liste.json`; oyun sırasında ses üretilmez, yeni ses üretmek kredi harcar, önce site sahibine sorulur `konus.js` kimin ne zaman ne diyeceği (her sözün şartı `replikler.txt`'in 4. sütununda; karşılıklı konuşmalar `tasarim/3b/oyun/diyalog.txt`'te laf ve cevabı birlikte yazılır, cevap hiçbir zaman rastgele seçilmez), `profil.js` günlük ödül, fotoğraf ve avatar ekranları, `kedi.js` kedi. Günlük ödülün gününü ve bütün altın hesabını sunucu yapar; profil fotoğrafı yalnızca 256×256 JPEG olarak kabul edilir ve ek bilgileri sunucuda da silinir. Konuşma testi: `node testler/yalancilar-soz-test.mjs 1000`; ödül ve fotoğraf testi: `node workers/kc-oyun/test-gunluk.mjs`. Sahne `mekan.js` (salon, kar), `masa.js` (çuha, hasar, çay), `arka.js` (müşteriler, garson), `etki.js` (patlama) parçalarından oluşur; yeni efekt eklenince `Sahne.isin()` ile maçtan önce derlendiği denetlenir. Girişsiz oyuncu tarayıcıdaki gizli anahtarla tanınır (`profil` tablosu, anahtarın yalnızca özeti tutulur). Motor testi: `node testler/yalancilar-test.mjs 1000`. Bekleme odası (bot ekleme, hazır, sahiplik geçişi, kopma, aynı anda çok oda): `node workers/kc-oyun/test-oda.mjs 22`. Oyunda çıkan hatalar kişisel bilgi olmadan sunucuda birikir (`hata` tablosu), yalnızca yönetici "En iyi 10" tablosunun altından görür. Salondaki müşterilerin konuşmaları `ses/salon-*.mp3` (`tasarim/3b/oyun/salon-ses.py`), grafik düzeyi Otomatik/Düşük/Orta/Yüksek (`Sahne.duzey`). **Yüksek ve Orta aynı gerçekçi sahnedir** (`mekan-tam.js`: gerçek salon, gölge, katmanlı kürk); Orta'da çözünürlük, gölge sıklığı, kaplama boyu ve kürk katmanı azdır. Düşük yalnızca kasan telefonlar içindir: kafe önceden çizilmiş görüntü (`mekan.js`, `m/kafe/`), hafif karakterler `m/h/` (`hafif.js`). Site sahibi gerçekçi görüntüyü istiyor; Yüksek/Orta'nın görünümü izinsiz sadeleştirilmez. Otomatikte düzey yükleme ekranının ardında gerçek sahne ölçülerek seçilir (`olc`), maç içinde yalnızca çözünürlük, gölge ve kürk kademeleri değişir (`KADEME`), Düşük'e geçiş maç bitince yapılır. Modellerin seyreltilmesi `tasarim/3b/oyun/hafif/sade.mjs` ve `mek.mjs`; özgün modeller `aef55796` commit'indedir. Hedef: iyi telefonda 60, zayıfta en az 30 kare; ölçmek için adrese `?olcum=1` eklenir (`olcum.js`). `mik.js` masadaki oyuncuların sesli konuşması: yalnızca biri mikrofonunu açınca iner, ses telefondan telefona gider, ağ izin vermezse Cloudflare aracısından (TURN; gizli değişkenler `TURN_ID` ve `TURN_ANAHTAR`, yoksa kapalı; ay ve kişi sınırı `index.js` içinde `AKTAR_AY`, `AKTAR_GUN`) geçer, sunucu yalnızca tanıştırır, kaydedilmez; testi `node workers/kc-oyun/test-mik.mjs`. |
| `oyunlar/kampus-kosusu/` (yayında değil) | 25 Aralık 2026: site sahibi bu oyunu yayına almadı, klasör siteden çıkarıldı. Son hâli d299f79c commit'inde; geri almak için `git checkout d299f79c -- oyunlar/kampus-kosusu` ve Oyunlar sayfasına kartı eklenir. 3 boyutlu koşu. Kurallar `oyunlar/kurallar.js` (`kosu`), saniyede 60 sabit adım; sunucu hareketleri baştan oynatır. Yol değişirse `node testler/kosu-test.mjs 80` ile geçilebilirliği denenir |
| `oyunlar/uc/three.js`, `tasarim/3b/oyun/` | İki oyunun ortak 3D kitaplığı ve model kaynakları (CC0 beden ağı + özgün betikler). 3D dosyalar yalnızca oyun açılınca iner; `sw.js`'deki `OYUN` listesine **eklenmez** |
| `haberler/`, `haber.js`, `haber.css`, `haber-sayac.js`, `haber-populer.js` | Haberler bölümü (haber sayfaları, okunma sayacı, en çok okunanlar). Haber ekleme tarifi `GEMINI.md`'de |
| `askeri-yemek-*/` | Askerî öğrencilere özel bağlantılı yemek listesi (sitemap'te yok) |
| `hesap-silme/`, `iletisim.html`, `kullanim-kosullari.html` | Hesap ve veri silme (Google Play şartı), iletişim, kullanım koşulları |
| `ACIL-DURUM.md`, `oyunlar/acik.js` | Bir hizmet durunca ya da sınır dolunca yapılacaklar ve ziyaretçi hesabı · oyunları tek satırla kapatma ayarı (`?v=` eklenmez). Dayanıklılık testi: `node testler/dayaniklilik.test.mjs` (1–5 ile tek bölüm) |
| `GERI-DONUS.md` | Geri dönüş noktaları (`yedek/` dalları) ve değişiklikleri geri alma yolları |
| `CHATGPT.md`, `tasarim/` | ChatGPT'nin proje talimatı; ChatGPT'den gelen brief ve görsellerin teslim klasörü (AGENTS.md 11. bölüm) |
| `GEMINI.md`, `GUVENLIK-RAPORU.md`, `ILERLEME.md` | Gemini kuralları (kısa içerik işleri), güvenlik denetimi raporu, iş sırası ve durum |
| `sw.js` | Service worker (önbellek). `SURUM` sabiti var |
| `firebase/firestore.rules` | Firestore güvenlik kuralları (16 Kasım 2026'da Firebase konsolundaki yayındaki sürümden kopyalandı). Depodaki dosya Firebase'e **otomatik yüklenmez**; değişiklikler site sahibi tarafından konsoldan yayınlanır. Kuralı değiştiren PR, konsola yapıştırılacak tam metni ve neyin değiştiğini açıkça yazar |
| `gorseller/`, `ikonlar/`, `favicon.svg` | Logo ve uygulama ikonu (dokunulmaz), yemek fotoğrafları (`gorseller/yemek/`, dokunulmaz), avatarlar, illüstrasyonlar, özel gün görselleri |
| `.github/` | Otomatik menü/vakit güncelleme ve Android derleme iş akışları |

## 4. Dokunulmayacak yerler

Arayüz işinde aşağıdakiler **değiştirilmez**. Gerekirse PR'da gerekçesiyle sor.

- `firebase-ayar.js`, Firebase/App Check başlatma kodu, Firestore koleksiyon ve alan adları, giriş akışı.
- `veri.js` içindeki verinin **biçimi** (alan adları, yapı). Görünüm değişir, veri yapısı değişmez.
- URL'ler ve dosya yolları (yurt sayfaları, `ders.html?d=…`, `/sponsor`, `/reklam`, ünite sayfaları). WhatsApp gruplarında ve Google'da bu linkler var.
  (Ek 9'da `/reklam/` yalnızca `/sponsor/`'a yönlendirilir; adres yine çalışır.)
- **Görsellerde yalnızca iki şey kesin dokunulmazdır (site sahibinin kararı, 11 Aralık 2026):**
  1. **Logo:** KampüsCepte logosu ve uygulama ikonu (`ikonlar/`, `favicon.svg`, `_uygulama/assets/` içindeki logo/ikon dosyaları,
     sitedeki logo görselleri). Değiştirilmez, yeniden çizilmez, rengi/biçimi değiştirilmez.
     24 Aralık 2026'da site sahibinin isteğiyle logo 3 boyutlu sürüme geçti; bundan sonra dokunulmaz olan bu sürümdür.
     Boyutlar elle değil `python3 tasarim/logo/uret.py` ile üretilir. Android uyarlanır ikonunun arka planına `inset`
     verilmez (`npx capacitor-assets generate` bunu geri ekler, çalıştırılmaz): daire kesiminde siyah/beyaz kenar çıkar.
  2. **Yemek görselleri** (aşağıdaki madde).
  Bunların dışındaki görseller — arayüz ikonları, avatarlar, illüstrasyonlar, afişler, özel gün görselleri, arka planlar —
  tasarımın gerektirdiği ölçüde yenilenebilir ya da değiştirilebilir. Kurallar: yeni ikonlar tek tutarlı bir set olarak elle
  yazılmış SVG olur (aynı çizgi kalınlığı, ızgara, `currentColor`; ikon kütüphanesi ve emoji yok); yeni illüstrasyonlar
  ChatGPT'den gelir (AGENTS.md 11. bölüm) ya da CSS/SVG ile yapılır; değiştirilen görselin eskisi silinmez, PR birleşene kadar
  geri dönülebilir kalır; her görsel değişikliği PR'da önce/sonra gösterilir.
- **Yemek fotoğrafları:** `gorseller/yemek/` içindeki dosyalar ve `yemekfoto.js`'deki yemek adı → fotoğraf eşleşmeleri.
  Fotoğraf silinmez, yeniden adlandırılmaz, sıkıştırılmaz, kırpılmaz, üzerine filtre uygulanmaz. Görünüm değişebilir
  (boyut, oran, yerleşim) ama dosyaların kendisi ve eşleşmeler aynen kalır. Menü verisi değişince eşleşme bozulmamalı.
- JavaScript'in kullandığı `id` ve `class` adları. HTML yapısını değiştirmeden önce adı tüm `.js` dosyalarında ara (`grep -rn`).
- `.reklam` kutuları (AdSense alanları) ve `ads.txt` (reklam yerleşimi yalnızca Ek 10 kapsamında değişir).
- `.github/workflows/`, `_uygulama/`, `CNAME`, `robots.txt`, `sitemap.xml` (`_uygulama/` yalnızca Ek 7 kapsamında değişir).
- **`yedek/` ile başlayan dallar** (geri dönüş noktaları, bkz. `GERI-DONUS.md`) silinmez, üzerine yazılmaz, onlara commit
  atılmaz. Hiçbir dala `push --force` yapılmaz; geçmiş yeniden yazılmaz.
- Çalışan hiçbir özellik kaldırılmaz ya da gizlenmez. **Özel gün temaları ve önizleme sistemi** (`?tarih=…`) her değişiklikten sonra çalışır durumda kalmalı.
- Yapay zekâ asistanı (Ek 5) **yalnızca yönetici panelinde** bulunur. Herkese açık sayfalarda, Android uygulamasında
  ya da sitemap'te ona giden hiçbir giriş noktası olmaz; site sahibi açıkça istemeden kamuya açılmaz.

## 5. Güvenlik kuralları

- Yetki (yönetici, moderatör, ban) yalnızca **sunucu tarafında** verilir ve denetlenir: Firestore/Storage güvenlik kuralları,
  sunucu fonksiyonları, Firebase custom claim. Sayfadaki JavaScript'in yetki kontrolü yalnızca görünüm içindir.
- İstemcinin yazabildiği hiçbir alan (profil belgesi, ayar, liste) yetki kararını etkilemez.
- Herkese açık koda e-posta adresi, şifre, API anahtarı, token, keystore ya da yönetici kimliği yazılmaz.
- Kullanıcı girdisi sayfaya her zaman kaçışlanarak (escape) basılır.
- Güvenlik açığı bulursan düzeltmeden önce site sahibine bildir; istismar ayrıntısını herkese açık yere yazma.

## 6. İçerik kuralları

- Örnek/placeholder olarak site sahibinin adı kullanılmaz. Gerçekçi ama kurgusal içerik kullan.
- Çıkmış sorularda üniversite adı geçmez.
- Anlaşması olmayan işletme sponsorlar arasında gösterilmez.
- Arayüz metinleri Türkçe, sade ve öğrenci diline yakın. "Hoş geldiniz!", "Keşfedin", "Yolculuğunuz başlasın" gibi kalıp pazarlama cümleleri yok.

## 7. Tasarım çıtası — "yapay zekâ şablonu gibi durmasın"

Site sahibi iki tasarım turunu "hâlâ yapay zekâ yapmış gibi duruyor" diyerek reddetti. Hedef: profesyonel bir ürün ekibinin
elinden çıkmış gibi duran, kendine ait karakteri olan, sayfa düzeni güçlü bir site.
derslig.com bir referanstır, kopyalanacak bir şablon değil; ondan daha iyi bir düzen önerilebilir.
Masaüstü ve mobil düzen farklı olabilir; mobil bir uygulama gibi, masaüstü bir web sitesi gibi hissettirmeli.
**Mobil önceliklidir:** site sahibi için Android uygulaması masaüstünden daha önemli; mobil, masaüstünün küçültülmüş
hâli değil, ayrı bir ürün gibi tasarlanır (bkz. `istekler/mobil-uygulama.md`, ARAYUZ-PLANI.md Ek 7).
Sayfa sayfa yenileme planı ve her adımın görev tanımı: `ARAYUZ-PLANI.md`.

**Yapma:**
- Rastgele, her sitede görülen şablon tipi bulanık renk lekeleri; mor-mavi geçişli gradient düğmeler ve başlıklar.
  (Arka plan dokusu, ışık ve derinlik **yasak değildir**: her tema için bilinçli tasarlanmış, ölçülü atmosfer Ek 11'in
  merkezi tema sistemiyle yapılır.)
- Cam (glassmorphism) efektleri, gereksiz `backdrop-filter`.
- Her şeye aynı büyük köşe yarıçapı. Her şeyin aynı beyaz kart + gölge olduğu, birbirinin kopyası kart ızgaraları.
- Emoji ikonlar, ikon kutusu + başlık + iki satır açıklama kalıbının her yerde tekrarı.
- Anlamsız süsleme: parıltı, nabız animasyonu, dekoratif şekiller, "✨ Yeni" rozetleri.
- Toast bildirimleri ve amatör görünen açılır uyarılar.
- Gri, cansız, her yerde aynı boşluk.

**Yap:**
- Güçlü tipografik hiyerarşi: başlık, ara başlık, gövde ve ikincil metin birbirinden açıkça ayrılsın. Az sayıda yazı boyutu, tutarlı kullanım.
- Bilgi yoğunluğu: öğrenci bir bakışta bugünkü menüyü, sıradaki dersi, yaklaşan sınavı görebilmeli. Süs değil içerik ön planda.
- Hiyerarşiye göre farklılaşan bileşenler: en önemli bilgi en büyük ve en belirgin; ikincil öğeler sade liste ya da satır olabilir, her şeyin kart olması gerekmez.
- Belirteç sistemi: renk, köşe, gölge, boşluk yalnızca `kc.css` belirteçlerinden. Sabit renk yazma. Yeni belirteç gerekiyorsa `kc.css`'e ekle.
- Tutarlı boşluk ölçeği (4/8 tabanlı), hizalı ızgaralar, net kenarlar.
- Gerçek görseller: menüde yemek fotoğrafları, sitenin kendi çizimleri.
- Etkileşimler kısa ve sakin (150–250 ms), dokunma geri bildirimi belirgin ama abartısız. `prefers-reduced-motion`'a uy.
- Koyu mod ve takım temalarında da düzgün görünmeli (`tema.js`). Her değişikliği iki modda da kontrol et.
- Erişilebilirlik: metin kontrastı en az WCAG AA, dokunma hedefi en az 44 px, `:focus-visible` görünür.
- Performans: yeni yazı tipi, kütüphane ya da büyük görsel ekleme. Görseller `webp`, tembel yükleme.

## 8. Teknik kurallar

- `kc.css`, `ana.css` ya da başka bir CSS/JS dosyası değişince o dosyayı yükleyen **bütün sayfalardaki** `?v=` numarasını artır
  ve `sw.js` içindeki `SURUM` değerini bir artır. Yoksa kullanıcılar eski dosyayı görmeye devam eder.
- Web'e özel düzen `masaustu.css`'e (`html.web …`), uygulamaya özel düzen `uygulama.css`'e (`html.uyg …`).
- Konsolda hata bırakma. Değişiklikten sonra ana sayfa, ders sayfası, bir yurt sayfası, Yol Arkadaşı ve mağaza sayfasını açıp dene.
- Yerelde denemek için kök dizinde `python3 -m http.server 8000` yeterli.
- Kod yorumları ve commit mesajları Türkçe.

## 9. Çalışma ortamı

Bu depoda tercih edilen ortam, **geliştiricinin bilgisayarında VS Code + Codex eklentisi** (yerel çalışma).
Bulut ortamı yalnızca tarayıcı ve ağ gerektirmeyen işler için (kod temizliği, belge) kullanılabilir.

**Yerelde yapılması zorunlu işler:**
- Arayüz adımları (ARAYUZ-PLANI.md Adım 0–13): site yerelde açılır, gerçek tarayıcıda 390 px ve 1440 px genişlikte
  bakılır, ekran görüntüleri buradan alınır.
- Ek 2 (Üniversite Evi menüsü): unievi.firat.edu.tr erişimi Türkiye'deki bu bilgisayardan test edilir ve yurt dışı
  (GitHub Actions) erişimiyle karşılaştırılır.
- Ek 3, Ek 5, Ek 6'daki güvenlik kuralı testleri: Firebase Emulator Suite ile yerelde yapılır; canlı Firebase projesine
  test verisi yazılmaz.

**Kurulum (bir kez):**
1. Git, VS Code ve VS Code için Codex eklentisi.
2. Depoyu klonla: `git clone https://github.com/yunusemredemir051-create/kampuscep.git`
3. Siteyi aç: depo kökünde `python3 -m http.server 8000` (Windows'ta `py -m http.server 8000`) → `http://localhost:8000`
4. Android uygulaması için (Ek 7): Android Studio, bir Android emülatörü ve USB hata ayıklaması açık bir telefon.
5. Güvenlik testleri için: Node.js LTS, Java 21+, `npm i -g firebase-tools`; emulator yalnızca demo proje kimliğiyle
   çalıştırılır (`firebase emulators:start --project demo-kampuscepte`), gerçek projeye bağlanmaz.

**Yerel çalışmada dikkat edilecekler:**
- Canlı ortama yayına alma (Firebase kurallarını yayınlama, Cloudflare Worker'ı güncelleme, Firebase ayarları) ajanın
  işi değildir; PR'da tam metin ve adımlar verilir, yayına alma site sahibiyle birlikte yapılır.
- Ajan, komut çalıştırmadan ve depo dışındaki dosyalara erişmeden önce onay ister (onaylı mod açık kalır).
- Gizli anahtar, `.env` ya da kişisel dosya depoya eklenmez; `git add -A` öncesi `git status` kontrol edilir.
- `localhost` adresinde giriş ve yorum denenebilir; bu denemelerde gerçek kullanıcıların verisi değiştirilmez, silinmez.

## 10. "Sıradaki adımı yap" komutu

(Büyük bir aşamaya — tasarım dili, Android mimarisi, yönetici paneli, asistan — başlamadan önce `yedek/<kısa-ad>` dalı aç ve
`GERI-DONUS.md` tablosuna ekle.)

Site sahibi ve Hocam her seferinde yalnızca şunu yazabilir: **"Sıradaki adımı yap."** Bu durumda:

1. `ILERLEME.md`'yi oku. `[~]` (devam ediyor) bir madde varsa önce onun durumunu sor: PR birleştirildi mi, düzeltme mi
   istendi? Birleştirildiyse `[x]` yap; düzeltme istendiyse aynı PR üzerinde düzeltmeye devam et.
2. `[~]` yoksa, ilk `[ ]` maddeyi al. Başlamadan önce kısa bir Türkçe özet ver: hangi madde, ne yapacaksın, ne kadar
   sürebilir, işin sonunda hangi kararı ya da kontrolü isteyeceksin. Onay gelince başla.
3. Maddeyi ARAYUZ-PLANI.md'deki tanımına ve (varsa) `istekler/` dosyasına göre yap; PR aç. PR açarken aynı PR'da
   `ILERLEME.md`'de maddeyi `[~]` yap ve PR bağlantısını maddenin sonuna yaz.
4. Bitirdiğinde site sahibine sade bir dille söyle: neyi kontrol etmeleri gerektiği (hangi sayfa, telefonda/bilgisayarda),
   hangi kararı vermeleri gerektiği (seçenekler ve önerinle).
5. Karar gerektiren maddelerde karar verilmeden sonraki maddeye geçme; maddeyi `[!]` yap. Verilen kararı
   `ILERLEME.md`'nin "Kararlar günlüğü" bölümüne tarihiyle yaz.
6. **Aynı anda tek madde.** Kendi kendine birden fazla maddeyi art arda yapma; PR'ı kendin birleştirme.
7. Site sahibi sırayı değiştirmek isterse (örn. "önce Ek 9'u yapalım") `ILERLEME.md`'deki sırayı buna göre güncelle.
8. "Neredeyiz?" diye sorulursa `ILERLEME.md`'ye göre tamamlananları, açık olanı ve sıradaki 3 maddeyi özetle.

## 11. ChatGPT ile iş bölümü

Site sahibi ChatGPT'yi tasarım ve içerik ortağı olarak kullanır (bağlamı: `CHATGPT.md`). `ILERLEME.md`'deki her madde
kimin işi olduğunu gösteren bir etiket taşır:

- **[Codex]** — yalnızca Codex.
- **[ChatGPT → Codex]** — maddeye başlamadan önce `tasarim/brief-<madde-no>-*.md` var mı bak. **Varsa** ona göre uygula
  (brief ile AGENTS.md çelişirse AGENTS.md geçerlidir; çelişkiyi PR'da yaz). **Yoksa** site sahibine "Bu madde için önce
  ChatGPT'den brief/görsel alınması planlanmış; brief olmadan mı ilerleyeyim, bekleyeyim mi?" diye sor.
- **[Codex → ChatGPT → Codex]** — önce gereken görsel/metin listesini (ölçü, konu, üslup ve ChatGPT'ye yapıştırılacak hazır
  istem metniyle) çıkar, maddeyi `[!]` yap ve bekle; görseller `tasarim/gorseller/` altına gelince yerleştir.
- **İkinci göz:** Site sahibi bir PR'ı ChatGPT'ye inceletebilir. Gelen yorumları değerlendir; katılmadığın yerde gerekçeni yaz.

Kurallar: `tasarim/` altındaki görseller site sahibinin onayıyla gelmiş sayılır
(sıkıştırılmış kopyası siteye konur, asıl dosya `tasarim/`'de kalır). ChatGPT görseli yoksa yerine kendi illüstrasyonunu
uydurma; CSS/SVG ile sade bir yer tutucu kullan ve eksik görseli listele.
