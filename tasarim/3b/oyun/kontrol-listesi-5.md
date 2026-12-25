# Yalancılar Kahvesi, 5. tur: kontrol listesi

✅ yapıldı ve denendi · ⚠️ yapıldı ama eksik denendi, nedeni yanında

**Her satır için geçerli:** denemeler bilgisayarda, ekran kartı olmayan bir tarayıcıda yapıldı. **Gerçek telefonda denenmedi, sesler kulakla dinlenmedi.**

| # | Madde | Durum | Nasıl denendi |
|---|---|---|---|
| 1 | Kart değdikten sonra en geç yarım saniyede sıra geçiyor | ✅ | Bot maçlarında ölçüldü (aşağıda) |
| 1 | Konuşma, gülme ve jest sırayı bekletmiyor; bot en çok 3-4 sn düşünüyor | ✅ | Aynı ölçüm |
| 2 | Işık, ses, sarsıntı ve titreşim aynı anda | ⚠️ | Bilgisayarda ölçüldü; telefonun hoparlör gecikmesi oyunun içinde hesaba katılıyor ama telefonda ölçülmedi |
| 2 | Patlama efektleri maçtan önce hazır | ✅ | Patlama anında yeni derlenen parça sayısı: 0 |
| 3 | El, kol, parmak kafaya, kulağa, masaya, bombaya girmiyor | ⚠️ | Bütün jestler × 6 karakter ölçüldü. El ile bomba arası en az 12 mm boş. Yanağa ve kulağa değen iki harekette (alın silme, kulak kapatma) el ya da ön kol kürkün içine 1-3 cm gömülebiliyor |
| 3 | Pense doğru kabloya gidiyor, el sapları kavrıyor | ✅ | 3 kablo × 6 karakter; kesme anında uç ile tel arası en çok 9 mm. Kendi görünümümüzde 3 kablo ayrıca |
| 3 | Nefes, omuz, göz, mimik, yüksek çözünürlüklü kaplama | ✅ | Yakın çekim |
| 4 | Aşağı ve yana bakınca yaka içi, boyun, omuz üstü görünmüyor | ✅ | 6 karakter × 9 uç açı; bu bölgeler boyanıp sayıldı, hepsinde 0 nokta |
| 5 | Patlayanın bombası kayboluyor, herkesin tek bombası var, önünde duruyor | ✅ | 27 maçta saniyede 20 kez sayıldı: fazladan bomba yok, yanlış yerde bomba yok |
| 5 | Saatçi işi yeni bomba | ✅ | Yakın çekim |
| 6 | Oymalı ceviz masa, deri koltuk, renkli tabak ve örtü, aynı düzen | ✅ | Dört koltuktan görüntü |
| 7 | Sakin yüksek köşe, her maçta başka koltuk ve manzara | ✅ | Dört koltuktan görüntü; çevrim içinde koltuk sırası sunucu testinde |
| 8 | Uzaklığa göre kısık, boğuk, yankılı sesler; sürekli gülen kaldırıldı; sözsüz müzik, ayardan kapanıyor | ⚠️ | Çalışması denendi, kulakla dinlenmedi |
| 8 | Buğulu cam, ışık tozu, sıcak ışık | ✅ | Görüntü |
| 9 | Birbirine bağlı diyaloglar | ✅ | 180 diyalog; 1000 sanal maçta cevabı uymayan çıkmadı |
| 9 | Son söz: karakter başına en az 4 | ✅ | 5'er tane; sonra o kişi hiç konuşmadı |
| 10 | Duman 15 saniyede bitiyor, ateş önce sönüyor, kan ve is tüye işliyor | ✅ | Kare kare |
| 10 | Yapraklı, saplı, küçük gerçek gül | ✅ | Yakın çekim |
| 11 | Takım elbise, kadife ceket, gece elbisesi | ✅ | Her karakter ayrı görüntülendi; patlamada da bakıldı |
| - | Zayıf telefonda kalite kendiliğinden düşüyor | ⚠️ | Kaplama boyları üç kademeli; gerçek zayıf telefonda denenmedi |

## Ölçümler

| Ölçüm | 4. tur | 5. tur |
|---|---|---|
| Kart masaya değdi → sıra geçti | ortalama 4,1-4,5 sn (en çok 5,6) | ortalama 0,3 sn (en çok 0,5) |
| Bot düşünme | ortalama 2,5-2,8 sn (en çok 3,7) | ortalama 1,5-1,6 sn (en çok 3,1) |
| Kart dağıtma | 6,2 sn | 3,0 sn |
| "Yalancı!" → bomba elde | 9,2 sn | 3,7 sn |
| Kablo kesildi, kurtuldu → oyun sürüyor | 9,1 sn | 2,7 sn |
| Patlamada sesin ışıktan geç duyulması | 59 ms | 3-5 ms |
| Patlama anında ilk kez hazırlanan görüntü parçası | 1 | 0 |

Süreler oyunun kendi saatiyle, ses farkı gerçek saatle ölçüldü.

## Eksik kalanlar

- "Yalancı!" diye bağıran biri, o sırada süren lafı kesebilir; o zaman sorunun cevabı duyulmaz. Yanlış cevap verilmez.
- Oyunun tek kadın karakteri Nazlı olduğu için gece elbisesi onda.
