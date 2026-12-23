# 3 boyutlu oyunların model kaynakları
Yalancılar Kahvesi ve Kampüs Koşusu'nun bütün karakter ve nesneleri bu betiklerle üretilir; hazır model kullanılmadı.
- Beden ağı ve iskelet: MakeHuman / MPFB2 temel ağı (**CC0**, atıf gerekmez). Yüz, saç, kıyafet, ayakkabı ve çanta betiklerde üretilir.
- `dort.py` + `cikar.py`: Hamdi Usta, Selin, Tarık, Nermin Hoca · `mekan.py` + `pisir.py`: kahvehane ve ışığı · `deniz.py`: koşucu · `kampus.py`: kampüs
- Gerekenler: Python + `bpy` 5.3, `numpy`, `scipy`, `opencv`; MPFB2 deposu. Betiklerin başındaki yollar kendi bilgisayarına göre değiştirilir.
- Küçültme: `npx gltf-transform optimize girdi.glb cikti.glb --compress meshopt --simplify false --instance false --palette false --flatten false --join false`
- `oyunlar/uc/three.js`: `three-giris.js`'teki parçaların esbuild ile tek dosyaya sıkıştırılmışı (three.js, MIT).
- 2. tur karakterleri (`canli2.py`, `bas2.py`, `pis.c`): kabartmalı yüz, açılıp kapanan ağız içi, tek parça giysi, dikişli eldiven; renk ve kabartma dokuya pişirilir. Çalıştırma: `gcc -O3 -shared -fPIC pis.c -o pis.so`, sonra `python3 canli2.py aslan`. Şimdilik yalnızca aslan.
- `agiz.py`: her konuşma dosyasını kendi sözüyle hizalar, harflerin zamanını `ses/agiz.json`'a yazar. Yeni ses eklenince yeniden çalıştırılır (kredi harcamaz).
