/* YALNIZCA ÖNİZLEME: gerçek sunucu yayınlanana kadar tabloyu bu cihazda taklit eder. Kişiler uydurmadır; puan yine kurallar.js ile doğrulanır. */
(function(){
  var A="kc-tablo-deneme",AD=[["Mavi Baykuş","a01"],["kampüs_kaplanı","b04"],["Zeytin","a07"],["GeceKuşu23",""],["Çaycı","b12"],["Pusula","a16"],["lodos","b19"],["Vişne",""],["Kuzey Işığı","a22"],["mor.defter","b27"],["Tarçın","a13"],["Bozkır","b02"]];
  var EN={"2048":[12480,"tek"],yilan:[620,"hizli"],hafiza:[3760,"zor"],"kelime-avi":[2540,"zor"],refleks:[212,"tek"],bilgi:[2480,"karisik"],sudoku:[2650,"uzman"],"yalancilar-kahvesi":[1850,"tek"],"kampus-kosusu":[9840,"tek"]},V={},K=KC_KURAL;
  function oku(){try{return JSON.parse(localStorage.getItem(A))||{s:{},g:1}}catch(e){return {s:{},g:1}}} function yaz(d){localStorage.setItem(A,JSON.stringify(d))}
  function hepsi(o){var d=oku(),t=(K.oyunlar[o]||{}).ters,e=EN[o],l=AD.map(function(a,i){return {ad:a[0],av:a[1]?"img:"+a[1]:"",puan:t?e[0]+i*17+i%3*4:Math.round(e[0]*Math.pow(.83,i)/5)*5,sev:e[1]}});if(d.ad&&d.s[o])l.push({ad:d.ad,av:d.av,puan:d.s[o].p,sev:d.s[o].v,ben:true});l.sort(function(x,y){return t?x.puan-y.puan:y.puan-x.puan});l.forEach(function(x,i){x.sira=i+1});return l}
  function kalan(o,l,b){if(!b||b.sira<=10)return 0;return Math.abs(l[9].puan-b.puan)+1}
  var hesap={girisli:function(){return !!oku().g},jeton:function(){return Promise.resolve(oku().g?"deneme":"")},giris:function(){var d=oku();d.g=1;yaz(d);kcBildirim("Önizleme: gerçek Google girişi yerine deneme girişi yapıldı","bilgi");return Promise.resolve(true)}};
  function veri(a,u){return V[a]?Promise.resolve():fetch(u).then(function(r){return r.json()}).then(function(j){V[a]=j})}
  function iste(yol,g,j){return new Promise(function(r){setTimeout(r,250)}).then(function(){
    var d=oku(),o=g&&g.oyun||(yol.split("oyun=")[1]);
    if(yol==="/basla")return {bilet:{id:"d"+Math.random(),tohum:Math.random()*4294967296|0}};
    if(/^\/tablo/.test(yol)){var l=hepsi(o),b=l.filter(function(x){return x.ben})[0];return {ilk:l.slice(0,10),ben:j?{ad:d.ad,av:d.av,sira:b&&b.sira,puan:b&&b.puan,kalan:kalan(o,l,b)}:undefined}}
    if(yol==="/ad"){if(!/^[\p{L}0-9][\p{L}0-9 ._-]{0,22}[\p{L}0-9.]$/u.test(g.ad.trim())||/^(admin|yönetici)$/i.test(g.ad))throw {kod:"ad"};if(AD.some(function(a){return a[0].toLowerCase()===g.ad.toLowerCase()}))throw {kod:"alinmis"};d.ad=g.ad.trim();d.av=g.av;yaz(d);return {ad:d.ad}}
    if(yol==="/altin")return {bakiye:d.altin==null?100:d.altin,misafir:!d.g,foto:d.foto?d.fotoId:""};
    if(yol==="/gunluk"){var b=Math.floor((Date.now()+108e5)/864e5),O=[20,25,30,40,45,50,60],q=d.gun||{},al=q.son===b,n=al?q.seri:q.son===b-1?q.seri%7+1:1,k=0;if(d.altin==null)d.altin=100;if(g&&g.al&&!al){k=O[n-1];d.altin+=k;d.gun={son:b,seri:n};al=true;yaz(d)}var hf=Math.floor((b+3)/7),hal=d.hafta===hf;if(g&&g.hafta&&!hal){k=100;d.altin+=100;d.hafta=hf;hal=true;yaz(d)}return {gun:n,alindi:al,oduller:O,bakiye:d.altin,kazanc:k||undefined,misafir:!d.g,haftalik:{n:100,alindi:hal,kalan:7-(b+3)%7}}}
    if(yol==="/foto"){if(!d.g)throw {kod:"giris"};if(g.sil){d.foto="";yaz(d);return {foto:""}}d.foto=g.resim;d.fotoId=(Date.now().toString(16)+"000000000000000000000000").slice(0,24);d.av="foto:"+d.fotoId;yaz(d);return {foto:d.fotoId}}
    if(yol==="/fotosikayet")return {};
    if(yol==="/sil"){yaz({s:{},g:d.g});return {}}
    if(yol==="/bitir"){if(!d.ad)throw {kod:"adYok"};return Promise.all([veri("kelimeler","../veri/kelimeler.json"),veri("sorular","../veri/sorular.json"),veri("sudoku","../veri/sudoku.json")]).then(function(){
      var s;try{s=K.oyunlar[o].dogrula(KC_TABLO.__t[g.bilet],g.sev,g.kayit,V)}catch(e){throw {kod:"gecersiz"}}
      var t=K.oyunlar[o].ters,e=d.s[o],y=!e||(t?s.puan<e.p:s.puan>e.p),es=hepsi(o).filter(function(x){return x.ben})[0];if(y){d.s[o]={p:s.puan,v:g.sev};yaz(d)}
      var l=hepsi(o),b=l.filter(function(x){return x.ben})[0];return {puan:s.puan,yeni:y,enIyi:b.puan,sira:b.sira,onceki:es&&es.sira,girdi:y&&b.sira<=10&&(!es||b.sira<es.sira),kalan:kalan(o,l,b),ilk:l.slice(0,10)}})}
  })}
  addEventListener("error",function(e){var t=e.target,m=t&&t.tagName==="IMG"&&/\/foto\/([0-9a-f]{24})$/.exec(t.src);if(!m)return;var d=oku();if(d.foto&&d.fotoId===m[1]){e.stopImmediatePropagation();t.src="data:image/jpeg;base64,"+d.foto}},true);
  window.KC_TABLO_DENEME={hesap:hesap,iste:iste};
  addEventListener("DOMContentLoaded",function(){KC_TABLO.__t={};var a=KC_TABLO.al;KC_TABLO.al=function(i){var x=a(i);if(x)KC_TABLO.__t[x.b]=x.t;return x};var b=document.createElement("p");b.textContent="Önizleme: tablodaki kişiler örnektir";b.style.cssText="margin:18px 4px 0;font:600 13.5px/1.4 var(--font);color:var(--soluk);text-align:center";var m=document.querySelector(".tb-dis");if(m)m.appendChild(b)});
})();
