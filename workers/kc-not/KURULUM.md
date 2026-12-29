# "Not gönder" kurulumu

Bu kurulum yapılana kadar "Not gönder" düğmesi eskisi gibi hazır e-posta açar. Kurulum ücretsizdir, kart bilgisi istemez ve
yaklaşık 20 dakika sürer. Alan adı ve e-posta ayarlarına (Natro, ImprovMX) dokunulmaz.

Sistem iki parçadır:

- **Bildirim betiği** (Google): Yeni not gelince iletisim@kampuscepte.com.tr adresine e-posta yollar.
- **Not sunucusu** (Cloudflare): Dosyayı denetler, saklar, inceleme sayfasını gösterir.

## 1. Anahtar seç

En az 30 harf ve rakamdan oluşan rastgele bir şifre belirle (şifre yöneticin üretebilir). Bunu iki yere yapıştıracaksın.
Kimseye gönderme, sohbete ya da depoya yazma.

## 2. Bildirim betiği (script.google.com)

1. https://script.google.com adresinde **Yeni proje**'ye bas, adını "Kampüs not bildirimi" yap.
2. Ekrandaki kodu sil, bu klasördeki `posta.gs` dosyasının tamamını yapıştır, kaydet.
3. Soldaki dişli (**Proje ayarları**) → en altta **Komut dosyası özellikleri** → **Özellik ekle**: ad `ANAHTAR`, değer 1. adımdaki şifre. Kaydet.
4. Düzenleyiciye dön, üstteki listeden `dene` işlevini seç, **Çalıştır**'a bas. Google izin isteyince kendi hesabını seçip onayla.
   "Google bu uygulamayı doğrulamadı" yazarsa **Gelişmiş** → projeye git. Uygulama senin kendi kodun.
5. "Not gönder denemesi" konulu e-posta geldi mi, bak (Spam ve Gönderilmiş klasörlerine de). Aynı Gmail'den kendine yönlenen postayı
   Gmail bazen gelen kutusunda göstermez. Gelmezse koddaki `const ALICI = …` satırını
   `const ALICI = Session.getEffectiveUser().getEmail();` yap ve yeniden dene. Adresin yine hiçbir yere yazılmaz.
6. Sağ üstte **Dağıt** → **Yeni dağıtım** → tür **Web uygulaması** → "Şu kullanıcı olarak yürüt": **Ben**, "Erişimi olanlar": **Herkes** → **Dağıt**.
   ("Herkes" gereklidir, çünkü isteği Cloudflare yapar. Anahtarı bilmeyen hiçbir şey gönderemez.)
7. Çıkan `https://script.google.com/macros/s/…/exec` adresini kopyala.

## 3. Not sunucusu (Cloudflare)

Bu adım, bu klasör `main` dalına girdikten sonra yapılır.

1. https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Import a repository** → `kampuscep` deposu (kc-oyun'daki gibi).
2. Proje adı `kc-not`, **Root directory** `workers/kc-not`, dal `main`. **Deploy**.
3. Açılan `kc-not` → **Settings** → **Variables and Secrets** → tür **Secret** olarak iki değişken ekle:
   - `POSTA_URL`: 2. bölümün 7. adımındaki adres
   - `POSTA_ANAHTAR`: 1. adımdaki şifre
4. **Settings** → **Domains & Routes** içindeki `kc-not.….workers.dev` adresini Claude'a yaz. Bu adres gizli değildir.
   Claude onu `not-gonder.js` içindeki `SUNUCU` satırına koyar ve form açılır.

## Kullanım

- E-postadaki bağlantıdan dosyayı indir, bak, kararını işaretle. Gönderen kararını sitede görür.
- **Yayınlandı** düğmesi notu siteye eklemez, yalnızca durumunu değiştirir. Notu siteye eklemek ayrı iştir (AGENTS.md, "Ders eklemek").
- Denetim bilinen tehlikeleri (makro, betik, gömülü program, şifreli dosya) eler ama virüs programı değildir.
  Word ve PowerPoint dosyalarını Google Drive'da önizleyerek aç.
- Bağlantı 30 gün geçerlidir. Dosya karardan 3 gün, karar verilmezse 30 gün sonra silinir.

## Sınırlar

Dosya 15 MB · kişi başı günde 3 not, bekleyen en çok 6 · bütün site günde 60 not · toplam 400 MB. Hepsi ücretsiz sınırların içindedir.

Deneme: `node workers/kc-not/test.mjs`
