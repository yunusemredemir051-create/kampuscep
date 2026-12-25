# 3 boyutlu oyunların model kaynakları
Yalancılar Kahvesi ve Kampüs Koşusu'nun bütün karakter ve nesneleri bu betiklerle üretilir; hazır model kullanılmadı.
- Beden ağı ve iskelet: MakeHuman / MPFB2 temel ağı (**CC0**, atıf gerekmez). Yüz, saç, kıyafet, ayakkabı ve çanta betiklerde üretilir.
- `dort.py` + `cikar.py`: Hamdi Usta, Selin, Tarık, Nermin Hoca · `mekan.py` + `pisir.py`: kahvehane ve ışığı · `deniz.py`: koşucu · `kampus.py`: kampüs
- Gerekenler: Python + `bpy` 5.3, `numpy`, `scipy`, `opencv`; MPFB2 deposu. Betiklerin başındaki yollar kendi bilgisayarına göre değiştirilir.
- Küçültme: `npx gltf-transform optimize girdi.glb cikti.glb --compress meshopt --simplify false --instance false --palette false --flatten false --join false`
- `oyunlar/uc/three.js`: `three-giris.js`'teki parçaların esbuild ile tek dosyaya sıkıştırılmışı (three.js, MIT).
- 2. tur karakterleri (`canli2.py`, `bas2.py`, `pis.c`): kabartmalı yüz, açılıp kapanan ağız içi, tek parça giysi, dikişli eldiven; renk ve kabartma dokuya pişirilir. Çalıştırma: `gcc -O3 -shared -fPIC pis.c -o pis.so`, sonra `python3 canli2.py aslan`. Altı hayvan da bununla üretilir.
- `agiz.py`: her konuşma dosyasını kendi sözüyle hizalar, harflerin zamanını `ses/agiz.json`'a yazar. Yeni ses eklenince yeniden çalıştırılır (kredi harcamaz).
- `mekan5.py` + `pisir4.py` + `mekan-birlestir.py`: kahvehanenin son hâli (4. tur: uzun tezgâh, soba, oyun otomatları, sahne, tüplü televizyon, radyo, fotoğraflar). Çalıştırma aşağıdaki gibidir. `ates.py`: patlamanın alev kareleri; sıvı benzetimiyle hesaplanıp tek dokuya dizilir. Kedi `oyunlar/yalancilar-kahvesi/kedi.js`'te kodla kurulur, model dosyası yoktur.
- `mekan4.py`: 3. turun kahvehanesi (arka masalar, çay ocağı, altı boş koltuk). `python3 mekan4.py ceyrek 0 28` … `3`, `ceyrek -1 1`, sonra `mekan-birlestir.py`. 4096 px dokunun 2560 px'lik telefon kopyası `mekan-k.webp`. Lamba, pencere ve masa yerleri değişirse `mekan.js` (LAMBA, PENCERE) ve `arka.js` (YER) birlikte güncellenir. `minik.py`: kahvenin kedisi. `esya.py`: bomba, gösterge ibresi, cam ve pense (`gltf-transform simplify --ratio 0.4`).
- `m/arka/`: arka masadakiler; ana karakterlerin `weld` + `simplify --ratio 0.12 --error 0.01` ile hafifletilmiş, 320 px dokulu kopyaları.
- `ses-efekt.py`: üretilen efekt kayıtlarını kesip `ses/ef-*.mp3` yapar. Var olan ses ikinci kez üretilmez.
- 5. tur: `gece.py` (altı karakterin gece kıyafetleri; `canli2.py` kullanır), `masa5.py` (oymalı ceviz masa ve deri koltuklar), `esya.py` (saatçi işi bomba ve pense). `diyalog.txt`: karşılıklı konuşmalar; her satır bir laf ile cevabını bağlar. Değişince `python3 tasarim/3b/oyun/sozler.py`, sonra `node testler/yalancilar-soz-test.mjs 1000`.
