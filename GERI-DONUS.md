# Geri dönüş noktaları

Büyük değişikliklerden önce sitenin tam hâli ayrı bir dalda saklanır. Beğenilmeyen değişikliklerde site bu hâle
geri döndürülebilir. **Bu dallar asla silinmez, üzerine yazılmaz, `push --force` yapılmaz** (AGENTS.md 4. bölüm).

| Dal | Tarih | Ne zamanki hâl |
|---|---|---|
| `yedek/codex-oncesi` | 11 Aralık 2026, 10:18 (commit `e02d961`) | Codex ile büyük geliştirme (eski plan, 3. maddeden sonrası) başlamadan önceki tam site |
| `yedek/oyunlar-oncesi` | 25 Aralık 2026 (commit `e65a1c98`) | Oyunlar yayına girmeden önceki tam site |
| `yedek/final-oncesi` | 26 Aralık 2026 (commit `046d902c`) | Final hazırlığından (güvenlik, dayanıklılık, oyun görüntüsü, notlar, temizlik) önceki tam site |
| `yedek/notlar-tasarimi-oncesi` | 26 Aralık 2026 (commit `9759d548`) | Notlar bölümünün yeni tasarımından önceki tam site |
| `yedek/temizlik-hiz-oncesi` | 29 Aralık 2026 (commit `48f914f5`) | Temizlik (144) ve hız (145) yayına girmeden önceki tam site |
| `yedek/yenileme-yayini-oncesi` | 29 Aralık 2026 (commit `fccbc35c`) | Büyük yenileme (yurt sayfaları, ana sayfa, Notlar, Araçlar, temalar, Oyunlar, kitaplık) yayına girmeden önceki tam site |
| `yedek/tasarim-2-oncesi` | 23 Aralık 2026 (commit `c135e2d`) | "Sahne" tasarım dilinden (koyu zemin, 3D nesneler) önceki, mor temalı site |

Firestore güvenlik kurallarının o günkü hâli de bu dalda: `firebase/firestore.rules`. Kullanıcı verileri (yorumlar, puanlar,
ilanlar) Git'te değil Firebase'dedir; onların yedeği AGENTS.md 13. bölüm, 46. madde (Ek 4 / 2) ile kurulacak.

## Geri dönme yolları (küçükten büyüğe)

1. **Tek bir değişikliği geri almak:** GitHub'da o PR'ın sayfasında **Revert** düğmesi → açılan yeni PR'ı birleştir.
   Ya da Claude Code'a: "PR #NN'yi geri al."
2. **Bir dosyayı ya da klasörü eski hâline döndürmek:** Claude Code'a: "`<dosya>` dosyasını `yedek/codex-oncesi` dalındaki hâline
   döndür ve PR aç."
3. **Bir bölümü (örn. bütün tasarım) eski hâline döndürmek:** Claude Code'a: "`yedek/codex-oncesi` ile main arasındaki farkı listele;
   şu dosyaları/klasörleri yedekteki hâline döndüren bir PR aç; menü, haber ve namaz vakti gibi o tarihten sonra eklenen
   içerikleri koru."
4. **Bütün siteyi yedek hâline döndürmek:** Claude Code'a: "Sitenin bütün kod ve tasarım dosyalarını `yedek/codex-oncesi` dalındaki
   hâline döndüren tek bir PR aç. Geçmişi silme (yeni commit olarak geri getir). O tarihten sonra eklenen menüleri, haberleri,
   namaz vakitlerini ve diğer içerik verilerini koru; hangi dosyaları koruduğunu PR'da listele." Gerekirse Firestore kurallarını da
   yedekteki `firebase/firestore.rules` ile Firebase konsolunda yayınla.

Geri dönüş de normal bir PR'dır: birleştirmeden önce bakılır, beğenilmezse kapatılır. Hiçbir yol geçmişi silmez; geri dönüşten
de geri dönülebilir.

## Bilgisayarda yapılan, henüz gönderilmemiş değişiklikler

VS Code'da **Source Control** panelinde görünen ama commit edilmemiş değişiklikler GitHub'da değildir. Vazgeçmek için dosyanın
yanındaki **Discard Changes** (↶) ya da Claude Code'a "Gönderilmemiş bütün değişiklikleri at" denir. Commit edilmiş ama `push`
edilmemişse: "Son yerel commit'leri geri al, main'i GitHub'daki hâline eşitle."

## Oyunlar yayına girdikten sonra sorun çıkarsa

Oyunlar tek birleştirmeyle `main`'e girer; bu yüzden tek hareketle geri alınır. En hızlıdan en kapsamlıya:

1. **Yalnızca çevrim içi masalar bozuksa (yaklaşık 1 dakika):** Cloudflare → Workers & Pages → `kc-oyun` → **Deployments** →
   çalışan son sürümün yanındaki **⋯ → Rollback**. Site aynı kalır, bota karşı oyun etkilenmez.
2. **Oyunun kendisi bozuksa (yaklaşık 5 dakika):** GitHub'da oyunları `main`'e alan PR'ın sayfasında **Revert** → açılan PR'ı
   birleştir. Site, oyunlardan önceki hâline döner; menü, not ve haberler etkilenmez. Telefonlar sonraki açılışta eski
   sürümü alır (`sw.js` değiştiği için kendiliğinden yenilenir).
3. **Yalnızca son tur beğenilmezse:** Claude'a "Yalancılar Kahvesi'ni 5. tur hâline (commit `0de6fd0`) döndür, PR aç" denir.

4. **Telefon sürümü (7. tur) beğenilmezse:** o turun PR'ında **Revert** yeterlidir; site `aef55796` commit'indeki hâline döner. Sunucudaki haftalık
   ödül tablosu zararsızca kalır.

Altın, rekor ve profil kayıtları sunucuda durur; bu yolların hiçbiri onları silmez. Birleştirmeden hemen önce `main`'in o anki
hâlinden `yedek/oyunlar-oncesi` dalı açılır ve yukarıdaki tabloya yazılır.

## Yeni geri dönüş noktası eklemek

Büyük bir aşamadan önce (örn. tasarım dili, Android mimarisi, yönetici paneli) Claude Code'a: "`yedek/<kısa-ad>` adıyla main'in şu
anki hâlinden bir yedek dalı aç ve GERI-DONUS.md tablosuna ekle." denir.
