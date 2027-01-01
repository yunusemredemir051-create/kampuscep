/* KampüsCepte – sözlüğün kaynağı. Site bu dosyayı yüklemez: `node tasarim/dil/uret.mjs` her dil için
   ayrı bir dosya üretir (dil/en.js, dil/ku.js, dil/ar.js) ve öğrenci yalnızca seçtiği dilin dosyasını indirir.
   Burayı değiştirince betiği çalıştır, dil.js içindeki EK_V sayısını artır; unutulursa testler/ceviri.test.mjs uyarır.
   Yeni metin eklerken DÖRT dili birlikte yaz:  Türkçe|English|Kurdî|العربية
   Aynı Türkçe sözcüğün yere göre anlamı değişiyorsa: "Açık@ses" gibi yaz ve HTML'de üst öğeye data-baglam="ses" koy.
   Çevrilmemesi gereken yere data-ceviri-yok koy. Yayından önce: node testler/ceviri.test.mjs */
window.KC_DIL_EK = {
  satirlar: `
Vampir Köylü’ye kodla katıl|Join Vampires and Villagers with a code|Bi kodê tevlî Vampîr û Gundî bibe|انضم إلى مصاصي الدماء والقرويين برمز
Oyuncular giriş yapmaz, yalnızca odayı kuran yapar|Players don’t sign in, only the person opening the room does|Lîstikvan têketinê nakin, tenê yê ku odeyê vedike dike|اللاعبون لا يسجّلون الدخول، بل من ينشئ الغرفة فقط
Menü güncellendi.|The menu has been updated.|Menu hate nûkirin.|تم تحديث القائمة.
Yenile|Refresh|Nû bike|تحديث
Ana sayfa|Home|Destpêk|الرئيسية
Yurtlar|Dorms|Wargeh|السكن الجامعي
Notlar|Notes|Nîşe|الملاحظات
Takvim|Calendar|Salname|التقويم
Yol arkadaşı|Ride buddy|Hevalê rê|رفيق الطريق
Yolculuk|Rides|Rêwîtî|الرحلات
Araçlar|Tools|Amûr|الأدوات
Ayarlar|Settings|Mîheng|الإعدادات
Siteyi gez ›|Explore the site ›|Malperê bigere ›|تصفّح الموقع ›
Tüm yurtlar|All dorms|Hemû wargeh|كل السكنات
Gizlilik|Privacy|Nepenî|الخصوصية
İyi geceler|Good night|Şevbaş|ليلة سعيدة
Günaydın|Good morning|Rojbaş|صباح الخير
İyi günler|Good day|Roj baş|نهارك سعيد
İyi akşamlar|Good evening|Êvarbaş|مساء الخير
Menü, not, takvim ve yol arkadaşı cebinde.|Menus, notes, calendar and ride buddies in your pocket.|Menû, nîşe, salname û hevalê rê di bêrîka te de.|القائمة والملاحظات والتقويم ورفيق الطريق في جيبك.
Güz dönemi|Fall term|Dema payîzê|الفصل الخريفي
Bahar dönemi|Spring term|Dema biharê|الفصل الربيعي
Ders dönemi|Term time|Dema dersan|فترة الدراسة
Sıradaki sınav|Next exam|Azmûna paşê|الامتحان القادم
Sıradaki tatil|Next holiday|Betlaneya paşê|العطلة القادمة
gün|days|roj|أيام
Akademik takvim|Academic calendar|Salnameya akademîk|التقويم الأكاديمي
Aç|Open|Veke|افتح
Tüm tarihler|All dates|Hemû dîrok|كل التواريخ
Sınav, tatil, kayıt|Exams, holidays, registration|Azmûn, betlane, qeyd|الامتحانات والعطل والتسجيل
Yurt menüsü|Dorm menu|Menûya wargehê|قائمة السكن
Yurdunu seç, bir dahaki sefere hatırlanır|Pick your dorm; it will be remembered next time|Wargeha xwe hilbijêre, cara din tê bîranîn|اختر سكنك وسيُحفظ في المرة القادمة
Kahvaltı|Breakfast|Taştê|الإفطار
Akşam|Dinner|Êvar|العشاء
Akşam yemeği|Dinner|Xwarina êvarê|وجبة العشاء
Öğle yemeği|Lunch|Xwarina nîvro|وجبة الغداء
Menüyle verilir:|Served with the meal:|Bi menûyê re tê dayîn:|تُقدَّم مع الوجبة:
Ekmek|Bread|Nan|خبز
Su|Water|Av|ماء
Gelecek günlerin menüsünü gör|See upcoming menus|Menûya rojên bê bibîne|اعرض قوائم الأيام القادمة
Gelecek Günlerin Menüsü|Upcoming menus|Menûya Rojên Bê|قوائم الأيام القادمة
Yarından itibaren menü listesi|Menu list starting tomorrow|Lîsteya menûyê ji sibê û pê ve|قائمة الوجبات ابتداءً من الغد
Bu ay için kalan başka menü bulunmuyor.|There are no more menus for this month.|Ji bo vê mehê menûyeke din namîne.|لا توجد قوائم أخرى لهذا الشهر.
Üniversite Evi|University House|Mala Zanîngehê|بيت الجامعة
Fırat Üni.|Fırat Univ.|Zan. Firatê|جامعة الفرات
Üniversite Evi hafta sonu yemek vermiyor.|University House does not serve meals on weekends.|Mala Zanîngehê di dawiya hefteyê de xwarin nade.|بيت الجامعة لا يقدّم الوجبات في عطلة نهاية الأسبوع.
Bu günün menüsü henüz eklenmedi.|Today's menu has not been added yet.|Menûya vê rojê hê nehatiye zêdekirin.|لم تُضَف قائمة هذا اليوم بعد.
Bugünün menüsü henüz eklenmedi.|Today's menu has not been added yet.|Menûya îroyê hê nehatiye zêdekirin.|لم تُضَف قائمة اليوم بعد.
Bu yurdun menüsü henüz eklenmedi.|This dorm's menu has not been added yet.|Menûya vê wargehê hê nehatiye zêdekirin.|لم تُضَف قائمة هذا السكن بعد.
Al götür kahvaltı her gün 10.30'a kadar verilir.|Take-away breakfast is served every day until 10:30.|Taştêya birin-û-biçe her roj heta 10.30 tê dayîn.|تُقدَّم وجبة الإفطار الجاهزة يوميًا حتى الساعة 10:30.
Menüler yurt panosundaki listeden alınır; değişiklik olabilir. ·|Menus are taken from the dorm notice board and may change. ·|Menû ji lîsteya tabloya wargehê hatine girtin; dibe ku biguherin. ·|تؤخذ القوائم من لوحة إعلانات السكن وقد تتغير. ·
Sponsorlu alan|Sponsored space|Cihê sponsor|مساحة برعاية
WhatsApp'tan yaz|Message on WhatsApp|Li WhatsApp'ê binivîse|راسلنا عبر واتساب
Hızlı erişim|Quick access|Gihîştina bilez|وصول سريع
Kahvaltı ve akşam menüsü|Breakfast and dinner menu|Menûya taştê û êvarê|قائمة الإفطار والعشاء
Bölüm ve sınıf seç|Choose department and year|Beş û polê hilbijêre|اختر القسم والسنة
Sınavlar ve tatiller|Exams and holidays|Azmûn û betlane|الامتحانات والعطل
Ortalama|GPA|Navînî|المعدل
4'lük sistem|4.0 scale|Pergala 4'î|نظام 4 نقاط
Elazığ KYK yurtları|Elazığ KYK dorms|Wargehên KYK yên Xarpêtê|سكنات KYK في إيلازيغ
Hepsi|All|Hemû|الكل
Kız|Girls|Keç|بنات
Kız yurdu · Menü var|Girls' dorm · Menu available|Wargeha keçan · Menû heye|سكن البنات · القائمة متوفرة
Erkek yurdu · Menü var|Boys' dorm · Menu available|Wargeha kuran · Menû heye|سكن الأولاد · القائمة متوفرة
Kız yurdu · KYK|Girls' dorm · KYK|Wargeha keçan · KYK|سكن البنات · KYK
Erkek yurdu · KYK|Boys' dorm · KYK|Wargeha kuran · KYK|سكن الأولاد · KYK
‹ Tüm yurtlar|‹ All dorms|‹ Hemû wargeh|‹ كل السكنات
Bugünün menüsü|Today's menu|Menûya îroyê|قائمة اليوم
Tüm yurtların menüleri|Menus of all dorms|Menûyên hemû wargehan|قوائم جميع السكنات
KampüsCepte'de başka neler var?|What else is on KampüsCepte?|Li KampüsCepte'yê çi din heye?|ماذا يوجد أيضًا في KampüsCepte؟
Sınav ve tatil sayaçları|Exam and holiday countdowns|Jimarvanên azmûn û betlaneyan|عدّادات الامتحانات والعطل
Ünite özetleri ve testler|Unit summaries and quizzes|Kurteyên yekeyan û test|ملخصات الوحدات والاختبارات
Fırat harf notlarıyla|With Fırat letter grades|Bi notên herfî yên Firatê|بنظام درجات جامعة الفرات
Geçti|Past|Derbas bû|انتهى
Tüm bölümler · İnkılap Tarihi, İngilizce, Türk Dili|All departments · Revolution History, English, Turkish|Hemû beş · Dîroka Şoreşê, Îngilîzî, Tirkî|جميع الأقسام · تاريخ الثورة، الإنجليزية، التركية
Bütün bölümlerin ortak dersleri|Courses shared by all departments|Dersên hevpar ên hemû beşan|المواد المشتركة لجميع الأقسام
Yabancı Dil (İngilizce)|Foreign Language (English)|Zimanê Biyanî (Îngilîzî)|اللغة الأجنبية (الإنجليزية)
Türk Dili|Turkish Language|Zimanê Tirkî|اللغة التركية
Atatürk İlkeleri ve İnkılap Tarihi I|Atatürk's Principles and History of Revolution I|Prensîbên Atatürk û Dîroka Şoreşê I|مبادئ أتاتورك وتاريخ الثورة I
14 bölüm · özetler, soru çözümü, vize ve final provaları|14 chapters · summaries, practice questions, midterm and final mock exams|14 beş · kurte, çareserkirina pirsan, ceribandinên vîze û finalê|14 فصلاً · ملخصات وحل الأسئلة وتجارب امتحان نصفي ونهائي
1, 2, 3 ve 4. sınıf · ders programı ve notlar|Years 1–4 · timetable and notes|Polên 1, 2, 3 û 4 · bernameya dersan û nîşe|السنوات 1–4 · الجدول الدراسي والملاحظات
İktisat|Economics|Aborî|الاقتصاد
İşletme|Business Administration|Karsazî|إدارة الأعمال
Mühendislik|Engineering|Endezyarî|الهندسة
Yakında|Coming soon|Zû tê|قريبًا
Tüm konu özetleri|All topic summaries|Kurteyên hemû mijaran|ملخصات جميع المواضيع
Bütün derslerin ünite ünite özetleri tek sayfada|Unit-by-unit summaries of all courses on one page|Kurteyên hemû dersan, yekeyek, di rûpelekê de|ملخصات وحدات جميع المقررات في صفحة واحدة
‹ Tüm bölümler|‹ All departments|‹ Hemû beş|‹ كل الأقسام
Fırat Üniversitesi 2026–2027|Fırat University 2026–2027|Zanîngeha Firatê 2026–2027|جامعة الفرات 2026–2027
Finallere|Until finals|Heta fînalan|حتى النهائيات
Final sınavları|Final exams|Azmûnên fînalê|الامتحانات النهائية
Tatiller|Holidays|Betlane|العطل
Resmi tatil|Official holiday|Betlaneya fermî|عطلة رسمية
arife günü öğleden sonra başlar|starts on the afternoon of the eve|di nîvroya roja berî cejnê de dest pê dike|تبدأ بعد ظهر يوم الوقفة
Ders yapılmayan gün|Days without classes|Rojên bê ders|أيام بلا دراسة
Dersler yokken geliyor; derslere etkisi yok.|It falls outside class time, so classes are not affected.|Dema ders tune ne tê; bandor li dersan nake.|تقع في وقت لا توجد فيه دروس؛ لا تأثير على الدراسة.
Hafta sonuna denk geliyor; derslere etkisi yok.|It falls on a weekend, so classes are not affected.|Dikeve dawiya hefteyê; bandor li dersan nake.|تصادف عطلة نهاية الأسبوع؛ لا تأثير على الدراسة.
Yılbaşı|New Year's Day|Sersal|رأس السنة
Kurban Bayramı ve 19 Mayıs|Eid al-Adha and 19 May|Cejna Qurbanê û 19'ê Gulanê|عيد الأضحى و19 مايو
30 Ağustos Zafer Bayramı|30 August Victory Day|Cejna Serkeftinê ya 30'ê Tebaxê|عيد النصر 30 أغسطس
Cumhuriyet Bayramı|Republic Day|Cejna Komarê|عيد الجمهورية
Ara sınavlar (vizeler)|Midterm exams|Azmûnên navîn (vîze)|الامتحانات النصفية
Mazeret sınavları|Make-up exams|Azmûnên mazeretê|امتحانات الأعذار
Bütünleme sınavları|Resit exams|Azmûnên bûtûnlemeyê|امتحانات الإكمال
Mezuniyet sınavı|Graduation exam|Azmûna mezûniyetê|امتحان التخرج
Tek ders sınavı|Single-course exam|Azmûna yek dersê|امتحان المقرر الواحد
Ders kaydı ve harç ödeme|Course registration and fee payment|Qeydkirina dersan û dayîna harcê|تسجيل المقررات ودفع الرسوم
Bahar ders kaydı ve harç ödeme|Spring course registration and fee payment|Qeydkirina dersan û dayîna harcê ya biharê|تسجيل مقررات الفصل الربيعي ودفع الرسوم
Güz dönemi dersleri başlıyor|Fall term classes begin|Dersên dema payîzê dest pê dikin|بدء دروس الفصل الخريفي
Bahar dönemi dersleri başlıyor|Spring term classes begin|Dersên dema biharê dest pê dikin|بدء دروس الفصل الربيعي
Güz dönemi derslerin sonu|End of fall term classes|Dawiya dersên dema payîzê|نهاية دروس الفصل الخريفي
Bahar dönemi derslerin sonu|End of spring term classes|Dawiya dersên dema biharê|نهاية دروس الفصل الربيعي
Ders ekle-bırak|Add/drop courses|Zêdekirin û avêtina dersan|إضافة وحذف المقررات
Muafiyet ve mazeretli kayıt son gün|Last day for exemption and late registration with excuse|Roja dawî ya mûafiyet û qeyda bi mazeretê|آخر يوم للإعفاء والتسجيل بعذر
Mazeretli kayıt son gün|Last day for late registration with excuse|Roja dawî ya qeyda bi mazeretê|آخر يوم للتسجيل بعذر
Geçici izin için son başvuru|Last day to apply for temporary leave|Roja dawî ya serlêdana îznê ya demkî|آخر موعد لطلب الإجازة المؤقتة
Başarı sıralaması %10 listesi|Top 10% achievement list|Lîsteya %10 ya serkeftinê|قائمة أعلى 10% تحصيلًا
Tüm takvim|Full calendar|Hemû salname|التقويم الكامل
Sınavlar|Exams|Azmûn|الامتحانات
Kayıt ve başvuru|Registration & applications|Qeyd û serlêdan|التسجيل والطلبات
Sadece gelecek|Upcoming only|Tenê yên bê|القادمة فقط
Tüm tarihleri telefon takvimine ekle|Add all dates to your phone calendar|Hemû dîrokan li salnameya telefonê zêde bike|أضف كل التواريخ إلى تقويم هاتفك
Dönem boyunca lazım olacak|You'll need these throughout the term|Di dema termê de lazim dibin|ستحتاجها طوال الفصل
Her dersin AKTS kredisini ve harf notunu gir.|Enter each course's ECTS credits and letter grade.|Krediya AKTS û nota herfî ya her dersê binivîse.|أدخل رصيد ECTS والدرجة الحرفية لكل مقرر.
Hesapla|Calculate|Hesab bike|احسب
Henüz hesaplanmadı|Not calculated yet|Hê nehatiye hesabkirin|لم يُحسب بعد
Kendi sınavına kaç gün var?|How many days until your exam?|Ji azmûna te re çend roj mane?|كم يومًا تبقّى لامتحانك؟
Sınav tarihini seç.|Pick the exam date.|Dîroka azmûnê hilbijêre.|اختر تاريخ الامتحان.
Tarih seçilmedi|No date selected|Dîrok nehatiye hilbijartin|لم يُحدَّد تاريخ
Bağlantılar|Links|Girêdan|روابط
Fırat Üniversitesi|Fırat University|Zanîngeha Firatê|جامعة الفرات
YBS Bölümü|MIS Department|Beşa YBS|قسم نظم المعلومات الإدارية
☀️ Açık|☀️ Light|☀️ Ronahî|☀️ فاتح
🌙 Koyu|🌙 Dark|🌙 Tarî|🌙 داكن
🌓 Otomatik|🌓 Automatic|🌓 Otomatîk|🌓 تلقائي
Otomatik, telefonunun ayarına göre açık ya da koyu olur.|Automatic follows your phone's setting (light or dark).|Otomatîk li gorî mîhenga telefona te ronahî an tarî dibe.|الوضع التلقائي يتبع إعداد هاتفك (فاتح أو داكن).
Renk teması|Color theme|Rengê temayê|سمة الألوان
Türk|Türkiye|Tirk|تركيا
Uygulama Dili|App language|Zimanê sepanê|لغة التطبيق
Ayarlar & Profil|Settings & Profile|Mîheng û Profîl|الإعدادات والملف الشخصي
Hesap bilgilerinizi, dilinizi ve tercihlerinizi buradan yönetin|Manage your account, language and preferences here|Agahiyên hesabê, ziman û vebijarkên xwe li vir birêve bibe|أدِر حسابك ولغتك وتفضيلاتك من هنا
🌟 Yönetici Hesabı|🌟 Admin account|🌟 Hesabê rêveber|🌟 حساب المشرف
Yönetici|Admin|Rêveber|المشرف
🍽️ Tüm Yemekler – Fotoğraf Paneli|🍽️ All meals – photo panel|🍽️ Hemû xwarin – panela wêneyan|🍽️ كل الوجبات – لوحة الصور
Öğrenci Profili|Student profile|Profîla xwendekar|ملف الطالب
Adınız / Rumuzunuz|Your name / nickname|Nav / Nasnav|الاسم / اللقب
Kaldığınız Yurt|Your dorm|Wargeha ku lê dimînî|السكن الذي تقيم فيه
Yurt Seçiniz|Select dorm|Wargehê hilbijêre|اختر السكن
Yurtta Kalmıyorum / Evde Kalıyorum|I don't stay in a dorm / I live at home|Ez li wargehê namînim / li malê dimînim|لا أقيم في سكن / أقيم في المنزل
Bölümünüz / Fakülteniz|Your department / faculty|Beşa te / Fakulteya te|قسمك / كليتك
Profil Avatarı|Profile avatar|Avatara profîlê|الصورة الرمزية
Profili Kaydet|Save profile|Profîlê tomar bike|احفظ الملف الشخصي
Profil bilgileriniz kaydedildi! ✅|Your profile has been saved! ✅|Agahiyên profîla te hatin tomarkirin! ✅|تم حفظ ملفك الشخصي! ✅
KampüsCepte v2.6 • Fırat Üniversitesi Öğrenci Platformu|KampüsCepte v2.6 • Fırat University student platform|KampüsCepte v2.6 • Platforma xwendekarên Zanîngeha Firatê|KampüsCepte v2.6 • منصة طلاب جامعة الفرات
Hakkımızda ve iletişim|About & contact|Derbarê me û têkilî|من نحن والتواصل
Tercihlerini hatırlamak için cihazında küçük kayıtlar tutuyoruz; ileride reklam ortaklarımız çerez kullanabilir.|We keep small records on your device to remember your preferences; our ad partners may use cookies in the future.|Ji bo bîranîna vebijarkên te em li ser cîhaza te tomarên piçûk digirin; di pêşerojê de hevkarên me yên reklamê dikarin çerez bikar bînin.|نحتفظ بسجلات صغيرة على جهازك لتذكّر تفضيلاتك، وقد يستخدم شركاؤنا الإعلانيون ملفات تعريف الارتباط مستقبلًا.
Ayrıntılar|Details|Hûrgilî|التفاصيل
Puan ver|Rate|Puan bide|قيّم
(Senin oyun)|(Your vote)|(Dengê te)|(صوتك)
Yorumlar|Comments|Şîrove|التعليقات
Yorumlar yüklenemedi.|Comments could not be loaded.|Şîrove nehatin barkirin.|تعذّر تحميل التعليقات.
Henüz yorum yok. İlk yorumu sen yap!|No comments yet. Be the first!|Hê şîrove tune. Yekem şîrove ya te be!|لا توجد تعليقات بعد. كن أول من يعلّق!
Bu menü hakkında ne düşünüyorsun?|What do you think about this menu?|Tu der barê vê menûyê de çi difikirî?|ما رأيك في هذه القائمة؟
Yanıtını yaz…|Write your reply…|Bersiva xwe binivîse…|اكتب ردك…
İsmin (isteğe bağlı, boş bırakırsan Anonim)|Your name (optional; blank = Anonymous)|Navê te (bijarte; heke vala bihêlî Nenas)|اسمك (اختياري؛ إن تركته فارغًا يظهر مجهولًا)
Anonim|Anonymous|Nenas|مجهول
Yanıtla|Reply|Bersiv bide|رد
🗑️ Sil|🗑️ Delete|🗑️ Jê bibe|🗑️ حذف
Beğendim|Like|Min hez kir|أعجبني
Beğenmedim|Dislike|Min hez nekir|لم يعجبني
Yorumu beğen|Like comment|Şîroveyê hez bike|أعجبني التعليق
az önce|just now|demeke berê|قبل لحظات
şimdi|now|niha|الآن
Teşekkürler, inceleyeceğiz.|Thank you, we'll look into it.|Spas, em ê binirxînin.|شكرًا، سنراجع الأمر.
Gönderilemedi, tekrar dener misin?|Could not send. Try again?|Neşand, dîsa biceribîne?|تعذّر الإرسال، هل تحاول مجددًا؟
Bağlantı kurulamadı, tekrar dener misin?|Could not connect. Try again?|Girêdan çênebû, dîsa biceribîne?|تعذّر الاتصال، هل تحاول مجددًا؟
Yorum silindi.|Comment deleted.|Şîrove hat jêbirin.|تم حذف التعليق.
Bu yorumu silmek istediğine emin misin?|Are you sure you want to delete this comment?|Tu piştrast î ku dixwazî vê şîroveyê jê bibî?|هل أنت متأكد من حذف هذا التعليق؟
Tüm yemekler|All meals|Hemû xwarin|كل الوجبات
Koyu ve açık mod arasında geç|Switch between dark and light mode|Di navbera moda tarî û ronahî de biguherîne|التبديل بين الوضع الداكن والفاتح
Yurt seç|Select dorm|Wargehê hilbijêre|اختر السكن
AKTS kredisi|ECTS credits|Krediya AKTS|رصيد ECTS
Harf notu|Letter grade|Nota herfî|الدرجة الحرفية
Dersi sil|Delete course|Dersê jê bibe|احذف المقرر
Tema|Theme|Tema|السمة
Örn: Ayşe|e.g. Ayşe|Mînak: Azad|مثال: عائشة
Örn: Bilgisayar Mühendisliği|e.g. Computer Engineering|Mînak: Endezyariya Komputerê|مثال: هندسة الحاسوب
Çerez bilgilendirmesi|Cookie notice|Agahdariya çerezan|إشعار ملفات الارتباط
Her hafta aynı|Same every week|Her hefte yek e|نفسه كل أسبوع
Bu sınıf için gün ve saati girilmiş ders yok.|No classes with a day and time have been entered for this year.|Ji bo vê polê ders bi roj û demjimêr nehatiye tomarkirin.|لا توجد دروس مُدخلة بيوم وساعة لهذا الصف.
Bu şube için ders yok.|No classes for this section.|Ji bo vê şaxê ders tune.|لا توجد دروس لهذه الشعبة.
Şu an sınavda|Exam in progress|Niha di azmûnê de|الامتحان جارٍ الآن
Şu an tatilde|On break now|Niha di betlaneyê de|في عطلة الآن
Sınav yarın|Exam tomorrow|Azmûn sibê ye|الامتحان غدًا
Tatil yarın|Holiday tomorrow|Betlane sibê ye|العطلة غدًا
Bu gece yılbaşı|New Year's Eve tonight|Îşev sersal e|الليلة رأس السنة
2026–2027 Güz|2026–2027 Fall|Payîza 2026–2027|خريف 2026–2027
Seminer Salonu|Seminar Hall|Salona Semînerê|قاعة الندوات
Algoritma ve Programlamaya Giriş|Introduction to Algorithms and Programming|Destpêka Algorîtma û Bernamekirinê|مدخل إلى الخوارزميات والبرمجة
Bilgi Sistemleri Güvenliği ve Risk Yönetimi|Information Systems Security and Risk Management|Ewlehiya Pergalên Agahdariyê û Rêveberiya Rîskê|أمن نظم المعلومات وإدارة المخاطر
Bilişim Hukuku|IT Law|Hiqûqa Agahdariyê|قانون المعلوماتية
Bilişim Sistemleri ve Teknolojilerine Giriş|Introduction to Information Systems and Technologies|Destpêka Pergalên Agahdariyê û Teknolojiyan|مدخل إلى نظم المعلومات وتقنياتها
Bilişim Toplumu ve E-Devlet|Information Society and E-Government|Civaka Agahdariyê û E-Dewlet|مجتمع المعلومات والحكومة الإلكترونية
Finansal Yönetim|Financial Management|Rêveberiya Darayî|الإدارة المالية
Girişimcilik|Entrepreneurship|Karsazî|ريادة الأعمال
Grafik Tasarımı ve Animasyon|Graphic Design and Animation|Sêwirana Grafîk û Anîmasyon|التصميم الغرافيكي والرسوم المتحركة
Mikro İktisat|Microeconomics|Aboriya Mîkro|الاقتصاد الجزئي
Muhasebe I|Accounting I|Hesabdarî I|المحاسبة I
Müşteri İlişkileri Yönetimi|Customer Relationship Management|Rêveberiya Têkiliyên Mişteriyan|إدارة علاقات العملاء
Nesne Tabanlı Programlama II|Object-Oriented Programming II|Bernamesaziya Objeyî II|البرمجة كائنية التوجه II
İngilizce I|English I|Îngilîzî I|الإنجليزية I
Pazarlama İlkeleri|Principles of Marketing|Prensîbên Bazarkirinê|مبادئ التسويق
Proje Yönetimi|Project Management|Rêveberiya Projeyê|إدارة المشاريع
Sistem Analizi ve Tasarımı|Systems Analysis and Design|Analîz û Sêwirana Pergalê|تحليل النظم وتصميمها
Sosyal Medya Analizi|Social Media Analysis|Analîza Medyaya Civakî|تحليل وسائل التواصل الاجتماعي
Stratejik Yönetim|Strategic Management|Rêveberiya Stratejîk|الإدارة الاستراتيجية
Teknolojik Liderlik ve Motivasyon|Technological Leadership and Motivation|Rêberiya Teknolojîk û Motîvasyon|القيادة التكنولوجية والتحفيز
Veri Madenciliği|Data Mining|Kanîkariya Daneyan|التنقيب في البيانات
Veri Tabanı Sistemleri|Database Systems|Pergalên Danegehê|نظم قواعد البيانات
Veri Tabanına Giriş|Introduction to Databases|Destpêka Danegehê|مدخل إلى قواعد البيانات
Web Tabanlı Uygulamalar|Web-Based Applications|Sepanên Li ser Webê|تطبيقات الويب
Yapay Zekâ|Artificial Intelligence|Zekaya Çêkirî|الذكاء الاصطناعي
Yöneylem Araştırması|Operations Research|Lêkolîna Operasyonan|بحوث العمليات
İstatistik|Statistics|Îstatîstîk|الإحصاء
İşletme Matematiği|Business Mathematics|Matematîka Karsaziyê|رياضيات الأعمال
İşletme Yönetimi|Business Management|Rêveberiya Karsaziyê|إدارة الأعمال
İşletmeler için Karar Destek Sistemleri|Decision Support Systems for Businesses|Pergalên Piştgiriya Biryarê ji bo Karsaziyan|نظم دعم القرار للمنشآت
Yarın 30 Ağustos!|Tomorrow is 30 August!|Sibê 30'ê Tebaxê ye!|غدًا 30 آب!
Zafer Bayramımız kutlu olsun!|Happy Victory Day!|Cejna Serkeftinê pîroz be!|عيد النصر مبارك!
Sınavlarında başarılar!|Good luck on your exams!|Di azmûnên te de serkeftin!|بالتوفيق في امتحاناتك!
Notlar ve testler KampüsCepte'de seni bekliyor. Kolay gelsin!|Notes and tests are waiting for you on KampüsCepte. Good luck!|Nîşe û test li KampüsCepte li benda te ne. Serkeftin!|الملاحظات والاختبارات بانتظارك في KampüsCepte. بالتوفيق!
Vize haftası|Midterm week|Hefteya vîzeyan|أسبوع الامتحانات النصفية
Final haftası|Finals week|Hefteya finalan|أسبوع الامتحانات النهائية
Bütünleme haftası|Make-up exam week|Hefteya bütünlemeyê|أسبوع امتحانات الإكمال
Kendi rafını kur|Build your own shelf|Refika xwe çêke|رتّب رفّك الخاص
İçindekiler|Contents|Naverok|المحتويات
Okumaya devam et|Keep reading|Xwendinê bidomîne|تابع القراءة
Test çöz|Take the test|Testê çareser bike|حلّ الاختبار
Sınavı aç|Open the exam|Azmûnê veke|افتح الامتحان
Bütün not tek dosyada|All notes in one file|Hemû nîşe di yek pelê de|كل الملاحظات في ملف واحد
Devam|Continue|Bidomîne|متابعة
Şimdi değil|Not now|Ne niha|ليس الآن
Elmas oyunda toplanır, satılmaz. Altı güç her sınıfta vardır; pahalı yılan daha güçlü değildir.|Diamonds are earned in the game, never sold. All six powers exist in every class; a pricier snake is not stronger.|Elmas di lîstikê de tên berhevkirin, nayên firotin. Her şeş hêz di her polê de hene; marê biha ne bihêztir e.|يُجمع الألماس داخل اللعبة ولا يُباع. القوى الست موجودة في كل فئة، والأفعى الأغلى ليست أقوى.
12 saniye içinde bir çarpmayı karşılar|Absorbs one crash within 12 seconds|Di nav 12 saniyeyan de lêdanekê digire|يصدّ اصطدامًا واحدًا خلال 12 ثانية
3 elması topla|Collect 3 diamonds|3 elmasan berhev bike|اجمع 3 ألماسات
3 saniye engellerin ve yılanların içinden geçersin|Pass through obstacles and snakes for 3 seconds|3 saniyeyan di nav asteng û maran re derbas dibî|تمر عبر العوائق والأفاعي لمدة 3 ثوانٍ
5 saniye her şey yavaşlar|Everything slows down for 5 seconds|5 saniyeyan her tişt hêdî dibe|يتباطأ كل شيء لمدة 5 ثوانٍ
7 saniye tabaklar sana gelir|Plates come to you for 7 seconds|7 saniyeyan firaq tên cem te|تأتي الأطباق إليك لمدة 7 ثوانٍ
Altın yağmuru|Golden rain|Barana zêr|مطر الذهب
Atılım|Dash|Êrîş|اندفاع
Ağır çekim|Slow motion|Hêdîkirin|حركة بطيئة
Bir kez girmen yeterli, bütün oyunlar açılır. Rekorların, elmasların ve altının hesabında durur.|Sign in once and every game opens. Your records, diamonds and gold stay in your account.|Carekê têketin bes e, hemû lîstik vedibin. Rekor, elmas û zêrê te di hesabê te de dimînin.|يكفي أن تسجّل الدخول مرة واحدة لتُفتح كل الألعاب. تبقى أرقامك وألماسك وذهبك في حسابك.
Dönen taşların arasından zamanında geç|Time your way through the spinning stones|Di dema rast de di nav kevirên dizivirin re derbas bibe|اعبر بين الحجارة الدوّارة في الوقت المناسب
Elmas için internet gerekir.|Diamonds need internet.|Ji bo elmasan înternet pêwîst e.|يحتاج الألماس إلى الإنترنت.
Elmasın şu an yazılamadı.|Your diamonds could not be saved right now.|Elmasên te niha nehatin tomarkirin.|تعذّر حفظ ألماسك الآن.
Gidip gelen engele dikkat et|Watch the moving obstacle|Hay ji astenga ku diçe û tê hebe|انتبه إلى العائق المتحرك
Giriş için internete bağlan|Connect to the internet to sign in|Ji bo têketinê bi înternetê ve girê bide|اتصل بالإنترنت لتسجيل الدخول
Google penceresi açılıyor|Opening the Google window|Paceya Google vedibe|تُفتح نافذة Google
Gölge yılan geldi|The shadow snake is here|Marê siyê hat|وصلت أفعى الظل
Gölge yılan peşinde, onu gövdene çarptır|The shadow snake is after you, make it hit your body|Marê siyê li pey te ye, bihêle li laşê te bikeve|أفعى الظل تلاحقك، اجعلها تصطدم بجسمك
Gölge yılan seni yakaladı|The shadow snake caught you|Marê siyê tu girtî|أمسكت بك أفعى الظل
Gölge yılanı dağıttın|You broke the shadow snake|Te marê siyê belav kir|بددتَ أفعى الظل
Gövden kısalır, yer açılır|Your body gets shorter and frees up space|Laşê te kurt dibe, cih vedibe|يقصر جسمك فتتسع المساحة
Hayalet|Ghost|Giyan|شبح
Hepsini toplamaya çalış|Try to collect them all|Hewl bide hemûyan berhev bikî|حاول جمعها كلها
Işıklı kapıdan gir, aynı renktekinden çık|Enter a glowing gate, come out of the one in the same colour|Ji deriyê ronî têkeve, ji yê heman rengî derkeve|ادخل من بوابة مضيئة واخرج من البوابة ذات اللون نفسه
Işıklı kapılardan 2 kez geç|Go through the glowing gates twice|Du caran di deriyên ronî re derbas bibe|اعبر البوابات المضيئة مرتين
Kalkan seni korudu|The shield saved you|Mertal tu parastî|حماك الدرع
Kapanın dişleri çıkınca üstünden geçme|Don't cross a trap while its spikes are out|Dema diranên dafikê derketin di ser re derbas nebe|لا تمر فوق الفخ عندما تبرز أسنانه
Kapılar yer değiştirir, engeller çoğalır, gölge yılan peşine düşer. Ne kadar dayanabilirsin?|Gates move, obstacles grow, a shadow snake hunts you. How long can you last?|Derî cih diguherin, asteng zêde dibin, marê siyê dikeve pey te. Tu dikarî çiqas li ber xwe bidî?|تتبدل أماكن البوابات وتكثر العوائق وتطاردك أفعى الظل. إلى متى تصمد؟
Kapılar yer değiştiriyor|The gates are moving|Derî cih diguherin|تتبدل أماكن البوابات
Kenara ve kendi gövdene çarpma|Don't hit the edge or your own body|Li qiraxê û li laşê xwe nekeve|لا تصطدم بالحافة ولا بجسمك
Küçülme|Shrink|Biçûkbûn|تقلّص
Mantarlar seni sektirir, zarar vermez|Mushrooms bounce you, they don't hurt|Kivark te vedigerînin, zirarê nadin|الفطر يرتد بك ولا يؤذيك
Ne kadar dayanabilirsin?|How long can you last?|Tu dikarî çiqas li ber xwe bidî?|إلى متى تصمد؟
Oku izle, içine gir|Follow the arrow and go in|Li pey tîrê here, têkeve hundir|اتبع السهم وادخل
Ona değme, gövdene çarptır|Don't touch it, make it hit your body|Destê xwe nedê, bihêle li laşê te bikeve|لا تلمسها، اجعلها تصطدم بجسمك
Oynamak için giriş yap|Sign in to play|Ji bo lîstinê têkeve|سجّل الدخول للعب
Oyun menüsü|Game menu|Menuya lîstikê|قائمة اللعبة
Oyun menüsüne dön|Back to game menu|Vegere menuya lîstikê|العودة إلى قائمة اللعبة
Oyunlara dön|Back to games|Vegere lîstikan|العودة إلى الألعاب
Yuva açıldı|The nest is open|Hêlîn vebû|انفتح العش
Yuvaya gir|Enter the nest|Têkeve hêlînê|ادخل العش
İki kat puan|Double points|Du qat puan|نقاط مضاعفة
İleri fırlar, engelleri kırarsın|You dash ahead and break obstacles|Tu ber bi pêş ve diavêjî û astengan dişkînî|تندفع إلى الأمام وتكسر العوائق
Şimşekli taşlar seni ileri fırlatır|Lightning stones launch you forward|Kevirên birûskê te ber bi pêş ve diavêjin|حجارة البرق تقذفك إلى الأمام
Orman|Forest|Daristan|الغابة
Çöl|Desert|Çol|الصحراء
Buz gölü|Ice lake|Gola qeşayî|بحيرة الجليد
24 yılan, 150 bölüm, 8 kişilik alan.|24 snakes, 150 levels, an arena for 8.|24 mar, 150 ast, qada 8 kesan.|24 أفعى و150 مرحلة وساحة لثمانية لاعبين.
Tapınak|Temple|Perestgeh|المعبد
Orman yolu|Forest path|Rêya daristanê|درب الغابة
Çöl geçidi|Desert pass|Derbasgeha çolê|ممر الصحراء
Eski tapınak|Old temple|Perestgeha kevn|المعبد القديم
Karanlık orman|Dark forest|Daristana tarî|الغابة المظلمة
Son sınav|Final trial|Ceribandina dawî|الاختبار الأخير
Tabakları topla, kendi gövdene ve engellere çarpma.|Collect the plates; don't hit yourself or the obstacles.|Firaqan berhev bike, li laşê xwe û astengan nekeve.|اجمع الأطباق ولا تصطدم بجسمك أو بالعوائق.
Ara vermeden toplarsan puanın 5 katına kadar çıkar.|Keep collecting without a break for up to 5 times the points.|Heke bê navber berhev bikî, puan heta 5 qatan zêde dibe.|إذا جمعت دون توقف تتضاعف نقاطك حتى 5 مرات.
Görevleri bitir, elmas kazan. Oyun giderek hızlanır, yeni engeller düşer.|Finish tasks to earn diamonds. The game speeds up and new obstacles fall.|Erkan biqedîne, elmasan qezenc bike. Lîstik bileztir dibe, astengên nû dikevin.|أنهِ المهام واكسب الألماس. تتسارع اللعبة وتسقط عوائق جديدة.
2–8 kişi aynı alanda. Tabak topla, büyü, rakiplerini gövdene çarptır. Süre bitince en çok puan toplayan kazanır.|2–8 players in one arena. Collect plates, grow, make rivals hit your body. The highest score wins when time runs out.|2–8 kes di heman qadê de. Firaqan berhev bike, mezin bibe, bila hevrik li laşê te bikevin. Dema dem qediya, yê herî zêde puan girtî bi ser dikeve.|من 2 إلى 8 لاعبين في ساحة واحدة. اجمع الأطباق واكبر واجعل خصومك يصطدمون بجسمك. يفوز صاحب أعلى نقاط عند انتهاء الوقت.
Tabak|Plates|Firaq|الأطباق
Halka|Rings|Xelek|الحلقات
Seri|Streak|Rêz|السلسلة
Elmas|Diamonds|Elmas|الألماس
Yılan oyun alanı|Snake game area|Qada lîstika mar|ساحة لعبة الأفعى
Hızlan|Speed up|Bileztir bibe|تسارع
Bu tarayıcı oyunun görüntüsünü açamıyor. Tarayıcını güncelle ya da başka bir telefonda dene.|This browser can't show the game. Update it or try another phone.|Ev gerok nikare lîstikê nîşan bide. Geroka xwe nû bike an li telefoneke din biceribîne.|لا يستطيع هذا المتصفح عرض اللعبة. حدّثه أو جرّب هاتفًا آخر.
Parmağını koy, gideceğin yöne sürükle|Put your finger down and drag where you want to go|Tiliya xwe deyne û ber bi aliyê ku diçî ve bikişîne|ضع إصبعك واسحبه نحو الاتجاه الذي تريده
Fareyle ya da ok tuşlarıyla yön ver|Steer with the mouse or arrow keys|Bi mişk an bişkokên tîran arasta bike|وجّه بالفأرة أو بمفاتيح الأسهم
Telefonu yan çevir|Turn your phone sideways|Telefonê berwarî bigire|أدر الهاتف أفقيًا
Hazır olunca yön ver|Steer when you're ready|Dema amade bî arasta bike|وجّه عندما تكون جاهزًا
Sürükle: yön. Şimşek: hızlan|Drag: steer. Lightning: speed up|Bikişîne: arasta. Birûsk: bilez|اسحب: توجيه. البرق: تسارع
Fare: yön. Boşluk ya da fare düğmesi: hızlan|Mouse: steer. Space or mouse button: speed up|Mişk: arasta. Valahî an bişkoka mişk: bilez|الفأرة: توجيه. المسافة أو زر الفأرة: تسارع
Başkasının gövdesine çarpma|Don't hit another snake's body|Li laşê kesekî din nekeve|لا تصطدم بجسم غيرك
Yakalandın|You got caught|Tu hatî girtin|أُمسك بك
3 saniye sonra yeniden başlıyorsun|You're back in 3 seconds|Piştî 3 saniyeyan tu ji nû ve dest pê dikî|ستعود بعد 3 ثوانٍ
Kendi gövdene çarptın|You hit yourself|Tu li laşê xwe ketî|اصطدمت بجسمك
Engele çarptın|You hit an obstacle|Tu li astengê ketî|اصطدمت بعائق
Kenara çarptın|You hit the edge|Tu li qeraxê ketî|اصطدمت بالحافة
Görev tamam|Task done|Erk qediya|اكتملت المهمة
Seriyi 4’e çıkar|Build a streak of 4|Rêzê bigihîne 4an|أوصل السلسلة إلى 4
15 saniyede 4 tabak topla|Collect 4 plates in 15 seconds|Di 15 saniyeyan de 4 firaqan berhev bike|اجمع 4 أطباق في 15 ثانية
Başka tabak 3 saniye kaybettirir|A wrong plate costs 3 seconds|Firaqa din 3 saniyeyan ji te dibe|الطبق الخطأ يكلّفك 3 ثوانٍ
Karanlıkta yalnızca çevren görünür|In the dark you see only what's near|Di tariyê de tenê dora te xuya dike|في الظلام لا ترى إلا ما حولك
Koyu kumda yavaşlarsın|Dark sand slows you down|Di xîza tarî de tu hêdî dibî|الرمل الداكن يبطئك
Kaygan buzda zor dönersin|It's hard to turn on slick ice|Li ser qeşaya şemitok zivirîn dijwar e|يصعب الانعطاف على الجليد الزلق
Yılanlarım|My snakes|Marên min|أفاعيّ
Ödülün var|Reward waiting|Xelata te heye|لديك مكافأة
Sıradan|Common|Asayî|عادية
Nadir|Rare|Kêmpeyda|نادرة
Destansı|Epic|Destanî|ملحمية
Efsane|Legendary|Efsane|أسطورية
Takılı|In use|Tê bikaranîn|مستخدمة
Senin@oyun|Yours|Ya te|لك
Al@oyun|Get|Bistîne|احصل
Bunu tak|Use this|Vê bi kar bîne|استخدمها
Alındı|Claimed|Hat standin|تم الاستلام
Bugünün görevleri|Today's tasks|Erkên îro|مهام اليوم
Mağaza için internet gerekir.|The shop needs internet.|Ji bo firoşgehê înternet pêwîst e.|يحتاج المتجر إلى الإنترنت.
Elmas kazanmak için internet gerekir.|You need internet to earn diamonds.|Ji bo qezenckirina elmasan înternet pêwîst e.|تحتاج إلى الإنترنت لكسب الألماس.
Bugünün elmas sınırına ulaştın.|You've reached today's diamond limit.|Tu gihîştî sînorê elmasan ê îro.|بلغت حد الألماس لهذا اليوم.
Bu oyun doğrulanamadı, elmas yazılmadı.|This game couldn't be verified, so no diamonds were added.|Ev lîstik nehat piştrastkirin, elmas nehatin nivîsandin.|تعذّر التحقق من هذه اللعبة ولم يُضف ألماس.
Elmas hesabına ulaşılamadı.|Couldn't reach your diamond account.|Negihîşt hesabê elmasan.|تعذّر الوصول إلى رصيد الألماس.
Yeni yılanın takıldı|Your new snake is on|Marê te yê nû hat bikaranîn|أفعاك الجديدة قيد الاستخدام
Elmasın yetmiyor|Not enough diamonds|Elmasên te têrê nakin|الألماس لا يكفي
Mağazaya şu an ulaşılamıyor.|The shop can't be reached right now.|Niha negihîştin firoşgehê.|يتعذّر الوصول إلى المتجر الآن.
Toprak@oyun|Earth|Ax|التراب
Zeytin@oyun|Olive|Zeytûn|الزيتون
Kum Baklavası|Sand Diamond|Baqlawaya Xîzê|معيّن الرمل
Kiremit|Terracotta|Kerpîç|القرميد
Duman@oyun|Smoke|Dûman|الدخان
Kum Saati|Hourglass|Saeta Xîzê|الساعة الرملية
Mısır@oyun|Corn|Garis|الذرة
Gece Mavisi|Midnight Blue|Şîna Şevê|أزرق الليل
Mercan|Coral|Mercan|المرجان
Zümrüt Boa|Emerald Boa|Boaya Zimrûd|بوا الزمرد
Turkuaz Çini|Turquoise Tile|Çîniya Tirkuaz|خزف فيروزي
Patinalı Bakır|Aged Copper|Sifirê Kevnar|نحاس معتّق
Kar Tanesi|Snowflake|Kulîlka Berfê|ندفة الثلج
Ametist|Amethyst|Ametîst|الجمشت
Yıldız Tozu|Stardust|Toza Stêrkan|غبار النجوم
Yakut Taç|Ruby Crown|Taca Yaqût|تاج الياقوت
Alev Tüyü|Flame Feather|Perê Agir|ريش اللهب
Kaplan|Tiger|Piling|النمر
Orman Ruhu|Forest Spirit|Giyanê Daristanê|روح الغابة
Derin Deniz|Deep Sea|Derya Kûr|أعماق البحر
Anadolu Kilimi|Anatolian Kilim|Berika Anatolyayê|كليم الأناضول
Saat Ustası|Clockwork|Hostayê Saetan|صانع الساعات
Buz Ejderi|Ice Dragon|Ejderê Qeşayê|تنين الجليد
Lav@oyun|Lava|Lava|الحمم
Bot Çınar|Bot Plane|Bot Çinar|الروبوت تشينار
Bot Kaya|Bot Rock|Bot Zinar|الروبوت صخرة
Bot Fırtına|Bot Storm|Bot Bahoz|الروبوت عاصفة
Bot Gölge|Bot Shadow|Bot Sî|الروبوت ظل
Bot Ateş|Bot Fire|Bot Agir|الروبوت نار
Isınma|Warm-up|Germbûn|الإحماء
Hamle sınırı|Move limit|Sînorê gavan|حد الحركات
Küçük tahta|Small board|Texteya biçûk|لوحة صغيرة
Taş bloklar|Stone blocks|Blokên kevirî|كتل حجرية
Buzları kır|Break the ice|Qeşayê bişkîne|اكسر الجليد
Uzun tahta|Long board|Texteya dirêj|لوحة طويلة
Say ve birleştir|Count and merge|Bijmêre û bike yek|عُدّ وادمج
Geniş tahta|Wide board|Texteya fireh|لوحة واسعة
Dar geçit|Narrow pass|Derbasgeha teng|ممر ضيق
Usta|Master|Hosta|محترف
Rahat|Relaxed|Rihet|مريح
Orta üstü|Upper medium|Li ser navîn|فوق المتوسط
Zorlu|Tough|Dijwar|شاق
Çok zor|Very hard|Pir zor|صعب جدًا
Sayılı hak|Limited tries|Mafê sînorkirî|محاولات محدودة
Yer değiştirenler|Shifting cards|Kartên ku cih diguherînin|بطاقات متنقلة
Zamana karşı|Against the clock|Li dijî demê|ضد الوقت
Üçlüler|Triples|Sêlî|ثلاثيات
Büyük tahta|Big board|Texteya mezin|لوحة كبيرة
Hızlı değişim|Quick swaps|Guherîna bilez|تبديل سريع
Karışan üçlüler|Shuffling triples|Sêliyên tevlihev|ثلاثيات متبدلة
Uzun tur|Long round|Gera dirêj|جولة طويلة
Düz yazılar|Straight words|Peyvên rast|كلمات مستقيمة
Çapraz bakış|Diagonal look|Nêrîna xaçerê|نظرة قطرية
Kalabalık tahta|Crowded board|Texteya qerebalix|لوحة مزدحمة
Tersten oku|Read backwards|Berevajî bixwîne|اقرأ بالعكس
Gizli liste|Hidden list|Lîsteya veşartî|قائمة مخفية
Gizli ve ters|Hidden and reversed|Veşartî û berevajî|مخفية ومعكوسة
Yeşili bekle|Wait for green|Li benda kesk be|انتظر الأخضر
Doğru şekil|The right shape|Şiklê rast|الشكل الصحيح
Sırayı hatırla|Remember the order|Rêzê bi bîr bîne|تذكر الترتيب
Sayıları bul|Find the numbers|Hejmaran bibîne|جد الأرقام
Yazı yanıltır|Words deceive|Nivîs dixapîne|الكتابة تخدع
Kulağını aç|Listen closely|Guhê xwe veke|أصغِ جيدًا
Çabuk karar|Quick decision|Biryara bilez|قرار سريع
Tersine sıra|Reverse order|Rêza berevajî|ترتيب معكوس
İki aşama|Two stages|Du qonax|مرحلتان
Biraz düşün|Think a little|Hinekî bifikire|فكّر قليلًا
Edebiyat|Literature|Wêje|الأدب
Sanat ve müzik|Art and music|Huner û muzîk|الفن والموسيقى
Spor|Sports|Werziş|الرياضة
Dil ve anlam|Language and meaning|Ziman û wate|اللغة والمعنى
Bölümler yüklenemedi. İnternete bir kez bağlanıp yeniden dene.|The levels couldn't load. Go online once and try again.|Ast nehatin barkirin. Carekê bikeve înternetê û dîsa biceribîne.|تعذّر تحميل المراحل. اتصل بالإنترنت مرة ثم أعد المحاولة.
Önceki bölümler|Previous levels|Astên berê|المراحل السابقة
Sonraki bölümler|Next levels|Astên paşê|المراحل التالية
Sıradaki bölüm|Next level|Asta din|المرحلة التالية
Bütün bölümler@oyun|All levels|Hemû ast|كل المراحل
Bölümü geçtin|Level complete|Te ast derbas kir|اجتزت المرحلة
Bütün bölümleri bitirdin.|You've finished every level.|Te hemû ast qedandin.|أنهيت كل المراحل.
Olmadı|Not this time|Nebû|لم تنجح
Bölümler|Levels|Ast|المراحل
Serbest|Free play|Azad|لعب حر
Sonsuz|Endless|Bêdawî|بلا نهاية
Karşılıklı|Versus|Li hember hev|مواجهة
Oyun türü|Game mode|Cureyê lîstikê|نوع اللعب
Bölümden çık|Leave level|Ji astê derkeve|اخرج من المرحلة
MAVİ|BLUE|ŞÎN|أزرق
KIRMIZI|RED|SOR|أحمر
SARI|YELLOW|ZER|أصفر
YEŞİL|GREEN|KESK|أخضر
MOR|PURPLE|MOR|بنفسجي
Yalnızca mavi daireye dokun|Tap only the blue circle|Tenê li çembera şîn bixe|المس الدائرة الزرقاء فقط
Yalnızca kırmızı kareye dokun|Tap only the red square|Tenê li çargoşeya sor bixe|المس المربع الأحمر فقط
Yalnızca sarı üçgene dokun|Tap only the yellow triangle|Tenê li sêgoşeya zer bixe|المس المثلث الأصفر فقط
Yalnızca yeşil altıgene dokun|Tap only the green hexagon|Tenê li şeşgoşeya kesk bixe|المس المسدس الأخضر فقط
Yalnızca mor yıldıza dokun|Tap only the purple star|Tenê li stêrka mor bixe|المس النجمة البنفسجية فقط
Yalnızca turuncu baklavaya dokun|Tap only the orange diamond|Tenê li elmasa porteqalî bixe|المس المعيّن البرتقالي فقط
Aşama|Stage|Qonax|المرحلة
Kutu|Boxes|Qutî|المربعات
Hata hakkı|Mistakes left|Mafê şaşiyê|أخطاء مسموحة
Hazırsan dokun|Tap when ready|Heke amade yî bixe|المس عندما تستعد
Yazı ile rengi aynıysa dokun|Tap if the word matches its colour|Heke nivîs û reng yek bin bixe|المس إذا طابقت الكلمة لونها
Yeşil yanınca dokun|Tap when it turns green|Dema kesk bibe bixe|المس عندما يصبح أخضر
Tiz sesi duyunca dokun|Tap when you hear the high note|Dema dengê zirav bibihîzî bixe|المس عند سماع النغمة الحادة
Kutuları izle, tersten bas|Watch the boxes, then tap in reverse|Li qutiyan temaşe bike, berevajî bixe|راقب المربعات ثم المسها بالعكس
Kutuları izle, aynı sırayla bas|Watch the boxes, then repeat the order|Li qutiyan temaşe bike, bi heman rêzê bixe|راقب المربعات ثم كرر الترتيب
Sayılara sırayla dokun|Tap the numbers in order|Bi rêzê li hejmaran bixe|المس الأرقام بالترتيب
Telefonunun sesi açık olsun. Hazırsan dokun|Turn your volume up. Tap when ready|Bila dengê telefonê vekirî be. Heke amade yî bixe|شغّل صوت هاتفك. المس عندما تستعد
Sesin kapalı: ekranda “Tiz” yazınca dokun. Hazırsan başla|Sound is off: tap when “High” appears. Start when ready|Deng girtî ye: dema “Zirav” derkeve bixe. Heke amade yî dest pê bike|الصوت مغلق: المس عندما تظهر كلمة «حاد». ابدأ عندما تستعد
Dinle|Listen|Guhdarî bike|استمع
Kalın|Low|Stûr|غليظ
Tiz|High|Zirav|حاد
Sınır|Limit|Sînor|الحد
Biraz yavaş kaldın|A little too slow|Tu hinekî hêdî mayî|كنت بطيئًا قليلًا
Üç kez erken bastın|You tapped early three times|Te sê caran zû lê xist|ضغطت مبكرًا ثلاث مرات
Geçen|Passed|Derbasbûyî|ما مرّ
Yanlışa dokundun|You tapped the wrong one|Te li ya şaş xist|لمست الخطأ
Birini kaçırdın|You missed one|Te yek ji dest da|فاتك واحد
Şimdi tersten bas|Now tap in reverse|Niha berevajî bixe|الآن المس بالعكس
Şimdi sen bas|Your turn|Niha tu bixe|دورك الآن
Olmadı, bir kez daha izle|Not quite, watch once more|Nebû, carek din temaşe bike|لم تنجح، شاهد مرة أخرى
Sıra karıştı|Wrong order|Rêz tevlihev bû|اختلط الترتيب
Yanlış dokunuş 1 saniye götürür|A wrong tap costs 1 second|Lêdana şaş 1 saniyeyê dibe|اللمسة الخاطئة تخصم ثانية
Bulunan|Found|Hatine dîtin|ما وُجد
İkiniz de aynı taşlarla başlarsınız. Süre bitince puanı yüksek olan kazanır.|You both start with the same tiles. The higher score wins when time runs out.|Hûn her du bi heman keviran dest pê dikin. Dema wext qediya, yê xwedî puana bilind bi ser dikeve.|تبدآن بالقطع نفسها. عند انتهاء الوقت يفوز صاحب النقاط الأعلى.
Buzu kır|Break the ice|Qeşayê bişkîne|اكسر الجليد
Buz, yanında birleştirme yapınca kırılır|Ice breaks when you merge next to it|Qeşa dema li kêlekê bikî yek dişkê|ينكسر الجليد عند الدمج بجواره
Taş bloklar yerinden oynamaz|Stone blocks never move|Blokên kevirî ji cihê xwe naleqin|الكتل الحجرية لا تتحرك
Kalan hamle|Moves left|Gavên mayî|الحركات المتبقية
En büyük|Largest|Ya herî mezin|الأكبر
Kalan buz|Ice left|Qeşaya mayî|الجليد المتبقي
Hamlen bitti|Out of moves|Gavên te qediyan|انتهت حركاتك
Tahta doldu|The board is full|Texte tije bû|امتلأت اللوحة
Aynı bulmacayı önce bitiren kazanır. Yanlış yazan 5 saniye bekler.|First to finish the same puzzle wins. A wrong number costs a 5-second wait.|Yê ku heman xaçepirsê pêşî biqedîne bi ser dikeve. Yê şaş binivîse 5 saniyeyan disekine.|من ينهي اللغز نفسه أولًا يفوز. من يخطئ ينتظر 5 ثوانٍ.
Az hata ve az ipucuyla üç yıldız al|Few mistakes and hints earn three stars|Bi kêm şaşî û kêm serişteyan sê stêrkan bistîne|أخطاء وتلميحات أقل تمنحك ثلاث نجوم
Kaldığın yerden sürecek|Continues where you left off|Dê ji cihê ku te hiştî bidome|سيستمر من حيث توقفت
Sırayla iki kart açılır. Eşi bulan bir daha oynar.|Take turns flipping two cards. Find a pair and play again.|Bi dorê du kart tên vekirin. Yê cotê bibîne dîsa dilîze.|يُكشف بطاقتان بالتناوب. من يجد زوجًا يلعب مجددًا.
Kalan hak|Tries left|Mafê mayî|المحاولات المتبقية
Üçlü|Triples|Sêlî|الثلاثيات
Açış|Turns|Vekirin|الكشف
Hakkın bitti|Out of tries|Mafê te qediya|انتهت محاولاتك
Kartlar yer değiştirdi|The cards swapped places|Kartan cih guhertin|تبدلت أماكن البطاقات
Aynı tahtada kelimeyi ilk çizen kapar.|On the same board, the first to mark a word takes it.|Li ser heman texteyê, yê ku peyvê pêşî xêz bike distîne.|على اللوحة نفسها، من يحدد الكلمة أولًا يأخذها.
Kelimeler sağa ve aşağı yazılı|Words run right and down|Peyv ber bi rast û jêr ve ne|الكلمات نحو اليمين والأسفل
Çapraz kelimeler de var|Some words are diagonal|Peyvên xaçerê jî hene|توجد كلمات قطرية أيضًا
Ters ve çapraz kelimeler de var|Some words are reversed or diagonal|Peyvên berevajî û xaçerê jî hene|توجد كلمات معكوسة وقطرية أيضًا
Listede yalnızca ilk harfler görünür|The list shows only first letters|Di lîsteyê de tenê tîpên pêşî xuya dibin|تظهر في القائمة الحروف الأولى فقط
Yeşile önce dokunan turu alır, üç turu alan kazanır.|First to tap on green takes the round. Three rounds win.|Yê ku pêşî li kesk bixe gerê distîne, yê sê geran bistîne bi ser dikeve.|من يلمس الأخضر أولًا يأخذ الجولة، ومن يأخذ ثلاث جولات يفوز.
Soru herkese aynı anda gelir, puanı en yüksek olan kazanır.|Everyone gets the question at once. The highest score wins.|Pirs di heman demê de ji her kesî re tê, yê xwedî puana herî bilind bi ser dikeve.|يصل السؤال للجميع في الوقت نفسه، ويفوز صاحب أعلى نقاط.
Bu kez yetmedi|Not enough this time|Vê carê têr nekir|لم يكفِ هذه المرة
Gereken|Needed|Pêwîst|المطلوب
Karşılıklı oyna|Play against others|Li hember hev bilîze|العب ضد الآخرين
Arkadaşınla|With a friend|Bi hevalê xwe re|مع صديق
Rastgele rakip|Random opponent|Hevrikê rasthatî|خصم عشوائي
Arkadaşınla oyna|Play with a friend|Bi hevalê xwe re bilîze|العب مع صديق
Oda kur, kodu gönder. 2–8 kişi oynayabilirsiniz.|Create a room and send the code. 2–8 people can play.|Odeyekê çêke, kodê bişîne. 2–8 kes dikarin bilîzin.|أنشئ غرفة وأرسل الرمز. يمكن أن يلعب من 2 إلى 8 أشخاص.
Oda kur, kodu arkadaşına gönder.|Create a room and send the code to your friend.|Odeyekê çêke, kodê ji hevalê xwe re bişîne.|أنشئ غرفة وأرسل الرمز إلى صديقك.
Oda kur|Create room|Odeyekê çêke|أنشئ غرفة
Sana kod geldiyse|If you received a code|Heke kod ji te re hatibe|إذا وصلك رمز
KODU YAZ|ENTER CODE|KODÊ BINIVÎSE|اكتب الرمز
Uygun bir oyuncu çıkınca maç kendiliğinden başlar.|The match starts as soon as a player is found.|Gava lîstikvanek derkeve maç bixwe dest pê dike.|تبدأ المباراة تلقائيًا عند العثور على لاعب.
Şu an arayan başka kimse yok. Beklemeye devam edebilir ya da bota karşı oynayabilirsin.|Nobody else is looking right now. You can keep waiting or play against a bot.|Niha kesek din nagere. Tu dikarî li bendê bimînî an li hember botê bilîzî.|لا يوجد من يبحث الآن. يمكنك الانتظار أو اللعب ضد الروبوت.
Böyle bir oda yok. Kodu kontrol et.|There is no such room. Check the code.|Odeyeke wisa tune. Kodê kontrol bike.|لا توجد غرفة كهذه. تحقق من الرمز.
Bu oda dolu.|This room is full.|Ev ode tijî ye.|هذه الغرفة ممتلئة.
Bu odada oyun başlamış.|The game in this room has already started.|Di vê odeyê de lîstik dest pê kiriye.|بدأت اللعبة في هذه الغرفة.
Bu maça başka bir yerden girdin.|You joined this match from somewhere else.|Tu ji cihekî din ketî vê maçê.|دخلت هذه المباراة من مكان آخر.
Çok sık denedin. Bir dakika sonra yeniden dene.|Too many attempts. Try again in a minute.|Te pir caran ceriband. Piştî deqeyekê dîsa biceribîne.|محاولات كثيرة. حاول مجددًا بعد دقيقة.
Şu an çok oyuncu var. Biraz sonra yeniden dene.|There are too many players right now. Try again shortly.|Niha pir lîstikvan hene. Piştî demekê dîsa biceribîne.|يوجد لاعبون كثيرون الآن. حاول مجددًا بعد قليل.
Oda uzun süre boş kaldığı için kapandı.|The room was closed because it stayed empty for too long.|Ode ji ber ku demeke dirêj vala ma hat girtin.|أُغلقت الغرفة لأنها بقيت فارغة طويلًا.
Bağlanılamadı. İnternetini kontrol et.|Could not connect. Check your internet.|Girêdan çênebû. Înterneta xwe kontrol bike.|تعذر الاتصال. تحقق من الإنترنت.
Odaya giriliyor|Joining the room|Têketina odeyê|جارٍ دخول الغرفة
Birkaç saniye sürer.|This takes a few seconds.|Çend saniyeyan digire.|يستغرق بضع ثوانٍ.
Oda kodu|Room code|Koda odeyê|رمز الغرفة
Kodu gönder|Send code|Kodê bişîne|أرسل الرمز
Odadan çık|Leave room|Ji odeyê derkeve|اخرج من الغرفة
Arkadaşın katılınca oyun kendiliğinden başlar.|The game starts as soon as your friend joins.|Gava hevalê te tev lê bibe lîstik bixwe dest pê dike.|تبدأ اللعبة تلقائيًا عند انضمام صديقك.
Herkes geldiyse başlat.|Start when everyone is here.|Heke her kes hatibe dest pê bike.|ابدأ عندما يحضر الجميع.
En az bir arkadaşın katılmalı.|At least one friend must join.|Herî kêm hevalekî te divê tev lê bibe.|يجب أن ينضم صديق واحد على الأقل.
Odayı kuran başlatınca oyun açılır.|The game opens when the room owner starts it.|Gava xwediyê odeyê dest pê bike lîstik vedibe.|تُفتح اللعبة عندما يبدأها منشئ الغرفة.
Maç başka yerde açık|Match open elsewhere|Maç li cihekî din vekirî ye|المباراة مفتوحة في مكان آخر
Maça dönülemedi|Could not return to the match|Vegera maçê çênebû|تعذرت العودة إلى المباراة
Maç sona ermiş.|The match is over.|Maç qediya ye.|انتهت المباراة.
Rakip aranamadı|Could not search for an opponent|Li hevrik nehat gerîn|تعذر البحث عن خصم
Bağlantın koptu, yeniden bağlanılıyor|Connection lost, reconnecting|Girêdana te qut bû, ji nû ve tê girêdan|انقطع اتصالك، جارٍ إعادة الاتصال
Bağlantın koptu.|You lost connection.|Girêdana te qut bû.|انقطع اتصالك.
Rövanş süresi doldu.|The rematch time ran out.|Dema rovanşê qediya.|انتهى وقت مباراة الإعادة.
Hazırlanıyor|Getting ready|Tê amadekirin|جارٍ التحضير
Oyun dosyası inemedi. İnternete bir kez bağlanıp yeniden dene.|The game file could not be downloaded. Connect to the internet once and try again.|Pelê lîstikê nehat daxistin. Carekê bi înternetê ve girê bide û dîsa biceribîne.|تعذر تنزيل ملف اللعبة. اتصل بالإنترنت مرة وحاول مجددًا.
Yarışma birkaç saniye içinde başlıyor.|The quiz starts in a few seconds.|Pêşbirk di çend saniyeyan de dest pê dike.|تبدأ المسابقة خلال ثوانٍ.
Yarışma başlıyor|The quiz is starting|Pêşbirk dest pê dike|المسابقة تبدأ
Rakibinin bağlantısı koptu, bekleniyor|Your opponent lost connection, waiting|Girêdana hevrikê te qut bû, li bendê ne|انقطع اتصال خصمك، جارٍ الانتظار
Kaybettin|You lost|Te winda kir|خسرت
Rakibin oyundan ayrıldı|Your opponent left the game|Hevrikê te ji lîstikê derket|غادر خصمك اللعبة
Rakibin ayrıldı.|Your opponent left.|Hevrikê te derket.|غادر خصمك.
Rövanş için karşı taraf bekleniyor.|Waiting for the other side to accept a rematch.|Ji bo rovanşê li aliyê din tê bendê.|بانتظار الطرف الآخر لمباراة الإعادة.
Rakibin rövanş istiyor.|Your opponent wants a rematch.|Hevrikê te rovanş dixwaze.|خصمك يريد مباراة إعادة.
Maçtan çıkmak istiyor musun?|Do you want to leave the match?|Tu dixwazî ji maçê derkevî?|هل تريد الخروج من المباراة؟
Çıkarsan maçı kaybetmiş sayılırsın.|If you leave, it counts as a loss.|Heke derkevî tu wek windakirî tê hesibandin.|إذا خرجت فستُحتسب خسارة.
Maçtan çık|Leave match|Ji maçê derkeve|اخرج من المباراة
Maça dönülüyor|Returning to the match|Vegera maçê|جارٍ العودة إلى المباراة
Bağlantın koptuğu yerden sürecek.|It will continue from where you left off.|Ji cihê ku qut bûye dê bidome.|ستستمر من حيث انقطعت.
Hamlen kalmadı, rakibin oynuyor|You have no moves left, your opponent is playing|Tevgera te nema, hevrikê te dilîze|لم تبق لك حركات، خصمك يلعب
Süre bitince puanı yüksek olan kazanır|Highest score wins when time runs out|Gava dem biqede yê ku puana wî zêde ye bi ser dikeve|يفوز صاحب أعلى نقاط عند انتهاء الوقت
Yanlış. 5 saniye bekle.|Wrong. Wait 5 seconds.|Şaş. 5 saniyeyan li bendê be.|خطأ. انتظر 5 ثوانٍ.
Sıra sende|Your turn|Dor a te ye|دورك
Sıra rakibinde|Opponent's turn|Dor a hevrikê te ye|دور خصمك
Üç turu alan kazanır|First to three rounds wins|Yê ku sê geran bistîne bi ser dikeve|يفوز من يكسب ثلاث جولات
Bu tur senin|You took this round|Ev ger a te ye|هذه الجولة لك
Bu tur rakibinin|Your opponent took this round|Ev ger a hevrikê te ye|هذه الجولة لخصمك
Rakibin erken bastı|Your opponent tapped too early|Hevrikê te zû lê da|ضغط خصمك مبكرًا
Rakibin bekleniyor|Waiting for your opponent|Li hevrikê te tê bendê|بانتظار خصمك
Rakibin|Opponent|Hevrikê te|خصمك
Öbür oyuncular bekleniyor|Waiting for the other players|Li lîstikvanên din tê bendê|بانتظار اللاعبين الآخرين
Sıradaki soru geliyor|Next question coming up|Pirsa din tê|السؤال التالي قادم
Rövanş|Rematch|Rovanş|مباراة إعادة
Berabere|Draw|Wekhev|تعادل
Oyuna dön|Back to game|Vegere lîstikê|عد إلى اللعبة
Bütün oyunlar|All games|Hemû lîstik|كل الألعاب
Önceki oyun|Previous game|Lîstika berê|اللعبة السابقة
Sonraki oyun|Next game|Lîstika paşê|اللعبة التالية
Oyun vitrini|Game showcase|Vîtrîna lîstikan|واجهة الألعاب
İnternetin yokken de oynanır, reklam yok.|Works offline too, no ads.|Bê înternet jî tê lîstin, reklam tune.|تُلعب دون إنترنت أيضًا وبلا إعلانات.
Aynı nesneleri eşleştir.|Match the same objects.|Tiştên wek hev bibîne.|طابق الأشياء المتشابهة.
İki kart çevir, aynı nesneyi bul.|Flip two cards and find the same object.|Du kartan bizivirîne, heman tiştî bibîne.|اقلب بطاقتين واعثر على الشيء نفسه.
Anahtar|Key|Mifte|مفتاح
Deniz kabuğu|Seashell|Qalikê deryayê|صدفة
Cep saati|Pocket watch|Saeta berîkê|ساعة جيب
Porselen kuş|Porcelain bird|Çûka porselen|طائر خزفي
Topaç|Spinning top|Zivirok|بلبل
Cezve|Coffee pot|Cezwe|ركوة قهوة
Pusula|Compass|Pûsula|بوصلة
Eldiven|Mitten|Lepik|قفاز
Mum|Candle|Find|شمعة
Araba|Car|Erebe|سيارة
Fotoğraf makinesi|Camera|Kamera|كاميرا
Satranç atı|Chess knight|Hespê şetrencê|حصان الشطرنج
Keman|Violin|Keman|كمان
Fener|Lantern|Fanos|فانوس
Kozalak|Pine cone|Gozika çamê|كوز صنوبر
Nar|Pomegranate|Hinar|رمان
Çan|Bell|Zengil|جرس
Büyüteç|Magnifying glass|Zêrebîn|عدسة مكبرة
en az|at least|herî kêm|على الأقل
En çok kullandıkların|Your most used|Yên ku tu herî zêde bi kar tînî|الأكثر استخدامًا لديك
Finaller için|For finals|Ji bo fînalan|للامتحانات النهائية
Dönem, genel ve hedef ortalama|Term, overall and target GPA|Navînciya demsalê, giştî û armancê|معدل الفصل والعام والمستهدف
Haftanı kur, resim olarak kaydet|Build your week, save as an image|Hefteya xwe ava bike, wek wêne tomar bike|رتّب أسبوعك واحفظه كصورة
Birim çevirici|Unit converter|Veguherîna yekeyan|محوّل الوحدات
Uzunluk, ağırlık, sıcaklık ve dahası|Length, weight, temperature and more|Dirêjahî, giranî, germahî û zêdetir|الطول والوزن والحرارة والمزيد
Final çalışma planı|Finals study plan|Plana xebata fînalê|خطة الدراسة للنهائي
Konularını günlere böl|Spread your topics over the days|Mijarên xwe li rojan parve bike|وزّع مواضيعك على الأيام
Ödev ve belge|Homework and documents|Erk û belge|الواجبات والمستندات
PDF araçları|PDF tools|Amûrên PDF|أدوات PDF
Fotoğraftan PDF, birleştir, küçült|Photos to PDF, merge, shrink|Ji wêneyan PDF, yek bike, biçûk bike|صور إلى PDF، دمج، تصغير
Kaynakça hazırla|Make a bibliography|Çavkaniyan amade bike|إعداد قائمة المراجع
APA ve IEEE biçiminde|In APA and IEEE style|Bi şêwaza APA û IEEE|بأسلوب APA و IEEE
Kelime ve karakter sayacı|Word and character counter|Jimêrerê peyv û tîpan|عدّاد الكلمات والأحرف
Ödevin kaç kelime, gör|See how long your homework is|Bibîne erka te çend peyv e|اعرف عدد كلمات واجبك
Karekod oluştur|Create a QR code|QR kodê çêke|إنشاء رمز QR
Bağlantı, yazı ya da Wi-Fi|Link, text or Wi-Fi|Girêdan, nivîs an Wi-Fi|رابط أو نص أو Wi-Fi
Günlük hayat|Daily life|Jiyana rojane|الحياة اليومية
Bütçe|Budget|Budce|الميزانية
Ay sonuna ne kadar kaldı?|How much is left for the month?|Heta dawiya mehê çiqas ma?|كم بقي حتى نهاية الشهر؟
Ev masrafı bölüştür|Split house costs|Mesrefa malê parve bike|تقسيم مصاريف البيت
Kim kime ne kadar verecek?|Who owes whom, and how much?|Kî dê çiqasî bide kê?|من يدفع لمن وكم؟
Yurt hatırlatıcısı|Dorm reminder|Bîrxistina wargehê|منبّه السكن
Çamaşır ve yemek saati|Laundry and meal times|Demê cilşûştin û xwarinê|مواعيد الغسيل والطعام
Araç ara|Search tools|Li amûran bigere|ابحث عن أداة
Bu adla bir araç yok. Başka bir kelime dene.|No tool with that name. Try another word.|Bi vî navî amûrek tune. Peyveke din biceribîne.|لا توجد أداة بهذا الاسم. جرّب كلمة أخرى.
Açılıyor…|Opening…|Vedibe…|جارٍ الفتح…
Araç açılamadı. İnternetini kontrol edip yeniden dene.|The tool couldn't open. Check your internet and try again.|Amûr venebû. Înterneta xwe kontrol bike û dîsa biceribîne.|تعذّر فتح الأداة. تحقق من الإنترنت وحاول مجددًا.
100’lük|Out of 100|Ji 100an|من 100
Not sistemi|Grading system|Pergala notan|نظام الدرجات
Derslerimi getir|Add my courses|Dersên min bîne|أضف موادي
Önceki dönemler|Previous terms|Demsalên berê|الفصول السابقة
Genel ortalaman|Your overall GPA|Navînciya te ya giştî|معدلك العام
Toplam AKTS|Total ECTS|AKTS ya giştî|مجموع ECTS
Ortalamam şu olsun|The GPA I want|Bila navînciya min ev be|المعدل الذي أريده
Hedefin|Your target|Armanca te|هدفك
Hedefini yaz, bu dönem kaç ortalama gerektiğini gör.|Enter your target and see the GPA you need this term.|Armanca xwe binivîse, bibîne vê demsalê çi navîncî pêwîst e.|اكتب هدفك لترى المعدل المطلوب هذا الفصل.
Bölümün hangi not sistemini kullanıyorsa onu seç. AKTS kredileri ders bilgi formunda yazar.|Pick the grading system your department uses. ECTS credits are on the course information form.|Pergala notan a ku beşa te bi kar tîne hilbijêre. Krediyên AKTS di forma agahiya dersê de ne.|اختر نظام الدرجات الذي يستخدمه قسمك. نقاط ECTS مكتوبة في نموذج معلومات المادة.
Bu hedefin zaten üstünde kalıyorsun.|You already stay above this target.|Tu jixwe li ser vê armancê dimînî.|أنت أعلى من هذا الهدف أصلًا.
Bu dönem gereken ortalama|GPA needed this term|Navînciya pêwîst a vê demsalê|المعدل المطلوب هذا الفصل
Her dersten en az|At least, in every course|Ji her dersê herî kêm|على الأقل في كل مادة
Bu dönem yetişmiyor.|Not reachable this term.|Vê demsalê nagihîje.|لا يمكن بلوغه هذا الفصل.
Önce bu dönemki derslerini yaz.|First enter this term's courses.|Pêşî dersên vê demsalê binivîse.|اكتب أولًا مواد هذا الفصل.
Vize notunu 0 ile 100 arasında yaz|Enter a midterm grade from 0 to 100|Nota vîzeyê di navbera 0 û 100 de binivîse|اكتب درجة النصفي بين 0 و100
Önce vize notunu yaz.|Enter your midterm grade first.|Pêşî nota vîzeyê binivîse.|اكتب درجة النصفي أولًا.
Bu dersi sakla|Save this course|Vê dersê tomar bike|احفظ هذه المادة
Sakla|Save|Tomar bike|احفظ
Sakladığın dersler|Saved courses|Dersên te yên tomarkirî|المواد المحفوظة
Pay ders bilgi formunda yazar; ara sınav %40 ile %60 arasında sayılır ve finalde en az 50 gerekir. Çan sistemi uygulanan derslerde harf notu değişebilir.|The share is on the course information form; the midterm counts for 40% to 60% and you need at least 50 in the final. Letter grades may differ in courses graded on a curve.|Par di forma agahiya dersê de ye; vîze di navbera %40 û %60 de tê hesibandin û di fînalê de herî kêm 50 pêwîst e. Di dersên bi pergala çanê de nota tîpî dikare biguhere.|النسبة مكتوبة في نموذج معلومات المادة؛ يُحتسب النصفي بين 40% و60% ويلزم 50 على الأقل في النهائي. قد تتغير الدرجة الحرفية في المواد التي تعتمد المنحنى.
Yönetmeliğe göre teorik derslerin en az %70’ine, uygulamaların en az %80’ine katılman gerekir. Yoklamayı dersin hocası tutar, son söz onundur.|By regulation you must attend at least 70% of theory classes and 80% of practical ones. The lecturer keeps attendance and has the final say.|Li gorî rêziknameyê divê tu herî kêm beşdarî %70ê dersên teorîk û %80ê yên pratîk bibî. Mamoste amadebûnê digire, gotina dawî ya wî/wê ye.|حسب اللائحة يجب حضور 70% على الأقل من الدروس النظرية و80% من العملية. المدرّس يسجّل الحضور وله الكلمة الأخيرة.
Bir saat azalt|One hour less|Saetekê kêm bike|ساعة أقل
Bir saat ekle|One hour more|Saetekê zêde bike|ساعة أكثر
gün kaldı|days left|roj man|يوم متبقٍ
Bugün son gün|Today is the last day|Îro roja dawî ye|اليوم هو اليوم الأخير
Başarılar|Good luck|Serkeftin|بالتوفيق
Saat (isteğe bağlı)|Time (optional)|Saet (ne mecbûrî)|الساعة (اختياري)
Sınavı sil|Delete exam|Azmûnê jê bibe|حذف الامتحان
Süreler|Durations|Dem|المدد
Hazır süreler|Preset durations|Demên amade|مدد جاهزة
Çalışma (dakika)|Work (minutes)|Xebat (deqe)|العمل (دقيقة)
Mola (dakika)|Break (minutes)|Navber (deqe)|الاستراحة (دقيقة)
Son 7 gün|Last 7 days|7 rojên dawî|آخر 7 أيام
Ne çalışıyorsun?|What are you working on?|Tu li ser çi dixebitî?|ماذا تدرس الآن؟
Bu güne ders eklemedin.|No classes on this day yet.|Te ji bo vê rojê ders zêde nekir.|لم تضف مواد لهذا اليوم.
Bitiş|End|Dawî|النهاية
Derslik (isteğe bağlı)|Classroom (optional)|Dersxane (ne mecbûrî)|القاعة (اختياري)
Gün|Day|Roj|اليوم
Haftan|Your week|Hefteya te|أسبوعك
Haftalık ders programı|Weekly timetable|Bernameya dersan a hefteyî|جدول الدروس الأسبوعي
Resim olarak kaydet|Save as image|Wek wêne tomar bike|احفظ كصورة
Bitiş saati başlangıçtan sonra olmalı.|The end time must be after the start.|Divê dema dawî piştî destpêkê be.|يجب أن تكون النهاية بعد البداية.
Sınavların|Your exams|Azmûnên te|امتحاناتك
Sınav günü|Exam day|Roja azmûnê|يوم الامتحان
Kaç konu var?|How many topics?|Çend mijar hene?|كم موضوعًا؟
Plana ekle|Add to plan|Li planê zêde bike|أضف إلى الخطة
Notlardaki derslerimden seç|Pick from my courses in Notes|Ji dersên min ên di Notan de hilbijêre|اختر من موادي في الملاحظات
Genel tekrar|General review|Dubarekirina giştî|مراجعة عامة
Sınavlarını ekle, konularını kalan günlere bölelim. Yetiştiremediğin gün olursa plan kendini yeniler.|Add your exams and we'll spread your topics over the days left. If you miss a day, the plan updates itself.|Azmûnên xwe zêde bike, em mijaran li rojên mayî parve bikin. Heke rojek bimîne, plan xwe nû dike.|أضف امتحاناتك لنوزّع المواضيع على الأيام المتبقية. إن فاتك يوم تتجدد الخطة تلقائيًا.
Fotoğraftan|From photos|Ji wêneyan|من الصور
Birleştir|Merge|Yek bike|دمج
Küçült|Shrink|Biçûk bike|تصغير
İşlem|Action|Kar|العملية
Fotoğraf seç|Choose photos|Wêneyan hilbijêre|اختر صورًا
Her fotoğraf bir sayfa olur|Each photo becomes a page|Her wêne dibe rûpelek|كل صورة تصبح صفحة
PDF seç|Choose a PDF|PDF hilbijêre|اختر ملف PDF
PDF ya da fotoğraf ekle|Add PDFs or photos|PDF an wêne zêde bike|أضف ملفات PDF أو صورًا
Sıraya göre tek dosya olur|Joined into one file in this order|Li gorî rêzê dibe yek pel|تُجمع في ملف واحد بالترتيب
Sayfalar resme çevrilir, yazılar seçilemez olur|Pages become images, so text can't be selected|Rûpel dibin wêne, nivîs êdî nayê hilbijartin|تتحول الصفحات إلى صور فلا يمكن تحديد النص
Ne kadar küçülsün?|How much smaller?|Çiqas biçûk bibe?|ما مقدار التصغير؟
Az|A little|Hindik|قليلًا
Çok|A lot|Pir|كثيرًا
PDF hazır|PDF ready|PDF amade ye|ملف PDF جاهز
PDF yap|Make PDF|PDF çêke|أنشئ PDF
PDF’i kaydet|Save PDF|PDF tomar bike|احفظ PDF
Yeni dosya|New file|Pelê nû|ملف جديد
Dosyaların telefonundan çıkmaz, her şey burada yapılır. Sayfadan ayrılınca listeden silinir.|Your files never leave your phone; everything happens here. The list is cleared when you leave the page.|Pelên te ji telefona te dernakevin, her tişt li vir tê kirin. Dema tu ji rûpelê derkevî ji lîsteyê tên jêbirin.|ملفاتك لا تغادر هاتفك وكل شيء يتم هنا. تُمسح القائمة عند مغادرة الصفحة.
Fotoğraf hazırlanıyor…|Preparing photo…|Wêne tê amadekirin…|جارٍ تجهيز الصورة…
Burada fotoğraf seç. PDF için Birleştir’i kullan.|Choose photos here. Use Merge for PDFs.|Li vir wêne hilbijêre. Ji bo PDF “Yek bike” bi kar bîne.|اختر صورًا هنا. لملفات PDF استخدم «دمج».
Bir PDF dosyası seç.|Choose a PDF file.|Pelekî PDF hilbijêre.|اختر ملف PDF.
En fazla 60 dosya eklenebilir.|You can add up to 60 files.|Herî zêde 60 pel dikarin werin zêdekirin.|يمكن إضافة 60 ملفًا كحد أقصى.
Dosya çok büyük, en fazla 100 MB olabilir.|The file is too big; the limit is 100 MB.|Pel pir mezin e, herî zêde 100 MB dibe.|الملف كبير جدًا، الحد الأقصى 100 م.ب.
PDF şifreli. Şifresini kaldırıp yeniden dene.|The PDF is password protected. Remove the password and try again.|PDF bi şîfre ye. Şîfreyê rake û dîsa biceribîne.|الملف محمي بكلمة مرور. أزلها وحاول مجددًا.
Bu işlem için bir kez internete bağlanman gerekiyor.|You need to go online once for this.|Ji bo vî karî divê tu carekê bi înternetê ve girê bidî.|يلزم الاتصال بالإنترنت مرة واحدة لهذه العملية.
Birleştirmek için en az iki dosya ekle.|Add at least two files to merge.|Ji bo yekkirinê herî kêm du pelan zêde bike.|أضف ملفين على الأقل للدمج.
Bu PDF zaten küçük, daha fazla küçülmüyor.|This PDF is already small and can't shrink further.|Ev PDF jixwe biçûk e, bêtir biçûk nabe.|هذا الملف صغير أصلًا ولا يمكن تصغيره أكثر.
Uygulama şimdilik dosya kaydedemiyor. Siteyi Chrome’da açıp yeniden dene.|The app can't save files yet. Open the site in Chrome and try again.|Sepan hê nikare pelan tomar bike. Malperê di Chrome de veke û dîsa biceribîne.|لا يستطيع التطبيق حفظ الملفات حاليًا. افتح الموقع في Chrome وحاول مجددًا.
Kopyalanamadı, yazıyı seçip kendin kopyala.|Couldn't copy. Select the text and copy it yourself.|Nehat kopîkirin, nivîsê hilbijêre û bi xwe kopî bike.|تعذّر النسخ. حدّد النص وانسخه بنفسك.
Biçim|Style|Şêwaz|الأسلوب
Kaynaklarını ekle, listen sıralı ve kopyalamaya hazır olsun.|Add your sources and get an ordered list ready to copy.|Çavkaniyên xwe zêde bike, lîsteya te rêzkirî û ji bo kopîkirinê amade be.|أضف مراجعك لتحصل على قائمة مرتبة جاهزة للنسخ.
Kaynak ekle|Add source|Çavkaniyê zêde bike|أضف مرجعًا
Kaynak türü|Source type|Cureyê çavkaniyê|نوع المرجع
Kitap|Book|Pirtûk|كتاب
Makale|Article|Gotar|مقال
İnternet|Website|Înternet|إنترنت
Tez|Thesis|Tez|رسالة
Yazarlar (her satıra bir kişi)|Authors (one per line)|Nivîskar (her rêzekê kesek)|المؤلفون (واحد في كل سطر)
Yazar bir kurum|The author is an organisation|Nivîskar sazî ye|المؤلف مؤسسة
Kitabın adı|Book title|Navê pirtûkê|عنوان الكتاب
Yıl|Year|Sal|السنة
Yayınevi|Publisher|Weşanxane|دار النشر
Baskı (isteğe bağlı)|Edition (optional)|Çap (ne mecbûrî)|الطبعة (اختياري)
Hocanın ya da bölümünün kendi yazım kılavuzu varsa onu esas al.|If your lecturer or department has its own style guide, follow that.|Heke rêbera nivîsandinê ya mamoste an beşa te hebe, li gorî wê bike.|إن كان لمدرّسك أو قسمك دليل كتابة خاص فاتبعه.
Makalenin adı|Article title|Navê gotarê|عنوان المقال
Dergi|Journal|Kovar|المجلة
Cilt|Volume|Cild|المجلد
Sayı|Issue|Hejmar|العدد
Sayfalar|Pages|Rûpel|الصفحات
DOI (isteğe bağlı)|DOI (optional)|DOI (ne mecbûrî)|DOI (اختياري)
Sayfanın başlığı|Page title|Sernavê rûpelê|عنوان الصفحة
Sitenin adı|Site name|Navê malperê|اسم الموقع
Adresi|Address|Navnîşan|العنوان
Yayın yılı|Year published|Sala weşanê|سنة النشر
Baktığın tarih|Date you visited|Roja ku te lê nihêrî|تاريخ الاطلاع
Tezin adı|Thesis title|Navê tezê|عنوان الرسالة
Türü|Type|Cure|النوع
Üniversite|University|Zanîngeh|الجامعة
Adresi (isteğe bağlı)|Address (optional)|Navnîşan (ne mecbûrî)|العنوان (اختياري)
Kaynakçayı kopyala|Copy bibliography|Çavkaniyan kopî bike|انسخ قائمة المراجع
Kaynağı düzelt|Edit source|Çavkaniyê sererast bike|تعديل المرجع
Karakter|Characters|Tîp|الأحرف
Boşluksuz karakter|Characters without spaces|Tîpên bê valahî|الأحرف بلا مسافات
Cümle|Sentences|Hevok|الجمل
Paragraf|Paragraphs|Paragraf|الفقرات
Sayfa (yaklaşık)|Pages (approx.)|Rûpel (nêzîkî)|الصفحات (تقريبًا)
Okuma süresi (dakika)|Reading time (minutes)|Dema xwendinê (deqe)|مدة القراءة (دقيقة)
Metnin|Your text|Nivîsa te|نصك
Kopyala|Copy|Kopî bike|نسخ
Temizle|Clear|Paqij bike|مسح
Metin silindi|Text cleared|Nivîs hat jêbirin|تم مسح النص
Yazını buraya yapıştır ya da yaz|Paste or type your text here|Nivîsa xwe li vir bizeliqîne an binivîse|الصق نصك هنا أو اكتبه
Bağlantı ya da yazı|Link or text|Girêdan an nivîs|رابط أو نص
Yazınca karekodun burada çıkar.|Your QR code appears here as you type.|Dema tu binivîsî QR koda te li vir derdikeve.|يظهر رمز QR هنا عند الكتابة.
Bu yazı karekoda sığmıyor, biraz kısalt.|This text doesn't fit in a QR code; shorten it a little.|Ev nivîs di QR kodê de hilnayê, hinekî kurt bike.|هذا النص لا يتسع في الرمز، اختصره قليلًا.
Karekod türü|QR code type|Cureyê QR kodê|نوع الرمز
Karekod|QR code|QR kod|رمز QR
Ağ adı|Network name|Navê torê|اسم الشبكة
Şifre|Password|Şîfre|كلمة المرور
Okutan kişi ağa şifre yazmadan bağlanır. Şifren kaydedilmez.|Whoever scans it joins the network without typing the password. Your password isn't saved.|Kesê ku dixwîne bêyî şîfre binivîse bi torê ve girê dide. Şîfreya te nayê tomarkirin.|من يمسحه يتصل بالشبكة دون كتابة كلمة المرور. لا تُحفظ كلمة مرورك.
Harcadığın|Spent|Te xerc kir|ما أنفقته
Kalan|Left|Ma|المتبقي
Bütçeni aştın|Over budget|Te budceya xwe derbas kir|تجاوزت ميزانيتك
Aylık paranı yazınca kalanı görürsün|Enter your monthly money to see what's left|Pereyê xwe yê mehane binivîse da ku ya mayî bibînî|اكتب مالك الشهري لترى المتبقي
Harcama ekle|Add spending|Lêçûnê zêde bike|أضف مصروفًا
Harcama türü|Spending type|Cureyê lêçûnê|نوع المصروف
Tutar (TL)|Amount (TL)|Bir (TL)|المبلغ (TL)
Tutarı rakamla yaz.|Enter the amount in numbers.|Birê bi hejmaran binivîse.|اكتب المبلغ بالأرقام.
Kira ve yurt|Rent and dorm|Kirê û wargeh|الإيجار والسكن
Fatura|Bills|Fature|الفواتير
Eğlence|Fun|Kêf|الترفيه
Diğer|Other|Yên din|أخرى
Bu ayki paran|Your money this month|Pereyê te yê vê mehê|مالك هذا الشهر
Burs, harçlık, maaş (TL)|Grant, allowance, salary (TL)|Burs, xerçlix, meaş (TL)|منحة، مصروف، راتب (TL)
Önceki ay|Previous month|Meha berê|الشهر السابق
Sonraki ay|Next month|Meha din|الشهر التالي
Nereye gitti?|Where did it go?|Çû ku derê?|أين ذهب؟
Harcamaların|Your spending|Lêçûnên te|مصروفاتك
Hepsini göster|Show all|Hemûyan nîşan bide|عرض الكل
Harcamayı sil|Delete spending|Lêçûnê jê bibe|حذف المصروف
Evdekiler|People at home|Yên li malê|سكان البيت
Önce kendini, sonra ev arkadaşlarını ekle.|Add yourself first, then your housemates.|Pêşî xwe, paşê hevalên malê zêde bike.|أضف نفسك أولًا ثم رفاق السكن.
Ad|Name|Nav|الاسم
Ödeşmek için|To settle up|Ji bo hevdîtina hesab|لتصفية الحساب
Hesap kapandı|All settled|Hesab hat girtin|تمت التصفية
Hesabı kopyala|Copy summary|Hesabê kopî bike|انسخ الحساب
Hesabı kapat|Close the account|Hesabê bigire|أغلق الحساب
Hesap kapansın mı?|Close the account?|Bila hesab were girtin?|هل تريد إغلاق الحساب؟
Herkes ödediyse masraf listesi silinir, kişiler kalır.|If everyone has paid, the cost list is cleared and the people stay.|Heke her kesî da, lîsteya mesrefan tê jêbirin, kes dimînin.|إن دفع الجميع تُمسح قائمة المصاريف ويبقى الأشخاص.
Masraf ekle|Add cost|Mesrefê zêde bike|أضف مصروفًا
Ne için?|What for?|Ji bo çi?|لأجل ماذا؟
Kim ödedi?|Who paid?|Kê da?|من دفع؟
Kimler paylaşıyor?|Who shares it?|Kî parve dike?|من يتقاسمه؟
Masraflar|Costs|Mesref|المصاريف
Ödeyen|Paid by|Yê ku da|الدافع
Kişiyi çıkar|Remove person|Kesê derxe|إزالة الشخص
Doğal gaz|Natural gas|Gaza xwezayî|الغاز الطبيعي
Masrafı sil|Delete cost|Mesrefê jê bibe|حذف المصروف
Bu ad zaten var.|That name is already there.|Ev nav jixwe heye.|هذا الاسم موجود أصلًا.
En az bir kişi seç.|Choose at least one person.|Herî kêm kesekî hilbijêre.|اختر شخصًا واحدًا على الأقل.
En fazla 12 kişi eklenebilir.|You can add up to 12 people.|Herî zêde 12 kes dikarin werin zêdekirin.|يمكن إضافة 12 شخصًا كحد أقصى.
Bu kişinin masrafı var. Önce hesabı kapat ya da masrafı sil.|This person has costs. Close the account or delete the cost first.|Mesrefa vî kesî heye. Pêşî hesabê bigire an mesrefê jê bibe.|لهذا الشخص مصاريف. أغلق الحساب أو احذف المصروف أولًا.
Çamaşır|Laundry|Cilşûştin|الغسيل
Çamaşırın bitti, makineyi boşalt|Your laundry is done, empty the machine|Cilên te qediyan, makîneyê vala bike|انتهى غسيلك، أفرغ الغسالة
Kahvaltı başladı|Breakfast has started|Taştê dest pê kir|بدأ الإفطار
Akşam yemeği başladı|Dinner has started|Şîv dest pê kir|بدأ العشاء
Makineyi çalıştırınca başlat|Start when you start the machine|Dema te makîne xebitand dest pê bike|ابدأ عند تشغيل الغسالة
Yemek saati|Meal time|Dema xwarinê|وقت الطعام
Her gün 06.30|Every day 06.30|Her roj 06.30|كل يوم 06.30
Her gün 16.00|Every day 16.00|Her roj 16.00|كل يوم 16.00
Bildirimlere izin ver|Allow notifications|Destûrê bide agahdariyan|اسمح بالإشعارات
Uyarı, KampüsCepte açıkken gelir. Site kapalıyken de haber almak için telefon takvimine ekle.|Alerts come while KampüsCepte is open. To be told when it's closed too, add it to your phone calendar.|Hişyarî dema KampüsCepte vekirî be tê. Ji bo ku dema girtî be jî agahdar bibî, li salnameya telefonê zêde bike.|يصل التنبيه عندما يكون KampüsCepte مفتوحًا. لتصلك التنبيهات وهو مغلق أضفه إلى تقويم الهاتف.
Telefon takvimine ekle|Add to phone calendar|Li salnameya telefonê zêde bike|أضف إلى تقويم الهاتف
Takvime ekle|Add to calendar|Li salnameyê zêde bike|أضف إلى التقويم
Durdur|Stop|Rawestîne|إيقاف
Tür|Type|Cure|النوع
Değer|Value|Nirx|القيمة
Birim|Unit|Yeke|الوحدة
Uzunluk|Length|Dirêjahî|الطول
Ağırlık|Weight|Giranî|الوزن
Sıcaklık|Temperature|Germahî|الحرارة
Alan|Area|Rûber|المساحة
Hacim|Volume|Qebare|الحجم
Hız|Speed|Lez|السرعة
Basınç|Pressure|Pestan|الضغط
Enerji|Energy|Enerjî|الطاقة
Veri|Data|Dane|البيانات
Açı|Angle|Goşe|الزاوية
Milimetre|Millimetre|Mîlîmetre|مليمتر
Santimetre|Centimetre|Santîmetre|سنتيمتر
Metre|Metre|Metre|متر
Kilometre|Kilometre|Kîlometre|كيلومتر
İnç|Inch|Înç|بوصة
Fit|Foot|Fît|قدم
Yarda|Yard|Yarda|ياردة
Mil|Mile|Mîl|ميل
Miligram|Milligram|Mîlîgram|مليغرام
Gram|Gram|Gram|غرام
Kilogram|Kilogram|Kîlogram|كيلوغرام
Ton|Tonne|Ton|طن
Ons|Ounce|Ons|أونصة
Libre|Pound|Lîbre|رطل
Santigrat|Celsius|Santîgrat|مئوية
Fahrenhayt|Fahrenheit|Fahrenhayt|فهرنهايت
Kelvin|Kelvin|Kelvin|كلفن
Santimetrekare|Square centimetre|Santîmetrekare|سنتيمتر مربع
Metrekare|Square metre|Metrekare|متر مربع
Dönüm|Dönüm (1,000 m²)|Donim|دونم
Hektar|Hectare|Hektar|هكتار
Kilometrekare|Square kilometre|Kîlometrekare|كيلومتر مربع
Fitkare|Square foot|Fîtkare|قدم مربعة
Mililitre|Millilitre|Mîlîlître|مليلتر
Litre|Litre|Lître|لتر
Santimetreküp|Cubic centimetre|Santîmetrekup|سنتيمتر مكعب
Metreküp|Cubic metre|Metrekup|متر مكعب
Galon (ABD)|Gallon (US)|Galon (DYA)|غالون (أمريكي)
Metre/saniye|Metres/second|Metre/çirke|متر/ثانية
Kilometre/saat|Kilometres/hour|Kîlometre/saet|كيلومتر/ساعة
Mil/saat|Miles/hour|Mîl/saet|ميل/ساعة
Deniz mili/saat|Knot|Mîla deryayê/saet|عقدة
Paskal|Pascal|Paskal|باسكال
Kilopaskal|Kilopascal|Kîlopaskal|كيلوباسكال
Bar|Bar|Bar|بار
Atmosfer|Atmosphere|Atmosfer|ضغط جوي
Milimetre cıva|Millimetre of mercury|Mîlîmetre cîwa|مليمتر زئبق
Psi|Psi|Psi|رطل/بوصة مربعة
Jul|Joule|Jul|جول
Kilojul|Kilojoule|Kîlojul|كيلوجول
Kalori|Calorie|Kalorî|سعرة
Kilokalori|Kilocalorie|Kîlokalorî|كيلوسعرة
Vatsaat|Watt-hour|Watsaet|واط ساعة
Kilovatsaat|Kilowatt-hour|Kîlowatsaet|كيلوواط ساعة
Elektronvolt|Electronvolt|Elektronvolt|إلكترون فولت
Bit|Bit|Bît|بت
Bayt|Byte|Bayt|بايت
Kilobayt|Kilobyte|Kîlobayt|كيلوبايت
Megabayt|Megabyte|Megabayt|ميغابايت
Gigabayt|Gigabyte|Gîgabayt|غيغابايت
Terabayt|Terabyte|Terabayt|تيرابايت
Kibibayt|Kibibyte|Kîbîbayt|كيبيبايت
Mebibayt|Mebibyte|Mebîbayt|ميبيبايت
Gibibayt|Gibibyte|Gîbîbayt|غيبيبايت
Derece|Degree|Derece|درجة
Radyan|Radian|Radyan|راديان
Grad|Gradian|Grad|غراد
Not gönderme|Sending notes|Şandina notan|إرسال الملاحظات
Not göndermek için Google ile giriş yapman gerekir. Sunucumuzda dosyan, ders ve konu adı, yazdıysan adın, hesabının kimlik numarası ve notun durumu tutulur; e-posta adresin kaydedilmez. Toplu gönderimi engellemek için internet adresin (IP) en fazla iki gün saklanır. Fotoğrafların telefonunda yeniden kaydedilir, konum ve cihaz bilgisi silinir. PDF, Word ve PowerPoint dosyaların olduğu gibi gelir; içlerinde adın yazıyor olabilir.|You need to sign in with Google to send a note. Our server keeps your file, the course and topic, your name if you wrote it, your account's ID number and the note's status; your email address is not stored. Your internet address (IP) is kept for at most two days to prevent bulk sending. Photos are re-saved on your phone and lose their location and device details. PDF, Word and PowerPoint files arrive as they are and may contain your name.|Ji bo şandina notê divê tu bi Google têkevî. Li ser servera me pelê te, navê ders û mijarê, heke te nivîsandibe navê te, hejmara nasnameya hesabê te û rewşa notê tên parastin; navnîşana e-nameya te nayê tomarkirin. Ji bo rêgirtina şandina bi komî, navnîşana te ya înternetê (IP) herî zêde du rojan tê parastin. Wêneyên te li telefona te ji nû ve tên tomarkirin, agahiyên cih û cîhazê tên jêbirin. Pelên PDF, Word û PowerPoint wek xwe tên; dibe ku navê te tê de hebe.|تحتاج إلى تسجيل الدخول بحساب Google لإرسال ملاحظة. يحتفظ خادمنا بملفك واسم المادة والموضوع واسمك إن كتبته ورقم معرّف حسابك وحالة الملاحظة؛ ولا يُحفظ بريدك الإلكتروني. يُحفظ عنوان الإنترنت (IP) يومين على الأكثر لمنع الإرسال الجماعي. تُحفظ صورك من جديد على هاتفك فتُحذف بيانات الموقع والجهاز. أما ملفات PDF وWord وPowerPoint فتصل كما هي وقد يكون اسمك مكتوبًا فيها.
Dosyanı yalnızca yönetici görür. İncelendikten 3 gün sonra, incelenmezse 30 gün sonra sunucudan silinir. Ders, konu ve durum bilgisi en fazla bir yıl kalır. “Not gönder” ekranındaki çarpıya basarak notunu ve kaydını istediğin zaman silebilirsin.|Only the administrator sees your file. It is deleted from the server 3 days after review, or after 30 days if not reviewed. The course, topic and status stay for at most one year. You can delete your note and its record any time by tapping the cross on the “Send a note” screen.|Pelê te tenê rêveber dibîne. 3 roj piştî lêkolînê, heke neyê lêkolîn piştî 30 rojan ji serverê tê jêbirin. Agahiyên ders, mijar û rewşê herî zêde salekê dimînin. Tu dikarî her dem li ekrana “Not bişîne” li xaçê bixî û nota xwe û tomara wê jê bibî.|لا يرى ملفك سوى المسؤول. يُحذف من الخادم بعد 3 أيام من المراجعة، أو بعد 30 يومًا إن لم يُراجع. تبقى معلومات المادة والموضوع والحالة سنة على الأكثر. يمكنك حذف ملاحظتك وسجلها متى شئت بالضغط على علامة × في شاشة “أرسل ملاحظة”.
Derslerim|My courses|Dersên min|موادي
Bütün dersler|All courses|Hemû ders|كل المواد
Derslerin|Your courses|Dersên te|موادك
Derslerini bir kez seç|Pick your courses once|Dersên xwe carekê hilbijêre|اختر موادك مرة واحدة
Bölümünü ve sınıfını söyle, kitapların rafta hazır dursun.|Tell us your department and year, and your books will be ready on the shelf.|Beş û pola xwe bêje, bila pirtûkên te li ser refikê amade bin.|أخبرنا بقسمك وسنتك لتكون كتبك جاهزة على الرف.
Fakülte ve bölüm|Faculty and department|Fakulte û beş|الكلية والقسم
Final planı|Finals plan|Plana fînalê|خطة النهائي
Sınav günlerini gir|Enter exam dates|Rojên azmûnê binivîse|أدخل مواعيد الامتحانات
Sınav günleri|Exam dates|Rojên azmûnê|مواعيد الامتحانات
Sınav günlerini yaz, bugün hangi üniteye çalışacağın burada çıksın.|Add your exam dates and see here which unit to study today.|Rojên azmûnê binivîse, li vir derkeve ku îro tu yê li kîjan yekîneyê bixebitî.|أدخل مواعيد امتحاناتك لتظهر هنا الوحدة التي ستدرسها اليوم.
Bilmediğini boş bırak, sonra eklersin.|Leave unknown ones blank; you can add them later.|Yên ku nizanî vala bihêle, paşê lê zêde dikî.|اترك ما لا تعرفه فارغًا وأضفه لاحقًا.
Sınav bugün|Exam today|Azmûn îro ye|الامتحان اليوم
Bugünün işi kalmadı.|Nothing left for today.|Îro tiştek nemaye.|لم يبقَ شيء لليوم.
Sonraki günler|Next days|Rojên din|الأيام التالية
Bitti olarak işaretle|Mark as done|Wek qediyayî nîşan bike|ضع علامة تم
Yanlış yaptığın sorular|Questions you got wrong|Pirsên ku te şaş kirine|الأسئلة التي أخطأت فيها
Henüz ders seçmedin|No courses picked yet|Te hîn ders hilnebijartiye|لم تختر أي مادة بعد
Bu dönem aldığın dersleri seç, hepsi burada dursun.|Pick the courses you take this term and keep them here.|Dersên vê demsalê hilbijêre, hemû li vir bimînin.|اختر مواد هذا الفصل لتبقى كلها هنا.
Derslerimi seç|Pick my courses|Dersên min hilbijêre|اختيار موادي
Derslerini seç|Pick your courses|Dersên xwe hilbijêre|اختر موادك
Bu dönem aldıklarını işaretle, istediğin zaman değiştirirsin.|Tick the ones you take this term; you can change them any time.|Yên vê demsalê nîşan bike, kengî bixwazî diguherînî.|حدّد مواد هذا الفصل، ويمكنك تغييرها متى شئت.
Yazdığına en yakın sonuçlar|Closest matches to what you typed|Encamên herî nêzî nivîsa te|أقرب النتائج لما كتبت
Notların içinde geçenler|Found inside notes|Yên di nav notan de|داخل الملاحظات
Notların içinde aranıyor…|Searching inside notes…|Di nav notan de tê gerîn…|جارٍ البحث داخل الملاحظات…
Telefonuna indirdiklerin|Saved on your phone|Yên li telefona te|المحفوظة على هاتفك
İnternetsiz açılır|Opens offline|Bê înternet vedibe|يفتح دون إنترنت
İndirilen notu sil|Delete saved note|Nota daxistî jê bibe|حذف الملاحظة المحفوظة
İnternetsiz oku|Read offline|Bê înternet bixwîne|اقرأ دون إنترنت
Telefonunda, internetsiz açılır|On your phone, opens offline|Li telefona te ye, bê înternet vedibe|على هاتفك، يفتح دون إنترنت
İndirilemedi, tekrar dene|Couldn't download, try again|Nehat daxistin, dîsa biceribîne|تعذر التنزيل، حاول مرة أخرى
İndirilen not silinsin mi?|Delete the saved note?|Nota daxistî were jêbirin?|حذف الملاحظة المحفوظة؟
Bu dersi internetsiz okuyamazsın, istediğinde yeniden indirirsin.|You won't be able to read this course offline until you download it again.|Tu yê nikaribî vê dersê bê înternet bixwînî, dixwazî dîsa daxe.|لن تتمكن من قراءة هذه المادة دون إنترنت حتى تنزّلها مجددًا.
Bilgi kartları|Flashcards|Kartên agahiyê|بطاقات المعلومات
Soruyu gör, cevabı düşün, kartı çevir|See the question, think, flip the card|Pirsê bibîne, bifikire, kartê bizivirîne|اقرأ السؤال، فكّر، ثم اقلب البطاقة
Bugünlük bitti|Done for today|Ji bo îro qediya|انتهى لليوم
Doğru cevabı ve nedenini gör|See the right answer and why|Bersiva rast û sedemê bibîne|شاهد الإجابة الصحيحة وسببها
Ünite testleri|Unit tests|Testên yekîneyan|اختبارات الوحدات
Bu turu bitirdin|Round finished|Te ev ger qedand|أنهيت هذه الجولة
Bugünlük kart kalmadı|No cards left today|Îro kart neman|لا بطاقات متبقية اليوم
Sırada bekleyen kartların var.|You still have cards waiting.|Hîn kartên te hene.|لا تزال لديك بطاقات بانتظارك.
Bildiğin kartlar birkaç gün sonra yeniden karşına çıkacak.|Cards you know will come back in a few days.|Kartên ku tu dizanî piştî çend rojan dîsa derdikevin.|البطاقات التي تعرفها ستعود بعد أيام.
Hepsini yeniden çalış|Study them all again|Hemûyan dîsa bixebite|راجعها كلها من جديد
Tekrar et|Again|Dubare bike|أعد
Biliyorum|I know it|Dizanim|أعرفها
Yanlışın yok|No mistakes|Şaşiya te tune|لا أخطاء لديك
Ünite testlerinde yanlış yaptığın sorular burada birikir.|Questions you miss in unit tests collect here.|Pirsên ku tu di testên yekîneyan de şaş dikî li vir kom dibin.|تتجمع هنا الأسئلة التي تخطئ فيها في اختبارات الوحدات.
Sendeki notu ya da çıkmış soruyu paylaş, inceleyip ekleyelim.|Share a note or past exam you have; we'll review and add it.|Not an pirsa derketî ya xwe parve bike, em binêrin û lê zêde bikin.|شارك ملاحظة أو أسئلة سابقة لديك لنراجعها ونضيفها.
Fotoğraf ekle|Add photos|Wêne lê zêde bike|أضف صورًا
Dosya seç|Choose file|Pelê hilbijêre|اختر ملفًا
PDF, Word ya da PowerPoint, en fazla 15 MB. Fotoğraflar tek PDF olur.|PDF, Word or PowerPoint, up to 15 MB. Photos become one PDF.|PDF, Word an PowerPoint, herî zêde 15 MB. Wêne dibin yek PDF.|PDF أو Word أو PowerPoint حتى 15 م.ب. تُجمع الصور في PDF واحد.
Adın (isteğe bağlı)|Your name (optional)|Navê te (ne mecbûrî)|اسمك (اختياري)
Bu notu paylaşma hakkım var.|I have the right to share this note.|Mafê min heye ku vê notê parve bikim.|لدي الحق في مشاركة هذه الملاحظة.
Google ile giriş yap ve gönder|Sign in with Google and send|Bi Google têkeve û bişîne|سجّل الدخول بحساب Google وأرسل
Hazırlanıyor…|Preparing…|Tê amadekirin…|جارٍ التحضير…
Denetleniyor…|Checking…|Tê kontrolkirin…|جارٍ الفحص…
Dosyayı kaldır|Remove file|Pelê rake|إزالة الملف
Fotoğrafı kaldır|Remove photo|Wêneyê rake|إزالة الصورة
Bir sayfa öne al|Move one page earlier|Rûpelekê bibe pêş|تقديم صفحة واحدة
Bu dosya türü alınmıyor. PDF, Word (.docx), PowerPoint (.pptx) ya da fotoğraf seç.|This file type isn't accepted. Choose a PDF, Word (.docx), PowerPoint (.pptx) or photo.|Ev cureyê pelê nayê qebûlkirin. PDF, Word (.docx), PowerPoint (.pptx) an wêne hilbijêre.|هذا النوع غير مقبول. اختر PDF أو Word (.docx) أو PowerPoint (.pptx) أو صورة.
Eski Word ve PowerPoint dosyaları alınmıyor. Dosyayı PDF olarak kaydedip yeniden seç.|Old Word and PowerPoint files aren't accepted. Save it as a PDF and choose again.|Pelên kevn ên Word û PowerPoint nayên qebûlkirin. Wek PDF tomar bike û dîsa hilbijêre.|ملفات Word وPowerPoint القديمة غير مقبولة. احفظ الملف PDF واختره مجددًا.
Dosya çok büyük, en fazla 15 MB olabilir.|The file is too big; the limit is 15 MB.|Pel pir mezin e, herî zêde 15 MB.|الملف كبير جدًا، الحد 15 م.ب.
Dosya açılamadı, bozuk olabilir.|The file couldn't be opened; it may be damaged.|Pel venebû, dibe ku xera be.|تعذر فتح الملف، قد يكون تالفًا.
Dosya şifreli. Şifresini kaldırıp yeniden seç.|The file is locked. Remove its password and choose again.|Pel şîfrekirî ye. Şîfreyê rake û dîsa hilbijêre.|الملف محمي بكلمة مرور. أزلها واختره مجددًا.
Dosyanın içinde makro ya da betik var. PDF olarak kaydedip yeniden dene.|The file contains macros or scripts. Save it as a PDF and try again.|Di pelê de makro an skrîpt heye. Wek PDF tomar bike û dîsa biceribîne.|يحتوي الملف على ماكرو أو نص برمجي. احفظه PDF وحاول مجددًا.
Bu dosya daha önce gönderilmiş.|This file has already been sent.|Ev pel berê hatiye şandin.|أُرسل هذا الملف من قبل.
Bugünlük gönderme sınırına ulaştın, yarın yeniden dene.|You've reached today's limit. Try again tomorrow.|Te sînorê îro derbas kir, sibe dîsa biceribîne.|وصلت إلى حد اليوم، حاول غدًا.
İncelenmeyi bekleyen notların var. Onlar sonuçlanınca yenisini gönderebilirsin.|You have notes waiting for review. You can send more once they're done.|Notên te yên li bendê hene. Dema ew qediyan, dikarî yên nû bişînî.|لديك ملاحظات قيد المراجعة. يمكنك إرسال غيرها بعد البت فيها.
Bugün çok fazla not geldi, yarın yeniden dene.|Too many notes came in today. Try again tomorrow.|Îro pir not hatin, sibe dîsa biceribîne.|وصلت ملاحظات كثيرة اليوم، حاول غدًا.
Bu fotoğraf açılamadı. JPG ya da PNG olarak kaydedip yeniden seç.|This photo couldn't be opened. Save it as JPG or PNG and choose again.|Ev wêne venebû. Wek JPG an PNG tomar bike û dîsa hilbijêre.|تعذر فتح الصورة. احفظها JPG أو PNG واخترها مجددًا.
Bu tarayıcıda Google girişi açılmıyor. Siteyi Chrome ya da Safari ile aç.|Google sign-in doesn't work in this browser. Open the site in Chrome or Safari.|Di vê gerokê de têketina Google venabe. Malperê bi Chrome an Safari veke.|تسجيل الدخول بـ Google لا يعمل في هذا المتصفح. افتح الموقع في Chrome أو Safari.
Önce notunu seç.|Choose your note first.|Pêşî nota xwe hilbijêre.|اختر ملاحظتك أولًا.
Gönderilemedi. Bağlantını kontrol edip yeniden dene.|Couldn't send. Check your connection and try again.|Nehat şandin. Girêdana xwe kontrol bike û dîsa biceribîne.|تعذر الإرسال. تحقق من اتصالك وحاول مجددًا.
Dersin adını yaz.|Enter the course name.|Navê dersê binivîse.|اكتب اسم المادة.
Konuyu yaz.|Enter the topic.|Mijarê binivîse.|اكتب الموضوع.
Göndermek için paylaşma hakkını onayla.|Confirm you have the right to share it.|Ji bo şandinê mafê parvekirinê erê bike.|أكد حقك في المشاركة للإرسال.
Notun bize ulaştı. Durumunu aşağıdan görebilirsin.|We got your note. You can follow its status below.|Nota te gihîşt me. Rewşa wê li jêr dibînî.|وصلتنا ملاحظتك. يمكنك متابعة حالتها أدناه.
Gönderdiklerin|Notes you sent|Yên ku te şandine|ما أرسلته
İncelemede|In review|Di lêkolînê de|قيد المراجعة
Yayınlandı|Published|Hat weşandin|نُشرت
Uygun bulunmadı|Not accepted|Nehat qebûlkirin|لم تُقبل
Süresi doldu|Expired|Dema wê qediya|انتهت مدتها
Notu geri çek|Withdraw note|Notê paşve bikişîne|سحب الملاحظة
Listeden kaldır|Remove from list|Ji lîsteyê rake|إزالة من القائمة
Tam not|Full notes|Nota tevahî|الملاحظات كاملة
Bütün sınavlar|All exams|Hemû azmûn|كل الامتحانات
Ana sayfayı düzenle|Edit home page|Rûpela sereke biguherîne|تعديل الصفحة الرئيسية
Bölümleri istediğin sıraya koy, kullanmadığını kapat.|Put the sections in any order and turn off the ones you don't use.|Beşan li gorî xwe rêz bike, yên ku bi kar naynî bigire.|رتّب الأقسام كما تريد وأغلق ما لا تستخدمه.
İlk düzene dön|Restore original layout|Vegere rêza destpêkê|العودة إلى الترتيب الأصلي
Yukarı taşı|Move up|Bibe jor|نقل إلى أعلى
Aşağı taşı|Move down|Bibe jêr|نقل إلى أسفل
Kaldığın ders notu|Your last course note|Nota dersê ya dawî|آخر ملاحظات درس فتحتها
Dönem, sınav ve ders programı|Term, exams and timetable|Dem, azmûn û bernameya dersan|الفصل والامتحانات وجدول الدروس
Notlar ve çıkmış sorular|Notes and past questions|Not û pirsên derketî|الملاحظات وأسئلة سابقة
Not gönder|Send notes|Not bişîne|أرسل ملاحظات
Uygulamayı indir|Get the app|Sepanê daxe|نزّل التطبيق
Yurt menüleri|Dorm menus|Menûyên wargehan|قوائم السكنات
Elazığ'daki üniversite öğrencileri için yemek menüleri, ders notları, takvim ve araçlar tek yerde.|Food menus, course notes, calendar and tools in one place for university students in Elazığ.|Ji bo xwendekarên zanîngehê yên li Elezîzê menûyên xwarinê, notên dersan, salname û amûr li yek cihî.|قوائم الطعام وملاحظات الدروس والتقويم والأدوات في مكان واحد لطلاب الجامعة في إلازيغ.
KampüsCepte telefonunda da bilgisayarında da uygulama gibi açılır.|KampüsCepte opens like an app on your phone and your computer.|KampüsCepte li ser telefon û komputera te wekî sepanekê vedibe.|يفتح KampüsCepte كتطبيق على هاتفك وحاسوبك.
Siteyi Chrome'da aç, sağ üstteki menüden "Ana ekrana ekle" seçeneğine dokun.|Open the site in Chrome and choose "Add to Home screen" from the top-right menu.|Malperê di Chrome de veke, ji menûya jorîn a rastê "Li ekrana sereke zêde bike" hilbijêre.|افتح الموقع في Chrome واختر «إضافة إلى الشاشة الرئيسية» من القائمة أعلى اليمين.
Siteyi Safari'de aç, paylaş düğmesine, sonra "Ana Ekrana Ekle" seçeneğine dokun.|Open the site in Safari, tap the share button, then "Add to Home Screen".|Malperê di Safari de veke, pêl bişkoka parvekirinê bike, paşê "Li Ekrana Sereke Zêde Bike".|افتح الموقع في Safari واضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».
Chrome ya da Edge'de adres çubuğunun sağındaki yükle simgesine tıkla.|In Chrome or Edge, click the install icon at the right of the address bar.|Di Chrome an Edge de pêl îkona sazkirinê ya li rastê darika navnîşanê bike.|في Chrome أو Edge انقر رمز التثبيت على يمين شريط العنوان.
Ders notları, çıkmış sorular, testler|Course notes, past questions, tests|Notên dersan, pirsên derketî, test|ملاحظات الدروس وأسئلة سابقة واختبارات
Bilgisayar|Computer|Komputer|الحاسوب
Pazartesi|Monday|Duşem|الاثنين
Salı|Tuesday|Sêşem|الثلاثاء
Çarşamba|Wednesday|Çarşem|الأربعاء
Perşembe|Thursday|Pêncşem|الخميس
Cuma|Friday|În|الجمعة
Cumartesi|Saturday|Şemî|السبت
Pazar|Sunday|Yekşem|الأحد
Peynirli omlet|Cheese omelette|Omleta bi penîr|أومليت بالجبن
Sade omlet|Plain omelette|Omleta sade|أومليت سادة
Kaşarlı omlet|Omelette with kashar cheese|Omleta bi qaşer|أومليت بجبن القشقوان
Sucuklu omlet|Omelette with sucuk|Omleta bi sucûk|أومليت بالسجق
Sucuklu yumurta|Eggs with sucuk|Hêk bi sucûk|بيض بالسجق
Haşlanmış yumurta|Boiled egg|Hêka kelandî|بيض مسلوق
Menemen|Menemen (eggs with tomato and pepper)|Menemen|مينيمين (بيض بالطماطم والفلفل)
Patates kızartma|French fries|Patatesên sorkirî|بطاطس مقلية
patates kızartması|French fries|patatesên sorkirî|بطاطس مقلية
Patates salatası|Potato salad|Seleteya patatesan|سلطة بطاطس
Patates kavurma|Sautéed potatoes|Patatesên qelandî|بطاطس مقلّبة
Patates kavurması|Sautéed potatoes|Patatesên qelandî|بطاطس مقلّبة
Haşlanmış patates|Boiled potatoes|Patatesên kelandî|بطاطس مسلوقة
Karışık kızartma|Mixed fried vegetables|Sebzeyên sorkirî yên tevlihev|خضار مقلية مشكّلة
Karışık pizza|Mixed pizza|Pîzaya tevlihev|بيتزا مشكّلة
Sosis kızartma|Fried sausage|Sosîsa sorkirî|نقانق مقلية
Salçalı sosis|Sausage in tomato sauce|Sosîs bi sosa firingî|نقانق بصلصة الطماطم
Pişi|Pişi (fried dough)|Pişî (nanê sorkirî)|بيشي (عجين مقلي)
Simit|Simit (sesame bread ring)|Simît|سميت (كعك بالسمسم)
Sade poğaça|Plain poğaça pastry|Poxaçeya sade|بوغاتشا سادة
Dere otlu poğaça|Dill poğaça pastry|Poxaçeya bi şiwît|بوغاتشا بالشبت
Zeytinli / peynirli açma|Açma bun with olives or cheese|Açmaya bi zeytûn an penîr|أتشما بالزيتون أو بالجبن
Peynirli börek|Cheese börek|Borega bi penîr|بوريك بالجبن
Ispanaklı börek|Spinach börek|Borega bi spînaxê|بوريك بالسبانخ
Peynirli / ıspanaklı börek|Cheese or spinach börek|Borega bi penîr an spînaxê|بوريك بالجبن أو السبانخ
Patatesli börek|Potato börek|Borega bi patates|بوريك بالبطاطس
Milföy börek|Puff pastry börek|Borega milfoy|بوريك بعجينة الميلفاي
Beyaz peynir|White cheese|Penîrê spî|جبن أبيض
Kaşar peynir|Kashar cheese|Penîrê qaşer|جبن قشقوان
Krem peynir|Cream cheese|Penîrê krem|جبن كريمي
Labne|Labneh|Lebne|لبنة
Labne peynir|Labneh cheese|Penîrê lebne|جبن لبنة
Siyah / yeşil zeytin|Black or green olives|Zeytûna reş an kesk|زيتون أسود أو أخضر
Bal|Honey|Hingiv|عسل
Tereyağı|Butter|Rûnê nivîşk|زبدة
Reçel|Jam|Rîçal|مربى
Helva|Halva|Helaw|حلاوة
Tahin helva|Tahini halva|Helawa tehînê|حلاوة طحينية
Sürülebilir çikolata|Chocolate spread|Çîkolata nermik|شوكولاتة قابلة للدهن
Domates-salatalık|Tomato and cucumber|Firingî û xiyar|طماطم وخيار
Mevsim sebzeleri söğüş|Sliced seasonal vegetables|Sebzeyên demsalê yên hûrkirî|خضار موسمية مقطعة
Çay|Tea|Çay|شاي
Ayran|Ayran (yoghurt drink)|Dew|عيران
Ayran / Meyve suyu|Ayran / Fruit juice|Dew / Ava fêkiyan|عيران / عصير فواكه
Ayran veya meyve suyu|Ayran or fruit juice|Dew an ava fêkiyan|عيران أو عصير فواكه
Meyve suyu|Fruit juice|Ava fêkiyan|عصير فواكه
Kek|Cake|Kek|كيك
Sade kek|Plain cake|Keka sade|كيك سادة
Çikolatalı kek|Chocolate cake|Keka bi çîkolata|كيك بالشوكولاتة
Mozaik kek|Mosaic cake|Keka mozaîk|كيك الموزاييك
Islak kek|Moist chocolate cake|Keka şil|كيك مبلل بالشوكولاتة
Meyveli kek|Fruit cake|Keka bi fêkî|كيك بالفواكه
Sandviç|Sandwich|Sandwîç|ساندويتش
Al götür kahvaltı|Take-away breakfast|Taştêya birin û biçe|إفطار جاهز للأخذ
Peynirli, sebzeli|With cheese and vegetables|Bi penîr û sebze|بالجبن والخضار
Peynirli|With cheese|Bi penîr|بالجبن
Mercimek çorbası|Lentil soup|Şorbeya nîskan|شوربة عدس
Mercimek çorba|Lentil soup|Şorbeya nîskan|شوربة عدس
Ezogelin çorbası|Ezogelin soup (lentil and bulgur)|Şorbeya Ezogelîn|شوربة إزوغلين (عدس وبرغل)
Sebze çorbası|Vegetable soup|Şorbeya sebzeyan|شوربة خضار
Terbiyeli sebze çorbası|Creamy vegetable soup|Şorbeya sebzeyan a bi terbiye|شوربة خضار متبّلة
Yayla çorbası|Yoghurt soup with rice|Şorbeya mêst|شوربة اللبن بالأرز
Şehriye çorbası|Noodle soup|Şorbeya şehriyeyê|شوربة شعيرية
Domates çorbası|Tomato soup|Şorbeya firingiyan|شوربة طماطم
Tarhana çorbası|Tarhana soup|Şorbeya tarxaneyê|شوربة ترهانة
Ayran aşı çorbası|Cold yoghurt and wheat soup|Şorbeya mehîrê|شوربة اللبن بالقمح
Dövme çorbası|Pounded wheat soup|Şorbeya dan|شوربة القمح المدقوق
Döğme çorbası|Pounded wheat soup|Şorbeya dan|شوربة القمح المدقوق
Düğün çorbası|Wedding soup (with meat)|Şorbeya dawetê|شوربة العرس باللحم
Tutmaç çorbası|Tutmaç soup (noodles and yoghurt)|Şorbeya tutmacê|شوربة توتماتش بالعجين واللبن
Mısır çorbası|Corn soup|Şorbeya garisê şamî|شوربة ذرة
Süzme çorbası|Strained lentil soup|Şorbeya nîskan a parzûnkirî|شوربة عدس مصفّاة
Harput çorbası|Harput soup|Şorbeya Xarpêtê|شوربة خربوط
Toyga çorbası|Toyga soup (yoghurt and wheat)|Şorbeya toygayê|شوربة تويغا باللبن والقمح
Tavuk suyu çorbası|Chicken broth soup|Şorbeya ava mirîşkê|شوربة دجاج
Hamburger köfte|Hamburger patties|Kifteya hamburgerê|كفتة همبرغر
patates|potatoes|patates|بطاطس
Tavuk burger|Chicken burger|Burgera mirîşkê|برغر دجاج
Taze fasulye|Green beans|Fasûlyeya teze|فاصولياء خضراء
Etli taze fasulye|Green beans with meat|Fasûlyeya teze ya bi goşt|فاصولياء خضراء باللحم
Fırında sebzeli tavuk ızgara|Oven-grilled chicken with vegetables|Mirîşka firinê ya bi sebze|دجاج مشوي بالفرن مع الخضار
Mevsim türlü|Seasonal vegetable stew|Tirşika sebzeyên demsalê|يخنة خضار موسمية
Etli dolma|Stuffed vegetables with meat|Dolmeya bi goşt|دولمة باللحم
Dolma|Dolma (stuffed vegetables)|Dolme|دولمة
Biber dolması|Stuffed peppers|Dolmeya îsotan|فلفل محشي
Etsiz kuru fasulye|White beans without meat|Fasûlyeya hişk a bê goşt|فاصولياء بيضاء بدون لحم
Etli kuru fasulye|White beans with meat|Fasûlyeya hişk a bi goşt|فاصولياء بيضاء باللحم
Mevsim soslu karışık kızartma|Mixed fried vegetables with sauce|Sebzeyên sorkirî yên bi sos|خضار مقلية بالصلصة
Soslu karışık kızartma|Mixed fried vegetables with sauce|Sebzeyên sorkirî yên bi sos|خضار مقلية بالصلصة
Tavuk çöp şiş|Chicken skewers|Şîşa mirîşkê|أسياخ دجاج
Patlıcan musakka|Aubergine moussaka|Musaqeya bacanreşan|مسقعة باذنجان
Karışık musakka|Mixed vegetable moussaka|Musaqeya tevlihev|مسقعة مشكّلة
Patlıcan oturtma|Aubergine with minced meat|Bacanreş bi goştê hûrkirî|باذنجان باللحم المفروم
Nugget|Chicken nuggets|Nugeta mirîşkê|ناغتس دجاج
Yoğurtlu kabak|Courgette with yoghurt|Kundir bi mast|كوسا باللبن
Yoğurtlu karnabahar|Cauliflower with yoghurt|Gulkelem bi mast|قرنبيط باللبن
Şinitzel|Schnitzel|Şnîtzel|شنيتسل
Rosto köfte|Roast meatballs|Kifteya rosto|كفتة روستو
Sulu patates|Potato stew|Tirşika patatesan|يخنة بطاطس
Etli patates|Potato stew with meat|Patates bi goşt|بطاطس باللحم
Patlıcan parmak kebabı|Aubergine finger kebab|Kebaba bacanreşan|كباب الباذنجان
Kuşbaşılı patlıcan kebap|Aubergine kebab with diced meat|Kebaba bacanreşan a bi goşt|كباب الباذنجان بقطع اللحم
Kuşbaşılı patlıcan kebabı|Aubergine kebab with diced meat|Kebaba bacanreşan a bi goşt|كباب الباذنجان بقطع اللحم
Salçalı mantı|Mantı in tomato sauce|Mantiya bi sosa firingî|مانتي بصلصة الطماطم
Yoğurtlu mantı|Mantı with yoghurt|Mantiya bi mast|مانتي باللبن
Etli nohutlu mantı|Mantı with meat and chickpeas|Mantiya bi goşt û nok|مانتي باللحم والحمص
Etli yoğurtlu mantı|Mantı with meat and yoghurt|Mantiya bi goşt û mast|مانتي باللحم واللبن
Tavuk baget kızartma|Fried chicken drumsticks|Çîpên mirîşkê yên sorkirî|أفخاذ دجاج مقلية
Fırın tavuk baget|Baked chicken drumsticks|Çîpên mirîşkê yên firinê|أفخاذ دجاج بالفرن
Tavuk döner|Chicken döner|Donera mirîşkê|شاورما دجاج
Karışık sebze graten|Mixed vegetable gratin|Gratena sebzeyan|غراتان خضار مشكّل
Sebze graten|Vegetable gratin|Gratena sebzeyan|غراتان خضار
Tavuk kavurma|Sautéed chicken|Mirîşka qelandî|دجاج مقلّب
Et kavurma|Sautéed beef|Goştê qelandî|لحم مقلّب
Kavurma|Sautéed meat|Qelî|لحم مقلّب
Et haşlama|Boiled beef stew|Goştê kelandî|لحم مسلوق
Tavuk haşlama|Boiled chicken stew|Mirîşka kelandî|دجاج مسلوق
Bezelye yemeği|Pea stew|Xwarina polikeyan|يخنة بازلاء
Etli bezelye|Peas with meat|Polike bi goşt|بازلاء باللحم
Tavuk tantuni|Chicken tantuni|Tantûniya mirîşkê|تانتوني دجاج
Mücver|Courgette fritters|Mucwer|مجوّر (فطائر الكوسا)
Kıymalı ıspanak|Spinach with minced meat|Spînax bi goştê hûrkirî|سبانخ باللحم المفروم
Kıymalı karnabahar|Cauliflower with minced meat|Gulkelem bi goştê hûrkirî|قرنبيط باللحم المفروم
Kıymalı pırasa|Leeks with minced meat|Pirase bi goştê hûrkirî|كراث باللحم المفروم
Pırasa|Leeks|Pirase|كراث
Ispanak yemeği|Spinach stew|Xwarina spînaxê|يخنة سبانخ
Ispanak kavurma|Sautéed spinach|Spînaxa qelandî|سبانخ مقلّبة
Ekmek arası köfte|Meatball sandwich|Kifte di nav nên de|ساندويتش كفتة
Tavuk sote|Chicken sauté|Soteya mirîşkê|دجاج سوتيه
Orman kebabı|Forest kebab (meat and vegetable stew)|Kebaba daristanê|كباب الغابة (لحم مع خضار)
Orman kebap|Forest kebab (meat and vegetable stew)|Kebaba daristanê|كباب الغابة (لحم مع خضار)
Çiftlik kebabı|Farm kebab (meat and vegetables)|Kebaba çîftlikê|كباب المزرعة (لحم مع خضار)
Tas kebabı|Tas kebab (beef stew)|Tas kebab|طاس كباب
İmam bayıldı|Stuffed aubergine in olive oil|Îmam bayildi|إمام بايلدي (باذنجان محشي)
Karnıyarık|Aubergine stuffed with minced meat|Karniyarik|كارني يارك (باذنجان باللحم)
Tavuk fajita|Chicken fajitas|Fajîtaya mirîşkê|فاهيتا دجاج
Kilis tava|Kilis-style minced meat|Tava Kilîsê|طاوة كلس
Antep tava|Antep-style meat with aubergine|Tava Entabê|طاوة عنتاب
Ankara tava|Ankara-style meat with orzo|Tava Enqereyê|طاوة أنقرة
Arap tava|Arap tava (meat and vegetables)|Tava ereban|طاوة عربية
Çiftlik köfte|Farm-style meatballs|Kifteya çîftlikê|كفتة المزرعة
Kuru köfte|Fried meatballs|Kifteya hişk|كفتة مقلية
Misket köfte|Small round meatballs|Kifteya gulokî|كرات كفتة
İzmir köfte|İzmir meatballs in tomato sauce|Kifteya Îzmîrê|كفتة إزمير
Terbiyeli köfte|Meatballs in lemon sauce|Kifteya bi terbiye|كفتة بصلصة الليمون
Tebiyeli köfte|Meatballs in lemon sauce|Kifteya bi terbiye|كفتة بصلصة الليمون
Fırında Diana köfte|Baked Diana meatballs|Kifteya Diana ya firinê|كفتة ديانا بالفرن
Mercimek köfte|Lentil patties|Kifteya nîskan|كفتة عدس
Fırında tavuk biftek|Baked chicken steak|Bîfteka mirîşkê ya firinê|ستيك دجاج بالفرن
Fırında tavuk|Baked chicken|Mirîşka firinê|دجاج بالفرن
Soslu fırında tavuk|Baked chicken with sauce|Mirîşka firinê ya bi sos|دجاج بالفرن مع صلصة
Fırında tavuk pirzola|Baked chicken chops|Pîrzoleya mirîşkê ya firinê|ريش دجاج بالفرن
Fırın tavuk pirzola|Baked chicken chops|Pîrzoleya mirîşkê ya firinê|ريش دجاج بالفرن
Çıtır tavuk|Crispy chicken|Mirîşka qirpok|دجاج مقرمش
Güveç|Clay pot stew|Guveç|طاجن
Külbastı|Grilled cutlets|Kulbasti|لحم مشوي على الشواية
İstavrit (balık)|Horse mackerel (fish)|Îstavrît (masî)|سمك الإسقمري
Somon (balık)|Salmon (fish)|Somon (masî)|سمك السلمون
Balık|Fish|Masî|سمك
Fırında somon|Baked salmon|Somona firinê|سلمون بالفرن
Somon kızartma|Fried salmon|Somona sorkirî|سلمون مقلي
Etli nohut|Chickpeas with meat|Nok bi goşt|حمص باللحم
Fasulye pilaki|White beans in olive oil|Fasûlye pîlakî|فاصولياء بزيت الزيتون
Zeytinyağlı barbunya|Borlotti beans in olive oil|Barbûnyeya bi zeyta zeytûnê|فاصولياء حمراء بزيت الزيتون
Pirinç pilavı|Rice pilaf|Pîlava birincê|أرز
Sade pirinç pilavı|Plain rice pilaf|Pîlava birincê ya sade|أرز أبيض
Nohutlu pirinç pilavı|Rice pilaf with chickpeas|Pîlava birincê ya bi nok|أرز بالحمص
Şehriyeli pirinç pilavı|Rice pilaf with vermicelli|Pîlava birincê ya bi şehriye|أرز بالشعيرية
Garnitürlü pirinç pilavı|Rice pilaf with vegetables|Pîlava birincê ya bi garnîtur|أرز بالخضار
Gökkuşağı pirinç pilavı|Rainbow rice pilaf|Pîlava keskesorê|أرز ملوّن بالخضار
Bulgur pilavı|Bulgur pilaf|Pîlava savarê|برغل
Sade bulgur pilavı|Plain bulgur pilaf|Pîlava savarê ya sade|برغل سادة
Sebzeli bulgur pilavı|Bulgur pilaf with vegetables|Pîlava savarê ya bi sebze|برغل بالخضار
Şehriyeli bulgur pilavı|Bulgur pilaf with vermicelli|Pîlava savarê ya bi şehriye|برغل بالشعيرية
Erişte pilavı|Noodle pilaf|Pîlava riştikê|رشتة (معكرونة منزلية)
Sebzeli şehriye pilavı|Orzo pilaf with vegetables|Pîlava şehriyeyê ya bi sebze|شعيرية بالخضار
Makarna|Pasta|Meqerne|معكرونة
Soslu makarna|Pasta with sauce|Meqerneya bi sos|معكرونة بالصلصة
Peynirli makarna|Cheese pasta|Meqerneya bi penîr|معكرونة بالجبن
Fırın makarna|Baked pasta|Meqerneya firinê|معكرونة بالفرن
Makarna salatası|Pasta salad|Seleteya meqerneyê|سلطة معكرونة
Karışık salata|Mixed salad|Seleteya tevlihev|سلطة مشكّلة
Mevsim salata|Seasonal salad|Seleteya demsalê|سلطة موسمية
Çoban salata|Shepherd's salad|Seleteya şivanan|سلطة الراعي
Havuç tarator|Carrot and yoghurt salad|Tarratora gêzeran|جزر باللبن والثوم
Haydari|Haydari (thick yoghurt dip)|Heyderî|حيدري (لبن بالثوم والنعناع)
Cacık|Cacık (yoghurt with cucumber)|Cacix|جاجيك (لبن بالخيار)
Ezme|Spicy tomato dip|Ezme|سلطة إزمه الحارّة
Yoğurt|Yoghurt|Mast|لبن زبادي
Turşu|Pickles|Tirşî|مخلل
Kısır|Kısır (bulgur salad)|Kisir|كيسير (سلطة برغل)
Baget kızartma|Fried drumsticks|Baget sorkirî|أفخاذ دجاج مقلية
Etli karışık kuru dolma|Mixed dried vegetable dolma with meat|Dolmeya hişk a têkel bi goşt|محشي خضار مجففة مشكلة باللحم
Etli lahana sarması|Cabbage rolls with meat|Pêçana kelemê bi goşt|ملفوف محشي باللحم
Fırın patates|Oven-baked potatoes|Kartolên firinê|بطاطس بالفرن
Fırında dizme köfte|Oven-baked layered köfte|Kufteyên rêzkirî yên firinê|كفتة مصفوفة بالفرن
Fırında makarna|Baked pasta|Makarneya firinê|معكرونة بالفرن
Fırında tavuk incik|Oven-baked chicken drumsticks|Çîpê mirîşkê yê firinê|سيقان دجاج بالفرن
Harput köfte|Harput köfte|Kufteya Xarpêtê|كفتة خربوط
Kakaolu kek|Cocoa cake|Keka bi kakao|كعكة بالكاكاو
Karnabahar yemeği|Cauliflower stew|Xwarina gulkelemê|يخنة قرنبيط
Karışık kıymalı musakka|Mixed moussaka with minced meat|Musaqaya têkel bi goştê hûrkirî|مسقعة مشكلة باللحم المفروم
Karışık mevsim kızartma|Mixed seasonal fried vegetables|Sorkiriya têkel a demsalê|مقالي موسمية مشكلة
Karışık mevsim sebze kızartma|Mixed seasonal fried vegetables|Sebzeyên demsalê yên sorkirî|خضار موسمية مقلية مشكلة
Kuru fasulye|White bean stew|Fasûlyeyên hişk|فاصولياء بيضاء
Kuru karışık dolma|Mixed dried vegetable dolma|Dolmeya hişk a têkel|محشي خضار مجففة مشكلة
Patates oturtma|Potatoes with minced meat|Kartol bi goştê hûrkirî|بطاطس باللحم المفروم
Peynirli poğaça|Cheese pogaca (savoury bun)|Poxaçeya bi penîr|بوغاتشا بالجبن
Portakal|Orange|Pirteqal|برتقال
Poğaça|Pogaca (savoury bun)|Poxaçe|بوغاتشا
Rus salatası|Russian salad|Seleteya Rûsî|سلطة روسية
Sebzeli tavuk biftek|Chicken steak with vegetables|Bifteka mirîşkê bi sebze|ستيك دجاج بالخضار
Tahinli pekmez|Grape molasses with tahini|Dims bi tehîn|دبس بالطحينة
Tavuk külbastı|Grilled chicken cutlet|Kulbastiya mirîşkê|شريحة دجاج مشوية
Yoğurtlu kış kabağı|Winter squash with yoghurt|Kundirê zivistanê bi mast|قرع شتوي باللبن
Yoğurtlu patlıcan söğürme|Roasted aubergine with yoghurt|Bacanê reş ê biraştî bi mast|باذنجان مشوي باللبن
Yoğurtlu ıspanak|Spinach with yoghurt|Spînax bi mast|سبانخ باللبن
Zeytinyağlı brokoli|Broccoli in olive oil|Brokolî bi zeyta zeytûnê|بروكلي بزيت الزيتون
Zeytinyağlı karışık sebze|Mixed vegetables in olive oil|Sebzeyên têkel bi zeyta zeytûnê|خضار مشكلة بزيت الزيتون
Zeytinyağlı kuru dolma|Dried vegetable dolma in olive oil|Dolmeya hişk bi zeyta zeytûnê|محشي خضار مجففة بزيت الزيتون
Zeytinyağlı pırasa|Leeks in olive oil|Pirasa bi zeyta zeytûnê|كراث بزيت الزيتون
portakal|orange|pirteqal|برتقال
Çiğ köfte|Çiğ köfte (spiced bulgur patties)|Çîg kufte|تشي كفتة
Pembe sultan|Beetroot with yoghurt|Pembe sultan (silka sor bi mast)|شمندر باللبن
Lahmacun|Lahmacun|Lehmecûn|لحم بعجين
Tulumba|Tulumba (syrup pastry)|Tulumbe|بلح الشام
Tulumba tatlısı|Tulumba (syrup pastry)|Tulumbe|بلح الشام
Şekerpare|Şekerpare (syrup biscuits)|Şekerpare|شكربارة
Sütlaç|Rice pudding|Şîrbirinc|أرز بالحليب
Cevizli baklava|Walnut baklava|Baqlaweya bi gûzan|بقلاوة بالجوز
Baklava|Baklava|Baqlawe|بقلاوة
Revani|Semolina cake in syrup|Rewanî|بسبوسة
Brownie|Brownie|Brownie|براوني
Puding|Pudding|Pudîng|بودينغ
Kadayıf|Kadayıf|Qedayîf|قطايف (كنافة)
İrmik tatlısı|Semolina dessert|Şîraniya îrmîkê|حلوى السميد
İrmik tatlı|Semolina dessert|Şîraniya îrmîkê|حلوى السميد
Tatlı|Dessert|Şîranî|حلوى
Meyve|Fruit|Fêkî|فاكهة
Elma|Apple|Sêv|تفاح
Muz|Banana|Moz|موز
Mandalina|Mandarin|Mandalîn|يوسفي
Ana yemek|Main dish|Xwarina sereke|الطبق الرئيسي
Yardımcı yemek|Side dish|Xwarina duyem|طبق جانبي
Eşlikçi|Accompaniment|Tevlêker|مرافق الوجبة
Tamamlayıcı|To finish|Temamker|تكملة الوجبة
Protein|Protein|Proteîn|بروتين
Yağ|Fat|Rûn|دهون
Karb.|Carbs|Karb.|كربوهيدرات
Karbonhidrat|Carbohydrates|Karbohîdrat|كربوهيدرات
kcal|kcal|kcal|سعرة
Toplam enerji|Total energy|Enerjiya giştî|إجمالي الطاقة
(bir öğün)|(one meal)|(danek)|(وجبة واحدة)
1 adet|1 piece|1 lib|قطعة واحدة
KYK|KYK|KYK|KYK
Tıp Fakültesi|Faculty of Medicine|Fakulteya Bijîşkiyê|كلية الطب
Diş Hekimliği Fakültesi|Faculty of Dentistry|Fakulteya Diransaziyê|كلية طب الأسنان
Diş Hekimliği|Dentistry|Diransazî|طب الأسنان
Eczacılık Fakültesi|Faculty of Pharmacy|Fakulteya Dermansaziyê|كلية الصيدلة
Eczacılık|Pharmacy|Dermansazî|الصيدلة
Veteriner Fakültesi|Faculty of Veterinary Medicine|Fakulteya Veterîneriyê|كلية الطب البيطري
Veteriner|Veterinary Medicine|Veterînerî|الطب البيطري
İktisadi ve İdari Bilimler Fakültesi|Faculty of Economics and Administrative Sciences|Fakulteya Zanistên Aborî û Îdarî|كلية العلوم الاقتصادية والإدارية
Çalışma Ekonomisi ve Endüstri İlişkileri|Labour Economics and Industrial Relations|Aboriya Xebatê û Têkiliyên Pîşesaziyê|اقتصاد العمل والعلاقات الصناعية
Çalışma Ekonomisi|Labour Economics|Aboriya Xebatê|اقتصاد العمل
Maliye|Public Finance|Darayî|المالية العامة
Siyaset Bilimi ve Kamu Yönetimi|Political Science and Public Administration|Zanista Siyasî û Rêveberiya Giştî|العلوم السياسية والإدارة العامة
Sosyal Hizmet|Social Work|Xizmeta Civakî|الخدمة الاجتماعية
Yönetim Bilişim Sistemleri|Management Information Systems|Sîstemên Zanyariyê yên Rêveberiyê|نظم المعلومات الإدارية
Mühendislik Fakültesi|Faculty of Engineering|Fakulteya Endezyariyê|كلية الهندسة
Bilgisayar Mühendisliği|Computer Engineering|Endezyariya Komputerê|هندسة الحاسوب
Elektrik-Elektronik Mühendisliği|Electrical and Electronics Engineering|Endezyariya Elektrîk û Elektronîkê|الهندسة الكهربائية والإلكترونية
İnşaat Mühendisliği|Civil Engineering|Endezyariya Avahîsaziyê|الهندسة المدنية
Kimya Mühendisliği|Chemical Engineering|Endezyariya Kîmyayê|الهندسة الكيميائية
Makine Mühendisliği|Mechanical Engineering|Endezyariya Makîneyê|الهندسة الميكانيكية
Mekatronik Mühendisliği|Mechatronics Engineering|Endezyariya Mekatronîkê|هندسة الميكاترونكس
Yapay Zeka ve Veri Mühendisliği|Artificial Intelligence and Data Engineering|Endezyariya Zekaya Çêkirî û Daneyan|هندسة الذكاء الاصطناعي والبيانات
Çevre Mühendisliği|Environmental Engineering|Endezyariya Jîngehê|هندسة البيئة
Jeoloji Mühendisliği|Geological Engineering|Endezyariya Jeolojiyê|الهندسة الجيولوجية
Teknoloji Fakültesi|Faculty of Technology|Fakulteya Teknolojiyê|كلية التكنولوجيا
Adli Bilişim Mühendisliği|Digital Forensics Engineering|Endezyariya Edlî ya Dîjîtal|هندسة الأدلة الجنائية الرقمية
Adli Bilişim|Digital Forensics|Edliya Dîjîtal|الأدلة الجنائية الرقمية
Makine Mühendisliği (Teknoloji)|Mechanical Engineering (Technology)|Endezyariya Makîneyê (Teknolojî)|الهندسة الميكانيكية (التكنولوجيا)
Otomotiv Mühendisliği|Automotive Engineering|Endezyariya Otomotîvê|هندسة السيارات
Yazılım Mühendisliği|Software Engineering|Endezyariya Nermalavê|هندسة البرمجيات
Fen Fakültesi|Faculty of Science|Fakulteya Zanistê|كلية العلوم
Biyoloji|Biology|Biyolojî|الأحياء
Fizik|Physics|Fizîk|الفيزياء
Kimya|Chemistry|Kîmya|الكيمياء
Matematik|Mathematics|Matematîk|الرياضيات
İstatistik Bölümü|Statistics|Îstatîstîk|الإحصاء
Moleküler Biyoloji ve Genetik|Molecular Biology and Genetics|Biyolojiya Molekuler û Genetîk|الأحياء الجزيئية والوراثة
Sağlık Bilimleri Fakültesi|Faculty of Health Sciences|Fakulteya Zanistên Tenduristiyê|كلية العلوم الصحية
Beslenme ve Diyetetik|Nutrition and Dietetics|Xurek û Diyetetîk|التغذية والحميات
Ebelik|Midwifery|Pîrikî|القبالة
Fizyoterapi ve Rehabilitasyon|Physiotherapy and Rehabilitation|Fîzyoterapî û Rehabîlîtasyon|العلاج الطبيعي والتأهيل
Hemşirelik|Nursing|Hemşîretî|التمريض
Eğitim Fakültesi|Faculty of Education|Fakulteya Perwerdeyê|كلية التربية
İlköğretim Matematik Öğretmenliği|Primary Mathematics Teaching|Mamostetiya Matematîka Seretayî|تعليم الرياضيات للمرحلة الأساسية
İngilizce Öğretmenliği|English Language Teaching|Mamostetiya Îngilîzî|تعليم اللغة الإنجليزية
Okul Öncesi Öğretmenliği|Preschool Teaching|Mamostetiya Pêşdibistanê|تعليم ما قبل المدرسة
Rehberlik ve Psikolojik Danışmanlık|Guidance and Psychological Counselling|Rêberî û Şêwirmendiya Psîkolojîk|الإرشاد والتوجيه النفسي
Sınıf Öğretmenliği|Primary School Teaching|Mamostetiya Polê|معلم الصف
Sosyal Bilgiler Öğretmenliği|Social Studies Teaching|Mamostetiya Zanyariyên Civakî|تعليم الدراسات الاجتماعية
Türkçe Öğretmenliği|Turkish Language Teaching|Mamostetiya Tirkî|تعليم اللغة التركية
Fen Bilgisi Öğretmenliği|Science Teaching|Mamostetiya Zanistê|تعليم العلوم
İnsan ve Toplum Bilimleri Fakültesi|Faculty of Humanities and Social Sciences|Fakulteya Zanistên Mirovî û Civakî|كلية العلوم الإنسانية والاجتماعية
Alman Dili ve Edebiyatı|German Language and Literature|Ziman û Edebiyata Almanî|اللغة الألمانية وآدابها
Çağdaş Türk Lehçeleri ve Edebiyatları|Contemporary Turkic Languages and Literatures|Zarava û Edebiyatên Tirkî yên Hemdem|اللهجات التركية المعاصرة وآدابها
Coğrafya|Geography|Erdnîgarî|الجغرافيا
İngiliz Dili ve Edebiyatı|English Language and Literature|Ziman û Edebiyata Îngilîzî|اللغة الإنجليزية وآدابها
Sanat Tarihi|History of Art|Dîroka Hunerê|تاريخ الفن
Sosyoloji|Sociology|Civaknasî|علم الاجتماع
Tarih@bolum|History|Dîrok|التاريخ
Türk Dili ve Edebiyatı|Turkish Language and Literature|Ziman û Edebiyata Tirkî|اللغة التركية وآدابها
İletişim Fakültesi|Faculty of Communication|Fakulteya Ragihandinê|كلية الإعلام
Gazetecilik|Journalism|Rojnamegerî|الصحافة
Görsel İletişim Tasarımı|Visual Communication Design|Sêwirana Ragihandina Dîtbarî|تصميم الاتصال المرئي
Halkla İlişkiler ve Tanıtım|Public Relations and Publicity|Têkiliyên Giştî û Danasîn|العلاقات العامة والإعلان
Radyo, Televizyon ve Sinema|Radio, Television and Cinema|Radyo, Televîzyon û Sînema|الإذاعة والتلفزيون والسينما
İlahiyat Fakültesi|Faculty of Theology|Fakulteya Îlahiyatê|كلية الإلهيات
İlahiyat|Theology|Îlahiyat|الإلهيات
Spor Bilimleri Fakültesi|Faculty of Sport Sciences|Fakulteya Zanistên Werzişê|كلية علوم الرياضة
Spor Yöneticiliği|Sports Management|Rêveberiya Werzişê|الإدارة الرياضية
Antrenörlük Eğitimi|Coaching Education|Perwerdeya Rahêneriyê|التدريب الرياضي
Beden Eğitimi ve Spor Öğretmenliği|Physical Education and Sports Teaching|Mamostetiya Werzişê|تعليم التربية البدنية والرياضة
Su Ürünleri Fakültesi|Faculty of Fisheries|Fakulteya Berhemên Avê|كلية الثروة السمكية
Su Ürünleri Mühendisliği|Fisheries Engineering|Endezyariya Berhemên Avê|هندسة الثروة السمكية
Sivil Havacılık Yüksekokulu|School of Civil Aviation|Dibistana Bilind a Firokevaniya Sivîl|المدرسة العليا للطيران المدني
Havacılık Elektrik ve Elektroniği|Avionics|Elektrîk û Elektronîka Firokevaniyê|كهرباء وإلكترونيات الطيران
Uçak Bakım ve Onarım|Aircraft Maintenance and Repair|Lênêrîn û Tamîrkirina Firokeyan|صيانة وإصلاح الطائرات
Sağlık Hizmetleri MYO|Vocational School of Health Services|MYO ya Xizmetên Tenduristiyê|المعهد المهني للخدمات الصحية
Anestezi|Anaesthesia|Anestezî|التخدير
Fizyoterapi (Ön Lisans)|Physiotherapy (Associate Degree)|Fîzyoterapî (Lîsansa Pêşîn)|العلاج الطبيعي (دبلوم)
Odyometri|Audiometry|Odyometrî|قياس السمع
Otopsi Yardımcılığı|Autopsy Assistance|Alîkariya Otopsiyê|مساعد تشريح
Tıbbi Dokümantasyon ve Sekreterlik|Medical Documentation and Secretarial Studies|Dokumantasyon û Sekreteriya Bijîşkî|التوثيق والسكرتارية الطبية
Tıbbi Görüntüleme Teknikleri|Medical Imaging Techniques|Teknîkên Wênegirtina Bijîşkî|تقنيات التصوير الطبي
Tıbbi Laboratuvar Teknikleri|Medical Laboratory Techniques|Teknîkên Laboratuwara Bijîşkî|تقنيات المختبرات الطبية
Teknik Bilimler MYO|Vocational School of Technical Sciences|MYO ya Zanistên Teknîkî|المعهد المهني للعلوم التقنية
Bilgisayar Programcılığı|Computer Programming|Bernamesaziya Komputerê|برمجة الحاسوب
Biyomedikal Cihaz Teknolojisi|Biomedical Device Technology|Teknolojiya Amûrên Biyomedîkal|تقنية الأجهزة الطبية الحيوية
Elektrik|Electrical Technology|Elektrîk|الكهرباء
Elektronik Teknolojisi|Electronics Technology|Teknolojiya Elektronîkê|تقنية الإلكترونيات
Grafik Tasarımı|Graphic Design|Sêwirana Grafîkê|التصميم الجرافيكي
Hibrid ve Elektrikli Taşıtlar Teknolojisi|Hybrid and Electric Vehicle Technology|Teknolojiya Wesayîtên Hîbrîd û Elektrîkî|تقنية المركبات الهجينة والكهربائية
İç Mekan Tasarımı|Interior Design|Sêwirana Hundir|التصميم الداخلي
İnşaat Teknolojisi|Construction Technology|Teknolojiya Avahîsaziyê|تقنية البناء
İş Sağlığı ve Güvenliği|Occupational Health and Safety|Tenduristî û Ewlehiya Kar|الصحة والسلامة المهنية
Makine|Machinery|Makîne|الميكانيك
Mekatronik|Mechatronics|Mekatronîk|الميكاترونكس
Mimari Restorasyon|Architectural Restoration|Restorasyona Mîmarî|الترميم المعماري
Otomotiv Teknolojisi|Automotive Technology|Teknolojiya Otomotîvê|تقنية السيارات
Sosyal Bilimler MYO|Vocational School of Social Sciences|MYO ya Zanistên Civakî|المعهد المهني للعلوم الاجتماعية
Aşçılık|Culinary Arts|Aşpêjî|فنون الطهي
Bankacılık ve Sigortacılık|Banking and Insurance|Bankavanî û Sîgorte|المصارف والتأمين
Büro Yönetimi ve Yönetici Asistanlığı|Office Management and Executive Assistance|Rêveberiya Buroyê û Asîstaniya Rêveber|إدارة المكاتب ومساعدة المديرين
Dış Ticaret|Foreign Trade|Bazirganiya Derve|التجارة الخارجية
Muhasebe ve Vergi Uygulamaları|Accounting and Tax Practices|Hesabdarî û Sepanên Bacê|المحاسبة وتطبيقات الضرائب
Pazarlama|Marketing|Bazarkirin|التسويق
Turizm ve Otel İşletmeciliği|Tourism and Hotel Management|Turîzm û Rêveberiya Otêlan|السياحة وإدارة الفنادق
Yerel Yönetimler|Local Government|Rêveberiyên Herêmî|الإدارة المحلية
Diğer MYO'lar|Other vocational schools|MYO'yên din|معاهد مهنية أخرى
Alternatif Enerji Kaynakları Teknolojisi|Alternative Energy Technology|Teknolojiya Çavkaniyên Enerjiyê yên Alternatîf|تقنية مصادر الطاقة البديلة
Bahçe Tarımı|Horticulture|Çandiniya Baxçeyan|البستنة
Organik Tarım|Organic Farming|Çandiniya Organîk|الزراعة العضوية
Raylı Sistemler Makinistliği|Train Driving|Makînîstiya Sîstemên Rêhesin|قيادة القطارات
Atçılık ve Antrenörlüğü|Equestrian Studies and Coaching|Hespvanî û Rahêneriya wê|الفروسية والتدريب
Harita ve Kadastro|Surveying and Cadastre|Nexşe û Kadastro|المساحة والسجل العقاري
Laborant ve Veteriner Sağlık|Laboratory and Veterinary Health|Laborant û Tenduristiya Veterînerî|المختبرات والصحة البيطرية
Çevre Koruma ve Kontrol|Environmental Protection and Control|Parastin û Kontrola Jîngehê|حماية البيئة ومراقبتها
Elektrik Enerjisi Üretim, İletim ve Dağıtımı|Electricity Generation, Transmission and Distribution|Hilberîn, Veguhestin û Belavkirina Elektrîkê|إنتاج الكهرباء ونقلها وتوزيعها
Geoteknik|Geotechnics|Geoteknîk|الجيوتقنية
Gıda Teknolojisi|Food Technology|Teknolojiya Xurekan|تكنولوجيا الأغذية
Peyzaj ve Süs Bitkileri Yetiştiriciliği|Landscaping and Ornamental Plants|Peyzaj û Çandina Riwekên Xemlê|تنسيق الحدائق ونباتات الزينة
Çocuk Gelişimi|Child Development|Pêşketina Zarokan|تنمية الطفل
Tapu ve Kadastro|Land Registry and Cadastre|Tapo û Kadastro|الطابو والسجل العقاري
Doğalgaz ve Tesisatı Teknolojisi|Natural Gas and Plumbing Technology|Teknolojiya Gaza Xwezayî û Tesîsatê|تقنية الغاز الطبيعي والتمديدات
Endüstri Ürünleri Tasarımı|Industrial Product Design|Sêwirana Berhemên Pîşesaziyê|تصميم المنتجات الصناعية
Giyim Üretim Teknolojisi|Clothing Production Technology|Teknolojiya Hilberîna Cilan|تقنية إنتاج الملابس
Kaynak Teknolojisi|Welding Technology|Teknolojiya Lehîmê|تقنية اللحام
Kimya Teknolojisi|Chemical Technology|Teknolojiya Kîmyayê|التقنية الكيميائية
Yapı Denetimi|Building Inspection|Kontrola Avahiyan|مراقبة البناء
Eczane Hizmetleri|Pharmacy Services|Xizmetên Dermanxaneyê|خدمات الصيدليات
Evde Hasta Bakımı|Home Patient Care|Lênêrîna Nexweşan a li Malê|رعاية المرضى في المنزل
İlk ve Acil Yardım|First Aid and Emergency Care|Alîkariya Pêşîn û Acîl|الإسعافات الأولية والطوارئ
Optisyenlik|Opticianry|Optîsyenî|البصريات
Sağlık Kurumları İşletmeciliği|Healthcare Management|Rêveberiya Saziyên Tenduristiyê|إدارة المؤسسات الصحية
Tıp|Medicine|Bijîşkî|الطب
KampüsCepte|KampüsCepte|KampüsCepte|KampüsCepte
Haberler|News|Nûçe|الأخبار
Tüm haberler|All news|Hemû nûçe|كل الأخبار
Kampüsten haberler|Campus news|Nûçeyên kampusê|أخبار الحرم الجامعي
Tümü|All|Hemû|الكل
Üniversite ve Kampüs|University and Campus|Zanîngeh û Kampus|الجامعة والحرم
Eğitim|Education|Perwerde|التعليم
Öğrenci Rehberi|Student Guide|Rêberê Xwendekaran|دليل الطالب
Rehber|Guide|Rêber|الدليل
Sponsorlarımız|Our sponsors|Sponsorên me|رعاتنا
Sponsorlar|Sponsors|Sponsor|الرعاة
Koyu mod|Dark mode|Moda tarî|الوضع الداكن
Açık mod|Light mode|Moda ronahî|الوضع الفاتح
Menü|Menu|Menû|القائمة
Gezinme|Navigation|Gerîn|التنقل
Keşfet|Explore|Keşif bike|استكشف
Kapat|Close|Bigire|إغلاق
Geri|Back|Paş|رجوع
Kara dokun, sürükle|Touch the snow and drag|Dest bide berfê û bikişîne|المس الثلج واسحبه
Beni sürükle!|Drag me!|Min bikişîne!|اسحبني!
Bu öğünün değeri|Nutrition for this meal|Nirxa vê danê|القيمة الغذائية لهذه الوجبة
GSB Elazığ İl Müdürlüğü 2026-2027 yemek gramaj ve fiyat listesine göre|Based on the 2026–2027 portion and price list of the Elazığ Directorate of Youth and Sports|Li gorî lîsteya giranî û bihayê ya 2026–2027 a Rêveberiya Ciwan û Werzişê ya Xarpêtê|وفق قائمة أوزان الوجبات وأسعارها 2026–2027 لمديرية الشباب والرياضة في إيلازيغ
Menü yerine sandviç, 2 kek + meyve suyu|Sandwich, 2 cakes and fruit juice instead of the menu|Li şûna menûyê sandwîç, 2 kek û ava fêkiyan|ساندويتش وقطعتا كيك وعصير بدلًا من القائمة
Tabldot yerine bu paketi alıp götürebilirsin · her gün 10.30’a kadar.|You can take this pack with you instead of the set meal, every day until 10:30.|Li şûna tabldotê tu dikarî vê pakêtê bi xwe re bibî, her roj heta 10.30.|يمكنك أخذ هذه العبوة بدلًا من الوجبة، يوميًا حتى 10:30.
Not:|Note:|Têbînî:|ملاحظة:
Haftalık menüyü gör|See the weekly menu|Menûya heftane bibîne|اعرض القائمة الأسبوعية
Reklam alanı|Ad space|Cihê reklamê|مساحة إعلانية
Bu alana reklam verebilirsiniz|You can advertise here|Hûn dikarin li vir reklam bidin|يمكنكم الإعلان هنا
İşletmenizi Elazığ'daki öğrencilere tanıtın|Promote your business to students in Elazığ|Karsaziya xwe bi xwendekarên Xarpêtê bidin nasîn|عرّفوا طلاب إيلازيغ بنشاطكم التجاري
Elazığ'daki KYK yurtları|KYK dorms in Elazığ|Wargehên KYK yên Xarpêtê|سكنات KYK في إيلازيغ
Elazığ'da Gençlik ve Spor Bakanlığı'na bağlı 4 kız ve 3 erkek olmak üzere 7 KYK yurdu bulunur; il müdürlüğünün açıkladığı toplam kapasite 9.770 öğrencidir. Yurt başvuruları her yıl e-Devlet üzerinden GSB yurt başvurusu ile yapılır. Aşağıda her yurdun adresini ve otogara uzaklığını bulabilirsin. Yukarıdaki listeden bir yurda dokununca bugünkü menüsünü ve iletişim bilgilerini görürsün.|Elazığ has 7 KYK dorms run by the Ministry of Youth and Sports: 4 for women and 3 for men. The provincial directorate puts their total capacity at 9,770 students. Applications are made each year through e-Devlet. Below you can find each dorm's address and its distance to the bus station. Tap a dorm in the list above to see today's menu and contact details.|Li Xarpêtê 7 wargehên KYK yên Wezareta Ciwan û Werzişê hene: 4 ji bo keçan û 3 ji bo kuran. Li gorî rêveberiya bajêr kapasîteya giştî 9.770 xwendekar e. Serlêdan her sal bi rêya e-Devletê têne kirin. Li jêr tu dikarî navnîşana her wargehê û dûrahiya wê ya ji otogarê bibînî. Li lîsteya jorîn dest bide wargehekê da ku menûya îro û agahiyên têkiliyê bibînî.|يوجد في إيلازيغ 7 سكنات KYK تابعة لوزارة الشباب والرياضة: 4 للطالبات و3 للطلاب، وتبلغ سعتها الإجمالية وفق المديرية 9,770 طالبًا. تُقدَّم طلبات السكن كل عام عبر بوابة e-Devlet. تجد أدناه عنوان كل سكن وبُعده عن محطة الحافلات. المس أي سكن في القائمة أعلاه لترى قائمة اليوم ومعلومات التواصل.
Kız yurtları|Women's dorms|Wargehên keçan|سكنات الطالبات
Erkek yurtları|Men's dorms|Wargehên kuran|سكنات الطلاب
Kız yurdu|Women's dorm|Wargeha keçan|سكن الطالبات
Erkek yurdu|Men's dorm|Wargeha kuran|سكن الطلاب
Adresler Fırat Üniversitesi'nin kayıt duyurusundaki KYK yurt listesinden alınmıştır. Mesafeler karayoluyla yaklaşıktır.|Addresses come from the KYK dorm list in Fırat University's registration announcement. Distances are approximate, by road.|Navnîşan ji lîsteya wargehên KYK ya di daxuyaniya qeydê ya Zanîngeha Firatê de hatine girtin. Dûrahî bi rêya bejayî û texmînî ne.|العناوين مأخوذة من قائمة سكنات KYK في إعلان التسجيل بجامعة الفرات. المسافات تقريبية بالطريق البري.
Not, çıkmış soru, prova|Notes, past exams, mock exams|Nîşe, pirsên derketî, prova|ملاحظات وأسئلة سابقة واختبارات تجريبية
Ders notları|Course notes|Nîşeyên dersan|ملاحظات الدروس
Ders, konu ya da hoca ara|Search course, topic or lecturer|Li ders, mijar an mamoste bigere|ابحث عن مادة أو موضوع أو أستاذ
Kaldığın yerden devam et|Continue where you left off|Ji cihê ku te hiştiye bidomîne|تابع من حيث توقفت
Sonuç bulunamadı|No results|Encam nehat dîtin|لا توجد نتائج
Ders adını, hocayı ya da konuyu farklı yazmayı dene.|Try spelling the course, lecturer or topic differently.|Nav ê dersê, mamoste an mijarê bi awayekî din binivîse.|جرّب كتابة اسم المادة أو الأستاذ أو الموضوع بشكل مختلف.
Ortak|Common|Hevpar|مشتركة
Seçmeli|Elective|Bijarte|اختيارية
Ortak ders|Common course|Dersa hevpar|مادة مشتركة
Seçmeli ders|Elective course|Dersa bijarte|مادة اختيارية
vize ve final provaları|midterm and final mock exams|provayên vîze û fînalê|اختبارات تجريبية للنصفي والنهائي
Bütün konu özetleri|All topic summaries|Hemû kurteyên mijaran|كل ملخصات المواضيع
Diğer bölümlerin notları hazırlanıyor. Bölümün ne olursa olsun ortak dersleri kullanabilirsin.|Notes for other departments are on the way. Whatever you study, you can use the common courses.|Nîşeyên beşên din tên amadekirin. Beşa te çi dibe bila bibe, tu dikarî dersên hevpar bi kar bînî.|ملاحظات الأقسام الأخرى قيد الإعداد. مهما كان قسمك يمكنك استخدام المواد المشتركة.
Liste|List|Lîste|قائمة
Ay|Month|Meh|شهر
Resmî tatil|Public holiday|Betlaneya fermî|عطلة رسمية
Yarıyıl tatili|Semester break|Betlaneya nîvsalê|عطلة منتصف العام
Ara tatil|Mid-term break|Betlaneya navberê|عطلة قصيرة
Yılsonu derslerin bitişi|End of classes|Dawiya dersên salê|نهاية دروس العام
İnkılap Tarihi ve İngilizce final|History of the Revolution and English finals|Fînala Dîroka Înqilabê û Îngilîzî|نهائي تاريخ الثورة واللغة الإنجليزية
İnkılap Tarihi ve İngilizce bütünleme|History of the Revolution and English resits|Bûtunlemeya Dîroka Înqilabê û Îngilîzî|إعادة تاريخ الثورة واللغة الإنجليزية
Türkçe ve İngilizce final sınavı|Turkish and English finals|Fînala Tirkî û Îngilîzî|نهائي اللغتين التركية والإنجليزية
Türkçe ve İngilizce bütünleme|Turkish and English resits|Bûtunlemeya Tirkî û Îngilîzî|إعادة اللغتين التركية والإنجليزية
Pratik genel sınavlar|General practical exams|Azmûnên giştî yên pratîk|الامتحانات العملية العامة
Teorik genel sınavlar|General theory exams|Azmûnên giştî yên teorîk|الامتحانات النظرية العامة
Pratik bütünleme sınavları|Practical resits|Bûtunlemeyên pratîk|امتحانات الإعادة العملية
Teorik bütünleme sınavları|Theory resits|Bûtunlemeyên teorîk|امتحانات الإعادة النظرية
Hazır bulunuşluk sınavı|Readiness exam|Azmûna amadebûnê|امتحان الجاهزية
4. sınıf eğitim yılı|Year 4 teaching period|Sala perwerdeyê ya pola 4an|العام الدراسي للسنة الرابعة
5. sınıf eğitim yılı|Year 5 teaching period|Sala perwerdeyê ya pola 5an|العام الدراسي للسنة الخامسة
İnternlik dönemi|Internship year|Dema înterniyê|فترة الامتياز
Mezuniyet|Graduation|Mezûnî|التخرج
Doku Biyolojisi|Tissue Biology|Biyolojiya Tevnan|بيولوجيا الأنسجة
Solunum ve Dolaşım|Respiration and Circulation|Bêhngirtin û Gera Xwînê|التنفس والدوران
Sindirim, Metabolizma ve Mikrobiyoloji|Digestion, Metabolism and Microbiology|Herskirin, Metabolîzma û Mîkrobiyolojî|الهضم والأيض والأحياء الدقيقة
Sinir ve Beş Duyu|Nervous System and Senses|Pergala Demaran û Pênc Hest|الجهاز العصبي والحواس الخمس
Endokrin ve Ürogenital|Endocrine and Urogenital Systems|Pergala Endokrîn û Urogenîtal|الغدد الصماء والجهاز البولي التناسلي
Geçen tarihleri göster|Show past dates|Dîrokên borî nîşan bide|إظهار التواريخ الماضية
Geçen tarihleri gizle|Hide past dates|Dîrokên borî veşêre|إخفاء التواريخ الماضية
Tarihler F.Ü. Tıp Fakültesi 2026–2027 akademik takvimi ve eğitim rehberlerine göredir. Değişiklik olursa fakülte duyurusu esastır.|Dates follow the 2026–2027 academic calendar and teaching guides of Fırat University Faculty of Medicine. If anything changes, the faculty's announcement applies.|Dîrok li gorî salnameya akademîk û rêberên perwerdeyê yên Fakulteya Bijîşkiyê ya Zanîngeha Firatê 2026–2027 ne. Heke guhertin çêbibe, daxuyaniya fakulteyê esas e.|التواريخ وفق التقويم الأكاديمي 2026–2027 وأدلة التعليم في كلية الطب بجامعة الفرات. عند أي تغيير يُعتمد إعلان الكلية.
Tarihler Fırat Üniversitesi 2026–2027 genel akademik takvimine göredir. “Tahmini” yazan sınavların kesin gününü bölümün açıklar.|Dates follow Fırat University's 2026–2027 general academic calendar. Your department announces the exact day of exams marked "estimated".|Dîrok li gorî salnameya akademîk a giştî ya Zanîngeha Firatê 2026–2027 ne. Roja rast a azmûnên bi nîşana "texmînî" beşa te eşkere dike.|التواريخ وفق التقويم الأكاديمي العام لجامعة الفرات 2026–2027. يعلن قسمك اليوم الدقيق للامتحانات المكتوب عليها "تقريبي".
Sınav|Exam|Azmûn|امتحان
Tatil|Holiday|Betlane|عطلة
Kayıt|Registration|Qeyd|تسجيل
Ders|Course|Ders|مادة
Dönem|Term|Dem|فصل
Bugün|Today|Îro|اليوم
Yarın|Tomorrow|Sibe|غدًا
Sıradaki|Next|Ya paşê|التالي
Devam ediyor|In progress|Berdewam e|مستمر الآن
bugün|today|îro|اليوم
tahmini|estimated|texmînî|تقريبي
Tahmini|Estimated|Texmînî|تقريبي
Hesap makineleri ve sayaçlar|Calculators and timers|Hesabker û jimêrok|حاسبات وعدّادات
Ortalama hesapla|Calculate GPA|Navînî hesab bike|احسب المعدل
Dönem ve genel ortalaman|Your term and overall GPA|Navîniya te ya demê û giştî|معدلك الفصلي والتراكمي
Finalden kaç almalıyım?|What do I need on the final?|Divê ez di fînalê de çend bigirim?|كم أحتاج في النهائي؟
Vizeni yaz, gereken notu gör|Enter your midterm, see the mark you need|Vîzeya xwe binivîse, nota pêwîst bibîne|أدخل درجة النصفي لترى الدرجة المطلوبة
Devamsızlık takibi|Attendance tracker|Şopandina neamadebûnê|متابعة الغياب
Kaç saat hakkın kaldığını bil|See how many hours you can still miss|Bizane çend saet mafê te maye|اعرف كم ساعة غياب بقيت لك
Sınav sayacı|Exam countdown|Jimêroka azmûnê|عدّاد الامتحان
Sınavlarına kaç gün var?|How many days until your exams?|Çend roj ji azmûnên te re maye?|كم يومًا بقي على امتحاناتك؟
Pomodoro|Pomodoro|Pomodoro|بومودورو
Odaklan, mola ver, tekrarla|Focus, take a break, repeat|Bala xwe bide, navber bide, dubare bike|ركّز ثم استرح ثم كرّر
Çalışma|Focus|Xebat|تركيز
Kısa mola|Short break|Navbera kurt|استراحة قصيرة
Uzun mola|Long break|Navbera dirêj|استراحة طويلة
Başlat|Start|Dest pê bike|ابدأ
Duraklat|Pause|Rawestîne|إيقاف مؤقت
Devam et|Continue|Bidomîne|متابعة
Sıfırla|Reset|Sifir bike|إعادة ضبط
Bugün tamamlanan tur:|Rounds completed today:|Gerên îro qediyayî:|الجولات المكتملة اليوم:
Dört turda bir uzun mola verilir. Süre bitince sesle haber veririz; bunun için sayfa açık kalmalı.|You get a long break every four rounds. We play a sound when time is up, so keep the page open.|Piştî her çar geran navbereke dirêj heye. Dema wext qediya em bi deng agahdar dikin; ji bo vê divê rûpel vekirî bimîne.|بعد كل أربع جولات استراحة طويلة. ننبّهك بصوت عند انتهاء الوقت، لذا أبقِ الصفحة مفتوحة.
Dönem ortalaması|Term GPA|Navîniya demê|معدل الفصل
Genel ortalama|Overall GPA|Navîniya giştî|المعدل التراكمي
AKTS|ECTS|AKTS|ساعات ECTS
Not|Grade|Not|الدرجة
Ders ekle|Add course|Ders zêde bike|أضف مادة
Genel ortalamaya ekle|Add to overall GPA|Li navîniya giştî zêde bike|أضف إلى المعدل التراكمي
Önceki dönemlerden gelen ortalamanı ve toplam AKTS kredini yaz.|Enter your GPA and total ECTS from earlier terms.|Navînî û AKTS'ya giştî ya demên berê binivîse.|أدخل معدلك ومجموع ساعات ECTS من الفصول السابقة.
Önceki ortalama|Previous GPA|Navîniya berê|المعدل السابق
Önceki AKTS|Previous ECTS|AKTS'ya berê|ساعات ECTS السابقة
Vize notun|Your midterm mark|Nota vîzeya te|درجة النصفي
Vizenin payı|Midterm weight|Para vîzeyê|نسبة النصفي
Vize notunu 0 ile 100 arasında yaz, sonucu hemen gör.|Enter a midterm mark from 0 to 100 to see the result.|Nota vîzeyê di navbera 0 û 100 de binivîse, encamê tavilê bibîne.|أدخل درجة النصفي بين 0 و100 لترى النتيجة فورًا.
Pay ders bilgi formunda yazar; ara sınav %40 ile %60 arasında sayılır ve finalde en az 50 gerekir. Çan sistemi uygulanan derslerde harf notu değişebilir. Tıp ve Diş Hekimliği kendi yönetmeliğini kullanır.|The weight is on the course information form. The midterm counts for 40% to 60% and you need at least 50 on the final. Letter grades can differ in courses graded on a curve. Medicine and Dentistry have their own regulations.|Par di forma agahiya dersê de heye; vîze di navbera %40 û %60 de tê hesabkirin û di fînalê de herî kêm 50 pêwîst e. Di dersên bi pergala çanê de nota tîpî dikare biguhere. Bijîşkî û Diransazî rêziknameya xwe bi kar tînin.|النسبة مذكورة في نموذج معلومات المادة؛ يُحتسب النصفي بين 40% و60% وتحتاج إلى 50 على الأقل في النهائي. قد تختلف الدرجة الحرفية في المواد التي تعتمد المنحنى. للطب وطب الأسنان لائحة خاصة.
Henüz ders eklemedin. İlk dersini ekle, devamsızlık hakkını hesaplayalım.|You haven't added a course yet. Add your first one and we'll work out how many hours you can miss.|Te hê ders zêde nekiriye. Dersa xwe ya pêşîn zêde bike, em mafê neamadebûnê hesab bikin.|لم تضف أي مادة بعد. أضف مادتك الأولى لنحسب عدد ساعات الغياب المسموح بها.
Haftalık ders saati|Hours per week|Saetên heftane|ساعات أسبوعيًا
Kaç hafta|Number of weeks|Çend hefte|عدد الأسابيع
Teorik ders|Lecture|Dersa teorîk|درس نظري
Uygulama ya da laboratuvar|Practical or lab|Pratîk an laboratuwar|تطبيق أو مختبر
Yönetmeliğe göre teorik derslerin en az %70'ine, uygulamaların en az %80'ine katılman gerekir. Tıp ve Diş Hekimliği farklı oran kullanabilir.|Under the regulations you must attend at least 70% of lectures and 80% of practicals. Medicine and Dentistry may use different rates.|Li gorî rêziknameyê divê tu herî kêm beşdarî %70 ê dersên teorîk û %80 yê pratîkan bibî. Bijîşkî û Diransazî dikarin rêjeyên cuda bi kar bînin.|وفق اللائحة يجب حضور 70% على الأقل من الدروس النظرية و80% من التطبيقات. قد يعتمد الطب وطب الأسنان نسبًا مختلفة.
Sınavlarını ekle, kalan günleri burada gör.|Add your exams and see the days left here.|Azmûnên xwe zêde bike, rojên mayî li vir bibîne.|أضف امتحاناتك وشاهد الأيام المتبقية هنا.
Sınav ekle|Add exam|Azmûn zêde bike|أضف امتحانًا
Sınavın adı|Exam name|Navê azmûnê|اسم الامتحان
Tarih seç|Pick a date|Dîrokê hilbijêre|اختر التاريخ
Ders adı|Course name|Navê dersê|اسم المادة
Sil|Delete|Jê bibe|حذف
Vazgeç|Cancel|Dev jê berde|إلغاء
Tamam|OK|Baş e|حسنًا
Ekle|Add|Zêde bike|أضف
Ara|Search|Bigere|بحث
Profilini oluştur|Create your profile|Profîla xwe çêke|أنشئ ملفك الشخصي
Adını ve avatarını seç|Choose your name and avatar|Nav û avatara xwe hilbijêre|اختر اسمك وصورتك الرمزية
★ Yönetici|★ Admin|★ Rêveber|★ مدير
Düzenle|Edit|Sererast bike|تعديل
Öğrencilik|Studies|Xwendekarî|الدراسة
Bölüm|Department|Beş|القسم
Sınıf|Year|Pol|السنة
Yurt|Dorm|Wargeh|السكن
Seçilmedi|Not selected|Nehatiye hilbijartin|لم يُحدَّد
Uygulama|App|Sepan|التطبيق
Görünüm|Appearance|Xuyang|المظهر
Dil|Language|Ziman|اللغة
Bildirimler|Notifications|Agahdarî|الإشعارات
Ses efektleri|Sound effects|Bandorên dengî|المؤثرات الصوتية
Yardım|Help|Alîkarî|المساعدة
Sıkça Sorulan Sorular|Frequently asked questions|Pirsên pir tên pirsîn|الأسئلة الشائعة
Bize ulaş|Contact us|Bi me re têkilî dayne|تواصل معنا
Hakkında|About|Derbar|حول
Hakkımızda|About us|Derbarê me de|من نحن
Kullanım koşulları|Terms of use|Mercên bikaranînê|شروط الاستخدام
Gizlilik ve çerezler|Privacy and cookies|Nepenî û çerez|الخصوصية وملفات الارتباط
Hesabımı ve verilerimi sil|Delete my account and data|Hesab û daneyên min jê bibe|احذف حسابي وبياناتي
‹ Ayarlar|‹ Settings|‹ Mîheng|‹ الإعدادات
Avatar|Avatar|Avatar|الصورة الرمزية
Avatar seçilmedi|No avatar selected|Avatar nehatiye hilbijartin|لم تُختر صورة رمزية
Aşağıdan bir avatar seç (isteğe bağlı)|Choose an avatar below (optional)|Ji jêr avatarekê hilbijêre (bijarte)|اختر صورة رمزية من الأسفل (اختياري)
Kadın|Female|Jin|إناث
Erkek|Male|Mêr|ذكور
Bilgilerin|Your details|Agahiyên te|معلوماتك
Adın / Rumuzun|Name or nickname|Nav an nasnavê te|اسمك أو لقبك
Kaldığın yurt|Your dorm|Wargeha te|سكنك
Yurtta kalmıyorum / Evde kalıyorum|I don't live in a dorm|Ez li wargehê namînim|لا أسكن في سكن جامعي
Yurtta kalmıyorum|I don't live in a dorm|Ez li wargehê namînim|لا أسكن في سكن جامعي
Bölümün|Your department|Beşa te|قسمك
Sınıfın|Your year|Pola te|سنتك الدراسية
Bölümünü seç|Choose your department|Beşa xwe hilbijêre|اختر قسمك
Sınıfını seç|Choose your year|Pola xwe hilbijêre|اختر سنتك الدراسية
Yurdunu seç|Choose your dorm|Wargeha xwe hilbijêre|اختر سكنك
Bölüm ara|Search departments|Li beşan bigere|ابحث عن قسم
Yurt ara|Search dorms|Li wargehan bigere|ابحث عن سكن
Öğretim türü|Programme type|Cureyê perwerdeyê|نوع الدراسة
Şube|Section|Şax|الشعبة
Kaydet|Save|Tomar bike|حفظ
Kaydedildi|Saved|Hate tomarkirin|تم الحفظ
Mod|Mode|Mod|الوضع
Renk|Colour|Reng|اللون
Takımlar|Teams|Tîm|الفرق
Açık|Light|Ronahî|فاتح
Koyu|Dark|Tarî|داكن
Sistem|System|Pergal|النظام
Açık@ses|On|Vekirî|مفعّل
Kapalı@ses|Off|Girtî|متوقف
Açık@bildirim|On|Vekirî|مفعّلة
Kapalı@bildirim|Off|Girtî|متوقفة
Her zaman açık tema|Always light|Her tim ronahî|فاتح دائمًا
Her zaman koyu tema|Always dark|Her tim tarî|داكن دائمًا
Cihazının ayarını izler|Follows your device|Mîhenga cîhazê dişopîne|يتبع إعداد جهازك
Varsayılan|Default|Standard|الافتراضي
Zümrüt|Emerald|Zimrûd|زمردي
Gün Batımı|Sunset|Rojava|غروب
Okyanus|Ocean|Okyanûs|محيط
Lavanta|Lavender|Lewante|خزامى
Varsayılan dil|Default language|Zimanê standard|اللغة الافتراضية
English interface|English interface|Navrûya îngilîzî|واجهة إنجليزية
Navbeynkarê kurdî|Kurdish interface|Navrûya kurdî|واجهة كردية
KampüsCepte nedir?|What is KampüsCepte?|KampüsCepte çi ye?|ما هو KampüsCepte؟
Elazığ'daki üniversite öğrencileri için yurt ve Üniversite Evi yemek menüleri, ders notları, takvim ve yol arkadaşı gibi araçları tek yerde toplayan ücretsiz bir uygulama.|A free app for university students in Elazığ that brings together dorm and University House menus, course notes, a calendar, ride sharing and more.|Sepaneke belaş ji bo xwendekarên zanîngehê yên Xarpêtê ku menûyên wargehan û Mala Zanîngehê, nîşeyên dersan, salname û hevalê rê li cihekî dicivîne.|تطبيق مجاني لطلاب الجامعة في إيلازيغ يجمع قوائم طعام السكن وبيت الجامعة وملاحظات الدروس والتقويم ورفيق الطريق في مكان واحد.
Yemek menüleri ne kadar güncel?|How up to date are the menus?|Menûyên xwarinê çiqas rojane ne?|ما مدى حداثة قوائم الطعام؟
Menüler KYK ve Üniversite Evi'nin yayımladığı listelerden hazırlanıyor. Yurt müdürlüğü gün içinde değişiklik yaparsa menü farklı olabilir; bir yanlışlık görürsen İletişim bölümünden haber verebilirsin.|Menus are prepared from the lists published by KYK and University House. If the dorm changes something during the day, the meal may differ. If you spot a mistake, let us know from the Contact section.|Menû ji lîsteyên ku KYK û Mala Zanîngehê diweşînin têne amadekirin. Heke rêveberiya wargehê di nav rojê de guhertin bike, dibe ku menû cuda be; heke şaşiyekê bibînî ji beşa Têkilî agahdar bike.|تُعدّ القوائم من القوائم التي تنشرها KYK وبيت الجامعة. قد تختلف الوجبة إذا غيّرت إدارة السكن شيئًا خلال اليوم؛ إن لاحظت خطأ فأخبرنا من قسم التواصل.
Bazı yemeklerde neden temsili görsel var?|Why do some dishes show a sample image?|Çima li hin xwarinan wêneyekî nimûneyî heye?|لماذا تظهر لبعض الأطباق صورة توضيحية؟
Yemeklerin gerçek fotoğraflarını tek tek ekliyoruz. Fotoğrafı henüz olmayan yemeklerde o yemeğe benzeyen temsili bir görsel görürsün; gerçek fotoğraf eklenince onun yerine kendiliğinden geçer.|We add real photos one by one. Dishes without a photo show a sample image of a similar dish, which is replaced automatically once the real photo is added.|Em wêneyên rastîn yek bi yek zêde dikin. Ji bo xwarinên bê wêne wêneyekî nimûneyî yê xwarineke dişibe wê xuya dike; dema wêneyê rastîn tê zêdekirin ew bixweber dikeve şûna wê.|نضيف الصور الحقيقية واحدة تلو الأخرى. الأطباق التي لا صورة لها تظهر بصورة توضيحية لطبق مشابه، وتُستبدل تلقائيًا عند إضافة الصورة الحقيقية.
Temsili görsel|Sample image|Wêneyê nimûneyî|صورة توضيحية
“Kişi bu menüye baktı” sayısı neyi gösteriyor?|What does the "people viewed this menu" number mean?|Hejmara “kes li vê menûyê nihêrîn” çi nîşan dide?|ماذا يعني عدد "شاهدوا هذه القائمة"؟
O gün aynı menüyü gören farklı kişi sayısı. Tüm KYK yurtlarında menü aynı olduğu için sayı ortak tutulur; aynı kişi menüyü birkaç kez açsa bir kez sayılır.|It is the number of different people who saw the same menu that day. All KYK dorms share one menu, so the count is shared too. Opening it several times counts once.|Hejmara kesên cuda ye ku wê rojê heman menû dîtine. Ji ber ku menûya hemû wargehên KYK yek e, hejmar hevpar e; kesek çend caran veke jî carekê tê jimartin.|هو عدد الأشخاص المختلفين الذين شاهدوا القائمة نفسها في ذلك اليوم. القائمة واحدة في كل سكنات KYK فالعدد مشترك، ويُحسب الشخص مرة واحدة مهما كرر فتحها.
Yemeğe nasıl puan verir, yorum yazarım?|How do I rate a meal or leave a comment?|Ez çawa puan didim xwarinê û şîrove dinivîsim?|كيف أقيّم الطعام أو أكتب تعليقًا؟
Her menünün altındaki değerlendirme alanından yıldız verip yorum yazabilirsin. Uygunsuz bir yorum görürsen yorumun yanındaki bildir düğmesini kullanabilirsin.|Use the rating area under each menu to give stars and write a comment. If you see an inappropriate comment, use the report button next to it.|Ji qada nirxandinê ya li binê her menûyê tu dikarî stêrk bidî û şîrove binivîsî. Heke şîroveyeke neguncaw bibînî, bişkoka gilî ya li kêlekê bi kar bîne.|استخدم مساحة التقييم أسفل كل قائمة لمنح النجوم وكتابة تعليق. إن رأيت تعليقًا غير لائق فاستخدم زر الإبلاغ بجانبه.
Yurdumu nasıl değiştiririm?|How do I change my dorm?|Ez çawa wargeha xwe biguherim?|كيف أغيّر سكني؟
Ayarlar > Profil bölümünde “Kaldığınız Yurt” alanından seçersin. Seçtiğin yurt bir sonraki açılışta hatırlanır.|Go to Settings and tap Dorm. Your choice is remembered next time.|Here Mîheng û dest bide Wargeh. Hilbijartina te cara din tê bîranîn.|اذهب إلى الإعدادات والمس "السكن". سيُحفظ اختيارك للمرة القادمة.
Ayarlar'da “Yurt” satırına dokunup seçersin. Seçtiğin yurt bir sonraki açılışta hatırlanır.|Go to Settings and tap Dorm. Your choice is remembered next time.|Here Mîheng û dest bide Wargeh. Hilbijartina te cara din tê bîranîn.|اذهب إلى الإعدادات والمس "السكن". سيُحفظ اختيارك للمرة القادمة.
Bilgilerim nerede saklanıyor?|Where is my information stored?|Agahiyên min li ku têne parastin?|أين تُحفظ معلوماتي؟
Adın, yurdun, bölümün ve avatarın yalnızca bu cihazda tutulur. Ayrıntılar için Gizlilik ve çerezler sayfasına bakabilirsin.|Your name, dorm, department and avatar are kept only on this device. See the Privacy and cookies page for details.|Nav, wargeh, beş û avatara te tenê li ser vê cîhazê tên parastin. Ji bo hûrguliyan li rûpela Nepenî û çerez binêre.|يُحفظ اسمك وسكنك وقسمك وصورتك الرمزية على هذا الجهاز فقط. للتفاصيل راجع صفحة الخصوصية وملفات الارتباط.
Karanlık modu nasıl açarım?|How do I turn on dark mode?|Ez çawa moda tarî vekim?|كيف أفعّل الوضع الداكن؟
Ayarlar > Görünüm bölümünden Açık, Koyu ya da Sistem temasını seçebilirsin. Ana ekranın üstündeki ay simgesi de aynı işi yapar.|Choose Light, Dark or System under Settings > Appearance. The moon icon at the top of the home screen does the same.|Ji Mîheng > Xuyang tu dikarî Ronahî, Tarî an Pergal hilbijêrî. Nîşana heyvê ya li jora rûpelê jî heman karî dike.|اختر فاتح أو داكن أو النظام من الإعدادات > المظهر. أيقونة القمر أعلى الشاشة الرئيسية تؤدي الغرض نفسه.
Telefonuma uygulama gibi nasıl eklerim?|How do I add it to my phone like an app?|Ez çawa wê wek sepan li telefona xwe zêde bikim?|كيف أضيفه إلى هاتفي كتطبيق؟
Tarayıcının menüsünden “Ana ekrana ekle” seçeneğini kullan. Böylece KampüsCepte uygulama gibi tam ekran açılır.|Use "Add to Home Screen" in your browser menu. KampüsCepte will then open full screen like an app.|Ji menûya gerokê “Li ekrana sereke zêde bike” hilbijêre. Bi vî awayî KampüsCepte wek sepan bi ekrana tije vedibe.|استخدم خيار "إضافة إلى الشاشة الرئيسية" من قائمة المتصفح، فيفتح KampüsCepte بملء الشاشة كتطبيق.
Bir hata buldum ya da öneri vermek istiyorum.|I found a bug or have a suggestion.|Min şaşiyek dît an pêşniyarek min heye.|وجدت خطأ أو لديّ اقتراح.
İletişim bölümünden bize yazabilirsin. Menü hatası, öneri ve sorunları okuyup mümkün olan en kısa sürede değerlendiriyoruz.|Write to us from the Contact section. We read every menu error, suggestion and problem and look into it as soon as we can.|Ji beşa Têkilî tu dikarî ji me re binivîsî. Em hemû şaşî, pêşniyar û pirsgirêkan dixwînin û di demek kurt de dinirxînin.|راسلنا من قسم التواصل. نقرأ كل الأخطاء والاقتراحات والمشكلات وننظر فيها في أقرب وقت.
İletişim & Destek|Contact and support|Têkilî û piştgirî|التواصل والدعم
Bize ulaşın,|Get in touch,|Bi me re têkilî daynin,|تواصلوا معنا
birlikte daha iyi olalım|let's make it better together|em bi hev re baştir bibin|لنصبح أفضل معًا
Bir sorun mu var, bir hata mı fark ettin ya da KampüsCepte'yi daha iyi yapacak bir önerin mi var? Seni dinlemek isteriz.|Is something wrong, did you notice a mistake, or do you have an idea to improve KampüsCepte? We'd like to hear it.|Pirsgirêkek heye, te şaşiyek dît an pêşniyarek te heye ku KampüsCepte baştir bike? Em dixwazin guhê xwe bidin te.|هل من مشكلة أو لاحظت خطأ أو لديك اقتراح يحسّن KampüsCepte؟ يسعدنا أن نسمعك.
E-posta desteği|Email support|Piştgiriya e-nameyê|الدعم عبر البريد
Sorular, geri bildirimler ve diğer tüm konular için bize e-posta gönderebilirsin.|Email us with questions, feedback or anything else.|Ji bo pirs, nerîn û hemû mijarên din tu dikarî ji me re e-name bişînî.|راسلنا بالبريد لأي سؤال أو ملاحظة أو موضوع آخر.
Adresi kopyala|Copy address|Navnîşanê kopî bike|انسخ العنوان
E-posta gönder|Send email|E-name bişîne|أرسل بريدًا
Ne hakkında yazacaksın?|What is it about?|Tu ê li ser çi binivîsî?|عمّ ستكتب؟
Bir kategori seç, e-posta konusu hazır gelsin.|Pick a category and we'll fill in the subject line.|Kategoriyekê hilbijêre, mijara e-nameyê amade be.|اختر فئة ليُملأ موضوع الرسالة تلقائيًا.
Menü hatası bildir|Report a menu error|Şaşiya menûyê ragihîne|أبلغ عن خطأ في القائمة
Yanlış ya da eksik yemek bilgisi, güncel olmayan menüler.|Wrong or missing dishes, outdated menus.|Agahiyên xwarinê yên şaş an kêm, menûyên kevn.|أطباق خاطئة أو ناقصة أو قوائم قديمة.
Hata bildir|Report a bug|Şaşiyê ragihîne|أبلغ عن خلل
Uygulamada beklenmeyen bir sorun mu yaşıyorsun? Bize bildir.|Something not working as expected? Let us know.|Di sepanê de pirsgirêkeke nexwestî heye? Ji me re bêje.|هل تواجه مشكلة غير متوقعة في التطبيق؟ أخبرنا.
Öneri gönder|Send a suggestion|Pêşniyarê bişîne|أرسل اقتراحًا
Görmek istediğin bir özellik ya da iyileştirme fikrini paylaş.|Share a feature or improvement you'd like to see.|Taybetmendî an ramana baştirkirinê ya ku tu dixwazî parve bike.|شاركنا ميزة أو فكرة تحسين تودّ رؤيتها.
Geri bildirimlerin bizim için değerli|Your feedback matters to us|Nerînên te ji bo me hêja ne|ملاحظاتك مهمة لنا
Tüm mesajlar dikkatle incelenir. E-posta uygulaması açılmazsa adresi kopyalayıp kendi uygulamandan yazabilirsin.|We read every message carefully. If your email app doesn't open, copy the address and write from your own app.|Hemû peyam bi baldarî tên xwendin. Heke sepana e-nameyê venebe, navnîşanê kopî bike û ji sepana xwe binivîse.|نقرأ كل الرسائل بعناية. إن لم يُفتح تطبيق البريد فانسخ العنوان واكتب من تطبيقك.
Kampüs hayatın cebinde.|Campus life in your pocket.|Jiyana kampusê di bêrîka te de.|حياتك الجامعية في جيبك.
Elazığ'daki üniversite öğrencileri için yurt yemek menüleri, ders notları, testler, vize provaları, akademik takvim ve yol arkadaşı tek yerde.|Dorm menus, course notes, quizzes, mock exams, the academic calendar and ride sharing in one place for university students in Elazığ.|Ji bo xwendekarên zanîngehê yên Xarpêtê menûyên wargehan, nîşeyên dersan, test, provayên vîzeyê, salnameya akademîk û hevalê rê li cihekî ne.|قوائم طعام السكن وملاحظات الدروس والاختبارات والتقويم الأكاديمي ورفيق الطريق في مكان واحد لطلاب الجامعة في إيلازيغ.
✓ Öğrenciler için ücretsiz|✓ Free for students|✓ Ji bo xwendekaran belaş|✓ مجاني للطلاب
Tüm dersler|All courses|Hemû ders|كل المواد
Reklam ver|Advertise|Reklam bide|أعلن معنا
İletişim|Contact|Têkilî|التواصل
E-posta|Email|E-name|البريد الإلكتروني
Öneri ve istek|Suggestions|Pêşniyar û daxwaz|اقتراحات وطلبات
Fikrini yaz|Share your idea|Ramana xwe binivîse|اكتب فكرتك
Hata mı gördün?|Spotted a mistake?|Te şaşiyek dît?|هل لاحظت خطأ؟
© 2026 KampüsCepte · Elazığ · Notlar ücretsizdir, para ile satılamaz.|© 2026 KampüsCepte · Elazığ · Notes are free and may not be sold.|© 2026 KampüsCepte · Xarpêt · Nîşe belaş in, bi pere nayên firotin.|© 2026 KampüsCepte · إيلازيغ · الملاحظات مجانية ولا يجوز بيعها.
Sayfaları kaydırarak günleri gez|Swipe to move between days|Bikişîne û di nav rojan de bigere|اسحب للتنقل بين الأيام
Gelecek günlerin menüsü|Upcoming menus|Menûya rojên bê|قوائم الأيام القادمة
Kulaklıklı Genç|Student with headphones|Ciwanê bi guhikê|شاب بسماعات
Takkeli Genç|Young man with a cap|Ciwanê bi kumik|شاب بطاقية
Gözlüklü Öğrenci|Student with glasses|Xwendekarê bi berçavk|طالب بنظارة
Sırt Çantalı Genç|Student with a backpack|Ciwanê bi çenteyê piştê|شاب بحقيبة ظهر
Sarıklı Genç|Young man with a turban|Ciwanê bi şaşik|شاب بعمامة
Keşiş|Monk|Keşîş|راهب
Baretli Usta|Builder|Hosteyê bi baret|عامل بخوذة
Laboratuvarcı|Lab worker|Laborant|فني مختبر
Profesör|Professor|Profesor|أستاذ جامعي
Mimar Adayı|Future architect|Namzedê mîmar|معماري المستقبل
Yayıncı|Streamer|Weşanger|صانع بث
Gözlüklü Abi|Man with glasses|Kekê bi berçavk|شاب كبير بنظارة
Mavi Sarıklı|Blue turban|Şaşika şîn|عمامة زرقاء
Zeybek|Zeybek|Zeybek|زيبك
Kot Ceketli Genç|Denim jacket|Ciwanê bi çaketê kot|شاب بسترة جينز
Kemençeci|Kemençe player|Kemançejen|عازف كمنجة
Mezun|Graduate|Mezûn|خريج
Laborant|Lab technician|Laborant|فني مختبر
Hemşire (Erkek)|Nurse (male)|Hemşîre (mêr)|ممرض
Hemşire|Nurse|Hemşîre|ممرضة
Öğretmen|Teacher|Mamoste|معلم
Pilot|Pilot|Pîlot|طيار
Avukat|Lawyer|Parêzer|محامٍ
Aşçı|Cook|Aşpêj|طاهٍ
Yazılımcı|Developer|Nermalavsaz|مبرمج
Bağlamacı|Bağlama player|Tembûrvan|عازف بغلمة
Yöresel Genç|Traditional dress|Ciwanê herêmî|شاب بزي تقليدي
İtfaiyeci|Firefighter|Agirkuj|رجل إطفاء
Kasketli Genç|Flat cap|Ciwanê bi kasket|شاب بقبعة
Çiftçi|Farmer|Cotkar|مزارع
Yurt hakkında|About this dorm|Derbarê wargehê de|عن السكن
Adres|Address|Navnîşan|العنوان
Telefon|Phone|Telefon|الهاتف
Otogara|To the bus station|Heta otogarê|إلى محطة الحافلات
Havalimanına|To the airport|Heta balafirgehê|إلى المطار
Haritada aç|Open in Maps|Di nexşeyê de veke|افتح في الخريطة
Çamaşırhane|Laundry room|Cilşokxane|غرفة الغسيل
Tüm KYK yurtlarında geçerli kurallar|Rules for all KYK dorms|Rêgezên hemû wargehên KYK|قواعد سارية في كل سكنات KYK
Hafta içi|Weekdays|Rojên hefteyê|أيام الأسبوع
Hafta sonu|Weekend|Dawiya hefteyê|نهاية الأسبوع
Son yıkama|Last wash|Şuştina dawî|آخر غسلة
22:00'den sonra makineler yıkama için kullanılmaz. Yurt time çalışanının olmadığı günlerde çamaşırhane 21:00'de kapanır.|Machines can't be used for washing after 22:00. On days without a dorm assistant on duty, the laundry room closes at 21:00.|Piştî 22:00 makîne ji bo şuştinê nayên bikaranîn. Rojên ku xebatkarê wargehê tune be cilşokxane di 21:00 de tê girtin.|لا تُستخدم الغسالات بعد 22:00. في الأيام التي لا يوجد فيها موظف مناوب تُغلق غرفة الغسيل في 21:00.
çamaşır makinesi|washing machines|makîneyên cilşuştinê|غسالات
biri renkli, biri beyaz|one for colours, one for whites|yek ji bo rengîn, yek ji bo spî|واحدة للملوّن وواحدة للأبيض
kurutma makinesi|dryer|makîneya zuhakirinê|مجفف
aynı anda en fazla|at most at one time|herî zêde di heman demê de|كحد أقصى في الوقت نفسه
dakika|minutes|deqe|دقيقة
en uzun program|longest programme|bernameya herî dirêj|أطول برنامج
Yasak olanlar|Not allowed|Yên qedexe|الممنوعات
Kilit programı|Lock programme|Bernameya kilîtê|برنامج القفل
1 sa 25 dk'yı aşan programlar|Programmes longer than 1 h 25 min|Bernameyên ji 1 s 25 d dirêjtir|البرامج التي تتجاوز ساعة و25 دقيقة
Ayakkabı ve kemer|Shoes and belts|Pêlav û qayîş|الأحذية والأحزمة
Yastık, yorgan, nevresim|Pillows, duvets, bed linen|Balîf, lihêf, çarşev|الوسائد والألحفة والشراشف
File ile yıkama|Washing in net bags|Şuştin bi torikê|الغسيل داخل كيس شبكي
Elbise boyası|Fabric dye|Boyaxa cilan|صبغة الملابس
Makine üstüne/içine deterjan kutusu|Detergent boxes on or in the machine|Qutiya deterjanê li ser an nav makîneyê|وضع علبة المنظف فوق الغسالة أو داخلها
Poşet, çanta, deterjan bırakmak|Leaving bags or detergent behind|Hiştina poşet, çente an deterjanê|ترك الأكياس أو الحقائب أو المنظفات
Kullanım kuralları|How to use it|Rêgezên bikaranînê|قواعد الاستخدام
Çamaşırın türüne uygun programı seç; israfı önlemek için makineyi ideal düzeyde doldur.|Choose the programme that suits your laundry and fill the machine properly to avoid waste.|Bernameya li gorî cilan hilbijêre; ji bo ku israf çênebe makîneyê bi qasî pêwîst dagire.|اختر البرنامج المناسب لنوع الغسيل واملأ الغسالة بالقدر المناسب لتجنب الهدر.
Yeterli deterjan koy ve makinenin kapağının tam kapandığından emin ol.|Use enough detergent and make sure the door is fully closed.|Têra xwe deterjan têxe û piştrast bibe ku derî baş girtî ye.|ضع كمية كافية من المنظف وتأكد من إغلاق الباب جيدًا.
Program bitmeden makinenin başında ol; başkalarının da sıra beklediğini unutma.|Be at the machine before the programme ends. Others are waiting too.|Berî ku bername biqede li ber makîneyê be; ji bîr neke ku kesên din jî li benda dorê ne.|كن عند الغسالة قبل انتهاء البرنامج، فهناك من ينتظر دوره.
Zamanında boşaltılmayan makineler görevlilerce boşaltılır.|Machines not emptied on time are emptied by staff.|Makîneyên ku di wextê xwe de neyên valakirin ji aliyê karmendan ve tên valakirin.|يفرغ الموظفون الغسالات التي لا تُفرَّغ في وقتها.
Yıkanan çamaşırları kurutma makinesinde kurut; odada dağınık şekilde bırakma.|Dry your washing in the dryer. Don't leave it lying around the room.|Cilên şuştî di makîneya zuhakirinê de zuha bike; li odeyê belav nehêle.|جفّف الغسيل في المجفف ولا تتركه مبعثرًا في الغرفة.
Program bitince kapak bir süre kilitli kalır. Uyarı ışığı yanmadan kapağı zorlama; açılmazsa görevliden yardım iste.|The door stays locked for a while after the programme ends. Don't force it before the light comes on. If it won't open, ask staff for help.|Piştî bernameyê derî demekê girtî dimîne. Berî ku ronahiya hişyariyê vêkeve derî bi zorê veneke; heke venebe alîkariyê ji karmend bixwaze.|يبقى الباب مقفلًا لفترة بعد انتهاء البرنامج. لا تفتحه بالقوة قبل إضاءة الضوء، وإن لم يُفتح فاطلب مساعدة الموظف.
İşin bitince makinenin elektriğini kapat.|Switch the machine off when you're done.|Dema karê te qediya makîneyê vemirîne.|أطفئ الغسالة عند الانتهاء.
Arıza olursa hemen görevliye bildir.|Report any fault to staff right away.|Heke xera bibe tavilê ji karmend re bêje.|أبلغ الموظف فورًا عن أي عطل.
Temizlik sırasında yerler kuruyana kadar çamaşırhaneye girme. Görevli sandalyelerine oturma.|During cleaning, stay out until the floor is dry. Don't sit on staff chairs.|Di dema paqijiyê de heta ku erd zuha nebe nekeve cilşokxaneyê. Li ser kursiyên karmendan rûnene.|أثناء التنظيف لا تدخل حتى تجف الأرضية، ولا تجلس على كراسي الموظفين.
Çamaşırhane sorumlusu yokken yurt time çalışanları sorumludur. Çamaşırhanede ve yangın merdiveninde sigara içilmez.|When the laundry supervisor is away, dorm assistants are in charge. No smoking in the laundry room or on the fire escape.|Dema berpirsê cilşokxaneyê tune be xebatkarên wargehê berpirs in. Li cilşokxaneyê û derenceyên agir cixare nayê kişandin.|عند غياب مسؤول الغسيل يكون موظفو السكن المناوبون مسؤولين. يُمنع التدخين في غرفة الغسيل وسلم الحريق.
Kurallara uymayan öğrenciler hakkında Yurt İdare ve İşletme Yönetmeliği'ne göre disiplin işlemi başlatılır.|Students who break the rules face disciplinary action under the dorm regulations.|Li dijî xwendekarên ku rêgezan bin pê dikin li gorî rêziknameya wargehan pêvajoya dîsîplînê tê destpêkirin.|يخضع الطلاب المخالفون لإجراءات تأديبية وفق لائحة إدارة السكنات.
Yurt İdaresi|Dorm administration|Rêveberiya wargehê|إدارة السكن
Elazığ'daki üç KYK erkek yurdundan biri. Çaydaçıra Mahallesi'nde, İzzetpaşa Kız Yurdu ile aynı bölgede bulunur. Elazığ'daki KYK yurtları arasında otogara en uzak olanıdır; şehir merkezine ve kampüse genellikle toplu taşımayla gidilir.|One of the three KYK men's dorms in Elazığ. It is in the Çaydaçıra neighbourhood, close to İzzetpaşa Women's Dorm. It is the KYK dorm farthest from the bus station; most students take public transport to the city centre and campus.|Yek ji sê wargehên kuran ên KYK yên Xarpêtê ye. Li taxa Çaydaçira, li heman herêma Wargeha Keçan a Îzzetpaşa ye. Di nav wargehên KYK de ji otogarê herî dûr e; bi gelemperî bi veguhastina giştî diçin navenda bajêr û kampusê.|أحد ثلاثة سكنات للطلاب تابعة لـ KYK في إيلازيغ. يقع في حي تشايداتشيرا قرب سكن عزت باشا للطالبات، وهو الأبعد عن محطة الحافلات؛ ويُقصد وسط المدينة والحرم غالبًا بالمواصلات العامة.
Kültür Mahallesi'ndeki KYK erkek yurdu. Elazığ'daki üç KYK erkek yurdundan biridir.|A KYK men's dorm in the Kültür neighbourhood, one of three in Elazığ.|Wargeha kuran a KYK ya li taxa Kulturê, yek ji sê wargehên kuran ên Xarpêtê.|سكن طلاب تابع لـ KYK في حي كولتور، وهو أحد ثلاثة سكنات للطلاب في إيلازيغ.
Ataşehir Mahallesi'ndeki KYK erkek yurdu. Fethi Sekin Kız Yurdu ile aynı mahallededir.|A KYK men's dorm in the Ataşehir neighbourhood, near Fethi Sekin Women's Dorm.|Wargeha kuran a KYK ya li taxa Ataşehirê, li heman taxa Wargeha Keçan a Fethi Sekin.|سكن طلاب تابع لـ KYK في حي أتاشهير، في الحي نفسه لسكن فتحي سكين للطالبات.
Ataşehir Mahallesi'ndeki KYK kız yurdu. Elazığ'daki KYK yurtları arasında otogara en yakın olanıdır.|A KYK women's dorm in the Ataşehir neighbourhood. It is the KYK dorm closest to the bus station.|Wargeha keçan a KYK ya li taxa Ataşehirê. Di nav wargehên KYK yên Xarpêtê de ji otogarê herî nêzîk e.|سكن طالبات تابع لـ KYK في حي أتاشهير، وهو الأقرب إلى محطة الحافلات بين سكنات KYK في إيلازيغ.
Üniversite Mahallesi'nde, Zübeyde Hanım Caddesi üzerindeki KYK kız yurdu. Fırat Üniversitesi yerleşkesine yakındır.|A KYK women's dorm on Zübeyde Hanım Street in the Üniversite neighbourhood, close to the Fırat University campus.|Wargeha keçan a KYK ya li ser cadeya Zübeyde Hanım, li taxa Zanîngehê. Nêzîkî kampusa Zanîngeha Firatê ye.|سكن طالبات تابع لـ KYK في شارع زبيدة هانم بحي الجامعة، قريب من حرم جامعة الفرات.
Fırat Üniversitesi'nin girişinde, Zübeyde Hanım Caddesi üzerinde bulunan KYK kız yurdu. Kampüse en yakın yurtlardan biridir.|A KYK women's dorm on Zübeyde Hanım Street at the entrance of Fırat University, one of the closest dorms to campus.|Wargeha keçan a KYK ya li ber deriyê Zanîngeha Firatê, li ser cadeya Zübeyde Hanım. Yek ji wargehên herî nêzîkî kampusê ye.|سكن طالبات تابع لـ KYK عند مدخل جامعة الفرات في شارع زبيدة هانم، وهو من أقرب السكنات إلى الحرم.
Bu gün için menü yayımlanmadı.|No menu published for this day.|Ji bo vê rojê menû nehatiye weşandin.|لم تُنشر قائمة لهذا اليوم.
Bu öğünün menüsü henüz eklenmedi.|This meal's menu hasn't been added yet.|Menûya vê danê hê nehatiye zêdekirin.|لم تُضَف قائمة هذه الوجبة بعد.
Öğle yemeği menüsü|Lunch menu|Menûya nîvro|قائمة الغداء
Bu hafta için menü henüz yayımlanmadı.|This week's menu hasn't been published yet.|Menûya vê hefteyê hê nehatiye weşandin.|لم تُنشر قائمة هذا الأسبوع بعد.
Yemekhane kapalı|Dining hall closed|Xwaringeh girtî ye|المطعم مغلق
Yemekhane bugün kapalı|The dining hall is closed today|Xwaringeh îro girtî ye|المطعم مغلق اليوم
Yaz tatili|Summer break|Betlaneya havînê|عطلة الصيف
Sınav dönemi|Exam period|Dema azmûnan|فترة الامتحانات
2026–2027 akademik yılı tamamlandı|The 2026–2027 academic year is over|Sala akademîk a 2026–2027 qediya|انتهى العام الأكاديمي 2026–2027
Bugün sınav günü, başarılar|Exam day, good luck|Îro roja azmûnê ye, serkeftin|اليوم يوم امتحان، بالتوفيق
Sınav yarın, başarılar|Exam tomorrow, good luck|Azmûn sibe ye, serkeftin|الامتحان غدًا، بالتوفيق
Süre doldu, mola zamanı|Time's up, take a break|Dem qediya, wextê navberê ye|انتهى الوقت، حان وقت الاستراحة
Mola bitti, çalışmaya dön|Break's over, back to work|Navber qediya, vegere xebatê|انتهت الاستراحة، عد إلى الدراسة
Sınır aşıldı|Over the limit|Sînor hat derbaskirin|تجاوزت الحد
Çalışıyor|Running|Dixebite|قيد التشغيل
saat hakkın kaldı|hours left to miss|saet mafê te maye|ساعة غياب متبقية
Molayı atla|Skip break|Navberê derbas bike|تخطَّ الاستراحة
Geçmek için finalden|You need on the final to pass|Ji bo derbasbûnê di fînalê de|تحتاج في النهائي للنجاح
Bu vizeyle mümkün değil|Not possible with this midterm|Bi vê vîzeyê ne mimkun e|غير ممكن بهذه الدرجة
Harf notuna göre|By letter grade|Li gorî nota tîpî|حسب الدرجة الحرفية
Mümkün değil|Not possible|Ne mimkun e|غير ممكن
Aramana uyan sonuç yok.|Nothing matches your search.|Tiştek li gorî lêgerîna te nehat dîtin.|لا توجد نتائج مطابقة لبحثك.
Listede yok mu?|Not on the list?|Di lîsteyê de tune?|غير موجود في القائمة؟
Bu adla ekle|Add with this name|Bi vî navî zêde bike|أضف بهذا الاسم
Ders grubu|Course group|Koma dersan|مجموعة المواد
Bu dönemin dersleri yakında eklenecek.|Courses for this term are coming soon.|Dersên vê demê di nêz de dê bên zêdekirin.|ستُضاف مواد هذا الفصل قريبًا.
Sıradaki tarih|Next date|Dîroka paşê|التاريخ التالي
Bu türde yaklaşan tarih yok.|No upcoming dates of this type.|Di vî cureyî de dîroka nêzîk tune.|لا توجد تواريخ قادمة من هذا النوع.
Bu gün için takvimde kayıt yok.|Nothing on the calendar for this day.|Ji bo vê rojê di salnameyê de tiştek tune.|لا يوجد شيء في التقويم لهذا اليوم.
Başörtülü Öğrenci|Student with headscarf|Xwendekara bi şarpe|طالبة محجبة
Başörtülü Doktor|Doctor with headscarf|Bijîşka bi şarpe|طبيبة محجبة
Mezun Kız|Graduate|Keça mezûn|خريجة
Hintli Öğrenci|Indian student|Xwendekara hindî|طالبة هندية
Kıvırcık Saçlı Kız|Curly hair|Keça porkurîşk|فتاة بشعر مجعد
Uzun Saçlı Kız|Long hair|Keça pordirêj|فتاة بشعر طويل
Ressam Kız|Painter|Keça wênesaz|رسامة
Kitap Kurdu|Bookworm|Hezkira pirtûkan|عاشقة الكتب
Renkli Saçlı Kız|Colourful hair|Keça porrengîn|فتاة بشعر ملون
Siyah Başörtülü|Black headscarf|Bi şarpeya reş|بحجاب أسود
Doktor Kız|Doctor|Keça bijîşk|طبيبة
Bilge Hanım|Wise lady|Xanima zana|سيدة حكيمة
Yöresel Kız|Traditional dress|Keça herêmî|فتاة بزي تقليدي
Kemençeci Kız|Kemençe player|Keça kemançejen|عازفة كمنجة
Örgülü Kız|Braided hair|Keça bi kezî|فتاة بضفائر
Öğretmen Kız|Teacher|Keça mamoste|معلمة
Pilot Kız|Pilot|Keça pîlot|طيارة
Mühendis Kız|Engineer|Keça endezyar|مهندسة
Baklavacı Kız|Baklava maker|Keça baqlawesaz|صانعة بقلاوة
Avukat Kız|Lawyer|Keça parêzer|محامية
Mimar Kız|Architect|Keça mîmar|معمارية
Veteriner Kız|Vet|Keça veterîner|طبيبة بيطرية
Altınlı Yöresel Kız|Traditional dress with gold|Keça herêmî ya bi zêr|فتاة بزي تقليدي وحلي ذهبية
Bağlamacı Kız|Bağlama player|Keça tembûrvan|عازفة بغلمة
Antrenör Kız|Coach|Keça rahêner|مدربة
Gülümseyen Kız|Smiling girl|Keça bi ken|فتاة مبتسمة
Adını ve avatarını değiştir|Change your name and avatar|Nav û avatara xwe biguhere|غيّر اسمك وصورتك
Bölüm seç|Choose department|Beşê hilbijêre|اختر القسم
Seçtiğin avatar · büyütmek için dokun|Your avatar · tap to enlarge|Avatara te · ji bo mezinkirinê dest bidê|صورتك الرمزية · المس للتكبير
Kaydedildi ✅|Saved ✅|Hate tomarkirin ✅|تم الحفظ ✅
E-posta adresi kopyalandı ✅|Email address copied ✅|Navnîşana e-nameyê hat kopîkirin ✅|تم نسخ البريد الإلكتروني ✅
Adresi seçtim, kopyalayabilirsin|Address selected, you can copy it|Navnîşan hat hilbijartin, dikarî kopî bikî|تم تحديد العنوان، يمكنك نسخه
Çıkmak için tekrar geri bas|Press back again to exit|Ji bo derketinê dîsa paş bitikîne|اضغط رجوع مرة أخرى للخروج
Anladım|Got it|Min fêm kir|فهمت
KampüsCepte'yi tercih ettiğiniz için teşekkür ederiz. 💙|Thank you for choosing KampüsCepte. 💙|Spas ji bo tercîhkirina KampüsCepte. 💙|شكرًا لاختياركم KampüsCepte. 💙
2–3 Kasım tarihlerinde uygulamamıza yönelik spam saldırıları gerçekleşti. Gerekli güvenlik önlemleri alınarak anında müdahale edildi. Ders notları, yemek menüleri ve Yol Arkadaşı hizmet vermeye devam ediyor.|Our app was hit by spam attacks on 2–3 November. We responded at once and took the necessary security measures. Course notes, menus and Ride Buddy keep running.|Di 2–3 Mijdarê de êrîşên spamê li ser sepana me çêbûn. Tedbîrên ewlehiyê hatin girtin û tavilê mudaxele hat kirin. Nîşeyên dersan, menû û Hevalê Rê berdewam in.|تعرّض تطبيقنا لهجمات بريد مزعج في 2–3 نوفمبر. تدخلنا فورًا واتخذنا الإجراءات الأمنية اللازمة. ملاحظات الدروس والقوائم ورفيق الطريق تعمل كالمعتاد.
Kardan adam. Dokun zıplasın, sürükle kaysın.|Snowman. Tap to make it jump, drag to slide it.|Mirovê berfê. Dest bidê da ku bilîze, bikişîne da ku bişemite.|رجل ثلج. المسه ليقفز واسحبه لينزلق.
Elazığ'da kar yağıyor|It's snowing in Elazığ|Li Xarpêtê berf dibare|الثلج يتساقط في إيلازيغ
Elazığ karlı|Snow on the ground in Elazığ|Li Xarpêtê berf heye|إيلازيغ مغطاة بالثلج
4–6. sınıfta klinik uygulama ve staj rotasyonları olduğu için haftalık ders programı gösterilmiyor. Takvim ve sınav tarihleri aşağıda.|Years 4–6 have clinical rotations, so there is no weekly timetable. The calendar and exam dates are below.|Di polên 4–6an de ji ber rotasyonên klînîkî bernameya heftane nayê nîşandan. Salname û dîrokên azmûnan li jêr in.|في السنوات 4–6 توجد دورات سريرية، لذا لا يُعرض جدول أسبوعي. التقويم ومواعيد الامتحانات في الأسفل.
Program yükleniyor…|Loading timetable…|Bername tê barkirin…|جارٍ تحميل الجدول…
Program şu an yüklenemedi.|The timetable couldn't be loaded.|Bername niha nehat barkirin.|تعذّر تحميل الجدول الآن.
Bu hafta için ders programı yok (tatil ya da sınav haftası olabilir).|No timetable for this week (it may be a holiday or exam week).|Ji bo vê hefteyê bername tune (dibe ku hefteya betlane an azmûnê be).|لا يوجد جدول لهذا الأسبوع (قد يكون أسبوع عطلة أو امتحانات).
Bölümünü seç…|Choose your department…|Beşa xwe hilbijêre…|اختر قسمك…
Listede yok / diğer|Not listed / other|Di lîsteyê de tune / din|غير موجود / أخرى
Bölüm ve Sınıf|Department and year|Beş û pol|القسم والسنة
Şube (lab ve bazı dersler şubeye göre değişir)|Section (labs and some courses vary by section)|Şax (lab û hin ders li gorî şaxê diguherin)|الشعبة (تختلف المختبرات وبعض المواد حسبها)
Adli Bilişim Mühendisliği 2026–2027 güz haftalık ders programı (Teknoloji Fakültesi). 2. öğretimde yalnızca 3. ve 4. sınıf programı yayımlanmış. Genel akademik takvim gösterilir.|Digital Forensics Engineering weekly timetable, fall 2026–2027 (Faculty of Technology). For the evening programme only years 3 and 4 are published. The general academic calendar is shown.|Bernameya heftane ya Endezyariya Edlî ya Dîjîtal, payîza 2026–2027 (Fakulteya Teknolojiyê). Di ferma 2an de tenê bernameya polên 3 û 4 hatiye weşandin. Salnameya akademîk a giştî tê nîşandan.|الجدول الأسبوعي لهندسة الأدلة الرقمية، خريف 2026–2027 (كلية التكنولوجيا). للدراسة المسائية نُشر جدول السنتين 3 و4 فقط. يُعرض التقويم الأكاديمي العام.
Bu bölüm için genel akademik takvim gösterilir. Ders programı henüz eklenmedi.|The general academic calendar is shown for this department. The timetable hasn't been added yet.|Ji bo vê beşê salnameya akademîk a giştî tê nîşandan. Bernameya dersan hê nehatiye zêdekirin.|يُعرض التقويم الأكاديمي العام لهذا القسم. لم يُضَف جدول الدروس بعد.
Henüz oy yok|No votes yet|Hê deng tune|لا توجد أصوات بعد
teşekkürler|thank you|spas|شكرًا
Oy kaydedilemedi|Couldn't save your vote|Deng nehat tomarkirin|تعذّر حفظ صوتك
indirme|downloads|daxistin|تنزيل
Bu tarayıcı Google girişine izin vermiyor. Sayfayı Chrome veya Safari'de açıp tekrar dene.|This browser doesn't allow Google sign-in. Open the page in Chrome or Safari and try again.|Ev gerok destûrê nade têketina Google. Rûpelê di Chrome an Safari de veke û dîsa biceribîne.|هذا المتصفح لا يسمح بتسجيل الدخول عبر Google. افتح الصفحة في Chrome أو Safari وحاول مجددًا.
Oyunlar kısa bir süre kapalı|Games are closed for a short while|Lîstik ji bo demeke kurt girtî ne|الألعاب مغلقة لفترة قصيرة
Rekorların ve altınların duruyor. Menü, notlar ve takvim her zamanki gibi çalışıyor.|Your records and gold are safe. The menu, notes and calendar work as usual.|Rekor û zêrên te li cih in. Menû, not û salname wek her car dixebitin.|أرقامك القياسية وذهبك محفوظان. القائمة والملاحظات والتقويم تعمل كالمعتاد.
Oyunlar kapalı – KampüsCepte|Games closed – KampüsCepte|Lîstik girtî ne – KampüsCepte|الألعاب مغلقة – KampüsCepte
İlanlar şu an yüklenemiyor|Listings can't be loaded right now|Îlan niha nayên barkirin|يتعذر تحميل الإعلانات الآن
Sunucuya ulaşılamadı. Menü, notlar ve takvim çalışmaya devam ediyor.|The server couldn't be reached. The menu, notes and calendar still work.|Negihîşt pêşkêşkerê. Menû, not û salname hîn dixebitin.|تعذر الوصول إلى الخادم. القائمة والملاحظات والتقويم ما زالت تعمل.
İlanlar yükleniyor…|Loading listings…|Îlan tên barkirin…|جارٍ تحميل الإعلانات…
Yorumlar şu an yüklenemiyor. Menü ve notlar çalışmaya devam ediyor.|Comments can't be loaded right now. The menu and notes still work.|Şîrove niha nayên barkirin. Menû û not hîn dixebitin.|يتعذر تحميل التعليقات الآن. القائمة والملاحظات ما زالت تعمل.
Ders yüklenemedi. Bağlantın yavaş olabilir.|The course couldn't be loaded. Your connection may be slow.|Ders nehat barkirin. Dibe ku girêdana te hêdî be.|تعذر تحميل المقرر. قد يكون اتصالك بطيئًا.
Puan vermek için Google ile giriş yap|Sign in with Google to rate|Ji bo dayîna xalan bi Google têkeve|سجّل الدخول عبر Google لتقييم الملف
Giriş için sayfayı Chrome ya da Safari'de aç|Open this page in Chrome or Safari to sign in|Ji bo têketinê rûpelê di Chrome an Safari de veke|افتح الصفحة في Chrome أو Safari لتسجيل الدخول
Google ile giriş yapılamadı, tekrar dener misin?|Google sign-in failed. Please try again.|Têketina bi Google pêk nehat, dîsa biceribîne.|تعذّر الدخول عبر Google، حاول مرة أخرى.
Ad en az 2 karakter olmalı.|The name must have at least 2 characters.|Divê nav herî kêm 2 tîp be.|يجب ألا يقل الاسم عن حرفين.
Ad en fazla 24 karakter olabilir.|The name can have at most 24 characters.|Nav dikare herî zêde 24 tîp be.|يجب ألا يزيد الاسم على 24 حرفًا.
Adda yalnızca harf, rakam, boşluk, nokta, - ve _ olabilir.|Names can only use letters, numbers, spaces, dots, - and _.|Di nav de tenê tîp, hejmar, valahî, xal, - û _ dikarin hebin.|يُسمح في الاسم بالحروف والأرقام والمسافات والنقاط و- و_ فقط.
Bu adı kullanamazsın, başka bir ad seç.|You can't use this name. Choose another one.|Tu nikarî vî navî bi kar bînî, navekî din hilbijêre.|لا يمكنك استخدام هذا الاسم، اختر اسمًا آخر.
kişi bu menüye baktı|people viewed this menu|kesan li vê menûyê nihêrî|شخصًا شاهدوا هذه القائمة
Her cihaz bir menüyü bir kez sayılır|Each device counts once per menu|Her cîhaz ji bo menûyekê carekê tê jimartin|يُحسب كل جهاز مرة واحدة لكل قائمة
Bu ad başka biri tarafından alınmış, başka bir ad dene.|This name is taken. Try another.|Ev nav hatiye girtin, navekî din biceribîne.|هذا الاسم مستخدم، جرّب اسمًا آخر.
Ad kaydedilemedi, biraz sonra tekrar dener misin?|Couldn't save the name. Please try again shortly.|Nav nehat tomarkirin, piştî demekê dîsa biceribîne.|تعذّر حفظ الاسم، حاول بعد قليل.
Yorum yazma geçici olarak kapalı.|Comments are temporarily closed.|Şîrovekirin demkî girtî ye.|التعليقات مغلقة مؤقتًا.
Giriş yapıldı, artık yorum yazabilirsin|Signed in. You can comment now|Têketin çêbû, êdî dikarî şîrove binivîsî|تم تسجيل الدخول، يمكنك التعليق الآن
Biraz daha yaz, en az 3 karakter.|Write a bit more, at least 3 characters.|Hinekî din binivîse, herî kêm 3 tîp.|اكتب المزيد، 3 أحرف على الأقل.
Yorumunda uygunsuz bir ifade var, düzeltip tekrar dene.|Your comment contains inappropriate language. Edit it and try again.|Di şîroveya te de gotineke neguncaw heye, rast bike û dîsa biceribîne.|في تعليقك عبارة غير لائقة، عدّله وحاول مجددًا.
Önce yorumlarda görünecek adını seç.|First choose the name shown on your comments.|Pêşî navê ku di şîroveyan de dê xuya bike hilbijêre.|اختر أولًا الاسم الذي سيظهر في التعليقات.
Yorumun paylaşıldı|Comment posted|Şîroveya te hat parvekirin|تم نشر تعليقك
Gönderilemedi. Biraz bekleyip tekrar dener misin?|Couldn't send. Please wait a moment and try again.|Nehat şandin. Hinekî bisekine û dîsa biceribîne.|تعذّر الإرسال، انتظر قليلًا وحاول مجددًا.
Bağlantı sorunu oldu, tekrar dener misin?|Connection problem. Please try again.|Pirsgirêka girêdanê çêbû, dîsa biceribîne.|حدثت مشكلة في الاتصال، حاول مرة أخرى.
Henüz yorum yok.|No comments yet.|Hê şîrove tune.|لا توجد تعليقات بعد.
İlk yorumu sen yaz.|Be the first to comment.|Şîroveya pêşîn tu binivîse.|كن أول من يعلّق.
Yorum silinemedi, tekrar dener misin?|Couldn't delete the comment. Please try again.|Şîrove nehat jêbirin, dîsa biceribîne.|تعذّر حذف التعليق، حاول مرة أخرى.
Bu yorumu neden bildiriyorsun? (kısaca)|Why are you reporting this comment? (briefly)|Çima tu vê şîroveyê radigihînî? (bi kurtî)|لماذا تبلّغ عن هذا التعليق؟ (باختصار)
Bu yorumu zaten bildirmiştin, teşekkürler.|You already reported this comment, thank you.|Te berê ev şîrove ragihandibû, spas.|لقد أبلغت عن هذا التعليق سابقًا، شكرًا.
Uygunsuz yorum|Inappropriate comment|Şîroveya neguncaw|تعليق غير لائق
Türkçe|Turkish|Tirkî|التركية
‹ Ders notları|‹ Course notes|‹ Nîşeyên dersan|‹ ملاحظات الدروس
Vize|Midterm|Vîze|النصفي
Final|Final|Fînal|النهائي
Bütünleme|Resit|Bûtunleme|الإعادة
Diğer sınavlar|Other exams|Azmûnên din|امتحانات أخرى
Cevaplı|With answers|Bi bersiv|مع الأجوبة
Görüntüle|View|Bibîne|عرض
İndir|Download|Daxe|تنزيل
PDF indir|Download PDF|PDF daxe|تنزيل PDF
PDF'i aç|Open PDF|PDF veke|فتح PDF
Üniteler|Units|Unîte|الوحدات
Provalar|Mock exams|Prova|اختبارات تجريبية
Denemeler|Practice exams|Ceribandin|محاولات
Atölye|Workshop|Atolye|ورشة
Çıkmış|Past exams|Derketî|أسئلة سابقة
Çıkmış sorular|Past exam questions|Pirsên derketî|أسئلة السنوات السابقة
Vize konuları|Midterm topics|Mijarên vîzeyê|مواضيع النصفي
Final konuları|Final topics|Mijarên fînalê|مواضيع النهائي
Ek · hızlı tekrar|Extra · quick review|Pêvek · dubareya bilez|إضافي · مراجعة سريعة
Başlanmadı|Not started|Nehatiye destpêkirin|لم يبدأ
Tamamlandı|Completed|Qediya|مكتمل
Tekrar öneriliyor|Review suggested|Dubare tê pêşniyarkirin|يُنصح بالمراجعة
Teste başla|Start quiz|Dest bi testê bike|ابدأ الاختبار
Sonucu gör|See result|Encamê bibîne|عرض النتيجة
Konu özeti|Summary|Kurteya mijarê|ملخص
Notu aç|Open notes|Nîşeyê veke|فتح الملاحظات
Sınav Koçum|My Exam Coach|Rahênerê min ê azmûnê|مدرب الامتحان
Seviye tespitiyle başla · sana özel plan, anlatım, alıştırma ve gerçek sınav simülasyonu|Start with a level check, then get your own plan, lessons, practice and a realistic exam simulation|Bi destnîşankirina astê dest pê bike · plana taybet, vegotin, rahênan û sîmulasyona azmûnê|ابدأ بتحديد المستوى ثم احصل على خطة خاصة وشرح وتمارين ومحاكاة لامتحان حقيقي
Test|Quiz|Pirs û test|اختبار
Çoktan seçmeli|Multiple choice|Bijarte|اختيار من متعدد
Doğru – Yanlış|True or false|Rast – Şaş|صح أو خطأ
Boşluk doldurma|Fill in the blank|Dagirtina valahiyê|املأ الفراغ
Boşluk|Blank|Valahî|فراغ
Ders bulunamadı.|Course not found.|Ders nehat dîtin.|لم يُعثر على المادة.
Ders yüklenemedi. Sayfayı yenilemeyi dene.|The course couldn't be loaded. Try refreshing the page.|Ders nehat barkirin. Rûpelê nû bike.|تعذّر تحميل المادة. حاول تحديث الصفحة.
‹ Önceki|‹ Previous|‹ Berê|‹ السابق
Sonraki ›|Next ›|Paşê ›|التالي ›
Doğru|Correct|Rast|صحيح
Yanlış|Wrong|Şaş|خطأ
Boş|Blank|Vala|فارغ
doğru|correct|rast|صحيح
yanlış|wrong|şaş|خطأ
boş|blank|vala|فارغ
soru|questions|pirs|سؤال
Testi bitir|Finish quiz|Testê biqedîne|إنهاء الاختبار
Bitir|Finish|Biqedîne|إنهاء
Baştan başla|Start over|Ji serî dest pê bike|ابدأ من جديد
Bu ünitedeki bütün cevapların silinir. Önceki sonuçların geçmişte kalır.|All your answers in this unit will be deleted. Earlier results stay in your history.|Hemû bersivên te yên vê unîteyê tên jêbirin. Encamên berê di dîrokê de dimînin.|ستُحذف كل إجاباتك في هذه الوحدة. تبقى نتائجك السابقة في السجل.
Mükemmel!|Excellent!|Pir baş!|ممتاز!
Bu üniteyi büyük ölçüde öğrenmişsin.|You know most of this unit.|Te piraniya vê unîteyê hîn bûye.|لقد أتقنت معظم هذه الوحدة.
Çok iyi!|Very good!|Gelek baş!|جيد جدًا!
Birkaç noktayı tekrar ederek başarını artırabilirsin.|Review a few points to do even better.|Bi dubarekirina çend xalan dikarî serkeftina xwe zêde bikî.|راجع بعض النقاط لتحسين نتيجتك.
İyi bir başlangıç|A good start|Destpêkeke baş|بداية جيدة
Eksik olduğun konulara biraz daha çalışmalısın.|Spend a little more time on your weak topics.|Divê tu hinekî din li ser mijarên kêm bixebitî.|عليك أن تدرس أكثر المواضيع التي تنقصك.
Tekrar etmekte fayda var|Worth another look|Dubarekirin baş e|من المفيد أن تراجع
Bu üniteyi notlardan yeniden gözden geçirmeni öneriyoruz.|We suggest going over this unit again in the notes.|Em pêşniyar dikin ku tu vê unîteyê ji nîşeyan dîsa binêrî.|نقترح مراجعة هذه الوحدة من الملاحظات مجددًا.
Sonuç|Result|Encam|النتيجة
aynı|same|wek hev|نفسها
Yanlışlarımı incele|Review my mistakes|Şaşiyên min binêre|راجع أخطائي
Boş soruları incele|Review blanks|Pirsên vala binêre|راجع الأسئلة الفارغة
Yanlış ve boşları çöz|Redo wrong and blank ones|Yên şaş û vala çareser bike|حل الخاطئة والفارغة
Boşları çöz|Answer the blanks|Yên vala çareser bike|حل الفارغة
Yanlışları tekrar çöz|Redo wrong answers|Yên şaş dîsa çareser bike|أعد حل الخاطئة
Testi baştan çöz|Retake the quiz|Testê ji serî ve çareser bike|أعد الاختبار من البداية
Ünitenin notunu aç|Open unit notes|Nîşeya unîteyê veke|افتح ملاحظات الوحدة
Bu grupta soru yok.|No questions in this group.|Di vê komê de pirs tune.|لا توجد أسئلة في هذه المجموعة.
senin cevabın|your answer|bersiva te|إجابتك
Senin cevabın:|Your answer:|Bersiva te:|إجابتك:
Bu soruyu yeniden çöz ›|Redo this question ›|Vê pirsê dîsa çareser bike ›|أعد حل هذا السؤال ›
Açıklama|Explanation|Ravekirin|الشرح
Kelime havuzu · boşluğa yerleştirmek için dokun|Word bank · tap to place in the blank|Peyv · ji bo danîna valahiyê dest bidê|بنك الكلمات · المس لوضع الكلمة في الفراغ
Cevap gösterildi.|Answer shown.|Bersiv hat nîşandan.|عُرضت الإجابة.
Harika! Doğru cevap verdin.|Great! That's correct.|Bijî! Te bersiva rast da.|رائع! إجابة صحيحة.
Bu cevap doğru değil.|That's not correct.|Ev bersiv ne rast e.|هذه الإجابة غير صحيحة.
Sonraki soru ›|Next question ›|Pirsa paşê ›|السؤال التالي ›
Boş bırak ve bitir|Leave blank and finish|Vala bihêle û biqedîne|اتركه فارغًا وأنهِ
Boş bırak ›|Leave blank ›|Vala bihêle ›|اتركه فارغًا ›
Cevabı göster|Show answer|Bersivê nîşan bide|أظهر الإجابة
Vize provaları|Midterm mock exams|Provayên vîzeyê|اختبارات تجريبية للنصفي
Final provası|Final mock exam|Provaya fînalê|اختبار تجريبي للنهائي
Final provaları|Final mock exams|Provayên fînalê|اختبارات تجريبية للنهائي
Prova yok.|No mock exams.|Prova tune.|لا توجد اختبارات تجريبية.
Karışık denemeler|Mixed practice exams|Ceribandinên tevlihev|محاولات مختلطة
her açılışta farklı sorular|different questions each time|her carê pirsên cuda|أسئلة مختلفة في كل مرة
Sınav modu|Exam mode|Moda azmûnê|وضع الامتحان
Çalışma modu|Study mode|Moda xebatê|وضع الدراسة
Süre yok. Her soruyu işaretleyince doğru cevap ve açıklama hemen görünür.|No time limit. The correct answer and explanation appear as soon as you answer.|Dem tune. Dema tu her pirsê nîşan bikî bersiva rast û ravekirin tavilê xuya dibe.|بلا وقت محدد. تظهر الإجابة الصحيحة والشرح فور اختيارك.
Önceki denemelerin|Your earlier attempts|Ceribandinên te yên berê|محاولاتك السابقة
‹ Çıkış (ilerlemen kayıtlı)|‹ Exit (progress saved)|‹ Derketin (pêşketina te tomarkirî ye)|‹ خروج (تقدمك محفوظ)
⚑ İşaretli|⚑ Marked|⚑ Nîşankirî|⚑ مُعلَّم
⚐ İşaretle|⚐ Mark|⚐ Nîşan bike|⚐ علّم
Süre doldu.|Time's up.|Dem qediya.|انتهى الوقت.
Harika, sınava hazırsın!|Great, you're ready for the exam!|Pir baş, tu ji azmûnê re amade yî!|رائع، أنت جاهز للامتحان!
Güzel sonuç. Yanlışlarına bir göz at.|Nice result. Have a look at your mistakes.|Encameke baş. Li şaşiyên xwe binêre.|نتيجة جيدة. ألقِ نظرة على أخطائك.
Fena değil, eksik konuları tekrar edelim.|Not bad. Let's review the weak topics.|Ne xirab e, em mijarên kêm dubare bikin.|لا بأس، لنراجع المواضيع الناقصة.
Konuları tekrar okuyup yeniden dene, olur.|Read the topics again and retry. You'll get there.|Mijaran dîsa bixwîne û dîsa biceribîne, dê çêbibe.|اقرأ المواضيع مجددًا وحاول مرة أخرى، ستنجح.
Süre|Time|Dem|الوقت
Soruları incele|Review questions|Pirsan binêre|راجع الأسئلة
Yanlışlarım|My mistakes|Şaşiyên min|أخطائي
Şu an sürüyor|Happening now|Niha berdewam e|جارٍ الآن
Notlar ›|Notes ›|Nîşe ›|الملاحظات ›
Şimdi|Now|Niha|الآن
Sınav sürüyor|Exam in progress|Azmûn berdewam e|الامتحان جارٍ
Sıradaki vize|Next midterm|Vîzeya paşê|النصفي التالي
Tüm sınavlar|All exams|Hemû azmûn|كل الامتحانات
Bitti|Done|Qediya|انتهى
dk|min|deqe|د
Sıradaki final|Next final|Fînala paşê|النهائي التالي
Güz 2026–2027 · Final programı|Fall 2026–2027 · Finals timetable|Payîz 2026–2027 · Bernameya fînalan|خريف 2026–2027 · جدول النهائيات
Bu sınıfın tüm finalleri tamamlandı, iyi tatiller|All finals for this year are done. Enjoy the break|Hemû fînalên vê polê qediyan, betlaneyeke xweş|انتهت كل امتحانات النهائي لهذه السنة، عطلة سعيدة
salonlarında. Gözetmen ve salon değişikliklerini bölüm panosundan da kontrol et.|· Check the department board for room and invigilator changes.|· Ji bo guherînên salon û çavdêran li panoya beşê jî binêre.|· راجع لوحة القسم أيضًا لمعرفة تغييرات القاعات والمراقبين.
Bu sınıfın tüm vizeleri tamamlandı, kolay gelsin|All midterms for this year are done|Hemû vîzeyên vê polê qediyan|انتهت كل امتحانات النصفي لهذه السنة
Kod Atölyesi|Code Workshop|Atolyeya Kodê|ورشة البرمجة
Seni tanıyalım|Let's get to know you|Em te nas bikin|لنتعرّف عليك
Seviye tespiti|Level check|Destnîşankirina astê|تحديد المستوى
Hemen konu anlatmaya başlamıyoruz. Önce kısa bir tespitle neyi bildiğini, neyi bilmediğini görelim; planını buna göre hazırlayalım.|We don't start teaching right away. A short check first shows what you know and what you don't, and we build your plan from that.|Em tavilê dest bi vegotina mijarê nakin. Pêşî bi testeke kurt em bibînin tu çi dizanî û çi nizanî; plana te li gorî wê amade bikin.|لا نبدأ الشرح فورًا. نجري أولًا اختبارًا قصيرًا لنعرف ما تعرفه وما لا تعرفه، ثم نعدّ خطتك.
Her konudan önce kolay bir soru gelir; doğru bilirsen zorluk artar.|Each topic starts with an easy question. Get it right and it gets harder.|Ji her mijarê pêşî pirseke hêsan tê; heke rast bizanî zehmetî zêde dibe.|يبدأ كل موضوع بسؤال سهل، وإن أجبت صحيحًا تزداد الصعوبة.
Bilmediğin soruyu boş geçebilirsin; tahmin etmek yerine "Bilmiyorum" demek planını daha doğru yapar.|You can skip what you don't know. Saying "I don't know" instead of guessing makes your plan more accurate.|Pirsa ku nizanî dikarî vala bihêlî; li şûna texmînê gotina "Nizanim" plana te rasttir dike.|يمكنك تخطي ما لا تعرفه. قول "لا أعرف" بدل التخمين يجعل خطتك أدق.
Cevaplar burada gösterilmez; sonunda kişisel raporunu görürsün.|Answers aren't shown here. You get a personal report at the end.|Bersiv li vir nayên nîşandan; di dawiyê de rapora xwe ya kesane dibînî.|لا تُعرض الإجابات هنا، وسترى تقريرك الشخصي في النهاية.
Yaklaşık 10–15 soru, 10 dakika.|About 10–15 questions, 10 minutes.|Nêzîkî 10–15 pirs, 10 deqe.|حوالي 10–15 سؤالًا، 10 دقائق.
Tespite başla|Start the check|Dest pê bike|ابدأ التحديد
Sıfırdan başlamak istiyorum|I want to start from scratch|Ez dixwazim ji sifirê dest pê bikim|أريد البدء من الصفر
Bilmiyorum|I don't know|Nizanim|لا أعرف
Bu sayfa bulunamadı|Page not found|Ev rûpel nehat dîtin|الصفحة غير موجودة
Aradığın sayfa taşınmış ya da kaldırılmış olabilir. Ana sayfadan ya da ders notlarından devam edebilirsin.|The page may have been moved or removed. You can continue from the home page or the course notes.|Dibe ku rûpel hatibe veguhestin an rakirin. Tu dikarî ji destpêkê an ji nîşeyên dersan bidomînî.|ربما نُقلت الصفحة أو أُزيلت. يمكنك المتابعة من الصفحة الرئيسية أو من ملاحظات الدروس.
Öğrencilere yakın işletmeler|Businesses close to students|Karsaziyên nêzîkî xwendekaran|متاجر قريبة من الطلاب
KampüsCepte'yi ücretsiz tutmamıza destek olan işletmeler. Menülerini, fiyatlarını gez; tek dokunuşla ara.|These businesses help keep KampüsCepte free. Browse their menus and prices and call with one tap.|Karsaziyên ku piştgiriyê didin da ku KampüsCepte belaş bimîne. Li menû û bihayên wan binêre; bi yek destdanê telefon bike.|متاجر تساعدنا على إبقاء KampüsCepte مجانيًا. تصفّح قوائمها وأسعارها واتصل بلمسة واحدة.
İşletmeni burada gör|Put your business here|Karsaziya xwe li vir bibîne|ضع متجرك هنا
Öğrencilerin her gün baktığı uygulamada yerini al.|Take your place in the app students open every day.|Di sepana ku xwendekar her roj lê dinêrin de cihê xwe bigire.|خذ مكانك في التطبيق الذي يفتحه الطلاب كل يوم.
Bilgi al ›|Learn more ›|Agahî bistîne ›|اعرف المزيد ›
Mağazayı gez|Visit the store|Dikanê bigere|تصفّح المتجر
Ara, sipariş ver|Call to order|Telefon bike, sifariş bide|اتصل واطلب
Yol tarifi|Directions|Rêwergirtin|الاتجاهات
Yol Arkadaşı|Ride Buddy|Hevalê Rê|رفيق الطريق
Taksiyi paylaş|Share a taxi|Taksiyê parve bike|شارك سيارة الأجرة
Aynı saatte gideni bul, ücreti bölüşün.|Find someone leaving at the same time and split the fare.|Yê ku di heman saetê de diçe bibîne, pereyê parve bikin.|اعثر على من يغادر في الوقت نفسه واقتسما الأجرة.
Yükleniyor…|Loading…|Tê barkirin…|جارٍ التحميل…
Hangi yurtta kalıyorsun?|Which dorm do you live in?|Tu li kîjan wargehê dimînî?|في أي سكن تقيم؟
İlanlar yurduna göre gösterilir. Daha sonra değiştirebilirsin.|Rides are shown for your dorm. You can change this later.|Îlan li gorî wargeha te tên nîşandan. Paşê dikarî biguherî.|تُعرض الإعلانات حسب سكنك، ويمكنك تغييره لاحقًا.
Nasıl çalışır?|How it works|Çawa dixebite?|كيف يعمل؟
Yurdunu, gideceğin yeri ve saati yaz.|Enter your dorm, where you're going and when.|Wargeh, cihê ku tê biçî û saetê binivîse.|اكتب سكنك ووجهتك والوقت.
Aynı saatte gidenler ilanına katılır.|People leaving at the same time join your ride.|Yên ku di heman saetê de diçin tev li îlana te dibin.|ينضم إلى إعلانك من يغادرون في الوقت نفسه.
Numaralar yalnızca eşleşenlere açılır; WhatsApp'tan konuşursunuz.|Numbers are only shown to matched riders, and you talk on WhatsApp.|Hejmar tenê ji yên lihevhatî re vedibin; hûn li WhatsAppê diaxivin.|تظهر الأرقام للمتطابقين فقط وتتحدثون عبر واتساب.
Google ile giriş yap|Sign in with Google|Bi Google têkeve|تسجيل الدخول عبر Google
İlanlar girişsiz isimsiz görünür. Kız yurdu ilanlarına yalnızca kız yurdunda, erkek yurdu ilanlarına yalnızca erkek yurdunda kalanlar katılabilir.|Without signing in, rides appear without names. Only women's dorm residents can join women's dorm rides, and only men's dorm residents can join men's dorm rides.|Bêyî têketinê îlan bê nav xuya dikin. Tev li îlanên wargeha keçan tenê yên li wargeha keçan, tev li îlanên wargeha kuran tenê yên li wargeha kuran dikarin bibin.|تظهر الإعلانات بلا أسماء دون تسجيل الدخول. لا ينضم إلى إعلانات سكن الطالبات إلا المقيمات فيه، ولا إلى إعلانات سكن الطلاب إلا المقيمون فيه.
Yurdu değiştir|Change dorm|Wargehê biguhere|تغيير السكن
Çıkış|Sign out|Derketin|خروج
Topluluk kurallarına aykırı paylaşımların nedeniyle KampüsCepte'yi bu cihazda artık kullanamazsın.|You can't use KampüsCepte on this device because your posts broke the community rules.|Ji ber parvekirinên te yên li dijî rêzikên civakê, tu nikarî li ser vê cîhazê KampüsCepte bi kar bînî.|لا يمكنك استخدام KampüsCepte على هذا الجهاز لأن منشوراتك خالفت قواعد المجتمع.
Bir hata olduğunu düşünüyorsan:|If you think this is a mistake:|Heke tu difikirî ku ev şaşî ye:|إذا كنت تعتقد أن هذا خطأ:
Yeniden kontrol et|Check again|Dîsa kontrol bike|تحقق مجددًا
Kontrol ediliyor…|Checking…|Tê kontrolkirin…|جارٍ التحقق…
Bu hesabın engeli sürüyor.|This account is still blocked.|Astengiya vî hesabî berdewam e.|ما زال هذا الحساب محظورًا.
Kontrol için Google hesabınla giriş yapmalısın.|Sign in with your Google account to check.|Ji bo kontrolê divê bi hesabê xwe yê Google têkevî.|سجّل الدخول بحساب Google للتحقق.
Şu an kontrol edilemedi. İnternetini kontrol edip tekrar dene.|Couldn't check right now. Check your connection and try again.|Niha nehat kontrolkirin. Înterneta xwe kontrol bike û dîsa biceribîne.|تعذر التحقق الآن. تأكد من اتصالك وحاول مجددًا.
Hesabın engellendi|Your account is blocked|Hesabê te hat astengkirin|تم حظر حسابك
Sahte ilan verdiğin için yol arkadaşı bölümünde süresiz olarak ilan veremez ve ilanlara katılamazsın. Bir hata olduğunu düşünüyorsan|You posted a fake ride, so you can no longer post or join rides. If you think this is a mistake, write to|Ji ber ku te îlaneke sexte daye, tu bê dem nikarî îlan bidî û tev li îlanan bibî. Heke tu difikirî ku ev şaşî ye, binivîse|بسبب نشرك إعلانًا مزيفًا لا يمكنك نشر الإعلانات أو الانضمام إليها نهائيًا. إن كنت ترى أن هذا خطأ فراسلنا على
adresine yaz.|.|.|.
Yolculuk ilanı ver|Post a ride|Îlana rêwîtiyê bide|انشر رحلة
Otogar|Bus station|Otogar|محطة الحافلات
Havaalanı|Airport|Balafirgeh|المطار
Mini Terminal|Mini Terminal|Mînî Termînal|المحطة الصغيرة
Benimkiler|Mine|Yên min|رحلاتي
Tanımadığın biriyle yolculuk yapmadan önce WhatsApp'tan konuş, buluşmayı yurt kapısında yap. Rahatsız edici bir ilan görürsen ilanı açıp “Şikâyet et”e bas.|Before riding with someone you don't know, talk on WhatsApp and meet at the dorm entrance. If a post makes you uncomfortable, open it and tap Report.|Berî ku bi kesekî nenas re biçî li WhatsAppê biaxive û li ber deriyê wargehê hev bibînin. Heke îlaneke nerehet bibînî, veke û “Gilî bike” bitikîne.|قبل السفر مع شخص لا تعرفه تحدّث معه عبر واتساب والتقيا عند باب السكن. إن رأيت إعلانًا مزعجًا فافتحه واضغط "إبلاغ".
Sahte ilan verenler sistemden süresiz olarak banlanacaktır.|Anyone posting fake rides will be banned permanently.|Yên ku îlanên sexte didin dê bê dem bên astengkirin.|سيُحظر نهائيًا كل من ينشر إعلانات مزيفة.
Yurttan çıkış|From the dorm|Ji wargehê derketin|من السكن
Yurda dönüş|Back to the dorm|Vegera wargehê|العودة إلى السكن
Yer|Place|Cih|المكان
Saat|Time|Saet|الوقت
Tarih|Date|Dîrok|التاريخ
Kaç kişi daha arıyorsun?|How many more people?|Tu li çend kesên din digerî?|كم شخصًا آخر تحتاج؟
WhatsApp numaran|Your WhatsApp number|Hejmara te ya WhatsAppê|رقم واتساب
Tahmini taksi ücreti (isteğe bağlı)|Estimated taxi fare (optional)|Bihayê texmînî yê taksiyê (bijarte)|أجرة تقريبية (اختياري)
Not (isteğe bağlı)|Note (optional)|Têbînî (bijarte)|ملاحظة (اختياري)
Numaran listede görünmez; yalnızca seninle eşleşen kişilere açılır.|Your number isn't shown in the list. Only people matched with you can see it.|Hejmara te di lîsteyê de xuya nake; tenê ji kesên bi te re lihevhatî re vedibe.|لا يظهر رقمك في القائمة، بل لمن يتطابق معك فقط.
Google hesabın ve WhatsApp numaran birlikte engellenir; yeni hesap açsan da aynı numarayla ilan veremezsin.|Your Google account and WhatsApp number are blocked together, so a new account with the same number won't work.|Hesabê te yê Google û hejmara te ya WhatsAppê bi hev re tên astengkirin; bi hesabekî nû jî tu nikarî bi heman hejmarê îlan bidî.|يُحظر حساب Google ورقم واتساب معًا، فلا يمكنك النشر بالرقم نفسه حتى بحساب جديد.
Bu ilanın gerçek olduğunu ve bu saatte gerçekten yolculuk yapacağımı onaylıyorum.|I confirm this ride is real and that I will travel at this time.|Ez piştrast dikim ku ev îlan rast e û ez ê bi rastî di vê saetê de rêwîtiyê bikim.|أؤكد أن هذا الإعلان حقيقي وأنني سأسافر فعلًا في هذا الوقت.
İlanı yayınla|Post ride|Îlanê biweşîne|انشر الإعلان
Hesabımı ve bilgilerimi sil|Delete my account and data|Hesab û agahiyên min jê bibe|احذف حسابي وبياناتي
Yolculuk saatinden 2 saat sonra ilanlar listeden kalkar. ·|Rides leave the list 2 hours after departure. ·|Îlan 2 saet piştî rêwîtiyê ji lîsteyê radibin. ·|تُزال الإعلانات من القائمة بعد ساعتين من موعد الرحلة. ·
Bu bölüm çok yakında açılıyor.|This section is opening soon.|Ev beş di nêz de vedibe.|سيُفتح هذا القسم قريبًا.
Bu uygulamanın içindeki tarayıcı Google girişine izin vermiyor. Sağ üstteki menüden “Tarayıcıda aç” deyip tekrar dene.|This in-app browser doesn't allow Google sign-in. Choose "Open in browser" from the menu at the top right and try again.|Geroka nav vê sepanê destûrê nade têketina Google. Ji menûya jor-rast “Di gerokê de veke” hilbijêre û dîsa biceribîne.|المتصفح داخل هذا التطبيق لا يسمح بالدخول عبر Google. اختر "فتح في المتصفح" من القائمة أعلى اليمين وحاول مجددًا.
Hesabın silinsin mi?|Delete your account?|Hesabê te bê jêbirin?|هل تريد حذف حسابك؟
Verdiğin ilanlar, katıldığın yolculuklardaki numaran ve yurt seçimin kalıcı olarak silinir.|Your rides, your number in rides you joined and your dorm choice will be permanently deleted.|Îlanên te, hejmara te ya di rêwîtiyên ku tu tev lê bûyî û hilbijartina wargehê bi temamî tên jêbirin.|ستُحذف نهائيًا إعلاناتك ورقمك في الرحلات التي انضممت إليها واختيار سكنك.
Hesabımı sil|Delete my account|Hesabê min jê bibe|احذف حسابي
Hesabın ve tüm bilgilerin silindi.|Your account and all your data were deleted.|Hesab û hemû agahiyên te hatin jêbirin.|تم حذف حسابك وكل بياناتك.
Hesap silinemedi, tekrar dener misin?|Couldn't delete the account. Please try again.|Hesab nehat jêbirin, dîsa biceribîne.|تعذّر حذف الحساب، حاول مرة أخرى.
Yurt seç…|Choose dorm…|Wargehê hilbijêre…|اختر السكن…
Lütfen yurdunu seç.|Please choose your dorm.|Ji kerema xwe wargeha xwe hilbijêre.|يرجى اختيار سكنك.
Kaydedilemedi, tekrar dene.|Couldn't save. Try again.|Nehat tomarkirin, dîsa biceribîne.|تعذّر الحفظ، حاول مجددًا.
İlanlar yüklenemedi|Couldn't load rides|Îlan nehatin barkirin|تعذّر تحميل الإعلانات
Sayfayı yenileyip tekrar dene.|Refresh the page and try again.|Rûpelê nû bike û dîsa biceribîne.|حدّث الصفحة وحاول مجددًا.
Öğrenci|Student|Xwendekar|طالب
İlanı kaldır|Remove ride|Îlanê rake|إزالة الإعلان
Yolculuktan çık|Leave ride|Ji rêwîtiyê derkeve|مغادرة الرحلة
Boş yer|Free seat|Cihê vala|مقعد شاغر
Dolu|Full|Tije|ممتلئ
Kaldır|Remove|Rake|إزالة
Katıl|Join|Tev lê bibe|انضم
Şikâyet et|Report|Gilî bike|إبلاغ
Numara 05xx xxx xx xx biçiminde olmalı.|The number must look like 05xx xxx xx xx.|Divê hejmar wek 05xx xxx xx xx be.|يجب أن يكون الرقم بصيغة ‎05xx xxx xx xx.
Tarih ve saati seç.|Choose a date and time.|Dîrok û saetê hilbijêre.|اختر التاريخ والوقت.
Geçmiş bir saat seçtin.|That time has already passed.|Te demeke borî hilbijart.|اخترت وقتًا مضى.
En fazla 30 gün sonrası için ilan verebilirsin.|You can post rides up to 30 days ahead.|Tu dikarî herî zêde ji bo 30 rojên pêş îlan bidî.|يمكنك النشر لمدة 30 يومًا قادمة كحد أقصى.
Önce numaranı doğrulaman gerekiyor.|You need to verify your number first.|Pêşî divê hejmara xwe piştrast bikî.|عليك تأكيد رقمك أولًا.
WhatsApp numaranı 05xx xxx xx xx biçiminde yaz.|Enter your WhatsApp number as 05xx xxx xx xx.|Hejmara xwe ya WhatsAppê wek 05xx xxx xx xx binivîse.|اكتب رقم واتساب بصيغة ‎05xx xxx xx xx.
İlanın gerçek olduğunu onaylaman gerekiyor.|You need to confirm that the ride is real.|Divê tu piştrast bikî ku îlan rast e.|عليك تأكيد أن الإعلان حقيقي.
İlanın yayında. Biri katılınca burada göreceksin.|Your ride is live. You'll see it here when someone joins.|Îlana te hat weşandin. Dema yek tev lê bibe tu ê li vir bibînî.|تم نشر إعلانك. ستراه هنا عندما ينضم أحد.
Bu WhatsApp numarası sahte ilan nedeniyle süresiz engellendi.|This WhatsApp number is permanently blocked for a fake ride.|Ev hejmara WhatsAppê ji ber îlana sexte bê dem hat astengkirin.|حُظر رقم واتساب هذا نهائيًا بسبب إعلان مزيف.
Bu WhatsApp numarası sahte ilan nedeniyle engellendi.|This WhatsApp number is blocked for a fake ride.|Ev hejmara WhatsAppê ji ber îlana sexte hat astengkirin.|حُظر رقم واتساب هذا بسبب إعلان مزيف.
Hesabın sahte ilan nedeniyle süresiz engellendi.|Your account is permanently blocked for a fake ride.|Hesabê te ji ber îlana sexte bê dem hat astengkirin.|حُظر حسابك نهائيًا بسبب إعلان مزيف.
İlan kaydedilemedi, tekrar dener misin?|Couldn't save the ride. Please try again.|Îlan nehat tomarkirin, dîsa biceribîne.|تعذّر حفظ الإعلان، حاول مرة أخرى.
Katılmak için önce Google ile giriş yap.|Sign in with Google to join.|Ji bo tevlêbûnê pêşî bi Google têkeve.|سجّل الدخول عبر Google للانضمام.
Şikâyet etmek için önce giriş yap.|Sign in to report.|Ji bo giliyê pêşî têkeve.|سجّل الدخول أولًا للإبلاغ.
Biraz bekleyip tekrar dene.|Wait a moment and try again.|Hinekî bisekine û dîsa biceribîne.|انتظر قليلًا وحاول مجددًا.
Katıldın! Buradan ilan sahibine WhatsApp'tan yaz.|You're in! Message the ride owner on WhatsApp from here.|Tu tev lê bûyî! Ji vir li WhatsAppê ji xwediyê îlanê re binivîse.|انضممت! راسل صاحب الإعلان عبر واتساب من هنا.
Yolculuktan çıkılsın mı?|Leave this ride?|Ji rêwîtiyê derkevî?|هل تريد مغادرة الرحلة؟
Yerin başkasına açılır.|Your seat opens up for someone else.|Cihê te ji yekî din re vedibe.|سيُتاح مقعدك لشخص آخر.
Yolculuktan çıktın.|You left the ride.|Tu ji rêwîtiyê derketî.|غادرت الرحلة.
Bir sorun oldu, tekrar dene.|Something went wrong. Try again.|Pirsgirêkek çêbû, dîsa biceribîne.|حدثت مشكلة، حاول مجددًا.
İlan kaldırılsın mı?|Remove this ride?|Îlan bê rakirin?|هل تريد إزالة الإعلان؟
Katılanlar da listeden çıkar.|People who joined are removed too.|Yên tevlêbûyî jî ji lîsteyê derdikevin.|سيُزال المنضمون أيضًا.
İlan kaldırıldı.|Ride removed.|Îlan hat rakirin.|تمت إزالة الإعلان.
Kaldırılamadı, tekrar dene.|Couldn't remove it. Try again.|Nehat rakirin, dîsa biceribîne.|تعذّرت الإزالة، حاول مجددًا.
İlanı şikâyet et|Report this ride|Îlanê gilî bike|أبلغ عن الإعلان
Bu ilanı neden şikâyet ediyorsun? Kısaca yaz.|Why are you reporting this ride? Write briefly.|Çima tu vê îlanê gilî dikî? Bi kurtî binivîse.|لماذا تبلّغ عن هذا الإعلان؟ اكتب باختصار.
Şikâyetin bize ulaştı, teşekkürler.|We received your report, thank you.|Giliya te gihîşt me, spas.|وصلنا بلاغك، شكرًا.
Bu ilanı zaten şikâyet etmiştin, teşekkürler.|You already reported this ride, thank you.|Te berê ev îlan gilî kiribû, spas.|لقد أبلغت عن هذا الإعلان سابقًا، شكرًا.
Gönderilemedi, tekrar dene.|Couldn't send. Try again.|Nehat şandin, dîsa biceribîne.|تعذّر الإرسال، حاول مجددًا.
Gönder|Send|Bişîne|إرسال
Sahte ilan|Fake ride|Îlana sexte|إعلان مزيف
Yolcular|Riders|Rêwî|المسافرون
Yol arkadaşı arıyor|Looking for a ride buddy|Li hevalê rê digere|يبحث عن رفيق طريق
Bu yazı yalnızca Türkçe hazırlanmıştır.|This text is available in Turkish only.|Ev nivîs tenê bi tirkî heye.|هذا النص متاح باللغة التركية فقط.
‹ Ana sayfaya dön|‹ Back to home|‹ Vegere destpêkê|‹ العودة إلى الرئيسية
Uygulamaya dön|Back to the app|Vegere sepanê|العودة إلى التطبيق
Haberlerde ara|Search news|Li nûçeyan bigere|ابحث في الأخبار
Son dakika|Breaking|Nûçeya lezgîn|عاجل
Son haberler|Latest news|Nûçeyên dawî|آخر الأخبار
Haber|News|Nûçe|خبر
Ders ve sınav|Study and exams|Ders û azmûn|الدراسة والامتحانات
Üniversite hayatı|University life|Jiyana zanîngehê|الحياة الجامعية
Sağlıklı yaşam|Healthy living|Jiyana saxlem|حياة صحية
Öğrenci işleri|Student affairs|Karên xwendekaran|شؤون الطلاب
Ders, sağlık, yurt ve öğrenci işleri için kaynaklı, uygulanabilir yazılar.|Practical, sourced articles on study, health, dorm life and student affairs.|Nivîsên bi çavkanî û pratîk li ser ders, tenduristî, wargeh û karên xwendekaran.|مقالات عملية وموثّقة عن الدراسة والصحة والسكن وشؤون الطلاب.
Ders notları ve konu özetleri|Course notes and topic summaries|Nîşeyên dersan û kurteyên mijaran|ملاحظات الدروس وملخصات المواضيع
Her ünitenin konu özetini okuyabilir, PDF notunu açabilir ve sorusu olan ünitelerde kendini test edebilirsin. Yeni dersler dönem boyunca eklenecek.|Read each unit's summary, open its PDF notes and test yourself where questions are available. New courses are added during the term.|Tu dikarî kurteya her unîteyê bixwînî, nîşeya PDF vekî û li unîteyên bi pirs xwe biceribînî. Di dirêjahiya demê de dersên nû tên zêdekirin.|يمكنك قراءة ملخص كل وحدة وفتح ملاحظات PDF واختبار نفسك في الوحدات التي تحتوي أسئلة. تُضاف مواد جديدة خلال الفصل.
Fırat Üniversitesi’nde tüm bölümlerin aldığı dersler.|Courses every department at Fırat University takes.|Dersên ku hemû beşên Zanîngeha Firatê digirin.|مواد تدرسها كل الأقسام في جامعة الفرات.
Notlar ve testler|Notes and quizzes|Nîşe û test|ملاحظات واختبارات
Seçmeli dersler|Elective courses|Dersên bijarte|مواد اختيارية
Ortak dersler|Common courses|Dersên hevpar|مواد مشتركة
Tüm bölümlerin alabildiği seçmeli dersler.|Electives open to every department.|Dersên bijarte yên ku hemû beş dikarin bigirin.|مواد اختيارية متاحة لكل الأقسام.
Derse git|Go to course|Here dersê|اذهب إلى المادة
Konu özetini oku|Read the summary|Kurteyê bixwîne|اقرأ الملخص
Ulaşım|Getting there|Gihîştin|الوصول
Diğer yurtlar|Other dorms|Wargehên din|سكنات أخرى
KampüsCepte, Elazığ'da okuyan üniversite öğrencilerinin günlük hayatını kolaylaştırmak için bir öğrenci tarafından kuruldu. Sabah "bugün yurtta ne var?", sınav haftasında "bu ünitenin özeti nerede?", hafta sonu "otogara kim gidiyor?" diye ayrı ayrı yerlere bakmak yerine hepsini tek yerde bulasın diye çalışıyoruz.|KampüsCepte was started by a student to make daily life easier for university students in Elazığ. "What's for breakfast at the dorm?", "Where is the summary for this unit?", "Who is going to the bus station?": we want you to find all the answers in one place.|KampüsCepte ji aliyê xwendekarekî ve hat damezrandin da ku jiyana rojane ya xwendekarên zanîngehê yên Xarpêtê hêsan bike. "Îro li wargehê çi heye?", "Kurteya vê unîteyê li ku ye?", "Kî diçe otogarê?": em dixwazin tu hemûyan li cihekî bibînî.|أسّس KampüsCepte طالبٌ لتسهيل الحياة اليومية لطلاب الجامعة في إيلازيغ. "ماذا يوجد اليوم في السكن؟"، "أين ملخص هذه الوحدة؟"، "من سيذهب إلى محطة الحافلات؟": نعمل لتجد كل ذلك في مكان واحد.
Sitede neler var?|What's on the site?|Li malperê çi heye?|ماذا يوجد في الموقع؟
Yemek menüleri|Menus|Menûyên xwarinê|قوائم الطعام
KYK yurtlarının ve Üniversite Evi'nin günlük kahvaltı ve akşam menüleri, yemek fotoğrafları, menü puanları ve yorumlar.|Daily breakfast and dinner menus for KYK dorms and University House, with food photos, ratings and comments.|Menûyên rojane yên taştê û êvarê yên wargehên KYK û Mala Zanîngehê, wêneyên xwarinan, puan û şîrove.|قوائم الإفطار والعشاء اليومية لسكنات KYK وبيت الجامعة مع صور الأطباق والتقييمات والتعليقات.
ortak dersler, mühendislik, sağlık bilimleri, iktisadi ve idari bilimler ile Yönetim Bilişim Sistemleri için ünite ünite konu özetleri, indirilebilir PDF notlar, testler, çıkmış sorular ve vize provaları.|Unit summaries, downloadable PDF notes, quizzes, past exam questions and mock exams for common courses, engineering, health sciences, economics and administrative sciences, and Management Information Systems.|Ji bo dersên hevpar, endezyarî, zanistên tenduristiyê, zanistên aborî û îdarî û Sîstemên Zanyariyê yên Rêveberiyê kurteyên unîteyan, nîşeyên PDF, test, pirsên derketî û provayên vîzeyê.|ملخصات الوحدات وملاحظات PDF واختبارات وأسئلة سابقة واختبارات تجريبية للمواد المشتركة والهندسة والعلوم الصحية والعلوم الاقتصادية والإدارية ونظم المعلومات الإدارية.
Konum|You are here|Cihê te|موقعك
Not, test ve çıkmış soru|Notes, quizzes and past exams|Nîşe, test û pirsên derketî|ملاحظات واختبارات وأسئلة سابقة
Genel Muhasebe|General Accounting|Hesabdariya Giştî|المحاسبة العامة
Matematik I|Mathematics I|Matematîk I|الرياضيات 1
Matematik II|Mathematics II|Matematîk II|الرياضيات 2
Lineer Cebir|Linear Algebra|Cebra Xêzikî|الجبر الخطي
Diferansiyel Denklemler|Differential Equations|Hevkêşeyên Dîferansiyel|المعادلات التفاضلية
Fizik I|Physics I|Fîzîk I|الفيزياء 1
Fizik II|Physics II|Fîzîk II|الفيزياء 2
Genel Kimya|General Chemistry|Kîmyaya Giştî|الكيمياء العامة
Termodinamik|Thermodynamics|Termodînamîk|الديناميكا الحرارية
Algoritma ve Programlama|Algorithms and Programming|Algorîtma û Bernamekirin|الخوارزميات والبرمجة
Ayrık Matematik|Discrete Mathematics|Matematîka Veqetandî|الرياضيات المتقطعة
Olasılık ve İstatistik|Probability and Statistics|Îhtîmal û Statîstîk|الاحتمالات والإحصاء
Hukuka Giriş|Introduction to Law|Destpêka Hiqûqê|مدخل إلى القانون
İktisada Giriş|Introduction to Economics|Destpêka Aboriyê|مدخل إلى الاقتصاد
Fizyoloji|Physiology|Fîzyolojî|علم وظائف الأعضاء
Tıbbi Biyoloji ve Genetik|Medical Biology and Genetics|Biyolojiya Bijîşkî û Genetîk|الأحياء الطبية وعلم الوراثة
Seviye tespiti, adım adım konu anlatımı, anında geri bildirimli alıştırmalar ve gerçek sınav simülasyonuyla kişisel sınav koçu.|A personal exam coach with a level check, step-by-step lessons, practice with instant feedback and a realistic exam simulation.|Rahênerê kesane yê azmûnê bi destnîşankirina astê, vegotina gav bi gav, rahênanên bi bersiva tavilê û sîmulasyona azmûnê.|مدرب امتحانات شخصي مع تحديد المستوى وشرح خطوة بخطوة وتمارين بتقييم فوري ومحاكاة لامتحان حقيقي.
Takvim ve program|Calendar and timetable|Salname û bername|التقويم والجدول
Akademik takvim, sınav ve tatil sayaçları; bölümüne ve sınıfına göre ders ve vize programı.|Academic calendar, exam and holiday countdowns, and class and midterm timetables for your department and year.|Salnameya akademîk, jimêrokên azmûn û betlaneyan; bernameya ders û vîzeyan li gorî beş û pola te.|التقويم الأكاديمي وعدّادات الامتحانات والعطل، وجداول الدروس والنصفي حسب قسمك وسنتك.
Yurt, otogar ve havalimanı arasında aynı saatte yola çıkacak öğrencilerin buluşup taksi paylaşabildiği ilan alanı.|A place where students leaving at the same time can meet and share a taxi between the dorm, bus station and airport.|Qada îlanan ku xwendekarên di heman saetê de diçin dikarin di navbera wargeh, otogar û balafirgehê de taksiyê parve bikin.|مساحة إعلانات تجمع الطلاب المغادرين في الوقت نفسه لمشاركة سيارة أجرة بين السكن ومحطة الحافلات والمطار.
Not ortalaması hesaplama gibi öğrencinin işine yarayan küçük araçlar.|Small, useful tools such as a GPA calculator.|Amûrên biçûk ên kêrhatî, wek hesabkirina navîniyê.|أدوات صغيرة مفيدة مثل حساب المعدل.
Notlar nasıl hazırlanıyor?|How are the notes prepared?|Nîşe çawa tên amadekirin?|كيف تُعدّ الملاحظات؟
Ünite özetleri ve PDF notlar, derslerin konu başlıklarına göre sıfırdan yazılıyor: her ünitede konunun kısa anlatımı, formüller ve adım adım çözülmüş örnekler bulunuyor. Notlar ücretsizdir ve para ile satılamaz. Bir notta hata görürsen bize yazman yeterli; düzeltip güncelliyoruz.|Summaries and PDF notes are written from scratch around each course's topics. Every unit has a short explanation, formulas and worked examples. The notes are free and may not be sold. If you spot a mistake, write to us and we'll fix it.|Kurte û nîşeyên PDF li gorî mijarên dersan ji sifirê tên nivîsandin: di her unîteyê de vegotina kurt, formul û mînakên gav bi gav çareserkirî hene. Nîşe belaş in û bi pere nayên firotin. Heke şaşiyekê bibînî ji me re binivîse; em rast dikin.|تُكتب الملخصات وملاحظات PDF من الصفر وفق مواضيع المواد: في كل وحدة شرح مختصر وصيغ وأمثلة محلولة خطوة بخطوة. الملاحظات مجانية ولا يجوز بيعها. إن وجدت خطأ فراسلنا لنصححه.
Bilgilerin kaynağı|Where the information comes from|Çavkaniya agahiyan|مصدر المعلومات
Akademik takvim, Fırat Üniversitesi'nin yayımladığı resmi takvimden alınmıştır. Ara sınav ve mazeret sınavı tarihleri takvimdeki hafta kuralına göre hesaplanan tahminlerdir; kesin tarihler için bölümünün duyurularını takip et. Yemek menüleri yayımlandıkça siteye işlenir; son dakika değişiklikleri olabileceği için yemekhanedeki listeyi esas al.|The academic calendar comes from the official calendar published by Fırat University. Midterm and make-up exam dates are estimates based on its week rule, so check your department's announcements for exact dates. Menus are added as they are published. Last-minute changes happen, so the list in the dining hall is the final word.|Salnameya akademîk ji salnameya fermî ya Zanîngeha Firatê hatiye girtin. Dîrokên vîze û azmûnên mazeretê li gorî qaîdeya hefteyan texmînî ne; ji bo dîrokên rast daxuyaniyên beşa xwe bişopîne. Menû dema tên weşandin li malperê tên zêdekirin; ji ber guhertinên dawî lîsteya xwaringehê esas bigire.|التقويم الأكاديمي مأخوذ من التقويم الرسمي لجامعة الفرات. مواعيد النصفي وامتحانات الأعذار تقديرية وفق قاعدة الأسابيع؛ تابع إعلانات قسمك للمواعيد الدقيقة. تُضاف القوائم عند نشرها، وقد تحدث تغييرات في اللحظة الأخيرة فاعتمد القائمة المعلّقة في المطعم.
KampüsCepte, Fırat Üniversitesi'nin veya KYK'nın resmi sitesi değildir; bağımsız bir öğrenci projesidir.|KampüsCepte is not an official site of Fırat University or KYK. It is an independent student project.|KampüsCepte ne malpera fermî ya Zanîngeha Firatê an KYK ye; projeyeke serbixwe ya xwendekaran e.|KampüsCepte ليس موقعًا رسميًا لجامعة الفرات أو KYK، بل مشروع طلابي مستقل.
Site nasıl ücretsiz kalıyor?|How does the site stay free?|Malper çawa belaş dimîne?|كيف يبقى الموقع مجانيًا؟
KampüsCepte'yi kullanmak için ücret ödemezsin. Sitenin alan adı ve sunucu giderleri, Google reklamları ve Elazığ'daki yerel işletmelerin sponsorluklarıyla karşılanıyor. Sponsorlu alanlar her zaman "Sponsorlu" olarak işaretlenir ve ders çalışmanı bölmeyecek yerlere konur. Reklam vermek istiyorsan|You never pay to use KampüsCepte. Domain and server costs are covered by Google ads and sponsorship from local businesses in Elazığ. Sponsored spaces are always marked and placed where they won't interrupt your studying. To advertise, see|Ji bo bikaranîna KampüsCepte tu pere nadî. Lêçûnên navê domainê û serverê bi reklamên Google û sponsorên herêmî yên Xarpêtê tên dayîn. Qadên sponsor her tim tên nîşankirin û li cihên ku xebata te neşikînin tên danîn. Ji bo reklamê binêre|لا تدفع شيئًا مقابل استخدام KampüsCepte. تُغطى تكاليف النطاق والخادم من إعلانات Google ورعاية متاجر محلية في إيلازيغ. تُميَّز المساحات المموّلة دائمًا وتوضع حيث لا تقطع دراستك. للإعلان راجع صفحة
Reklam ve sponsorluk|Advertising and sponsorship|Reklam û sponsorî|الإعلان والرعاية
sayfasına bak.|.|.|.
Katkıda bulun|Contribute|Beşdar bibe|ساهم معنا
Elinde paylaşmak istediğin ders notu var, yurdunun menüsünde bir hata gördün ya da yeni bir özellik mi istiyorsun? Bize yaz. Sitedeki pek çok özellik öğrencilerden gelen önerilerle eklendi.|Do you have notes to share, did you spot a mistake in your dorm's menu, or do you want a new feature? Write to us. Many features here started as student suggestions.|Nîşeyeke te ya ku tu dixwazî parve bikî heye, te di menûya wargehê de şaşî dît an taybetmendiyeke nû dixwazî? Ji me re binivîse. Gelek taybetmendî bi pêşniyarên xwendekaran hatin zêdekirin.|هل لديك ملاحظات تودّ مشاركتها أو لاحظت خطأ في قائمة سكنك أو تريد ميزة جديدة؟ راسلنا. كثير من ميزات الموقع أُضيفت باقتراحات الطلاب.
Bize|You can reach us at|Tu dikarî bi rêya|يمكنك التواصل معنا عبر
adresinden ya da|or through the|an jî|أو من خلال
iletişim sayfasından|contact page|rûpela têkiliyê|صفحة التواصل
ulaşabilirsin.|.|xwe bigihînî me.|.
Soru, öneri, hata bildirimi ya da iş birliği için bize e-postayla ulaşabilirsin. Gelen her mesajı okuyoruz.|Email us with questions, suggestions, bug reports or partnership ideas. We read every message.|Ji bo pirs, pêşniyar, ragihandina şaşiyan an hevkariyê ji me re e-name bişîne. Em her peyamê dixwînin.|راسلنا بالبريد للأسئلة أو الاقتراحات أو الإبلاغ عن الأخطاء أو التعاون. نقرأ كل رسالة.
Ne için yazabilirsin?|What can you write about?|Ji bo çi dikarî binivîsî?|بمَ يمكنك مراسلتنا؟
Menü düzeltmesi|Menu correction|Rastkirina menûyê|تصحيح القائمة
: Yurdunun ya da Üniversite Evi'nin menüsünde yanlış veya eksik bir yemek gördüysen.|: a wrong or missing dish on the dorm or University House menu.|: heke di menûya wargehê an Mala Zanîngehê de xwarineke şaş an kêm bibînî.|: إن وجدت طبقًا خاطئًا أو ناقصًا في قائمة السكن أو بيت الجامعة.
Hata bildirimi|Bug report|Ragihandina şaşiyê|الإبلاغ عن خطأ
: Bir sayfa açılmıyorsa, bir notta ya da testte yanlış varsa. Hangi sayfada olduğunu ve mümkünse ekran görüntüsünü eklersen daha hızlı düzeltiriz.|: a page that won't open, or a mistake in notes or a quiz. Tell us which page and add a screenshot if you can, so we can fix it faster.|: heke rûpelek venebe an di nîşe an testekê de şaşî hebe. Heke rûpelê û wêneyekî ekranê lê zêde bikî em zûtir rast dikin.|: إن لم تُفتح صفحة أو وُجد خطأ في ملاحظات أو اختبار. اذكر الصفحة وأرفق صورة للشاشة إن أمكن لنصلحه أسرع.
Ders notu paylaşmak|Sharing notes|Parvekirina nîşeyan|مشاركة الملاحظات
: Sitede olmayan bir dersin notunu paylaşmak istiyorsan.|: notes for a course that isn't on the site yet.|: heke tu bixwazî nîşeya dersekê ku li malperê tune parve bikî.|: إن أردت مشاركة ملاحظات مادة غير موجودة في الموقع.
Öneri|Suggestion|Pêşniyar|اقتراح
: Sitede görmek istediğin yeni bir özellik ya da bölüm varsa.|: a new feature or section you'd like to see.|: heke taybetmendî an beşeke nû bixwazî.|: إن كنت تودّ رؤية ميزة أو قسم جديد.
: İşletmeni öğrencilere tanıtmak istiyorsan. Ayrıntılar|: if you want to promote your business to students. Details on|: heke bixwazî karsaziya xwe bi xwendekaran bidî nasîn. Hûrgulî:|: إن أردت التعريف بنشاطك التجاري لدى الطلاب. التفاصيل في
sayfasında.|.|.|.
Kişisel verilerin|Your personal data|Daneyên te yên kesane|بياناتك الشخصية
: Yorumlarınla ya da Yol Arkadaşı ilanlarınla ilgili silme veya düzeltme isteğin varsa. Ayrıntılar|: requests to delete or correct your comments or Ride Buddy posts. Details on|: daxwaza jêbirin an rastkirina şîrove an îlanên Hevalê Rê. Hûrgulî:|: لطلب حذف أو تصحيح تعليقاتك أو إعلانات رفيق الطريق. التفاصيل في
Uygunsuz içerik bildirimi|Reporting inappropriate content|Ragihandina naveroka neguncaw|الإبلاغ عن محتوى غير لائق
Uygunsuz bir yorumu altındaki “Bildir” düğmesiyle bize iletebilirsin. Yol Arkadaşı'nda sahte ya da rahatsız edici bir ilan gördüysen ilanın bağlantısıyla birlikte bize yaz. Bildirilen içerikleri inceleyip kaldırıyor, kuralları çiğneyen hesapları engelliyoruz.|Use the Report button under a comment to tell us about it. If you see a fake or disturbing Ride Buddy post, write to us with its link. We review reports, remove content and block accounts that break the rules.|Şîroveyeke neguncaw bi bişkoka “Ragihîne” ya li binê wê ji me re bişîne. Heke li Hevalê Rê îlaneke sexte an nerehet bibînî, bi girêdana wê re ji me re binivîse. Em naverokê dinirxînin, radikin û hesabên ku rêgezan bin pê dikin asteng dikin.|استخدم زر "إبلاغ" أسفل التعليق غير اللائق. وإن رأيت إعلانًا مزيفًا أو مزعجًا في رفيق الطريق فراسلنا مع رابطه. نراجع البلاغات ونزيل المحتوى ونحظر الحسابات المخالفة.
KampüsCepte, Fırat Üniversitesi'nin veya KYK'nın resmi sitesi değildir. Okulunla ya da yurdunla ilgili resmi işlemler için ilgili kurumun kendisine başvur.|KampüsCepte is not an official site of Fırat University or KYK. For official matters, contact the institution itself.|KampüsCepte ne malpera fermî ya Zanîngeha Firatê an KYK ye. Ji bo karên fermî serî li saziya têkildar bide.|KampüsCepte ليس موقعًا رسميًا لجامعة الفرات أو KYK. للمعاملات الرسمية راجع المؤسسة المعنية.
Bildir|Report|Ragihîne|إبلاغ
Dil çevirisi yüklenemedi, internetini kontrol et.|The translation couldn't be loaded. Check your connection.|Werger nehat barkirin, înterneta xwe kontrol bike.|تعذّر تحميل الترجمة، تحقق من اتصالك.
Cmt|Sat|Şem|سبت
Paz|Sun|Yek|أحد
Pzt|Mon|Duş|اثن
Sal|Tue|Sêş|ثلا
Çar|Wed|Çar|أرب
Per|Thu|Pên|خمي
Cum|Fri|În|جمع
Türk Dili I|Turkish Language I|Zimanê Tirkî I|اللغة التركية I
Türk Dili II|Turkish Language II|Zimanê Tirkî II|اللغة التركية II
İngilizce II|English II|Îngilîzî II|الإنجليزية II
İngilizce III|English III|Îngilîzî III|الإنجليزية III
Atatürk İlkeleri ve İnkılap Tarihi II|Atatürk's Principles and History of the Revolution II|Prensîbên Atatürk û Dîroka Înqilabê II|مبادئ أتاتورك وتاريخ الثورة II
Bilgisayar Donanımı ve Sistem Yazılımı|Computer Hardware and System Software|Reqalava Komputerê û Nermalava Pergalê|عتاد الحاسوب وبرمجيات النظام
Finansal Yönetim I|Financial Management I|Rêveberiya Darayî I|الإدارة المالية I
Fotoğrafçılık|Photography|Wênegirî|التصوير الفوتوغرافي
Nesne Tabanlı Programlama I|Object-Oriented Programming I|Bernamesaziya Objeyî I|البرمجة كائنية التوجه I
Web Tabanlı Uygulama Geliştirme|Web Application Development|Pêşxistina Sepanên Webê|تطوير تطبيقات الويب
1 Mayıs|1 May (Labour Day)|1ê Gulanê|1 مايو (عيد العمال)
15 Temmuz|15 July (Democracy Day)|15ê Tîrmehê|15 يوليو
23 Nisan|23 April (Children's Day)|23yê Nîsanê|23 أبريل (عيد الطفل)
YBS|MIS|YBS|YBS
Otogar ~8 km · Elazığ Havalimanı'na ~19,3 km (karayoluyla, yaklaşık)|Bus station ~8 km · Elazığ Airport ~19.3 km (approx., by road)|Otogar ~8 km · Balafirgeha Xarpêtê ~19,3 km (texmînî, bi rêya bejayî)|محطة الحافلات ~8 كم · مطار إيلازيغ ~19.3 كم (تقريبًا بالطريق البري)
· Adres kaynağı: Fırat Üniversitesi kayıt duyurusu (KYK yurt listesi)|· Address source: Fırat University registration announcement (KYK dorm list)|· Çavkaniya navnîşanê: daxuyaniya qeydê ya Zanîngeha Firatê (lîsteya wargehên KYK)|· مصدر العنوان: إعلان التسجيل بجامعة الفرات (قائمة سكنات KYK)
Güz|Fall|Payîz|الخريف
Bahar|Spring|Bihar|الربيع
Bu alana reklam vermek için WhatsApp'tan yaz|Message us on WhatsApp to advertise here|Ji bo reklamê li WhatsAppê binivîse|راسلنا عبر واتساب للإعلان هنا
Tarih türü|Date type|Cureyê dîrokê|نوع التاريخ
Ayarlara dön|Back to settings|Vegere mîhengan|العودة إلى الإعدادات
Araçlara dön|Back to tools|Vegere amûran|العودة إلى الأدوات
Büyüt|Enlarge|Mezin bike|تكبير
Ara ›|Call ›|Telefon bike ›|اتصل ›
Yurdu ara|Call the dorm|Telefonî wargehê bike|اتصل بالسكن
05xx xxx xx xx|05xx xxx xx xx|05xx xxx xx xx|05xx xxx xx xx
200 TL|200 TL|200 TL|200 TL
Örn. büyük valizim var|E.g. I have a large suitcase|Mînak: valîza min a mezin heye|مثال: لديّ حقيبة كبيرة
İlan detayı|Ride details|Hûrguliyên îlanê|تفاصيل الإعلان
Sorular|Questions|Pirs|الأسئلة
Ünitelere dön|Back to units|Vegere unîteyan|العودة إلى الوحدات
Çözülen sorular|Answered questions|Pirsên çareserkirî|الأسئلة المحلولة
Önceki soru|Previous question|Pirsa berê|السؤال السابق
Ders notlarına dön|Back to course notes|Vegere nîşeyên dersan|العودة إلى ملاحظات الدروس
Otogara ~8 km · Elazığ Havalimanı'na ~19,3 km (karayoluyla, yaklaşık)|~8 km to the bus station · ~19.3 km to Elazığ Airport (approx., by road)|~8 km heta otogarê · ~19,3 km heta Balafirgeha Xarpêtê (texmînî)|~8 كم إلى محطة الحافلات · ~19.3 كم إلى مطار إيلازيغ (تقريبًا)
KampüsCepte Haberler|KampüsCepte News|Nûçeyên KampüsCepte|أخبار KampüsCepte
KampüsCepte Haber Merkezi|KampüsCepte newsroom|Navenda nûçeyan a KampüsCepte|غرفة أخبار KampüsCepte
En çok okunanlar|Most read|Yên herî zêde xwendî|الأكثر قراءة
Son 30 gün|Last 30 days|30 rojên dawî|آخر 30 يومًا
Haber ihbarı ve iletişim|News tips and contact|Agahdariya nûçeyan û têkilî|إرسال خبر والتواصل
Haber kategorileri|News categories|Kategoriyên nûçeyan|تصنيفات الأخبار
Gündem|Headlines|Rojev|أبرز الأخبار
Önceki haber|Previous story|Nûçeya berê|الخبر السابق
Sonraki haber|Next story|Nûçeya paşê|الخبر التالي
Öne çıkan haberler|Featured news|Nûçeyên berbiçav|أخبار مميزة
Rehber bölümleri|Guide sections|Beşên rêber|أقسام الدليل
Diğer rehber yazıları|More guides|Nivîsên din ên rêber|مقالات أخرى من الدليل
İlgili haberler|Related news|Nûçeyên têkildar|أخبار ذات صلة
Paylaş|Share|Parve bike|مشاركة
Bağlantıyı kopyala|Copy link|Girêdanê kopî bike|انسخ الرابط
Geri:|Back:|Paş:|رجوع:
Kapalı|Closed|Girtî|مغلق
Çevre Sorunları|Environmental Issues|Pirsgirêkên Jîngehê|مشكلات البيئة
Tarih Felsefesi|Philosophy of History|Felsefeya Dîrokê|فلسفة التاريخ
Kendini test et|Test yourself|Xwe biceribîne|اختبر نفسك
Toplam|Total|Giştî|المجموع
Sonraki ünite ›|Next unit ›|Unîteya paşê ›|الوحدة التالية ›
Tekrar etmen gereken bölümler|Chapters to review|Beşên ku divê dubare bikî|فصول تحتاج مراجعة
Klasik|Written|Klasîk|مقالي
Şu an|Now|Niha|الآن
Arama:|Search:|Lêgerîn:|بحث:
Bu kategoride henüz haber yok|No news in this category yet|Di vê kategoriyê de hê nûçe tune|لا أخبار في هذا التصنيف بعد
Farklı bir kelimeyle aramayı dene.|Try a different word.|Bi peyveke din bigere.|جرّب كلمة أخرى.
Yeni haberler eklendikçe burada görünecek.|New stories will appear here.|Nûçeyên nû dê li vir xuya bikin.|ستظهر الأخبار الجديدة هنا.
Tüm haberlere dön|Back to all news|Vegere hemû nûçeyan|العودة إلى كل الأخبار
Kopyalandı|Copied|Hat kopîkirin|تم النسخ
Firebase ayarı yok|Not configured|Mîheng tune|الإعداد غير موجود
Regaip Kandili|Regaib Night|Şeva Regaîbê|ليلة الرغائب
Miraç Kandili|Isra and Mi'raj Night|Şeva Mîracê|ليلة الإسراء والمعراج
Berat Kandili|Bara'ah Night|Şeva Beratê|ليلة النصف من شعبان
Kadir Gecesi|Night of Power|Şeva Qedrê|ليلة القدر
Mevlid Kandili (tarih yaklaşık)|Mawlid Night (approx. date)|Şeva Mewlîdê (dîrok texmînî)|المولد النبوي (تاريخ تقريبي)
Ramazan'a hoş geldin (ilk sahur)|Welcome Ramadan (first suhoor)|Bi xêr hatî Remezan (paşîva pêşîn)|أهلًا رمضان (أول سحور)
Ramazan ayı|Ramadan|Meha Remezanê|شهر رمضان
Anneler Günü|Mother's Day|Roja Dayikan|عيد الأم
Babalar Günü|Father's Day|Roja Bavan|عيد الأب
Kurban Bayramı|Eid al-Adha|Cejna Qurbanê|عيد الأضحى
Ramazan Bayramı|Eid al-Fitr|Cejna Remezanê|عيد الفطر
Önizleme|Preview|Pêşdîtin|معاينة
Arife|Eve of Eid|Erefe|يوم الوقفة
İmsak|Imsak|Îmsak|الإمساك
İftar|Iftar|Fitar|الإفطار
İmsakiye ›|Timetable ›|Îmsakiye ›|الإمساكية ›
İlk sahurun bitişine (imsak)|Until the first suhoor ends|Heta dawiya paşîva pêşîn|حتى نهاية أول سحور
İmsaka kalan|Time to imsak|Heta îmsakê|المتبقي للإمساك
İftara kalan|Time to iftar|Heta fitarê|المتبقي للإفطار
yarın ilk oruç|first fast tomorrow|sibe rojiya pêşîn|أول صيام غدًا
Vakitler yaklaşık|Times are approximate|Wext texmînî ne|الأوقات تقريبية
Elazığ İmsakiyesi|Elazığ Ramadan timetable|Îmsakiyeya Xarpêtê|إمساكية إيلازيغ
Cumhuriyet Bayramımız kutlu olsun!|Happy Republic Day!|Cejna Komarê pîroz be!|عيد جمهورية سعيد!
Saygı ve özlemle anıyoruz|We remember with respect and longing|Em bi rêz û bêrîkirin bi bîr tînin|نستذكره بكل احترام وشوق
Öğretmenler Günü kutlu olsun!|Happy Teachers' Day!|Roja Mamosteyan pîroz be!|عيد معلم سعيد!
Bize emek veren tüm hocalarımıza teşekkürler.|Thank you to all our teachers.|Spas ji hemû mamosteyên ku ked dane me.|شكرًا لكل أساتذتنا.
Regaip Kandiliniz mübarek olsun|Blessed Regaib Night|Şeva Regaîbê li we pîroz be|ليلة رغائب مباركة
Üç ayların ilk kandili; dualarınız kabul olsun.|May your prayers be accepted.|Duayên we qebûl bin.|تقبّل الله دعاءكم.
Yeni yıla az kaldı!|The new year is almost here!|Hindik ma ji sala nû re!|اقتربت السنة الجديدة!
Mutlu yıllar!|Happy New Year!|Sersal pîroz be!|سنة جديدة سعيدة!
Miraç Kandiliniz mübarek olsun|Blessed Mi'raj Night|Şeva Mîracê li we pîroz be|ليلة معراج مباركة
Bu mübarek gece dualarınıza vesile olsun.|May this night bring answers to your prayers.|Bila ev şeva pîroz bibe wesîleya duayên we.|جعل الله هذه الليلة سببًا لاستجابة دعائكم.
Berat Kandiliniz mübarek olsun|Blessed Bara'ah Night|Şeva Beratê li we pîroz be|ليلة براءة مباركة
Bu mübarek gece hayırlara vesile olsun.|May this blessed night bring goodness.|Bila ev şeva pîroz bibe wesîleya xêrê.|جعل الله هذه الليلة المباركة سببًا للخير.
6 Şubat'ı unutmadık|We have not forgotten 6 February|Me 6ê Sibatê ji bîr nekiriye|لم ننسَ 6 فبراير
6 Şubat 2023 depremlerinde hayatını kaybedenleri rahmetle anıyoruz.|We remember those who lost their lives in the earthquakes of 6 February 2023.|Em kesên ku di erdhejên 6ê Sibata 2023an de jiyana xwe ji dest dane bi rehmetê bi bîr tînin.|نترحم على من فقدوا حياتهم في زلزالي 6 فبراير 2023.
Hoş geldin Ramazan|Welcome, Ramadan|Bi xêr hatî Remezan|أهلًا رمضان
Bu gece ilk sahur. Hayırlı Ramazanlar!|First suhoor tonight. Ramadan Mubarak!|Îşev paşîva pêşîn e. Remezana we pîroz be!|الليلة أول سحور. رمضان مبارك!
Hayırlı Ramazanlar|Ramadan Mubarak|Remezana we pîroz be|رمضان مبارك
On bir ayın sultanı bereket, huzur ve sağlık getirsin.|May Ramadan bring blessings, peace and health.|Bila Remezan bereket, aramî û tenduristiyê bîne.|جعله الله شهر بركة وسكينة وصحة.
Kadir Geceniz mübarek olsun|Blessed Night of Power|Şeva Qedrê li we pîroz be|ليلة قدر مباركة
Bin aydan hayırlı bu gecede dualarınız kabul olsun.|May your prayers be accepted on this night, better than a thousand months.|Di vê şeva ji hezar mehî bixêrtir de duayên we qebûl bin.|تقبّل الله دعاءكم في هذه الليلة التي هي خير من ألف شهر.
Yarın bayram!|Eid is tomorrow!|Sibe cejn e!|غدًا العيد!
Ramazan Bayramınız mübarek olsun!|Eid Mubarak!|Cejna Remezanê li we pîroz be!|عيد فطر مبارك!
Bayramın huzuru ve sevinci sevdiklerinizle birlikte olsun.|May the peace and joy of Eid be with you and your loved ones.|Bila aramî û şahiya cejnê bi we û hezkiriyên we re be.|لتكن سكينة العيد وفرحته معكم ومع أحبتكم.
Yarın 23 Nisan!|Tomorrow is 23 April!|Sibe 23yê Nîsanê ye!|غدًا 23 أبريل!
23 Nisan kutlu olsun!|Happy 23 April!|23yê Nîsanê pîroz be!|23 أبريل سعيد!
Anneler Günü kutlu olsun!|Happy Mother's Day!|Roja Dayikan pîroz be!|عيد أم سعيد!
Bugün annene bir telefon aç, bir sarıl.|Call your mum today, or give her a hug.|Îro telefonî diya xwe bike, wê hembêz bike.|اتصل بأمك اليوم أو عانقها.
Kurban Bayramınız mübarek olsun!|Eid al-Adha Mubarak!|Cejna Qurbanê li we pîroz be!|عيد أضحى مبارك!
Bayramınız sevdiklerinizle birlikte, bereketli ve huzurlu geçsin.|May your Eid be peaceful and full of blessings with your loved ones.|Bila cejna we bi hezkiriyên we re bi bereket û aramî derbas bibe.|نتمنى لكم عيدًا هادئًا ومباركًا مع أحبتكم.
Yarın 19 Mayıs!|Tomorrow is 19 May!|Sibe 19ê Gulanê ye!|غدًا 19 مايو!
19 Mayıs kutlu olsun!|Happy 19 May!|19ê Gulanê pîroz be!|19 مايو سعيد!
Babalar Günü kutlu olsun!|Happy Father's Day!|Roja Bavan pîroz be!|عيد أب سعيد!
Bugün babana bir telefon aç, bir sarıl.|Call your dad today, or give him a hug.|Îro telefonî bavê xwe bike, wî hembêz bike.|اتصل بأبيك اليوم أو عانقه.
15 Temmuz Demokrasi ve Milli Birlik Günü|15 July Democracy and National Unity Day|15ê Tîrmehê Roja Demokrasî û Yekîtiya Neteweyî|15 يوليو يوم الديمقراطية والوحدة الوطنية
15 Temmuz şehitlerimizi rahmetle, gazilerimizi minnetle anıyoruz.|We remember those who died on 15 July and honour the veterans.|Em şehîdên 15ê Tîrmehê bi rehmetê û gaziyan bi minetdarî bi bîr tînin.|نترحم على شهداء 15 يوليو ونشكر الجرحى.
Mevlid Kandiliniz mübarek olsun|Blessed Mawlid Night|Şeva Mewlîdê li we pîroz be|مولد نبوي مبارك
Kitabın tüm “Kendini Test Et” soruları burada çözülür: hata avla, kodu izle, çıktıyı tahmin et, kodu kendin yaz.|Solve all the book's "Test yourself" questions here: find the bug, trace the code, predict the output, write your own code.|Hemû pirsên “Xwe biceribîne” yên pirtûkê li vir tên çareserkirin: şaşiyê bibîne, kodê bişopîne, encamê texmîn bike, kodê binivîse.|حل هنا كل أسئلة "اختبر نفسك" في الكتاب: اكتشف الخطأ وتتبّع الكود وتوقّع الناتج واكتب الكود بنفسك.
‹ Kod atölyesi|‹ Code workshop|‹ Atolyeya kodê|‹ ورشة البرمجة
Hata satırını bul|Find the faulty line|Rêza şaş bibîne|اعثر على السطر الخاطئ
Hatalı satırı bul|Find the faulty line|Rêza şaş bibîne|اعثر على السطر الخاطئ
Eşleştir|Match|Hev bigire|طابق
Tabloyu doldur|Fill in the table|Tabloyê dagire|املأ الجدول
Kodu yaz|Write the code|Kodê binivîse|اكتب الكود
Adım adım izle|Trace step by step|Gav bi gav bişopîne|تتبّع خطوة بخطوة
Çok iyi|Very good|Pir baş|جيد جدًا
Fena değil|Not bad|Ne xirab e|لا بأس
Tekrar edelim|Let's review|Em dubare bikin|لنراجع
Özet|Summary|Kurte|الملخص
↺ Baştan çöz|↺ Start over|↺ Ji serî ve|↺ من البداية
Soru listesi|Question list|Lîsteya pirsan|قائمة الأسئلة
Devam ›|Continue ›|Bidomîne ›|متابعة ›
Satırlara dokunarak işaretle.|Tap the lines to mark them.|Bi destdana rêzan nîşan bike.|المس الأسطر لتعليمها.
Doğru!|Correct!|Rast!|صحيح!
Yanlış.|Wrong.|Şaş.|خطأ.
Olmadı.|Not quite.|Nebû.|ليس صحيحًا.
Doğru cevap|Correct answer|Bersiva rast|الإجابة الصحيحة
Doğru cevap:|Correct answer:|Bersiva rast:|الإجابة الصحيحة:
Tüm hatalı satırları buldun.|You found all the faulty lines.|Te hemû rêzên şaş dîtin.|وجدت كل الأسطر الخاطئة.
Kontrol et|Check|Kontrol bike|تحقق
Sonraki adım ›|Next step ›|Gava paşê ›|الخطوة التالية ›
Yanlış hücrelerin altında doğru değer yazıyor.|The correct value is shown under the wrong cells.|Di bin şaneyên şaş de nirxa rast heye.|القيمة الصحيحة مكتوبة أسفل الخانات الخاطئة.
Kodunu buraya yaz|Write your code here|Koda xwe li vir binivîse|اكتب الكود هنا
Örnek çözüm|Sample solution|Çareseriya mînak|حل نموذجي
Çözümü göster|Show solution|Çareseriyê nîşan bide|أظهر الحل
Tüm ölçütler sağlandı.|All criteria met.|Hemû pîvan pêk hatin.|تحققت كل المعايير.
İleri ›|Next ›|Pêş ›|التالي ›
Anladım, devam et ›|Got it, continue ›|Min fêm kir, bidomîne ›|فهمت، تابع ›
Kod tamamlama|Complete the code|Temamkirina kodê|إكمال الكود
Kod çıktısı|Code output|Encama kodê|ناتج الكود
Sıralama|Ordering|Rêzkirin|ترتيب
Akış şeması|Flowchart|Şemaya herikînê|مخطط انسيابي
Klasik / yazma|Written|Klasîk / nivîsîn|كتابي
Vize denemesi|Midterm practice exam|Ceribandina vîzeyê|محاكاة النصفي
Final denemesi|Final practice exam|Ceribandina fînalê|محاكاة النهائي
Öğrenildi|Learned|Hat hînbûn|تم تعلّمه
Öğreniliyor|Learning|Tê hînbûn|قيد التعلّم
Gelişiyor|Improving|Pêş dikeve|يتحسن
Başlangıç|Beginner|Destpêk|مبتدئ
Koç paneli|Coach panel|Panela rahêner|لوحة المدرب
Başla|Start|Dest pê bike|ابدأ
Hayır|No|Na|لا
Anladın mı? Kontrol et|Did you get it? Check|Te fêm kir? Kontrol bike|هل فهمت؟ تحقق
Ekran çıktısı|Screen output|Encama ekranê|ناتج الشاشة
Aşağıdan doğru sırayla dokun|Tap below in the right order|Li jêr bi rêza rast dest bidê|المس في الأسفل بالترتيب الصحيح
Cevabın|Your answer|Bersiva te|إجابتك
Algoritmanı ya da kodunu buraya yaz|Write your algorithm or code here|Algorîtma an koda xwe li vir binivîse|اكتب الخوارزمية أو الكود هنا
Harika, doğru.|Great, correct.|Pir baş, rast e.|رائع، صحيح.
Aynen öyle.|Exactly.|Tam wisa.|بالضبط.
Tam isabet.|Spot on.|Tam di cih de.|إصابة تامة.
Bu sefer olmadı|Not this time|Vê carê nebû|ليس هذه المرة
Yaptığın mantık hatası|Where your reasoning slipped|Şaşiya mentiqê ya te|الخطأ المنطقي الذي وقعت فيه
Neden doğru?|Why is it correct?|Çima rast e?|لماذا هو صحيح؟
Nasıl çözülür?|How to solve it|Çawa tê çareserkirin?|كيف يُحل؟
Senin cevabın|Your answer|Bersiva te|إجابتك
(boş)|(blank)|(vala)|(فارغ)
Cevabında hangileri var? Dürüstçe işaretle|Which of these does your answer include? Mark honestly|Di bersiva te de kîjan hene? Bi rastî nîşan bike|أيها موجود في إجابتك؟ علّم بصدق
Seviye tespitine başla|Start the level check|Dest bi destnîşankirina astê bike|ابدأ تحديد المستوى
Yaklaşık 10 dakika · seni tanıyıp kişisel planını çıkaralım|About 10 minutes · we get to know you and build your plan|Nêzîkî 10 deqe · em te nas bikin û plana te derxin|حوالي 10 دقائق · نتعرف عليك ونعدّ خطتك
Daha önce yanlış yaptığın soruların zamanı geldi|Time to revisit questions you got wrong|Wextê pirsên ku te berê şaş kirine hat|حان وقت الأسئلة التي أخطأت فيها سابقًا
Kolay sorulardan başlayıp yeniden güç kazan|Start with easy questions and build up again|Bi pirsên hêsan dest pê bike û dîsa bi hêz bibe|ابدأ بأسئلة سهلة واستعد قوتك
Öğrendiğini sorularla pekiştir|Reinforce what you learned with questions|Tiştê ku hîn bûyî bi pirsan xurt bike|ثبّت ما تعلمته بالأسئلة
Geçersen sonraki konu açılır|Pass to unlock the next topic|Heke derbas bibî mijara paşê vedibe|إن نجحت يُفتح الموضوع التالي
Geçersen sonraki konu açılır.|Pass to unlock the next topic.|Heke derbas bibî mijara paşê vedibe.|إن نجحت يُفتح الموضوع التالي.
Unutmamak için kısa bir tekrar|A quick review so you don't forget|Dubareyeke kurt ji bo ku ji bîr nekî|مراجعة قصيرة كي لا تنسى
Akıllı öğrenme ve sınav hazırlık sistemi|Smart learning and exam preparation|Pergala hînbûn û amadekariya azmûnê|نظام ذكي للتعلم والتحضير للامتحان
Sıradaki adımın|Your next step|Gava te ya paşê|خطوتك التالية
Genel seviye|Overall level|Asta giştî|المستوى العام
Öğrenilen konu|Topics learned|Mijarên hînbûyî|مواضيع متعلَّمة
Çözülen soru|Questions answered|Pirsên çareserkirî|أسئلة محلولة
Doğru oranı|Accuracy|Rêjeya rast|نسبة الصواب
Çalışma süresi|Study time|Dema xebatê|وقت الدراسة
Deneme sınavı|Practice exam|Azmûna ceribandinê|امتحان تجريبي
Yanlış yaptığın sorular unutmaman için belirli aralıklarla geri gelir|Questions you got wrong come back at intervals so you don't forget|Pirsên ku te şaş kirine di navberên diyarkirî de vedigerin|تعود الأسئلة التي أخطأت فيها على فترات كي لا تنسى
Öğrenme yolun|Your learning path|Rêya te ya hînbûnê|مسار تعلمك
Final konusu|Final topic|Mijara fînalê|موضوع النهائي
Vize konusu|Midterm topic|Mijara vîzeyê|موضوع النصفي
En çok zorlandığın beceriler|Skills you struggle with most|Jêhatîbûnên ku tu herî zêde zehmetiyê dikişînî|المهارات الأصعب عليك
Sınava hazırlık|Exam readiness|Amadekariya azmûnê|الجاهزية للامتحان
Tüm ölçütleri karşılıyorsun.|You meet all the criteria.|Tu hemû pîvanan pêk tînî.|تستوفي كل المعايير.
Yeni deneme başlat|Start a new practice exam|Ceribandineke nû dest pê bike|ابدأ محاولة جديدة
Denemeyi başlat|Start practice exam|Ceribandinê dest pê bike|ابدأ المحاولة
Konuların hepsini öğrenince açılır|Unlocks when you have learned all topics|Dema hemû mijar hatin hînbûn vedibe|يُفتح عند تعلم كل المواضيع
Seviye tespitini yeniden yap|Retake the level check|Destnîşankirina astê dîsa bike|أعد تحديد المستوى
İlerlememi sıfırla|Reset my progress|Pêşketina min sifir bike|أعد ضبط تقدمي
Emin misin? Tekrar dokun|Are you sure? Tap again|Tu bawer î? Dîsa dest bidê|هل أنت متأكد؟ المس مجددًا
Önceki konuya git|Go to the previous topic|Here mijara berê|اذهب إلى الموضوع السابق
Bu konuda öğreneceklerin|What you'll learn here|Tiştên ku tu ê hîn bibî|ما ستتعلمه هنا
Öğren|Learn|Hîn bibe|تعلّم
Adım adım anlatım|Step-by-step lesson|Vegotina gav bi gav|شرح خطوة بخطوة
Tekrar oku|Read again|Dîsa bixwîne|اقرأ مجددًا
Alıştır|Practise|Rahênan bike|تمرّن
Anında geri bildirimli sorular|Questions with instant feedback|Pirsên bi bersiva tavilê|أسئلة بتقييم فوري
Yeni tur|New round|Gera nû|جولة جديدة
Konu sınavı|Topic test|Azmûna mijarê|اختبار الموضوع
Geçildi|Passed|Derbas bû|ناجح
Tekrar gir|Retake|Dîsa bikeve|أعد الدخول
Sınava gir|Take the test|Bikeve azmûnê|ادخل الاختبار
Farklı anlatımla öğren|Learn it another way|Bi vegotineke din hîn bibe|تعلّم بشرح مختلف
Bu konudaki zayıf noktaların|Your weak points here|Xalên te yên qels di vê mijarê de|نقاط ضعفك في هذا الموضوع
Kısa özet|Quick summary|Kurteya bilez|ملخص قصير
Konu sınavı geçmişi|Topic test history|Dîroka azmûna mijarê|سجل اختبارات الموضوع
Farklı anlatım|Another explanation|Vegotina cuda|شرح مختلف
Konu anlatımı|Lesson|Vegotina mijarê|شرح الموضوع
Anladım, alıştırmaya geç|Got it, go to practice|Min fêm kir, derbasî rahênanê bibe|فهمت، انتقل إلى التمرين
Asıl anlatımı oku|Read the main lesson|Vegotina sereke bixwîne|اقرأ الشرح الأساسي
Anlamadım, başka türlü anlat|I didn't get it, explain differently|Min fêm nekir, bi awayekî din vebêje|لم أفهم، اشرح بطريقة أخرى
Anlamışsın!|You've got it!|Te fêm kiriye!|لقد فهمت!
Tam oturmamış, sorun değil|Not quite there yet, that's fine|Hê baş rûneniştiye, ne pirsgirêk e|لم يترسخ بعد، لا بأس
Bu kısmı başka türlü anlat|Explain this part differently|Vê beşê bi awayekî din vebêje|اشرح هذا الجزء بطريقة أخرى
Aralıklı tekrar|Spaced review|Dubareya bi navber|مراجعة متباعدة
Şu an tekrar bekleyen sorun yok. Yanlış yaptığın sorular burada belirli aralıklarla geri gelir.|Nothing to review right now. Questions you got wrong come back here at intervals.|Niha pirsa li benda dubarekirinê tune. Pirsên ku te şaş kirine di navberan de li vir vedigerin.|لا أسئلة للمراجعة الآن. تعود الأسئلة التي أخطأت فيها هنا على فترات.
Panele dön|Back to panel|Vegere panelê|العودة إلى اللوحة
Alıştırma|Practice|Rahênan|تمرين
Değerlendirmemi kaydet|Save my assessment|Nirxandina min tomar bike|احفظ تقييمي
Benzer bir soruyla dene ›|Try a similar question ›|Bi pirseke wekhev biceribîne ›|جرّب سؤالًا مشابهًا ›
Sonucu gör ›|See result ›|Encamê bibîne ›|عرض النتيجة ›
Tekrar tamamlandı|Review complete|Dubare qediya|انتهت المراجعة
Alıştırma tamamlandı|Practice complete|Rahênan qediya|انتهى التمرين
Hafızan sağlam.|Your memory is solid.|Bîra te xurt e.|ذاكرتك قوية.
Bazıları hâlâ zorluyor.|Some are still tricky.|Hin hê jî zehmet in.|بعضها لا يزال صعبًا.
Çok iyi gidiyorsun.|You're doing great.|Tu pir baş diçî.|أنت تسير بشكل ممتاز.
İyi yoldasın.|You're on the right track.|Tu li rêya rast î.|أنت على الطريق الصحيح.
Bu konu biraz daha çalışma istiyor.|This topic needs a bit more work.|Ev mijar hinekî din xebatê dixwaze.|يحتاج هذا الموضوع إلى مزيد من الدراسة.
Konu sınavına gir|Take the topic test|Bikeve azmûna mijarê|ادخل اختبار الموضوع
Bir tur daha|One more round|Gerek din|جولة أخرى
Gerçek sınav simülasyonu|Realistic exam simulation|Sîmulasyona azmûna rast|محاكاة امتحان حقيقي
Süre bitince sınav otomatik teslim edilir.|The exam is submitted automatically when time runs out.|Dema wext qediya azmûn bixweber tê radestkirin.|يُسلَّم الامتحان تلقائيًا عند انتهاء الوقت.
Sayfayı kapatsan bile kaldığın yerden devam edersin.|You can close the page and pick up where you left off.|Heke rûpelê bigirî jî ji cihê ku te hiştî didomînî.|حتى إن أغلقت الصفحة ستتابع من حيث توقفت.
Sınavı başlat|Start the exam|Azmûnê dest pê bike|ابدأ الامتحان
İşaretli|Marked|Nîşankirî|معلَّم
İşaretle|Mark|Nîşan bike|علّم
Teslim et|Submit|Radest bike|سلّم
Sınavı bitir ve teslim et|Finish and submit|Biqedîne û radest bike|أنهِ الامتحان وسلّمه
Sonuç raporu|Result report|Rapora encamê|تقرير النتيجة
Sonuç raporunu gör ›|See the report ›|Raporê bibîne ›|عرض التقرير ›
Tebrikler, konuyu öğrendin!|Congratulations, you learned the topic!|Pîroz be, te mijar hîn bû!|تهانينا، تعلمت الموضوع!
Bu konuya biraz daha çalışalım|Let's work on this topic a bit more|Em hinekî din li ser vê mijarê bixebitin|لندرس هذا الموضوع أكثر
Mükemmel bir sonuç.|An excellent result.|Encameke bêkêmasî.|نتيجة ممتازة.
Sınava hazır seviyedesin.|You're ready for the exam.|Tu ji azmûnê re amade yî.|أنت جاهز للامتحان.
Geçer seviyedesin ama risk var.|You'd pass, but it's risky.|Tu derbas dibî lê rîsk heye.|مستواك كافٍ للنجاح لكن هناك خطر.
Henüz hazır değilsin.|You're not ready yet.|Tu hê ne amade yî.|لست جاهزًا بعد.
Başarı|Success|Serkeftin|النجاح
Konu bazlı başarı|Results by topic|Serkeftin li gorî mijaran|النجاح حسب الموضوع
Tekrar çalışman gereken konular|Topics to revisit|Mijarên ku divê dubare bikî|مواضيع عليك مراجعتها
Eksik konuya git|Go to a weak topic|Here mijara kêm|اذهب إلى الموضوع الناقص
Kişisel raporun hazır|Your report is ready|Rapora te amade ye|تقريرك الشخصي جاهز
Seviye tespiti sonucu|Level check result|Encama destnîşankirina astê|نتيجة تحديد المستوى
Sıfırdan, sağlam bir temelle başlayacağız.|We'll start from scratch with a solid foundation.|Em ê ji sifirê, bi bingeheke xurt dest pê bikin.|سنبدأ من الصفر بأساس متين.
Konu konu durumun|Your status by topic|Rewşa te mijar bi mijar|وضعك حسب المواضيع
Kısmen|Partly|Qismî|جزئيًا
Sorulmadı|Not asked|Nehat pirsîn|لم يُسأل
Senin için plan|Your plan|Plana te|خطتك
Hızlı geçiş: doğrudan konu sınavı|Fast track: straight to the topic test|Derbasbûna bilez: rasterast azmûna mijarê|مسار سريع: اختبار الموضوع مباشرة
Anlatım + alıştırma (eksiklerini kapat)|Lesson + practice (fill the gaps)|Vegotin + rahênan (kêmasiyan temam bike)|شرح + تمرين (سد النواقص)
Sıfırdan öğren: anlatım → alıştırma → sınav|Learn from scratch: lesson → practice → test|Ji sifirê: vegotin → rahênan → azmûn|من الصفر: شرح ← تمرين ← اختبار
Plana başla|Start the plan|Dest bi planê bike|ابدأ الخطة
Çoktan seçmeli soru|Multiple choice|Pirsa bijarte|اختيار من متعدد
Emin misin?|Are you sure?|Tu bawer î?|هل أنت متأكد؟
Senin ilanın|Your ride|Îlana te|إعلانك
Katıldın|You joined|Tu tev lê bûyî|انضممت
Giden|Going|Yên diçin|المسافرون معًا
Tahmini taksi|Estimated taxi|Taksiya texmînî|أجرة تقريبية
Kişi başı|Per person|Ji bo her kesî|للشخص الواحد
Henüz bir yolculuğun yok|You have no rides yet|Hê rêwîtiyeke te tune|لا رحلات لديك بعد
Şimdilik ilan yok|No rides for now|Niha îlan tune|لا إعلانات حاليًا
Gideceğin saati ekle, aynı saatte gidenler seni bulsun.|Add your departure time so others leaving then can find you.|Saeta xwe zêde bike, yên di heman saetê de diçin te bibînin.|أضف وقت مغادرتك ليجدك من يغادرون في الوقت نفسه.
Giriş yapıp ilk ilanı sen ver, aynı saatte gidenler seni bulsun.|Sign in and post the first ride so others leaving then can find you.|Têkeve û îlana pêşîn tu bide, yên di heman saetê de diçin te bibînin.|سجّل الدخول وانشر أول إعلان ليجدك من يغادرون في الوقت نفسه.
Katılanlar yükleniyor…|Loading riders…|Beşdar tên barkirin…|جارٍ تحميل المنضمين…
Henüz katılan yok. Biri katılınca numarası burada görünür.|Nobody has joined yet. Their number appears here when someone does.|Hê kes tev lê nebûye. Dema yek tev lê bibe hejmara wî li vir xuya dibe.|لم ينضم أحد بعد. سيظهر رقمه هنا عند انضمامه.
Ben de geliyorum|I'm coming too|Ez jî têm|أنا قادم أيضًا
Yer kalmadı|No seats left|Cih nema|لا مقاعد متبقية
İlan sahibinin numarası yükleniyor…|Loading the owner's number…|Hejmara xwediyê îlanê tê barkirin…|جارٍ تحميل رقم صاحب الإعلان…
Yalnızca ilan sahibi görür; buluşma yerini konuşmanız için gerekli.|Only the ride owner sees it, so you can agree where to meet.|Tenê xwediyê îlanê dibîne; ji bo ku hûn li ser cihê hevdîtinê biaxivin.|يراه صاحب الإعلان فقط للاتفاق على مكان اللقاء.
Katılamadın; yer dolmuş olabilir.|Couldn't join. It may be full.|Tu nekarî tev lê bibî; dibe ku cih tije bûbe.|تعذّر الانضمام، ربما امتلأت المقاعد.
Finallere az kaldı|Finals are almost here|Fînal nêzîk in|اقتربت الاختبارات النهائية
Sınav yaklaşıyor|Exams coming up|Îmtîhan nêzîk e|الاختبارات تقترب
Tatildesin|You're on holiday|Tu di betlaneyê de yî|أنت في عطلة
Menü var|Menu available|Menû heye|القائمة متاحة
Menü yakında|Menu coming soon|Menû di nêz de|القائمة قريبًا
Öğle menüsü|Lunch menu|Menûya nîvro|قائمة الغداء
Mola|Break|Navber|استراحة
Dersler|Courses|Ders|المواد
Konular|Topics|Mijar|المواضيع
Profil|Profile|Profîl|الملف الشخصي
Adı değiştir|Change name|Nav biguhere|تغيير الاسم
Yorum yazmak için Google ile giriş yap|Sign in with Google to comment|Ji bo şîroveyê bi Google têkeve|سجّل الدخول عبر Google للتعليق
Herkesten gizlendi|Hidden from everyone|Ji her kesî hat veşartin|مخفي عن الجميع
Yeni adını yaz|Enter your new name|Navê xwe yê nû binivîse|اكتب اسمك الجديد
Yorumlarda görünecek adını seç|Choose the name shown on comments|Navê ku di şîroveyan de xuya dike hilbijêre|اختر الاسم الذي سيظهر في التعليقات
Önceki denemen|Your last attempt|Ceribandina te ya berê|محاولتك السابقة
Denemelerin|Your attempts|Ceribandinên te|محاولاتك
Cevap:|Answer:|Bersiv:|الإجابة:
puan / soru|points / question|xal / pirs|نقطة / سؤال
puan|points|xal|نقاط
Yeniden dene|Try again|Dîsa biceribîne|حاول مجددًا
Sınav provası|Mock exam|Provaya azmûnê|اختبار تجريبي
Karışık deneme|Mixed practice exam|Ceribandina tevlihev|محاولة مختلطة
Provayı başlat|Start mock exam|Provayê dest pê bike|ابدأ الاختبار
Bitir ›|Finish ›|Biqedîne ›|إنهاء ›
Sınavı bitirelim mi?|Finish the exam?|Em azmûnê biqedînin?|هل ننهي الامتحان؟
Çalışmayı bitirelim mi?|Finish studying?|Em xebatê biqedînin?|هل ننهي الدراسة؟
Tüm soruları cevapladın.|You answered every question.|Te bersiva hemû pirsan da.|أجبت عن كل الأسئلة.
hazırlık|readiness|amadekarî|جاهزية
Evet|Yes|Erê|نعم
Dur|Stop|Raweste|توقف
seviye|level|ast|المستوى
yeterlilik|mastery|jêhatîbûn|إتقان
Kilitli|Locked|Girtî|مقفل
Eksik|Weak|Kêm|ناقص
Konu|Topic|Mijar|الموضوع
konu|topics|mijar|مواضيع
Eksiklerin|Your gaps|Kêmasiyên te|نواقصك
Tespitte iyiydin · hızlı geçiş|You did well in the check · fast track|Di testê de baş bûyî · derbasbûna bilez|كنت جيدًا في التحديد · مسار سريع
Seviye tespitinde bu konuyu iyi bildiğin görüldü. İstersen anlatımı atlayıp doğrudan konu sınavına girebilirsin.|The level check showed you know this topic well. You can skip the lesson and go straight to the topic test.|Di testa astê de xuya bû ku tu vê mijarê baş dizanî. Heke bixwazî vegotinê derbas bike û rasterast bikeve azmûna mijarê.|أظهر تحديد المستوى أنك تعرف هذا الموضوع جيدًا. يمكنك تخطي الشرح ودخول اختبار الموضوع مباشرة.
Son konu sınavında hedefe ulaşamadın. Sorun değil: önce konuyu|You didn't reach the target in the last topic test. That's fine: first read the topic|Di azmûna mijarê ya dawî de te negihîşt armancê. Ne pirsgirêk e: pêşî mijarê|لم تبلغ الهدف في اختبار الموضوع الأخير. لا بأس: اقرأ الموضوع أولًا
farklı bir anlatımla|explained differently|bi vegotineke cuda|بشرح مختلف
oku, sonra|, then do|bixwîne, paşê|ثم قم
kolay sorulardan başlayan|a practice round that starts|rahênaneke ku bi pirsên hêsan|بتمرين يبدأ
bir alıştırma yap. Ardından sınav yeniden açılır.|with easy questions. After that the test opens again.|dest pê dike bike. Piştre azmûn dîsa vedibe.|بأسئلة سهلة. بعد ذلك يُفتح الاختبار من جديد.
Doğru bildiğin sorular daha uzun aralıklarla, yanlışlar yakında tekrar gelecek.|Questions you got right return after longer gaps, wrong ones come back soon.|Pirsên rast bi navberên dirêjtir, yên şaş di nêz de vedigerin.|تعود الأسئلة الصحيحة بعد فترات أطول والخاطئة قريبًا.
Sorular arasında geçip işaretleyebilirsin.|You can move between questions and mark them.|Tu dikarî di navbera pirsan de biçî û wan nîşan bikî.|يمكنك التنقل بين الأسئلة وتعليمها.
Geçmek için en az 6/8 doğru ve orta-zor sorulardan en az 3 doğru gerekir.|To pass you need at least 6/8 correct, including at least 3 medium or hard questions.|Ji bo derbasbûnê herî kêm 6/8 rast û ji pirsên navîn-zehmet herî kêm 3 rast pêwîst in.|للنجاح تحتاج إلى 6/8 على الأقل، منها 3 أسئلة متوسطة أو صعبة.
Yanlış ve boş soruların çözümleri|Solutions to wrong and blank questions|Çareseriyên pirsên şaş û vala|حلول الأسئلة الخاطئة والفارغة
Konu sınavında zorlandın; bu konuyu başka bir yoldan öğrenelim|The topic test was hard for you; let's learn it another way|Di azmûna mijarê de zehmetî kişand; em vê mijarê bi rêyeke din hîn bibin|واجهت صعوبة في الاختبار؛ لنتعلم هذا الموضوع بطريقة أخرى
tamamlanan|completed|qediyayî|مكتمل
Harika!|Great!|Pir baş!|رائع!
Kusursuz!|Perfect!|Bêkêmasî!|بلا أخطاء!
Seç|Select|Hilbijêre|اختر
Yaz|Write|Binivîse|اكتب
Çözümü açtın; bu adım puan getirmedi.|You opened the solution, so this step earned no points.|Te çareserî vekir; vê gavê xal neda.|فتحت الحل، لذا لم تحصل هذه الخطوة على نقاط.
Sponsor ol|Become a sponsor|Bibe sponsor|كن راعيًا
Hemen ara|Call now|Niha telefon bike|اتصل الآن
Hesabın bu cihazda|Your account on this device|Hesabê te li ser vê cîhazê|حسابك على هذا الجهاز
Ders programı|Timetable|Bernameya dersan|الجدول الدراسي
Bugün ders yok|No classes today|Îro ders tune|لا دروس اليوم
Bu gün ders yok|No classes on this day|Di vê rojê de ders tune|لا دروس في هذا اليوم
Sıradaki ders|Next class|Dersa bê|الدرس التالي
Şu an derste|In class now|Niha di dersê de|الدرس الحالي
Bu, bugünün son dersi.|This is the last class today.|Ev dersa îro ya dawî ye.|هذا آخر درس اليوم.
sonra başlıyor|until it starts|maye ku dest pê bike|حتى يبدأ
sonra bitiyor|until it ends|maye ku biqede|حتى ينتهي
Dersler bitti|Classes are over|Ders qediyan|انتهت الدروس
yarın|tomorrow|sibê|غدًا
Laboratuvar|Lab|Laboratuvar|مختبر
Yarıyıl arası|Semester break|Navbera nîvsalê|عطلة منتصف العام
Program henüz eklenmedi|Timetable not added yet|Bername hîn nehatiye zêdekirin|لم يُضف الجدول بعد
Bu dönemin programı henüz eklenmedi|This semester's timetable has not been added yet|Bernameya vê demsalê hîn nehatiye zêdekirin|لم يُضف جدول هذا الفصل بعد
Klinik staj dönemi|Clinical rotations|Dema stajê ya klînîkê|فترة التدريب السريري
4–6. sınıfta staj rotasyonları olduğu için haftalık ders programı gösterilmiyor. Takvim ve sınav tarihleri aşağıda.|Years 4–6 follow clinical rotations, so there is no weekly timetable. The calendar and exam dates are below.|Di polên 4–6an de rotasyonên stajê hene, ji ber vê bernameya heftane nayê nîşandan. Salname û dîrokên azmûnan li jêr in.|السنوات 4–6 تدريب سريري، لذلك لا يُعرض جدول أسبوعي. التقويم ومواعيد الامتحانات في الأسفل.
Ders programı yüklenemedi|Could not load the timetable|Bernameya dersan nehat barkirin|تعذّر تحميل الجدول
Tekrar dene|Try again|Dîsa biceribîne|أعد المحاولة
Serbest çalışma günü|Self-study day|Roja xebata serbest|يوم دراسة حرة
Serbest çalışma|Self-study|Xebata serbest|دراسة حرة
Bütün bölümler|All departments|Hemû beş|كل الأقسام
Öğün değeri|Meal totals|Nirxa xwarinê|قيمة الوجبة
GSB Elazığ 2026–2027 listesine göre|Based on the GSB Elazığ 2026–2027 list|Li gorî lîsteya GSB Elazığ 2026–2027|وفق قائمة GSB إيلازيغ 2026–2027
Yanında|Served with|Pê re|مع الوجبة
Ketçap|Ketchup|Ketçap|كاتشب
Mayonez|Mayonnaise|Mayonez|مايونيز
Her gün 10.30’a kadar|Every day until 10:30|Her roj heta 10.30|كل يوم حتى 10:30
Menü yerine bu paketi alıp götürebilirsin.|You can take this pack instead of the menu.|Tu dikarî li şûna menuyê vê pakêtê bibî.|يمكنك أخذ هذه العبوة بدلًا من القائمة.
İnternet bağlantın yok. Bağlanınca tekrar dene.|You are offline. Try again once you are connected.|Înterneta te tune. Dema girêdan hebe dîsa biceribîne.|لا يوجد اتصال بالإنترنت. أعد المحاولة عند الاتصال.
Sunucuya ulaşılamadı, işlemin kaydedilmedi.|Could not reach the server, nothing was saved.|Nehat gihîştin pêşkêşkarê, tişt nehat tomarkirin.|تعذّر الوصول إلى الخادم ولم يُحفظ إجراؤك.
5 yıldız üzerinden puanla|Rate out of 5 stars|Li ser 5 stêrkan binirxîne|قيّم من 5 نجوم
Senin puanın|Your rating|Puana te|تقييمك
Bugün özel gün görünümü açık. Seçtiğin tema yarın uygulanacak.|Today's special-day look is on. Your theme will apply tomorrow.|Îro xuyanga roja taybet vekirî ye. Temaya te dê sibê were sepandin.|مظهر اليوم الخاص مفعّل اليوم. ستُطبّق سمتك غدًا.
Avatarın|Your avatar|Avatara te|صورتك الرمزية
Henüz seçilmedi|Not chosen yet|Hîn nehatiye hilbijartin|لم تُختر بعد
Değiştir|Change|Biguherîne|تغيير
Avatar seç|Choose avatar|Avatarê hilbijêre|اختر صورة رمزية
Avatarsız devam et|Continue without avatar|Bê avatar bidomîne|المتابعة بلا صورة
Bu avatarı kullan|Use this avatar|Vî avatarî bi kar bîne|استخدم هذه الصورة
Avatar grubu|Avatar group|Koma avataran|مجموعة الصور
E-posta adresi kopyalandı|Email address copied|Navnîşana e-nameyê hat kopîkirin|نُسخ عنوان البريد
Menüler|Menus|Menû|القوائم
Profil ve bilgiler|Profile and data|Profîl û agahî|الملف والبيانات
Bir hata mı gördün, bir önerin mi var? Yaz, gelen her mesajı okuyoruz.|Spotted a mistake or have a suggestion? Write to us, we read every message.|Te şaşiyek dît an pêşniyareke te heye? Binivîse, em her peyamê dixwînin.|لاحظت خطأ أو لديك اقتراح؟ اكتب لنا، نقرأ كل رسالة.
E-posta adresimiz|Our email|E-nameya me|بريدنا الإلكتروني
Hangi sayfada olduğunu yazman ve ekran görüntüsü eklemen yeterli.|Just tell us which page it is on and add a screenshot.|Bes e ku tu rûpelê binivîsî û wêneyê ekranê lê zêde bikî.|يكفي أن تذكر الصفحة وترفق لقطة شاشة.
Görmek istediğin özellik ya da iyileştirme fikrini paylaş.|Share a feature you would like or an idea for improvement.|Taybetmendiyek an ramaneke baştirkirinê parve bike.|شاركنا ميزة ترغب بها أو فكرة للتحسين.
Ders notu paylaş|Share lecture notes|Nîşeyên dersê parve bike|شارك ملاحظات درس
Sitede olmayan bir dersin notunu gönder.|Send notes for a course we don't have yet.|Nîşeyên derseke ku li malperê tune bişîne.|أرسل ملاحظات مادة غير موجودة في الموقع.
İşletmeni öğrencilere tanıt.|Introduce your business to students.|Karsaziya xwe bi xwendekaran bide nasîn.|عرّف الطلاب بعملك.
Yorum ya da ilanınla ilgili silme ve düzeltme isteği.|Requests to delete or correct your comment or ride post.|Daxwaza jêbirin an rastkirina şîrove yan îlana te.|طلب حذف أو تصحيح تعليقك أو إعلانك.
Uygunsuz bir yorumu altındaki “Bildir” düğmesiyle iletebilirsin. KampüsCepte, Fırat Üniversitesi'nin veya KYK'nın resmî sitesi değildir.|You can flag an inappropriate comment with the “Report” button under it. KampüsCepte is not an official site of Fırat University or KYK.|Tu dikarî şîroveyeke neguncav bi bişkoka “Ragihîne” ya li binê wê ragihînî. KampüsCepte ne malpera fermî ya Zanîngeha Firatê an KYK ye.|يمكنك الإبلاغ عن تعليق غير لائق بزر «إبلاغ» أسفله. KampüsCepte ليس موقعًا رسميًا لجامعة الفرات أو KYK.
Bilgi sayfaları|Information pages|Rûpelên agahiyê|صفحات المعلومات
Kampüs hayatını tek yerde topluyoruz|Campus life, all in one place|Em jiyana kampusê li yek cihî dicivînin|نجمع الحياة الجامعية في مكان واحد
Kopyalanamadı, adrese basılı tutup kopyalayabilirsin|Could not copy, press and hold the address to copy it|Nehat kopîkirin, navnîşanê dirêj bitikîne û kopî bike|تعذّر النسخ، اضغط مطولًا على العنوان لنسخه
Aramana uyan sonuç yok|Nothing matches your search|Tiştek li gorî lêgerîna te tune|لا نتائج مطابقة لبحثك
Tekrar edilecek konular|Topics to review|Mijarên ku divê bên dubarekirin|مواضيع للمراجعة
Yanlış yaptığın soruların konuları. Birine dokununca sorusu ve çözümü açılır.|Topics of the questions you got wrong. Tap one to open its question and solution.|Mijarên pirsên ku te şaş kirine. Li yekê bitikîne, pirs û çareserî vedibe.|مواضيع الأسئلة التي أخطأت فيها. المس أحدها لفتح السؤال وحلّه.
Bu, başka bir sorunun cevabı|This is the answer to another question|Ev bersiva pirseke din e|هذه إجابة سؤال آخر
Doğru cevap verdin|Correct|Te rast bersiv da|إجابة صحيحة
Cevabın yanlış|Wrong answer|Bersiva te şaş e|إجابتك خاطئة
Boş bıraktın|Left blank|Te vala hişt|تركتها فارغة
Nedeni|Why|Sedem|السبب
Cevap gösterildi|Answer shown|Bersiv hat nîşandan|عُرضت الإجابة
Oyunlar|Games|Lîstik|الألعاب
6 oyun, internetin yokken de çalışır|6 games that also work offline|6 lîstik, bê înternet jî dixebitin|6 ألعاب تعمل دون إنترنت أيضًا
Ders arasında birkaç dakikalık mola. İnternetin yokken de oynanır, reklam yok.|A few minutes' break between classes. Works offline, no ads.|Di navbera dersan de çend deqe bêhnvedan. Bê înternet jî tê lîstin, reklam tune.|استراحة لبضع دقائق بين الدروس. تعمل دون إنترنت وبلا إعلانات.
Oyna|Play|Bilîze|العب
Elmas Yılan|Diamond Snake|Marê Elmasê|أفعى الألماس
Yılan|Snake|Mar|الأفعى
Hafıza Kartları|Memory Cards|Kartên Bîrê|بطاقات الذاكرة
Kelime Avı|Word Search|Nêçîra Peyvan|البحث عن الكلمات
Refleks Testi|Reflex Test|Testa Refleksê|اختبار رد الفعل
Bilgi Yarışması|Quiz|Pêşbaziya Zanînê|مسابقة المعلومات
Sayıları birleştir, 2048’e ulaş.|Merge the numbers and reach 2048.|Hejmaran bike yek, bigihîje 2048ê.|ادمج الأرقام لتصل إلى 2048.
Kampüs yemeklerini topla, büyü.|Collect campus food and grow.|Xwarinên kampusê berhev bike, mezin bibe.|اجمع أطعمة الجامعة واكبر.
Aynı yemekleri eşleştir.|Match the same dishes.|Xwarinên wek hev bibîne.|طابق الأطباق المتشابهة.
Harflerin arasındaki kelimeleri bul.|Find the words among the letters.|Peyvên di nav tîpan de bibîne.|اعثر على الكلمات بين الحروف.
Yeşili gör, hemen dokun.|See green, tap at once.|Kesk bibîne, yekser destê xwe lê bide.|عند ظهور الأخضر المس فورًا.
10 soru, altı konu.|10 questions, six topics.|10 pirs, şeş mijar.|10 أسئلة وستة مواضيع.
Henüz oynamadın|Not played yet|Te hîn nelîstiye|لم تلعب بعد
Rekorun|Your best|Rekora te|رقمك القياسي
Rekor|Best|Rekor|الرقم القياسي
Önceki rekorun|Previous best|Rekora te ya berê|رقمك السابق
Oynadığın|Played|Te lîstiye|مرات اللعب
Senin tablon|Your scores|Tabloya te|جدولك
Puanların yalnızca bu cihazda saklanır.|Your scores are kept only on this device.|Puanên te tenê di vê cîhazê de têne parastin.|تُحفظ نقاطك على هذا الجهاز فقط.
Duraklatıldı|Paused|Hat rawestandin|متوقف مؤقتًا
Çıkmak istiyor musun?|Do you want to quit?|Tu dixwazî derkevî?|هل تريد الخروج؟
Oyundan çık|Quit game|Ji lîstikê derkeve|الخروج من اللعبة
Müzik açık|Music on|Muzîk vekirî|الموسيقى مفعّلة
Müzik kapalı|Music off|Muzîk girtî|الموسيقى مغلقة
Efekt açık|Effects on|Efekt vekirî|المؤثرات مفعّلة
Efekt kapalı|Effects off|Efekt girtî|المؤثرات مغلقة
Ses açık|Sound on|Deng vekirî|الصوت مفعّل
Ses kapalı|Sound off|Deng girtî|الصوت مغلق
Kaldığın yerden sürdür|Resume your game|Ji cihê ku te hiştî bidomîne|تابع لعبتك
Yeni oyun|New game|Lîstika nû|لعبة جديدة
Yeni rekor!|New best!|Rekora nû!|رقم قياسي جديد!
Oyun bitti|Game over|Lîstik qediya|انتهت اللعبة
Tekrar oyna|Play again|Dîsa bilîze|العب مجددًا
Seviye değiştir|Change level|Astê biguherîne|تغيير المستوى
Oyun ekranı|Game screen|Ekrana lîstikê|شاشة اللعبة
Son oyunların|Your last games|Lîstikên te yên dawî|ألعابك الأخيرة
Seviye|Level|Ast|المستوى
Kolay|Easy|Hêsan|سهل
Orta|Medium|Navîn|متوسط
Zor|Hard|Zehmet|صعب
Yavaş|Slow|Hêdî|بطيء
Normal|Normal|Asayî|عادي
Hızlı|Fast|Bilez|سريع
Puan|Score|Puan|النقاط
Hamle|Moves|Gav|الحركات
Boy|Length|Dirêjî|الطول
Eş|Pairs|Cot|الأزواج
Yemek|Food|Xwarin|الطعام
Kelime|Words|Peyv|الكلمات
Tur|Round|Tur|الجولة
Soru|Question|Pirs|السؤال
Süre doldu|Time's up|Dem qediya|انتهى الوقت
Kaydır, aynı sayılar birleşsin.|Swipe to merge equal numbers.|Bişemitîne, hejmarên wek hev dibin yek.|اسحب لدمج الأرقام المتساوية.
2048’e ulaş, durma devam et.|Reach 2048, then keep going.|Bigihîje 2048ê û bidomîne.|صل إلى 2048 ثم واصل.
Üç kez hamleni geri alabilirsin.|You can undo three times.|Tu dikarî sê caran gava xwe vegerînî.|يمكنك التراجع ثلاث مرات.
Geri al|Undo|Vegerîne|تراجع
Hamle kalmadı|No moves left|Gav nema|لا حركات متبقية
En büyük taş|Largest tile|Kevirê herî mezin|أكبر قطعة
2048 yaptın! Devam edebilirsin.|You made 2048! You can keep playing.|Te 2048 çêkir! Tu dikarî bidomînî.|حققت 2048! يمكنك المتابعة.
Kaydırarak ya da tuşlarla yön ver.|Steer by swiping or with the buttons.|Bi şemitandinê an bi bişkokan bi rê ve bibe.|وجّه بالسحب أو بالأزرار.
Yemekleri topla; her lokmada hızlanırsın.|Collect the food; you speed up with every bite.|Xwarinan berhev bike; bi her parîyê bileztir dibî.|اجمع الطعام، وتزداد سرعتك مع كل لقمة.
Baklava kısa süre kalır, beş kat puan verir.|Baklava stays briefly and gives five times the points.|Baqlawe demeke kurt dimîne û pênc qat puan dide.|البقلاوة تبقى قليلًا وتمنح خمسة أضعاف النقاط.
Yukarı|Up|Jor|أعلى
Aşağı|Down|Jêr|أسفل
Sol|Left|Çep|يسار
Sağ|Right|Rast|يمين
Çarptın|You crashed|Te lê xist|اصطدمت
İki kart çevir, aynı yemeği bul.|Flip two cards and find the same dish.|Du kartan bizivirîne, heman xwarinê bibîne.|اقلب بطاقتين واعثر على الطبق نفسه.
Az hamle ve kısa süre daha çok puan getirir.|Fewer moves and less time mean more points.|Gavên kêm û dema kurt zêdetir puan didin.|حركات أقل ووقت أقصر يعنيان نقاطًا أكثر.
Hepsini buldun|You found them all|Te hemû dîtin|وجدتها كلها
Kelimenin üstünde parmağını sürükle.|Drag your finger over the word.|Tiliya xwe li ser peyvê bikişîne.|مرّر إصبعك فوق الكلمة.
Kolayda düz, ortada çapraz, zorda ters yönler de var.|Easy is straight, medium adds diagonals, hard adds reversed words.|Hêsan rast e, navîn xaçerê, zehmet berevajî jî heye.|السهل مستقيم، والمتوسط يضيف القطري، والصعب يضيف المعكوس.
Çabuk bitirirsen süre puanı alırsın.|Finish quickly to earn time points.|Ger zû biqedînî puanên demê digirî.|أنهِ بسرعة لتحصل على نقاط الوقت.
İpucu|Hint|Îpûcû|تلميح
Bütün kelimeleri buldun|You found every word|Te hemû peyv dîtin|وجدت كل الكلمات
Süre puanı|Time points|Puana demê|نقاط الوقت
Kelimeler yüklenemedi. İnternete bir kez bağlanıp yeniden dene.|Could not load the words. Connect to the internet once and try again.|Peyv nehatin barkirin. Carekê bi înternetê ve girê bide û dîsa biceribîne.|تعذّر تحميل الكلمات. اتصل بالإنترنت مرة وأعد المحاولة.
Ekran yeşile dönünce hemen dokun.|Tap as soon as the screen turns green.|Dema ekran kesk bibe yekser destê xwe lê bide.|المس فور تحول الشاشة إلى الأخضر.
Erken dokunursan o tur yeniden başlar.|If you tap early, the round restarts.|Ger zû destê xwe lê bidî, ew tur ji nû ve dest pê dike.|إذا لمست مبكرًا تُعاد الجولة.
Beş turun ortalaması puanındır.|Your score is the average of five rounds.|Navîniya pênc turan puana te ye.|نتيجتك هي متوسط خمس جولات.
Bekle|Wait|Li bendê be|انتظر
Yeşil olunca dokun|Tap when it turns green|Dema kesk bibe destê xwe lê bide|المس عند ظهور الأخضر
Dokun!|Tap!|Lê bide!|المس!
Erken bastın|Too early|Te zû lê da|مبكر جدًا
Yeniden denemek için dokun|Tap to try again|Ji bo dîsa ceribandinê lê bide|المس للمحاولة مجددًا
Sıradaki tur için dokun|Tap for the next round|Ji bo tura din lê bide|المس للجولة التالية
Şimşek gibisin|Lightning fast|Tu wek birûskê yî|سريع كالبرق
Hızlısın|You're fast|Tu bilez î|أنت سريع
Biraz uykulusun|A bit sleepy|Hinekî xewa te tê|تبدو نعسانًا قليلًا
En hızlı|Fastest|Herî bilez|الأسرع
Erken basış|Early taps|Lêdana zû|لمسات مبكرة
10 soru, her soru için 20 saniye.|10 questions, 20 seconds each.|10 pirs, ji bo her pirsê 20 çirke.|10 أسئلة، 20 ثانية لكل سؤال.
Hızlı cevap ve art arda doğru daha çok puan getirir.|Fast answers and streaks earn more points.|Bersiva bilez û rastên li pey hev zêdetir puan didin.|الإجابات السريعة والمتتالية تمنح نقاطًا أكثر.
Yarı yarıya hakkın bir turda bir kez geçerli.|You can use 50:50 once per round.|Mafê te yê nîvî-nîvî di turê de carekê ye.|يمكنك استخدام حذف إجابتين مرة في الجولة.
Yarı yarıya|50:50|Nîvî-nîvî|حذف إجابتين
Karışık|Mixed|Tevlihev|متنوع
Genel kültür|General knowledge|Zanîna giştî|ثقافة عامة
Bilim|Science|Zanist|علوم
Tarih@oyun|History|Dîrok|تاريخ
Teknoloji|Technology|Teknolojî|تكنولوجيا
Sıradaki soru|Next question|Pirsa din|السؤال التالي
Kusursuz tur|Perfect round|Tura bêkêmasî|جولة مثالية
Bir tur daha dene|Try another round|Tureke din biceribîne|جرّب جولة أخرى
Sorular yüklenemedi. İnternete bir kez bağlanıp yeniden dene.|Could not load the questions. Connect to the internet once and try again.|Pirs nehatin barkirin. Carekê bi înternetê ve girê bide û dîsa biceribîne.|تعذّر تحميل الأسئلة. اتصل بالإنترنت مرة وأعد المحاولة.
Kopyalanamadı|Could not copy|Nehat kopîkirin|تعذّر النسخ
En iyi 10|Top 10|10 yên herî baş|أفضل 10
Rekor tablosu|Leaderboard|Tabloya rekoran|لوحة الأرقام القياسية
Oyun seç|Choose a game|Lîstikekê hilbijêre|اختر لعبة
Yer boş|Open spot|Cih vala ye|مكان شاغر
İlk sırayı sen al|Take first place|Cihê yekem tu bigire|كن الأول
Bu oyunda henüz kimse tabloda değil.|Nobody is on the board for this game yet.|Di vê lîstikê de hîn kes ne di tabloyê de ye.|لا أحد في لوحة هذه اللعبة بعد.
Tabloya girmek için giriş yap|Sign in to join the leaderboard|Ji bo ketina tabloyê têkeve|سجّل الدخول لتظهر في اللوحة
Bu oyunda henüz tabloda değilsin|You're not on the board for this game yet|Di vê lîstikê de tu hîn ne di tabloyê de yî|لست في لوحة هذه اللعبة بعد
Sıran|Your rank|Rêza te|ترتيبك
Puanın|Your score|Puana te|نقاطك
Zirvedesin|You're at the top|Tu li lûtkeyê yî|أنت في القمة
İlk 10’dasın|You're in the top 10|Tu di nav 10ên pêşîn de yî|أنت ضمن أول 10
Tablo internet gelince görünür.|The leaderboard appears when you're online.|Tablo dema înternet hebe xuya dibe.|تظهر اللوحة عند الاتصال بالإنترنت.
Tabloya şu an ulaşılamıyor.|The leaderboard can't be reached right now.|Niha gihîştina tabloyê çênabe.|لا يمكن الوصول إلى اللوحة الآن.
Bu tarayıcı Google girişine izin vermiyor. Sayfayı Chrome veya Safari'de aç.|This browser doesn't allow Google sign-in. Open the page in Chrome or Safari.|Ev gerok destûrê nade têketina Google. Rûpelê di Chrome an Safariyê de veke.|هذا المتصفح لا يسمح بتسجيل الدخول عبر Google. افتح الصفحة في Chrome أو Safari.
Giriş yapılamadı, yeniden dene.|Couldn't sign in, try again.|Têketin çênebû, dîsa biceribîne.|تعذّر تسجيل الدخول، أعد المحاولة.
Bu oyun bağlantı kurulmadan başladı, tabloya yazılmadı.|This game started before a connection was made, so it wasn't added to the board.|Ev lîstik berî girêdanê dest pê kir, li tabloyê nehat nivîsandin.|بدأت هذه اللعبة قبل الاتصال، فلم تُسجَّل في اللوحة.
İnternet yok. Puanın yalnızca bu cihazda duruyor.|No internet. Your score is kept only on this device.|Înternet tune. Puana te tenê di vê cîhazê de ye.|لا يوجد إنترنت. نقاطك محفوظة على هذا الجهاز فقط.
İnternet gelince puanın tabloya gönderilecek.|Your score will be sent when you're back online.|Dema înternet hat puana te dê were şandin.|ستُرسل نقاطك عند عودة الإنترنت.
Sıran hesaplanıyor|Working out your rank|Rêza te tê hesabkirin|جارٍ حساب ترتيبك
Skorunu kaydetmek için giriş yap|Sign in to save your score|Ji bo tomarkirina puana xwe têkeve|سجّل الدخول لحفظ نتيجتك
Puanın gönderilemedi, sonra yeniden denenecek.|Your score couldn't be sent; it will be retried later.|Puana te nehat şandin, paşê dê dîsa were ceribandin.|تعذّر إرسال نقاطك، وستُعاد المحاولة لاحقًا.
Bu hesap tabloya yazamıyor.|This account can't post to the board.|Ev hesab nikare li tabloyê binivîse.|لا يمكن لهذا الحساب الظهور في اللوحة.
Bu oyun doğrulanamadı, tabloya yazılmadı.|This game couldn't be verified, so it wasn't added.|Ev lîstik nehat piştrastkirin, li tabloyê nehat nivîsandin.|تعذّر التحقق من هذه اللعبة، فلم تُسجَّل.
Tabloda görünecek adını yaz|Enter the name to show on the board|Navê ku dê di tabloyê de xuya bibe binivîse|اكتب الاسم الذي سيظهر في اللوحة
2–24 karakter, uygun bir ad yaz.|Enter a suitable name of 2–24 characters.|Navekî guncaw ê 2–24 tîpan binivîse.|اكتب اسمًا مناسبًا من 2 إلى 24 حرفًا.
Bu ad alınmış, başka bir ad dene.|That name is taken, try another.|Ev nav hatiye girtin, navekî din biceribîne.|هذا الاسم مستخدم، جرّب اسمًا آخر.
Zirve senin!|You're number one!|Lûtke ya te ye!|القمة لك!
İlk 10’dasın!|You're in the top 10!|Tu di nav 10ên pêşîn de yî!|أنت ضمن أول 10!
Sıran yükseldi|You moved up|Rêza te bilind bû|تقدّم ترتيبك
Puanın yükseldi|Your score went up|Puana te zêde bû|ارتفعت نقاطك
Tablodaki yerin|Your place on the board|Cihê te di tabloyê de|موقعك في اللوحة
Tabloya girdin|You're on the board|Tu ketî tabloyê|دخلت اللوحة
Bu liste yalnızca bu cihazdaki oyunlarını gösterir.|This list shows only your games on this device.|Ev lîste tenê lîstikên te yên di vê cîhazê de nîşan dide.|تعرض هذه القائمة ألعابك على هذا الجهاز فقط.
Oyunların rekor tablosundaki adın ve puanların|Your name and scores on the games leaderboard|Nav û puanên te yên di tabloya rekorên lîstikan de|اسمك ونقاطك في لوحة الألعاب
Oyunların rekor tablosuna girmek için Google ile giriş yapman gerekir. Tabloda yalnızca seçtiğin ad, avatarın ve en iyi puanın herkese açık görünür; e-posta adresin gösterilmez. Yol arkadaşı sayfasının altındaki “Hesabımı ve bilgilerimi sil” ile hesabını sildiğinde adın ve puanların da silinir.|To join the games leaderboard you need to sign in with Google. Only the name you choose, your avatar and your best score are public; your e-mail address is not shown. When you delete your account with “Delete my account and data” at the bottom of the Ride buddy page, your name and scores are deleted too.|Ji bo ketina tabloya rekorên lîstikan divê tu bi Google têkevî. Di tabloyê de tenê navê ku te hilbijartî, avatara te û puana te ya herî baş ji her kesî re xuya dibe; e-nameya te nayê nîşandan. Dema tu bi “Hesab û agahiyên min jê bibe” ya li binê rûpela Hevalê rê hesabê xwe jê bibî, nav û puanên te jî tên jêbirin.|لدخول لوحة الألعاب عليك تسجيل الدخول عبر Google. يظهر للجميع الاسم الذي تختاره وصورتك الرمزية وأفضل نتيجة لك فقط، ولا يُعرض بريدك الإلكتروني. عند حذف حسابك عبر “احذف حسابي وبياناتي” أسفل صفحة رفيق الطريق، يُحذف اسمك ونقاطك أيضًا.
8 oyun, çoğu internetin yokken de çalışır|8 games, most of them work offline too|8 lîstik, piraniya wan bê înternet jî dixebitin|8 ألعاب، معظمها يعمل دون إنترنت
Kolaydan uzmana dört seviye.|Four levels, from easy to expert.|Çar ast, ji hêsan heta pispor.|أربعة مستويات من السهل إلى الخبير.
Uzman|Expert|Pispor|خبير
Her satır, sütun ve kutuda 1’den 9’a her rakam bir kez.|Every row, column and box holds each digit from 1 to 9 once.|Di her rêz, stûn û qutiyê de her hejmar ji 1 heta 9 carekê ye.|في كل صف وعمود ومربع يظهر كل رقم من 1 إلى 9 مرة واحدة.
Emin değilsen not al, takılırsan ipucu iste.|Not sure? Take notes. Stuck? Ask for a hint.|Ne piştrast î? Not bigire. Asê mayî? Serişteyê bixwaze.|لست متأكدًا؟ دوّن ملاحظة. علقت؟ اطلب تلميحًا.
Az hata, az ipucu ve kısa süre daha çok puan getirir.|Fewer mistakes, fewer hints and less time earn more points.|Kêm xeletî, kêm serişte û dema kurt bêtir puan tîne.|أخطاء أقل وتلميحات أقل ووقت أقصر تعني نقاطًا أكثر.
Hata|Mistakes|Xeletî|الأخطاء
Hatalar|Mistakes|Xeletî|الأخطاء
Tahta doldu ama bir yerde hata var|The board is full but there's a mistake somewhere|Tablo tije bû lê li derekê xeletiyek heye|امتلأت اللوحة لكن يوجد خطأ في مكان ما
Bulmacayı çözdün|You solved the puzzle|Te bulmaca çareser kir|حللت اللغز
Önce bir kutu seç|Pick a cell first|Pêşî qutiyekê hilbijêre|اختر خانة أولًا
Yalancılar Kahvesi|Liars' Coffeehouse|Qehwexaneya Derewînan|مقهى الكذّابين
4 kişilik|4 players|4 kesî|4 لاعبين
Kampüs Koşusu|Campus Run|Beza Kampusê|سباق الحرم
Zıpla, kay, servisin üstüne çık. Üç şeritte bitmeyen koşu.|Jump, slide, get on top of the shuttle. An endless three-lane run.|Bazde, bişemite, derkeve ser servîsê. Beza bêdawî li sê rêyan.|اقفز وانزلق واصعد فوق الحافلة. جري لا ينتهي في ثلاثة مسارات.
Kampüs açılıyor|Opening the campus|Kampus vedibe|يُفتح الحرم
Kaydır: sola, sağa, yukarı zıpla, aşağı kay.|Swipe left or right, up to jump, down to slide.|Bişemitîne: çep, rast, jor bazde, jêr bişemite.|اسحب يسارًا أو يمينًا، للأعلى للقفز وللأسفل للانزلاق.
Yıldızları topla, rampadan servisin üstüne çık.|Collect stars and take the ramp onto the shuttle.|Stêrkan bicivîne, ji rampayê derkeve ser servîsê.|اجمع النجوم واصعد عبر المنحدر فوق الحافلة.
Yandan bir kez çarpabilirsin; ikincisinde koşu biter.|You can bump the side once; the second time ends the run.|Tu dikarî carekê ji alî ve lê bikevî; cara duyem bez diqede.|يمكنك الاصطدام جانبيًا مرة واحدة، وفي الثانية ينتهي السباق.
Şerit değiştirmek için sola ya da sağa kaydır|Swipe left or right to change lanes|Ji bo guhertina rêyê çep an rast bişemitîne|اسحب يسارًا أو يمينًا لتغيير المسار
Alçak engelde yukarı kaydır|Swipe up at low obstacles|Li astengiya nizm ber bi jor bişemitîne|اسحب للأعلى عند الحاجز المنخفض
Asılı pankartta aşağı kaydır|Swipe down under banners|Li binê pankartê ber bi jêr bişemitîne|اسحب للأسفل تحت اللافتة
Mıknatıs|Magnet|Miknatîs|مغناطيس
2 kat puan|Double points|Puana ducarî|نقاط مضاعفة
Kalkan|Shield|Mertal|درع
Yıldız|Stars|Stêrk|النجوم
Mesafe|Distance|Mesafe|المسافة
Koşu bitti|Run over|Bez qediya|انتهى السباق
3 boyutlu sahne açılamadı. Bağlantını kontrol edip yeniden dene.|The 3D scene couldn't open. Check your connection and try again.|Dîmena 3D venebû. Girêdana xwe kontrol bike û dîsa biceribîne.|تعذر فتح المشهد ثلاثي الأبعاد. تحقق من اتصالك وحاول مجددًا.
Bu cihaz 3 boyutlu görüntüyü açamadı. Diğer uygulamaları kapat ya da tarayıcını güncelle, sonra tekrar dene.|This device couldn't start 3D graphics. Close other apps or update your browser, then try again.|Vê cîhazê nekarî dîmena 3D veke. Sepanên din bigire an geroka xwe nû bike, paşê dîsa biceribîne.|تعذر على هذا الجهاز تشغيل الرسوم ثلاثية الأبعاد. أغلق التطبيقات الأخرى أو حدّث المتصفح ثم أعد المحاولة.
Oyunun dosyaları inemedi. İnternetini kontrol et, sonra tekrar dene.|The game files couldn't download. Check your internet, then try again.|Pelên lîstikê nehatin daxistin. Înternetê xwe kontrol bike, paşê dîsa biceribîne.|تعذر تنزيل ملفات اللعبة. تحقق من اتصالك بالإنترنت ثم أعد المحاولة.
Sahne kurulurken bir hata oldu. Tekrar dene, düzelmezse Ayarlar'dan grafiği Düşük yap.|Something went wrong while building the scene. Try again; if it keeps happening, set Graphics to Low in Settings.|Dema avakirina dîmenê çewtiyek çêbû. Dîsa biceribîne; ger rast nebe, ji Mîhengan grafîkê bike Nizm.|حدث خطأ أثناء إعداد المشهد. أعد المحاولة، وإن استمر الخطأ فاجعل الرسوم منخفضة من الإعدادات.
Karakterini seç|Choose your character|Karakterê xwe hilbijêre|اختر شخصيتك
Erkekler|Men|Mêr|رجال
Kadınlar|Women|Jin|نساء
Kadın ya da erkek|Women or men|Jin an mêr|نساء أو رجال
Sevdiği|Loves|Hez dike|يحب
Korktuğu|Fears|Ditirse|يخاف
Huyu|Habit|Xûy|عادته
Bu karakterle oyna|Play as this character|Bi vî karakterî bilîze|العب بهذه الشخصية
Önceki karakter|Previous character|Karakterê berê|الشخصية السابقة
Sonraki karakter|Next character|Karakterê din|الشخصية التالية
Tahtı sandalyeden kral|A king with a chair for a throne|Şahê ku textê wî kursî ye|ملك عرشه كرسي
Ormandan kahveye taşındığından beri kral olduğunu anlatıyor, dinleyen de inanan da kendisi. Yelesine her sabah yarım saat fön çeker. Bağırınca camlar titrer, kablo keserken kendi eli.|He moved from the forest to the café and has been announcing he is king ever since, to an audience of one: himself. He blow-dries his mane for half an hour every morning. When he shouts the windows shake; when he cuts a wire, his own hand does.|Ji daristanê hatiye qehwexaneyê û ji wê rojê ve dibêje ez şah im; tenê ew bi xwe bawer dike. Her sibe nîv saetê porê xwe ziwa dike. Dema diqîre cam dilerizin, dema kabloyê dibire destê wî dilerize.|انتقل من الغابة إلى المقهى ومنذ ذلك اليوم يعلن أنه الملك، ولا يصدقه إلا هو. يجفف لبدته نصف ساعة كل صباح. إذا صرخ اهتز الزجاج، وإذا قطع سلكًا اهتزت يده.
Alkış ve ıhlamur|Applause and linden tea|Li çepikan xistin û çaya îhlamurê|التصفيق وشاي الزيزفون
Rüzgârlı havada yelesinin bozulmasından|Wind ruining his mane|Ji bayê ku porê wî xera bike|من ريح تفسد لبدته
Fermanla konuşur|Speaks in royal decrees|Bi fermanan diaxive|يتكلم بالمراسيم
Kahvenin en süslüsü|The best dressed in the café|Ya herî xemilandî ya qehwexaneyê|أكثر من في المقهى أناقة
Masaya oturmadan önce aynaya, kart atmadan önce ojesine bakar. Herkese canım der, kimseye inanmaz. Dokuz canından kaçının kaldığını soranlara gülümser.|She checks the mirror before sitting down and her nails before playing a card. She calls everyone darling and believes no one. Ask how many of her nine lives are left and she just smiles.|Berî ku rûne li neynikê, berî ku kartê bavêje li neynûkên xwe dinêre. Ji herkesî re dibêje canim, bi kesî bawer nake. Dema dipirsin ji neh canên wê çend mane, tenê dikene.|تنظر إلى المرآة قبل أن تجلس وإلى أظافرها قبل أن ترمي ورقة. تنادي الجميع يا عزيزي ولا تصدق أحدًا. وإن سألتها كم بقي من أرواحها التسع ابتسمت.
Balık ve iltifat|Fish and compliments|Masî û pesindan|السمك والمديح
Yeni sürülmüş ojesinin bozulmasından|Smudging fresh nail polish|Ji xerabûna ojeya nû|من تلف طلاء أظافرها الجديد
Kabloyu bile elbisesine göre seçer|Picks even the wire to match her dress|Kabloyê jî li gorî kincê xwe hildibijêre|تختار حتى السلك بما يناسب فستانها
Her şeyi satan esnaf|The shopkeeper who sells everything|Dikandarê ku her tiştî difiroşe|تاجر يبيع كل شيء
Üç kere battı, dördüncü dükkânını açtı. Halı da satar köprü de, yeter ki müşteri soru sormasın. Veresiye defteri, yalanlarından bile kalındır.|He went bankrupt three times and opened a fourth shop. He sells rugs and bridges alike, as long as the customer asks no questions. His credit book is even thicker than his lies.|Sê caran îflas kir, dikana çaremîn vekir. Xalîçeyê jî difiroşe pirê jî, bes bila mişterî nepirse. Deftera wî ya deynan ji derewên wî jî stûrtir e.|أفلس ثلاث مرات وفتح دكانه الرابع. يبيع السجاد والجسور معًا، بشرط ألا يسأل الزبون. ودفتر ديونه أسمك حتى من أكاذيبه.
Pazarlık ve saf müşteri|Haggling and trusting customers|Bazar û mişteriyê saf|المساومة والزبون الطيب
İade isteyenden|Anyone asking for a refund|Ji kesê ku dixwaze vegerîne|ممن يطلب إرجاع البضاعة
Her lafa fiyat biçer|Puts a price on every word|Ji her gotinê re buhayekî dibêje|يضع سعرًا لكل كلمة
Masanın ağır abisi|The table's gentle heavyweight|Kekê giran ê maseyê|الأخ الثقيل على الطاولة
Yılın beş ayı uyur, kalanında acıkır. Az konuşur, yavaş konuşur, ama burnu yalanı kapıdan alır. Kızınca gözünü kapatıp bal düşünür.|He sleeps five months a year and is hungry for the rest. He speaks little and slowly, but his nose catches a lie at the door. When angry, he closes his eyes and thinks of honey.|Salê pênc mehan radizê, yên mayî birçî ye. Kêm diaxive, hêdî diaxive, lê pozê wî derewê ji derî digire. Dema hêrs dibe çavên xwe digire û hingiv difikire.|ينام خمسة أشهر في السنة ويجوع في الباقي. يتكلم قليلًا وببطء، لكن أنفه يلتقط الكذبة من الباب. وإذا غضب أغمض عينيه وفكر في العسل.
Bal, sonra yine bal|Honey, then more honey|Hingiv, paşê dîsa hingiv|العسل ثم العسل
Aç karnına uyumaktan|Going to sleep hungry|Ji razana bi zikê birçî|من النوم جائعًا
Cebinde hep yiyecek taşır|Always keeps food in his pocket|Her tim di berîka xwe de xwarinê digire|يحمل الطعام دائمًا في جيبه
Karizmasını bozmayan yalnız kurt|The lone wolf who never loses his cool|Gurê tenê yê ku karîzmaya xwe xera nake|الذئب الوحيد الذي لا يفقد هيبته
Sürüden ayrıldı, karizmasından ayrılmadı. Sözü kısa, çayı demli sever. Hiç korkmadığını söyler; o zaman patileri niye ıslak, sormayın.|He left the pack but kept the cool. He likes his words short and his tea strong. He says he is never afraid, so do not ask why his paws are wet.|Ji kerî veqetiya, ji karîzmaya xwe veneqetiya. Gotina kin û çaya tarî hez dike. Dibêje ez qet natirsim; nepirsin çima lepên wî şil in.|ترك القطيع ولم يترك هيبته. يحب الكلام القصير والشاي الثقيل. يقول إنه لا يخاف أبدًا، فلا تسألوا لماذا كفاه مبتلتان.
Dolunay ve demli çay|A full moon and strong tea|Heyva çardeşevî û çaya tarî|البدر والشاي الثقيل
Birinin ona tatlı demesinden|Being called sweet|Ji kesê ku jê re bibêje şîrîn|من أن يقول له أحد إنه لطيف
Herkesin yalanını koklar|Sniffs out everyone's lies|Derewa herkesî bêhn dike|يشم كذب الجميع
Masanın neşesi|The joy of the table|Kêfa maseyê|بهجة الطاولة
Kahveye bambu sormaya girdi, oyuna oturdu, bir daha kalkmadı. Yalan söylerken gülmesini tutamaz. Kızınca annesine söyler.|He walked in to ask for bamboo, sat down to play and never got up. He cannot help giggling when he lies. When upset, he tells his mum.|Hat qehwexaneyê ku bambuyê bipirse, li lîstikê rûnişt û êdî ranebû. Dema derewan dike nikare kenê xwe bigire. Dema hêrs dibe ji diya xwe re dibêje.|دخل المقهى يسأل عن الخيزران، فجلس يلعب ولم يقم بعدها. لا يستطيع كتم ضحكته حين يكذب. وإذا غضب أخبر أمه.
Bambu, pasta ve sarılmak|Bamboo, cake and hugs|Bambu, paste û hembêz|الخيزران والكعك والعناق
Annesinin kızmasından|Making his mum angry|Ji hêrsa diya xwe|من غضب أمه
Kartları parmaklarıyla sayar|Counts the cards on his fingers|Kartan bi tiliyên xwe dihejmêre|يعد الأوراق على أصابعه
Misafir odası bekçisi|Guardian of the guest room|Nobedara odeya mêvanan|حارسة غرفة الضيوف
Üç çocuk, kırk kaktüs ve koca bir apartman yönetir. Misafir odasının anahtarı boynundadır, o odaya bugüne dek misafir girmedi. Yalanı, kırılan vazodan tanır.|She runs three children, forty cactuses and an entire apartment building. The guest room key hangs around her neck, and no guest has ever been inside. She learned to spot lies from broken vases.|Sê zarokan, çil kaktusan û apartmanekê bi rê ve dibe. Mifteya odeya mêvanan di stûyê wê de ye, heta îro mêvan neketiye wê odeyê. Derewê ji guldankên şikestî nas dike.|تدير ثلاثة أولاد وأربعين صبارة وعمارة كاملة. مفتاح غرفة الضيوف معلق في رقبتها ولم يدخلها ضيف حتى اليوم. تعلمت كشف الكذب من المزهريات المكسورة.
Dizi saati ve ütülü örtü|TV drama hour and ironed tablecloths|Saeta rêzefîlman û sifreya ûtûkirî|موعد المسلسل والمفارش المكوية
Halıya çay dökülmesinden|Tea spilled on the carpet|Ji rijandina çayê ya li ser xalîçeyê|من انسكاب الشاي على السجادة
Boşuna yanan ışığı kapatır|Turns off every light left on|Ronahiya ku badilhewa vêdikeve vedimirîne|تطفئ كل ضوء مشتعل بلا داعٍ
Jöleli, havalı delikanlı|The slick one with the hair gel|Xortê bi jole û bi hewa|الشاب الأنيق ذو الجل
Güne aynada başlar, günü aynada bitirir. Telefonu, motoru ve gömleği taksitlidir; havası peşin. Üç yıldır spora pazartesi başlıyor.|His day starts and ends at the mirror. His phone, motorbike and shirt are on instalments; the attitude is fully paid. He has been starting the gym on Monday for three years.|Roja xwe li ber neynikê dest pê dike û li ber neynikê diqedîne. Telefon, motor û kirasê wî bi taksîtan in; hewaya wî pêşîn e. Sê sal in dibêje ez ê duşemê dest bi sporê bikim.|يبدأ يومه أمام المرآة وينهيه أمامها. هاتفه ودراجته وقميصه بالتقسيط، أما الغرور فمدفوع نقدًا. منذ ثلاث سنوات يبدأ الرياضة يوم الاثنين.
Kendi fotoğrafları|Photos of himself|Wêneyên xwe|صوره هو
Birinin saçına dokunmasından|Someone touching his hair|Ji kesê ku dest bide porê wî|من أن يلمس أحد شعره
Herkese kanka der|Calls everyone bro|Ji herkesî re dibêje kanka|ينادي الجميع يا صاحبي
İndirim avcısı|The bargain hunter|Nêçîrvana daxistinan|صيادة التخفيضات
Pazarın kapanış saatini ezbere bilir, etiketin altındaki etiketi gözüyle söker. Altınlarını un kavanozunda saklar. Bomba bile olsa önce fiyatını sorar.|She knows by heart when the market closes and can see the price tag beneath the price tag. She keeps her gold in the flour jar. Even with a bomb, she asks the price first.|Saeta girtina bazarê ji ber dizane, etîketa di bin etîketê de bi çavan dibîne. Zêrên xwe di kûpê ard de vedişêre. Bombe be jî pêşî buhayê wê dipirse.|تحفظ موعد إغلاق السوق وترى السعر المخفي تحت السعر. تخبئ ذهبها في مرطبان الطحين. وحتى لو كانت قنبلة تسأل عن ثمنها أولًا.
Üç al iki öde|Buy three, pay for two|Sisêyan bistîne, pereyê duduyan bide|اشترِ ثلاثة وادفع ثمن اثنين
Kampanyanın dün bitmiş olmasından|The sale having ended yesterday|Ji kampanyaya ku duh qediyaye|من عرض انتهى أمس
Bütün fişlerini saklar|Keeps every receipt|Hemû fîşên xwe vedişêre|تحتفظ بكل الفواتير
Herkesi doyuran teyze|The auntie who feeds everyone|Meta ku herkesî têr dike|الخالة التي تطعم الجميع
Kahveye tencereyle gelir, kimseyi aç göndermez. Kimin tok olduğuna o karar verir. Mavi tarif defterinde ölçü yoktur, her sayfada göz kararı yazar.|She arrives with a pot and sends no one home hungry. She decides who is full. Her blue recipe book has no measurements; every page says judge by eye.|Bi beroşê tê qehwexaneyê, kesî birçî naşîne. Kî têr e, ew biryarê dide. Di deftera wê ya şîn de pîvan tune, li her rûpelê nivîsiye bi çavan bipîve.|تأتي إلى المقهى بقدرها ولا ترسل أحدًا جائعًا. هي من يقرر من شبع. دفتر وصفاتها الأزرق بلا مقادير، وفي كل صفحة مكتوب بالنظر.
Boşalmış tabak görmek|Seeing an empty plate|Dîtina firaxa vala|رؤية طبق فارغ
Dibi tutan yemekten|Food burning in the pot|Ji xwarina ku binê wê dişewite|من طعام يلتصق بالقدر
Saklama kaplarını geri ister|Always wants her containers back|Qabên xwe paşde dixwaze|تطلب علب الطعام دائمًا
Az konuşan gece kuryesi|The night courier of few words|Kuryeya şevê ya kêmaxêv|ساعية الليل قليلة الكلام
Geceleri motoruyla şehri dolaşır, hangi köpeğin hangi sokakta beklediğini bilir. Üç cümleyi geçerse mesai yazar. Gizlice bir sokak kedisine bakar, sorsan kabul etmez.|She rides through the city at night and knows which dog waits on which street. Anything past three sentences counts as overtime. She secretly looks after a stray cat and would never admit it.|Bi şev bi motora xwe li bajêr digere, dizane kîjan kûçik li kîjan kolanê ye. Heke ji sê hevokan derbas bibe mesaî dinivîse. Bi dizî li pisîkeke kolanê dinêre, bipirsî qebûl nake.|تجوب المدينة ليلًا بدراجتها وتعرف أي كلب ينتظر في أي شارع. ما زاد على ثلاث جمل تحسبه عملًا إضافيًا. ترعى قطة شارع سرًا ولا تعترف بذلك.
Boş yol ve sıcak çorba|Empty roads and hot soup|Riya vala û şorba germ|طريق خالٍ وحساء ساخن
Yanlış yazılmış adresten|A badly written address|Ji navnîşana şaş|من عنوان مكتوب خطأ
Zile en çok üç kere basar|Rings the bell three times at most|Herî zêde sê caran li zengil dixe|تقرع الجرس ثلاث مرات على الأكثر
Yurtta kalan öğrenci|The student living in a dorm|Xwendekara ku li wargehê dimîne|طالبة تسكن في السكن الجامعي
Dört kişilik odanın üst ranzasında yaşar. Kettle'da makarna, yumurta ve umut haşlar. Her dönem erken çalışmaya başlayacağını söyler, sınavdan önceki gece kahvede görülür.|She lives on the top bunk of a four-person room. She boils pasta, eggs and hope in a kettle. Every term she promises to study early, and every exam eve she is seen at the café.|Di odeya çar kesan de li ranzaya jorîn dijî. Di kettleyê de meqerne, hêk û hêvî dikelîne. Her demsal dibêje ez ê zû dest bi xebatê bikim, şeva berî îmtîhanê li qehwexaneyê ye.|تعيش على السرير العلوي في غرفة لأربعة. تسلق في الغلاية المعكرونة والبيض والأمل. تعد كل فصل بأن تدرس مبكرًا، وتُرى في المقهى ليلة الامتحان.
Yatan kredi ve annesinin sarması|Loan day and her mum's stuffed vine leaves|Roja krediyê û dolmeya diya xwe|يوم نزول القرض وورق عنب أمها
Yoklamadan|Roll call|Ji yoklamayê|من تفقد الحضور
Dolaptaki yoğurduna adını yazar|Writes her name on her yoghurt|Navê xwe li ser mastê xwe dinivîse|تكتب اسمها على زباديها في الثلاجة
Bota karşı oyna|Play against bots|Li dijî botan bilîze|العب ضد الروبوتات
Arkadaşlarınla|With friends|Bi hevalan re|مع أصدقائك
Rastgele eşleş|Random match|Hevrikê rasthatî|مباراة عشوائية
Nasıl oynanır?|How to play|Çawa tê lîstin?|كيف تُلعب؟
Kartını at|Play your cards|Kartê xwe bavêje|العب ورقتك
Yalancı!|Liar!|Derewîn!|كذّاب!
Ceza|Penalty|Ceza|العقوبة
Joker|Joker|Joker|الجوكر
Arkadaşlarınla oyna|Play with friends|Bi hevalan re bilîze|العب مع أصدقائك
1 yumurta + 25 g sucuk|1 egg + 25 g sucuk|1 hêk + 25 g sucûk|بيضة واحدة + 25 غ سجق
1 yumurta + 25 g kaşar|1 egg + 25 g kashar cheese|1 hêk + 25 g penîrê kaşer|بيضة واحدة + 25 غ جبن قشقوان
Yarım ekmek|Half a loaf|Nîv nan|نصف رغيف
Sandviç ekmeği|Sandwich bread|Nanê sandwîçê|خبز ساندويتش
1 dilim|1 slice|1 perçe|شريحة واحدة
1 yumurta + 30 g peynir|1 egg + 30 g cheese|1 hêk + 30 g penîr|بيضة واحدة + 30 غ جبن
porsiyon|portion|porsiyon|حصة
1 yumurta|1 egg|1 hêk|بيضة واحدة
Puan için masada en az iki gerçek oyuncu olmalı.|A table needs at least two real players to earn points.|Ji bo pûanan divê li maseyê herî kêm du lîstikvanên rastîn hebin.|يلزم وجود لاعبين حقيقيين اثنين على الأقل لكسب النقاط.
puanın saklandı. Google ile giriş yapınca tabloya yazılır.|points saved. Sign in with Google to add them to the leaderboard.|pûanên te hatin parastin. Dema bi Google têkevî li tabloyê tên nivîsandin.|نقطة محفوظة. سجّل الدخول عبر Google لإضافتها إلى الجدول.
Yeni masa kur|Set up a new table|Maseyeke nû deyne|أنشئ طاولة جديدة
Bu kodla açık bir masa yok. Kodu kontrol et.|There is no open table with this code. Check the code.|Bi vê kodê maseyeke vekirî tune. Kodê kontrol bike.|لا توجد طاولة مفتوحة بهذا الرمز. تحقق من الرمز.
Bu masa dolu. Başka bir masa kur ya da kod iste.|This table is full. Set up another one or ask for a different code.|Ev mase tije ye. Maseyeke din deyne an kodekê bixwaze.|هذه الطاولة ممتلئة. أنشئ طاولة أخرى أو اطلب رمزًا.
Bu masada oyun başlamış. Bitince yeniden dene.|The game at this table has already started. Try again when it ends.|Li vê maseyê lîstik dest pê kiriye. Dema qediya dîsa biceribîne.|بدأت اللعبة على هذه الطاولة. حاول مجددًا بعد انتهائها.
Bu masaya başka bir yerden girdin, burası kapandı.|You joined this table from another device, so it closed here.|Tu ji cihekî din ketî vê maseyê, ev der hat girtin.|دخلت هذه الطاولة من مكان آخر، فأُغلقت هنا.
Masayı kuran seni masadan çıkardı.|The host removed you from the table.|Xwediyê maseyê tu ji maseyê derxistî.|أخرجك صاحب الطاولة منها.
İnternet bağlantın yok. Bağlanınca yeniden dene.|You are offline. Try again once you are connected.|Girêdana te ya înternetê tune. Dema girêdayî bûyî dîsa biceribîne.|لا يوجد اتصال بالإنترنت. حاول مجددًا عند الاتصال.
Masaya bağlanılamadı. İnternetini kontrol edip yeniden dene.|Could not connect to the table. Check your internet and try again.|Bi maseyê ve girêdan çênebû. Înterneta xwe kontrol bike û dîsa biceribîne.|تعذر الاتصال بالطاولة. تحقق من الإنترنت وحاول مجددًا.
Masa kapanmış.|The table has closed.|Mase hatiye girtin.|أُغلقت الطاولة.
Çok sık masa açıldı. Bir dakika sonra yeniden dene.|Too many tables opened. Try again in a minute.|Gelek mase hatin vekirin. Piştî deqeyekê dîsa biceribîne.|فُتحت طاولات كثيرة. حاول بعد دقيقة.
Bot ekle|Add a bot|Botekê lê zêde bike|أضف روبوتًا
Bot|Bot|Bot|روبوت
Masa sahibi|Host|Xwediyê maseyê|صاحب الطاولة
Hazır|Ready|Amade|جاهز
Hazır değil|Not ready|Ne amade|غير جاهز
Hazırım|I'm ready|Ez amade me|أنا جاهز
Hazır değilim|I'm not ready|Ez ne amade me|لست جاهزًا
Geldi|Joined|Hat|وصل
Bağlantısı koptu|Disconnected|Girêdana wî qut bû|انقطع اتصاله
Masadasın|You are at the table|Tu li maseyê yî|أنت على الطاولة
Oyuncuyu çıkar|Remove player|Lîstikvan derxe|إخراج اللاعب
Botu çıkar|Remove bot|Botê derxe|إزالة الروبوت
Arkadaşını çağır ya da boş yere bot ekle.|Invite a friend or add a bot to an empty seat.|Hevalê xwe vexwîne an botekê li cihê vala zêde bike.|ادعُ صديقًا أو أضف روبوتًا إلى مقعد فارغ.
Boş yerlere bot ekle ya da arkadaşını bekle|Fill the empty seats with bots or wait for a friend|Botan li cihên vala zêde bike an li benda hevalê xwe be|أضف روبوتات إلى المقاعد الفارغة أو انتظر صديقك
Herkes hazır olunca başlatabilirsin.|You can start once everyone is ready.|Dema her kes amade bû tu dikarî dest pê bikî.|يمكنك البدء عندما يصبح الجميع جاهزين.
Herkes hazır olunca başlatabilirsin|You can start once everyone is ready|Dema her kes amade bû tu dikarî dest pê bikî|يمكنك البدء عندما يصبح الجميع جاهزين
Masa tamam, başlatabilirsin.|The table is full, you can start.|Mase temam e, tu dikarî dest pê bikî.|اكتملت الطاولة، يمكنك البدء.
Masa sahibinin başlatması bekleniyor.|Waiting for the host to start.|Li benda xwediyê maseyê ye ku dest pê bike.|بانتظار أن يبدأ صاحب الطاولة.
Hazır olunca dokun.|Tap when you are ready.|Dema amade bûyî bitikîne.|اضغط عندما تكون جاهزًا.
Arkadaşın seni masaya çağırdı|Your friend invited you to the table|Hevalê te tu vexwendî maseyê|دعاك صديقك إلى الطاولة
Masaya otur|Take a seat|Li maseyê rûne|اجلس إلى الطاولة
Yeniden bağlan|Reconnect|Dîsa girê bide|أعد الاتصال
Masa kapandı|The table closed|Mase hat girtin|أُغلقت الطاولة
İnternetin gitti, gelince masana döneceksin|You went offline. You will return to your table when you are back|Înterneta te çû, dema hat tê vegerî maseya xwe|انقطع الإنترنت، ستعود إلى طاولتك عند رجوعه
Masanın sahibi artık sensin|You are the host now|Êdî tu xwediyê maseyê yî|أنت صاحب الطاولة الآن
Sen yokken maç bitti|The match ended while you were away|Dema tu tune bûyî maç qediya|انتهت المباراة أثناء غيابك
ya da kodla katıl|or join with a code|an bi kodê tev bibe|أو انضم برمز
Masa kodu|Table code|Koda maseyê|رمز الطاولة
Geri dön|Go back|Vegere|رجوع
Rakip aranıyor|Looking for opponents|Li hevrikan digere|جارٍ البحث عن منافسين
Masa hazırlanıyor|Setting the table|Mase tê amadekirin|يتم تجهيز الطاولة
Masana dönüyorsun|Returning to your table|Tu vedigerî maseya xwe|تعود إلى طاولتك
Oyun sunucusuna ulaşılamıyor. Bota karşı oynayabilirsin.|Can't reach the game server. You can play against bots.|Servera lîstikê nayê gihîştin. Tu dikarî li dijî botan bilîzî.|تعذر الوصول إلى خادم اللعبة. يمكنك اللعب ضد الروبوتات.
Kod 5 karakter olmalı.|The code must be 5 characters.|Divê kod 5 tîp be.|يجب أن يكون الرمز من 5 أحرف.
Masa bulunamadı ya da bağlantı koptu.|The table wasn't found or the connection dropped.|Mase nehat dîtin an girêdan qut bû.|لم يُعثر على الطاولة أو انقطع الاتصال.
Bu masa dolu.|This table is full.|Ev mase tije ye.|هذه الطاولة ممتلئة.
Bu masada oyun başlamış.|The game has already started at this table.|Li vê maseyê lîstik dest pê kiriye.|بدأت اللعبة على هذه الطاولة.
Bağlantı kurulamadı.|Couldn't connect.|Girêdan çênebû.|تعذر الاتصال.
Bağlantı koptu|Connection lost|Girêdan qut bû|انقطع الاتصال
Bağlantı koptu, yeniden bağlanılıyor|Connection lost, reconnecting|Girêdan qut bû, dîsa tê girêdan|انقطع الاتصال، تتم إعادة الاتصال
Yerine bot oynamaya devam ediyor.|A bot keeps playing for you.|Li şûna te bot dilîze.|يواصل روبوت اللعب مكانك.
Menüye dön|Back to menu|Vegere menuyê|العودة إلى القائمة
Masan hazır|Your table is ready|Maseya te amade ye|طاولتك جاهزة
Masa doluyor|The table is filling up|Mase tije dibe|الطاولة تمتلئ
Masa kodunu paylaş|Share the table code|Koda maseyê parve bike|شارك رمز الطاولة
Oyun birazdan başlıyor|The game starts soon|Lîstik hindik maye dest pê bike|تبدأ اللعبة قريبًا
Masayı kuran|Host|Yê ku mase daniye|منشئ الطاولة
Boş yerlere bot koyup başlat|Fill with bots and start|Cihên vala bi botan tije bike û dest pê bike|املأ الأماكن بالروبوتات وابدأ
Masayı kuran oyunu başlatınca oyun açılır.|The game opens when the host starts it.|Dema yê ku mase daniye dest pê bike, lîstik vedibe.|تبدأ اللعبة عندما يبدأها منشئ الطاولة.
Masadan kalk|Leave the table|Ji maseyê rabe|غادر الطاولة
Nasıl oynanır|How to play|Çawa tê lîstin|كيف تلعب
Profilini düzenle|Edit your profile|Profîla xwe sererast bike|عدّل ملفك
Profilin|Your profile|Profîla te|ملفك
Kodun varsa|If you have a code|Ger koda te hebe|إذا كان لديك رمز
Kodun yoksa|If you don't have a code|Ger koda te tune be|إذا لم يكن لديك رمز
Masa açılınca kodu arkadaşlarına gönderirsin.|Once the table opens, send the code to your friends.|Dema mase vebe tu kodê ji hevalên xwe re dişînî.|عند فتح الطاولة ترسل الرمز إلى أصدقائك.
Bu maçtan sonra uygulanacak|Will apply after this match|Dê piştî vê maçê were sepandin|سيُطبَّق بعد هذه المباراة
Oyun sürüyor, sıran gelince oynamayı unutma.|The game is still running, don't miss your turn.|Lîstik didome, dema dora te tê ji bîr neke.|اللعبة مستمرة، لا تنسَ دورك.
Masadan kalkıyor musun?|Leaving the table?|Tu ji maseyê radibî?|هل ستغادر الطاولة؟
Yerin boşalır. Yeniden girmek için masa kodunu yazman gerekir.|Your seat opens up. You'll need the table code to come back.|Cihê te vala dibe. Ji bo vegerê divê tu koda maseyê binivîsî.|سيصبح مقعدك شاغرًا. ستحتاج إلى رمز الطاولة للعودة.
Bu oyun biter, menüye dönersin.|This game ends and you go back to the menu.|Ev lîstik diqede, tu vedigerî menuyê.|تنتهي هذه اللعبة وتعود إلى القائمة.
Evet, kalk|Yes, leave|Erê, rabe|نعم، غادر
Kal|Stay|Bimîne|ابقَ
Önce kart seç|Pick a card first|Pêşî kartekê hilbijêre|اختر ورقة أولًا
Görüntü geri gelmedi|The picture didn't come back|Dîmen venegeriya|لم تعد الصورة
Görüntü hazırlanıyor|Preparing the picture|Dîmen tê amadekirin|جارٍ تجهيز الصورة
Telefonun oyunun görüntüsünü kapattı. Arkadaki uygulamaları kapatıp yeniden dene.|Your phone shut off the game's graphics. Close background apps and try again.|Telefona te dîmena lîstikê girt. Sepanên li paş bigire û dîsa biceribîne.|أوقف هاتفك صورة اللعبة. أغلق التطبيقات في الخلفية وحاول مجددًا.
Düşük grafikle aç|Open with low graphics|Bi grafîkên nizm veke|افتح برسومات منخفضة
Ödüllerin geliyor|Loading your rewards|Xelatên te tên|جارٍ تحميل مكافآتك
Ödüllere şu an ulaşılamıyor. İnternetini kontrol edip yeniden dene.|Rewards can't be reached right now. Check your internet and try again.|Niha xelat nayên gihîştin. Înterneta xwe kontrol bike û dîsa biceribîne.|تعذّر الوصول إلى المكافآت الآن. تحقق من الإنترنت وحاول مجددًا.
Önceki avatarlar|Previous avatars|Avatarên berê|الصور السابقة
Sonraki avatarlar|Next avatars|Avatarên din|الصور التالية
Elendin. Masanın sonunu izleyebilirsin. Altının maç bitince verilir, erken kalkarsan altın kazanamazsın.|You're out. You can watch the rest. Gold is given when the match ends; leave early and you get none.|Tu derketî. Tu dikarî dawiya maseyê temaşe bikî. Zêr di dawiya maçê de tê dayîn, zû rabî zêr nabî.|خرجت من اللعبة. يمكنك مشاهدة النهاية. يُمنح الذهب عند انتهاء المباراة، وإن غادرت مبكرًا فلن تكسب ذهبًا.
Masaya hoş geldin|Welcome to the table|Bi xêr hatî maseyê|أهلًا بك إلى الطاولة
As|Ace|As|آس
Kız@kart|Queen|Keç|ملكة
Sıra sende, 1–3 kart seç|Your turn, pick 1–3 cards|Dora te ye, 1–3 kartan hilbijêre|دورك، اختر من 1 إلى 3 أوراق
Kart seç|Pick cards|Kart hilbijêre|اختر ورقة
düşünüyor|is thinking|difikire|يفكّر
kurtuldu|is safe|xilas bû|نجا
elendi|is out|derket|خرج
ayrıldı, yerine bot geçti|left, a bot took over|derket, bot ket şûnê|غادر وحلّ مكانه روبوت
geri döndü|is back|vegeriya|عاد
Kurtuldun|You're safe|Tu xilas bûyî|نجوت
Yalan!|A lie!|Derew!|كذب!
Doğruymuş!|It was true!|Rast bû!|كانت صحيحة!
Elendi|Out|Derket|خرج
bot|bot|bot|روبوت
Elendin. Masanın sonunu izleyebilirsin.|You're out. You can watch the rest of the table.|Tu derketî. Tu dikarî dawiya maseyê temaşe bikî.|لقد خرجت. يمكنك مشاهدة نهاية الطاولة.
İzle|Watch|Temaşe bike|شاهد
Kazandın|You won|Te bi ser xist|فزت
Bota karşı maçlar tabloya yazılmaz.|Matches against bots don't count for the board.|Maçên li dijî botan li tabloyê nayên nivîsîn.|المباريات ضد الروبوتات لا تُسجَّل في اللوحة.
Tabloya puan yazılması için en az iki oyuncunun giriş yapmış olması gerekir.|At least two players must be signed in for points to count.|Ji bo ku puan li tabloyê were nivîsîn divê herî kêm du lîstikvan têketibin.|لتسجيل النقاط يجب أن يكون لاعبان على الأقل قد سجّلا الدخول.
Bugünkü puan sınırına ulaştın, bu maç tabloya yazılmadı.|You've reached today's point limit, so this match wasn't counted.|Tu gihîştî sînorê puanên îro, ev maç li tabloyê nehat nivîsîn.|بلغت حد النقاط اليوم، فلم تُسجَّل هذه المباراة.
Bu maçtan puan çıkmadı.|No points from this match.|Ji vê maçê puan derneket.|لا نقاط من هذه المباراة.
Oyun sürüyor. Çıkarsan yerine bot oynar.|The game is still on. If you leave, a bot takes over.|Lîstik berdewam e. Heke derkevî bot li şûna te dilîze.|اللعبة مستمرة. إن خرجت لعب روبوت مكانك.
Konuşmalar|Voices|Axaftin|الأصوات
Efektler|Effects|Efekt|المؤثرات
Müzik|Music|Muzîk|الموسيقى
Ortam sesi|Ambience|Dengê derdorê|صوت المكان
Oyuncu mikrofonları|Player microphones|Mîkrofonên lîstikvanan|ميكروفونات اللاعبين
Grafik|Graphics|Grafîk|الرسومات
Otomatik|Automatic|Otomatîk|تلقائي
Düşük|Low|Nizm|منخفض
Yüksek|High|Bilind|عالٍ
Hazır sözler|Quick phrases|Gotinên amade|عبارات جاهزة
Bence yalan!|I think it's a lie!|Bi ya min derew e!|أظنها كذبة!
Vallahi doğru|I swear it's true|Bi Xwedê rast e|والله صحيح
Güldürme beni|Don't make me laugh|Min nekenîne|لا تضحكني
Çok bekledim|I've waited ages|Min pir li bendê ma|انتظرت طويلًا
İyi oynadın|Well played|Te baş lîst|أحسنت اللعب
Helal olsun|Hats off to you|Helal be|تستحقها
Tüh be!|Oh no!|Wey li min!|يا للأسف!
Bulmacalar yüklenemedi. İnternete bir kez bağlanıp yeniden dene.|Puzzles couldn't load. Connect to the internet once and try again.|Bulmace nehatin barkirin. Carekê bi înternetê ve girê bide û dîsa biceribîne.|تعذر تحميل الألغاز. اتصل بالإنترنت مرة وحاول مجددًا.
Sen|You|Tu|أنت
Sudoku|Sudoku|Sudoku|سودوكو
Kartını kapalı at, blöfünü yap. Yakalanan bombadan bir kablo keser.|Play face down and bluff. Get caught and you cut a wire on the bomb.|Kartê xwe girtî bavêje û blofê bike. Yê tê girtin têlekê ji bombeyê dibire.|ارمِ ورقتك مقلوبة واخدع. من يُكشف يقطع سلكًا من القنبلة.
Hayvanların masasında blöf yap, yakalanırsan bombadan kablo kes.|Bluff at the animals' table; get caught and cut a wire on the bomb.|Li ser maseya heywanan blofê bike; heke bêyî girtin têlekê ji bombeyê bibire.|اخدع على طاولة الحيوانات، وإن كُشفت فاقطع سلكًا من القنبلة.
Turun kartı|Round card|Karta dorê|بطاقة الجولة
Bomba|Bomb|Bombe|القنبلة
Desteden bir kart açılır: Güneş, Ay ya da Yıldız. Herkese 5 kart dağıtılır.|A card is turned over: Sun, Moon or Star. Everyone gets 5 cards.|Ji destê kartek vedibe: Roj, Heyv an Stêrk. Ji her kesî re 5 kart tên dayîn.|تُكشف بطاقة: شمس أو قمر أو نجمة. ولكل لاعب 5 أوراق.
Sıran gelince 1–3 kartı kapalı atarsın. Hepsi turun kartı sayılır; blöf yapabilirsin.|On your turn, play 1–3 cards face down. They all count as the round card, so you can bluff.|Dema dora te tê 1–3 kartan girtî davêjî. Hemû wek karta dorê tên hesibandin; dikarî blofê bikî.|في دورك ترمي 1–3 أوراق مقلوبة. تُحسب كلها بطاقة الجولة، فيمكنك الخداع.
Üç kablodan biri patlatır. Patlayan elenir, masada son kalan kazanır.|One of the three wires sets it off. If it blows you're out; the last one at the table wins.|Yek ji sê têlan diteqîne. Yê ku diteqe derdikeve, yê herî dawî dimîne bi ser dikeve.|أحد الأسلاك الثلاثة يفجّرها. من تنفجر عنده يخرج، والأخير على الطاولة يفوز.
Her kartın yerine geçer. Destede 6 Güneş, 6 Ay, 6 Yıldız, 2 Joker var.|Stands in for any card. The deck has 6 Suns, 6 Moons, 6 Stars and 2 Jokers.|Dikeve şûna her kartê. Di destê de 6 Roj, 6 Heyv, 6 Stêrk û 2 Joker hene.|يحل محل أي بطاقة. في الرزمة 6 شموس و6 أقمار و6 نجوم وجوكران.
Bu turda oynadığın tüm kartlar Güneş sayılır.|Every card you play this round counts as a Sun.|Di vê dorê de hemû kartên ku tu davêjî Roj tên hesibandin.|كل أوراقك في هذه الجولة تُحسب شمسًا.
Bu turda oynadığın tüm kartlar Ay sayılır.|Every card you play this round counts as a Moon.|Di vê dorê de hemû kartên ku tu davêjî Heyv tên hesibandin.|كل أوراقك في هذه الجولة تُحسب قمرًا.
Bu turda oynadığın tüm kartlar Yıldız sayılır.|Every card you play this round counts as a Star.|Di vê dorê de hemû kartên ku tu davêjî Stêrk tên hesibandin.|كل أوراقك في هذه الجولة تُحسب نجمة.
Bu turda|This round|Di vê dorê de|هذه الجولة
Güneş@kart|Sun|Roj|شمس
Ay@kart|Moon|Heyv|قمر
Yıldız@kart|Star|Stêrk|نجمة
Bir kablo seç, biri patlatır|Pick a wire, one sets it off|Têlekê hilbijêre, yek diteqîne|اختر سلكًا، أحدها يفجّر
kablo seçiyor|is picking a wire|têlekê hildibijêre|يختار سلكًا
kabloyu kesiyor|is cutting the wire|têlê dibire|يقطع السلك
Kabloyu kesiyorsun|You're cutting the wire|Tu têlê dibirî|أنت تقطع السلك
Kurtuldun!|You're safe!|Tu filitî!|نجوت!
Bomba patladı!|The bomb went off!|Bombe teqiya!|انفجرت القنبلة!
Bomba patladı, elendin|The bomb went off, you're out|Bombe teqiya, tu derketî|انفجرت القنبلة، خرجت
Bomba sende patladı|Your bomb went off|Bombeya te teqiya|انفجرت قنبلتك
Masada son kalan sensin!|You're the last one standing!|Yê herî dawî tu mayî!|أنت آخر من بقي!
Sarı|Yellow|Zer|أصفر
Mavi|Blue|Şîn|أزرق
Yeşil|Green|Kesk|أخضر
Elim titriyor|My hand is shaking|Destê min dilerize|يدي ترتجف
2. oldun|You came 2nd|Tu bûyî yê 2yemîn|حللت ثانيًا
3. oldun|You came 3rd|Tu bûyî yê 3yemîn|حللت ثالثًا
4. oldun|You came 4th|Tu bûyî yê 4emîn|حللت رابعًا
Masadaki adın|Your name at the table|Navê te li ser maseyê|اسمك على الطاولة
Adını yaz|Enter your name|Navê xwe binivîse|اكتب اسمك
Ad 2–20 karakter olmalı, harf ve rakam içermeli.|The name must be 2–20 characters, letters and numbers only.|Divê nav 2–20 tîp be, tenê tîp û hejmar.|يجب أن يكون الاسم من 2 إلى 20 حرفًا، أحرف وأرقام فقط.
Şüphelen|Doubt it|Guman bike|اشكك
Önündeki oyuncuya inanmıyorsan kart atmak yerine şüphelen, kartlar açılır.|If you don't believe the player before you, doubt them instead of playing; the cards are revealed.|Heke tu ji lîstikvanê beriya xwe bawer nakî, li şûna avêtina kartê guman bike; kart vedibin.|إن لم تصدّق اللاعب الذي قبلك فاشكك بدل أن تلعب ورقة، فتُكشف الأوراق.
Yalan çıkarsa kartı atan, doğruysa şüphelenen bombasını eline alır ve bir kablo keser.|If it was a lie, the one who played picks up their bomb and cuts a wire; if it was true, the one who doubted does.|Heke derew be yê ku kart avêtî, heke rast be yê ku guman kirî bombeya xwe digire destê xwe û têlekê dibire.|إن كانت كذبة يمسك من لعب الورقة قنبلته ويقطع سلكًا، وإن كانت صحيحة يفعل ذلك من شكّك.
şüphelendi|has doubts|guman kir|شكّك
Şüphelendin|You doubted it|Te guman kir|لقد شكّكت
Kart at ya da şüphelen|Play cards or doubt|Kart bavêje an guman bike|العب ورقة أو اشكك
Kartı kalan tek kişisin, şüphelenmelisin|You're the only one with cards left, you must doubt|Tenê kartên te mane, divê tu guman bikî|أنت الوحيد الذي بقيت معه أوراق، عليك أن تشكك
Kartları gör|See cards|Kartan bibîne|انظر إلى الأوراق
Kart oyna|Play card|Kartê bilîze|العب ورقة
Domates|Tomato|Bacansor|طماطم
Yumurta|Egg|Hêk|بيضة
Gül|Rose|Gul|وردة
Terlik|Slipper|Terlik|شبشب
Yaş pasta|Cream cake|Pasteya bi krêma|كعكة بالكريمة
Hesaptan çıkış yap|Sign out of your account|Ji hesabê derkeve|تسجيل الخروج من الحساب
Emin misin? Sitenin her yerinden çıkılır|Are you sure? You'll be signed out across the whole site|Tu bawer î? Ji hemû malperê tê derketin|هل أنت متأكد؟ سيتم خروجك من الموقع كله
Çıkış yaptın|You signed out|Tu derketî|تم تسجيل خروجك
Çıkış yapılamadı, yeniden dene.|Could not sign out, try again.|Derketin çênebû, dîsa biceribîne.|تعذّر تسجيل الخروج، حاول مجددًا.
Hesabına ulaşılamadı. İnternetini kontrol edip yeniden dene.|We couldn't reach your account. Check your internet and try again.|Nehat gihîştin hesabê te. Înternetê kontrol bike û dîsa biceribîne.|تعذّر الوصول إلى حسابك. تحقق من الإنترنت وحاول مجددًا.
Haftalık altın|Weekly gold|Zêrê heftane|ذهب أسبوعي
Bu haftanın altını hazır|This week's gold is ready|Zêrê vê hefteyê amade ye|ذهب هذا الأسبوع جاهز
Yeni altının yarın hazır|Your next gold is ready tomorrow|Zêrê te yê nû sibê amade ye|ذهبك التالي جاهز غدًا
Mesaj yazmak için giriş yapmalısın|Sign in to write a message|Ji bo nivîsandina peyamê divê tu têkevî|سجّل الدخول لكتابة رسالة
Mesaj yazmak için giriş yapmalısın.|Sign in to write a message.|Ji bo nivîsandina peyamê divê tu têkevî.|سجّل الدخول لكتابة رسالة.
Eşya atmak için giriş yapmalısın|Sign in to throw things|Ji bo avêtina tiştan divê tu têkevî|سجّل الدخول لترمي الأشياء
Şikâyet etmek için giriş yapmalısın|Sign in to report|Ji bo gilîkirinê divê tu têkevî|سجّل الدخول للإبلاغ
Altının yetmiyor|You don't have enough gold|Zêrê te têrê nake|ذهبك لا يكفي
altın kazandın|gold earned|zêr te qezenc kir|ذهبًا ربحت
Şikâyetin yöneticiye iletildi|Your report was sent to the admin|Giliya te ji rêveber re hat şandin|أُرسل بلاغك إلى المشرف
Şikâyet nedeni|Reason for the report|Sedema giliyê|سبب البلاغ
Küfür ve hakaret|Swearing and insults|Çêr û heqaret|شتائم وإهانات
Taciz ya da tehdit|Harassment or threats|Tacîz an gef|تحرش أو تهديد
Rahatsız edici mesaj|Annoying messages|Peyama bêzarker|رسائل مزعجة
Hile|Cheating|Hîle|غش
Başka bir neden|Another reason|Sedemeke din|سبب آخر
Sessize al|Mute|Bêdeng bike|اكتم
Mikrofonu aç|Turn microphone on|Mîkrofonê veke|شغّل الميكروفون
Mikrofonu kapat|Turn microphone off|Mîkrofonê bigire|أوقف الميكروفون
Mikrofonu açık|Microphone on|Mîkrofona wî vekirî ye|الميكروفون مفتوح
Konuşmak için giriş yapmalısın|Sign in to talk|Ji bo axaftinê divê tu têkevî|سجّل الدخول للتحدث
Mikrofonun kapalı. Konuşmak için mikrofon düğmesine dokun|Your microphone is off. Tap the microphone button to talk|Mîkrofona te girtî ye. Ji bo axaftinê li bişkoka mîkrofonê bixe|ميكروفونك مغلق. اضغط زر الميكروفون للتحدث
Şu an kaydedilemedi, internet gelince kaydedilecek|Couldn’t save right now, it will be saved when you’re back online|Niha nehat tomarkirin, dema înternet hat wê bê tomarkirin|تعذّر الحفظ الآن، سيتم الحفظ عند عودة الإنترنت
Hesabına şu an ulaşılamıyor, sıran bağlantı düzelince görünecek|Your account can’t be reached right now, your rank will show when the connection is back|Niha hesabê te nayê gihîştin, rêza te dema girêdan baş bû wê xuya bibe|يتعذّر الوصول إلى حسابك الآن، سيظهر ترتيبك عند عودة الاتصال
Bu tarayıcı sesli konuşmayı desteklemiyor|This browser does not support voice chat|Ev gerok axaftina bi deng piştgirî nake|هذا المتصفح لا يدعم المحادثة الصوتية
Mikrofonun açık, masadakiler seni duyuyor|Your microphone is on, the table can hear you|Mîkrofona te vekirî ye, yên li ser maseyê te dibihîzin|ميكروفونك مفتوح، ومن على الطاولة يسمعونك
Mikrofon izni verilmedi. Oyuna böyle de devam edebilirsin|Microphone permission was not given. You can keep playing without it|Destûra mîkrofonê nehat dayîn. Tu dikarî bêyî wê jî bilîzî|لم يُمنح إذن الميكروفون. يمكنك متابعة اللعب بدونه
Mikrofon açılamadı. Oyuna böyle de devam edebilirsin|The microphone could not be opened. You can keep playing without it|Mîkrofon venebû. Tu dikarî bêyî wê jî bilîzî|تعذّر فتح الميكروفون. يمكنك متابعة اللعب بدونه
Sesini dinle|Listen to them|Dengê wî guhdarî bike|استمع إليه
Mesajları ve sesi kapatıldı|Their messages and voice are off|Peyam û dengê wî hatin girtin|أُغلقت رسائله وصوته
Mesajları ve sesi yeniden açıldı|Their messages and voice are back on|Peyam û dengê wî ji nû ve vebûn|أُعيد تشغيل رسائله وصوته
Engellendi. Sonraki maçlarda da mesajlarını görmez, sesini duymazsın|Blocked. You won't see their messages or hear them in later matches either|Hat astengkirin. Di maçên din de jî tu peyamên wî nabînî û dengê wî nabihîzî|تم الحظر. لن ترى رسائله ولن تسمع صوته في المباريات القادمة أيضًا
Sesini aç|Unmute|Dengê wî veke|ألغِ الكتم
Engelle|Block|Asteng bike|احظر
Engeli kaldır|Unblock|Astengiyê rake|ألغِ الحظر
Engellendi. Sonraki maçlarda da mesajlarını görmezsin|Blocked. You won't see their messages in later matches either|Hat astengkirin. Di maçên din de jî tu peyamên wî nabînî|تم الحظر. لن ترى رسائله في المباريات القادمة أيضًا
Engel kaldırıldı|Unblocked|Astengî hat rakirin|أُلغي الحظر
Mesajları artık görünmeyecek|Their messages will no longer appear|Peyamên wî êdî xuya nabin|لن تظهر رسائله بعد الآن
Mesajları yeniden görünecek|Their messages will appear again|Peyamên wî dîsa xuya bibin|ستظهر رسائله مجددًا
Mesaj|Message|Peyam|رسالة
Mesajını yaz|Write your message|Peyama xwe binivîse|اكتب رسالتك
Menü tahtası|Menu board|Texteya menuyê|لوحة القائمة
Kafenin menüsü|The café menu|Menuya qehwexaneyê|قائمة المقهى
Duvardaki menü tahtasına dokunursan tahta büyür.|Tap the menu board on the wall to enlarge it.|Ger tu li texteya menuyê ya li dîwêr bitikînî, texte mezin dibe.|إذا لمست لوحة القائمة على الحائط تكبر.
Mesaj yaz|Write a message|Peyamekê binivîse|اكتب رسالة
hak|lives|maf|فرص
kazandı!|won!|bi ser xist!|فاز!
Kazandın!|You won!|Te bi ser xist!|فزت!
Altının|Your gold|Zêrê te|ذهبك
Yönetici: şikâyetler|Admin: reports|Rêveber: gilî|المشرف: البلاغات
Şikâyetler alınamadı|Couldn't load reports|Gilî nehatin wergirtin|تعذّر تحميل البلاغات
Yalancılar Kahvesi’nde seçtiğin adı ve yazdığın mesajları masadaki oyuncular görür. Mesaj yazmak için giriş yapman gerekir; mesajlar masa kapanınca silinir. Biri seni şikâyet ederse masadaki son 20 mesaj, adlar ve maç bilgisi yöneticiye iletilir ve 90 gün sonra silinir. Oyundaki altın ve elmas yalnızca oyun içinde kullanılır; satın alınamaz, paraya çevrilemez.|In Liars' Coffeehouse, players at your table see the name you choose and the messages you write. You need to sign in to write messages; they are deleted when the table closes. If someone reports you, the last 20 messages at the table, the names and match details are sent to the admin and deleted after 90 days. Gold and diamonds are only used inside the game; they can't be bought or turned into money.|Di Qehwexaneya Derewînan de lîstikvanên li ser maseyê navê ku tu hildibijêrî û peyamên ku tu dinivîsî dibînin. Ji bo nivîsandina peyamê divê tu têkevî; dema ku mase tê girtin peyam tên jêbirin. Heke kesek te gilî bike, 20 peyamên dawî yên maseyê, nav û agahiyên maçê ji rêveber re tên şandin û piştî 90 rojan tên jêbirin. Zêr û elmasên lîstikê tenê di nav lîstikê de tên bikaranîn; nayên kirîn û nabin pere.|في مقهى الكذّابين يرى اللاعبون على طاولتك الاسم الذي تختاره والرسائل التي تكتبها. عليك تسجيل الدخول لكتابة الرسائل، وتُحذف عند إغلاق الطاولة. إذا أبلغ عنك أحد تُرسل آخر 20 رسالة على الطاولة والأسماء ومعلومات المباراة إلى المشرف وتُحذف بعد 90 يومًا. يُستخدم الذهب والألماس داخل اللعبة فقط، ولا يمكن شراؤهما أو تحويلهما إلى مال.
Önce menüden masadaki adını yaz|First enter your table name in the menu|Pêşî ji menuyê navê xwe yê li ser maseyê binivîse|اكتب أولًا اسمك على الطاولة من القائمة
Görüntü toparlanıyor|Restoring the picture|Dîmen tê vegerandin|تتم استعادة الصورة
Google ile ilk girişin: 100 altın hediye|Your first Google sign-in: 100 gold as a gift|Yekem têketina te ya bi Google: 100 zêr diyarî|أول دخول لك عبر Google: هدية 100 قطعة ذهب
Google ile gir, 100 altın kazan|Sign in with Google, get 100 gold|Bi Google têkeve, 100 zêr qezenc bike|سجّل الدخول عبر Google واربح 100 قطعة ذهب
Son kartlar|Last cards|Kartên dawî|البطاقات الأخيرة
Elinde kart kalan tek kişi varsa son atılan kartlar kendiliğinden açılır.|When only one player has cards left, the last cards played are revealed automatically.|Dema ku tenê di destê yek lîstikvanî de kart bimînin, kartên dawî yên hatine avêtin bixweber vedibin.|عندما تبقى البطاقات بيد لاعب واحد فقط، تُكشف آخر البطاقات الملعوبة تلقائيًا.
Son kartlar açılıyor|Revealing the last cards|Kartên dawî vedibin|يجري كشف البطاقات الأخيرة
Eşya şu an atılamıyor|You can't throw items right now|Niha tişt nayên avêtin|لا يمكن رمي الأغراض الآن
Bedava|Free|Belaş|مجانًا
Oyunlarda giriş yapmadan oynarsan tarayıcında rastgele bir anahtar oluşturulur. Altının, adın, karakterin ve puanın bu anahtarın özetiyle oyun sunucusunda tutulur; e-posta ya da telefon numarası istenmez. Google ile girersen kazandıkların hesabına taşınır.|If you play games without signing in, a random key is created in your browser. Your gold, name, character and points are kept on the game server under a hash of this key; no email or phone number is asked for. If you sign in with Google, what you earned moves to your account.|Heke tu bê têketin bilîzî, di geroka te de mifteyeke rasthatî tê çêkirin. Zêr, nav, karakter û xalên te bi kurteya vê mifteyê li ser pêşkêşkara lîstikê tên parastin; e-name an hejmara telefonê nayê xwestin. Heke tu bi Google têkevî, tiştên ku te qezenc kirine derbasî hesabê te dibin.|إذا لعبت دون تسجيل الدخول يُنشأ مفتاح عشوائي في متصفحك. يُحفظ ذهبك واسمك وشخصيتك ونقاطك على خادم اللعبة بملخّص هذا المفتاح، ولا يُطلب بريد إلكتروني أو رقم هاتف. إذا سجّلت الدخول عبر Google ينتقل ما كسبته إلى حسابك.
Yalancılar Kahvesi’nde istersen masadaki oyuncularla sesli konuşabilirsin. Mikrofon hep kapalı başlar ve yalnızca düğmesine bastığında açılır. Ses mümkünse telefondan telefona doğrudan gider. İnternet ağları buna izin vermezse Cloudflare’in aktarma sunucusundan şifreli olarak geçer. Oyun sunucumuzdan geçmez ve hiçbir yerde kaydedilmez. Doğrudan bağlantı kurulurken internet adresin (IP) sesli konuşulan oyuncunun cihazına iletilir; bu adresi bulmak için de Cloudflare’in bağlantı sunucusu kullanılır.|In Liars' Coffeehouse you can talk with the players at your table if you like. The microphone always starts off and turns on only when you press its button. When possible the sound goes directly from phone to phone. If your networks do not allow that, it passes encrypted through Cloudflare's relay server. It does not pass through our game server and is not recorded anywhere. While a direct connection is being set up, your internet address (IP) is sent to the device of the player you are talking with; Cloudflare's connection server is also used to find this address.|Di Qehwexaneya Derewînan de, ger bixwazî, tu dikarî bi lîstikvanên ser maseyê re bi deng biaxivî. Mîkrofon her tim girtî dest pê dike û tenê dema tu bişkojka wê bitikînî vedibe. Ger mimkun be deng rasterast ji telefonê diçe telefonê. Ger torên înternetê rê nedin, ew bi şîfrekirî di pêşkêşkara veguhastinê ya Cloudflare re derbas dibe. Di pêşkêşkara lîstika me re derbas nabe û li tu derê nayê tomarkirin. Dema girêdana rasterast tê sazkirin, navnîşana te ya înternetê (IP) ji cîhaza lîstikvanê ku pê re diaxivî re tê şandin; ji bo dîtina vê navnîşanê jî pêşkêşkara girêdanê ya Cloudflare tê bikaranîn.|في مقهى الكذّابين يمكنك التحدث صوتيًا مع لاعبي طاولتك إن أردت. يبدأ الميكروفون مغلقًا دائمًا ولا يُفتح إلا عندما تضغط زره. ينتقل الصوت مباشرة من هاتف إلى هاتف كلما أمكن. وإذا لم تسمح شبكات الإنترنت بذلك يمر مشفَّرًا عبر خادم الترحيل من Cloudflare. ولا يمر عبر خادم لعبتنا ولا يُسجَّل في أي مكان. وعند إنشاء اتصال مباشر يُرسل عنوانك على الإنترنت (IP) إلى جهاز اللاعب الذي تتحدث معه، ويُستخدم خادم اتصال Cloudflare أيضًا لإيجاد هذا العنوان.
Yalancılar Kahvesi’nde istersen bir profil fotoğrafı yükleyebilirsin; bunun için Google ile giriş yapman gerekir. Fotoğraf telefonunda kırpılıp küçültülür, konum ve cihaz bilgisi silinir; oyun sunucusunda tutulur ve masadaki oyunculara, rekor tablosuna bakan herkese görünür. İstediğin zaman değiştirebilir ya da silebilirsin; hesabını sildiğinde o da silinir. Uygunsuz fotoğraflar bildirilebilir ve yönetici tarafından kaldırılır.|In Liars' Coffeehouse you can add a profile photo if you like; you need to sign in with Google for this. The photo is cropped and made smaller on your phone and its location and device information is removed; it is kept on the game server and is visible to the players at your table and to anyone viewing the leaderboard. You can change or delete it at any time; it is also deleted when you delete your account. Inappropriate photos can be reported and are removed by the admin.|Di Qehwexaneya Derewînan de, ger bixwazî, tu dikarî wêneyekî profîlê bar bikî; ji bo vê divê tu bi Google têkevî. Wêne li ser telefona te tê birîn û biçûkkirin, agahiyên cih û cîhazê tên jêbirin; li ser pêşkêşkara lîstikê tê parastin û lîstikvanên li ser maseyê û her kesê ku li tabloya rekoran dinêre wê dibînin. Tu dikarî her gav biguherînî an jê bibî; dema tu hesabê xwe jê bibî ew jî tê jêbirin. Wêneyên neguncav dikarin bên ragihandin û ji aliyê rêveber ve tên rakirin.|في مقهى الكذّابين يمكنك إضافة صورة للملف الشخصي إن أردت، ويلزم لذلك تسجيل الدخول عبر Google. تُقصّ الصورة وتُصغّر على هاتفك وتُحذف منها معلومات الموقع والجهاز، ثم تُحفظ على خادم اللعبة ويراها لاعبو طاولتك وكل من يشاهد لوحة الأرقام. يمكنك تغييرها أو حذفها في أي وقت، وتُحذف أيضًا عند حذف حسابك. يمكن الإبلاغ عن الصور غير اللائقة ويزيلها المشرف.
Günlük ödül|Daily reward|Xelata rojane|المكافأة اليومية
Her gün gir, ödülün büyüsün. Bir gün atlarsan baştan başlar.|Come back every day and the reward grows. Miss a day and it starts over.|Her roj were, xelata te mezin dibe. Ger rojekê neyê, ji nû ve dest pê dike.|ادخل كل يوم لتكبر مكافأتك. إذا فوّتّ يومًا تبدأ من جديد.
Sonra|Later|Paşê|لاحقًا
Ödül alınamadı, yeniden dene|Could not collect the reward, try again|Xelat nehat standin, dîsa biceribîne|تعذّر أخذ المكافأة، حاول مجددًا
Profil fotoğrafı|Profile photo|Wêneyê profîlê|صورة الملف الشخصي
Galeriden fotoğraf seç|Choose a photo from your gallery|Ji galeriyê wêneyek hilbijêre|اختر صورة من المعرض
Fotoğrafı değiştir|Change photo|Wêne biguherîne|تغيير الصورة
Fotoğrafı sil|Delete photo|Wêne jê bibe|حذف الصورة
Fotoğraf için Google ile gir|Sign in with Google to add a photo|Ji bo wêne bi Google têkeve|سجّل الدخول عبر Google لإضافة صورة
Fotoğrafını masadakiler ve rekor tablosuna bakanlar görür. Uygunsuz fotoğraflar kaldırılır.|People at your table and anyone viewing the leaderboard can see your photo. Inappropriate photos are removed.|Kesên li maseyê û yên li tabloya rekoran dinêrin wêneyê te dibînin. Wêneyên neguncav tên rakirin.|يرى صورتك من على الطاولة ومن يشاهد لوحة الأرقام. تُزال الصور غير اللائقة.
Ya da avatar seç|Or pick an avatar|An jî avatarekê hilbijêre|أو اختر صورة رمزية
Fotoğrafını yerleştir|Position your photo|Wêneyê xwe bi cih bike|ضع صورتك في مكانها
Fotoğrafı sürükleyerek yerleştir|Drag the photo to position it|Wêne bikişîne û bi cih bike|اسحب الصورة لضبط موضعها
Yakınlaştır|Zoom|Nêzîk bike|تكبير
Yalnızca resim dosyası seçebilirsin|You can only choose an image file|Tu tenê dikarî pelê wêneyê hilbijêrî|يمكنك اختيار ملف صورة فقط
Bu fotoğraf çok büyük|This photo is too large|Ev wêne pir mezin e|هذه الصورة كبيرة جدًا
Bu fotoğraf çok küçük|This photo is too small|Ev wêne pir biçûk e|هذه الصورة صغيرة جدًا
Bu dosya açılamadı, başka bir fotoğraf seç|This file could not be opened, choose another photo|Ev pel venebû, wêneyeke din hilbijêre|تعذّر فتح هذا الملف، اختر صورة أخرى
Fotoğrafın kaydedildi|Your photo was saved|Wêneyê te hat tomarkirin|تم حفظ صورتك
Fotoğraf için Google ile girmelisin|You need to sign in with Google to add a photo|Ji bo wêne divê tu bi Google têkevî|عليك تسجيل الدخول عبر Google لإضافة صورة
Bu hesap fotoğraf yükleyemiyor|This account cannot upload photos|Ev hesab nikare wêne bar bike|لا يمكن لهذا الحساب رفع الصور
Önceki fotoğrafın kaldırıldığı için şimdilik yeni fotoğraf yükleyemezsin|Your last photo was removed, so you cannot upload a new one for now|Ji ber ku wêneyê te yê berê hat rakirin, niha tu nikarî wêneyeke nû bar bikî|أُزيلت صورتك السابقة، لذا لا يمكنك رفع صورة جديدة حاليًا
Bugünlük fotoğraf değiştirme hakkın bitti, yarın yeniden dene|You have used up today's photo changes, try again tomorrow|Mafê te yê îro yê guhertina wêne qediya, sibê dîsa biceribîne|انتهت محاولات تغيير الصورة لهذا اليوم، حاول غدًا
Fotoğraf yüklenemedi, yeniden dene|The photo could not be uploaded, try again|Wêne nehat barkirin, dîsa biceribîne|تعذّر رفع الصورة، حاول مجددًا
Fotoğraf silinemedi, yeniden dene|The photo could not be deleted, try again|Wêne nehat jêbirin, dîsa biceribîne|تعذّر حذف الصورة، حاول مجددًا
Fotoğrafı bildir|Report photo|Wêne ragihîne|الإبلاغ عن الصورة
Fotoğrafı aç|Open photo|Wêne veke|فتح الصورة
Uygunsuz fotoğrafı bildir|Report inappropriate photo|Wêneyê neguncav ragihîne|الإبلاغ عن صورة غير لائقة
Fotoğraf yöneticiye bildirildi|The photo was reported to the admin|Wêne ji rêveber re hat ragihandin|تم الإبلاغ عن الصورة للمشرف
Bu senin fotoğrafın|This is your own photo|Ev wêneyê te ye|هذه صورتك أنت
Bildirilemedi, sonra yeniden dene|Could not report it, try again later|Nehat ragihandin, paşê dîsa biceribîne|تعذّر الإبلاغ، حاول لاحقًا
Eşya at|Throw item|Tişt bavêje|ارمِ غرضًا
Ne atacaksın?|What will you throw?|Tu yê çi bavêjî?|ماذا سترمي؟
Kime?|At whom?|Li kê?|على مَن؟
Kes|Cut|Bibire|اقطع
Keseceğin kabloya dokun|Touch the wire you want to cut|Destê xwe bide têla ku tu yê bibirî|المس السلك الذي ستقطعه
Son kablo|Last wire|Têla dawî|السلك الأخير
son kabloda|is on the last wire|li ser têla dawî ye|عند السلك الأخير
Sarı kabloyu seçtin|You picked the yellow wire|Te têla zer hilbijart|اخترت السلك الأصفر
Mavi kabloyu seçtin|You picked the blue wire|Te têla şîn hilbijart|اخترت السلك الأزرق
Yeşil kabloyu seçtin|You picked the green wire|Te têla kesk hilbijart|اخترت السلك الأخضر
Altının maç bitince verilir. Erken kalkarsan altın kazanamazsın.|You get your gold when the match ends. Leave early and you earn none.|Zêrê te dema maç biqede tê dayîn. Ger zû rabî, zêr qezenc nakî.|تحصل على ذهبك عند انتهاء المباراة. إذا غادرت مبكرًا فلن تكسب ذهبًا.
Oyun sürüyor. Çıkarsan yerine bot oynar ve altın kazanamazsın.|The game is still on. If you leave, a bot takes over and you earn no gold.|Lîstik didome. Ger derkevî, bot li şûna te dilîze û zêr qezenc nakî.|اللعبة مستمرة. إذا خرجت سيلعب روبوت مكانك ولن تكسب ذهبًا.
Ortak ve fakülte dersleri|Shared and faculty courses|Dersên hevpar û yên fakulteyan|المقررات المشتركة ومقررات الكليات
Favorilerin|Your favourites|Bijareyên te|المفضلة لديك
Favorilere ekle|Add to favourites|Li bijareyan zêde bike|أضف إلى المفضلة
Favorilerden çıkar|Remove from favourites|Ji bijareyan derxe|أزل من المفضلة
Eksik ya da yanlış mı var?|Something missing or wrong?|Tiştek kêm an şaş heye?|هل هناك نقص أو خطأ؟
Not isteği gönder|Request notes|Nîşeyan bixwaze|اطلب ملاحظات
İçerik kaldırma talebi|Content removal request|Daxwaza rakirina naverokê|طلب إزالة محتوى
Aradığın ders ya da konu yoksa yaz.|Tell us if a course or topic is missing.|Heke ders an mijara ku tu lê digerî tune be binivîse.|اكتب لنا إن لم تجد المقرر أو الموضوع.
Notta ya da cevapta gördüğün yanlışı bildir.|Report a mistake in the notes or answers.|Şaşiya ku te di nîşe an bersivê de dît ragihîne.|أبلغ عن خطأ في الملاحظات أو الإجابات.
Sana ait bir içeriğin kaldırılmasını iste.|Ask us to remove content that belongs to you.|Rakirina naveroka ku ya te ye bixwaze.|اطلب إزالة محتوى يخصك.
Hangi dersin notu?|Notes for which course?|Nîşeyên kîjan dersê?|ملاحظات أي مقرر؟
Örneğin: Mukavemet I|For example: Strength of Materials I|Mînak: Mukavemet I|مثال: مقاومة المواد 1
Ne lazım? (isteğe bağlı)|What do you need? (optional)|Çi pêwîst e? (ne mecbûrî)|ماذا تحتاج؟ (اختياري)
Bölümün, sınıfın, eksik konu ya da çıkmış sınav|Your department, year, missing topic or past exam|Beşa te, pola te, mijara kêm an azmûna derketî|قسمك وسنتك والموضوع الناقص أو الامتحان السابق
Hata nerede?|Where is the mistake?|Şaşî li ku ye?|أين الخطأ؟
Ders, ünite ve sayfa|Course, unit and page|Ders, unîte û rûpel|المقرر والوحدة والصفحة
Yanlış olan ne?|What is wrong?|Çi şaş e?|ما الخطأ؟
Doğrusunu biliyorsan onu da yaz|If you know the right answer, add it|Heke tu ya rast dizanî wê jî binivîse|إن كنت تعرف الصواب فاكتبه أيضًا
Hangi içerik?|Which content?|Kîjan naverok?|أي محتوى؟
Ders adı ya da sayfanın bağlantısı|Course name or page link|Navê dersê an girêdana rûpelê|اسم المقرر أو رابط الصفحة
Neden kaldırılmalı?|Why should it be removed?|Çima divê bê rakirin?|لماذا يجب إزالته؟
İçeriğin sahibiysen bunu belirt, sana dönebilelim|If you own it, say so and we will get back to you|Heke xwediyê naverokê tu yî bibêje, da ku em li te vegerin|إن كنت صاحب المحتوى فاذكر ذلك لنعود إليك
E-posta uygulaman hazır mesajla açılır, göndermek sana kalır.|Your email app opens with the message ready; you press send.|Sepana te ya e-nameyê bi peyama amade vedibe; şandin li ser te ye.|يُفتح تطبيق البريد برسالة جاهزة، والإرسال عليك.
E-postayı hazırla|Prepare the email|E-nameyê amade bike|جهّز الرسالة
Metni kopyala|Copy the text|Nivîsê kopî bike|انسخ النص
Bütün not|Full notes|Hemû nîşe|الملاحظات كاملة
Sınav özeti|Exam summary|Kurteya azmûnê|ملخص الامتحان
Hızlı tekrar|Quick review|Dubarekirina bilez|مراجعة سريعة
Konu özetleri|Topic summaries|Kurteyên mijaran|ملخصات المواضيع
Sonuna kadar okudun|You read it to the end|Te heta dawiyê xwend|قرأته حتى النهاية
Okuyucuyu kapat|Close reader|Xwîner bigire|أغلق القارئ
Gece okuma|Night reading|Xwendina şevê|القراءة الليلية
Bu sayfaya yer imi koy|Bookmark this page|Vê rûpelê nîşan bike|ضع إشارة على هذه الصفحة
Yer imini kaldır|Remove bookmark|Nîşanê rake|أزل الإشارة
Yer imlerin|Your bookmarks|Nîşankirinên te|إشاراتك المرجعية
Yukarıdaki şerit simgesine dokununca bulunduğun sayfa buraya eklenir.|Tap the ribbon icon above to add the current page here.|Dema tu li îkona şerîtê ya jorîn bidî, rûpela ku tu lê yî li vir tê zêdekirin.|المس رمز الشريط في الأعلى لإضافة الصفحة الحالية هنا.
Bu sayfada hata bildir|Report a mistake on this page|Şaşiya li ser vê rûpelê ragihîne|أبلغ عن خطأ في هذه الصفحة
Sayfaya git|Go to page|Here rûpelê|اذهب إلى الصفحة
Not sayfaları|Note pages|Rûpelên nîşeyê|صفحات الملاحظات
Uzaklaştır|Zoom out|Dûr bixe|تصغير
Not açılıyor…|Opening notes…|Nîşe vedibe…|جارٍ فتح الملاحظات…
Not açılamadı|Could not open the notes|Nîşe venebû|تعذّر فتح الملاحظات
İnternetini kontrol edip yeniden dene ya da PDF'yi ayrı aç.|Check your connection and try again, or open the PDF separately.|Înterneta xwe kontrol bike û dîsa biceribîne, an PDF'yê cuda veke.|تحقق من اتصالك وحاول مجددًا أو افتح ملف PDF منفصلًا.
Bilgisayarındaki indirme programı (örneğin IDM) PDF'yi kendine aldı. Programın ayarlarında bu siteyi hariç tut ya da PDF'yi ayrı aç.|A download manager on your computer (such as IDM) took over the PDF. Exclude this site in its settings or open the PDF separately.|Bernameya daxistinê ya kompûtera te (mînak IDM) PDF girt ser xwe. Di mîhengên wê de vê malperê derxe an PDF'yê cuda veke.|استولى برنامج التنزيل في حاسوبك (مثل IDM) على ملف PDF. استثنِ هذا الموقع من إعداداته أو افتح الملف منفصلًا.
PDF'yi ayrı aç|Open the PDF separately|PDF'yê cuda veke|افتح PDF منفصلًا
Yemek ara|Search for a dish|Li xwarinê bigere|ابحث عن طبق
Hangi gün çıkıyor?|Which day is it served?|Kîjan rojê derdikeve?|في أي يوم يُقدَّم؟
Yemek ara, hangi gün çıkıyor?|Search a dish: which day is it?|Li xwarinê bigere: kîjan rojê ye?|ابحث عن طبق: في أي يوم؟
Gün seç|Choose a day|Rojekê hilbijêre|اختر يومًا
Fiyat yok|No price|Biha tune|لا يوجد سعر
Kahvaltı açık|Breakfast is open|Taştê vekirî ye|الفطور متاح الآن
Akşam yemeği açık|Dinner is open|Şîv vekirî ye|العشاء متاح الآن
Kahvaltı 06.30’da|Breakfast at 06.30|Taştê di 06.30’an de|الفطور الساعة 06.30
Akşam yemeği 16.00’da|Dinner at 16.00|Şîv di 16.00’an de|العشاء الساعة 16.00
Yarın kahvaltı 06.30’da|Breakfast tomorrow at 06.30|Sibe taştê di 06.30’an de|الفطور غدًا الساعة 06.30
Yayımlanan menülerde bu yemek yok.|This dish is not on the published menus.|Ev xwarin di menuyên weşandî de tune.|هذا الطبق غير موجود في القوائم المنشورة.
Sevdiğin yemekler yakında çıkmıyor.|Your favourite dishes are not coming up soon.|Xwarinên ku tu jê hez dikî di demeke nêz de dernakevin.|أطباقك المفضلة ليست في القوائم القريبة.
Sevdiğin yemeği ara, kalbine dokun; çıkacağı gün burada görünsün.|Search for a dish you like and tap its heart; the day it is served will show here.|Li xwarina ku jê hez dikî bigere, li dilê wê bitikîne; roja ku derdikeve li vir xuya bibe.|ابحث عن طبق تحبه والمس القلب، وسيظهر هنا يوم تقديمه.
Adres, ulaşım ve harita|Address, getting there and map|Navnîşan, gihîştin û nexşe|العنوان والوصول والخريطة
Mesafeler karayoluyla yaklaşıktır; adres Fırat Üniversitesi kayıt duyurusundan alınmıştır.|Distances are approximate, by road; the address is from Fırat University's registration notice.|Dûrahî bi rê û texmînî ne; navnîşan ji daxuyaniya qeydê ya Zanîngeha Firatê hatiye girtin.|المسافات تقريبية برًّا، والعنوان مأخوذ من إعلان التسجيل في جامعة الفرات.
Sevdiklerime ekle|Add to favourites|Li bijareyên min zêde bike|أضف إلى المفضلة
Menüyü paylaş|Share the menu|Menuyê parve bike|مشاركة القائمة
Paylaşılacak menü görseli|Menu image to share|Wêneyê menuyê ji bo parvekirinê|صورة القائمة للمشاركة
Vampir Köylü|Vampires and Villagers|Vampîr û Gundî|مصاصو الدماء والقرويون
Sınıfça telefonlardan oynanır, roller gizlidir.|The whole class plays on phones, roles stay secret.|Tevahiya polê bi telefonan dilîze, rol veşartî ne.|يلعبها الصف كله من الهواتف، والأدوار سرية.
5–60 kişilik|5–60 players|5–60 kes|5–60 لاعباً
Vampir|Vampire|Vampîr|مصاص دماء
Köylü|Villager|Gundî|قروي
Doktor|Doctor|Doktor|طبيب
Büyücü|Seer|Efsûnger|عرّاف
Geceleri öbür vampirlerle ortak birini seçersiniz. Gündüz köylü gibi davran.|At night you and the other vampires pick one person together. By day, act like a villager.|Şevê tu û vampîrên din bi hev re kesekî hildibijêrin. Rojê wek gundiyekî tevbigere.|ليلاً تختار مع بقية مصاصي الدماء شخصاً واحداً. ونهاراً تصرّف كقروي.
Gündüz vampirleri bulmaya çalış. Gece kimden şüphelendiğini işaretle.|Try to find the vampires by day. At night, mark who you suspect.|Rojê hewl bide vampîran bibînî. Şevê nîşan bide ku tu ji kê guman dikî.|حاول كشف مصاصي الدماء نهاراً. وليلاً حدّد من تشك فيه.
Her gece bir kişiyi koru. Aynı kişiyi üst üste iki gece koruyamazsın.|Protect one person each night. You cannot protect the same person two nights in a row.|Her şev kesekî biparêze. Tu nikarî du şevan li pey hev heman kesî biparêzî.|احمِ شخصاً كل ليلة. لا يمكنك حماية الشخص نفسه ليلتين متتاليتين.
Her gece merak ettiğin bir kişinin rolünü öğren.|Each night, learn the role of one person you are curious about.|Her şev rola kesekî ku tu meraq dikî hîn bibe.|اكتشف كل ليلة دور شخص يثير فضولك.
Bu kodla açık bir oda yok|There is no open room with this code|Bi vê kodê odeyeke vekirî tune|لا توجد غرفة مفتوحة بهذا الرمز
Bu oyun başlamış, yeni oyuncu alınmıyor|This game has started, no new players can join|Ev lîstik dest pê kiriye, lîstikvanên nû nayên girtin|بدأت هذه اللعبة ولا تقبل لاعبين جدداً
Oda dolu|The room is full|Ode tije ye|الغرفة ممتلئة
Hakem odayı kilitledi|The host locked the room|Hakem ode kilît kir|أقفل الحكم الغرفة
Bu ad odada var, başka bir ad yaz|This name is taken in the room, enter another|Ev nav di odeyê de heye, navekî din binivîse|هذا الاسم مستخدم في الغرفة، اكتب اسماً آخر
Bu ad kullanılamıyor, başka bir ad yaz|This name cannot be used, enter another|Ev nav nayê bikaranîn, navekî din binivîse|لا يمكن استخدام هذا الاسم، اكتب اسماً آخر
Hakem seni oyundan çıkardı|The host removed you from the game|Hakem tu ji lîstikê derxistî|أخرجك الحكم من اللعبة
Oyundan çıktın|You left the game|Tu ji lîstikê derketî|خرجت من اللعبة
Hakem odayı kapattı|The host closed the room|Hakem ode girt|أغلق الحكم الغرفة
Hakem odayı kapattı.|The host closed the room.|Hakem ode girt.|أغلق الحكم الغرفة.
Oyun başka bir sekmede açıldı|The game was opened in another tab|Lîstik di hilpekîneke din de hat vekirin|فُتحت اللعبة في علامة تبويب أخرى
Çok sık denedin, biraz bekle|Too many tries, wait a little|Te pir caran ceriband, hinekî bisekine|محاولات كثيرة، انتظر قليلاً
Şu an çok oda açık, biraz sonra dene|Too many rooms are open right now, try again soon|Niha pir ode vekirî ne, piştî demekê biceribîne|هناك غرف كثيرة مفتوحة الآن، حاول بعد قليل
Oda kurmak için giriş yap|Sign in to open a room|Ji bo vekirina odeyê têkeve|سجّل الدخول لإنشاء غرفة
Bağlanılamadı, yeniden dene|Could not connect, try again|Girêdan çênebû, dîsa biceribîne|تعذر الاتصال، حاول مجدداً
Ses ayarları|Sound settings|Mîhengên deng|إعدادات الصوت
Müzik ve ortam|Music and ambience|Muzîk û hawîrdor|الموسيقى والأجواء
Adını yaz, köye gir.|Enter your name and join the village.|Navê xwe binivîse, têkeve gund.|اكتب اسمك وادخل القرية.
Sınıfta, 5–60 kişi, herkes kendi telefonunda.|In class, 5–60 people, everyone on their own phone.|Li polê, 5–60 kes, her kes bi telefona xwe.|في الصف، 5–60 شخصاً، كلٌّ من هاتفه.
Oyun kodu|Game code|Koda lîstikê|رمز اللعبة
Adın|Your name|Navê te|اسمك
Köye gir|Join the village|Têkeve gund|ادخل القرية
Hakem ol, oda kur|Be the host, open a room|Bibe hakem, ode veke|كن الحكم وأنشئ غرفة
Hakem odayı kurar ve oyunu yönetir. Rolleri sunucu gizlice dağıtır.|The host opens the room and runs the game. The server deals the roles in secret.|Hakem odeyê vedike û lîstikê birêve dibe. Rolan server bi dizî belav dike.|ينشئ الحكم الغرفة ويدير اللعبة، ويوزع الخادم الأدوار سراً.
Gece vampirler ortak birini seçer, doktor bir kişiyi korur, büyücü birinin rolünü öğrenir.|At night the vampires pick one person, the doctor protects someone and the seer learns a role.|Şevê vampîr bi hev re kesekî hildibijêrin, doktor kesekî diparêze, efsûnger rola kesekî hîn dibe.|ليلاً يختار مصاصو الدماء شخصاً، ويحمي الطبيب شخصاً، ويكتشف العرّاف دور أحدهم.
Gündüz konuşur, gizli oyla birini köyden gönderirsiniz.|By day you talk, then send someone away by secret vote.|Rojê hûn diaxivin û bi dengdana veşartî kesekî ji gund dişînin.|نهاراً تتناقشون ثم تُخرجون شخصاً من القرية بتصويت سري.
Vampirler bitince köy, sayıları kalanlara eşitlenince vampirler kazanır.|The village wins when no vampires are left. The vampires win when they equal the rest.|Dema vampîr neman gund, dema hejmara wan bi yên mayî re wekhev bû vampîr bi ser dikevin.|تفوز القرية عندما ينتهي مصاصو الدماء، ويفوزون هم عندما يتساوى عددهم مع الباقين.
Oyun kodu 5 harf ya da rakamdır|The game code is 5 letters or digits|Koda lîstikê 5 tîp an hejmar e|رمز اللعبة مكوّن من 5 أحرف أو أرقام
İnternet bağlantın yok|You are offline|Girêdana te ya înternetê tune|لا يوجد اتصال بالإنترنت
Bu kişiyi seçemezsin|You cannot pick this person|Tu nikarî vî kesî hilbijêrî|لا يمكنك اختيار هذا الشخص
Hakem oyunu durdurdu|The host paused the game|Hakem lîstik rawestand|أوقف الحكم اللعبة مؤقتاً
Hakemin bağlantısı koptu, dönünce oyun sürecek|The host lost connection, the game continues when they return|Girêdana hakem qut bû, dema vegere lîstik dê bidome|انقطع اتصال الحكم، وستستمر اللعبة عند عودته
Bağlantısı kopan oyuncu bekleniyor|Waiting for a disconnected player|Li benda lîstikvanê ku girêdana wî qut bûye ne|بانتظار لاعب انقطع اتصاله
Oyuncular|Players|Lîstikvan|اللاعبون
Elendin, artık izliyorsun. Rolünü söyleme, ipucu verme.|You are out and now watching. Do not reveal your role or give hints.|Tu derketî, êdî temaşe dikî. Rola xwe nebêje, serenaxê nede.|خرجت من اللعبة وأنت الآن متفرج. لا تكشف دورك ولا تعطِ تلميحات.
Köydesin|You are in the village|Tu li gund î|أنت في القرية
Hakem başlatınca kartın gelecek.|Your card arrives when the host starts.|Dema hakem dest pê bike karta te dê bê.|ستصلك بطاقتك عندما يبدأ الحكم.
Kartın geldi|Your card is here|Karta te hat|وصلت بطاقتك
Kimse görmeden kartını basılı tut.|Press and hold your card where no one can see.|Bêyî ku kes bibîne karta xwe pêl bike û bigire.|اضغط مطولاً على بطاقتك دون أن يراك أحد.
Basılı tut|Press and hold|Pêl bike û bigire|اضغط مطولاً
Rolünü görenler|Seen their role|Yên rola xwe dîtine|من رأوا أدوارهم
Rolümü gördüm|I have seen my role|Min rola xwe dît|رأيت دوري
Oy verdin|You voted|Te deng da|لقد صوّتَّ
Seçimini yaptın. Kartların yalnızca basılı tutunca açılır.|You have chosen. Your cards open only while you hold them.|Te hilbijart. Kartên te tenê dema tu pêl dikî vedibin.|لقد اخترت. لا تُفتح بطاقاتك إلا أثناء الضغط عليها.
Kime oy verdiğini yalnızca hakem görür.|Only the host sees who you voted for.|Tenê hakem dibîne ku te deng da kê.|الحكم وحده يرى لمن صوّتّ.
Rolün|Your role|Rola te|دورك
Bu gece|Tonight|Îşev|هذه الليلة
Seçimini yapanlar|Have chosen|Yên hilbijartine|من اختاروا
İkinci oylama|Second vote|Dengdana duyem|التصويت الثاني
Oylama|Voting|Dengdan|التصويت
Oylar eşit çıktı. Yalnızca bu kişilerden birini seç.|The vote was tied. Pick only one of these people.|Deng wekhev derketin. Tenê yek ji van kesan hilbijêre.|تعادلت الأصوات. اختر واحداً من هؤلاء فقط.
Oylar eşit çıktı. Yalnızca bu kişiler arasından seçin.|The vote was tied. Choose only among these people.|Deng wekhev derketin. Tenê ji nav van kesan hilbijêrin.|تعادلت الأصوات. اختاروا من بين هؤلاء فقط.
Kim köyden gitsin? Oylar gizli.|Who should leave the village? Votes are secret.|Kî ji gund here? Deng veşartî ne.|من يغادر القرية؟ التصويت سري.
Kartında bu geceki görevin yazıyor. Sonra bir isim seç.|Your card shows tonight's task. Then pick a name.|Li ser karta te erka îşev heye. Paşê navekî hilbijêre.|مهمة الليلة مكتوبة على بطاقتك. ثم اختر اسماً.
Seçimimi onayla|Confirm my choice|Hilbijartina min piştrast bike|تأكيد اختياري
Oyumu ver|Cast my vote|Dengê xwe bide|أدلِ بصوتي
Oy verenler|Have voted|Yên deng dane|من صوّتوا
Sabah oldu|Morning has come|Bû sibe|حل الصباح
Bu gece sen elendin.|You were eliminated last night.|Îşev tu derketî.|لقد أُقصيت هذه الليلة.
Bu gece köyden ayrıldı.|Left the village last night.|Îşev ji gund derket.|غادر القرية هذه الليلة.
Herkes sağ salim|Everyone is safe|Her kes sax û silamet e|الجميع بخير
Bu gece kimse elenmedi.|No one was eliminated last night.|Îşev kes derneket.|لم يُقصَ أحد هذه الليلة.
Tartışma|Discussion|Gotûbêj|النقاش
Kim vampir olabilir? Konuşun, dinleyin, ikna edin.|Who could be a vampire? Talk, listen, persuade.|Kî dikare vampîr be? Biaxivin, guhdarî bikin, îqna bikin.|من قد يكون مصاص دماء؟ تحدثوا واستمعوا وأقنعوا.
Kim vampir olabilir?|Who could be a vampire?|Kî dikare vampîr be?|من قد يكون مصاص دماء؟
Köy kararını verdi|The village has decided|Gund biryara xwe da|قررت القرية
Oylamayla sen elendin.|You were voted out.|Bi dengdanê tu derketî.|أُقصيت بالتصويت.
Oylamayla köyden gönderildi.|Voted out of the village.|Bi dengdanê ji gund hat şandin.|أُخرج من القرية بالتصويت.
Köy karar veremedi|The village could not decide|Gund nekarî biryarê bide|لم تستطع القرية أن تقرر
Kimse gitmedi|No one left|Kes neçû|لم يغادر أحد
Oylar yine eşit kaldı ya da kimse oy vermedi.|The votes were tied again or no one voted.|Deng dîsa wekhev man an kesî deng neda.|تعادلت الأصوات مجدداً أو لم يصوّت أحد.
Vampirler kazandı|The vampires won|Vampîr bi ser ketin|فاز مصاصو الدماء
Köy kazandı|The village won|Gund bi ser ket|فازت القرية
Burada kal: hakem yeni oyunu kurunca kendiliğinden katılırsın.|Stay here: you join automatically when the host sets up a new game.|Li vir bimîne: dema hakem lîstika nû ava bike tu bixweber tevlî dibî.|ابقَ هنا: ستنضم تلقائياً عندما يبدأ الحكم لعبة جديدة.
Bu gece onu seçtin.|You picked them tonight.|Îşev te ew hilbijart.|اخترته هذه الليلة.
Bu gece onu koruyorsun.|You are protecting them tonight.|Îşev tu wî diparêzî.|أنت تحميه هذه الليلة.
Ondan şüphelendin. Bunu yalnızca hakem görür.|You suspected them. Only the host sees this.|Tu jê ketî gumanê. Vê tenê hakem dibîne.|شككت فيه. الحكم وحده يرى ذلك.
Öbür vampirler|The other vampires|Vampîrên din|بقية مصاصي الدماء
seçti:|picked:|hilbijart:|اختار:
henüz seçmedi|has not picked yet|hê hilnebijartiye|لم يختر بعد
Tek vampir sensin|You are the only vampire|Tenê vampîr tu yî|أنت مصاص الدماء الوحيد
Öğrendiklerin|What you learned|Tiştên tu hîn bûyî|ما اكتشفته
Dün gece koruduğun|Protected last night|Yê te şeva borî parast|من حميته الليلة الماضية
Oyundan çıkmak için geri düğmesine yeniden dokun|Tap back again to leave the game|Ji bo derketina ji lîstikê dîsa pêl bişkoka paş bike|اضغط زر الرجوع مجدداً للخروج من اللعبة
Köye dönülüyor|Returning to the village|Vegera gund|العودة إلى القرية
Tam ekran|Full screen|Dîmendera tije|ملء الشاشة
Tahta ekranı|Board screen|Dîmendera textê|شاشة السبورة
Bağlan|Connect|Girê bide|اتصال
Hakem bekleniyor|Waiting for the host|Li benda hakem in|بانتظار الحكم
Oyun durduruldu|Game paused|Lîstik hat rawestandin|أُوقفت اللعبة مؤقتاً
Karekodu okut ya da adresi açıp kodu yaz.|Scan the QR code, or open the address and enter the code.|Karekodê bixwîne an navnîşanê veke û kodê binivîse.|امسح رمز QR أو افتح العنوان واكتب الرمز.
Kartlar dağıtıldı|The cards are dealt|Kart hatin belavkirin|وُزعت البطاقات
Kartını kimseye göstermeden basılı tut.|Press and hold your card without showing anyone.|Karta xwe bêyî ku nîşanî kesî bidî pêl bike û bigire.|اضغط مطولاً على بطاقتك دون أن تريها لأحد.
Herkes telefonuna baksın, kimse konuşmasın.|Eyes on your phones, no talking.|Bila her kes li telefona xwe binêre, kes neaxive.|لينظر الجميع إلى هواتفهم دون كلام.
Roller dağıtıldı|The roles are dealt|Rol hatin belavkirin|وُزعت الأدوار
Gece|Night|Şev|الليل
Sabah|Morning|Sibe|الصباح
Karar|Decision|Biryar|القرار
Herkes kartına bakıyor.|Everyone is looking at their card.|Her kes li karta xwe dinêre.|الجميع ينظر إلى بطاقته.
Vampirler, doktor ve büyücü seçim yapıyor.|The vampires, doctor and seer are choosing.|Vampîr, doktor û efsûnger hildibijêrin.|مصاصو الدماء والطبيب والعرّاف يختارون.
Gecenin sonucu açıklanıyor.|The night's result is being announced.|Encama şevê tê ragihandin.|تُعلن نتيجة الليل.
Söz oyuncularda.|The players have the floor.|Gotin ya lîstikvanan e.|الكلمة للاعبين.
Gizli oylama sürüyor.|Secret voting is under way.|Dengdana veşartî didome.|التصويت السري جارٍ.
Oylamanın sonucu açıklanıyor.|The vote result is being announced.|Encama dengdanê tê ragihandin.|تُعلن نتيجة التصويت.
Hakem ekranı gizli|Host screen hidden|Dîmendera hakem veşartî ye|شاشة الحكم مخفية
Ekranı göster|Show the screen|Dîmenderê nîşan bide|إظهار الشاشة
Oyunu sen yönet|You run the game|Tu lîstikê birêve bibe|أدِر اللعبة بنفسك
Rolleri, seçimleri ve oyları yalnızca sen görürsün. Oyuncular giriş yapmadan kodla katılır.|Only you see the roles, choices and votes. Players join with a code, no sign-in.|Rol, hilbijartin û dengan tenê tu dibînî. Lîstikvan bê têketin bi kodê tevlî dibin.|أنت وحدك ترى الأدوار والاختيارات والأصوات. ينضم اللاعبون بالرمز دون تسجيل دخول.
Oyuncu olarak katıl|Join as a player|Wek lîstikvan tevlî bibe|انضم كلاعب
Oyun sunucusuna ulaşılamadı, yeniden dene|Could not reach the game server, try again|Negihişt servera lîstikê, dîsa biceribîne|تعذر الوصول إلى خادم اللعبة، حاول مجدداً
Oda kapandı|The room is closed|Ode hat girtin|أُغلقت الغرفة
Bağlantın koptu, oyun duraklatıldı. Yeniden bağlanılıyor|You lost connection and the game is paused. Reconnecting|Girêdana te qut bû, lîstik rawestiya. Dîsa tê girêdan|انقطع اتصالك وتوقفت اللعبة. تجري إعادة الاتصال
Oyunu durdurdun|You paused the game|Te lîstik rawestand|أوقفت اللعبة مؤقتاً
Kopan oyuncu bekleniyor, dönünce süre kendiliğinden sürer|Waiting for the disconnected player, the clock resumes when they return|Li benda lîstikvanê qutbûyî ne, dema vegere dem bixweber didome|بانتظار اللاعب المنقطع، ويستأنف الوقت تلقائياً عند عودته
Oyuncular karekodu okutsun ya da kodu yazsın|Players scan the QR code or enter the code|Bila lîstikvan karekodê bixwînin an kodê binivîsin|ليمسح اللاعبون رمز QR أو يكتبوا الرمز
Tahta ekranını aç|Open the board screen|Dîmendera textê veke|افتح شاشة السبورة
Deneme oyuncusu ekle|Add a test player|Lîstikvanê ceribandinê lê zêde bike|أضف لاعباً تجريبياً
Rolleri dağıt ve başlat|Deal the roles and start|Rolan belav bike û dest pê bike|وزّع الأدوار وابدأ
Odayı kapat|Close the room|Odeyê bigire|أغلق الغرفة
Oda kilitli, kilidi aç|Room locked, unlock it|Ode kilîtkirî ye, veke|الغرفة مقفلة، افتحها
Yeni girişi kapat|Lock the room|Têketinên nû bigire|أوقف الانضمام
deneme|test|ceribandin|تجريبي
koptu|offline|qut bû|منقطع
Henüz kimse katılmadı.|No one has joined yet.|Hê kes tevlî nebûye.|لم ينضم أحد بعد.
Roller|Roles|Rol|الأدوار
Sayılar kişi sayısına göre kendiliğinden ayarlanıyor.|The numbers adjust to the player count.|Hejmar li gorî hejmara lîstikvanan bixweber têne sazkirin.|تُضبط الأعداد تلقائياً حسب عدد اللاعبين.
Önerilen sayılara dön|Use the suggested numbers|Vegere hejmarên pêşniyarkirî|العودة إلى الأعداد المقترحة
Başlamak için en az 5 oyuncu gerekir|At least 5 players are needed to start|Ji bo destpêkê herî kêm 5 lîstikvan pêwîst in|يلزم 5 لاعبين على الأقل للبدء
Vampir sayısı oyuncuların yarısından az olmalı|Vampires must be fewer than half the players|Divê hejmara vampîran ji nîvê lîstikvanan kêmtir be|يجب أن يكون عدد مصاصي الدماء أقل من نصف اللاعبين
Rol sayısı oyuncu sayısını geçiyor|There are more roles than players|Hejmara rolan ji ya lîstikvanan zêdetir e|عدد الأدوار أكبر من عدد اللاعبين
Oyunun geçmişi|Game history|Dîroka lîstikê|سجل اللعبة
Roller aşağıda. İstersen sınıfa sen açıkla.|The roles are below. You can announce them to the class.|Rol li jêr in. Eger bixwazî tu ji polê re eşkere bike.|الأدوار في الأسفل. يمكنك إعلانها للصف.
Oylamaya geç|Go to voting|Derbasî dengdanê bibe|انتقل إلى التصويت
Geceyi bitir|End the night|Şevê biqedîne|أنهِ الليل
Oylamayı bitir|End the voting|Dengdanê biqedîne|أنهِ التصويت
Sonraki aşama|Next phase|Qonaxa din|المرحلة التالية
Sürdür|Resume|Bidomîne|استئناف
30 saniye|30 seconds|30 çirke|30 ثانية
Kopanı bekle|Wait for offline|Li benda qutbûyî be|انتظر المنقطع
Hakem ekranı gizle|Hide host screen|Dîmendera hakem veşêre|إخفاء شاشة الحكم
Yaşayan|In the game|Yên mayî|الباقون
Kopan|Offline|Qutbûyî|المنقطعون
Rolünü gören|Seen their role|Yên rola xwe dîtine|من رأوا أدوارهم
Seçimini yapan|Have chosen|Yên hilbijartine|من اختاروا
Oy veren|Have voted|Yên deng dane|من صوّتوا
Vampirlerin seçimi|The vampires' choice|Hilbijartina vampîran|اختيار مصاصي الدماء
Oylar|Votes|Deng|الأصوات
Dün gece|Last night|Şeva borî|الليلة الماضية
Çıktı|Left|Derket|خرج
Kartını gördü|Saw the card|Karta xwe dît|رأى بطاقته
Bekleniyor|Waiting|Tê payîn|بالانتظار
Oy veren olmadı|No one voted|Kesî deng neda|لم يصوّت أحد
gönderildi|sent away|hat şandin|أُخرج
Çıkan|Left|Yê derketî|الخارج
Vampirler:|Vampires:|Vampîr:|مصاصو الدماء:
Vampirler seçim yapmadı|The vampires made no choice|Vampîran hilnebijart|لم يختر مصاصو الدماء أحداً
Korunan:|Protected:|Yê parastî:|المحمي:
Büyücünün baktığı:|Seen by the seer:|Yê efsûnger lê nêrî:|من رآه العرّاف:
Kimse elenmedi|No one was eliminated|Kes derneket|لم يُقصَ أحد
Emin misin? Yeniden dokun|Are you sure? Tap again|Tu piştrast î? Dîsa pêl bike|هل أنت متأكد؟ اضغط مجدداً
Oyundan çıkarılırsa bu oyuna geri dönemez.|Once removed, they cannot return to this game.|Heke bê derxistin nikare vegere vê lîstikê.|إذا أُخرج فلن يستطيع العودة إلى هذه اللعبة.
Çoğu internet yokken de oynanır, reklam yok.|Most play offline too, no ads.|Piraniya wan bê înternet jî tên lîstin, reklam tune.|معظمها يعمل دون إنترنت، وبلا إعلانات.
Odaya katılma karekodu|QR code to join the room|Karekoda tevlîbûna odeyê|رمز QR للانضمام إلى الغرفة
Oyundan çıkar|Remove from game|Ji lîstikê derxe|أخرجه من اللعبة
`,

  /* {n} = sayı, {a} = metin (sözlükten geçirilir), {b} = metin (aynen). [Türkçe, English, Kurdî, العربية] */
  kaliplar: [
    ["{n} kişi köyde", "{n} people in the village", "{n} kes li gund in", "{n} في القرية"], ["Gece {n}", "Night {n}", "Şev {n}", "الليلة {n}"], ["{n} oyuncu", "{n} players", "{n} lîstikvan", "{n} لاعبين"],
    ["{a} azalt", "Decrease: {a}", "Kêm bike: {a}", "إنقاص: {a}"], ["{a} artır", "Increase: {a}", "Zêde bike: {a}", "زيادة: {a}"],
    ["{b}–{c} tarihleri arasında yurdumuzda ({d}) menüsü verilecektir.", "Between {b} and {c} our dorm serves this menu: {d}.", "Di navbera {b} û {c} de li wargeha me ev menu tê dayîn: {d}.", "بين {b} و{c} تُقدَّم في سكننا هذه القائمة: {d}."],
    ["{n} oyuncu bulundu", "{n} players found", "{n} lîstikvan hatin dîtin", "تم العثور على {n} لاعبين"],
    ["{n}. oldun", "You came {n}", "Tu bûyî yê {n}.", "حللت في المركز {n}"],
    ["{n}. soru", "Question {n}", "Pirsa {n}.", "السؤال {n}"],
    ["İlk 10’a {n} puan kaldı", "{n} points to the top 10", "{n} puan ji bo 10ên pêşîn ma", "بقي {n} نقطة لدخول أول 10"],
    ["İlk 10’a {n} ms kaldı", "{n} ms to the top 10", "{n} ms ji bo 10ên pêşîn ma", "بقي {n} مللي ثانية لدخول أول 10"],
    ["Öndekine {n} puan kaldı", "{n} points to the next player", "{n} puan ji bo yê pêş te ma", "بقي {n} نقطة للاعب الذي أمامك"],
    ["Öndekine {n} ms kaldı", "{n} ms to the next player", "{n} ms ji bo yê pêş te ma", "بقي {n} مللي ثانية للاعب الذي أمامك"],
    ["{n} basamak çıktın", "Up {n} places", "Tu {n} rêzan bilind bûyî", "تقدمت {n} مراتب"],
    ["{n} kez oynadın", "Played {n} times", "Te {n} caran lîst", "لعبت {n} مرات"],
    ["{n} sa {m} dk", "{n} h {m} min", "{n} st {m} deq", "{n} س {m} د"],
    ["{n} sa", "{n} h", "{n} st", "{n} س"],
    ["{n} sa {m} dk boş", "{n} h {m} min free", "{n} st {m} deq vala", "فراغ {n} س {m} د"],
    ["{n} sa boş", "{n} h free", "{n} st vala", "فراغ {n} س"],
    ["{n} dk boş", "{n} min free", "{n} deq vala", "فراغ {n} دقيقة"],
    ["Şube {n}", "Section {n}", "Şax {n}", "الشعبة {n}"],
    ["{b} grubu", "Group {b}", "Koma {b}", "مجموعة {b}"],
    ["{n}. öğretim", "Session {n}", "Perwerdeya {n}.", "الدوام {n}"],
    ["{n}. sınıf dersleri", "Year {n} courses", "Dersên pola {n}", "مواد السنة {n}"],
    ["{n} yıldız verdin", "You gave {n} stars", "Te {n} stêrk dan", "منحت {n} نجوم"],
    ["{n} kişi bu menüye baktı", "{n} people viewed this menu", "{n} kes li vê menuyê nihêrîn", "شاهد {n} شخصًا هذه القائمة"],
    ["{b} tarihine kadar sürüyor, başarılar", "Until {b}, good luck", "Heta {b} didome, serkeftin", "حتى {b}، بالتوفيق"],
    ["{b} tarihinde başlıyor ({n} gün)", "Starts {b} ({n} days)", "{b} dest pê dike ({n} roj)", "يبدأ {b} (بعد {n} يومًا)"],
    ["Bugün · {a}", "Today · {a}", "Îro · {a}", "اليوم · {a}"],
    ["Ulu Önder Mustafa Kemal Atatürk'ü aramızdan ayrılışının {n}. yılında rahmet, minnet ve özlemle anıyoruz.", "We remember Mustafa Kemal Atatürk with gratitude and longing, {n} years after his passing.", "Em Mustafa Kemal Atatürk di {n}. salvegera koça wî ya dawî de bi minetdarî û bêrîkirin bi bîr tînin.", "نستذكر مصطفى كمال أتاتورك بامتنان وشوق بعد {n} عامًا على رحيله."],
    ["{n} sana sağlık, başarı ve bol mutluluk getirsin.", "May {n} bring you health, success and happiness.", "Bila {n} ji te re tenduristî, serkeftin û bextewarî bîne.", "نتمنى أن يحمل لك عام {n} الصحة والنجاح والسعادة."],
    ["Ramazan'ın {n}. günü", "Day {n} of Ramadan", "Roja {n}. a Remezanê", "اليوم {n} من رمضان"],
    ["{n}/{m}. gün", "Day {n}/{m}", "Roj {n}/{m}", "اليوم {n}/{m}"],
    ["{a} {n}. gün", "{a}, day {n}", "{a}, roja {n}.", "{a}، اليوم {n}"],
    ["{n}. gün", "Day {n}", "Roja {n}.", "اليوم {n}"],
    ["Ulusal Egemenlik ve Çocuk Bayramımızın {n}. yılı kutlu olsun.", "Happy {n}th anniversary of National Sovereignty and Children's Day.", "Salvegera {n}. a Cejna Serweriya Neteweyî û Zarokan pîroz be.", "الذكرى {n} لعيد السيادة الوطنية والطفل مباركة."],
    ["Atatürk'ü Anma, Gençlik ve Spor Bayramımızın {n}. yılı kutlu olsun.", "Happy {n}th anniversary of Youth and Sports Day.", "Salvegera {n}. a Cejna Ciwan û Werzişê pîroz be.", "الذكرى {n} لعيد الشباب والرياضة مباركة."],
    ["Büyük Zafer'in {n}. yıl dönümü kutlu olsun.", "Happy {n}th anniversary of the Great Victory.", "Salvegera {n}. a Serkeftina Mezin pîroz be.", "الذكرى {n} للنصر الكبير مباركة."],
    ["{n}. öğretim için bu sınıfın programı yayımlanmamış.", "No timetable has been published for this year ({n}).", "Ji bo vê polê bernameya ferma {n}. nehatiye weşandin.", "لم يُنشر جدول هذه السنة ({n})."],
    ["Her hesabın tek bir adı olur, başkası aynı adı alamaz. Adını {n} günde bir değiştirebilirsin.", "Each account has one name and nobody else can take it. You can change yours every {n} days.", "Her hesab navekî tenê heye, kesekî din nikare heman navî bigire. Tu dikarî {n} rojan carekê navê xwe biguherî.", "لكل حساب اسم واحد لا يمكن لغيرك أخذه. يمكنك تغيير اسمك كل {n} أيام."],
    ["Yorum yazma cezan var. Yaklaşık {n} gün sonra ({b}) tekrar yazabilirsin.", "You are banned from commenting. You can write again in about {n} days ({b}).", "Cezayê te yê şîroveyê heye. Tu dikarî piştî nêzîkî {n} rojan ({b}) dîsa binivîsî.", "أنت ممنوع من التعليق. يمكنك الكتابة مجددًا بعد حوالي {n} أيام ({b})."],
    ["%{n} başarı", "{n}% correct", "Serkeftin %{n}", "نجاح {n}%"],
    ["{n} doğru · {m} yanlış", "{n} correct · {m} wrong", "{n} rast · {m} şaş", "{n} صحيح · {m} خطأ"],
    ["{n} hata", "{n} mistakes", "{n} şaşî", "{n} أخطاء"],
    ["Soru {n} / {m}", "Question {n} / {m}", "Pirs {n} / {m}", "السؤال {n} / {m}"],
    ["Tekrar zamanı · {b}", "Time to review · {b}", "Wextê dubarekirinê · {b}", "وقت المراجعة · {b}"],
    ["Yeterlilik %{n}", "Mastery {n}%", "Jêhatîbûn %{n}", "الإتقان {n}%"],
    ["Sınava hazırlık: %{n}", "Exam readiness: {n}%", "Amadekariya azmûnê: %{n}", "الجاهزية للامتحان: {n}%"],
    ["Konu yeterliliğin: %{n}", "Your mastery: {n}%", "Jêhatîbûna te: %{n}", "إتقانك: {n}%"],
    ["Sınava {n} gün kaldı", "{n} days until your exam", "{n} roj ji azmûnê re maye", "بقي {n} يومًا على الامتحان"],
    ["{n} gün hakkın", "{n} days", "{n} roj", "{n} يومًا"],
    ["{r}. Kurul sınavı", "Block {r} exam", "Azmûna Kurula {r}", "امتحان المجموعة {r}"],
    ["{r}. Ders Kurulu", "Block {r}", "Kurula Dersan {r}", "مجموعة المواد {r}"],
    ["{a} başlıyor", "{a} begins", "{a} dest pê dike", "يبدأ {a}"],
    ["{n}. sınıf", "Year {n}", "Pola {n}", "السنة {n}"],
    ["YBS {n}. sınıf", "MIS, year {n}", "YBS, pola {n}", "نظم المعلومات الإدارية، السنة {n}"],
    ["{n}. sınıf · {a}", "Year {n} · {a}", "Pola {n} · {a}", "السنة {n} · {a}"],
    ["YBS {n}. sınıf finalleri", "YBS Year {n} finals", "Fînalên YBS pola {n}", "نهائيات YBS السنة {n}"],
    ["{n} dk sonra", "in {n} min", "piştî {n} deqeyan", "بعد {n} د"], ["Bugün {n}:{m}", "Today {n}:{m}", "Îro {n}:{m}", "اليوم {n}:{m}"], ["Yarın {n}:{m}", "Tomorrow {n}:{m}", "Sibe {n}:{m}", "غدًا {n}:{m}"],
    ["{n} sınav kaldı", "{n} exams left", "{n} azmûn mane", "بقي {n} امتحانات"],
    ["{n} sınav", "{n} exams", "{n} azmûn", "{n} امتحانات"],
    ["{n} çıkmış sınav", "{n} past exams", "{n} azmûnên derketî", "{n} امتحانات سابقة"],
    ["{n} çıkmış soru", "{n} past questions", "{n} pirsên derketî", "{n} سؤالًا سابقًا"],
    ["{n} bölüm", "{n} chapters", "{n} beş", "{n} فصلًا"],
    ["{n} ünite", "{n} units", "{n} unîte", "{n} وحدات"],
    ["{n} ünitede test", "quizzes in {n} units", "di {n} unîteyan de test", "اختبارات في {n} وحدات"],
    ["{n} soru", "{n} questions", "{n} pirs", "{n} سؤالًا"],
    ["{n} prova", "{n} mock exams", "{n} prova", "{n} اختبارات تجريبية"],
    ["{n} vize provası", "{n} midterm mock exams", "{n} provayên vîzeyê", "{n} اختبارات تجريبية للنصفي"],
    ["{n} vize/final provası", "{n} midterm/final mock exams", "{n} provayên vîze/fînalê", "{n} اختبارات تجريبية للنصفي/النهائي"],
    ["vize provası", "midterm mock exam", "provaya vîzeyê", "اختبار تجريبي للنصفي"],
    ["Güncelleme: {a}", "Updated: {a}", "Nûvekirin: {a}", "آخر تحديث: {a}"],
    ["Kaldığın sayfa: {n}", "You stopped at page {n}", "Rûpela ku tu lê mayî: {n}", "توقفت عند الصفحة {n}"],
    ["Sayfa {n}", "Page {n}", "Rûpel {n}", "الصفحة {n}"],
    ["{n} ders", "{n} courses", "{n} ders", "{n} مقررات"],
    ["E-posta uygulaman açılmadıysa metni kopyalayıp adresimize gönderebilirsin: {b}", "If your email app did not open, copy the text and send it to: {b}", "Heke sepana e-nameyê venebû, nivîsê kopî bike û ji me re bişîne: {b}", "إن لم يُفتح تطبيق البريد فانسخ النص وأرسله إلى: {b}"],
    ["Metin kopyalandı. Şu adrese gönder: {b}", "Text copied. Send it to: {b}", "Nivîs hat kopîkirin. Bişîne vê navnîşanê: {b}", "تم نسخ النص. أرسله إلى: {b}"],
    ["Kopyalanamadı. Bize şu adresten yazabilirsin: {b}", "Could not copy. You can write to us at: {b}", "Nehat kopîkirin. Tu dikarî ji me re binivîsî: {b}", "تعذّر النسخ. يمكنك مراسلتنا على: {b}"],
    ["Kod atölyesi · {n} soru", "Code lab · {n} questions", "Atolyeya kodê · {n} pirs", "ورشة البرمجة · {n} أسئلة"],
    ["{n} sayfa", "{n} pages", "{n} rûpel", "{n} صفحات"], ["{n} / {m} ünite tamam", "{n} / {m} units done", "{n} / {m} yekîne qediyan", "اكتملت {n} / {m} وحدات"], ["{n} / {m} soru", "{n} / {m} questions", "{n} / {m} pirs", "{n} / {m} أسئلة"], ["%{n} doğru", "{n}% correct", "%{n} rast", "{n}% صحيحة"], ["Test sonucu · %{n}", "Test result · {n}%", "Encama testê · %{n}", "نتيجة الاختبار · {n}%"], ["{n} sayfa not", "{n} pages of notes", "{n} rûpel nîşe", "{n} صفحات ملاحظات"],
    ["{n} dk", "{n} min", "{n} deq", "{n} دقيقة"],
    ["{n} dk okuma", "{n} min read", "{n} deq xwendin", "قراءة {n} دقائق"],
    ["Ünite {n}", "Unit {n}", "Unîte {n}", "الوحدة {n}"],
    ["Ünite {n} ·", "Unit {n} ·", "Unîte {n} ·", "الوحدة {n} ·"],
    ["Bölüm {n}", "Chapter {n}", "Beş {n}", "الفصل {n}"],
    ["Bölüm {n}–{m} konuları", "Topics of chapters {n}–{m}", "Mijarên beşên {n}–{m}", "مواضيع الفصول {n}–{m}"],
    ["Bölüm {n}–{m}", "Chapters {n}–{m}", "Beşên {n}–{m}", "الفصول {n}–{m}"],
    ["{n}.–{m}. hafta konuları", "topics of weeks {n}–{m}", "mijarên hefteyên {n}–{m}", "مواضيع الأسابيع {n}–{m}"],
    ["{n}. hafta konuları", "topics of week {n}", "mijarên hefteya {n}", "مواضيع الأسبوع {n}"],
    ["Vize Provası {n}", "Midterm mock exam {n}", "Provaya Vîzeyê {n}", "اختبار تجريبي للنصفي {n}"],
    ["Final Provası {n}", "Final mock exam {n}", "Provaya Fînalê {n}", "اختبار تجريبي للنهائي {n}"],
    ["Final Provası", "Final mock exam", "Provaya Fînalê", "اختبار تجريبي للنهائي"],
    ["Vize Provası", "Midterm mock exam", "Provaya Vîzeyê", "اختبار تجريبي للنصفي"],
    ["Soru {n}", "Question {n}", "Pirs {n}", "السؤال {n}"],
    ["/ {n} soru", "/ {n} questions", "/ {n} pirs", "/ {n} سؤالًا"],
    ["Teste devam et · {b}", "Continue quiz · {b}", "Testê bidomîne · {b}", "تابع الاختبار · {b}"],
    ["{n}/{m} konu öğrenildi · kaldığın yerden devam et", "{n}/{m} topics learned · continue where you left off", "{n}/{m} mijar hatin hînbûn · ji cihê ku te hiştî bidomîne", "تعلّمت {n}/{m} مواضيع · تابع من حيث توقفت"],
    ["{n} soru boş kaldı. Bitirirsen boş sorular sonuçta “boş” olarak görünür.", "{n} questions are blank. If you finish now they will show as blank in the result.", "{n} pirs vala man. Heke biqedînî di encamê de wek “vala” xuya dikin.", "بقي {n} أسئلة فارغة. إن أنهيت الآن ستظهر فارغة في النتيجة."],
    ["{n} dakika süre, cevaplar sonda açıklanır. Soruları işaretleyip geri dönebilirsin. Gerçek sınav gibi.", "{n} minutes, with answers at the end. You can mark questions and come back, like in a real exam.", "{n} deqe, bersiv di dawiyê de tên eşkerekirin. Tu dikarî pirsan nîşan bikî û vegerî. Wek azmûna rast.", "المدة {n} دقيقة وتظهر الإجابات في النهاية. يمكنك تعليم الأسئلة والعودة إليها كما في الامتحان الحقيقي."],
    ["{n} saat hakkın kaldı", "{n} hours left to miss", "{n} saet mafê te maye", "بقيت لك {n} ساعات غياب"],
    ["{n} saat", "{n} hours", "{n} saet", "{n} ساعات"],
    ["{n} hafta", "{n} weeks", "{n} hefte", "{n} أسابيع"],
    ["{n} kişi", "{n} people", "{n} kes", "{n} أشخاص"],
    ["{n} kişilik yer var", "{n} seats free", "Cihê {n} kesan heye", "يوجد مكان لـ {n} أشخاص"],
    ["{n} kişi bu menüye baktı", "{n} people viewed this menu", "{n} kesan li vê menûyê nihêrî", "شاهد هذه القائمة {n} شخصًا"],
    ["{n} AKTS", "{n} ECTS", "{n} AKTS", "{n} ECTS"],
    ["{n} gün tatil olur.", "{n} days off.", "{n} roj betlane ye.", "{n} أيام عطلة."],
    ["{n} gün tatil", "{n} days off", "{n} roj betlane", "{n} أيام عطلة"],
    ["{n} gün sürüyor", "lasts {n} days", "{n} roj didome", "تستمر {n} أيام"],
    ["{n} gün var", "{n} days left", "{n} roj maye", "بقي {n} يومًا"],
    ["{b} – profili düzenle", "{b}: edit profile", "{b}: profîlê sererast bike", "{b}: تعديل الملف"],
    ["{a} seç", "Choose {a}", "{a} hilbijêre", "اختر {a}"],
    ["Bugün en fazla {n} yolculuğa katılabilirsin. Yarın tekrar dene.", "You can join up to {n} rides a day. Try again tomorrow.", "Tu dikarî rojê herî zêde tev li {n} rêwîtiyan bibî. Sibe dîsa biceribîne.", "يمكنك الانضمام إلى {n} رحلات يوميًا كحد أقصى. حاول غدًا."],
    ["Kız/erkek yurdu seçimini {n} günde bir değiştirebilirsin. {b} tarihinden sonra yeniden dene. Aynı türdeki başka bir yurdu şimdi seçebilirsin.", "You can switch between women's and men's dorms once every {n} days. Try again after {b}. You can choose another dorm of the same type now.", "Tu dikarî hilbijartina wargeha keçan/kuran {n} rojan carekê biguherî. Piştî {b} dîsa biceribîne. Niha dikarî wargeheke din a heman cureyî hilbijêrî.", "يمكنك التبديل بين سكن الطالبات والطلاب مرة كل {n} يومًا. حاول بعد {b}. يمكنك الآن اختيار سكن آخر من النوع نفسه."],
    ["Bugünlük {n} yorum hakkını kullandın. Yarın yine yazabilirsin.", "You've used your {n} comments for today. You can write again tomorrow.", "Te mafê xwe yê {n} şîroveyan ê îro bi kar anî. Sibe dîsa dikarî binivîsî.", "استخدمت تعليقاتك الـ{n} لهذا اليوم. يمكنك الكتابة غدًا."],
    ["Yorumun paylaşıldı · bugün {n} hakkın kaldı", "Comment posted · {n} left today", "Şîroveya te hat parvekirin · îro {n} mafê te maye", "تم نشر تعليقك · بقي لك {n} اليوم"],
    ["Adın kaydedildi: {b}", "Name saved: {b}", "Nav hat tomarkirin: {b}", "تم حفظ الاسم: {b}"],
    ["Yeni yorum için {b}", "Next comment in {b}", "Ji bo şîroveya nû {b}", "التعليق التالي بعد {b}"],
    ["{a} hakkında", "About {a}", "Derbarê {a} de", "عن {a}"],
    ["Not: {b}–{c} tarihleri arasında yurdumuzda ({d}) menüsü verilecektir.", "Note: between {b} and {c} our dorm serves this menu: {d}.", "Têbînî: di navbera {b} û {c} de li wargeha me ev menû tê dayîn: {d}.", "ملاحظة: بين {b} و{c} تُقدَّم في سكننا هذه القائمة: {d}."],
    ["otogara ~{b} km", "~{b} km to the bus station", "~{b} km heta otogarê", "~{b} كم إلى محطة الحافلات"],
    ["Otogar ~{b} km", "Bus station ~{b} km", "Otogar ~{b} km", "محطة الحافلات ~{b} كم"],
    ["{b} KYK Erkek Öğrenci Yurdu", "{b} KYK Men's Dorm", "Wargeha Kuran a KYK ya {b}", "سكن {b} للطلاب (KYK)"],
    ["{b} KYK Kız Öğrenci Yurdu", "{b} KYK Women's Dorm", "Wargeha Keçan a KYK ya {b}", "سكن {b} للطالبات (KYK)"],
    ["Geri: {a}", "Back: {a}", "Paş: {a}", "رجوع: {a}"],
    ["{n} yıldız", "{n} stars", "{n} stêrk", "{n} نجوم"],
    ["{n}. bölüm", "Level {n}", "Asta {n}", "المرحلة {n}"],
    ["{n} / {m} bölüm", "{n} / {m} levels", "{n} / {m} ast", "{n} / {m} مرحلة"],
    ["{n} sayısına ulaş", "Reach {n}", "Bigihîje {n}", "صِل إلى {n}"],
    ["{n} kez {m} yap", "Make {m} {n} times", "{n} caran {m} çêke", "اصنع {m} عدد {n} مرات"],
    ["{n} yapılan", "{n}s made", "{n} çêkirî", "ما صُنع من {n}"],
    ["{n} buzu da kır", "Break all {n} ice blocks", "Her {n} qeşayan bişkîne", "اكسر كل قطع الجليد ({n})"],
    ["En çok {n} hamle", "At most {n} moves", "Herî zêde {n} gav", "{n} حركة كحد أقصى"],
    ["{n} kutuyu doldur", "Fill in {n} cells", "{n} qutiyan tije bike", "املأ {n} خانة"],
    ["{n} çifti bul", "Find {n} pairs", "{n} cotan bibîne", "جد {n} أزواج"],
    ["{n} üçlüyü bul", "Find {n} triples", "{n} sêliyan bibîne", "جد {n} ثلاثيات"],
    ["En çok {n} kez iki kart aç", "Flip two cards at most {n} times", "Herî zêde {n} caran du kartan veke", "اكشف بطاقتين {n} مرة كحد أقصى"],
    ["En çok {n} kez üç kart aç", "Flip three cards at most {n} times", "Herî zêde {n} caran sê kartan veke", "اكشف ثلاث بطاقات {n} مرة كحد أقصى"],
    ["{n} saniyen var", "You have {n} seconds", "{n} saniyeyên te hene", "لديك {n} ثانية"],
    ["Her {n} yanlışta kapalı kartlar yer değiştirir", "Hidden cards swap after every {n} misses", "Piştî her {n} şaşiyan kartên girtî cih diguherînin", "تتبدل البطاقات المغلقة بعد كل {n} أخطاء"],
    ["{n} kelimeyi bul", "Find {n} words", "{n} peyvan bibîne", "جد {n} كلمات"],
    ["{n} sorudan en az {m} tanesini bil", "Get at least {m} of {n} questions right", "Ji {n} pirsan herî kêm {m} bersivê rast bide", "أجب عن {m} من {n} أسئلة على الأقل"],
    ["Yeşil yanınca dokun: ortalama {n} ms ya da daha hızlı", "Tap on green: average {n} ms or faster", "Li kesk bixe: navînî {n} ms an zûtir", "المس عند الأخضر: بمعدل {n} م.ث أو أسرع"],
    ["Tiz sesi duyunca dokun: ortalama {n} ms ya da daha hızlı", "Tap on the high note: average {n} ms or faster", "Li dengê zirav bixe: navînî {n} ms an zûtir", "المس عند النغمة الحادة: بمعدل {n} م.ث أو أسرع"],
    ["Yalnızca istenen şekle dokun, {n} şekil geçecek", "Tap only the requested shape, {n} shapes in all", "Tenê li şiklê xwestî bixe, {n} şikil dê derbas bibin", "المس الشكل المطلوب فقط، سيمر {n} شكلًا"],
    ["Yazı ile rengi aynıysa dokun, {n} yazı geçecek", "Tap if the word matches its colour, {n} words in all", "Heke nivîs û reng yek bin bixe, {n} nivîs dê derbas bibin", "المس إذا طابقت الكلمة لونها، ستمر {n} كلمة"],
    ["{n} kutuyu yandığı sırayla bas", "Repeat {n} boxes in order", "{n} qutiyan bi rêza ku vêketine bixe", "كرر {n} مربعات بالترتيب"],
    ["{n} kutuyu yandığının tersi sırayla bas", "Repeat {n} boxes in reverse", "{n} qutiyan berevajî bixe", "كرر {n} مربعات بترتيب معكوس"],
    ["1’den başlayıp {n} sayıya sırayla dokun, {m} saniyen var", "Tap {n} numbers in order from 1, you have {m} seconds", "Ji 1ê dest pê bike û bi rêzê li {n} hejmaran bixe, {m} saniyeyên te hene", "المس {n} رقمًا بالترتيب بدءًا من 1، لديك {m} ثانية"],
    ["{n} tabak topla", "Collect {n} plates", "{n} firaqan berhev bike", "اجمع {n} أطباق"],
    ["{n} tabağı numara sırasıyla topla", "Collect {n} plates in number order", "{n} firaqan bi rêza hejmaran berhev bike", "اجمع {n} أطباق بترتيب الأرقام"],
    ["Bu tabaktan {n} tane topla", "Collect {n} of this plate", "Ji vê firaqê {n} heban berhev bike", "اجمع {n} من هذا الطبق"],
    ["{n} halkadan sırayla geç", "Go through {n} rings in order", "Bi rêzê di {n} xelekan re derbas bibe", "اعبر {n} حلقات بالترتيب"],
    ["{n} saniye ayakta kal, en az {m} tabak topla", "Survive {n} seconds and collect at least {m} plates", "{n} saniyeyan li ser xwe bimîne, herî kêm {m} firaqan berhev bike", "اصمد {n} ثانية واجمع {m} أطباق على الأقل"],
    ["Süren {n} saniye", "You have {n} seconds", "Dema te {n} saniye ye", "لديك {n} ثانية"],
    ["Üç yıldız için {n} tabak", "{n} plates for three stars", "Ji bo sê stêrkan {n} firaq", "{n} طبقًا لثلاث نجوم"],
    ["Üç yıldız için {n} saniye", "{n} seconds for three stars", "Ji bo sê stêrkan {n} saniye", "{n} ثانية لثلاث نجوم"],
    ["+{n} elmas", "+{n} diamonds", "+{n} elmas", "+{n} ألماس"],
    ["{n} elmas daha gerekiyor", "{n} more diamonds needed", "Hê {n} elmas pêwîst in", "تحتاج إلى {n} ألماسة أخرى"],
    ["{n} bölüm geç", "Complete {n} levels", "{n} astan derbas bike", "اجتز {n} مراحل"],
    ["Sonsuz modda {n} puana ulaş", "Reach {n} points in endless mode", "Di moda bêdawî de bigihîje {n} puanan", "صِل إلى {n} نقطة في الوضع اللانهائي"],
    ["{n} tabak topla, yuvaya gir", "Collect {n} plates, then enter the nest", "{n} firaqan berhev bike, têkeve hêlînê", "اجمع {n} أطباق ثم ادخل العش"],
    ["{n} halkadan sırayla geç, yuvaya gir", "Go through {n} rings in order, then enter the nest", "Bi rêzê di {n} xelekan re derbas bibe, têkeve hêlînê", "اعبر {n} حلقات بالترتيب ثم ادخل العش"],
    ["{n} saniyede bitir", "Finish in {n} seconds", "Di {n} saniyeyan de biqedîne", "أنهِها في {n} ثانية"],
    ["{n} gram", "{n} g", "{n} g", "{n} غ"],
    ["{n} Güneş attı", "played {n} Sun(s)", "{n} Roj avêt", "لعب {n} شمس"], ["{n} Güneş attın", "You played {n} Sun(s)", "Te {n} Roj avêt", "لعبت {n} شمس"],
    ["{n} Ay attı", "played {n} Moon(s)", "{n} Heyv avêt", "لعب {n} قمر"], ["{n} Ay attın", "You played {n} Moon(s)", "Te {n} Heyv avêt", "لعبت {n} قمر"],
    ["{n} Yıldız attı", "played {n} Star(s)", "{n} Stêrk avêt", "لعب {n} نجمة"], ["{n} Yıldız attın", "You played {n} Star(s)", "Te {n} Stêrk avêt", "لعبت {n} نجمة"],
    ["Yeni altınına {n} gün kaldı", "{n} days until your next gold", "Ji bo zêrê te yê nû {n} roj man", "بقي {n} أيام على ذهبك التالي"],
    ["Sesin {ad} adlı oyuncuya ulaşmıyor: internet ağınız sesli bağlantıya izin vermiyor", "Your voice can't reach {ad}: your networks don't allow a voice connection", "Dengê te nagihîje {ad}: torên we rê nadin girêdana dengî", "صوتك لا يصل إلى {ad}: شبكتاكما لا تسمحان باتصال صوتي"],
    ["{n} altını al", "Collect {n} gold", "{n} zêr bistîne", "خذ {n} ذهبًا"], ["Bugünkü ödülünü aldın. Yarın {n} altın seni bekliyor.", "You collected today's reward. {n} gold is waiting tomorrow.", "Te xelata îro stand. Sibê {n} zêr li benda te ne.", "أخذت مكافأة اليوم. غدًا ينتظرك {n} ذهبًا."],
    ["{n} kartı at", "Play {n} card(s)", "{n} kartan bavêje", "العب {n} ورقة"], ["Toplam puanın: {b}", "Your total: {b}", "Puana te ya giştî: {b}", "مجموع نقاطك: {b}"],
    ["{n} saat {m} dakika kaldı", "{n} h {m} min left", "{n} saet {m} deqe man", "بقي {n} س و{m} د"], ["{n} saat {m} dakika sonra", "in {n} h {m} min", "piştî {n} saet {m} deqeyan", "بعد {n} س و{m} د"], ["{n} saat kaldı", "{n} h left", "{n} saet man", "بقي {n} س"], ["{n} saat sonra", "in {n} h", "piştî {n} saetan", "بعد {n} س"], ["{n} dakika kaldı", "{n} min left", "{n} deqe man", "بقي {n} د"], ["{n} dakika sonra", "in {n} min", "piştî {n} deqeyan", "بعد {n} د"],
    ["{n} yanlış", "{n} wrong", "{n} şaş", "{n} أخطاء"],
    ["{n} kart", "{n} cards", "{n} kart", "{n} بطاقات"],
    ["{n} / {m} ünite", "{n} / {m} units", "{n} / {m} yekîne", "{n} / {m} وحدات"],
    ["Bitmesine {n} gün kaldı", "{n} days until they end", "{n} roj maye ku biqede", "بقي {n} أيام على الانتهاء"],
    ["{n} gün kaldı", "{n} days left", "{n} roj man", "بقي {n} أيام"],
    ["Yeniden çöz ({n})", "Solve again ({n})", "Dîsa çareser bike ({n})", "حلها مجددًا ({n})"],
    ["İndiriliyor %{n}", "Downloading {n}%", "Tê daxistin %{n}", "جارٍ التنزيل {n}%"],
    ["Gönderiliyor %{n}", "Sending {n}%", "Tê şandin %{n}", "جارٍ الإرسال {n}%"],
    ["İnternetsiz oku ({b} MB)", "Read offline ({b} MB)", "Bê înternet bixwîne ({b} MB)", "اقرأ دون إنترنت ({b} م.ب)"],
    ["Hedef en fazla {n} olabilir.", "The target can be {n} at most.", "Armanc herî zêde dikare {n} be.", "الهدف {n} كحد أقصى."],
    ["En yüksek notlarla {n} AKTS gerekir.", "It takes {n} ECTS with top grades.", "Bi notên herî bilind {n} AKTS pêwîst e.", "يلزم {n} ECTS بأعلى الدرجات."],
    ["Vize {n}", "Midterm {n}", "Vîze {n}", "النصفي {n}"], ["En az {n}", "At least {n}", "Herî kêm {n}", "{n} على الأقل"],
    ["{n} / {m} saat", "{n} / {m} hours", "{n} / {m} saet", "{n} / {m} ساعة"], ["Bu hafta gitmedim ({n} saat)", "I missed this week ({n} hours)", "Vê hefteyê neçûm ({n} saet)", "غبت هذا الأسبوع ({n} ساعات)"],
    ["Derslerimin sınavlarını ekle ({n})", "Add my courses' exams ({n})", "Azmûnên dersên min zêde bike ({n})", "أضف امتحانات موادي ({n})"], ["Saat {b} gibi biter", "Done around {b}", "Nêzîkî saet {b} diqede", "ينتهي نحو الساعة {b}"], ["Saat {n}:{m}", "At {n}:{m}", "Saet {n}:{m}", "الساعة {n}:{m}"],
    ["Toplam {n} dakika", "{n} minutes in total", "Bi giştî {n} deqe", "المجموع {n} دقيقة"], ["Bugün {n} tur", "{n} rounds today", "Îro {n} tur", "اليوم {n} جولات"], ["Konu {n}", "Topic {n}", "Mijar {n}", "الموضوع {n}"],
    ["Sayfa {n} / {m}", "Page {n} / {m}", "Rûpel {n} / {m}", "صفحة {n} / {m}"], ["Önceki boyutu {b}", "It was {b}", "Mezinahiya berê {b}", "كان حجمه {b}"],
    ["Günde en fazla {b} TL", "Up to {b} TL a day", "Rojê herî zêde {b} TL", "حتى {b} TL في اليوم"], ["Toplam harcama {b} TL", "Spent {b} TL in total", "Lêçûna giştî {b} TL", "مجموع المصروف {b} TL"], ["Toplam masraf {b} TL", "Total cost {b} TL", "Mesrefa giştî {b} TL", "مجموع المصاريف {b} TL"],
  ]
};
