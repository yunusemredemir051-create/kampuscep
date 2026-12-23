# 3 boyutlu oyunların model kaynakları
Yalancılar Kahvesi ve Kampüs Koşusu'nun bütün karakter ve nesneleri bu betiklerle üretilir; hazır model kullanılmadı.
- Beden ağı ve iskelet: MakeHuman / MPFB2 temel ağı (**CC0**, atıf gerekmez). Yüz, saç, kıyafet, ayakkabı ve çanta betiklerde üretilir.
- `dort.py` + `cikar.py`: Hamdi Usta, Selin, Tarık, Nermin Hoca · `mekan.py` + `pisir.py`: kahvehane ve ışığı · `deniz.py`: koşucu · `kampus.py`: kampüs
- Gerekenler: Python + `bpy` 5.3, `numpy`, `scipy`, `opencv`; MPFB2 deposu. Betiklerin başındaki yollar kendi bilgisayarına göre değiştirilir.
- Küçültme: `npx gltf-transform optimize girdi.glb cikti.glb --compress meshopt --simplify false --instance false --palette false --flatten false --join false`
- `oyunlar/uc/three.js`: `three-giris.js`'teki parçaların esbuild ile tek dosyaya sıkıştırılmışı (three.js, MIT).
