# Yönetici yetkisi

Yönetici, e-posta adresiyle değil hesabındaki **yetki kaydıyla** (custom claim `admin: true`) tanınır. Bu kaydı yalnızca projenin
sahibi yazabilir; hesabın kendisi siteden, uygulamadan ya da başka bir yoldan değiştiremez. Üç yer bu kayda bakar:
Firestore kuralları (`yonetici()`), oyun sunucusu (`workers/kc-oyun`) ve yorumlardaki "Sil" / "Banla" düğmeleri (yalnızca görünüm).

## Sıra (erişim kesilmesin diye bu sırayla)

1. Firebase konsolu → **Authentication → Users**: kendi hesabının satırındaki **User UID** değerini kopyala.
2. <https://shell.cloud.google.com> adresini Firebase'in sahibi olan Google hesabıyla aç. `yetki.sh` dosyasını yükle (⋮ → Upload) ve yaz:
   `bash yetki.sh ver KOPYALADIĞIN_UID` → "Bu hesap YÖNETİCİ" yazmalı.
3. Bu değişikliği içeren PR birleşip site yayına girsin (yaklaşık 10 dakika).
4. Sitede çıkış yapıp yeniden gir. Bir yorumun altında "Banla" düğmesini görüyorsan yetki çalışıyor demektir.
5. **En son** Firestore kurallarını konsoldan yayınla. Eski kurallar bu ana kadar geçerli kaldığı için erişim hiç kesilmez.

Yetkiyi geri almak: `bash yetki.sh kaldir UID`. Hesap açık kaldıysa eski yetki en fazla 1 saat daha geçerli olabilir (oturum belgesinin süresi).
