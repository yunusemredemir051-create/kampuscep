/* =====================================================================
   KampüsCepte VERİ DOSYASI
   Siteyi güncellemek için çoğu zaman SADECE bu dosyayı değiştirmen yeterli.

   Kurallar (bozmamak için):
   - Yazıları çift tırnak içinde yaz: "Mercimek çorbası"
   - Liste elemanlarının arasına virgül koy, son elemandan sonra koyma şart değil
   - Tarihleri "YYYY-AA-GG" biçiminde yaz: "2027-01-04"
   - Not dosyası linki: "notlar/ybs/2/istatistik.pdf" gibi, dosyayı o klasöre yükle
   ===================================================================== */

/* Yurtlar (id, menü sayfası adresinde de kullanılır: kampuscepte.com.tr/<id>/) */
const yurtlar = [
  { id: "ahmet-kabakli",   ad: "Ahmet Kabaklı Yurdu",   tur: "erkek" },
  { id: "firat",           ad: "Elazığ Fırat Yurdu",    tur: "erkek" },
  { id: "omer-bilginoglu", ad: "Ömer Bilginoğlu Yurdu", tur: "erkek" },
  { id: "fethi-sekin",     ad: "Fethi Sekin Yurdu",     tur: "kiz" },
  { id: "harput",          ad: "Harput Yurdu",          tur: "kiz" },
  { id: "izzetpasa",       ad: "İzzetpaşa Yurdu",       tur: "kiz" },
  { id: "sare-ana",        ad: "Sare Ana Yurdu",        tur: "kiz" }
];

/* NOT: Eski tarihli menüleri SİLME. Aynı menü tekrar çıkınca eski günlerin puan/beğenileri bu listelerden bulunup yeni güne eklenir.
   ================= KYK ORTAK KASIM 2026–OCAK 2027 MENÜSÜ =================
   Tüm Elazığ KYK yurtlarında kahvaltı ve akşam ana menüleri aynıdır.
   Farklılık sadece İl Müdürlüğü notunda belirtilen yurt gruplarına göre
   özel menü (Lahmacun vb.) tarihlerindedir:
   - 08.11 - 20.11: Ahmet Kabaklı
   - 02.11 - 17.11: Sare Ana, Harput, İzzetpaşa
   - 11.11 - 27.11: Ömer Bilginoğlu, Fethi Sekin, Fırat
   Aralık: 02.12–17.12 Ahmet Kabaklı · 07.12–24.12 Sare Ana, Harput, İzzetpaşa · 11.12–29.12 Ömer Bilginoğlu, Fethi Sekin, Fırat
   Ocak: 02.01–17.01 Ahmet Kabaklı · 08.01–21.01 Sare Ana, Harput, İzzetpaşa · 13.01–29.01 Ömer Bilginoğlu, Fethi Sekin, Fırat
   ===================================================================== */
const kykAnaMenu = {
  kahvaltiNotu: "Al götür kahvaltı her gün 10.30'a kadar verilir.",
  "2026-10-20": { kahvalti: ["Peynirli omlet", "Patates kızartma", "Karışık pizza", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Sebze çorbası", "Hamburger köfte + patates / Tavuk burger / Taze fasulye", "Pirinç pilavı", "Ayran"] },
  "2026-10-21": { kahvalti: ["Haşlanmış yumurta", "Karışık kızartma", "Sade poğaça", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Sebze çorbası / Mercimek çorbası", "Fırında sebzeli tavuk ızgara / Mevsim türlü / Etli dolma", "Soslu makarna", "Karışık salata"] },
  "2026-10-22": { kahvalti: ["Sade omlet", "Patates salatası", "Çikolatalı kek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Yayla çorbası / Şehriye çorbası", "Etsiz kuru fasulye / Mevsim soslu karışık kızartma / Tavuk çöp şiş", "Bulgur pilavı", "Haydari", "Tulumba"] },
  "2026-10-23": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Peynirli börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Domates çorbası", "Patlıcan musakka / Nugget / Yoğurtlu kabak", "Soslu makarna", "Karışık salata"] },
  "2026-10-24": { kahvalti: ["Kaşarlı omlet", "Karışık kızartma", "Sucuklu yumurta", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ayran aşı çorbası / Tarhana çorbası", "Şinitzel / Rosto köfte / Sulu patates", "Erişte pilavı", "Şekerpare"] },
  "2026-10-25": { kahvalti: ["Haşlanmış yumurta", "Sosis kızartma", "Simit", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Yayla çorbası / Ezogelin çorbası", "Patlıcan parmak kebabı / Salçalı mantı / Tavuk baget kızartma", "Bulgur pilavı", "Ezme"] },
  "2026-10-26": { kahvalti: ["Sucuklu omlet", "Patates salatası", "Dere otlu poğaça", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Şehriye çorbası / Mercimek çorbası", "Tavuk döner / Karışık sebze graten", "Pirinç pilavı", "Karışık salata"] },
  "2026-10-27": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Kek", "Bal", "Tereyağı", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Sebze çorbası / Tarhana çorbası", "Etsiz kuru fasulye / Mevsim soslu karışık kızartma / Nugget", "Erişte pilavı", "Yoğurt", "Brownie"] },
  "2026-10-28": { kahvalti: ["Sucuklu omlet", "Patates kavurma", "Zeytinli / peynirli açma", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Domates çorbası", "Kuşbaşılı patlıcan kebap / Tavuk kavurma / Bezelye yemeği", "Sebzeli bulgur pilavı", "Çoban salata"] },
  "2026-10-29": { kahvalti: ["Menemen", "Karışık kızartma", "Mozaik kek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Tarhana çorbası", "Tavuk tantuni / Mücver / Kıymalı ıspanak", "Makarna salatası", "Ayran"] },
  "2026-10-30": { kahvalti: ["Sade omlet", "Patates kızartma", "Simit", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Yayla çorbası", "Ekmek arası köfte / Tavuk sote / Yoğurtlu mantı", "Nohutlu pirinç pilavı", "Mevsim salata"] },
  "2026-10-31": { kahvalti: ["Haşlanmış yumurta", "Salçalı sosis", "Ispanaklı börek", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Dövme çorbası / Domates çorbası", "Orman kebabı / Ispanak yemeği / Tavuk çöp şiş", "Bulgur pilavı", "Sütlaç"] },
  "2026-11-01": { kahvalti: ["Peynirli omlet", "Sosis kızartma", "Sade poğaça", "Labne", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Şehriye çorbası", "Tavuk kavurma / İmam bayıldı / Çiftlik kebabı", "Soslu makarna", "Haydari"] },
  "2026-11-02": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Zeytinli / peynirli açma", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Düğün çorbası", "Etli kuru fasulye / Mevsim soslu karışık kızartma / Tavuk çöp şiş", "Şehriyeli bulgur pilavı", "Cevizli baklava"] },
  "2026-11-03": { kahvalti: ["Kaşarlı omlet", "Patates kızartma", "Dere otlu poğaça", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Domates çorbası / Yayla çorbası", "Tavuk döner / Karışık sebze graten", "Sade pirinç pilavı", "Mevsim salata"] },
  "2026-11-04": { kahvalti: ["Haşlanmış yumurta", "Sosis kızartma", "Peynirli / ıspanaklı börek", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Tutmaç çorbası", "Hamburger köfte + patates / Tavuk burger / Yoğurtlu karnabahar", "Makarna salatası", "Sütlaç"] },
  "2026-11-05": { kahvalti: ["Sucuklu omlet", "Karışık kızartma", "Simit", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Terbiyeli sebze çorbası / Domates çorbası", "Fırında sebzeli tavuk ızgara / Mevsim türlü / Etli dolma", "Sebzeli bulgur pilavı", "Mevsim salata"] },
  "2026-11-06": { kahvalti: ["Haşlanmış yumurta", "Haşlanmış patates", "Domates-salatalık", "Karışık pizza", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Ayran aşı çorbası", "Orman kebabı / Ispanak yemeği / Şinitzel", "Nohutlu pirinç pilavı", "Cacık"] },
  "2026-11-07": { kahvalti: ["Menemen", "Salçalı sosis", "Patatesli börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Şehriye çorbası / Yayla çorbası", "Tavuk fajita / Yoğurtlu mantı / Kilis tava", "Fırın makarna", "Brownie"] },
  "2026-11-08": { kahvalti: ["Haşlanmış yumurta", "Patates kavurması", "Kek", "Sürülebilir çikolata", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Mısır çorbası", "Çiftlik köfte / Nugget / Taze fasulye", "Şehriyeli bulgur pilavı", "Havuç tarator"] },
  "2026-11-09": { kahvalti: ["Sade omlet", "Patates kızartma", "Sade poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Yayla çorbası", "Kavurma / Bezelye yemeği / Tavuk çöp şiş", "Sade pirinç pilavı", "Mevsim salata"] },
  "2026-11-10": { kahvalti: ["Haşlanmış yumurta", "Salçalı sosis", "Peynirli / ıspanaklı börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Terbiyeli sebze çorbası / Şehriye çorbası", "Tavuk tantuni / Taze fasulye / Karnıyarık", "Soslu makarna", "Haydari"] },
  "2026-11-11": { kahvalti: ["Peynirli omlet", "Karışık kızartma", "Zeytinli / peynirli açma", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Domates çorbası", "Etli kuru fasulye / Mevsim türlü / Nugget", "Şehriyeli bulgur pilavı", "Yoğurt", "Şekerpare"] },
  "2026-11-12": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Domates-salatalık", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Şehriye çorbası", "Fırında tavuk biftek / Mücver / Etli dolma", "Gökkuşağı pirinç pilavı", "Mevsim salata"] },
  "2026-11-13": { kahvalti: ["Menemen", "Patates salatası", "Simit", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Sebze çorbası", "Rosto köfte / Sulu patates / Şinitzel", "Soslu makarna", "Ayran veya meyve suyu"] },
  "2026-11-14": { kahvalti: ["Haşlanmış yumurta", "Salçalı sosis", "Ispanaklı börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Düğün çorbası / Süzme çorbası", "Çıtır tavuk / Ispanak kavurma / Güveç", "Sebzeli bulgur pilavı", "Sütlaç"] },
  "2026-11-15": { kahvalti: ["Sucuklu omlet", "Patates kızartma", "Dere otlu poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Yayla çorbası / Şehriye çorbası", "Kuşbaşılı patlıcan kebabı / Tavuk kavurma / Bezelye yemeği", "Şehriyeli pirinç pilavı", "Havuç tarator"] },
  "2026-11-16": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Sade poğaça", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Düğün çorbası", "Soslu fırında tavuk / Mevsim türlü / Etli nohutlu mantı", "Soslu makarna", "Mevsim salata"] },
  "2026-11-17": { kahvalti: ["Peynirli omlet", "Sosis kızartma", "Simit", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Tutmaç çorbası", "Fırında Diana köfte / Çıtır tavuk + patates kızartması / Mücver", "Sade bulgur pilavı", "Revani"] },
  "2026-11-18": { kahvalti: ["Haşlanmış yumurta", "Patates kavurması", "Karışık pizza", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası", "İstavrit (balık) / Soslu karışık kızartma", "Mevsim salata", "Helva"] },
  "2026-11-19": { kahvalti: ["Sade omlet", "Sosis kızartma", "Domates-salatalık", "Kek", "Reçel", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Mısır çorbası", "Ekmek arası köfte / Tavuk sote / Yoğurtlu mantı", "Şehriyeli pirinç pilavı", "Ayran"] },
  "2026-11-20": { kahvalti: ["Haşlanmış yumurta", "Karışık kızartma", "Zeytinli / peynirli açma", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Süzme çorbası / Yayla çorbası", "Etli kuru fasulye / Dolma / Tavuk çöp şiş", "Erişte pilavı", "Cevizli baklava"] },
  "2026-11-21": { kahvalti: ["Kaşarlı omlet", "Patates salatası", "Peynirli börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Düğün çorbası / Ayran aşı çorbası", "Karnıyarık / Tavuk tantuni / Pırasa", "Sade pirinç pilavı", "Cacık"] },
  "2026-11-22": { kahvalti: ["Haşlanmış yumurta", "Sosis kızartma", "Peynirli / ıspanaklı börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Sebze çorbası / Mercimek çorbası", "Patlıcan parmak kebabı / Yoğurtlu mantı / Tavuk baget kızartma", "Sebzeli bulgur pilavı", "Mevsim salata"] },
  "2026-11-23": { kahvalti: ["Peynirli omlet", "Patates kızartma", "Dere otlu poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Tutmaç çorbası", "Tavuk döner / Karışık sebze graten", "Sade pirinç pilavı", "Islak kek"] },
  "2026-11-24": { kahvalti: ["Haşlanmış yumurta", "Salçalı sosis", "Simit", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Domates çorbası", "Çiftlik köfte / Tavuk kavurma / Soslu karışık kızartma", "Makarna salatası", "Ayran veya meyve suyu"] },
  "2026-11-25": { kahvalti: ["Sucuklu omlet", "Karışık kızartma", "Mozaik kek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Ayran aşı çorbası", "Tas kebabı / Şinitzel / İmam bayıldı", "Şehriyeli bulgur pilavı", "Haydari"] },
  "2026-11-26": { kahvalti: ["Haşlanmış yumurta", "Patates kavurması", "Zeytinli / peynirli açma", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Terbiyeli sebze çorbası / Şehriye çorbası", "Fırın tavuk baget / Sebze graten / Etli taze fasulye", "Soslu makarna", "Mevsim salata"] },
  "2026-11-27": { kahvalti: ["Sade omlet", "Patates kızartma", "Kek", "Bal", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Yayla çorbası", "Etli nohut / Yoğurtlu mantı / Tavuk fajita", "Şehriyeli pirinç pilavı", "Mercimek köfte", "Puding"] },
  "2026-11-28": { kahvalti: ["Haşlanmış yumurta", "Domates-salatalık", "Salçalı sosis", "Peynirli / ıspanaklı börek", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Düğün çorbası / Domates çorbası", "Çiftlik kebabı / Nugget / Dolma", "Sebzeli bulgur pilavı", "Mevsim salata"] },
  "2026-11-29": { kahvalti: ["Menemen", "Patates kızartma", "Peynirli börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası", "Somon (balık) / Soslu karışık kızartma", "Mevsim salata", "Helva"] },
  "2026-11-30": { kahvalti: ["Haşlanmış yumurta", "Patates salatası", "Sade poğaça", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Mısır çorbası", "Hamburger köfte + patates / Tavuk burger / Ispanak kavurma", "Şehriyeli pirinç pilavı", "Tulumba tatlısı"] },
  /* Aralık 2026 (GSB Elazığ İl Müdürlüğü Aralık ayı kahvaltı ve akşam yemeği menüsü) */
  "2026-12-01": { kahvalti: ["Kaşarlı omlet", "Sosis kızartma", "Dere otlu poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Şehriye çorbası", "Fırında tavuk biftek / Mücver / Etli dolma", "Soslu makarna", "Mevsim salata"] },
  "2026-12-02": { kahvalti: ["Haşlanmış yumurta", "Patates kavurması", "Simit", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Yayla çorbası", "Etli kuru fasulye / Mevsim soslu karışık kızartma / Tavuk çöp şiş", "Gökkuşağı pirinç pilavı", "Cevizli baklava", "Turşu"] },
  "2026-12-03": { kahvalti: ["Sucuklu omlet", "Mevsim sebzeleri söğüş", "Milföy börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Domates çorbası / Düğün çorbası", "Fırında Diana köfte / Çıtır tavuk + patates kızartması / Mevsim türlü", "Şehriyeli bulgur pilavı", "Mevsim salata"] },
  "2026-12-04": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Karışık pizza", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Tutmaç çorbası", "Tavuk tantuni / Taze fasulye / Karnıyarık", "Soslu makarna", "Haydari"] },
  "2026-12-05": { kahvalti: ["Peynirli omlet", "Karışık kızartma", "Simit", "Domates-salatalık", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Terbiyeli sebze çorbası / Domates çorbası", "Orman kebabı / Ispanak yemeği / Şinitzel", "Şehriyeli pirinç pilavı", "Cacık"] },
  "2026-12-06": { kahvalti: ["Haşlanmış yumurta", "Sosis kızartma", "Peynirli börek", "Reçel", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Ayran aşı çorbası", "Fırında tavuk pirzola / Yoğurtlu mantı / Arap tava", "Sebzeli bulgur pilavı", "Mandalina / elma"] },
  "2026-12-07": { kahvalti: ["Sade omlet", "Patates salatası", "Zeytinli / peynirli açma", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Şehriye çorbası / Yayla çorbası", "Etli kuru fasulye / Mevsim türlü / Nugget", "Şehriyeli pirinç pilavı", "Yoğurt", "Brownie"] },
  "2026-12-08": { kahvalti: ["Haşlanmış yumurta", "Mevsim sebzeleri söğüş", "Kek", "Bal", "Tereyağı", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Mercimek çorbası", "Tavuk döner / Karışık sebze graten", "Sade pirinç pilavı", "Ayran"] },
  "2026-12-09": { kahvalti: ["Menemen", "Patates kızartma", "Milföy börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mısır çorbası / Yayla çorbası", "Kuşbaşılı patlıcan kebabı / Tavuk kavurma / Bezelye yemeği", "Şehriyeli bulgur pilavı", "Cevizli baklava"] },
  "2026-12-10": { kahvalti: ["Haşlanmış yumurta", "Salçalı sosis", "Sade poğaça", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası", "Balık / Soslu karışık kızartma", "Mevsim salata", "Helva"] },
  "2026-12-11": { kahvalti: ["Kaşarlı omlet", "Haşlanmış patates", "Domates-salatalık", "Simit", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Domates çorbası", "Ekmek arası köfte / Tavuk sote / Yoğurtlu mantı", "Sebzeli bulgur pilavı", "Ayran veya meyve suyu"] },
  "2026-12-12": { kahvalti: ["Haşlanmış yumurta", "Karışık kızartma", "Peynirli / ıspanaklı börek", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Şehriye çorbası", "Fırında sebzeli tavuk ızgara / Mevsim türlü / Etli dolma", "Soslu makarna", "Mandalina / elma"] },
  "2026-12-13": { kahvalti: ["Sucuklu omlet", "Patates kızartma", "Mozaik kek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Sebze çorbası", "Çiftlik kebabı / Şinitzel / Ispanak kavurma", "Garnitürlü pirinç pilavı", "Havuç tarator"] },
  "2026-12-14": { kahvalti: ["Haşlanmış yumurta", "Mevsim sebzeleri söğüş", "Sade poğaça", "Reçel", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Dövme çorbası / Süzme çorbası", "Tavuk çöp şiş / Sebze graten / Etli bezelye", "Soslu makarna", "Mevsim salata"] },
  "2026-12-15": { kahvalti: ["Sade omlet", "Patates kızartma", "Milföy börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Yayla çorbası / Ezogelin çorbası", "Hamburger köfte + patates / Tavuk burger / Yoğurtlu karnabahar", "Şehriyeli bulgur pilavı", "Pembe sultan"] },
  "2026-12-16": { kahvalti: ["Haşlanmış yumurta", "Sosis kızartma", "Simit", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Düğün çorbası", "Soslu fırında tavuk / Mevsim türlü / Karışık musakka", "Soslu makarna", "Şekerpare"] },
  "2026-12-17": { kahvalti: ["Peynirli omlet", "Patates salatası", "Karışık pizza", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Tutmaç çorbası", "Çiftlik köfte / Tavuk kavurma / Sebze graten", "Şehriyeli pirinç pilavı", "Ayran"] },
  "2026-12-18": { kahvalti: ["Haşlanmış yumurta", "Karışık kızartma", "Dere otlu poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Ayran aşı çorbası", "Etli kuru fasulye / Mücver / Nugget", "Erişte pilavı", "Cevizli baklava", "Turşu"] },
  "2026-12-19": { kahvalti: ["Sucuklu omlet", "Sosis kızartma", "Peynirli / ıspanaklı börek", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Mısır çorbası", "Tavuk tantuni / Taze fasulye / Karnıyarık", "Soslu makarna", "Ayran"] },
  "2026-12-20": { kahvalti: ["Haşlanmış yumurta", "Patates kavurması", "Pişi", "Domates-salatalık", "Reçel", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Süzme çorbası / Yayla çorbası", "Patlıcan parmak kebabı / Yoğurtlu mantı / Tavuk baget kızartma", "Sebzeli bulgur pilavı", "Cacık"] },
  "2026-12-21": { kahvalti: ["Kaşarlı omlet", "Salçalı sosis", "Zeytinli / peynirli açma", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Dövme çorbası / Ayran aşı çorbası", "Tavuk döner / Karışık sebze graten", "Nohutlu pirinç pilavı", "Mandalina / elma"] },
  "2026-12-22": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Sade kek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Sebze çorbası / Süzme çorbası", "Kavurma / Bezelye yemeği / Tavuk çöp şiş", "Şehriyeli pirinç pilavı", "Haydari"] },
  "2026-12-23": { kahvalti: ["Menemen", "Patates salatası", "Simit", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası", "Balık / Soslu karışık kızartma", "Mevsim salata", "Helva"] },
  "2026-12-24": { kahvalti: ["Haşlanmış yumurta", "Domates-salatalık", "Patates kızartma", "Peynirli / ıspanaklı börek", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Domates çorbası", "Rosto köfte / Sulu patates / Şinitzel", "Şehriyeli bulgur pilavı", "Kısır"] },
  "2026-12-25": { kahvalti: ["Sade omlet", "Karışık kızartma", "Kek", "Sürülebilir çikolata", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Ayran aşı çorbası", "Etli kuru fasulye / Dolma / Tavuk kavurma", "Şehriyeli pirinç pilavı", "Yoğurt", "Tulumba"] },
  "2026-12-26": { kahvalti: ["Haşlanmış yumurta", "Mevsim sebzeleri söğüş", "Sade poğaça", "Bal", "Tereyağı", "Reçel", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Terbiyeli sebze çorbası / Şehriye çorbası", "Tavuk tantuni / Etli yoğurtlu mantı / Taze fasulye", "Soslu makarna", "Ayran"] },
  "2026-12-27": { kahvalti: ["Peynirli omlet", "Patates salatası", "Milföy börek", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Yayla çorbası", "Orman kebabı / Ispanak yemeği / Külbastı", "Sebzeli bulgur pilavı", "Mevsim salata"] },
  "2026-12-28": { kahvalti: ["Haşlanmış yumurta", "Sosis kızartma", "Dere otlu poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Dövme çorbası / Domates çorbası", "Hamburger köfte + patates / Tavuk burger / Yoğurtlu karnabahar", "Soslu makarna", "Ayran veya meyve suyu"] },
  "2026-12-29": { kahvalti: ["Sucuklu omlet", "Patates kavurması", "Pişi", "Reçel", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Ayran aşı çorbası", "Etli kuru fasulye / Mevsim soslu karışık kızartma / Tavuk çöp şiş", "Şehriyeli pirinç pilavı", "Cevizli baklava", "Turşu"] },
  "2026-12-30": { kahvalti: ["Haşlanmış yumurta", "Salçalı sosis", "Karışık pizza", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Mısır çorbası", "Çıtır tavuk / Ispanak kavurma / Güveç", "Soslu makarna", "Mandalina / elma"] },
  "2026-12-31": { kahvalti: ["Kaşarlı omlet", "Patates kızartma", "Peynirli börek", "Reçel", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Yayla çorbası / Ezogelin çorbası", "Tas kebabı / Tavuk kavurma / Bezelye yemeği", "Şehriyeli bulgur pilavı", "Puding"] },
  /* Ocak 2027 (GSB Elazığ İl Müdürlüğü Ocak ayı kahvaltı ve akşam yemeği menüsü) */
  "2027-01-01": { kahvalti: ["Haşlanmış yumurta", "Mevsim sebzeleri söğüş", "Simit", "Sürülebilir çikolata", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Şehriye çorbası", "Fırında tavuk incik / Etli kuru fasulye / Yoğurtlu karnabahar", "Gökkuşağı pirinç pilavı", "Ezme"] },
  "2027-01-02": { kahvalti: ["Sade omlet", "Karışık kızartma", "Zeytinli / peynirli açma", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Yayla çorbası", "Çiftlik köfte / Tavuk kavurma / Yoğurtlu kabak", "Soslu makarna", "Mevsim salata"] },
  "2027-01-03": { kahvalti: ["Haşlanmış yumurta", "Patates salatası", "Milföy börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Süzme çorbası / Düğün çorbası", "Sebzeli tavuk biftek / Etli karışık kuru dolma / Zeytinyağlı brokoli", "Şehriyeli bulgur pilavı", "Haydari", "Portakal / elma"] },
  "2027-01-04": { kahvalti: ["Peynirli omlet", "Mevsim sebzeleri söğüş", "Dere otlu poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Tutmaç çorbası", "Harput köfte / Nugget / Zeytinyağlı pırasa", "Erişte pilavı", "Cacık", "Cevizli baklava"] },
  "2027-01-05": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Kek", "Bal", "Tereyağı", "Üçgen peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası", "Tavuk döner / Karışık mevsim sebze kızartma", "Sade pirinç pilavı", "Ayran"] },
  "2027-01-06": { kahvalti: ["Menemen", "Haşlanmış yumurta", "Peynirli / ıspanaklı börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Şehriye çorbası / Ayran aşı çorbası", "Etli lahana sarması / Şinitzel / Ispanak yemeği", "Soslu makarna", "Havuç tarator"] },
  "2027-01-07": { kahvalti: ["Haşlanmış yumurta", "Patates kavurması", "Karışık pizza", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Yayla çorbası", "Fırında tavuk pirzola / Karışık kıymalı musakka / Karnabahar yemeği", "Kısır", "Mandalina / elma"] },
  "2027-01-08": { kahvalti: ["Kaşarlı omlet", "Salçalı sosis", "Simit", "Tahinli pekmez", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Şehriye çorbası / Sebze çorbası", "Ekmek arası köfte / Tavuk sote / Zeytinyağlı karışık sebze", "Makarna salatası", "Ayran veya meyve suyu"] },
  "2027-01-09": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Sade poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası", "Balık / Zeytinyağlı kuru dolma", "Mevsim salata", "Helva"] },
  "2027-01-10": { kahvalti: ["Sucuklu omlet", "Haşlanmış patates", "Domates-salatalık", "Milföy börek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Domates çorbası / Düğün çorbası", "Kuşbaşılı patlıcan kebabı / Tavuk çöp şiş / Sebze graten", "Şehriyeli pirinç pilavı", "Pembe sultan"] },
  "2027-01-11": { kahvalti: ["Haşlanmış yumurta", "Fırın patates", "Zeytinli / peynirli açma", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Mısır çorbası", "Tavuk tantuni / Etli taze fasulye / Mücver", "Soslu makarna", "Ayran"] },
  "2027-01-12": { kahvalti: ["Sade omlet", "Karışık kızartma", "Kakaolu kek", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Şehriye çorbası", "Etli kuru fasulye / Baget kızartma / Yoğurtlu patlıcan söğürme", "Nohutlu pirinç pilavı", "Mercimek köfte", "Cevizli baklava"] },
  "2027-01-13": { kahvalti: ["Haşlanmış yumurta", "Sosis kızartma", "Simit", "Domates-salatalık", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Sebze çorbası", "Hamburger köfte + patates / Tavuk burger / Karnabahar yemeği", "Sebzeli bulgur pilavı", "Ayran veya meyve suyu"] },
  "2027-01-14": { kahvalti: ["Peynirli omlet", "Patates salatası", "Dere otlu poğaça", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Dövme çorbası / Süzme çorbası", "Tavuk külbastı / Etli patates / Yoğurtlu ıspanak", "Soslu makarna", "Mevsim salata"] },
  "2027-01-15": { kahvalti: ["Haşlanmış yumurta", "Salçalı sosis", "Karışık pizza", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Yayla çorbası / Mercimek çorbası", "Kavurma / Yoğurtlu mantı / Tavuk çöp şiş", "Sade pirinç pilavı", "Brownie"] },
  "2027-01-16": { kahvalti: ["Sucuklu omlet", "Patates kızartma", "Peynirli / ıspanaklı börek", "Reçel", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Düğün çorbası", "Fırında tavuk biftek / Karnıyarık / Zeytinyağlı brokoli", "Soslu makarna", "Rus salatası"] },
  "2027-01-17": { kahvalti: ["Haşlanmış yumurta", "Mevsim sebzeleri söğüş", "Simit", "Bal", "Tereyağı", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Tutmaç çorbası", "Ekmek arası köfte / Şinitzel / Zeytinyağlı pırasa", "Şehriyeli bulgur pilavı", "Ayran", "Mandalina"] },
  "2027-01-18": { kahvalti: ["Kaşarlı omlet", "Patates kavurması", "Zeytinli / peynirli açma", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası", "Tavuk döner / Yoğurtlu kış kabağı", "Şehriyeli pirinç pilavı", "Ayran"] },
  "2027-01-19": { kahvalti: ["Haşlanmış yumurta", "Salçalı sosis", "Kek", "Reçel", "Tereyağı", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Ezogelin çorbası / Mısır çorbası", "Çiftlik kebabı / Şinitzel / Zeytinyağlı karışık sebze", "Sebzeli bulgur pilavı", "Sütlaç"] },
  "2027-01-20": { kahvalti: ["Menemen", "Patates kızartma", "Milföy börek", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Süzme çorbası / Yayla çorbası", "Tavuk tantuni / Taze fasulye / Karışık musakka", "Çiğ köfte", "Ayran veya meyve suyu"] },
  "2027-01-21": { kahvalti: ["Haşlanmış yumurta", "Haşlanmış patates", "Domates-salatalık", "Peynirli / ıspanaklı börek", "Kaşar peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Dövme çorbası / Ayran aşı çorbası", "Fırında dizme köfte / Çıtır tavuk + patates kızartması / Mevsim türlü", "Nohutlu pirinç pilavı", "Haydari"] },
  "2027-01-22": { kahvalti: ["Sade omlet", "Salçalı sosis", "Peynirli poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Sebze çorbası / Süzme çorbası", "Etli lahana sarması / Kuru fasulye / Tavuk kavurma", "Şehriyeli bulgur pilavı", "Cacık", "Şekerpare"] },
  "2027-01-23": { kahvalti: ["Haşlanmış yumurta", "Mevsim sebzeleri söğüş", "Karışık pizza", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mısır çorbası / Yayla çorbası", "Fırında tavuk pirzola / Yoğurtlu mantı / Arap tava", "Soslu makarna", "Mevsim salata"] },
  "2027-01-24": { kahvalti: ["Peynirli omlet", "Patates kızartma", "Simit", "Sürülebilir çikolata", "Reçel", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Domates çorbası", "Ankara tava / Ispanak yemeği / Külbastı", "Mercimek köfte", "Mandalina / portakal"] },
  "2027-01-25": { kahvalti: ["Haşlanmış yumurta", "Patates salatası", "Dere otlu poğaça", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası / Ayran aşı çorbası", "Hamburger köfte + patates / Tavuk burger / Yoğurtlu mantı", "Fırında makarna", "Ayran veya meyve suyu"] },
  "2027-01-26": { kahvalti: ["Sucuklu omlet", "Mevsim sebzeleri söğüş", "Zeytinli / peynirli açma", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Düğün çorbası / Domates çorbası", "Tavuk çöp şiş / Etli taze fasulye / Karışık mevsim kızartma", "Şehriyeli bulgur pilavı", "Havuç tarator", "Portakal / elma"] },
  "2027-01-27": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Peynirli / ıspanaklı börek", "Reçel", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Yayla çorbası", "Çiftlik köfte / Tavuk kavurma / Yoğurtlu karnabahar", "Nohutlu pirinç pilavı", "Tulumba"] },
  "2027-01-28": { kahvalti: ["Kaşarlı omlet", "Sosis kızartma", "Milföy börek", "Krem peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Mercimek çorbası", "Balık / Kuru karışık dolma", "Mevsim salata", "Helva"] },
  "2027-01-29": { kahvalti: ["Haşlanmış yumurta", "Patates kavurması", "Poğaça", "Domates-salatalık", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Dövme çorbası / Domates çorbası", "Patlıcan parmak kebabı / Yoğurtlu mantı / Tavuk baget kızartma", "Kısır", "Mandalina / elma"] },
  "2027-01-30": { kahvalti: ["Sade omlet", "Karışık kızartma", "Simit", "Tahinli pekmez", "Labne peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Tarhana çorbası / Mısır çorbası", "Etli kuru fasulye / Yoğurtlu karnabahar / Tavuk çöp şiş", "Sade pirinç pilavı", "Mercimek köfte", "Cevizli baklava"] },
  "2027-01-31": { kahvalti: ["Haşlanmış yumurta", "Patates kızartma", "Karışık pizza", "Beyaz peynir", "Siyah / yeşil zeytin", "Çay"],
                  aksam: ["Yayla çorbası / Ezogelin çorbası", "Tavuk tantuni / Patates oturtma / Taze fasulye", "Soslu makarna", "Ayran"] }
};

/* İl Müdürlüğü notu: bazı yurt gruplarına belirli tarihlerde özel akşam menüsü verilir.
   Menü listesi DEĞİŞMEZ; yalnızca ilgili yurdun ilgili günlerinde kısa bir not gösterilir. */
const kykOzelAralik = {
  "ahmet-kabakli":   [["2026-11-08", "2026-11-20"], ["2026-12-02", "2026-12-17"], ["2027-01-02", "2027-01-17"]],
  "sare-ana":        [["2026-11-02", "2026-11-17"], ["2026-12-07", "2026-12-24"], ["2027-01-08", "2027-01-21"]],
  "harput":          [["2026-11-02", "2026-11-17"], ["2026-12-07", "2026-12-24"], ["2027-01-08", "2027-01-21"]],
  "izzetpasa":       [["2026-11-02", "2026-11-17"], ["2026-12-07", "2026-12-24"], ["2027-01-08", "2027-01-21"]],
  "omer-bilginoglu": [["2026-11-11", "2026-11-27"], ["2026-12-11", "2026-12-29"], ["2027-01-13", "2027-01-29"]],
  "fethi-sekin":     [["2026-11-11", "2026-11-27"], ["2026-12-11", "2026-12-29"], ["2027-01-13", "2027-01-29"]],
  "firat":           [["2026-11-11", "2026-11-27"], ["2026-12-11", "2026-12-29"], ["2027-01-13", "2027-01-29"]]
};
const kykOzelNot = (bas, bit) => {
  const g = t => t.slice(8, 10) + "." + t.slice(5, 7);
  return "Not: " + g(bas) + "–" + g(bit) + " tarihleri arasında yurdumuzda (Mercimek çorba, Lahmacun, Mevsim Salata, Ayran) menüsü verilecektir.";
};

/* Her yurt için ortak takvimden kendi menüsünü üretir; not yalnızca o yurdun özel tarih aralığındaki günlere eklenir. */
function kykYurtMenusu(yurtId) {
  const araliklar = kykOzelAralik[yurtId] || [];
  const m = { kahvaltiNotu: kykAnaMenu.kahvaltiNotu };
  Object.keys(kykAnaMenu).forEach(k => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return;
    const gun = Object.assign({}, kykAnaMenu[k]);
    const a = araliklar.find(([bas, bit]) => k >= bas && k <= bit);
    if (a) gun.aksamNotu = kykOzelNot(a[0], a[1]);
    m[k] = gun;
  });
  return m;
}

const yurtMenuleri = {};
["ahmet-kabakli", "sare-ana", "harput", "izzetpasa", "omer-bilginoglu", "fethi-sekin", "firat"]
  .forEach(id => { yurtMenuleri[id] = kykYurtMenusu(id); });

/* Üniversite Evi menüsü */
const uniEviMenuleri = {
  "2026-10-19": ["Etli taze fasulye", "Pirinç pilavı", "Mercimek çorbası", "Yoğurt"],
  "2026-10-20": ["Orman kebap", "Bulgur pilavı", "Yayla çorbası", "Meyve"],
  "2026-10-21": ["Rosto köfte", "Makarna", "Domates çorbası", "Tatlı"],
  "2026-10-22": ["Fırında tavuk", "Bulgur pilavı", "Mercimek çorbası", "Yoğurt"],
  "2026-10-23": ["Etli kuru fasulye", "Pirinç pilavı", "Mevsim salata", "Tulumba tatlısı"],
  "2026-10-26": ["Etli nohut", "Bulgur pilavı", "Yoğurt", "Tulumba tatlısı"],
  "2026-10-27": ["Et kavurma", "Pirinç pilavı", "Mercimek çorbası", "Ayran"],
  "2026-10-28": ["Tebiyeli köfte", "Makarna", "Domates çorbası", "Meyve"],
  "2026-10-30": ["Etli bezelye", "Pirinç pilavı", "Mercimek çorbası", "Meyve"],
  "2026-11-02": ["Etli patates", "Sebzeli şehriye pilavı", "Tarhana çorbası", "Kadayıf"],
  "2026-11-03": ["Antep tava", "Bulgur pilavı", "Domates çorbası", "Tahin helva"],
  "2026-11-04": ["Hamburger köfte", "Peynirli makarna", "Ezogelin çorbası", "Mevsim salata"],
  "2026-11-05": ["Etli nohut", "Pirinç pilavı", "Turşu", "Tahin helva"],
  "2026-11-06": ["Tas kebabı", "Bulgur pilavı", "Yayla çorbası", "Elma"],
  "2026-11-09": ["Etli kuru fasulye", "Pirinç pilavı", "Turşu", "Muz"],
  "2026-11-10": ["Misket köfte", "Bulgur pilavı", "Yayla çorbası", "Tahin helva"],
  "2026-11-11": ["Fırın tavuk pirzola", "Pirinç pilavı", "Döğme çorbası", "Yoğurt"],
  "2026-11-12": ["Patlıcan musakka", "Makarna", "Ezogelin çorbası", "Elma"],
  "2026-11-13": ["Et kavurma", "Pirinç pilavı", "Mercimek çorbası", "Baklava"],
  "2026-11-16": ["Antep tava", "Makarna", "Mercimek çorbası", "Yoğurt"],
  "2026-11-17": ["Kuru köfte", "Pirinç pilavı", "Tarhana çorbası", "Ayran"],
  "2026-11-18": ["Fırında somon", "Mercimek çorbası", "Mevsim salata", "Tahin helva"],
  "2026-11-19": ["Biber dolması", "Ezogelin çorbası", "İrmik tatlısı", "Yoğurt"],
  "2026-11-20": ["Kıymalı karnabahar", "Pirinç pilavı", "Döğme çorbası", "Mandalina"],
  "2026-11-23": ["Etli kuru fasulye", "Pirinç pilavı", "Turşu", "Muz"],
  "2026-11-24": ["İzmir köfte", "Peynirli makarna", "Domates çorbası", "Tulumba"],
  "2026-11-25": ["Fırında tavuk pirzola", "Bulgur pilavı", "Mercimek çorbası", "Yoğurt"],
  "2026-11-26": ["Etli taze fasulye", "Pirinç pilavı", "Harput çorbası", "Meyve"],
  "2026-11-27": ["Orman kebabı", "Bulgur pilavı", "Ezogelin çorbası", "Ayran"],
  "2026-11-30": ["Etli bezelye", "Bulgur pilavı", "Toyga çorbası", "İrmik tatlısı"],
  "2026-12-01": ["Tavuk haşlama", "Pirinç pilavı", "Mevsim salata", "Meyve"],
  "2026-12-02": ["Kıymalı karnabahar", "Bulgur pilavı", "Domates çorbası", "Yoğurt"],
  "2026-12-03": ["Somon kızartma", "Fasulye pilaki", "Mercimek çorbası", "Kadayıf"],
  "2026-12-04": ["Zeytinyağlı barbunya", "Pirinç pilavı", "Mevsim salata", "Meyve"],
  "2026-12-07": ["Çiftlik kebabı", "Bulgur pilavı", "Mercimek çorbası", "Tulumba"],
  "2026-12-08": ["Fırında tavuk pirzola", "Pirinç pilavı", "Tavuk suyu çorbası", "Yoğurt"],
  "2026-12-09": ["Etli taze fasulye", "Bulgur pilavı", "Ezogelin çorbası", "Tahin helva"],
  "2026-12-10": ["Terbiyeli köfte", "Makarna", "Domates çorbası", "İrmik tatlı"],
  "2026-12-11": ["Etli bezelye", "Pirinç pilavı", "Mercimek çorbası", "Meyve"],
  "2026-12-14": ["Zeytinyağlı barbunya", "Ankara tava", "Mevsim salata", "Ayran"],
  "2026-12-15": ["Misket köfte", "Bulgur pilavı", "Yayla çorbası", "Tahin helva"],
  "2026-12-16": ["Tavuk kavurma", "Makarna", "Döğme çorbası", "Yoğurt"],
  "2026-12-17": ["Etli kuru fasulye", "Pirinç pilavı", "Turşu", "Meyve"],
  "2026-12-18": ["Patlıcan oturtma", "Bulgur pilavı", "Tarhana çorbası", "Cacık"],
  "2026-12-21": ["Orman kebabı", "Bulgur pilavı", "Yayla çorbası", "Meyve"],
  "2026-12-22": ["Etli taze fasulye", "Pirinç pilavı", "Mercimek çorbası", "Tulumba"],
  "2026-12-23": ["Somon kızartma", "Ezogelin çorbası", "Mevsim salata", "Tahin helva"],
  "2026-12-24": ["Et haşlama", "Pirinç pilavı", "Kadayıf", "Ayran"],
  "2026-12-25": ["Kıymalı pırasa", "Peynirli makarna", "Ezogelin çorbası", "Yoğurt"],
  "2026-12-28": ["Et kavurma", "Pirinç pilavı", "Toyga çorbası", "Tulumba"],
  "2026-12-29": ["Etli patates", "Bulgur pilavı", "Turşu", "Yoğurt"],
  "2026-12-30": ["Antep tava", "Makarna", "Mercimek çorbası", "Tahin helva"],
  "2026-12-31": ["Etli nohut", "Pirinç pilavı", "Turşu", "Yoğurt"],
  "2027-01-04": ["Etli kuru fasulye", "Tel şehriyeli pirinç pilavı", "Turşu", "Yoğurt"],
  "2027-01-05": ["Hamburger köfte", "Makarna", "Terbiyeli havuç çorbası", "Tulumba tatlısı"],
  "2027-01-06": ["Tavuk kavurma", "Bulgur pilavı", "Mercimek çorbası", "Havuç tarator"],
  "2027-01-07": ["Etli taze fasulye", "Garnitürlü pirinç pilavı", "Tarhana çorbası", "Yoğurt"],
  "2027-01-08": ["Tas kebap", "Arpa şehriyeli bulgur pilavı", "Ezogelin çorbası", "Tahin helva"]
};

/* Üniversite Evi besin değerleri (unievi.firat.edu.tr'deki tablodan).
   Her yemek: [kcal, protein g, karbonhidrat g, yağ g] — sıra menüdeki yemek sırasıyla aynı.
   null = sitede yazmıyor. t = günün toplamı (bir öğün). */
const uniEviBesin = {
  "2026-11-02": { y: [[250, 10.1, 26.5, 11.5], [336, 4.7, 51, 12.6], [183, 7.9, 22.8, 6.7], [246, 3, 27, 14]], t: [1015, 25.7, 127.3, 44.8] },
  "2026-11-04": { y: [[309, 15.4, 15.5, 20.6], [354, 10.7, 47.4, 13.5], [115, 1.8, 12.8, 6.3], [123, 1.3, 6.3, 10.3]], t: [901, 29.2, 82, 50.7] },
  "2026-11-05": { y: [[350, 17.4, 38.2, 14.2], [326, 4.1, 49.1, 12.6], [22, 1.3, 2, 1], [212, 3.4, 17, 14.5]], t: [910, 26.2, 106.3, 42.3] },
  "2026-11-06": { y: [[348, 16.9, 18.1, 23.1], [291, 6.5, 37.2, 12.9], [115, 3.3, 12.4, 5.8], [60, null, 15, null]], t: [814, 26.7, 82.7, 41.8] },
  "2026-11-09": { y: [[336, 19.1, 27.8, 16.5], [326, 4.1, 49.1, 12.6], [22, 1.3, 2, 1], [60, null, 15, null]], t: [744, 24.5, 93.9, 30.1] },
  "2026-11-10": { y: [[303, 14.7, 25.7, 15.7], [291, 6.5, 37.2, 12.9], [115, 3.3, 12.4, 5.8], [212, 3.4, 17, 14.5]], t: [921, 27.9, 92.3, 48.9] },
  "2026-11-11": { y: [[385, 35, 16.3, 20], [326, 4.1, 49.1, 12.6], [183, 7.9, 22.8, 6.7], [64, 3, 4.5, 3.8]], t: [958, 50, 92.7, 43.1] },
  "2026-11-12": { y: [[201, 9.6, 13.9, 11.9], [337, 7.1, 12.1, 49.9], [115, 1.8, 12.8, 6.3], [60, null, 15, null]], t: [713, 18.5, 53.8, 68.1] },
  "2026-11-13": { y: [[339, 19.6, 21.7, 16.3], [326, 4.1, 49.1, 12.6], [183, 7.9, 22.8, 6.7], [430, 6.5, 70.2, 13.7]], t: [1278, 38.1, 163.8, 49.3] },
  "2026-11-16": { y: [[400, 20, 10, 10], [355, 10.7, 47.4, 13.5], [183, 7.9, 22.8, 6.7], [64, 3, 4.5, 3.8]], t: [1002, 41.6, 84.7, 34] },
  "2026-11-17": { y: [[309, 15.4, 15.5, 20.6], [326, 4.1, 49.1, 12.6], [183, 7.9, 22.8, 6.7], [72, 4, 5.6, 3.6]], t: [890, 31.4, 93, 43.5] },
  "2026-11-18": { y: [[480, 50, null, 30], [183, 7.9, 22.8, 6.7], [123, 1.3, 6.3, 10.3], [212, 3.4, 17, 14.5]], t: [998, 62.6, 46.1, 61.5] },
  "2026-11-19": { y: [[300, 15.1, 22.1, 16.8], [114, 1.2, 13.4, 6.2], [528, 6.7, 76, 21.9], [64, 3, 4.5, 3.8]], t: [1006, 26, 116, 48.7] },
  "2026-11-20": { y: [[187, 11.3, 9.1, 11.7], [326, 4.1, 49.1, 12.6], [184, 7.9, 22.8, 6.7], [60, null, 15, null]], t: [757, 23.3, 96, 31] },
  "2026-11-23": { y: [[336, 19.1, 27.8, 16.5], [326, 4.1, 49.1, 12.6], [22, 1.3, 2, 1], [60, null, 15, null]], t: [744, 24.5, 93.9, 30.1] },
  "2026-11-24": { y: [[343, 14.6, 24.8, 20.6], [354, 10.7, 47.4, 13.5], [20, 15, 5, 4.9], [430, 6.5, 70.2, 13.7]], t: [1147, 46.8, 147.4, 52.7] },
  "2026-11-25": { y: [[385, 35, 16.3, 20], [291, 6.5, 37.2, 12.9], [183, 7.9, 22.8, 6.7], [64, 3, 4.5, 3.8]], t: [923, 52.4, 80.8, 43.4] },
  "2026-11-26": { y: [[222, 11.1, 17.9, 11.8], [326, 4.1, 49.1, 12.6], [115, 1.8, 12.8, 6.3], [60, null, 15, null]], t: [723, 17, 94.8, 30.7] },
  "2026-11-27": { y: [[406, 17.2, 14.6, 31], [291, 6.5, 37.2, 12.9], [115, 1.8, 12.8, 6.3], [72, 4, 5.6, 3.6]], t: [884, 29.5, 70.2, 53.8] },
  "2026-11-30": { y: [[298, 18.3, 29.2, 12], [291, 6.5, 37.2, 12.9], [115, 3.3, 12.4, 5.8], [528, 6.7, 76, 21.9]], t: [1232, 34.8, 154.8, 52.6] },
  "2026-12-01": { y: [[259, 26.2, 14.9, 10.5], [326, 4.1, 49.1, 12.6], [123, 1.3, 6.3, 10.3], [60, null, 15, null]], t: [768, 31.6, 85.3, 33.4] },
  "2026-12-02": { y: [[187, 11.3, 9.1, 11.7], [291, 6.5, 37.2, 12.9], [20, 15, 5, 4.9], [64, 3, 4.5, 3.8]], t: [562, 35.8, 55.8, 33.3] },
  "2026-12-03": { y: [[460, 48, null, 30], [275, 11.5, 36, 12.5], [183, 7.9, 22.8, 6.7], [246, 3, 27, 14]], t: [1164, 70.4, 85.8, 63.2] },
  "2026-12-04": { y: [[267, 7.8, 25.2, 15], [326, 4.1, 49.1, 12.6], [123, 1.3, 6.3, 10.3], [60, null, 15, null]], t: [776, 13.2, 95.6, 37.9] },
  "2026-12-07": { y: [[326, 17.1, 16, 21.5], [291, 6.5, 37.2, 12.9], [183, 7.9, 22.8, 6.7], [430, 6.5, 70.2, 13.7]], t: [1230, 38, 146.2, 54.8] },
  "2026-12-08": { y: [[385, 35, 16.3, 20], [326, 4.1, 49.1, 12.6], [183, 7.9, 22.8, 6.7], [64, 3, 4.5, 3.8]], t: [958, 50, 92.7, 43.1] },
  "2026-12-09": { y: [[222, 11.1, 17.9, 11.8], [291, 6.5, 37.2, 12.9], [115, 1.8, 12.8, 6.3], [212, 3.4, 17, 14.5]], t: [840, 22.8, 84.9, 45.5] },
  "2026-12-10": { y: [[231, 12.8, 13, 14.2], [355, 10.7, 47.4, 13.5], [20, 15, 5, 4.9], [524, 6.7, 76, 21.9]], t: [1130, 45.2, 141.4, 54.5] },
  "2026-12-11": { y: [[298, 18.3, 29.2, 12], [326, 4.1, 49.1, 12.6], [183, 7.9, 22.8, 6.7], [60, null, 15, null]], t: [867, 30.3, 116.1, 31.3] },
  "2026-12-14": { y: [[267, 7.8, 25.2, 15], [400, 20, 10, 10], [123, 1.3, 6.3, 10.3], [72, 4, 5.6, 3.6]], t: [862, 33.1, 47.1, 38.9] },
  "2026-12-15": { y: [[303, 14.7, 25.7, 15.7], [291, 6.5, 37.2, 12.9], [115, 3.3, 12.4, 5.8], [212, 3.4, 17, 14.5]], t: [921, 27.9, 92.3, 48.9] },
  "2026-12-16": { y: [[385, 35, 16.3, 20], [355, 10.7, 47.4, 13.5], [184, 7.9, 22.8, 6.7], [64, 3, 4.5, 3.8]], t: [988, 56.6, 91, 44] },
  "2026-12-17": { y: [[336, 19.1, 27.8, 16.5], [326, 4.1, 49.1, 12.6], [22, 1.3, 2, 1], [60, null, 15, null]], t: [744, 24.5, 93.9, 30.1] },
  "2026-12-18": { y: [[201, 9.6, 13.9, 11.9], [291, 6.5, 37.2, 12.9], [183, 7.9, 22.8, 6.7], [131, 4.5, 9.4, 8.4]], t: [806, 28.5, 83.3, 39.9] },
  "2026-12-21": { y: [[406, 17.2, 14.6, 31], [291, 6.5, 37.2, 12.9], [115, 3.3, 12.4, 5.8], [60, null, 15, null]], t: [872, 27, 79.2, 49.7] },
  "2026-12-22": { y: [[222, 11.1, 17.9, 11.8], [326, 4.1, 49.1, 12.6], [183, 7.9, 22.8, 6.7], [430, 6.5, 70.2, 13.7]], t: [1161, 29.6, 160, 44.8] },
  "2026-12-23": { y: [[460, 48, null, 30], [114, 1.2, 13.4, 6.2], [123, 1.3, 6.3, 10.3], [212, 3.4, 17, 14.5]], t: [909, 53.9, 36.7, 61] },
  "2026-12-24": { y: [[237, 17.6, 4.3, 16.6], [326, 4.1, 49.1, 12.6], [246, 3, 27, 14], [72, 4, 5.6, 3.6]], t: [881, 28.7, 86, 46.8] },
  "2026-12-25": { y: [[187, 11.3, 9.1, 11.7], [354, 10.7, 47.4, 13.5], [115, 1.8, 12.8, 6.3], [64, 3, 4.5, 3.8]], t: [720, 26.8, 73.8, 35.3] },
  "2026-12-28": { y: [[339, 19.6, 21.7, 16.3], [326, 4.1, 49.1, 12.6], [115, 3.3, 12.4, 5.8], [430, 6.5, 70.2, 13.7]], t: [1210, 33.5, 153.4, 48.4] },
  "2026-12-29": { y: [[250, 10.1, 26.5, 11.5], [291, 6.5, 37.2, 12.9], [22, 1.3, 2, 1], [64, 3, 4.5, 3.8]], t: [627, 20.9, 70.2, 29.2] },
  "2026-12-30": { y: [[400, 20, 10, 10], [355, 10.7, 47.4, 13.5], [183, 7.9, 22.8, 6.7], [212, 3.4, 17, 14.5]], t: [1150, 42, 97.2, 44.7] },
  "2026-12-31": { y: [[350, 17.4, 38.2, 14.2], [326, 4.1, 49.1, 12.6], [22, 1.3, 2, 1], [64, 3, 4.5, 3.8]], t: [762, 25.8, 93.8, 31.6] },
  "2027-01-04": { y: [[336, 19.1, 27.8, 16.5], [326, 4.1, 49.1, 12.6], [22, 1.3, 2, 1], [64, 3, 4.5, 3.8]], t: [748, 27.5, 83.4, 33.9] },
  "2027-01-05": { y: [[309, 15.4, 15.5, 20.6], [355, 10.7, 47.4, 13.5], [183, 7.9, 22.8, 6.7], [430, 6.5, 70.2, 13.7]], t: [1277, 40.5, 155.9, 54.5] },
  "2027-01-06": { y: [[385, 35, 16.3, 20], [291, 6.5, 37.2, 12.9], [183, 7.9, 22.8, 6.7], [64, 3, 4.5, 3.8]], t: [923, 52.4, 80.8, 43.4] },
  "2027-01-07": { y: [[222, 11.1, 17.9, 11.8], [326, 4.1, 49.1, 12.6], [183, 7.9, 22.8, 6.7], [64, 3, 4.5, 3.8]], t: [795, 26.1, 94.3, 34.9] },
  "2027-01-08": { y: [[237, 17.6, 4.3, 16.6], [291, 6.5, 37.2, 12.9], [115, 1.8, 12.8, 6.3], [212, 3.4, 17, 14.5]], t: [855, 29.3, 71.3, 50.3] }
};
/* Üniversite Evi'nin kapalı olduğu özel günler */
const uniEviKapali = { "2026-10-29": "29 Ekim Cumhuriyet Bayramı", "2027-01-01": "Yılbaşı" };

/* YBS dersleri — 2026-2027 güz dönemi ders programına göre (seçmeli ve staj dersleri hariç)
   link: ders sayfası ("ders.html?d=ybs/SINIF/klasor") ya da tek bir PDF ("notlar/ybs/2/dosya.pdf")
   link boşsa ders "Yakında" olarak görünür.
   Yeni ders: { kod: "", ad: "Ders adı", gun: "", saat: "", hoca: "", yer: "", link: "" }, */
const ybsDersleri = {
  1: [
    { kod: "YBS1105", ad: "Bilişim Sistemleri ve Teknolojilerine Giriş", gun: "Salı", saat: "13:15–17:00", hoca: "Dr. Öğr. Üyesi Yeşim Ülgen Sönmez", yer: "ENF LAB 2", link: "ders.html?d=ybs/1/bilisim-sistemleri" },
    { kod: "", ad: "Veri Tabanına Giriş", donem: 2, gun: "", saat: "", hoca: "", yer: "", link: "ders.html?d=ybs/1/veri-tabanina-giris" },
    { kod: "", ad: "Nesne Tabanlı Programlama I", donem: 2, gun: "", saat: "", hoca: "", yer: "", link: "ders.html?d=ybs/1/nesne-tabanli-programlama-1" },
    { kod: "YBS1107", ad: "Algoritma ve Programlamaya Giriş", gun: "Pazartesi", saat: "08:15–12:00", hoca: "Doç. Dr. Mesut Toğaçar", yer: "ENF LAB 2", link: "ders.html?d=ybs/1/algoritma" },
    { kod: "YBS1111", ad: "Muhasebe I", gun: "Pazartesi", saat: "13:15–16:00", hoca: "Doç. Dr. Meltem Gül", yer: "Çevre Amfi 3", link: "" },
    { kod: "YBS1103", ad: "İşletme Yönetimi", gun: "Perşembe", saat: "09:15–12:00", hoca: "Doç. Dr. Cem Ayden", yer: "Kimya Amfi 4", link: "" },
    { kod: "İKT1101", ad: "Mikro İktisat", gun: "Perşembe", saat: "13:15–16:00", hoca: "Doç. Dr. Yunus Gülcü", yer: "Kimya Amfi 4", link: "ders.html?d=ybs/1/mikro-iktisat" },
    { kod: "YBS1109", ad: "İşletme Matematiği", gun: "Cuma", saat: "09:15–12:00", hoca: "Öğr. Gör. Tuba Şekerci", yer: "Kimya Amfi 4", link: "" },
    { kod: "YDİ107", ad: "İngilizce I", gun: "", saat: "", hoca: "", yer: "", link: "ders.html?d=ortak/ingilizce-1" }
  ],
  2: [
    { kod: "", ad: "Atatürk İlkeleri ve İnkılap Tarihi I", gun: "", saat: "", hoca: "Rahmi Doğanay", yer: "", link: "ders.html?d=ortak/inkilap-tarihi-1" },
    { kod: "YBS2103", ad: "İstatistik", gun: "Perşembe", saat: "09:15–12:00", hoca: "Dr. Öğr. Üyesi Yunus Emre Gür", yer: "Çevre Derslik 3", link: "ders.html?d=ybs/2/istatistik" },
    { kod: "YBS2101", ad: "Finansal Yönetim", gun: "Salı", saat: "13:15–16:00", hoca: "Dr. Öğr. Üyesi Emre Bulut", yer: "Seminer Salonu", link: "ders.html?d=ybs/2/finansal-yonetim" },
    { kod: "YBS2105", ad: "Web Tabanlı Uygulamalar", gun: "Pazartesi", saat: "13:15–17:00", hoca: "Dr. Öğr. Üyesi Yeşim Ülgen Sönmez", yer: "ENF LAB 2", link: "ders.html?d=ybs/2/web-tabanli-uygulamalar" },
    { kod: "YBS2109", ad: "Nesne Tabanlı Programlama II", gun: "Salı", saat: "08:15–12:00", hoca: "Doç. Dr. Mesut Toğaçar", yer: "ENF LAB 2", link: "ders.html?d=ybs/2/nesne-tabanli-programlama-2" },
    { kod: "YBS2113", ad: "Sosyal Medya Analizi", gun: "Perşembe", saat: "13:15–17:00", hoca: "Doç. Dr. Seda Özer Şanal", yer: "Çevre Derslik 3", link: "ders.html?d=ybs/2/sosyal-medya-analizi" },
    { kod: "YBS2115", ad: "Grafik Tasarımı ve Animasyon", gun: "Cuma", saat: "08:15–12:00", hoca: "Dr. Öğr. Üyesi Abdullah Şener", yer: "ENF LAB 2", link: "ders.html?d=ybs/2/grafik-tasarimi-ve-animasyon" },
    { kod: "YBS2107", ad: "Pazarlama İlkeleri", gun: "Cuma", saat: "13:15–16:00", hoca: "Dr. Öğr. Üyesi Yunus Emre Gür", yer: "Sosyal Hizmetler Amfi 4", link: "ders.html?d=ybs/2/pazarlama-ilkeleri" }
  ],
  3: [
    { kod: "YBS301", ad: "Sistem Analizi ve Tasarımı", gun: "Pazartesi", saat: "09:15–12:00", hoca: "Dr. Öğr. Üyesi Abdullah Şener", yer: "Çalışma Ekonomisi Derslik 1", link: "" },
    { kod: "YBS311", ad: "Proje Yönetimi", gun: "Pazartesi", saat: "13:15–16:00", hoca: "Doç. Dr. Seda Özer Şanal", yer: "Çevre Derslik 3", link: "" },
    { kod: "YBS309", ad: "Yöneylem Araştırması", gun: "Çarşamba", saat: "09:15–12:00", hoca: "Doç. Dr. Ahmed İhsan Şimşek", yer: "Kimya Amfi 4", link: "" },
    { kod: "YBS307", ad: "Bilişim Hukuku", gun: "Çarşamba", saat: "13:15–16:00", hoca: "Öğr. Gör. Murat Bal", yer: "Kimya Amfi 4", link: "" },
    { kod: "YBS305", ad: "Veri Tabanı Sistemleri", gun: "Perşembe", saat: "08:15–12:00", hoca: "Dr. Öğr. Üyesi Yeşim Ülgen Sönmez", yer: "ENF LAB 2" },
    { kod: "YBS303", ad: "Veri Madenciliği", gun: "Perşembe", saat: "13:15–17:00", hoca: "Dr. Öğr. Üyesi Yunus Emre Gür", yer: "ENF LAB 2", link: "" }
  ],
  4: [
    { kod: "YBS409", ad: "Stratejik Yönetim", gun: "Pazartesi", saat: "09:15–12:00", hoca: "Doç. Dr. Cem Ayden", yer: "Çevre Derslik 3", link: "" },
    { kod: "YBS419", ad: "Teknolojik Liderlik ve Motivasyon", gun: "Pazartesi", saat: "13:15–16:00", hoca: "Dr. Öğr. Üyesi Hatice Gökçe Demirel", yer: "Seminer Salonu", link: "" },
    { kod: "YBS405", ad: "İşletmeler için Karar Destek Sistemleri", gun: "Salı", saat: "09:15–12:00", hoca: "Doç. Dr. Ahmed İhsan Şimşek", yer: "Çevre Derslik 3", link: "" },
    { kod: "YBS403", ad: "Müşteri İlişkileri Yönetimi", gun: "Salı", saat: "13:15–16:00", hoca: "Prof. Dr. Atilla Yücel", yer: "Çevre Derslik 3", link: "" },
    { kod: "YBS421", ad: "Yapay Zekâ", gun: "Çarşamba", saat: "09:15–12:00", hoca: "Dr. Öğr. Üyesi Abdullah Şener", yer: "ENF LAB 2", link: "" },
    { kod: "YBS411", ad: "Girişimcilik", gun: "Perşembe", saat: "09:15–12:00", hoca: "Öğr. Gör. Naim Aslanmirza", yer: "Seminer Salonu", link: "" },
    { kod: "YBS415", ad: "Bilgi Sistemleri Güvenliği ve Risk Yönetimi", gun: "Cuma", saat: "09:15–12:00", hoca: "Dr. Öğr. Üyesi Yunus Emre Gür", yer: "Sosyal Hizmetler Amfi 4", link: "" },
    { kod: "YBS417", ad: "Bilişim Toplumu ve E-Devlet", gun: "Cuma", saat: "13:15–16:00", hoca: "Doç. Dr. Seda Özer Şanal", yer: "Seminer Salonu", link: "" }
  ]
};

/* Akademik takvim 2026–2027 (Fırat Üniversitesi genel akademik takvimi)
   tur: sinav | tatil | kayit | donem
   yarim: true → ilk gün arife (yarım gün)
   tahmini: true → takvimdeki hafta kuralına göre hesaplandı */
const donemler = [
  { ad: "Güz dönemi",   bas: "2026-09-21", bit: "2026-12-31" },
  { ad: "Bahar dönemi", bas: "2027-02-08", bit: "2027-05-30" }
];

const takvim = [
  { ad: "Ders kaydı ve harç ödeme",            bas: "2026-09-11", bit: "2026-09-17", tur: "kayit" },
  { ad: "Güz dönemi dersleri başlıyor",        bas: "2026-09-21", tur: "donem" },
  { ad: "Ders ekle-bırak",                     bas: "2026-09-30", bit: "2026-10-02", tur: "kayit" },
  { ad: "Muafiyet ve mazeretli kayıt son gün", bas: "2026-10-02", tur: "kayit" },
  { ad: "Geçici izin için son başvuru",        bas: "2026-10-09", tur: "kayit" },
  { ad: "Cumhuriyet Bayramı",                  bas: "2026-10-28", bit: "2026-10-29", tur: "tatil", yarim: true },
  { ad: "Ara sınavlar (vizeler)",              bas: "2026-11-09", bit: "2026-11-25", tur: "sinav" },
  { ad: "Mazeret sınavları",                   bas: "2026-12-14", bit: "2026-12-27", tur: "sinav", tahmini: true },
  { ad: "Güz dönemi derslerin sonu",           bas: "2026-12-31", tur: "donem" },
  { ad: "Yılbaşı",                             bas: "2027-01-01", tur: "tatil" },
  { ad: "Final sınavları",                     bas: "2027-01-04", bit: "2027-01-17", tur: "sinav" },
  { ad: "Bütünleme sınavları",                 bas: "2027-01-25", bit: "2027-01-31", tur: "sinav" },
  { ad: "Bahar ders kaydı ve harç ödeme",      bas: "2027-02-01", bit: "2027-02-04", tur: "kayit" },
  { ad: "Başarı sıralaması %10 listesi",       bas: "2027-02-04", tur: "kayit" },
  { ad: "Tek ders sınavı",                     bas: "2027-02-05", tur: "sinav" },
  { ad: "Bahar dönemi dersleri başlıyor",      bas: "2027-02-08", tur: "donem" },
  { ad: "Ders ekle-bırak",                     bas: "2027-02-17", bit: "2027-02-19", tur: "kayit" },
  { ad: "Mazeretli kayıt son gün",             bas: "2027-02-19", tur: "kayit" },
  { ad: "Geçici izin için son başvuru",        bas: "2027-02-26", tur: "kayit" },
  { ad: "Ramazan Bayramı",                     bas: "2027-03-08", bit: "2027-03-11", tur: "tatil", yarim: true },
  { ad: "Ara sınavlar (vizeler)",              bas: "2027-03-29", bit: "2027-04-11", tur: "sinav", tahmini: true },
  { ad: "23 Nisan",                            bas: "2027-04-23", tur: "tatil" },
  { ad: "1 Mayıs",                             bas: "2027-05-01", tur: "tatil" },
  { ad: "Mazeret sınavları",                   bas: "2027-05-03", bit: "2027-05-16", tur: "sinav", tahmini: true },
  { ad: "Kurban Bayramı ve 19 Mayıs",          bas: "2027-05-15", bit: "2027-05-19", tur: "tatil", yarim: true },
  { ad: "Bahar dönemi derslerin sonu",         bas: "2027-05-30", tur: "donem" },
  { ad: "Final sınavları",                     bas: "2027-05-31", bit: "2027-06-13", tur: "sinav" },
  { ad: "Bütünleme sınavları",                 bas: "2027-06-21", bit: "2027-06-27", tur: "sinav" },
  { ad: "Mezuniyet sınavı",                    bas: "2027-07-05", bit: "2027-07-06", tur: "sinav" },
  { ad: "Başarı sıralaması %10 listesi",       bas: "2027-07-09", tur: "kayit" },
  { ad: "15 Temmuz",                           bas: "2027-07-15", tur: "tatil" },
  { ad: "30 Ağustos Zafer Bayramı",            bas: "2027-08-30", tur: "tatil" }
];

/* =====================================================================
   AKADEMİK PROFİL (Ayarlar → Bölüm ve sınıf)
   YBS / diğer bölümler: yukarıdaki genel akademik takvim.
   Tıp: F.Ü. Tıp Fakültesi 2026-2027 eğitim rehberleri (1., 2. ve 3. sınıf) — ders kurulları dönem sayılır.
   ===================================================================== */
const YBS_TAKVIM = takvim.map(o => ({ ...o }));
const YBS_DONEMLER = donemler.map(o => ({ ...o }));
// F.Ü. Tıp Fakültesi 2026-2027 akademik takvimindeki resmî tatiller (genel takvimden birkaç günde ayrılır)
const TIP_RESMI_TATIL = [
  { ad: "Cumhuriyet Bayramı", bas: "2026-10-28", bit: "2026-10-29", tur: "tatil", yarim: true },
  { ad: "Yılbaşı", bas: "2027-01-01", tur: "tatil" },
  { ad: "Ramazan Bayramı", bas: "2027-03-09", bit: "2027-03-11", tur: "tatil", yarim: true },
  { ad: "23 Nisan", bas: "2027-04-23", tur: "tatil" },
  { ad: "1 Mayıs", bas: "2027-05-01", tur: "tatil" },
  { ad: "Kurban Bayramı ve 19 Mayıs", bas: "2027-05-16", bit: "2027-05-19", tur: "tatil", yarim: true },
  { ad: "15 Temmuz", bas: "2027-07-15", tur: "tatil" },
  { ad: "30 Ağustos Zafer Bayramı", bas: "2027-08-30", tur: "tatil" }
];
const TIP_SINIFLAR = {
  1: {
    kurullar: [
      ["I. Ders Kurulu", "2026-09-21", "2026-11-20"], ["II. Ders Kurulu", "2026-11-23", "2027-01-15"],
      ["III. Ders Kurulu", "2027-02-01", "2027-03-26"], ["IV. Ders Kurulu", "2027-03-29", "2027-05-28"]],
    olaylar: [
      { ad: "I. Kurul sınavı", bas: "2026-11-20", tur: "sinav" }, { ad: "II. Kurul sınavı", bas: "2027-01-15", tur: "sinav" },
      { ad: "Yarıyıl tatili", bas: "2027-01-18", bit: "2027-01-29", tur: "tatil" },
      { ad: "III. Kurul sınavı", bas: "2027-03-26", tur: "sinav" }, { ad: "IV. Kurul sınavı", bas: "2027-05-28", tur: "sinav" },
      { ad: "Yılsonu derslerin bitişi", bas: "2027-05-28", tur: "donem" },
      { ad: "Mazeret sınavları", bas: "2027-06-04", tur: "sinav" },
      { ad: "Türkçe ve İngilizce final sınavı", bas: "2027-06-07", tur: "sinav" },
      { ad: "Pratik genel sınavlar", bas: "2027-06-09", tur: "sinav" },
      { ad: "Teorik genel sınavlar", bas: "2027-06-11", tur: "sinav" },
      { ad: "Türkçe ve İngilizce bütünleme", bas: "2027-06-25", tur: "sinav" },
      { ad: "Pratik bütünleme sınavları", bas: "2027-06-30", tur: "sinav" },
      { ad: "Teorik bütünleme sınavları", bas: "2027-07-02", tur: "sinav" }]
  },
  2: {
    kurullar: [
      ["I. Ders Kurulu · Doku Biyolojisi", "2026-09-07", "2026-10-16"], ["II. Ders Kurulu · Solunum ve Dolaşım", "2026-10-19", "2026-11-27"],
      ["III. Ders Kurulu · Sindirim, Metabolizma ve Mikrobiyoloji", "2026-11-30", "2027-01-15"],
      ["IV. Ders Kurulu · Sinir ve Beş Duyu", "2027-02-01", "2027-03-26"], ["V. Ders Kurulu · Endokrin ve Ürogenital", "2027-03-29", "2027-05-28"]],
    olaylar: [
      { ad: "I. Kurul sınavı", bas: "2026-10-16", tur: "sinav" }, { ad: "II. Kurul sınavı", bas: "2026-11-27", tur: "sinav" },
      { ad: "III. Kurul sınavı", bas: "2027-01-15", tur: "sinav" },
      { ad: "Yarıyıl tatili", bas: "2027-01-18", bit: "2027-01-29", tur: "tatil" },
      { ad: "IV. Kurul sınavı", bas: "2027-03-26", tur: "sinav" }, { ad: "V. Kurul sınavı", bas: "2027-05-28", tur: "sinav" },
      { ad: "Yılsonu derslerin bitişi", bas: "2027-05-28", tur: "donem" },
      { ad: "Mazeret sınavları", bas: "2027-06-03", bit: "2027-06-04", tur: "sinav" },
      { ad: "İnkılap Tarihi ve İngilizce final", bas: "2027-06-07", tur: "sinav" },
      { ad: "Pratik genel sınavlar", bas: "2027-06-08", tur: "sinav" },
      { ad: "Teorik genel sınavlar", bas: "2027-06-11", tur: "sinav" },
      { ad: "İnkılap Tarihi ve İngilizce bütünleme", bas: "2027-06-21", tur: "sinav" },
      { ad: "Pratik bütünleme sınavları", bas: "2027-06-29", tur: "sinav" },
      { ad: "Teorik bütünleme sınavları", bas: "2027-07-02", tur: "sinav" }]
  },
  3: {
    kurullar: [
      ["1. Ders Kurulu", "2026-09-07", "2026-10-02"], ["2. Ders Kurulu", "2026-10-05", "2026-10-30"],
      ["3. Ders Kurulu", "2026-11-02", "2026-12-25"], ["4. Ders Kurulu", "2027-01-11", "2027-02-05"],
      ["5. Ders Kurulu", "2027-02-08", "2027-03-26"], ["6. Ders Kurulu", "2027-03-29", "2027-04-23"],
      ["7. Ders Kurulu", "2027-04-26", "2027-05-28"]],
    olaylar: [
      { ad: "1. Kurul sınavı", bas: "2026-10-02", tur: "sinav" }, { ad: "2. Kurul sınavı", bas: "2026-10-30", tur: "sinav" },
      { ad: "3. Kurul sınavı", bas: "2026-12-25", tur: "sinav" },
      { ad: "Ara tatil", bas: "2026-12-28", bit: "2027-01-08", tur: "tatil" },
      { ad: "4. Kurul sınavı", bas: "2027-02-05", tur: "sinav" }, { ad: "5. Kurul sınavı", bas: "2027-03-25", tur: "sinav" },
      { ad: "6. Kurul sınavı", bas: "2027-04-22", tur: "sinav" }, { ad: "7. Kurul sınavı", bas: "2027-05-27", tur: "sinav" },
      { ad: "Yılsonu derslerin bitişi", bas: "2027-05-28", tur: "donem" },
      { ad: "Mazeret sınavları", bas: "2027-06-02", bit: "2027-06-03", tur: "sinav" },
      { ad: "Teorik genel sınavlar", bas: "2027-06-10", tur: "sinav" },
      { ad: "Teorik bütünleme sınavları", bas: "2027-07-01", tur: "sinav" }]
  },
  /* 4-6. sınıf: kurul yok, klinik uygulama/staj; yalnızca fakültenin akademik takvimindeki tarihler */
  4: {
    kurullar: [["4. sınıf eğitim yılı", "2026-09-07", "2027-06-18"]],
    olaylar: [
      { ad: "Hazır bulunuşluk sınavı", bas: "2026-09-10", tur: "sinav" },
      { ad: "Ara tatil", bas: "2027-01-25", bit: "2027-01-29", tur: "tatil" },
      { ad: "Yılsonu derslerin bitişi", bas: "2027-06-18", tur: "donem" },
      { ad: "Bütünleme sınavları", bas: "2027-06-28", bit: "2027-07-23", tur: "sinav" }]
  },
  5: {
    kurullar: [["5. sınıf eğitim yılı", "2026-08-24", "2027-05-28"]],
    olaylar: [
      { ad: "Ara tatil", bas: "2027-01-18", bit: "2027-01-22", tur: "tatil" },
      { ad: "Yılsonu derslerin bitişi", bas: "2027-05-28", tur: "donem" },
      { ad: "Bütünleme sınavları", bas: "2027-06-08", bit: "2027-06-18", tur: "sinav" }]
  },
  6: {
    kurullar: [["İnternlik dönemi", "2026-07-01", "2027-06-30"]],
    olaylar: [{ ad: "Mezuniyet", bas: "2027-06-30", tur: "donem" }]
  }
};
function akademikProfil() {
  /* kc-birim: seçilen bölümün adı. "Tıp" ve "Yönetim Bilişim Sistemleri" dışındakilerde genel akademik takvim kullanılır. */
  let birim = "", s = "1", og = "1", sube = "0";
  try {
    birim = localStorage.getItem("kc-birim") || "";
    s = localStorage.getItem("kc-sinif") || "1";
    og = localStorage.getItem("kc-ogretim") === "2" ? "2" : "1";
    sube = ["1", "2"].includes(localStorage.getItem("kc-sube")) ? localStorage.getItem("kc-sube") : "0";
    if (!birim && localStorage.getItem("kc-bolum") === "tip") birim = "Tıp";
  } catch (e) {}
  const bolum = birim === "Tıp" ? "tip" : birim === "Yönetim Bilişim Sistemleri" ? "ybs" : birim === "Adli Bilişim Mühendisliği" ? "adli" : "genel";
  const max = bolum === "tip" ? 6 : 4;
  if (!(bolum === "tip" ? TIP_SINIFLAR[s] : (bolum !== "genel" && ["1", "2", "3", "4"].includes(s)))) s = "1";
  return { bolum, birim, sinif: s, max, ogretim: og, sube };
}
/* takvim ve donemler dizilerini yerinde değiştirir (diğer fonksiyonlar bu dizilere bakar) */
function akademikUygula() {
  const p = akademikProfil();
  takvim.length = 0; donemler.length = 0;
  if (p.bolum === "tip") {
    const t = TIP_SINIFLAR[p.sinif];
    t.kurullar.forEach(k => { donemler.push({ ad: k[0], bas: k[1], bit: k[2] }); takvim.push({ ad: k[0] + " başlıyor", bas: k[1], tur: "donem" }); });
    takvim.push(...t.olaylar.map(o => ({ ...o })), ...TIP_RESMI_TATIL.map(o => ({ ...o })));
  } else {
    donemler.push(...YBS_DONEMLER.map(o => ({ ...o })));
    takvim.push(...YBS_TAKVIM.map(o => ({ ...o })));
  }
  takvim.sort((a, c) => a.bas < c.bas ? -1 : a.bas > c.bas ? 1 : 0);
  return p;
}
akademikUygula();
