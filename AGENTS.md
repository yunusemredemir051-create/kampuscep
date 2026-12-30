# AGENTS.md — KampüsCepte için çalışma kuralları

Deponun **tek rehberi** budur. İşleri Claude Code yapar; başka bir araç ya da geliştirici çalışırsa o da buna uyar.
(26 Aralık 2026'da `CHATGPT.md`, `GEMINI.md` ve `ILERLEME.md` buraya toplandı; eski hâlleri `yedek/final-oncesi` dalında.)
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
| `anasayfa.js`, `anasayfa.css` | Ana sayfadaki bölümlerin sırası, gizlenmesi ve "Ana sayfayı düzenle" penceresi (cihazda `kc-ana-duzen`); bilgisayarda kartları iki sütuna boşluksuz dizer. Yeni bölüm eklenince `ONCE`, `AD` ve `SEC` listelerine de yazılır |
| `altbilgi.js` | Bilgisayardaki en alt bölüm, bütün sayfalarda ortak. Bağlantı listesi site sahibinin seçimidir, bölüme özel (YBS gibi) bağlantı konmaz |
| `masaustu.css` | Yalnızca web + geniş ekran kuralları. Her kural `html.web` ile başlar |
| `uygulama.css` | Yalnızca Android uygulaması kuralları. Her kural `html.uyg` ile başlar |
| `gorseller/sayfa/`, `tasarim/sayfa/uret.py` | Ana sayfa ve bölüm sayfalarının üst görselleri (Yurtlar, Notlar, Araçlar, Takvim, ders sayfası, Sınav Koçum, Yol Arkadaşı, Rehber, boş ekran); site sahibinin çizimlerinden betikle üretilir, değişince adresteki `?v=` artırılır. Klasik temada kampüs 06.00–18.00 arası açık modda gündüz (yazı lacivert), diğer hâllerde gecedir; saatler `ana.js`deki selamla aynıdır (`tema.js` → `data-gunduz`, `arayuz.css` → `--kampus`) |
| `tema.js`, `gorseller/tema/sahne/`, `tasarim/tema/uret.py`, `tasarim/tema/sehir.py` | 14 takım temasında karşılama kartı ve sayfa arkası o takımın şehridir: site sahibinin çizimlerinden `sehir.py` üretir, değişince `tema.js` içindeki `SV` artırılır; `uret.py`nin kumaşı küçük kartlarda kalır. Koyu mod ve takım temaları (aynı belirteçleri değiştirir). Her temanın sahnesi `uret.py` ile çizilir: `<id>.webp` karşılama kartı, `-t` aynası (Arapça), `-k`/`-a` sayfa arkası (koyu/açık), `-s` tema düğmesi. Betik her görselin sol kenar rengini yazar; değişirse `tema.js` içindeki `SOL` tablosu da güncellenir ve `?v=` artırılır. Yalnızca seçilen temanın görseli iner. Karşılama yazısının arkasında beyaza karşıtlık en az 4,5 olmalıdır |
| `veri.js` | Menüler, yurtlar, dersler, takvim — **içerik verisi** |
| `ders.html`, `dersler.html` | Ders listesi ve ders sayfası: üstte dersin kitabı ve ilerleme, altında "İçindekiler". Her ünite tek satırdır, dokununca açılır (okuma, test, puan, PDF, indirme sayısı); aynı anda bir satır açık durur. Puan ve indirme sayısı yalnızca satır açılınca okunur. `data-ck` kimlikleri değiştirilmez, eski puanlar onlara bağlıdır |
| `kitap.js`, `gorseller/kitap/`, `tasarim/kitap/uret.py` | Derslerin kitap kapakları. Rengi ve simgesi `kitap.js`'deki `KAPAK` tablosundadır; `KC_KITAP.ciz(yol, ad, pay)` çizer, `pay` kırmızı şeridin boyudur (biten ünite oranı). Bez ve ahşap dokusunu `uret.py` üretir |
| `koc.html`, `koc/` | Sınav Koçum |
| `magaza.html`, `sponsorlar.js`, `sponsor/`, `reklam/` | Sponsor mağazaları ve sponsorluk tanıtım sayfaları |
| `yol-arkadasi/` | Taksi paylaşımı (Firebase girişli) |
| `viral/` | VİRAL: sınıfta telefonla oynanan canlı oyun (sitede bağlantısı yok, sitemap'te yok). `index.html` oyuncunun telefonu, `ekran/` tahtadaki ekran, `sunucu/` yöneten kişinin telefonu; `oyun.js` kurallar ve puanlama. Kendi `viral.css`'ini kullanır |
| `gorseller/temsili/`, `tasarim/temsili-yemek/` | Fotoğrafı olmayan yemeklerde görünen temsili görseller (büyük + `k/` küçük) ve onları çizen stüdyo. Hangi yemekte hangisinin görüneceği `yemekfoto.js` içindeki `TEMSILI` listesindedir. Yemek `FOTOLAR` tablosuna girince temsili görsel kendiliğinden kalkar, silinmesi gerekmez |
| `ahmet-kabakli/`, `firat/`, `harput/` … | Yurtlara özel kısa menü sayfaları (WhatsApp grupları için) |
| `yurt.css`, `yurt.js`, `yurt-ortak.css`, `yurt-ortak.js`, `gorseller/manzara/`, `gorseller/yurtlar/gece/` | Yurt fotoğrafı ana sayfada gösterilmez, yalnızca yurt linkinde ve Yurtlar bölümündeki yurdun sayfasında (site sahibinin kararı, 27 Aralık 2026); yurt linkinde bütün öğün telefonda tek ekrana sığmalıdır. Menü tek sütun listedir (`yemekfoto.js`, `liste`): "veya" yazılmaz, yemek seçme ve öğün toplamı yoktur; gün seçimi hep görünen gün şerididir, yemek arama hep açık bir alandır, "Yurt hakkında" tek satır durur ve dokununca açılır, bina telefonda ortada göl kıyısına oturur, ana sayfa afişi küçültülmez, binanın ve gün düğmelerinin üstüne kar konmaz, telefonda yurt linkinin üst çubuğu yoktur (düğmeleri sayfanın sonundadır). Yurt sayfalarının ortak görünümü ve kodu (sayfadaki `data-yurt` kimliğini okur; yedi yurt sayfası da kullanır). `-ortak` dosyaları ana sayfadaki "Yurt menüsü" kartıyla paylaşılır: günün saatine göre manzara, öğün durumu, yemek arama, sevdiklerim. Deneme: `?saat=18.40&gun=2026-12-29`. Gece görseli olan yurtlar `yurt-ortak.js` içindeki `GECE` listesindedir; gece görselleri gündüz görselinden `tasarim/yurt-gece/uret.py` ile üretilir (Ahmet Kabaklı'nınki elle hazırlandı, betik ona dokunmaz) |
| `notlar/iibf/` | YBS dışındaki İktisadi ve İdari Bilimler dersleri (Genel Muhasebe, Hukuka Giriş, İktisada Giriş). Liste `notlar.js` içindeki `IIBF` dizisidir; dizideki 4. alan yalnızca aramada kullanılır, ekranda gösterilmez. `ders.json` içinde `tam` notun tek PDF'i, çıkmış sınavda `gorsel` küçük resim, `pdf` sınavın kendisidir. YBS derslerini site sahibi ayrı yönetir |
| `notlar/muhendislik/` | Mühendislik Fakültesi dersleri (Matematik I–II, Lineer Cebir, Diferansiyel Denklemler, Fizik I–II, Genel Kimya, Termodinamik, Algoritma ve Programlama, Ayrık Matematik, Olasılık ve İstatistik). Yapısı `notlar/iibf/` ile aynıdır; liste `notlar.js` içindeki `MUH` dizisidir. Çıkmış sınavlarda okunamayan ya da emin olunmayan yerler PDF'in kendisinde "Cevap doğrulanacak" diye yazar |
| `notlar/saglik/` | Sağlık Bilimleri Fakültesi dersleri (Fizyoloji, Tıbbi Biyoloji ve Genetik). Yapısı `notlar/iibf/` ile aynıdır; liste `notlar.js` içindeki `SAGLIK` dizisidir. Fotoğrafta okunamayan yerler `[…]` ile, emin olunmayan cevaplar "Cevap doğrulanacak" diye gösterilir |
| `notlar/**/unite-N.html` | Ünite özet sayfaları (SEO / AdSense) |
| `yorum.js` | Yorumlar, menü puanları ve beğeniler (Firestore) |
| `skor.js`, `workers/kc-skor.js` | Ana sayfadaki maç skorları. `skor.js` sayfada gösterir; `workers/kc-skor.js` Cloudflare Worker'ın kopyasıdır (API-Football'dan veri çeker, anahtar Cloudflare gizli değişkeninde). Worker depodan otomatik yüklenmez, Cloudflare panelinden elle yayınlanır |
| `ayarlar.js`, `program.js`, `vize.js` | Ayarlar (bölüm/sınıf), ders ve vize programı |
| `ses.js`, `bildirim.js`, `duyuru.js` | Ses efektleri (hepsi kodla üretilir, kayıt yok), tek bildirim çubuğu (`kcBildirim(mesaj, tur, {dugme, tikla})`), duyurular |
| `ders-adi.js`, `sayfa.css` | Ders programındaki kısaltmaların açık adları; bilgi sayfalarının (İletişim, Gizlilik, Hakkımızda…) ortak düzeni |
| `ozelgun.js`, `gorseller/ozel/`, `tasarim/ozel/uret.py`, `vakitler.json` | Gün görselleri site sahibinin çizimlerinden `uret.py` ile üretilir (`<gün>.webp` bilgisayar, `<gün>-t.webp` telefon; yalnızca o günün görseli iner); değişince `ozelgun.js` içindeki `GV` sayısı artırılır. Kart rengi (`h`) görselin kendi renginden seçilir, yazının arkasında karşıtlık en az 4,5 olmalıdır. Anma günlerinde (`ozel-anma`) ses, süs, sayaç etiketi ve ana sayfadaki oyun kartı yoktur. Özel gün temaları (`?tarih=YYYY-AA-GG` önizleme, `?tarih=kapat` çıkış), özel gün görselleri, Ramazan sayaçları için namaz vakitleri. Bkz. ARAYUZ-PLANI.md Ek 8 |
| `.github/scripts/unievi_guncelle.py`, `.github/workflows/unievi.yml` | Üniversite Evi menüsünü otomatik okuma. unievi.firat.edu.tr yurt dışını engellediği için site sahibinin bilgisayarındaki self-hosted runner'da (`runs-on: [self-hosted, Windows, turkiye]`) çalışır. **Başka hiçbir iş akışı self-hosted runner kullanmaz; `pull_request` ile tetiklenen iş akışlarında asla kullanılmaz** (depo herkese açık). Testleri `.github/scripts/test/` |
| `istekler/` | Site sahibinin isteklerinin kendi yazdığı tam metinleri. İlgili göreve başlamadan önce okunur |
| `arayuz.css` | Ortak arayüz parçaları (başlık, kart, liste, bölmeli seçim, düğme, alan). Yeni ekran bunlarla kurulur; yeni renk/gölge uydurulmaz |
| `secim.js` | Yurt, bölüm, sınıf seçimi ve onay pencereleri (`KC_SECIM`); tarayıcının select/prompt/confirm kutuları yerine kullanılır |
| `notlar.css`, `okuyucu.js`, `not-istek.js`, `kitaplik/pdf-…/` | Notlar bölümünün ortak stilleri · site içi PDF okuyucu (gece okuma, yer imi, kaldığın sayfa; ders sayfasında `#oku-3`, `#oku-tam`, `#oku-c-<id>`) · istek, hata ve kaldırma penceresi (sunucusuz, hazır e-posta açar) · Mozilla pdf.js (Apache-2.0, değiştirilmeden). Okuyucu ve kitaplık yalnızca not açılınca iner, `sw.js` listelerine **eklenmez** |
| `calisma.js`, `ders-calisma.js` | Çalışma ilerlemesi ve final planı (Notlar sayfası) · ders sayfasındaki Test sekmesi, bilgi kartları (`#kart`), yanlış yapılan sorular (`#yanlis`), "İnternetsiz oku" (`kc-indir-1` kutusu; `sw.js` bunu silmez). Hepsi cihazda tutulur; `okuyucu.js` sürümü değişince `ders-calisma.js`'deki `OKUYUCU` listesi de değişir |
| `notlar/arama.json`, `notlar/arama_uret.py` | Notların içinde arama. Not eklenince ya da değişince `python notlar/arama_uret.py` ile yeniden üretilir, elle yazılmaz; yalnızca aramaya dokununca iner |
| `not-gonder.js`, `workers/kc-not/` | "Not gönder" penceresi ve sunucusu (dosya denetimi, günlük sınır, 30 günlük gizli inceleme bağlantısı). Notlar kendiliğinden yayınlanmaz. `SUNUCU` boşken düğme hazır e-posta açar. Kurulum `workers/kc-not/KURULUM.md`; bildirim `posta.gs` (Google Apps Script), çünkü alan adının DNS'i Cloudflare'de değildir. Test: `node workers/kc-not/test.mjs` |
| `notlar/dizin.json`, `notlar/dizin_uret.py`, `notlar/**/kapak.webp` | Kartlardaki sayfa sayısı ve güncelleme tarihi. Not eklenip commit edildikten sonra `python notlar/dizin_uret.py` ile yeniden üretilir, elle yazılmaz. `kapak.webp` bütün notun ilk sayfasıdır |
| `notlar.js`, `menu-gun.js`, `takvim-izgara.js` | Notlar sayfası: kaldığın yer, Derslerim rafı, bütün dersler (fakülte fakülte açılır) ve arama; notu olmayan ders gösterilmez · gelecek günlerin menüsü · takvim |
| `araclar.js`, `araclar-ek.js`, `araclar.css`, `pdf-yap.js` | Araçlar: liste, arama, en çok kullanılanlar ve beş temel araç · araç açılınca inen diğer araçlar (ders programı, plan, PDF, kaynakça, karekod, bütçe, masraf, hatırlatıcı, birim) · görünüm · fotoğraftan PDF (`not-gonder.js` de kullanır). Bilgiler yalnızca cihazda (`kc-araclar`, `kc-pomo`, `kc-metin`), PDF ve fotoğraf hiçbir yere gönderilmez. Yeni araç `AD` ve `GRUP` listelerine yazılır, `KC_ARACLAR.ekle` ile tanımlanır; dosyalar `sw.js`'deki `TEMEL` listesinde olduğu için internetsiz açılır. Final planı Notlar ile ortaktır (`kc-final`) |
| `testler/kod-test.mjs`, `firebase/test/` | Kullanıcı metninde kod çalışmadığının testi (`node testler/kod-test.mjs`) ve Firestore kural testleri (emülatörde, `npm test`) |
| `dil.js`, `dil-ek.js`, `dil/`, `tasarim/dil/uret.mjs`, `testler/ceviri.test.mjs` | Tek çeviri sistemi. `dil-ek.js` kaynaktır, siteye inmez; `node tasarim/dil/uret.mjs` ondan `dil/en.js`, `ku.js`, `ar.js` dosyalarını üretir (elle yazılmaz) ve telefona yalnızca seçilen dilinki iner. Yeni metin dört dilde birlikte `dil-ek.js`'e eklenir, betik çalıştırılır, `dil.js` içindeki `EK_V` ve sayfalardaki `dil.js?v=` artırılır; yayından önce `node testler/ceviri.test.mjs` "temiz" vermelidir |
| Açılış sırası (`index.html`) | Menüyü çizen dosyalar (`veri.js`, `ana.js`, `yemekfoto.js`, `yurt-ortak.js`, `anasayfa.js`…) hemen, kalan hepsi `defer` ile iner; `hava.js` sayfa açıldıktan sonra gelir. `ana-bekle` ve `og-bekle` sınıfları içerik zıplamasın diye alt bölümleri en çok 4 ve 1,5 saniye bekletir. Yeni betik eklenince `defer` yazılır. Sayfada küçük kopya kullanılır: `gorseller/haberler/k/` (haber betiği üretir), `gorseller/oyun/mini/` (`tasarim/oyun/uret.py`) |
| `rehber/` | Öğrenci Rehberi; `haber_uret.py` üretir, elle düzenlenmez |
| `oyunlar/` | Oyunlar bölümü. `ortak.js` ortak kabuk (başlangıç, duraklatma, sonuç, rekor, geri tuşu), her oyun kendi klasöründe `oyun.js`; soru ve kelimeler `oyunlar/veri/`. İnternetsiz çalışması için dosyalar `sw.js`'deki `OYUN` listesinde; yeni dosya eklenince oraya da yazılır. Kişisel rekorlar cihazda (`kc-oyunlar`); geçmiş oyunların listesi ve grafiği gösterilmez (site sahibinin kararı, 28 Aralık 2026) |
| `oyunlar/kapi.js` | Bütün oyunların **tek Google giriş kapısı**: giriş yalnızca Oyunlar sayfasında, bir kez istenir; hiçbir oyun kendisi sormaz. Girişsiz biri oyun ya da oda bağlantısı açarsa `/oyunlar/?don=…` adresine gelir, girince oraya döner. Tek istisna Vampir Köylü'dür (site sahibinin kararı, 30 Aralık 2026): oyuncu giriş yapmaz, yalnızca odayı kuran yapar; giriş ekranında ona giden bağlantı bu yüzden durur. Sitenin başka yerinde giriş yapmış olan kapıyı görmez, girmiş olan internetsiz de oynar. `ortak.js`'den önce, `acik.js`'den sonra yüklenir; yeni oyunun sayfasına da eklenir. Yalnızca ekrandır, yetkiyi sunucu denetler. Tarayıcı testlerinde `localStorage` `kc-oyun-giris`=1 girmiş sayılır |
| `oyunlar/vitrin.js`, `gorseller/oyun/`, `tasarim/oyun/uret.py` | Oyunlar sayfasının dönen 3 boyutlu vitrini (kartları alttaki `.og-l` listesinden kurar; zayıf telefonda ve hareket azaltmada düz kaydırma, deneme: `?duz`) · kapaklar, oyun zeminleri, Hafıza nesneleri ve 2048 dokuları, site sahibinin çizimlerinden betikle üretilir. Her oyunun dünyası `<html data-oyun="…">` ile seçilir, renkleri `oyunlar.css` sonundadır ve site temasından etkilenmez. Hafıza'da nesne sayısı tam 20 kalmalıdır (`kurallar.js`, `HCESIT`). |
| `oyunlar/bolumler.js`, `oyunlar/bolum-ekran.js`, `oyunlar/refleks/bolum.js`, `oyunlar/veri/bolum-*.json`, `tasarim/oyun/bolum/` | Altı oyunun 1100 bölümü ve Elmas Yılan'ın 150 bölümü. `bolumler.js` kurallar ve yıldız hesabı, `bolum-ekran.js` giriş sekmesi, harita ve bölüm sonu; oyun `KC_OYUN.kur({ bolum: { gorev, basla } })` verir, bitince `oyun.bolumBitir(…)` çağırır. Yıldızlar yalnızca cihazda (`kc-bolum`); bölümler "En iyi 10" tablosuna ve altına yazılmaz. `bolum-*.json` elle yazılmaz, `tasarim/oyun/bolum/*.mjs` üretir (sorular `sorular-*.txt`, kelimeler `kelimeler.txt`); değişince `bolum-ekran.js` içindeki `.json?v=` artırılır. Bir bölümün yayından sonra değişmesi oyuncuların yıldızını etkilemez ama sırası değişmez. Test: `node testler/bolum-test.mjs` (her bölüm bitirilebiliyor mu) |
| `oyunlar/karsi.js`, `oyunlar/karsi-ekran.js`, `workers/kc-oyun/duello.js` | Karşılıklı oyun: arkadaşınla kodla (`/oyunlar/<oyun>/?oda=KOD`), rastgele rakip, rakip yoksa bot. `karsi.js` altı oyunun hakemidir; aynı dosya sunucuda gerçek rakiple, sayfada bota karşı çalışır, puanı ve sonucu yalnızca o verir. Oyuncuya görmemesi gereken bilgi (kapalı kart, kelime yeri, doğru cevap) gönderilmez. `duello.js` odaları tutar: kopan oyuncunun yeri 60 saniye saklanır, maç 5 saniyede bir yedeklenir. Karşılıklı maçlar "En iyi 10" tablosuna ve altına yazılmaz. Yeni oyun `karsi.js`'deki `AYAR` ve `OY` tablolarına eklenir, sayfası `KC_OYUN.kur({ karsi })` verir. Test: `node testler/karsi-test.mjs`, `node workers/kc-oyun/test-duello.mjs` (GitHub'da `test-oda.mjs` ikisini de çalıştırır); Cloudflare aracı olmayan bilgisayarda sunucu `node workers/kc-oyun/taklit.mjs` ile açılır |
| `oyunlar/yilan/` | **Yılan** (sade): canlıdaki kareli oyun. Site sahibinin kararıyla (29 Aralık 2026) kalır; Elmas Yılan ondan ayrı bir oyundur. Kuralı `oyunlar/kurallar.js`'dedir, adresi, rekorları ve "En iyi 10" tablosu (`yilan`) canlıdakiyle aynıdır, değiştirilmez. Bölümü ve karşılıklı oyunu yoktur. İki yılan aynı müzik ve sesleri kullanır (`oyunlar/ses/yilan*.ses`). Kapağı değişince `ortak.js` içindeki `KV` sayısı, `oyunlar.css` ve `oyunlar/index.html` birlikte artırılır |
| `oyunlar/elmas-yilan/`, `gorseller/oyun/yilan/`, `oyunlar/veri/bolum-yilan.json`, `tasarim/oyun/yilan.py`, `tasarim/oyun/bolum/yilan.mjs` | **Elmas Yılan** (`elmas-yilan`): bölümlü, mağazalı, gelişmiş yılan. `cekirdek.js` kural (sayfada ve sunucuda aynı dosya; saniyede 60 sabit adım, kendi sinüs tablosu), `sahne.js` WebGL görüntü ve 24 yılanın iz/ışık/ölüm efekti (`YL` tablosu), `oyun.js` dokunma, akış ve ortak alan ekranı, `dukkan.js` mağaza. **Yalnızca yatay**: dik tutulan telefonda ekran `html.yl-dik` ile yan çevrilir (deneme `?dik`). İki yılanın girişi oyun menüsüdür (`kur({ menu: true })`, `.oy-mn`): tam ekran sahne, tek büyük Oyna düğmesi, kısa yollar; hedef, yıldız, tablo ve anlatım kendi sayfasında durur, menüye eklenmez (site sahibi sade istiyor). Hareket kuralı değişirse eski kayıtlar başka sonuç verir: bölümler `yilan.mjs` ile yeniden üretilir, sunucu da yayınlanır, tablo adı da değiştirilir. **Elmas** parayla satılmaz; hesabı `workers/kc-oyun/index.js` (`POST /yilan`) tutar, sayfa yalnızca oyun kaydını yollar. Altı güç vardır (`dukkan.js` `GUC`, yılanın sıra numarası % 6): her sınıfta aynı altısı bulunur, pahalı yılan daha güçlü değildir; güç kayda `g` olarak yazılır, sunucu yılanın hesapta olduğunu denetler (`ylGuc`). Ortak alanda güç yoktur. Bölümde hep aynı kural: tabakları topla, yuvaya gir; üç yıldız yuva, üç elmas, süre. Işıklı kapılardan giren aynı renkteki kapıdan çıkar. Kapı, mantar, kapan, yuva, hız taşı ve güç küreleri `ek.webp`'dir; site sahibinin 10 çiziminden `tasarim/oyun/yilan-nesne.py` üretir. Ortak alan (2–8 kişi) `karsi.js` içindeki `OY.yilan`dır. Testler: `node testler/yilan-test.mjs` (150 bölüm), `node workers/kc-oyun/test-yilan.mjs` (elmas, hile) |
| `oyunlar/kurallar.js`, `oyunlar/tablo.js`, `oyunlar/hesap.js`, `workers/kc-oyun/` | "En iyi 10" tablosu. Sayfa puan değil hamle gönderir; Cloudflare Worker (`workers/kc-oyun`) oyunu `kurallar.js` ile baştan oynatıp puanı kendisi hesaplar. `kurallar.js`, `sorular.json` ya da `kelimeler.json` değişince sunucu da yeniden yayınlanmalıdır. Sunucuyu site sahibi yayınlar. Test: `workers/kc-oyun/test.mjs`. Kötüye kullanım testi: `workers/kc-oyun/test-kotu.mjs`. Yönetici, Firebase hesabındaki yetki kaydıyla (`admin`) tanınır: `firebase/yonetici/OKU.md` |
| `oyunlar/yalancilar-kahvesi/`, `workers/kc-oyun/masa.js` | Hayvanlarla oynanan 3 boyutlu blöf oyunu, **yalnızca yatay**. `kural.js` hem sayfada (bota karşı) hem sunucuda (çevrim içi masa) çalışır; kartları, patlayan kabloyu, altını ve 5 saniyelik mesaj kuralını sunucu belirler; mesajlar her yerde `textContent` ile basılır, altın satılmaz ve paraya çevrilmez; başkasının eli ve patlayan kablo hiçbir zaman gönderilmez. On iki karakter vardır: altı hayvanın erkek ve kadın hâli (`kural.js` içinde `ERKEK`, `KADIN`, `TUR`); aynı masada her hayvandan yalnızca bir kişi oturur. Yeni karakter eklenince `workers/kc-oyun/index.js` içindeki `KAR` listesine de yazılır. `sahne.js` çizim, bakış, jestler ve bomba sahnesi, `karakter.js` hareket, yüz, kürk ve lekeler, `etki.js` patlama ile mekândaki hareketler, `esya.js` domates/yumurta/gül, `ses3.js` ses, `oyun.js` arayüz, bağlantı ve yatay ekran. Kart görselleri `m/kart-*.webp` site sahibinindir, izinsiz değiştirilmez. Sözler `tasarim/3b/oyun/replikler.txt` (çevirisi `replik-ceviri.txt`), değişince `python3 tasarim/3b/oyun/sozler.py`. Konuşma dosyaları `ses/<karakter>-<durum>-<sıra>.mp3`, listesi `ses/liste.json`; oyun sırasında ses üretilmez, yeni ses üretmek kredi harcar, önce site sahibine sorulur `konus.js` kimin ne zaman ne diyeceği (her sözün şartı `replikler.txt`'in 4. sütununda; karşılıklı konuşmalar `tasarim/3b/oyun/diyalog.txt`'te laf ve cevabı birlikte yazılır, cevap hiçbir zaman rastgele seçilmez), `profil.js` günlük ödül, fotoğraf ve avatar ekranları, `biyografi.js` karakterlerin hikâyesi (çevirileri `dil-ek.js`'te), `kedi.js` kedi. Günlük ödülün gününü ve bütün altın hesabını sunucu yapar; profil fotoğrafı yalnızca 256×256 JPEG olarak kabul edilir ve ek bilgileri sunucuda da silinir. Konuşma testi: `node testler/yalancilar-soz-test.mjs 1000`; ödül ve fotoğraf testi: `node workers/kc-oyun/test-gunluk.mjs`. Sahne `mekan.js` (salon, kar), `masa.js` (çuha, hasar, çay), `arka.js` (müşteriler, garson), `etki.js` (patlama) parçalarından oluşur; yeni efekt eklenince `Sahne.isin()` ile maçtan önce derlendiği denetlenir. Girişsiz oyuncu tarayıcıdaki gizli anahtarla tanınır (`profil` tablosu, anahtarın yalnızca özeti tutulur). Motor testi: `node testler/yalancilar-test.mjs 1000`. Bekleme odası (bot ekleme, hazır, sahiplik geçişi, kopma, aynı anda çok oda): `node workers/kc-oyun/test-oda.mjs 22`. Oyunda çıkan hatalar kişisel bilgi olmadan sunucuda birikir (`hata` tablosu), yalnızca yönetici "En iyi 10" tablosunun altından görür. Salondaki müşterilerin konuşmaları `ses/salon-*.mp3` (`tasarim/3b/oyun/salon-ses.py`), grafik düzeyi Otomatik/Düşük/Orta/Yüksek (`Sahne.duzey`). Kapak ve açılış görseli site sahibinindir: asılları `tasarim/oyun/yalancilar-kahvesi-*.webp`, açılışta `m/acilis.webp` görünür. **Yüksek ve Orta aynı gerçekçi sahnedir** (`mekan-tam.js`: gerçek salon, gölge, katmanlı kürk); Orta'da çözünürlük, gölge sıklığı, kaplama boyu ve kürk katmanı azdır. Düşük yalnızca kasan telefonlar içindir: kafe önceden çizilmiş görüntü (`mekan.js`, `m/kafe/`), hafif karakterler `m/h/` (`hafif.js`). Site sahibi gerçekçi görüntüyü istiyor; Yüksek/Orta'nın görünümü izinsiz sadeleştirilmez. Otomatikte düzey yükleme ekranının ardında gerçek sahne ölçülerek seçilir (`olc`), maç içinde yalnızca çözünürlük, gölge ve kürk kademeleri değişir (`KADEME`), Düşük'e geçiş maç bitince yapılır. Modellerin seyreltilmesi `tasarim/3b/oyun/hafif/sade.mjs` ve `mek.mjs`; özgün modeller `aef55796` commit'indedir. Hedef: iyi telefonda 60, zayıfta en az 30 kare; ölçmek için adrese `?olcum=1` eklenir (`olcum.js`). `mik.js` masadaki oyuncuların sesli konuşması: yalnızca biri mikrofonunu açınca iner, ses telefondan telefona gider, ağ izin vermezse Cloudflare aracısından (TURN; gizli değişkenler `TURN_ID` ve `TURN_ANAHTAR`, yoksa kapalı; ay ve kişi sınırı `index.js` içinde `AKTAR_AY`, `AKTAR_GUN`) geçer, sunucu yalnızca tanıştırır, kaydedilmez; testi `node workers/kc-oyun/test-mik.mjs`. Mikrofonu oyun kendiliğinden kapatmaz (kare hızı düştü diye de); yalnızca maçtan çıkınca, uygulama arkaya atılınca, arama gelince ya da izin kaldırılınca kapanır ve kendiliğinden açılmaz. Hız ayarı (`Sahne.otoKalite`, `KADEME`) grafik elle seçilse de çalışır: önce çözünürlük, sonra gölge, en son kürk; testi `node testler/yalancilar-hiz-test.mjs`. Hareketli karelerde yeni nesne üretilmez (`Math.hypot` yerine `hyp`), aynı malzemeli parçalar `tp()` ile topluca çizilir. Oyun adı sınırsız değişir. Modeller, kaplamalar ve sesler `?v=` ile çağrılır ve telefonda `kc-uc-1` kutusunda saklanır (`sw.js`); dosya değişince sayısı mutlaka artırılır. Ekran düzeni: menü dışındaki her ekran `pano()` kalıbıyla açılır, 640×300'de bile kaydırma olmaz, ölçüler `@container yk` ile alınır (`@media` değil: dik tutulan telefonda ekran CSS ile yan çevrilir). Sahneyi yeniden kuran tek yer `sahneYenile()`dir ve maç sırasında grafik için çağrılmaz; `Sahne.bitir()` olay bağlantılarını önce koparır, yoksa ekran sürekli kararır. Kararma, yön, müzik ve yerleşim testi: `node testler/yalancilar-ekran.test.mjs [1-6]`. Uygulamada yön `@capacitor/screen-orientation` ile yalnızca bu oyunda kilitlenir. |
| `oyunlar/vampir-koylu/`, `workers/kc-oyun/vampir-kural.js`, `workers/kc-oyun/vampir.js`, `tasarim/oyun/vampir.py` | Vampir Köylü: 5–60 kişi, sınıfta telefonlarla. Üç sayfa: oyuncu (`/oyunlar/vampir-koylu/?oda=KOD`, **giriş istemez**, `kapi.js` yüklemez), hakem (`hakem/`, odayı kurmak için Google girişi ister, sunucu denetler) ve tahta (`tahta/?oda=KOD`, projeksiyon). **Gizlilik kuralı:** rol yalnızca oyuncunun kendisine ve hakeme gönderilir; vampirler birbirini gece görür; tahtaya ve başka telefona rol hiçbir biçimde gitmez, elenenin ve oyun bitenin rolü de gitmez. Neyin kime gideceği `vampir-kural.js` içindeki `gorOyuncu`, `gorTahta`, `gorHakem` işlevlerindedir; yeni alan eklenince test yeniden çalıştırılır. Gece ekranı bütün rollerde aynıdır (köylü de isim seçer). Doktor aynı kişiyi iki gece üst üste koruyamaz. Hakem koparsa oyun durur; telefonu kapanan aynı role döner; hakemin eklediği deneme oyuncularıyla tek başına denenebilir. `koy.js` ortak sahne ve bağlantı (dik telefonda `gece-t` ve `sabah-t`, geniş ekranda `gece` ve `sabah`; ikisi de aynı meydandır, birlikte değişir), `ses.js` ses (tahta açıkken ses ondan çıkar): 5 müzik ve 4 doğa sesi `ses/*.ses` (8 baytlık işaret + mp3; indirme yöneticileri mp3'ü yakalayıp sayfaya boş cevap verdiği için), kısa efektler kodla üretilir; müzik yalnızca açıkken ve sırası gelince iner, `kc-uc-1` kutusunda saklanır. Dosyaları `tasarim/oyun/vampir-ses.py` hazırlar (döngü noktalarını `ses.js`'deki `DONGU` satırına yazar; asıl kayıtlar `tasarim/oyun/vampir-ses/`, yeniden üretmek kredi harcar); değişince `ses.js`'deki `V` artırılır. Odalar `Koy` adlı ayrı sunucu parçasındadır. Oyun internet ister, `sw.js` listesinde yalnızca kapağı vardır. Test: `node workers/kc-oyun/test-vampir.mjs kural`, `… oda` |
| `oyunlar/muzik.js`, `oyunlar/ses/`, `tasarim/oyun/oyun-ses.py` | İki Yılan, 2048, Hafıza, Kelime Avı, Refleks, Bilgi ve Sudoku'nun müziği ile kayıtlı kısa sesleri. Oyunlar `K.ses("yedek", "efekt", hız)` der: kayıt inmediyse koddaki yedek ses çalar. Müzik (`kc-oyun-muzik`) ve efekt (`kc-ses`) ayrı ayrı kapanır; müzik yalnızca açıkken ve oyun başlayınca iner, duraklatınca durur, Refleks'in dinleme aşamasında ve anma günlerinde çalmaz. `.ses` dosyalarını `oyun-ses.py` hazırlar ve döngü noktalarını `muzik.js`'deki `DONGU` satırına yazar; asıl kayıtlar `tasarim/oyun/oyun-ses/`, yeniden üretmek kredi harcar. Dosya değişince `muzik.js`'deki `V` artırılır. `sw.js` listesine yalnızca `muzik.js` yazılır, sesler `kc-uc-1` kutusunda saklanır |
| `oyunlar/kampus-kosusu/` (yayında değil) | 25 Aralık 2026: site sahibi bu oyunu yayına almadı, klasör siteden çıkarıldı. Son hâli d299f79c commit'inde; geri almak için `git checkout d299f79c -- oyunlar/kampus-kosusu` ve Oyunlar sayfasına kartı eklenir. 3 boyutlu koşu. Kurallar `oyunlar/kurallar.js` (`kosu`), saniyede 60 sabit adım; sunucu hareketleri baştan oynatır. Yol değişirse `node testler/kosu-test.mjs 80` ile geçilebilirliği denenir |
| `oyunlar/uc/three.js`, `tasarim/3b/oyun/` | İki oyunun ortak 3D kitaplığı ve model kaynakları (CC0 beden ağı + özgün betikler). 3D dosyalar yalnızca oyun açılınca iner; `sw.js`'deki `OYUN` listesine **eklenmez** |
| `haberler/`, `haber.js`, `haber.css`, `haber-sayac.js`, `haber-populer.js` | Haberler bölümü (haber sayfaları, okunma sayacı, en çok okunanlar). Yeni haber, var olan bir haber sayfası örnek alınarak eklenir; sitemap'e de yazılır |
| `kc-firebase.js`, `kc-oturum.js` | Firebase'i açan tek ortak dosya: App Check **her zaman** `getAuth`'tan önce başlar, sayfalar kendi `initializeApp`/`getAuth` satırını yazmaz. `kc-oturum.js` yalnızca hesap gerçekten geçersizse (silinmiş, kapatılmış, jetonu geri alınmış) oturumun silinmesine izin verir; App Check ya da ağ hatası oturumu silmez. Oyunlar ayrıca sunucudan 90 günlük oyun oturumu alır (`/oturum`, `/cikis`; sunucuda yalnızca özeti durur). Testi: `testler/giris-test.mjs` |
| `hesap-silme/`, `iletisim.html`, `kullanim-kosullari.html` | Hesap ve veri silme (Google Play şartı), iletişim, kullanım koşulları |
| `ACIL-DURUM.md`, `oyunlar/acik.js` | Bir hizmet durunca ya da sınır dolunca yapılacaklar ve ziyaretçi hesabı · oyunları tek satırla kapatma ayarı (`?v=` eklenmez). Dayanıklılık testi: `node testler/dayaniklilik.test.mjs` (1–5 ile tek bölüm) |
| `GERI-DONUS.md` | Geri dönüş noktaları (`yedek/` dalları) ve değişiklikleri geri alma yolları |
| `tasarim/` | Üretim kaynakları: 3B modeller, logo, sözler, onaylı tasarım görselleri. Site bunları yüklemez, silinmez |
| `GUVENLIK-RAPORU.md`, `ACIL-DURUM.md`, `KARARLAR.md`, `ARAYUZ-PLANI.md` | Güvenlik denetimi ve maddelerin durumu · bir hizmet durursa yapılacaklar · verilmiş kararların günlüğü · eski arayüz planı (Ek'lerin tanımı) |
| `testler/`, `.github/workflows/denetim.yml` | Otomatik testler. Her PR'da GitHub'ın sunucusunda çalışır (bkz. 10. bölüm) |
| `sw.js` | Service worker (önbellek). `SURUM` sabiti var. Sayfa 1 saniyede, menü (`veri.js`) 0,8 saniyede gelmezse telefondaki son kopya gösterilir; ardından yeni menü inerse `bildirim.js` "Menü güncellendi" der |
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
  site sahibinin onayıyla `tasarim/gorseller/`'den gelir ya da CSS/SVG ile yapılır; değiştirilen görselin eskisi silinmez, PR birleşene kadar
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

- İşler Claude Code ile, bulut oturumunda ya da site sahibinin bilgisayarında yapılır. Tarayıcı denemeleri Playwright ile, telefon (390 × 844) ve
  masaüstü (1440 px) boyutunda yapılır. Yerelde site: depo kökünde `python3 -m http.server 8000`.
- Üniversite Evi menüsü yalnızca Türkiye'den açılır; onu site sahibinin bilgisayarındaki runner okur (`unievi.yml`). Başka hiçbir iş o runner'da çalışmaz.
- Firestore kuralları yalnızca Emulator'da denenir (`firebase/test`, Java 21, `demo-kampuscepte`). Canlı Firebase'e deneme verisi yazılmaz.
- **Yayına alma:** `main`'e birleştirmeyi site sahibi onaylar. Birleşince site ve `kc-oyun` sunucusu kendiliğinden yayına girer; `_uygulama/` değiştiyse
  Android derlemesi de çalışır. Firebase kurallarını site sahibi konsoldan yayınlar: **önce sayfa canlıya çıkar (yaklaşık 10 dakika), sonra kurallar.**
- Gizli anahtar, şifre, `.env`, keystore depoya eklenmez. `git add -A` öncesi `git status` bakılır.
- Yeni dosya türü: site dosyası mı, üretim dosyası mı? Üretim ve deneme dosyaları `tasarim/` ya da `testler/` altında durur.

## 10. Testler

Her PR'da `.github/workflows/denetim.yml` hepsini çalıştırır; kırmızıysa PR birleştirilmez. Test silinerek ya da atlanarak yeşil yapılmaz.

| Komut | Neyi dener |
|---|---|
| `node testler/dersler.test.mjs` | Ders listeleri aynı mı, bütün PDF, test, prova, çıkmış soru ve site içi bağlantılar açılıyor mu |
| `node testler/ceviri.test.mjs` | Dört dilde çevrilmemiş yazı, taşma, sayfa hatası (`en,ku,ar 1/4` ile parça parça) |
| `node testler/dayaniklilik.test.mjs` | İnternet ya da bir hizmet yokken sayfalar açılıyor mu |
| `node testler/kod-test.mjs` | Yorum, isim, ilan ve mesajda yabancı kod çalışmıyor mu |
| `node testler/giris-test.mjs` | Tek giriş (Firebase paketi gerekir, dosyanın başında yazar) |
| `cd firebase/test && npm test` | Firestore güvenlik kuralları |
| `node testler/bolum-test.mjs` | Oyunların 1100 bölümü bitirilebiliyor mu, sorular yineleniyor mu (GitHub'da `test-oda.mjs` çalıştırır) |
| `node testler/yilan-test.mjs`, `node workers/kc-oyun/test-yilan.mjs` | Elmas Yılan'ın 150 bölümü bitirilebiliyor mu, kayıt altı güçle de aynı sonucu veriyor mu · elmas, mağaza ve hile denemeleri (GitHub'da `test-oda.mjs` çalıştırır) |
| `workers/kc-oyun/test*.mjs` | Oyun sunucusu: altın, tablo, masa, oda, karşılıklı oyun, mikrofon, kötüye kullanım |
| `node workers/kc-oyun/test-vampir.mjs kural` / `oda` | Vampir Köylü kuralları · 5, 20 ve 60 sanal oyuncuyla gerçek bağlantı: hiçbir telefona başkasının rolü gidiyor mu (GitHub'da `test-oda.mjs` çalıştırır) |
| `node testler/yalancilar-ses-test.mjs` | Yalancılar Kahvesi: her sözün ve salon sohbetinin ses dosyası ile ağız hareketi yerinde mi |
| `node testler/yalancilar-test.mjs 1000`, `yalancilar-soz-test.mjs 1000` | Yalancılar Kahvesi kuralları ve konuşmaları |

## 11. Site sahibiyle çalışma

- Site sahibi yazılımcı değil. Kısa ve sade Türkçe yazılır; teknik terim bir cümleyle açıklanır.
- İstenmeyen değişiklik "bu arada" diye yapılmaz. Emin olunmayan şey sorulur, tahminle ilerlenmez.
- Denenmeyen şeye "çözüldü" denmez; gerçek telefonda bakılmadıysa "telefonda denenmesi gerekiyor" yazılır.
- Ücretli hizmet alınmaz. Yeni ses üretmek kredi harcar, önce sorulur.
- YBS derslerini (`notlar/ybs/`, `veri.js`'deki `ybsDersleri`) site sahibi kendisi yönetir; istemeden değiştirilmez.
- Büyük bir aşamadan önce `yedek/<kısa-ad>` dalı açılır ve `GERI-DONUS.md`'ye yazılır.
- **"Sıradaki adımı yap"** denirse 13. bölümdeki ilk açık madde alınır: önce kısa özet ve onay, sonra tek PR. Karar gerekiyorsa durulur; karar
  tarihiyle `KARARLAR.md`'ye yazılır. Biten madde listeden çıkarılır.

## 12. Tarifler

### Yemek fotoğrafı eklemek

Yemek fotoğrafları `yemekfoto.js` ile menüdeki yemek adına bağlanır. Her fotoğrafın **iki kopyası** vardır:

| Dosya | Boyut | Ne için |
|---|---|---|
| `gorseller/yemek/<ad>.webp` | 800 × 800 | Dokununca açılan büyük görsel |
| `gorseller/yemek/k/<ad>.webp` | 200 × 200 | Menü listesindeki küçük görsel |

**Adımlar:**

1. **Hangi yer, hangi yemek?** Yer ya `unievi` (Üniversite Evi) ya `yurt` (KYK yurtları). Site sahibi
   söylemediyse sor. Bu iki yerin fotoğrafları birbirine karışmaz; Üniversite Evi fotoğrafı yurda verilmez.
2. **Dosya adı:** `<yer>-<yemek-adı>` biçiminde, küçük harf, Türkçe karaktersiz, kelimeler arası tire.
   Örnek: Üniversite Evi "Fırında Tavuk" → `unievi-firinda-tavuk`; yurt "Kıymalı Ispanak" → `yurt-kiymali-ispanak`.
   Aynı ad zaten varsa (`gorseller/yemek/` içinde) **üzerine yazma**; site sahibine "bu yemeğin fotoğrafı
   zaten var, değiştireyim mi?" diye sor.
3. **Görseli hazırla:** Site sahibinin verdiği görseli ortadan kare kırp, 800 × 800 ve 200 × 200 olarak
   `webp` (kalite 85) kaydet. Saydam yer varsa beyaz arka plan kullan. Renk, filtre, yazı ekleme.
   Python ile örnek (gerekirse önce `py -m pip install pillow`):
   ```python
   from PIL import Image, ImageOps
   im = Image.open(KAYNAK).convert("RGBA")
   arka = Image.new("RGBA", im.size, "white"); arka.alpha_composite(im); im = arka.convert("RGB")
   ImageOps.fit(im, (800, 800), Image.LANCZOS).save(f"gorseller/yemek/{AD}.webp", "WEBP", quality=85)
   ImageOps.fit(im, (200, 200), Image.LANCZOS).save(f"gorseller/yemek/k/{AD}.webp", "WEBP", quality=85)
   ```
   Kaynak görseli depoya ekleme; yalnızca iki `.webp` dosyası eklenir.
4. **Eşleşmeyi ekle:** `yemekfoto.js` içindeki `const FOTOLAR = { … }` nesnesinde ilgili yerin
   (`"unievi"` ya da `"yurt"`) bloğuna satır ekle. Anahtar **menüde yazdığı gibi, küçük harfle** yemek adıdır:
   ```js
   "fırında tavuk": "unievi-firinda-tavuk",
   ```
   Menüde aynı yemek farklı yazılıyorsa (ör. "tarhana çorbası" / "tarhana çorba") her yazım için ayrı satır
   ekle, hepsi aynı dosyayı göstersin. Menüdeki gerçek yazımı `veri.js`'teki menülerden kontrol et.
   Var olan satırları silme ya da değiştirme.
5. **Önbelleği yenile:** `yemekfoto.js` değiştiği için onu yükleyen **bütün** `.html` dosyalarındaki
   `yemekfoto.js?v=N` numarasını bir artır (hepsi aynı numara olmalı) ve `sw.js` içindeki
   `SURUM` değerini bir artır (`kc-v307` → `kc-v308` gibi). Bunu yapmazsan kullanıcılar yeni fotoğrafı görmez.
6. **Kontrol:** `yemekfoto.js`'de sözdizimi hatası olmadığından emin ol (`node --check yemekfoto.js`
   varsa çalıştır). Sonra site sahibine "Ana sayfada <yer> menüsünde <yemek> fotoğrafına bak" de.

Birden fazla görsel gönderilirse hepsini aynı işte yap, `?v=` ve `SURUM`'u yalnızca bir kez artır.

### Final ya da vize programı eklemek

`vize.js`'in başındaki açıklamaya göre yalnızca `TUR` ("vize" / "final"), `YIL`, `DONEM`, `BITIS` ve `VIZE` listesi değişir; `DONEM` satırının çevirisi `dil-ek.js`'e yazılır. Kart, `BITIS` geçince kendiliğinden gizlenir.

### Ders eklemek

1. `notlar/<grup>/<ders>/` klasörüne PDF'ler ve `ders.json` (var olan bir ders örnek alınır). PDF'ler kayıpsız sıkıştırılmış olmalı.
2. `notlar.js`'deki gruba, `dersler.html`'e ve `sitemap.xml`'e aynı ders eklenir; adın çevirisi `dil-ek.js`'e yazılır.
3. Commit'ten sonra `python notlar/dizin_uret.py` ve `python notlar/arama_uret.py` çalıştırılır (karttaki sayfa sayısı ve tarih).
4. `kitap.js`'deki `KAPAK` tablosuna dersin rengi ve simgesi yazılır (yazılmazsa genel bir kapak görünür).
5. `node testler/dersler.test.mjs` hepsinin aynı olduğunu söyler.

## 13. Durum ve açık işler (26 Aralık 2026)

Finaller 4 Ocak 2027'de başlıyor. Finallere hazırlık beş PR'da: güvenlik, dayanıklılık, oyun, notlar, temizlik (bu sırayla yayınlanır).
Güvenlikte açık kalanlar: O-5, O-6, D-8, D-9 (`GUVENLIK-RAPORU.md`).

Finallerden sonraya kalan eski plan maddeleri. Bir kısmı başka işlerin içinde yapıldı; başlamadan önce güncelliği site sahibine sorulur.
Tanımları `ARAYUZ-PLANI.md`'de, istek metinleri `istekler/`'de:

- 4. Ek 6 / B: kod temizliği ve MIMARI.md
- 5. Ek 7 / 1. aşama: mimari karşılaştırma (önce istekler/mobil-uygulama.md) — karar gerekir
- 6. Ek 7 / 2. aşama: Android altyapısı (seçilen mimariyle; APK gerçek telefonda denenir)
- 7. Ek 1
- 8. Adım 0 + Ek 11 / 1. aşama: tasarım dili ve merkezi tema sistemi (mobil öncelikli)
- 9. Adım 1: gezinme (mobil öncelikli)
- 10. Ek 9: Sponsorluk ve Reklam Merkezi (önce istekler/sponsorluk-reklam.md) — paket, fiyat ve başvuru yöntemi kararı gerekir
- 11. Ek 10 / 1. aşama: site içi reklam yerleşim planı (kod yok; önce istekler/reklam-alanlari-ve-temalar.md) — karar gerekir
- 12. Ek 10 / 2. aşama: reklam bileşenleri ve veri yapısı
- 49. Ek 12 / 1. aşama: Oyun Merkezi + 2048, Yılan, Refleks Testi (önce istekler/oyun-merkezi.md; oyun kartı görselleri ChatGPT'den, yoksa sade CSS/SVG)
- 50. Ek 12 / 2. aşama: Hafıza Kartları, Kelime Avı, Bilgi Yarışması
- 51. Ek 12 / 3. aşama: skor senkronizasyonu, güvenlik kuralları, mobil/Android ve performans testi
- 13. Adım 2: ana sayfa
- 14. Adım 3: yurtlar ve yemek menüsü
- 17. Adım 6: Sınav Koçum
- 18. Adım 7: takvim
- 19. Adım 8: araçlar
- 20. Adım 9: ayarlar
- 21. Adım 10: Yol Arkadaşı
- 22. Adım 11: mağaza ve sponsor sayfaları
- 23. Adım 12: yan sayfalar
- 24. Adım 13: son tutarlılık turu
- 25. Ek 7 / 4. aşama + Ek 11 / 2. aşama: temalar ve arka plan atmosferleri (klasik, Türk, takım temaları; açık/koyu)
- 26. Ek 7 / 5. aşama: ses, animasyon, dokunsal geri bildirim
- 27. Ek 7 / 6. aşama: performans ve test
- 28. Ek 8 / 1. aşama: inceleme raporu (önce istekler/ozel-gunler.md) — site sahibinin bildirdiği 7 hata dahil (ARAYUZ-PLANI.md Ek 8)
- 29. Ek 8 / 2. aşama: altyapı ve önizleme
- 30. Ek 8 / 3. aşama: Ramazan, sayaçlar, imsakiye, şehir seçimi
- 31. Ek 8 / 4. aşama + Ek 11 / 3. aşama: gün gün tasarım ve özel gün arka planları
- 32. Ek 8 / 5. aşama: test
- 33. Ek 3 / 1. aşama: tasarım belgesi ve maliyet — karar gerekir
- 34. Ek 3 / 2. aşama: yetki ve güvenlik kuralları
- 35. Ek 3 / 3. aşama: içeriğin Firestore'a taşınması
- 36. Ek 3 / 4. aşama: panel ekranları
- 37. Ek 3 / 5. aşama: görselden menü aktarma
- 38. Ek 10 / 3. aşama: reklamların panelden yönetimi, gösterim/tıklama ölçümü ve sponsor raporları
- 39. Ek 5 / 1. aşama: tasarım belgesi, maliyet, ilk 30 test sorusu — karar gerekir (asistanın adı dahil)
- 40. Ek 5 / 2. aşama: dizinleme ve asistan/ dosyalarının ilk sürümleri
- 41. Ek 5 / 3. aşama: erişim ve ölçümü
- 42. Ek 5 / 4. aşama: cevap üretimi ve güvenlik sınırları
- 43. Ek 5 / 5. aşama: tam test seti ve karşılaştırma raporu
- 44. Ek 5 / 6. aşama: yönetici paneli ekranları
- 45. Ek 4 / 1: hata bildirimleri
- 46. Ek 4 / 2: veritabanı yedeği
- 47. Ek 4 / 3: önizlemede giriş
- 48. Ek 4 / 4: hız turu
