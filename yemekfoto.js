/* KampüsCepte — menüdeki yemeklerin gerçek fotoğrafları, temsili görseller, yurt fiyatları.
   KYK Yurtları ve Üniversite Evi yemek fotoğrafları tamamen ayrıdır, ortak paylaşılmaz. */
(function () {
  "use strict";

  const Y = "/gorseller/yemek/";
  const FOTOLAR = {
    "unievi": {
      "rosto köfte": "unievi-rosto-kofte",
      "makarna": "unievi-makarna",
      "domates çorbası": "unievi-domates-corbasi",
      "fırında tavuk": "unievi-firinda-tavuk",
      "bulgur pilavı": "unievi-bulgur-pilavi-2",
      "mercimek çorbası": "unievi-mercimek-corbasi",
      "mercimek çorba": "unievi-mercimek-corbasi",
      "yoğurt": "unievi-yogurt",
      "baklava": "unievi-baklava",
      "ayran": "unievi-ayran",
      "tahin helva": "unievi-tahin-helvasi",
      "tahin helvası": "unievi-tahin-helvasi",
      "nohutlu pirinç pilavı": "unievi-nohutlu-pirinc-pilavi",
      "pirinç pilavı": "unievi-pirinc-pilavi",
      "döğme çorbası": "unievi-dogme-corbasi",
      "fırın tavuk pirzola": "unievi-firin-tavuk-pirzola",
      "fırında tavuk pirzola": "unievi-firin-tavuk-pirzola",
      "et kavurma": "unievi-et-kavurma",
      "tavuk kavurma": "unievi-tavuk-kavurma",
      "zeytinyağlı barbunya": "unievi-zeytinyagli-barbunya",
      "barbunya": "unievi-zeytinyagli-barbunya",
      "ankara tava": "unievi-ankara-tava",
      "misket köfte": "unievi-misket-kofte",
      "patlıcan oturtma": "unievi-patlican-oturtma",
      "cacık": "unievi-cacik",
      "toyga çorbası": "unievi-toyga-corbasi",
      "tulumba": "unievi-tulumba",
      "tas kebabı": "unievi-tas-kebabi",
      "tas kebap": "unievi-tas-kebabi",
      "yayla çorbası": "unievi-yayla-corbasi",
      "yayla çorba": "unievi-yayla-corbasi",
      "elma": "unievi-elma",
      "etli patates": "unievi-etli-patates",
      "etli patates yemeği": "unievi-etli-patates",
      "tarhana çorbası": "unievi-tarhana-corbasi",
      "tarhana çorba": "unievi-tarhana-corbasi",
      "kadayıf": "unievi-kadayif",
      "tel kadayıf": "unievi-kadayif"
    },
    "unievi_2026-10-21": { "tatlı": "unievi-baklava" },
    "yurt": {
      "makarna salatası": "yurt-makarna-salatasi",
      "tarhana çorbası": "yurt-tarhana-corbasi-2",
      "kısır": "yurt-kisir",
      "orman kebabı": "yurt-orman-kebabi",
      "ızgara köfte": "yurt-izgara-kofte",
      "çiftlik köfte": "yurt-izgara-kofte",
      "kıymalı ıspanak": "yurt-kiymali-ispanak",
      "tavuk tantuni": "yurt-tavuk-tantuni",
      "tantuni": "yurt-tavuk-tantuni",
      "ayran": "yurt-ayran",
      "ayran veya meyve suyu": ["yurt-ayran", "yurt-algotur-meyve-suyu"],
      "meyve suyu": "yurt-algotur-meyve-suyu",
      "mercimek çorbası": "yurt-mercimek-corbasi",
      "süzme mercimek çorbası": "yurt-mercimek-corbasi",
      "sebze çorbası": "yurt-sebze-corbasi",
      "karışık salata": "yurt-karisik-salata",
      "fırında sebzeli tavuk ızgara": "yurt-firinda-sebzeli-tavuk",
      "fırında sebzeli tavuk": "yurt-firinda-sebzeli-tavuk",
      "etli dolma": "yurt-etli-dolma",
      "dolma": "yurt-etli-dolma",
      "mevsim türlü": "yurt-mevsim-turlu",
      "türlü": "yurt-mevsim-turlu",
      "soslu makarna": "yurt-soslu-makarna",
      "makarna": "yurt-soslu-makarna",
      "sade omlet": "yurt-sade-omlet",
      "omlet": "yurt-sade-omlet",
      "kaşarlı omlet": "yurt-sade-omlet",
      "peynirli omlet": "yurt-sade-omlet",
      "patates salatası": "yurt-patates-salatasi",
      "çikolatalı kek": "yurt-cikolatali-kek",
      "kek": ["yurt-cikolatali-kek", "yurt-susamli-kek"],
      "beyaz peynir": "yurt-beyaz-peynir",
      "peynir": "yurt-beyaz-peynir",
      "krem peynir": "yurt-krem-peynir",
      "siyah / yeşil zeytin": "yurt-zeytin",
      "zeytin": "yurt-zeytin",
      "siyah zeytin": "yurt-zeytin",
      "yeşil zeytin": "yurt-zeytin",
      "çay": "yurt-cay",
      "cay": "yurt-cay",
      "şehriye çorbası": "yurt-sehriye-corbasi",
      "tavuk çöp şiş": "yurt-tavuk-cop-sis",
      "bulgur pilavı": "yurt-bulgur-pilavi",
      "menemen": "yurt-menemen",
      "kaşar peynir": "yurt-kasar-peynir",
      "kaşar peyniri": "yurt-kasar-peynir",
      "kaşar": "yurt-kasar-peynir",
      "ekmek arası köfte": "yurt-ekmek-arasi-kofte",
      "şehriyeli bulgur pilavı": "yurt-sehriyeli-bulgur-pilavi",
      "domates çorbası": "yurt-domates-corbasi",
      "yoğurt": "yurt-yogurt",
      "haydari": "yurt-haydari",
      "tulumba": "yurt-tulumba",
      "tereyağı": "yurt-tereyagi",
      "etsiz kuru fasulye": "yurt-etsiz-kuru-fasulye",
      "simit": ["yurt-simit", "yurt-simit-2"],
      "yayla çorbası": "yurt-yayla-corbasi",
      "salçalı mantı": "yurt-salcali-manti",
      "şekerpare": "yurt-sekerpare",
      "rosto köfte": "yurt-rosto-kofte",
      "sulu patates": "yurt-sulu-patates",
      "erişte pilavı": "yurt-eriste-pilavi",
      "labne": "yurt-labne",
      "labne peynir": "yurt-labne",
      "yoğurtlu kabak": "yurt-yogurtlu-kabak",
      "şinitzel": "yurt-sinitzel",
      "nugget": "yurt-nugget",
      "tavuk baget kızartma": "yurt-tavuk-baget-kizartma",
      "ezme": "yurt-ezme",
      "karışık kızartma": "yurt-karisik-kizartma",
      "mevsim soslu karışık kızartma": "yurt-karisik-kizartma",
      "patates kızartma": "yurt-patates-kizartma",
      "patates kızartması": "yurt-patates-kizartma",
      "haşlanmış yumurta": "yurt-haslanmis-yumurta",
      "dere otlu poğaça": "yurt-dere-otlu-pogaca",
      "sosis kızartma": "yurt-sosis-kizartma",
      "salçalı sosis": "yurt-sosis-kizartma",
      "sucuklu yumurta": "yurt-sucuklu-yumurta",
      "sucuklu omlet": "yurt-sucuklu-yumurta",
      "bal": "yurt-bal",
      "mozaik kek": "yurt-mozaik-kek",
      "tavuk sote": "yurt-tavuk-sote",
      "karışık pizza": "yurt-karisik-pizza",
      "pizza": "yurt-karisik-pizza",
      "haşlanmış patates": "yurt-haslanmis-patates",
      "domates-salatalık": "yurt-domates-salatalik",
      "domates salatalık": "yurt-domates-salatalik",
      "haşlanmış patates + domates-salatalık": ["yurt-haslanmis-patates", "yurt-domates-salatalik"],
      "haşlanmış patates + domates salatalık": ["yurt-haslanmis-patates", "yurt-domates-salatalik"],
      "poşet pastörize tereyağ": "yurt-tereyagi",
      "poşet bal": "yurt-bal",
      "poşet ayran": "yurt-ayran",
      "kase yoğurt": "yurt-yogurt",
      "kokteyl zeytin": "yurt-zeytin",
      "salçalı sosis tava": "yurt-sosis-kizartma",
      "poşet meyve suyu": "yurt-algotur-meyve-suyu",
      "sürülebilir taze peynir": "yurt-krem-peynir",
      "salçalı spagetti": "yurt-soslu-makarna",
      "salçalı makarna": "yurt-soslu-makarna",
      "mevsim salata": "yurt-karisik-salata",
      "tulumba tatlısı": "yurt-tulumba"
    }
  };

  const YANINDA = {
    "unievi": [["Ekmek", "ekmek"], ["Su", "su-unievi"]],
    "yurt": [["Ekmek", "ekmek"], ["Su", "su-yurt"]]
  };

  const css = document.createElement("style");
  css.textContent = `
  ul.yemekler li.fotolu::before,
  .yemekler li.fotolu::before,
  li.fotolu::before {
    display: none !important;
  }
  ul.yemekler li.fotolu,
  .yemekler li.fotolu,
  li.fotolu {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
  }
  .yf-grup {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex: none;
  }
  .yf-grup .yf + .yf {
    margin-left: -12px;
  }
  .yf {
    flex: none;
    width: 48px;
    height: 48px;
    border-radius: var(--r-2);
    overflow: hidden;
    background: var(--kart-2);
    cursor: zoom-in;
    padding: 0;
    border: 0;
    box-shadow: 0 0 0 2px var(--kart);
  }
  .yf img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .yf-metin {
    flex: 1;
    min-width: 0;
  }
  
  .yf-besin {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 10px;
    margin-top: 5px;
    font-size: 11.5px;
    font-weight: 500;
    opacity: .78;
    white-space: nowrap;
  }
  .yf-besin b { font-weight: 700; }
  ul.yemekler li .yf-kcal small { font-size: 10px; font-weight: 600; opacity: .8; }
  html body ul.yemekler li.fotolu:has(.yf-kcal) { flex-wrap: nowrap !important; }
  ul.yemekler li .yf-kcal {
    flex: none;
    margin-left: auto;
    align-self: center;
    font-weight: 700;
    font-size: 13px;
    padding: 4px 10px;
    border-radius: var(--r-1);
    background: var(--kart-2);
    color: var(--yazi);
    font-family: var(--font-b);
    opacity: 1;
  }

  ul.yemekler li .yf-fiyat {
    flex: none;
    margin-left: auto;
    align-self: center;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    line-height: 1.15;
    padding-left: 6px;
  }
  ul.yemekler li .yf-fiyat b {
    font-size: 13px;
    font-weight: 700;
    color: var(--yesil);
    background: var(--yesil-acik);
    padding: 3px 9px;
    border-radius: var(--r-hap);
    white-space: nowrap;
  }
  ul.yemekler li .yf-fiyat small { font-size: 10.5px; font-weight: 600; opacity: .55; margin-top: 3px; white-space: nowrap; }
  html body ul.yemekler li.fotolu:has(.yf-fiyat) { flex-wrap: nowrap !important; }
  .yf-sec-fiyat {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-left: 8px;
    vertical-align: 1px;
    white-space: nowrap;
  }
  .yf-sec-fiyat b {
    font-size: 11px;
    font-weight: 700;
    color: var(--yesil);
    background: var(--yesil-acik);
    padding: 2px 8px;
    border-radius: var(--r-hap);
  }
  .yf-sec-fiyat em { font-style: normal; font-size: 10.5px; font-weight: 600; opacity: .55; }

  .yf-algotur { margin-top: 10px; border-radius: 16px; border: 1px solid var(--cizgi, #e6e9f4); background: var(--cam-guclu, rgba(255,255,255,.9)); overflow: hidden; }
  .yf-ag-dugme { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 11px; width: 100%; padding: 11px 13px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .yf-ag-dugme:focus-visible { outline: 2px solid var(--mavi, #3b5bfd); outline-offset: -2px; border-radius: 16px; }
  .yf-ag-ikon { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 11px; background: #d9530a; color: #fff; box-shadow: 0 6px 14px -8px rgba(255,122,61,.9); }
  .yf-ag-yazi { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .yf-ag-yazi b { font-size: 14px; font-weight: 700; color: var(--yazi, #141b34); }
  .yf-ag-yazi small { font-size: 11.5px; color: var(--soluk, #6b7390); }
  .yf-ag-ok { flex: none; color: var(--soluk, #6b7390); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
  .yf-algotur.acik .yf-ag-ok { transform: rotate(180deg); }
  .yf-ag-govde { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .32s cubic-bezier(.2,.8,.2,1); }
  .yf-algotur.acik .yf-ag-govde { grid-template-rows: 1fr; }
  .yf-ag-ic { min-height: 0; overflow: hidden; }
  .yf-ag-urunler { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; gap: 9px; padding: 2px 13px 0; }
  .yf-ag-urun { all: unset; box-sizing: border-box; display: flex; flex-direction: column; gap: 7px; padding: 8px; border-radius: 13px; background: var(--zemin-2, rgba(240,243,252,.7)); border: 1px solid var(--cizgi, #e6e9f4); cursor: zoom-in; transition: transform .15s ease; }
  .yf-ag-urun:active { transform: scale(.97); }
  .yf-ag-urun:focus-visible { outline: 2px solid var(--mavi, #3b5bfd); outline-offset: 2px; }
  .yf-ag-foto { position: relative; display: block; aspect-ratio: 1; border-radius: 10px; overflow: hidden; background: #fff; }
  .yf-ag-foto img { width: 100%; height: 100%; object-fit: contain; display: block; }
  .yf-ag-foto i { position: absolute; top: 6px; right: 6px; font-style: normal; font: 800 12px/1 var(--font-b, inherit); padding: 5px 7px; border-radius: 999px; background: #141b34; color: #fff; }
  .yf-ag-ad { display: flex; flex-direction: column; gap: 1px; padding: 0 2px 1px; }
  .yf-ag-ad b { font-size: 12.5px; font-weight: 700; color: var(--yazi, #141b34); }
  .yf-ag-ad small { font-size: 10.5px; line-height: 1.3; color: var(--soluk, #6b7390); }
  .yf-ag-not { margin: 9px 13px 12px; font-size: 11.5px; line-height: 1.45; color: var(--soluk, #6b7390); }
  html[data-tema=koyu] .yf-ag-urun { background: rgba(255,255,255,.04); }
  html[data-tema=koyu] .yf-ag-foto i { background: #f0f3fe; color: #141b34; }
  @media (prefers-reduced-motion: reduce) { .yf-ag-govde, .yf-ag-ok { transition: none; } }

  .yf-buyuk {
    position: fixed;
    inset: 0;
    z-index: 10000;
    display: grid;
    place-items: center;
    background: rgba(14, 18, 40, .65);
    padding: 20px;
    cursor: zoom-out;
    animation: gir .2s ease;
  }
  .yf-buyuk figure {
    margin: 0;
    background: #fff;
    border-radius: var(--r-3);
    padding: 12px 12px 10px;
    text-align: center;
    width: min(420px, 100%);
    box-shadow: var(--golge);
  }
  .yf-buyuk img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: var(--r-2);
  }
  .yf-buyuk figcaption {
    font: 700 15px var(--font);
    color: #14182b; /* kutu koyu temada da beyaz */
    margin-top: 8px;
  }
  .yf-buyuk figcaption small {
    display: block;
    font: 500 13px var(--font);
    opacity: .75;
    margin-top: 2px;
  }

  /* ---------- Yemek listesi: yurt ve Üniversite Evi aynı düzen (Aralık 2026) ---------- */
  html body ul.yemekler li, html body ul.yemekler li.fotolu { display: grid !important; grid-template-columns: 62px minmax(0, 1fr) auto; align-items: center !important; gap: 0 14px !important; min-height: 82px; padding: 10px 0 !important; border-bottom: 1px solid var(--cizgi); font: 700 16px/1.32 var(--font); }
  html body ul.yemekler li:last-child { border-bottom: 0; }
  html body ul.yemekler li.not[hidden], html body ul.yemekler li[hidden] { display: none !important; }
  #kart-kahvalti .etiket, #kart-aksam .etiket { display: none; }
  html body ul.yemekler li:not(.fotolu)::before { grid-column: 1; justify-self: center; width: 8px; height: 8px; border-radius: 50%; background: var(--mavi); animation: none; }
  html body ul.yemekler li.not, html body ul.yemekler li.bos, html body ul.yemekler li.bos-menu { display: block !important; min-height: 0; padding: 14px 0 !important; font: 500 14.5px/1.5 var(--font); color: var(--soluk); }
  html body ul.yemekler li.not::before, html body ul.yemekler li.bos::before { display: none; }
  html body .yf-grup { position: relative; display: block; width: 62px; height: 62px; }
  html body .yf-grup .yf { width: 62px; height: 62px; border-radius: 17px; background: #fff; box-shadow: inset 0 0 0 1px rgba(20, 30, 70, .07) !important; }
  html body .yf-grup.cift .yf { position: absolute; left: 0; top: 0; width: 46px; height: 46px; border-radius: 14px; }
  html body .yf-grup.cift .yf + .yf { left: 24px; top: 24px; width: 38px; height: 38px; margin: 0; border-radius: 12px; box-shadow: 0 0 0 3px var(--kart) !important; }
  html body ul.yemekler li .yf-metin { flex: none; min-width: 0; letter-spacing: -.012em; overflow-wrap: anywhere; }
  html body ul.yemekler li .yf-besin { display: flex; flex-wrap: wrap; gap: 1px 10px; margin-top: 4px; opacity: 1; font: 500 13px/1.35 var(--font); letter-spacing: 0; color: var(--soluk); white-space: normal; } html body ul.yemekler li .yf-besin b { font-weight: 600; } html body ul.yemekler li .yf-besin span { white-space: nowrap; }
  html body ul.yemekler li .yf-kcal, html body ul.yemekler li .yf-fiyat { display: block; margin: 0; padding: 0; background: none; text-align: end; font: 800 18px/1.1 var(--font); letter-spacing: -.03em; color: var(--yazi); font-variant-numeric: tabular-nums; white-space: nowrap; }
  html body ul.yemekler li .yf-fiyat b { padding: 0; background: none; font: inherit; color: inherit; } html body ul.yemekler li .yf-kcal small { opacity: 1; font: 600 13px/1 var(--font); letter-spacing: 0; color: var(--soluk); }
  html body .yf-sec-fiyat { gap: 7px; margin-inline-start: 8px; } html body .yf-sec-fiyat b { padding: 0; background: none; font: 700 14px/1.3 var(--font); color: var(--yazi); } html body .yf-sec-fiyat em { opacity: 1; font: 500 13px/1.3 var(--font); color: var(--soluk); }
  .yf-ozet { margin: 8px 0 0; padding: 15px 16px 14px; border-radius: 19px; background: var(--kart-2); color: var(--yazi); }
  .yf-oz-ust { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; } .yf-oz-ust > span { font: 700 15px/1.3 var(--font); } .yf-oz-ust > b { font: 800 27px/1 var(--font-b); letter-spacing: -.045em; color: var(--mavi); font-variant-numeric: tabular-nums; } .yf-oz-ust small { font: 600 14px/1 var(--font); letter-spacing: 0; color: var(--soluk); }
  .yf-oz-besin { display: flex; flex-wrap: wrap; gap: 3px 16px; margin-top: 9px; font: 500 13.5px/1.4 var(--font); color: var(--soluk); } .yf-oz-besin b { font-weight: 700; color: var(--yazi); }
  .yf-oz-ek { display: flex; align-items: center; justify-content: space-between; gap: 12px; } .yf-oz-ust ~ .yf-oz-ek { margin-top: 12px; padding-top: 11px; border-top: 1px solid var(--cizgi); } .yf-oz-ek > span { font: 700 15px/1.3 var(--font); } .yf-oz-ek > div { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 14px; }
  .yf-oz-ek button { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 7px; min-height: 38px; font: 600 14.5px/1 var(--font); cursor: zoom-in; } .yf-oz-ek button:focus-visible { outline: 2px solid var(--mavi); outline-offset: 2px; border-radius: 9px; } .yf-oz-ek img { width: 34px; height: 34px; border-radius: 11px; object-fit: cover; background: #fff; }
  .yf-ozet p { margin: 10px 0 0; font: 500 13px/1.45 var(--font); color: var(--soluk); }
  html body .yf-algotur { margin-top: 10px; border: 0; border-radius: 19px; background: var(--kart-2); } html body .yf-ag-dugme { min-height: 66px; padding: 12px 16px; } html body .yf-ag-ikon { width: 40px; height: 40px; border-radius: 13px; background: var(--mavi-acik); color: var(--mavi); box-shadow: none; } html body .yf-ag-yazi b { font: 700 15.5px/1.3 var(--font); } html body .yf-ag-yazi small { font: 500 14px/1.3 var(--font); }
  html body .yf-ag-urunler { padding: 2px 14px 0; } html body .yf-ag-urun { border: 0; border-radius: 15px; background: var(--kart) !important; } html body .yf-ag-ad b { font-size: 14px; line-height: 1.25; } html body .yf-ag-ad small { font-size: 13px; } html body .yf-ag-not { margin: 11px 16px 15px; font-size: 14px; }
  /* Düzenli liste (27 Aralık 2026): her yemek tek satır; fotoğraf, ad ve fiyat hep aynı hizada. Çizgi çeşitleri ayırır,
     aynı çeşidin seçenekleri arasında çizgi yoktur. */
  html body ul.yemekler li, html body ul.yemekler li.fotolu { grid-template-columns: 52px minmax(0, 1fr) auto; gap: 0 12px !important; min-height: 64px; padding: 6px 0 !important; font-size: 15px; }
  html body .yf-grup, html body .yf-grup .yf { width: 52px; height: 52px; border-radius: 15px; }
  html body ul.yemekler li .yf-besin { margin-top: 2px; }
  html body ul.yemekler.liste li.fotolu, html body .liste .yf-s { display: grid !important; grid-template-columns: 42px minmax(0, 1fr) auto; align-items: center; gap: 0 12px !important; min-height: 50px; padding: 3px 0 !important; font: 700 15px/1.22 var(--font); }
  html body ul.yemekler.liste li.fotolu.cok { display: block !important; min-height: 0; padding: 0 !important; }
  html body .liste .yf-grup, html body .liste .yf-grup .yf, html body .liste .yf-s .yf { width: 42px; height: 42px; border-radius: 13px; } html body .liste .yf-s .yf { background: #fff; box-shadow: inset 0 0 0 1px rgba(20, 30, 70, .07) !important; }
  html body .liste .yf-grup.cift .yf { width: 29px; height: 29px; border-radius: 10px; } html body .liste .yf-grup.cift .yf + .yf { left: 17px; top: 17px; width: 25px; height: 25px; border-radius: 9px; box-shadow: 0 0 0 2px var(--kart) !important; }
  html body ul.yemekler.liste { display: block; } html body ul.yemekler.liste > li { margin: 0 !important; border-top: 0 !important; }
  html body ul.yemekler.liste .yf-fiyat { font: 700 15px/1.2 var(--font); letter-spacing: -.01em; } html body ul.yemekler.liste .yf-fiyat small { display: block; margin: 1px 0 0; opacity: 1; font: 500 12.5px/1.2 var(--font); letter-spacing: 0; color: var(--soluk); } .liste .yf-fiyat b, .liste .yf-fiyat small { unicode-bidi: isolate; }
  html body ul.yemekler.liste > li.not { padding: 8px 0 !important; }
  .yf-ozet { margin-top: 0; padding: 11px 0 0; border-top: 1px solid var(--cizgi); border-radius: 0; background: none; } .yf-oz-ust > b { font-size: 24px; color: var(--yazi); }
  .yf-oz-ust ~ .yf-oz-ek { margin-top: 5px; padding-top: 0; border: 0; } .yf-oz-ek > span { font-weight: 500; color: var(--soluk); } .yf-oz-ek img { width: 28px; height: 28px; border-radius: 9px; } .yf-ozet p { margin-top: 4px; font-size: 12.5px; }
  @media (min-width: 960px) {
    html body ul.yemekler.liste li.fotolu, html body .liste .yf-s { grid-template-columns: 52px minmax(0, 1fr) auto; column-gap: 16px !important; min-height: 64px; font-size: 16.5px; } html body .liste .yf-grup, html body .liste .yf-grup .yf, html body .liste .yf-s .yf { width: 52px; height: 52px; border-radius: 15px; } html body ul.yemekler.liste .yf-fiyat { font-size: 16.5px; } html body ul.yemekler.liste .yf-fiyat small { font-size: 13.5px; }
  }
  `;
  document.head.appendChild(css);

  const kucuk = s => String(s || "").toLocaleLowerCase("tr-TR").trim();
  const slugYap = s => kucuk(s).replace(/[^a-z0-9çğıöşü]+/gi, "-").replace(/^-+|-+$/g, "");
  const asciiYap = s => kucuk(s)
    .replace(/ş/g, "s").replace(/ı/g, "i").replace(/ğ/g, "g")
    .replace(/ö/g, "o").replace(/ü/g, "u").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  function resimSrc(g) {
    if (!g) return "";
    if (g.startsWith("data:") || g.startsWith("http://") || g.startsWith("https://")) return g;
    if (temsiliMi(g)) return "/gorseller/temsili/k/" + g.slice(8) + ".webp";
    return Y + "k/" + g + ".webp";
  }

  function buyukSrc(g) {
    if (!g) return "";
    if (g.startsWith("data:") || g.startsWith("http://") || g.startsWith("https://")) return g;
    if (temsiliMi(g)) return "/gorseller/" + g + ".webp";
    return Y + g + ".webp";
  }

  function buyut(gorsel, yazi) {
    const d = document.createElement("div"); d.className = "yf-buyuk";
    d.innerHTML = `<figure><img src="${buyukSrc(gorsel)}" alt=""><figcaption></figcaption></figure>`;
    const yz = d.querySelector("figcaption"); yz.textContent = yazi;
    if (temsiliMi(gorsel)) { const s = document.createElement("small"); s.textContent = "Temsili görsel"; yz.append(s); }
    d.onclick = () => d.remove();
    document.body.appendChild(d);
  }

  function menuKimligi(ul) {
    const dg = ul.parentNode.querySelector(".degerlendir");
    return dg ? dg.dataset.menu || "" : "";
  }

  function seceneklereAyir(yazi) {
    const k = kucuk(yazi);
    if (k.includes("zeytin") && !k.includes("zeytinyağlı")) {   /* "Siyah / yeşil zeytin" tek kalemdir; zeytinyağlı yemekler ayrı seçenektir */
      return [yazi];
    }
    if (!yazi.includes("/")) return [yazi];
    return yazi.split("/").map(p => p.trim()).filter(Boolean);
  }

  // Yurt ve Üniversite Evi tamamen ayrılmıştır!

  /* ---- Fotoğrafı olmayan yemekler için temsili görseller ----
     gorseller/temsili/<ad>.webp (k/ altında küçüğü). İlk uyan satır kullanılır, sıra önemlidir.
     FOTOLAR tablosuna yemeğin gerçek fotoğrafı eklenince burası hiç çalışmaz: temsili görsel kendiliğinden kalkar.
     Görseller tasarim/temsili-yemek/ ile üretilir. */
  const TEMSILI = [
    ["corba-kirmizi", /(ezogelin|domates|tarhana|mercimek|süzme|harput|kırmızı|işkembe).*çorba/],
    ["corba-beyaz", /(ayran|yayla|yoğurt|tutmaç|dövme|toyga|düğün|terbiyeli|krema|mantar|un ).*çorba/],
    ["corba-sari", /çorba/],
    ["yogurtlu-pancar", /pembe sultan|pancar/],
    ["yogurtlu-havuc", /havuç tarator/],
    ["tursu", /turşu/],
    ["yogurtlu", /cacık|haydari|tarator|yoğurt$/],
    ["salata", /salata|söğüş|piyaz|ezme|yeşillik/],
    ["manti", /mantı/],
    ["firin", /graten|fırın(da)? makarna|lazanya/],
    ["makarna", /makarna|erişte|spagetti|noodle/],
    ["pilav-bulgur", /bulgur/],
    ["pilav-beyaz", /pilav|kuskus/],
    ["borek", /börek|böreği|gözleme|katmer/],
    ["burger", /burger(?! köfte)|ekmek arası/],
    ["hamur", /poğaça|açma|simit|çörek|pişi|kruvasan|^peynirli$|^zeytinli$/],
    ["tatli-cikolata", /browni|ıslak kek|çikolatalı/],
    ["cikolata", /çikolata|pekmez/],
    ["puding", /puding|supangle/],
    ["tatli-tulumba", /tulumba|lokma/],
    ["tatli-sutlu", /sütlaç|kazandibi|muhallebi|keşkül|aşure|dondurma/],
    ["tatli-kek", /kek|revani|helva|irmik|pasta|kurabiye/],
    ["tatli-serbetli", /tatlı|baklava|kadayıf|şekerpare|künefe/],
    ["recel", /reçel|marmelat/],
    ["mandalina", /mandalina|portakal/],
    ["elma", /elma/],
    ["muz", /muz/],
    ["meyve", /meyve|armut|üzüm|karpuz|kavun|şeftali|kiraz|çilek/],
    ["icecek", /^ayran|^süt$|^kefir/],
    ["yumurta", /yumurta|omlet|menemen/],
    ["ekmek", /ekmek|lavaş|bazlama|tost/],
    ["peynir", /peynir|kaşar|tereyağ|labne/],
    ["balik", /balı[kğ]|somon|istavrit|hamsi|levrek|çipura|mezgit|palamut|uskumru/],
    ["kizartma", /çıtır|nugget|şinitzel|şnitzel|mücver/],
    ["patlican", /patlıcan|karnıyarık|imam bayıldı|musakka/],
    ["dolma", /dolma|sarma/],
    ["patates", /patates|kızartma/],
    ["ispanak", /ıspanak|pazı|semizotu/],
    ["tavuk", /tavuk (biftek|külbastı)/],
    ["sebze", /karnabahar|pırasa|brokoli|kaba[kğ]|lahana|türlü|sebze/],
    ["bezelye", /bezelye/],
    ["taze-fasulye", /taze fasulye|bamya/],
    ["baklagil", /fasulye|barbunya|börülce|mercimek yemeği/],
    ["kofte", /köfte|külbastı|(kilis|antep) tava/],
    ["nohut", /nohut/],
    ["tavuk", /tavuk|piliç|hindi/],
    ["etli-yemek", /kebap|kebab|kavurma|güveç|sote|tava|haşlama|(^| )et(li)?( |$)/]
  ];
  const temsiliMi = g => String(g).startsWith("temsili/");
  function temsiliBul(ad) {
    const k = kucuk(ad), t = TEMSILI.find(x => x[1].test(k));
    return "temsili/" + (t ? t[0] : "varsayilan");
  }

  function fotoBulHepsi(ad, yer = "yurt") {
    if (!ad) return null;
    const k = kucuk(ad), sl = slugYap(ad), asc = asciiYap(ad);
    const yerKodu = yer === "unievi" ? "unievi" : "yurt";

    // Sabit tabloda ara (FOTOLAR.yurt veya FOTOLAR.unievi)
    const yerTablo = FOTOLAR[yerKodu] || {};
    const v = yerTablo[k] || yerTablo[asc] || yerTablo[sl];
    if (v) return Array.isArray(v) ? v : [v];

    return [temsiliBul(ad)]; // gerçek fotoğraf yoksa temsili görsel
  }
  function fotoBul(ad, yer = "yurt") {
    const h = fotoBulHepsi(ad, yer);
    return h ? h[0] : null;
  }


  // Gelecek günlerin menüsü gibi başka yerlerde kullanılmak üzere dışa aç
  window.KC_FOTO = { gercekMi: g => !!g && !temsiliMi(g), bul: fotoBul, hepsi: fotoBulHepsi, src: resimSrc, ayir: seceneklereAyir, buyut: buyut };

  // "A / B / C" biçimindeki seçenekleri alt alta, ayrı satırlarda göster
  function altAlta(el, yazi) {
    el.textContent = "";
    const p = seceneklereAyir(yazi);
    if (p.length < 2) { el.textContent = yazi; return; }
    const w = document.createElement("span"); w.style.cssText = "display:block;flex:1 1 0;min-width:0"; p.forEach(x => { const d = document.createElement("span"); d.style.display = "block"; d.textContent = x; w.appendChild(d); }); el.appendChild(w);
  }

  /* =====================================================================
     MENÜ GÜNCELLEME (Yurt ve Üniversite Evi Kendi Görsellerini Alır)
     ===================================================================== */

  /* KYK yurt yemek fiyatları — Elazığ Gençlik ve Spor İl Müdürlüğü 2026-2027 Yemek Gramaj ve Fiyat Listesi.
     [tl, gramaj] ; kurallar sırayla denenir, ilk eşleşen kazanır. */
  const KYK_KAHVALTI = [
    [/kaşarlı tost/, 65, "Yarım ekmek"], [/sucuklu tost/, 55, "Yarım ekmek"], [/karışık tost|tost/, 65, "Yarım ekmek"],
    [/salamlı.*sandviç/, 65, "Sandviç ekmeği"], [/sandviç/, 65, "Sandviç ekmeği"],
    [/pizza|kumpir/, 50, "150 g"], [/sosisli patates/, 32, "150 g"], [/sosis/, 28, "100 g"],
    [/gözleme/, 65, "1 adet"], [/börek/, 35, "120 g"],
    [/haşlanmış patates|patates haşlama/, 10, "150 g"], [/kroket/, 8, "1 adet"],
    [/patates/, 37, "150 g"], [/karışık kızartma/, 40, "150 g"], [/menemen/, 41, "150 g"],
    [/sucuklu (omlet|yumurta)/, 28, "1 yumurta + 25 g sucuk"], [/kaşarlı omlet/, 31, "1 yumurta + 25 g kaşar"],
    [/(peynirli|sebzeli) omlet/, 25, "1 yumurta + 30 g peynir"], [/omlet/, 21, "1 yumurta"],
    [/yumurtalı ekmek/, 11, "1 dilim"], [/haşlanmış yumurta|^yumurta/, 13, "1 adet"],
    [/kahvaltı keki|tuzlu kek/, 30, "100 g"], [/kek/, 17, "50 g"], [/krep|pankek/, 7, "1 adet"],
    [/gevrek/, 12, "40 g"], [/pişi/, 7, "60 g"], [/açma/, 20, "1 adet"], [/simit/, 20, "1 adet"], [/poğaça/, 20, "1 adet"],
    [/krem peynir/, 10, "20 g"], [/üçgen peynir/, 8, "12,5 g"], [/labne/, 10, "20 g"],
    [/tulum|örgü|çeçil|hellim|otlu peynir/, 20, "40 g"], [/kaşar/, 20, "40 g"], [/peynir/, 15, "40 g"],
    [/zeytin/, 11, "30 g"], [/salam/, 11, "35 g"], [/çikolata|fındık kreması/, 9, "20 g"],
    [/pekmez/, 9, "20 g"], [/bal\b/, 10, "20 g"], [/reçel/, 6, "20 g"], [/tereyağ/, 10, "10 g"], [/helva/, 11, "40 g"]
  ];
  const ETLI = /etli|kıymalı|kuşbaşılı|karnıyarık|musakka/;
  const KYK_AKSAM = [
    [/çorba/, 33, "250 g"],
    [/fırın makarna/, 38, "150 g"], [/mantı/, 45, "250 g"],
    [/pirinç pilavı|pilav(?!.*bulgur)(?=.*pirinç)/, 38, "150 g"], [/bulgur/, 38, "200 g"], [/pilav/, 38, "150 g"],
    [/makarna(?! salata)|erişte|spagetti/, 38, "200 g"], [/börek/, 35, "120 g"],
    [/fıstıklı (baklava|kadayıf)/, 50, "100 g"], [/ekmek kadayıfı|şekerpare|revani|lokma|tulumba|kalburabastı/, 38, "100 g"],
    [/baklava|kadayıf|şöbiyet/, 46, "100 g"], [/aşure/, 40, "150 g"],
    [/muhallebi|sütlaç|trileçe|güllaç|puding|kazandibi|keşkül/, 38, "150 g"],
    [/helva/, 38, "100 g"], [/yaş pasta|pasta/, 40, "120 g"], [/ayva tatlısı|kabak tatlısı/, 41, "150 g"],
    [/komposto|hoşaf/, 19, "200 g"], [/kek|brownie|browni/, 17, "50 g"],
    [/baget|tavuk but|pirzola/, 93, "250 g"],
    [/tavuk.*(şiş|köfte|döner|şinitzel|şnitzel|ızgara|kızartma|tantuni|burger)|çıtır tavuk|nugget|şinitzel|şnitzel|tantuni/, 93, "200 g"],
    [/tavuk|piliç/, 93, "250 g"],
    [/izmir köfte|çiftlik köfte|terbiyeli köfte|tebiyeli köfte|sulu köfte|rosto köfte|sebzeli köfte/, 93, "250 g"],
    [/patates salatası|patates köftesi|yumurtalı patates|patates kızartması|patates kavurması/, 37, "150 g"],
    [/mercimek köfte|kısır|çiğ köfte|rus salatası|tarator|haydari|lebeniye|şakşuka|mücver|ezme|fava|börülce|humus|piyaz/, 24, "100 g"],
    [/köfte/, 110, "200 g"],
    [/ıspanak/, "D", "200 g"],
    [/kebap|kebabı|tava\b|döner|kavurma|sote|haşlama|kapama|güveç|rosto|et yemeği|tas kebab/, 125, "250 g"],
    [/dolma|sarma/, "D", "200 g"],
    [/kuru fasulye|nohut|barbunya|yeşil mercimek/, "D", "200 g"],
    [/fasulye|türlü|bamya|bezelye|kabak|patates|patlıcan|mantar|ıspanak|pırasa|imam bayıldı|karnıyarık|graten|kızartma|sebze|lahana|karnabahar/, "D", "200 g"],
    [/çoban|gavurdağ|kaşık salata|ege salata/, 24, "150 g"],
    [/kıvırcık|roka|tere|aysberg|yeşil salata/, 18, "50 g"], [/salata/, 21, "100 g"],
    [/turşu/, 13, "80 g"], [/cacık/, 18, "150 g"], [/yoğurt/, 17, "120 g"]
  ];
  function kykFiyat(ad, ogun) {
    const a = String(ad).toLocaleLowerCase("tr-TR");
    const kural = (ogun === "kahvalti" ? KYK_KAHVALTI : KYK_AKSAM).find(k => k[0].test(a));
    if (!kural) return null;
    let tl = kural[1];
    if (tl === "D") tl = ETLI.test(a) ? 93 : 60;
    return { tl, g: kural[2] };
  }
  function tlYaz(v) { return (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ",")) + " ₺"; }

  /* Aynı çeşidin seçenekleri: her biri kendi satırında, araları çizgisiz */
  function secenekKur(li, parcalar, fiyatlar, yer) {
    li.textContent = ""; li.classList.add("fotolu", "cok");
    parcalar.forEach((p, i) => {
      const g = fotoBul(p, yer), f = fiyatlar[i], s = document.createElement("div"); s.className = "yf-s";
      const r = document.createElement("button"); r.type = "button"; r.className = "yf"; r.title = p; r.setAttribute("aria-label", p + (temsiliMi(g) ? " temsili görseli" : " fotoğrafı"));
      const im = document.createElement("img"); im.src = resimSrc(g); im.alt = ""; r.appendChild(im); r.onclick = e => { e.stopPropagation(); buyut(g, p); };
      const m = document.createElement("span"); m.className = "yf-metin"; const a = document.createElement("span"); a.textContent = p; m.appendChild(a);
      s.append(r, m, fiyatYaz(f)); li.appendChild(s);
    });
  }
  function fiyatYaz(f) {
    const e = document.createElement("span"), k = document.createElement("small"); e.className = "yf-fiyat"; k.textContent = f ? f.g : "Fiyat yok";
    if (f) { const b = document.createElement("b"); b.textContent = tlYaz(f.tl); e.appendChild(b); } e.appendChild(k); return e;
  }

  function guncelle(ul) {
    const kimlik = menuKimligi(ul);
    const eskiOz = ul.parentNode.querySelector(".yf-ozet"); if (eskiOz) eskiOz.remove();
    const eskiAg = ul.parentNode.querySelector(".yf-algotur"); if (eskiAg) eskiAg.remove();
    if (!kimlik) return;
    const [yer, tarih, ogun] = kimlik.split("_");
    const fiyatli = yer !== "unievi" && (ogun === "kahvalti" || ogun === "aksam");
    let fiyatVar = false;
    ul.classList.toggle("liste", fiyatli && !!ul.querySelector("li:not(.bos-menu):not(.bos):not(.not)"));   // yurt öğünleri: her yemek tek satır
    const genel = yer === "unievi" ? "unievi" : "yurt";


    // (Eski sabit "Tüm Yemekler" düğmesi kaldırıldı; panel Ayarlar > Yönetici bölümünden ve yorum panelinden açılır.)

    const besin = yer === "unievi" && typeof uniEviBesin !== "undefined" ? uniEviBesin[tarih] : null;
    let sira = -1;
    ul.querySelectorAll("li").forEach(li => {
      if (li.classList.contains("not") && /al götür/i.test(li.textContent)) { li.hidden = true; return; }   // bu bilgi "Al götür kahvaltı" kartında
      if (!(li.classList.contains("bos-menu") || li.classList.contains("not") || li.classList.contains("bos"))) sira++;
      const bv = besin && besin.y ? besin.y[sira] : null;
      if (li.classList.contains("bos-menu") || li.classList.contains("not") || li.classList.contains("bos")) return;

      if (!li.dataset.yemek) {
        li.dataset.yemek = li.textContent.replace(/📷 Fotoğraf.*$/i, "").trim();
      }
      const yazi = li.dataset.yemek;
      if (!yazi) return;

      const parcalar = seceneklereAyir(yazi);
      li.classList.remove("cok");
      if (fiyatli && parcalar.length > 1) {
        const sonek = parcalar[parcalar.length - 1].split(/\s+/).pop();   // "Zeytinli / peynirli açma": fiyat "Zeytinli açma" diye aranır
        const fs = parcalar.map(p => kykFiyat(/^\S+(lı|li|lu|lü)$/i.test(p) ? p + " " + sonek : p, ogun));
        secenekKur(li, parcalar, fs, genel); if (fs.some(Boolean)) fiyatVar = true;
        return;
      }
      let secenekler = [];

      if (parcalar.length === 1) {
        secenekler = (fotoBulHepsi(parcalar[0], genel) || []).map(f => [parcalar[0], f]);
      } else {
        secenekler = parcalar.flatMap(p => (fotoBulHepsi(p, genel) || []).map(f => [p, f]));
      }

      const eskiGrup = li.querySelector(".yf-grup");
      if (eskiGrup) eskiGrup.remove();
      const eskiMetin = li.querySelector(".yf-metin");
      if (eskiMetin) altAlta(li, yazi);
      if (secenekler.length) {
        li.textContent = "";
        const kutu = document.createElement("span"); kutu.className = "yf-grup" + (secenekler.length > 1 ? " cift" : "");
        secenekler.slice(0, 2).forEach(([ad, g]) => {
          const b = document.createElement("button"); b.className = "yf"; b.type = "button"; b.setAttribute("aria-label", temsiliMi(g) ? ad + " temsili görseli" : ad + " fotoğrafı");
          b.title = ad;
          b.innerHTML = `<img src="${resimSrc(g)}" alt="${ad}">`;
          b.onclick = (e) => {
            e.stopPropagation();
            buyut(g, ad);
          };
          kutu.appendChild(b);
        });

        const spanMetin = document.createElement("span");
        spanMetin.className = "yf-metin";
        altAlta(spanMetin, yazi.replace(/ veya (.)/, (x, h) => " / " + h.toLocaleUpperCase("tr")));   /* menüde "veya" yazmaz */

        li.appendChild(kutu);
        li.appendChild(spanMetin);
        li.classList.add("fotolu");
      } else {
        li.classList.remove("fotolu");
        altAlta(li, yazi);
      }

      if (bv) {
        const hedef = li.querySelector(".yf-metin") || li;
        const sat = document.createElement("small"); sat.className = "yf-besin";
        const m = [["Protein", bv[1]], ["Karb.", bv[2]], ["Yağ", bv[3]]].filter(x => x[1] != null)
          .map(([e, v]) => `<span>${e} <b>${String(v).replace(".", ",")} g</b></span>`).join("");
        sat.innerHTML = m;
        if (m) hedef.appendChild(sat);
        const kc = document.createElement("span"); kc.className = "yf-kcal"; kc.innerHTML = `${bv[0]}<small> kcal</small>`;
        li.appendChild(kc);
      }

      const eskiF = li.querySelector(".yf-fiyat"); if (eskiF) eskiF.remove();
      li.querySelectorAll(".yf-sec-fiyat").forEach(x => x.remove());
      if (fiyatli) {
        const f = kykFiyat(li.dataset.yemek, ogun);
        if (f) {
          fiyatVar = true;
          const metin = li.querySelector(".yf-metin") || li;
          li.appendChild(fiyatYaz(f));
          metin.querySelectorAll(":scope > .yf-besin").forEach(x => x.remove());
        }
      }

    });

    /* Özet: Üniversite Evi öğününün enerjisi ile menünün yanında verilenler tek alanda (yurt ve Üniversite Evi aynı düzen) */
    if (ul.querySelector("li:not(.bos-menu):not(.bos):not(.not)")) {
      const oz = document.createElement("div"); oz.className = "yf-ozet"; let ic = "", dip = "";
      const f = v => String(v).replace(".", ",");
      if (fiyatVar) {
        dip = "GSB Elazığ 2026–2027 listesine göre";
      } else if (besin && besin.t) {
        const t = besin.t;
        ic = `<div class="yf-oz-ust"><span>Toplam enerji</span><b>${t[0]}<small> kcal</small></b></div><div class="yf-oz-besin"><span>Protein <b>${f(t[1])} g</b></span><span>Karbonhidrat <b>${f(t[2])} g</b></span><span>Yağ <b>${f(t[3])} g</b></span></div>`;
      }
      let ek = YANINDA[yer === "unievi" ? "unievi" : "yurt"];
      /* Ekmek arası köfte ve hamburger olan menülerde ketçap + mayonez de verilir */
      const menuMetni = [...ul.querySelectorAll("li")].map(li => li.dataset.yemek || li.textContent).join(" ").toLocaleLowerCase("tr-TR");
      if (ek && /ekmek arası|burger/.test(menuMetni)) ek = ek.concat([["Ketçap", "sos-ketcap"], ["Mayonez", "sos-mayonez"]]);
      oz.innerHTML = ic + '<div class="yf-oz-ek"><span>Yanında</span><div></div></div>' + (dip ? `<p>${dip}</p>` : "");
      const kap = oz.querySelector(".yf-oz-ek div");
      ek.forEach(([adLabel, dosyaAd]) => {
        const b = document.createElement("button"); b.type = "button";
        b.innerHTML = `<img src="${Y}k/${dosyaAd}.webp" alt=""><span>${adLabel}</span>`;
        b.onclick = () => buyut(dosyaAd, adLabel);
        kap.appendChild(b);
      });
      ul.after(oz);
    }

    /* Yurt kahvaltısı: menüyü istemeyen 2 kek + 1 meyve suyu alabiliyor (al götür) */
    if (yer !== "unievi" && ogun === "kahvalti" && ul.querySelector("li:not(.bos-menu):not(.bos):not(.not)")) {
      const ag = document.createElement("div"); ag.className = "yf-algotur";
      const acik = (() => { try { return localStorage.getItem("kc_algotur") === "1"; } catch (e) { return false; } })();
      if (acik) ag.classList.add("acik");
      const id = "yf-ag-" + kimlik;
      ag.innerHTML = `<button type="button" class="yf-ag-dugme" aria-expanded="${acik}" aria-controls="${id}">
          <span class="yf-ag-ikon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></span>
          <span class="yf-ag-yazi"><b>Al götür kahvaltı</b><small>Her gün 10.30’a kadar</small></span>
          <svg class="yf-ag-ok" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="yf-ag-govde" id="${id}"><div class="yf-ag-ic">
          <div class="yf-ag-urunler"></div>
          <p class="yf-ag-not">Menü yerine bu paketi alıp götürebilirsin.</p>
        </div></div>`;
      const urunler = [["yurt-algotur-sandvic", "Sandviç", "Peynirli, sebzeli", "1 adet"], ["yurt-algotur-kek", "Meyveli kek", "Torku Favorimo", "2 adet"], ["yurt-algotur-meyve-suyu", "Meyve suyu", "Lavi Fruitmix · 200 ml", "1 adet"]];
      const kap = ag.querySelector(".yf-ag-urunler");
      urunler.forEach(([g, ad, alt, adet]) => {
        const b = document.createElement("button"); b.type = "button"; b.className = "yf-ag-urun";
        b.setAttribute("aria-label", adet + " " + ad + " fotoğrafı");
        b.innerHTML = `<span class="yf-ag-foto"><img src="${resimSrc(g)}" alt="" loading="lazy"><i>${adet.replace(" adet", "×")}</i></span><span class="yf-ag-ad"><b>${ad}</b><small>${alt}</small></span>`;
        b.onclick = (e) => { e.stopPropagation(); buyut(g, adet + " " + ad + " (" + alt + ")"); };
        kap.appendChild(b);
      });
      const dg = ag.querySelector(".yf-ag-dugme");
      dg.onclick = (e) => {
        e.stopPropagation();
        const ac = !ag.classList.contains("acik");
        ag.classList.toggle("acik", ac); dg.setAttribute("aria-expanded", ac);
        try { localStorage.setItem("kc_algotur", ac ? "1" : "0"); } catch (er) {}
        try { if (window.KC_SES && KC_SES.titret) KC_SES.titret(8); } catch (er) {}
      };
      let son = ul;
      while (son.nextElementSibling && /\byf-ozet\b/.test(son.nextElementSibling.className)) son = son.nextElementSibling;
      son.after(ag);
    }
  }

  function hepsiniGuncelle() {
    document.querySelectorAll("ul.yemekler").forEach(guncelle);
  }

  function baslat() {
    hepsiniGuncelle();
    document.querySelectorAll("ul.yemekler").forEach(ul => {
      new MutationObserver(() => guncelle(ul)).observe(ul, { childList: true });
      const dg = ul.parentNode.querySelector(".degerlendir");
      if (dg) new MutationObserver(() => guncelle(ul)).observe(dg, { attributes: true, attributeFilter: ["data-menu"] });
    });
    window.addEventListener("kc-auth-degisti", hepsiniGuncelle);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baslat); else baslat();
})();
