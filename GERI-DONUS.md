# Geri dönüş noktaları

Büyük değişikliklerden önce sitenin tam hâli ayrı bir dalda saklanır. Beğenilmeyen değişikliklerde site bu hâle
geri döndürülebilir. **Bu dallar asla silinmez, üzerine yazılmaz, `push --force` yapılmaz** (AGENTS.md 4. bölüm).

| Dal | Tarih | Ne zamanki hâl |
|---|---|---|
| `yedek/codex-oncesi` | 11 Aralık 2026, 10:18 (commit `e02d961`) | Codex ile büyük geliştirme (ILERLEME.md 3. maddeden sonrası) başlamadan önceki tam site |
| `yedek/tasarim-2-oncesi` | 23 Aralık 2026 (commit `c135e2d`) | "Basılabilir yüzeyler" tasarım dilinden (kobalt, bölüm renkleri) önceki, mor temalı site |

Firestore güvenlik kurallarının o günkü hâli de bu dalda: `firebase/firestore.rules`. Kullanıcı verileri (yorumlar, puanlar,
ilanlar) Git'te değil Firebase'dedir; onların yedeği ILERLEME.md 46. madde (Ek 4 / 2) ile kurulacak.

## Geri dönme yolları (küçükten büyüğe)

1. **Tek bir değişikliği geri almak:** GitHub'da o PR'ın sayfasında **Revert** düğmesi → açılan yeni PR'ı birleştir.
   Ya da Codex'e: "PR #NN'yi geri al."
2. **Bir dosyayı ya da klasörü eski hâline döndürmek:** Codex'e: "`<dosya>` dosyasını `yedek/codex-oncesi` dalındaki hâline
   döndür ve PR aç."
3. **Bir bölümü (örn. bütün tasarım) eski hâline döndürmek:** Codex'e: "`yedek/codex-oncesi` ile main arasındaki farkı listele;
   şu dosyaları/klasörleri yedekteki hâline döndüren bir PR aç; menü, haber ve namaz vakti gibi o tarihten sonra eklenen
   içerikleri koru."
4. **Bütün siteyi yedek hâline döndürmek:** Codex'e: "Sitenin bütün kod ve tasarım dosyalarını `yedek/codex-oncesi` dalındaki
   hâline döndüren tek bir PR aç. Geçmişi silme (yeni commit olarak geri getir). O tarihten sonra eklenen menüleri, haberleri,
   namaz vakitlerini ve diğer içerik verilerini koru; hangi dosyaları koruduğunu PR'da listele." Gerekirse Firestore kurallarını da
   yedekteki `firebase/firestore.rules` ile Firebase konsolunda yayınla.

Geri dönüş de normal bir PR'dır: birleştirmeden önce bakılır, beğenilmezse kapatılır. Hiçbir yol geçmişi silmez; geri dönüşten
de geri dönülebilir.

## Bilgisayarda yapılan, henüz gönderilmemiş değişiklikler

VS Code'da **Source Control** panelinde görünen ama commit edilmemiş değişiklikler GitHub'da değildir. Vazgeçmek için dosyanın
yanındaki **Discard Changes** (↶) ya da Codex'e "Gönderilmemiş bütün değişiklikleri at" denir. Commit edilmiş ama `push`
edilmemişse: "Son yerel commit'leri geri al, main'i GitHub'daki hâline eşitle."

## Yeni geri dönüş noktası eklemek

Büyük bir aşamadan önce (örn. tasarım dili, Android mimarisi, yönetici paneli) Codex'e: "`yedek/<kısa-ad>` adıyla main'in şu
anki hâlinden bir yedek dalı aç ve GERI-DONUS.md tablosuna ekle." denir.
