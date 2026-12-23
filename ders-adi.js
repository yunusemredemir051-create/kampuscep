/* KampüsCepte — ders programındaki ham ders adlarını okunur hâle getirir (veri dosyaları değişmez).
   window.kcDersAdi(ad, hoca) → { ad, hoca, lab, grup, bos, sinav, parcalar }
   Anlamı kesin bilinmeyen kısaltmalar (ZIT Panel, CORE, DSBB, FİZ1111 gibi) olduğu gibi bırakılır; tahmin yazılmaz. */
(function () {
  "use strict";
  /* Sıra önemli: uzun ve özel olanlar önce. Son sütun yoksa kısaltma her yerde aynı açılır. */
  var TAM = {
    "Serbet Çalışma": "Serbest çalışma", "Aminoasit Met. Ve Boz": "Aminoasit Metabolizması ve Bozuklukları",
    "Biyokimya, Lab. Malz. Tan.": "Biyokimya: Laboratuvar Malzemelerinin Tanıtımı",
    "Aminoasitler: Fiziksel-Kimyasal Özel., Tepk. ve İzolasy.": "Aminoasitler: Fiziksel ve Kimyasal Özellikleri, Tepkimeleri ve İzolasyonu",
    "Peptid Bağı, Pep.ve Polipep. Polipep katlan.": "Peptid Bağı, Peptid ve Polipeptidler, Polipeptid Katlanması",
    "Proteinlerin Sentez Sonrası Kimy. Modifiky. Ve Yıkımı": "Proteinlerin Sentez Sonrası Kimyasal Modifikasyonu ve Yıkımı",
    "Ca ve P Met. D Vit. ve Kemik Yapımı": "Kalsiyum ve Fosfor Metabolizması, D Vitamini ve Kemik Yapımı",
    "Kan Akımının Dokularda Lokal ve Hum. Kont.": "Kan Akımının Dokularda Lokal ve Hümoral Kontrolü",
    "Kapak Hast. Fizyopat. Ve Dol. Şoku": "Kapak Hastalıkları Fizyopatolojisi ve Dolaşım Şoku",
    "Koroner Dol. Ve İskemik Kalp Hast. Fizyopat.": "Koroner Dolaşım ve İskemik Kalp Hastalıkları Fizyopatolojisi",
    "Sol. Sırasında Hacim ve Basınç Değiş. Sol. İşi": "Solunum Sırasında Hacim ve Basınç Değişimleri, Solunum İşi",
    "Işığın Eğri Yüzeyl. Kırılması ve Görüntü Ol.": "Işığın Eğri Yüzeylerde Kırılması ve Görüntü Oluşumu",
    "Kadın ve Erkek Genital Sist. Embr. Gel.": "Kadın ve Erkek Genital Sistem Embriyolojik Gelişimi",
    "Virusların İmm. Yan. Kaçış Mek.": "Virüslerin İmmün Yanıttan Kaçış Mekanizmaları", "Virusların İmm. Yan.Kaçış Mek.": "Virüslerin İmmün Yanıttan Kaçış Mekanizmaları",
    "Virusların Konağa Giriş Yol. Ve Yayıl.": "Virüslerin Konağa Giriş Yolları ve Yayılımı",
    "Viral Enf. Korunma Yönt.": "Viral Enfeksiyonlardan Korunma Yöntemleri",
    "Fos. İnfratemp. VeFos.Pterygo- palatina": "Fossa İnfratemporalis ve Fossa Pterygopalatina",
    "Omentum Maj. Min. Ve Bursa Omentalis": "Omentum Majus, Omentum Minus ve Bursa Omentalis",
    "Yüz Bölg. Embr. Gelişim Bozuklukları": "Yüz Bölgesi Embriyolojik Gelişim Bozuklukları",
    "Klinik Biyokim. Giriş, Örnek Topl. ve Sakl.": "Klinik Biyokimyaya Giriş, Örnek Toplama ve Saklama",
    "Vücut Sıvılarının Klinik Biyokim.": "Vücut Sıvılarının Klinik Biyokimyası",
    "Embriyol. Giriş, Tanım, Tarihçe, Kavramlar": "Embriyolojiye Giriş: Tanım, Tarihçe, Kavramlar",
    "Böbrekl. Kan Akımı ve Kont": "Böbreklerde Kan Akımı ve Kontrolü", "Böbrekl. Kan Akımı ve Kont.": "Böbreklerde Kan Akımı ve Kontrolü",
    "Bazal Gang. İşlevleri, Hipotalamusun Vejetatif İşl. / Nörolojik Hastalıklar Emine KAÇAR": "Bazal Ganglionların İşlevleri, Hipotalamusun Vejetatif İşlevleri / Nörolojik Hastalıklar Emine KAÇAR",
    "Beyin, Beyincik, M. Spinalis Hist.": "Beyin, Beyincik ve Medulla Spinalis Histolojisi",
    "Enfeksiyon Hast. Giriş ve Terminoloji": "Enfeksiyon Hastalıklarına Giriş ve Terminoloji",
    "Enfeksiyon Hast.ının Mikrobiyolojisi, Lab. inceleme için İstek Formu oluşturabilme": "Enfeksiyon Hastalıklarının Mikrobiyolojisi, Laboratuvar İncelemesi İçin İstek Formu Oluşturma",
    "Özefagus ve Diyafragmanın Cerrahi Hast. Giriş": "Özefagus ve Diyaframın Cerrahi Hastalıklarına Giriş",
    "Sülfonamidler ve Üriner Sistem Enf. Kullanılan İlaçlar": "Sülfonamidler ve Üriner Sistem Enfeksiyonlarında Kullanılan İlaçlar",
    "Art. Basınçta Böbr. Rolü ve Hipertansiyon": "Arteriyel Basınçta Böbreğin Rolü ve Hipertansiyon",
    "Glomerüler Filtr. Tubuler İşl.": "Glomerüler Filtrasyon ve Tübüler İşlevler",
    "Asit- Baz Dengesi ve Fiz. Tamp. Sist.": "Asit-Baz Dengesi ve Fizyolojik Tampon Sistemleri",
    "K, Ca, PO4, Mg Renal Düz.": "Potasyum, Kalsiyum, Fosfat ve Magnezyumun Renal Düzenlenmesi",
    "Uyku Fiz., Beyin Dalgaları, Epilepsi ve EEG Uyg.": "Uyku Fizyolojisi, Beyin Dalgaları, Epilepsi ve EEG Uygulaması",
    "Deri ve Eklenti Bezlerinin Geliş. ve Histolojisi": "Deri ve Eklenti Bezlerinin Gelişimi ve Histolojisi",
    "Gebeliğin Gelişimi ve Plasent. İşlevleri": "Gebeliğin Gelişimi ve Plasentanın İşlevleri", "Gebelikte Hormonal Fak. ve Doğum": "Gebelikte Hormonal Faktörler ve Doğum",
    "Solunum Sist. ve Böbreklerin Katılımı": "Solunum Sistemi ve Böbreklerin Katılımı", "Solunum Membr. Gazların Diff.": "Solunum Membranında Gazların Difüzyonu",
    "Sitogenetik Tek. Kromozom Eldesi ve Bantlama": "Sitogenetik Teknikler: Kromozom Eldesi ve Bantlama",
    "Sinyal İletiminin Gen. Prensipleri": "Sinyal İletiminin Genel Prensipleri", "Kanın Genel Fonk. ve Özellikleri": "Kanın Genel Fonksiyonları ve Özellikleri",
    "Bağırsakların Gros Anat. İnce Bağırsaklar": "Bağırsakların Gros Anatomisi, İnce Bağırsaklar", "Doğal İmmün Sist.Hücreleri": "Doğal İmmün Sistem Hücreleri",
    "Antijen Sun. Ve Temel Doku Uyg. Komp.": "Antijen Sunumu ve Temel Doku Uygunluk Kompleksi",
    "Duyu Resept. ve Duyuların Özell.": "Duyu Reseptörleri ve Duyuların Özellikleri", "İnsülin, Glukag. ve D. Mellitus": "İnsülin, Glukagon ve Diabetes Mellitus",
    "Tıpta Bilimsel Arş. Standartları ve Yöntemleri": "Tıpta Bilimsel Araştırma Standartları ve Yöntemleri", "Prolaktin ve Emzirme Dönemi Fizyol.": "Prolaktin ve Emzirme Dönemi Fizyolojisi",
    "Travma ve Doku Zed. Biyokimyası": "Travma ve Doku Zedelenmesi Biyokimyası", "Sinir Sist. Kısımları ve Genel Bilgiler": "Sinir Sisteminin Kısımları ve Genel Bilgiler",
    "Sık Görülen Tek Gen. Hast.-I": "Sık Görülen Tek Gen Hastalıkları I", "Sık Görülen Tek Gen. Hast.-II": "Sık Görülen Tek Gen Hastalıkları II", "Astım Ted. İlaçları": "Astım Tedavisinde Kullanılan İlaçlar",
    "Yılan ve Akrep Sokmalarının Takip ve Ted.": "Yılan ve Akrep Sokmalarının Takip ve Tedavisi", "İmmünogenet.": "İmmünogenetik", "Mide-Bağırsak Har. Ve Sekres": "Mide-Bağırsak Hareketleri ve Sekresyonu",
    "Ürogenital Sistem Hast. Klinik Mikrobiyolojisi": "Ürogenital Sistem Hastalıklarının Klinik Mikrobiyolojisi", "Hemodinamiğin Temel Kavr.": "Hemodinamiğin Temel Kavramları",
    "Purin Metabolizması Hast.": "Pürin Metabolizması Hastalıkları", "Erkek Cins. Hor. ve Testesteron Z. D. ÖZ": "Erkek Cinsiyet Hormonları ve Testosteron Z. D. ÖZ", "Özel Doku Hor. ve Fon. Boz. Necip İLHAN": "Özel Doku Hormonları ve Fonksiyon Bozuklukları Necip İLHAN",
    "Korelasyon ve Basit Doğ.Reg.Analizi": "Korelasyon ve Basit Doğrusal Regresyon Analizi", "Renk ve Renklilik Teo.": "Renk ve Renklilik Teorileri", "Ses Dalgaları İle İlgili Tem. Kavr.": "Ses Dalgaları ile İlgili Temel Kavramlar",
    "Adr. Kort. Horm. ve Fonk. Boz. Necip İLHAN": "Adrenal Korteks Hormonları ve Fonksiyon Bozuklukları Necip İLHAN", "Adr. Med. Horm. ve Fonk. Boz. Necip İLHAN": "Adrenal Medulla Hormonları ve Fonksiyon Bozuklukları Necip İLHAN",
    "İyonlayıcı Işımanın Biy.Etki ve Uyg.": "İyonlayıcı Işımanın Biyolojik Etkileri ve Uygulamaları", "İç Sürt. Akış ve Viskozluk Katsayısı": "İç Sürtünmeli Akış ve Viskozluk Katsayısı", "Lab.Güvenliği ve Çalışma Kuralları": "Laboratuvar Güvenliği ve Çalışma Kuralları",
    "End. Sist. Anat. (Hipofiz, Pineal, Suprarenal)": "Endokrin Sistem Anatomisi (Hipofiz, Pineal, Suprarenal)", "End. Sist. Anat. (Tiroid, Paratir. Timus)": "Endokrin Sistem Anatomisi (Tiroid, Paratiroid, Timus)",
    "MSS’de Peptiderjik, Monoaminerjik ve A.A. Yolaklar ve Reseptörleri": "Merkezi Sinir Sisteminde Peptiderjik, Monoaminerjik ve Aminoasit Yolakları ve Reseptörleri"
  };
  var KIS = [
    [/Sentral|(?:^|\s)MSS(?=[\s’]|$)/g, " Merkezi Sinir Sistemi"], [/(?:^|\s)SSS(?=[\s’]|$)/g, " Santral Sinir Sistemi"], [/(?:^|\s)KC(?=\s)/g, " Karaciğer"], [/(?:^|\s)AC(?=\sHast)/g, " Akciğer"],
    [/(?:^|\s)KKY(?=\s)/g, " Konjestif Kalp Yetmezliği"], [/(?:^|\s)DM(?=\s)/g, " Diabetes Mellitus"], [/(?:^|\s)G[İI]S(?=[\s-]|$)/g, " Gastrointestinal Sistem"], [/(?:^|\s)KVS(?=\s)/g, " Kardiyovasküler Sistem"],
    [/(?:^|\s)ETZ(?=,)/g, " Elektron Taşıma Zinciri"], [/PDÖ(?=\s)/g, "Probleme Dayalı Öğrenme"], [/(?:^|\s)NM(?= Bileşke)/g, " Nöromüsküler"], [/(?:^|\s)BOS(?=\s|$)/g, " Beyin Omurilik Sıvısı"], [/NSAİİ’ler/g, "Nonsteroid Antiinflamatuvar İlaçlar"],
    [/Hist\. ?ve Hist/g, "Hist"], [/Metabol\. Bozuk\./g, "Metabolizması Bozukluklarının"], [/Metabolizma(sı)? Bozuk[l]?\./g, "Metabolizması Bozukluklarının"], [/Hast\. Tanısında Kul\./g, "Hastalıklarının Tanısında Kullanılan"], [/Tanısında Kul\./g, "Tanısında Kullanılan"], [/ve Kul\. Alanları/g, "ve Kullanım Alanları"],
    [/Met(ab)?\. ?[Vv]e Boz\.?/g, "Metabolizması ve Bozuklukları"], [/Met\. ?[Vv]e Kont\.?/g, "Metabolizması ve Kontrolü"], [/Met\. Boz\.?/g, "Metabolizması Bozuklukları"], [/Horm\. ?ve Fonk\. Boz\.?/g, "Hormonları ve Fonksiyon Bozuklukları"], [/Fonk\. Boz\.?/g, "Fonksiyon Bozuklukları"],
    [/Sist\. Embr\. Gelişimi ve Gel\. Boz\.?/g, "Sistemi Embriyolojik Gelişimi ve Gelişim Bozuklukları"], [/Embr\. Gelişimi ve Gelişim Boz\.?/g, "Embriyolojik Gelişimi ve Gelişim Bozuklukları"], [/Embr\. Gelişimi/g, "Embriyolojik Gelişimi"], [/Embr\. ?[Vv]e Hist\.?/g, "Embriyolojisi ve Histolojisi"],
    [/(Dolaşım|Merkezi Sinir) Sistemi Hast\./g, "$1 Sistemi Hastalıklarının"], [/Hast\. Fizyopat(olojisi|\.)/g, "Hastalıkları Fizyopatolojisi"], [/Hast\. Epidemiyolojisi/g, "Hastalıkların Epidemiyolojisi"], [/(Bulaşan|Enfeksiyöz|Otoimmun|Önlenebilir|Kronik|Genetik|Kromozomal|Otoim\.|Nutrisyonel Karaciğer) Hast\./g, "$1 Hastalıklar"], [/Hast\.Makro/g, "Hastalıklar: Makro"], [/Hast\. Belirti/g, "Hastalıklarının Belirti"], [/Hast\./g, "Hastalıkları"], [/Otoim\./g, "Otoimmün"], [/Otoimmun/g, "Otoimmün"],
    [/Mantar Enf\./g, "Mantar Enfeksiyonları"], [/Viral Enf\. (Patogenezi)/g, "Viral Enfeksiyonların $1"], [/Viral Enf\. Tanı Yönt\./g, "Viral Enfeksiyonlarda Tanı Yöntemleri"], [/Tamamlayıcı Tıp Uyg\./g, "Tamamlayıcı Tıp Uygulamaları"], [/Genital Sist\.? ?Hist(\.|olojisi)/g, "Genital Sistem Histolojisi"], [/Solunum Sist\. Hist\./g, "Solunum Sistemi Histolojisi"],
    [/Kalp ve Dam\. Hist\./g, "Kalp ve Damar Histolojisi"], [/Hist\./g, "Histolojisi"], [/Sinir Sist\. Damarları/g, "Sinir Sistemi Damarları"], [/Sinir Sist\. Fonks\./g, "Sinir Sisteminin Fonksiyonel"], [/Venöz Sist\. İşlevleri/g, "Venöz Sistemin İşlevleri"], [/Lenfatik Sist\./g, "Lenfatik Sistem"], [/Hipofizeyal Sist\. ve Hipofiz Horm\./g, "Hipofizeyal Sistem ve Hipofiz Hormonları"], [/Kardiyovasküler Sist\. Gen\. Öz\./g, "Kardiyovasküler Sistemin Genel Özellikleri"], [/Portal Sist\./g, "Portal Sistem,"],
    [/Duyar\. /g, "Duyarlılık "], [/İlaç\. Dir\. Mek\./g, "İlaçlara Direnç Mekanizmaları"], [/Mek:/g, "Mekanizmaları: "], [/Mek\./g, "Mekanizmaları"], [/Sekr\./g, "Sekresyonu"], [/Sekres\.?$/g, "Sekresyonu"], [/Bağırsak Har\./g, "Bağırsak Hareketleri"], [/Fizyopat\./g, "Fizyopatolojisi"], [/Bakteri Hüc\./g, "Bakteri Hücresinin"], [/Elektromiyo\. /g, "Elektromiyografi "], [/Elektrokardiyo- grafi/g, "Elektrokardiyografi"],
    [/Sind\.Emilim/g, "Sindirim, Emilim"], [/Sind\. [Vv]e Emilim/g, "Sindirim ve Emilim"], [/Lipopro\./g, "Lipoprotein"], [/Biyok\. [Vv]e Boz\./g, "Biyokimyası ve Bozuklukları"], [/Parazitolojide Lab\./g, "Parazitolojide Laboratuvar"], [/Fe Met(ab)?\./g, "Demir Metabolizması"], [/Akımı, Beyin Metab\./g, "Akımı, Beyin Metabolizması"], [/Hipotez Test\./g, "Hipotez Testleri"], [/Sinirsel Kont\./g, "Sinirsel Kontrolü"], [/Sinirsel Düz\./g, "Sinirsel Düzenlenmesi"], [/Kasların Fonks\./g, "Kasların Fonksiyonel"], [/Edinsel Bzk\./g, "Edinsel Bozuklukları"], [/Mukozal İmm\./g, "Mukozal İmmün"], [/Ribozomal|Prot\. (Kimyasal)/g, function (m, a) { return a ? "Protein " + a : m; }], [/ve Prot\. /g, "ve Protein "], [/Serum Prot\./g, "Serum Protein"], [/Yapı ve Fonks\.- ?I/g, "Yapı ve Fonksiyonları I"], [/Deney Hay\. Tıpta/g, "Deney Hayvanlarının Tıpta"], [/Den Hay\. Tıpta K,/g, "Deney Hayvanlarının Tıpta Kullanımı"],
    [/Art\. Temporo-mandibularis/g, "Articulatio Temporomandibularis"], [/Med\. Oblongata/g, "Medulla Oblongata"], [/M\. Tub\. [Cc]omplex/g, "M. tuberculosis Kompleksi"], [/Plex\. Cervicalis/g, "Plexus Cervicalis"], [/Temporal Bölg?\./g, "Temporal Bölge"], [/Alt Ekst\. Kemikl\./g, "Alt Ekstremite Kemikleri"], [/Üst Ekstr\. /g, "Üst Ekstremite "], [/Enzim\. Tepkim\. [Vv]e Etkil\. Fak\./g, "Enzimatik Tepkimeler ve Etkileyen Faktörler"], [/Tanınma\s+Reaks?\.?/g, "Tanınma Reaksiyonları"], [/Tayin Yön\./g, "Tayin Yöntemleri"], [/Viscerocra\)/g, "Viscerocranium)"], [/Kafa Kemik II/g, "Kafa Kemikleri II"], [/Bitki-Hayvan H(?=\s|$)/g, "Bitki ve Hayvan Hücresi"],
    [/Genital Org\./g, "Genital Organları"], [/Kalp Anat\./g, "Kalp Anatomisi"], [/Diş Anat\. Dil ve Çiğn\./g, "Diş Anatomisi, Dil ve Çiğneme"], [/Yorumlanm\./g, "Yorumlanması"], [/Glukoz Düz\./g, "Glukoz Düzeyi"], [/Lenf Düğ\./g, "Lenf Düğümü,"], [/Kan Grupl\. Tayini ve Karşıt Reaks\. Gözlenm\./g, "Kan Gruplarının Tayini ve Karşıt Reaksiyonların Gözlenmesi"], [/Phtılaşma/g, "Pıhtılaşma"], [/Sedim\. /g, "Sedimantasyon "], [/Büyük Dam\., Sist\. Pulmoner/g, "Büyük Damarlar, Sistemik, Pulmoner"], [/Solun\. Fonk\./g, "Solunum Fonksiyon"], [/Sol\. Cevabı/g, "Solunum Cevabı"], [/Thorax Duv\./g, "Thorax Duvarı,"], [/Diaphr\./g, "Diaphragma"], [/Om\. Maj\. [Vv]e Min\. Bur\. Omen\./g, "Omentum Majus ve Minus, Bursa Omentalis"], [/Topog\. Karın Ön ve Arka Duv\. Can\./g, "Topografisi, Karın Ön ve Arka Duvarı, Canalis"], [/Özefagusve/g, "Özefagus ve"], [/Urin\.ve/g, "Urinaria ve"], [/Telenceph\. Morf\./g, "Telencephalon Morfolojisi,"], [/Fos\. İnfratemp\. Fos\. /g, ", Fossa İnfratemporalis, Fossa "], [/Uyl\. Posterolat\. Bölg\. [Vv]e Fos\. Popl\./g, "Uyluğun Posterolateral Bölgesi ve Fossa Poplitea"], [/Anteromed\. Bölg\., Trig\. Femorale, Can\. Adduct/g, "Anteromedial Bölgesi, Trigonum Femorale, Canalis Adductorius"], [/Vertabralis/g, "Vertebralis"], [/Karekteristik/g, "Karakteristik"], [/Mikroorganiz-maların/g, "Mikroorganizmaların"],
    [/İl Müd\. İle/g, "İl Müdürlüğü ile"], [/Afad\s+Müdahale Merkezi Müd\./g, "AFAD Müdahale Merkezi Müdürlüğü"], [/^TDP/, "Toplumsal Destek Projesi"], [/(?<!I)[\s-]-?\s?(I{1,3})$/, " $1"], [/Hipotez T\./g, "Hipotez Testleri"], [/\(Beyin Cer\. AD\)/g, "(Beyin Cerrahisi AD)"], [/\s?-?\s?PRATİK$/, " (pratik)"], [/Makroskopik ?- ?Makroskopik/g, "Makroskopik-Mikroskopik"]
  ];
  var KUCUK = { ve: 1, ile: 1, de: 1, da: 1 };
  function baslikYap(s) {   // TAMAMI BÜYÜK yazılmış ad → Cümle Düzeni
    return s.toLocaleLowerCase("tr").replace(/[^\s(\/.-]+/g, function (w) { return KUCUK[w] ? w : w.charAt(0).toLocaleUpperCase("tr") + w.slice(1); });
  }
  function kisi(s) { return s.replace(/\s+/g, " ").replace(/\.(?=\S)/g, ". ").split(" ").map(function (w) { return w === "US" || /\.$/.test(w) ? w : w.charAt(0) + w.slice(1).toLocaleLowerCase("tr"); }).join(" "); }
  var ALAN = { ANAT: "Anatomi", ANATA: "Anatomi", ANATB: "Anatomi", "HİST": "Histoloji", "FİZ": "Fizyoloji", "BİYO": "Biyokimya", Anatomi: "Anatomi", Histoloji: "Histoloji", Biyokimya: "Biyokimya" };
  var BIRIM = { "ANATOMİ": "Anatomi", ANATOM: "Anatomi", "HİSTOLOJİ": "Histoloji", "FİZYOLOJİ": "Fizyoloji", "MİKROBİYOLOJİ": "Mikrobiyoloji", "T. BİYOLOJİ": "Tıbbi Biyoloji", "T. BİYOKİMYA": "Tıbbi Biyokimya" };

  function ac(s) {
    s = TAM[s] || s;
    KIS.forEach(function (k) { s = s.replace(k[0], k[1]); });
    return s.replace(/ Ve /g, " ve ").replace(/([a-zçğıöşü])- (?=[A-ZÇĞİÖŞÜ])/g, "$1-").replace(/\s+/g, " ").replace(/\s+([,.])/g, "$1").replace(/,(?=[^\s\d,])/g, ", ").replace(/,{2,}/g, ",").replace(/[.,\s]+$/, "").replace(/^(Kurulun Amaç ve Öğrenim Hedefleri) .*/, "$1").trim();
  }
  function parca(s, lab) {
    var g = "", alan = "", m;
    s = s.replace(/T\. BİYOKİMYA/g, function () { alan = "Tıbbi Biyokimya"; return ""; }).replace(/\b(ANATOMİ|FİZYOLOJİ)(?![a-zçğıöşü])/g, function (a) { alan = BIRIM[a]; return ""; }).trim();
    if ((m = s.match(/\(\s*(ANAT|HİST|FİZ|BİYO|Anatomi|Histoloji|Biyokimya)\s?([A-D])\)\s*$/))) { alan = ALAN[m[1]]; g = m[2]; s = s.slice(0, m.index); }
    else if ((m = s.match(/\(\s*([A-D])\)\s*$/))) { g = m[1]; s = s.slice(0, m.index); }
    return { ad: ac(s.trim()), grup: g, alan: alan, lab: lab };
  }

  window.kcDersAdi = function (ham, hoca) {
    var s = String(ham || "").replace(/\s+/g, " ").trim(), h = String(hoca || "").trim(), o = { ad: "", hoca: "", lab: false, grup: "", kod: "", bos: false, tatil: false, sinav: false, parcalar: null }, m;
    if (/SINAVI$|^KLUBÜ$|^PROVASI$/.test(h)) { s += " " + h; h = ""; }
    if ((m = s.match(/^((?:[A-ZÇĞİÖŞÜ]{2,4} ?)?\d{3,4})(?: (.+))?$/))) { o.kod = m[1]; s = m[2] || m[1]; }   // Adli Bilişim: "ABM 1101 Ad"
    if (/ LAB( \(.*\))?$/.test(s)) { o.lab = true; s = s.replace(/ LAB( \(.*\))?$/, ""); }
    if (/^Serbe(s)?t Çalışma(?! [A-ZÇĞİÖŞÜ])/i.test(s)) { o.bos = true; o.ad = "Serbest çalışma"; return o; }
    s = s.replace(/^Serbest Çalışma (?=\S)/, "");
    o.tatil = /tatil/i.test(s.toLocaleLowerCase("tr")) || /TATİL/.test(s); o.sinav = /sınav/i.test(s) || /SINAV/.test(s);
    if ((m = s.match(/^TDP(?:-[A-C](?: I)?)? (B\. ?Y(?:\.|ILDIRIM) AKSAKAL) (.*)$/))) { h = h || "B. YILDIRIM AKSAKAL"; s = "Toplumsal Destek Projesi (" + (/Afad/i.test(m[2]) ? "AFAD Müdahale Merkezi" : "Aile ve Sosyal Politikalar İl Müdürlüğü") + " iş birliğiyle)"; }
    else if (/^ALAN ÇALIŞMASI B\. AKSAKAL/.test(s)) { h = h || "B. YILDIRIM AKSAKAL"; s = "Alan Çalışması, Tıp Eğitimi"; }
    s = TAM[s] || s;
    /* ad alanının sonuna yazılmış hoca adı */
    if ((m = s.match(/\s((?:(?:Doç|Prof|Dr)\. ?)*(?:(?:[A-ZÇĞİÖŞÜ]\. ?)?[A-ZÇĞİÖŞÜ][a-zçğıöşü]+ [A-ZÇĞİÖŞÜ]{3,}|(?:[A-ZÇĞİÖŞÜ]\. ?){1,3}(?:[A-ZÇĞİÖŞÜ]{3,}|ÖZ)(?: [A-ZÇĞİÖŞÜ]{3,})?))$/)) && !/BİYOKİMYA|LAB|PRATİK/.test(m[1]) && !/\/|\(Mod|MODERATÖR/.test(s)) { h = h || m[1]; s = s.slice(0, m.index).trim(); }
    if (/LAB ?:/.test(s) || /^LAB/.test(s)) {
      o.lab = true;
      var p = s.split(/LAB ?:\s*/).filter(function (x) { return x.trim(); }), ek = [];
      p.forEach(function (x) { var iki = x.match(/^(.*?\([^)]*\))\s*(?:ANATOMİ|FİZYOLOJİ)?\s*([A-ZÇĞİÖŞÜ][a-zçğıöşü].*\([A-ZÇĞİÖŞÜ ]*[AB]\).*)$/); if (iki) ek.push(iki[1], iki[2]); else ek.push(x); });
      p = ek.map(function (x) { return parca(x, true); });
      if (p.length > 1) { o.parcalar = p; o.ad = "Laboratuvar"; }
      else { o.ad = p[0].ad; o.grup = p[0].grup; if (p[0].alan && !h) h = p[0].alan; }
    } else {
      var harf = s.replace(/\s*\(.*/, "").replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g, "");
      if (harf.length > 5 && harf === harf.toLocaleUpperCase("tr") && !o.kod) s = baslikYap(s);
      var t = parca(s, false); o.ad = t.ad; o.grup = t.grup;
    }
    o.ad = o.ad.replace(/^(\d)\. Sınıf (\d)\. Kurul/, "$2. kurul").replace(/^Resmi tatil$/i, "Resmî tatil");
    o.ad = o.ad.charAt(0).toLocaleUpperCase("tr") + o.ad.slice(1);
    o.hoca = h ? (BIRIM[h] || (h === h.toLocaleUpperCase("tr") || /[A-ZÇĞİÖŞÜ]{3}/.test(h) ? kisi(h) : h)) : "";
    if (o.hoca === "Dekan") o.hoca = "Dekan";
    return o;
  };
})();
