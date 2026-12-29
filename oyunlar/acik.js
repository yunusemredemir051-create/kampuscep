/* OYUNLARIN TEK AÇMA / KAPAMA AYARI
   Açık:   window.KC_OYUN_ACIK = true;
   Kapalı: window.KC_OYUN_ACIK = false;
   GitHub'da bu dosyayı kalem düğmesiyle açıp yalnızca aşağıdaki satırı değiştirmek yeterli. Birkaç dakika içinde bütün oyun
   sayfaları "Oyunlar kısa bir süre kapalı" ekranına gider; sitenin kalanı aynen çalışır. Bu dosyaya ?v= sayısı eklenmez. */
window.KC_OYUN_ACIK = true;

if (!window.KC_OYUN_ACIK && !/\/kapali\.html$/.test(location.pathname)) location.replace("/yunusemredemir051-create/kampuscep/onizleme-not-final-1/oyunlar/kapali.html");
