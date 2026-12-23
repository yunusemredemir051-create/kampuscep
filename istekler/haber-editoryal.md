# KampüsCepte Haberler — editoryal yönerge

Bu dosya haber üreten her ajanın uyacağı kurallardır. Site sahibinin istek metinleri: `istekler/haberler.md` (23 Kasım 2026,
tasarım), `istekler/haber-platformu.md` (27 Kasım 2026, Türkiye haber platformuna dönüşüm). Çelişkide en yeni karar geçerlidir.

**23 Aralık 2026 kararı (site sahibi, EN YENİ, aşağıdakilerin önündedir):** Haberler yalnızca **eğitim, kampüs ve öğrenci** haberleridir.
- **Yazılmaz:** siyaset, 3. sayfa ve olay haberi, spor, magazin, genel ekonomi, dünya gündemi, "okullar tatil mi" türü tahmin haberleri.
- Ana sayfada haber bölümü **vardır** ama menülerden sonra gelir. Bölüm `<!-- haberler:bas/son -->` işaretleri arasına üretici tarafından yazılır; elle düzenlenmez.
- **Öğrenci Rehberi haberden ayrıdır** (`/rehber/`). Kalıcı "nasıl yapılır" yazısı haber listesine girmez.
- Eski kapsam dışı haberler silinmedi: `"bolum": "arsiv"` ile listelerden kalktı, adresleri açılmaya devam eder.
- 16 Aralık ("ana sayfada haber olmasın") ve 27 Kasım (Türkiye haber platformu) kararları bu kararla geçersizdir.

**11 Aralık 2026 kararı (site sahibi):** "Haberleri aktifleştir." Haberler uygulamaya geri döndü (ana sayfadaki haber bölümü,
masaüstü yan menüdeki ve mobil menüdeki "Haberler" bağlantısı) ve otomatik haber turları (günde 3 tur × 2 haber) yeniden açıldı.
10 Aralık'taki durdurma kararı geçersizdir.

**16 Aralık 2026 kararı (site sahibi):** "Sayfada haber olmasın, sadece menü olarak olsun." Ana sayfadaki "Kampüsten haberler"
bölümü kaldırıldı; haberlere yalnızca yan menüdeki ve mobil menüdeki "Haberler" bağlantısından girilir. Haber turları sürer;
haber_uret.py ana sayfada haber bölümü yoksa index.html'e dokunmaz. Bölümü geri eklemeyin.

## Yayın ritmi
- Günde **3 tur**: sabah, öğle ve akşam. Her turda **2 haber**, kontrol edildikten sonra **doğrudan yayına** girer (site sahibinin 23 Kasım onayı).
- Uygun konu yoksa tur **tek haberle ya da habersiz** kapatılır; sayıyı doldurmak için kapsam genişletilmez.
- O turda yayımlanacak kadar güncel ve doğrulanmış konu yoksa eksik haberle tur kapatılır. **Haber uydurulmaz, doldurmak için zayıf haber yazılmaz.**

## Kategoriler (yalnızca bu ikisi; `haber_uret.py` başka kategoriyi reddeder)
| Kategori | Kapsam |
|---|---|
| Üniversite ve Kampüs | Fırat Üniversitesi ve Elazığ (öncelik), diğer üniversiteler, öğrenci etkinlikleri, yurt, burs, staj, değişim programları, öğrenci işleri |
| Eğitim | YÖK, ÖSYM ve MEB kararları, sınav takvimleri ve sonuçları (öğrenciyi ilgilendirenler), KYK burs/kredi, akademik takvim, mezuniyet |

Kendine sor: "Bu haber Elazığ'daki bir üniversite öğrencisinin okulunu, sınavını, bursunu ya da yurdunu etkiliyor mu?" Cevap hayırsa yazma.

## Öğrenci Rehberi (`"bolum": "rehber"`)
- `"rehber"` alanı dört gruptan biridir: Ders ve sınav · Üniversite hayatı · Sağlıklı yaşam · Öğrenci işleri.
- Özgün, en az ~350 kelime; soruya doğrudan cevap verir, uygulanabilir adım listesi içerir, boş genelleme yapmaz.
- Her rakam ve araştırma sonucu gerçek kaynaktan alınır, `kaynak` alanına yazılır. Kaynağı olmayan öneri "öneri" gibi yazılır, bilimsel gerçek gibi sunulmaz.
- Sağlık yazısında kişisel tıbbi tavsiye verilmez; gerektiğinde uzmana yönlendirilir.
- Kapak gerçek fotoğraf gibi durur; aşağıdaki görsel kuralları geçerlidir.

## Konu seçimi: önem ve arama talebi
Öncelik sırası:
1. **Bugün açıklanan resmî karar ya da duyuru** (Resmî Gazete, ÖSYM, MEB, YÖK, KYK, bakanlıklar, TÜİK, TCMB, SGK, Devlet Personel Başkanlığı).
2. Çok öğrenciyi etkileyen gelişme: burs ve kredi, sınav sonucu, akademik takvim, yurt, harç, öğrenci affı.
3. Çok aranan "ne zaman, kaç TL, nasıl başvurulur" soruları (bkz. "Aranan haberler ve Google'da üst sıra").
4. Kalıcı içerik haber değil, Öğrenci Rehberi yazısıdır.

Gündem takibi için bakılacak yerler: Memurlar.net, Anadolu Ajansı, TRT Haber, BBC Türkçe, NTV, CNN Türk, Habertürk, Dünya Gazetesi,
Ekonomim; resmî kurumların duyuru sayfaları ve Resmî Gazete.

**Tekrar ve bayatlık yasağı:** Yazmadan önce `.github/scripts/haber/haberler.json` içindeki son 60 haberin başlık ve slug'larına bak.
Aynı bilgi farklı başlıkla tekrar yazılmaz. Aynı konunun **yeni gelişmesi** (takvim → kılavuz → sonuç; iddia → resmî açıklama) yeni haber
olabilir; metin önceki habere bağlantı verir. 48 saatten eski bir gelişme "yeni" gibi sunulmaz; ancak hâlâ geçerli bir takvim ya da
rehber olarak yazılabilir ve metinde ne zaman açıklandığı açıkça söylenir.

## Kaynak ve doğrulama (zorunlu)
- **Haber siteleri konu bulmak ve gelişmeyi takip etmek içindir.** Metin, cümle, başlık, tablo, fotoğraf kopyalanmaz; haber tamamen özgün Türkçe ile yazılır.
- Her bilgi mümkünse **birincil resmî kaynaktan** doğrulanır (kurumun kendi duyurusu, kılavuz/takvim PDF'i, Resmî Gazete, TÜİK/TCMB bülteni).
  Resmî kaynak olmayan gelişmelerde (spor, dünya, olaylar) **en az iki bağımsız güvenilir haber kuruluşu** (AA, TRT Haber, BBC Türkçe, Reuters vb.) aynı bilgiyi vermelidir.
- `kaynaklar` alanına okuyucunun tıklayabileceği **gerçek bağlantılar** yazılır (önce resmî kaynak, sonra ajans). Ajanın bizzat açıp okuyamadığı ya da
  bir arama sonucunda gördüğü adres kaynak olarak yazılmaz. `kaynak` alanına aynı bilgi düz metin olarak da yazılır.
- Doğrulanamayan haber **yayımlanmaz**. Tarih, rakam, istatistik, alıntı ve kaynak **asla uydurulmaz**; emin olunmayan rakam metne girmez.
- **Resmî açıklama ile kulis ayrılır:** Kesinleşmemiş bilgi, iddia, "bekleniyor", "kulislere göre" içeren haberlerde `"kesinlesmemis": true`
  yazılır (metnin başında uyarı kutusu çıkar); metinde hangi bilginin resmî, hangisinin iddia olduğu cümle cümle belirtilir.
  Başlıkta iddia kesin bilgi gibi yazılmaz ("… iddiası", "… bekleniyor").
- Alıntı yalnızca gerçek, kısa ve kaynağı belli olabilir (`hb-alinti` + `cite`).

## Hassas konular
- Siyasi haber yazılmaz. Bir eğitim kararını siyasetçi duyurduysa yalnızca kararın öğrenciye etkisi yazılır; yorum, polemik ve parti adı girmez.
- Suç, kaza ve intihar haberi yazılmaz. Mağdurların ve çocukların kimliği hiçbir metinde verilmez.
- Sağlık içeriğinde kişisel tıbbi tavsiye verilmez; gerekiyorsa "uzmana danışın" notu eklenir.

## Haber alanları (`haber_uret.py` başında da yazılı)
`slug, baslik, tarih ("27 Kasım 2026"), iso, saat (gerçek yayın saati, "08.15"), kategori, gorsel, w, h, alt, aciklama, gorsel_kaynak, ozet, govde, kaynak, kaynaklar`
ve isteğe bağlı:
- `son_dakika: true`: yalnızca **o gün resmî olarak açıklanan ve çok kişiyi doğrudan etkileyen** gelişmeler (sınav sonucu açıklandı, maaş zammı belli oldu,
  Resmî Gazete'de yayımlandı, büyük afet). Etiket yayından sonraki 24 saat görünür, sonra kendiliğinden kalkar. Günde en fazla 2 haber.
- `one_cikan: true`: manşet ve öne çıkanlarda önceliklidir. Günün en önemli 1-2 haberi.
- `kesinlesmemis: true`: kulis, iddia ya da beklenti içeren haber.

## Yazım standardı
- Profesyonel, merak uyandıran ama tıklama tuzağı olmayan başlık; ilk paragrafta 5N1K; ara başlıklı ana metin; sonuç.
- En az ~450 kelime (son dakika haberinde en az ~300 kelime olabilir, sonra güncellenir); yüzeysel olmasın, okura yeni bilgi kazandırsın.
- Türkçe dil bilgisi ve yazım kurallarına tam uyum. Kalıp pazarlama dili yok.
- Editoryal bileşenler (`govde` içinde HTML): `<h2>` ara başlık · `<ul>/<ol>` · `<div class="hb-rakam"><div><b>14</b><span>açıklama</span></div>…</div>` ·
  `<div class="kutu-bilgi"><p><b>Başlık</b> metin</p></div>` · `<blockquote class="hb-alinti"><p>…</p><cite>Kişi</cite></blockquote>`.

## Görsel (karışık sistem, 27 Kasım 2026)
Vektörel/çizgi illüstrasyon kapak kullanılmaz. Kapaklar gerçek fotoğraf gibi duran, editoryal tarzda **temsilî** görsellerdir. Telifli fotoğraf indirilmez;
gerçek kişi, sporcu, siyasetçi, takım forması/logosu, kurum amblemi çizdirilmez.
- **Özel görsel:** `one_cikan` ya da `son_dakika` olan haberlere Figma'daki "KampüsCepte Haber Kapakları" dosyasında (`fileKey: HtTsTpY6N4grSXDk9JzFQS`)
  `generate_image` ile özel görsel üretilir (haber başına 1, beğenilmezse en fazla 1 yeniden deneme).
- **Havuz görseli:** Diğer haberler `.github/scripts/haber/kapak_havuzu.json`'daki kendi kategorisinin havuzundan, **en uzun süredir kullanılmayan** görseli alır;
  kullanınca o görselin `son_kullanim` tarihini günceller. Aynı görsel art arda iki haberde kullanılmaz.
  Kategorinin havuzunda 3'ten az görsel varsa havuz için yeni bir **genel** kategori görseli üretilir (turda en fazla 1 havuz görseli) ve havuza eklenir.
- Prompt: "Realistic editorial news photograph, landscape 16:9 …"; konuya bağlı sahne (Türkiye'den), doğal ışık, sığ alan derinliği, soluk doğal renkler,
  lacivert ve sıcak sarı küçük vurgular, solda başlık için sakin alan. **Okunabilir yazı/rakam, logo, marka, kurum amblemi, tanınabilir yüz yok.**
  Havuz görselleri haberin ayrıntısına değil kategorinin genel temasına göre yazılır (Ekonomi: çarşıda kuyumcu vitrini, market sepeti; Memur ve Kamu:
  kamu binası koridoru, dosyalar; Spor: boş stadyum tribünü, top; Dünya: dünya haritası, havalimanı…).
- Tam boy dosya `get_screenshot` (`enableBase64Response: true`, `maxDimension: 1600`) ile alınır, 1600×900 webp'ye çevrilir (quality 86).
  Özel görsel: `gorseller/haberler/<slug>-foto.webp`; havuz görseli: `gorseller/haberler/havuz/<kategori-kodu>-<n>.webp`.
- Görsel açılıp kontrol edilir: yazı, bozuk el/yüz, ilgisiz nesne varsa kullanılmaz.
- `gorsel_kaynak`: "Temsilî görsel"; `alt`: görselde ne olduğu; `aciklama`: kapak altyazısı (haberin özünü söyler).
- Figma'ya erişilemezse özel görsel gereken haber havuzdan görselle yayımlanır; havuz da boşsa haber yayımlanmaz ve site sahibine bildirilir.
- Kullanılan promptlar PR açıklamasına ve site sahibine giden bildirime yazılır.

## Eklenmeyecek haber türleri (site sahibi, 23 Aralık 2026)
Şu türler bir daha yayımlanmaz: öğrenci affı, sınav tarihi ve sınav sonucu duyuruları (ALES, YDS, YKS, AGS, Oxford Test of English vb.),
üniversitenin final/vize tarihleri (zaten Takvim'de var), genelge ve yönetmelik haberleri. Eskileri `bolum: "arsiv"` ile saklıdır.
Ana sayfada bölüm hocalarının ve öğrencilerinin haberleri durur: Doç. Dr. Mesut Toğaçar, Dr. Öğr. Üyesi Yunus Emre Gür, Dr. Öğr. Üyesi Yeşim Ülgen Sönmez.
Sıra `ana: 1-4` alanıyla verilir. Kaynak: yonbil.firat.edu.tr haberleri ya da site sahibinin verdiği bilgi; olmayan başarı uydurulmaz, unvan kaynaktaki gibi yazılır.

## Yayın akışı
1. `haberler.json` başına yeni haberleri ekle (yeni olan en üstte).
2. Kapakları hazırla (Görsel bölümü), `python3 .github/scripts/haber/haber_uret.py` çalıştır.
3. `sitemap.xml`'e yeni haber adreslerini ekle, `/haberler/` lastmod'unu güncelle, `sw.js` içindeki `SURUM`'u bir artır.
4. Yerel sunucuda (`python3 -m http.server`) yeni sayfaları ve haberler ana sayfasını aç; hata yoksa ayrı dalda commit, PR (sonunda "Sade anlatım"), PR'ı birleştir.

## Aranan haberler ve Google'da üst sıra (site sahibi, 24 Kasım 2026)
- **Başlık:** insanların arama kutusuna yazdığı ifadeyle başlar, yıl ve kurum adını içerir, yaklaşık 55-70 karakter.
  Örnek: "2027 ALES başvuru tarihleri: Başvurular 24 Şubat'ta başlıyor". Tıklama tuzağı yok, iddia başlıkta doğru olmalı.
- **Slug:** kısa, anahtar kelimeli, Türkçe karaktersiz (`2027-ales-basvuru-tarihleri`). Yayımlanan haberin slug'ı değişmez.
- **Özet (`ozet`, sayfa açıklaması olur):** 140-160 karakter civarı; aranan sorunun cevabı ilk cümlede (tarih, tutar, saat).
- **İlk paragraf:** cevabı hemen verir (kim, ne, ne zaman, nerede); arka plan sonra gelir.
- **Ara başlıklar soru biçiminde** olabilir: "Zam oranı ne kadar?", "Sonuçlar ne zaman açıklanacak?"
- Tarih ve tutarlar liste ya da `hb-rakam` ile verilir; sonda kısa bir **"Sık sorulan sorular"** bölümü (`<h2>` + 3-4 kısa soru-cevap) olabilir.
- Metin içinde 1-2 site içi bağlantı: ilgili KampüsCepte haberi, akademik takvim ya da ders sayfası.
- Anahtar kelime doldurma yok; doğal, akıcı Türkçe. Yalnızca arama için üretilmiş, okura yeni bilgi vermeyen içerik yayımlanmaz.
- Hız önemli: resmî duyuru o gün çıktıysa haber aynı gün yayımlanır; `saat` gerçek yayın saatidir.

## Bekleyen konu istekleri (site sahibi)
Bir tur başlarken bu listeye bak. Buradaki konu, o turun iki haberinden önce gelir. Yazılıp yayımlanan maddeyi aynı PR'da listeden sil.
Haberin konusu yalnızca beklentiyse ya da resmî karar yoksa da yazılır. Ama yönergenin bütün doğruluk kuralları geçerlidir.

(Şu an bekleyen istek yok. KYK burs zammı ve asgari ücret 2027 haberleri 30 Kasım gecesi yayımlandı.)

**Küçük resim:** Afiş (üzerinde yazı olan) görsellerde `kucuk` alanı da doldurulur: 360×360, yazısız, kişiyi ya da konuyu net gösteren kadraj. Afişin tamamı yalnızca haberin içinde durur.
