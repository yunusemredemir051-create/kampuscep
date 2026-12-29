/* KampüsCepte "Not gönder" bildirimi. script.google.com'da çalışır, site bunu yüklemez. Kurulum: KURULUM.md
   Yalnızca aşağıdaki tek adrese, yalnızca gizli anahtarı bilen sunucunun isteğiyle e-posta yollar. */
const ALICI = "iletisim@kampuscepte.com.tr";

function doPost(e) {
  let g; try { g = JSON.parse(e.postData.contents); } catch (x) { return ContentService.createTextOutput("hata"); }
  const a = PropertiesService.getScriptProperties().getProperty("ANAHTAR");
  if (!a || a.length < 20 || g.anahtar !== a) return ContentService.createTextOutput("hata");
  MailApp.sendEmail({ to: ALICI, subject: String(g.konu).slice(0, 220), body: String(g.metin).slice(0, 4000), name: "KampüsCepte" });
  return ContentService.createTextOutput("tamam");
}

/* Kurulumda bir kez çalıştırılır: e-posta iznini ister ve deneme mesajı yollar */
function dene() { MailApp.sendEmail({ to: ALICI, subject: "Not gönder denemesi", body: "Bu mesaj geldiyse bildirimler çalışıyor.", name: "KampüsCepte" }); }
