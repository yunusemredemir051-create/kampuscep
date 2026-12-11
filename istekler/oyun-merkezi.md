# KAMPÜSCEPTE – OYUN MERKEZİ GELİŞTİRME GÖREVİ

Mevcut KampüsCepte uygulamasına modern, eğlenceli ve performanslı bir **Oyun Merkezi** ekle.

## 1. Öncelikle mevcut projeyi incele

Kod yazmaya başlamadan önce mevcut uygulamanın mimarisini, klasör yapısını, sayfa sistemini, navigasyon yapısını ve tasarım bileşenlerini incele.

Mevcut teknoloji altyapısı:
- HTML
- CSS
- JavaScript
- Firebase Authentication
- Firebase Firestore
- Cloudflare Worker
- Capacitor (Android)

Uygulama mevcut yapısını korumalıdır.

**ÖNEMLİ KURALLAR:**
- Mevcut sayfaları bozma.
- Çalışan özellikleri değiştirme.
- Mevcut URL yapılarını koru.
- Mevcut Firebase sistemine zarar verme.
- Gereksiz yeni framework veya bağımlılık ekleme.
- Uygulamanın mevcut tasarım dilini koru.
- Android ve mobil tarayıcı uyumluluğuna öncelik ver.
- Masaüstü görünümünü de düzgün tasarla.

## 2. OYUN MERKEZİ

Uygulamaya "Oyun Merkezi" isimli yeni bir bölüm ekle.

Bu bölümde modern oyun kartları bulunsun.

Her kartta:
- Oyunun ikonu veya özgün görseli
- Oyunun adı
- Kısa açıklaması
- En yüksek puan
- Oyna butonu

bulunsun.

Tasarım:
- KampüsCepte'nin mevcut mor marka rengini kullan.
- Nunito yazı tipini koru.
- Temiz, premium ve modern arayüz oluştur.
- Kartlarda hafif gölgeler ve yuvarlatılmış köşeler kullan.
- Gereksiz animasyonlardan kaçın.
- Mobil ekranlarda rahat dokunulabilir butonlar oluştur.

## 3. EKLENECEK OYUNLAR

### OYUN 1: 2048
- Klasik 2048 oyun mekaniği.
- 4x4 oyun tahtası.
- Dokunmatik kaydırma desteği.
- Bilgisayarda klavye desteği.
- Puan sistemi.
- En yüksek skor kaydı.
- Yeniden başlatma butonu.
- Oyun bitiş ekranı.

### OYUN 2: Yılan Oyunu
- Klasik yılan mekaniği.
- Yem topladıkça yılan büyüsün.
- Puan sistemi.
- Hız kademeleri.
- Mobil dokunmatik yön tuşları.
- Masaüstünde klavye kontrolü.
- Oyun bitiş ekranı.

### OYUN 3: Hafıza Kartları
- Eşleşen kartları bulma oyunu.
- Farklı zorluk seviyeleri.
- Kolay, orta ve zor modları.
- Süre sayacı.
- Hamle sayacı.
- Tamamlanan oyunlarda sonuç ekranı.

### OYUN 4: Kelime Avı
- Türkçe kelime bulma oyunu.
- Harflerden gizlenmiş kelimeleri bulma.
- Kolay, orta ve zor seviyeler.
- Doğru kelimelerde puan kazanma.
- Her yeni oyunda farklı kelime kombinasyonları.
- Türkçe karakter desteği (Ç, Ğ, İ, Ö, Ş, Ü).

### OYUN 5: Refleks Testi
- Ekranda rastgele bekleme süresi.
- Ekran yeşile döndüğünde oyuncu dokunmalı.
- Erken dokunmada uyarı verilmeli.
- Tepki süresi milisaniye olarak hesaplanmalı.
- Ortalama tepki süresi ve kişisel rekor gösterilmeli.

### OYUN 6: Bilgi Yarışması
- Genel kültür.
- Bilim.
- Tarih.
- Teknoloji.
- Coğrafya.
- Üniversite hayatı.

Her turda 10 soru sorulsun.
Dört cevap seçeneği bulunsun.
Doğru cevaplarda puan kazanılsın.
Yanlış cevaplarda doğru cevap gösterilsin.
Tur sonunda toplam puan ve başarı ekranı gösterilsin.

## 4. PUAN VE REKOR SİSTEMİ

Her oyunun kendine ait rekor sistemi olsun.

- Kullanıcının en yüksek puanı kaydedilsin.
- Oyun geçmişi tutulabilsin.
- Kullanıcı kendi performansını görebilsin.
- Giriş yapmış kullanıcıların skorları uygun mevcut Firebase altyapısı kullanılarak senkronize edilebilsin.
- Giriş yapmamış kullanıcılar da oyunları oynayabilsin.
- Geçici skorlar yerel olarak saklanabilsin.

Skor kayıtlarında sunucu tarafında doğrulama ve güvenlik kurallarını dikkate al. Kullanıcı tarafından gönderilen puanları doğrudan güvenilir kabul etme.

## 5. KULLANICI DENEYİMİ

- Oyunlar hızlı açılmalı.
- Oyun başlatma ve yeniden başlatma sorunsuz çalışmalı.
- Her oyunda ana menüye dönüş butonu olmalı.
- Mobil ekranlarda taşma olmamalı.
- Oyun sırasında yanlışlıkla sayfadan çıkılması önlenmeli.
- Gereksiz internet isteği yapılmamalı.
- Oyunların temel mekanikleri çevrimdışı çalışabilmeli.
- Oyunlarda reklam veya ücretli avantaj sistemi bulunmamalı.

## 6. PERFORMANS VE TEST

Her oyunu ayrı ayrı test et.

Kontrol et:
- Mobil ekran uyumluluğu.
- Android Capacitor uyumluluğu.
- Dokunmatik kontroller.
- Masaüstü kontrolleri.
- Skor hesaplamaları.
- Yeniden başlatma sistemi.
- Oyun bitiş koşulları.
- Sayfa geçişleri.
- Firebase kayıt işlemleri.

## 7. GELİŞTİRME YÖNTEMİ

Önce mevcut projeyi analiz et.

Ardından Oyun Merkezi'nin tasarımını oluştur.

Oyunları birbirinden bağımsız ve modüler JavaScript yapısıyla geliştir.

Mevcut uygulamanın çalışan özelliklerine dokunmadan entegrasyonu tamamla.

Her aşamada hataları kontrol et.

**SON HEDEF:**

KampüsCepte içerisinde öğrencilerin boş zamanlarında açıp birkaç dakika eğlenebileceği, hızlı çalışan, modern görünümlü, kaliteli ve tamamen işlevsel bir mini oyun platformu oluştur.

Sadece tasarım maketi veya çalışmayan butonlar üretme. Bütün oyunlar gerçekten oynanabilir ve eksiksiz çalışır durumda olmalı.