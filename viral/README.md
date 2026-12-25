# VİRAL — nasıl oynatılır

1. Bilgisayarda `kampuscepte.com.tr/viral/ekran/` sayfasını aç, tam ekran yap.
2. Çıkan karekodu kendi telefonunla okut, site yöneticisinin Google hesabıyla gir, "Oyunu kur"a bas.
3. Tahtada oyuncu karekodu çıkar. Sınıf okutup katılır.
4. "Tam oyun" (yaklaşık 25 dk) ya da "Kısa oyun" (yaklaşık 20 dk) seç.
5. Telefonundaki büyük düğmeyle oyunu ilerlet (bilgisayarda boşluk tuşu da olur). Ne söyleyeceğin telefonunda yazar.
6. Her tur üç adımda anlatılır, sonra herkes "Anladım, hazırım"a basar. Anlamayan varsa anlatımı tekrarla.
7. İlk turda önce puansız bir deneme sorusu gelir.
8. 2. turda cümleleri sınıfa göndermeden önce uygunsuz olanları sil.
9. Bitince "Oyunu kapat ve sil": kanal adları, cümleler ve cevaplar veritabanından silinir.

Soruları, konuları, süreleri ve çark dilimlerini değiştirmek için: `oyun.js` dosyasının başı.
İzlenme sayıları HALK EKRANI ve FİNANS EKRANI hesaplarının 22 Aralık 2026 verisidir.

Yerelde deneme: `firebase emulators:start --project demo-kampuscepte`, sonra adrese `?emu=1` ekle (yalnızca localhost'ta çalışır).
Tahta 3B çizilir (`sahne3d.js`); ekran kartı desteklemiyorsa oyun kendiliğinden düz görünümle sürer. "Bizce neden?" satırları yorumdur, ölçüm değildir.
`three.js`: three.js 0.170, MIT (küçültülmüş). `harf.js`: logonun 3B harf çizgileri, Archivo'dan.
`karekod.js`: qrcode-generator, Kazuhiko Arase, MIT. Yazı tipi: Archivo, OFL (`yazi/archivo-LICENSE.txt`).
