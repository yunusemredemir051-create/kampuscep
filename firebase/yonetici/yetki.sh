#!/usr/bin/env bash
# Bir Google hesabına yönetici yetki kaydını (custom claim admin: true) verir ya da kaldırır.
# Google Cloud Shell'de, projenin sahibi olan hesapla çalıştırılır (anahtar dosyası indirilmez, şifre yazılmaz). Adımlar: OKU.md
#   bash yetki.sh ver KULLANICI_UID      bash yetki.sh kaldir KULLANICI_UID      bash yetki.sh bak KULLANICI_UID
set -euo pipefail
PROJE="${PROJE:-kampuscepte-2b0a1}"; ADRES="${ADRES:-https://identitytoolkit.googleapis.com}/v1/projects/$PROJE/accounts"
IS="${1:-}"; KIM="${2:-}"
[[ "$IS" =~ ^(ver|kaldir|bak)$ && "$KIM" =~ ^[A-Za-z0-9]{20,40}$ ]] || { echo "Kullanım: bash yetki.sh ver|kaldir|bak KULLANICI_UID"; exit 1; }
JETON="${JETON:-$(gcloud auth print-access-token)}"
iste() { curl -sS --fail-with-body -X POST "$ADRES:$1" -H "Authorization: Bearer $JETON" -H "x-goog-user-project: $PROJE" -H "Content-Type: application/json" -d "$2"; }
case "$IS" in
  ver)    iste update "{\"localId\":\"$KIM\",\"customAttributes\":\"{\\\"admin\\\":true}\"}" >/dev/null ;;
  kaldir) iste update "{\"localId\":\"$KIM\",\"customAttributes\":\"{}\"}" >/dev/null ;;
esac
# Yalnızca yetki alanı gösterilir; e-posta ekrana yazılmaz
C="$(iste lookup "{\"localId\":[\"$KIM\"]}")"
if ! grep -q '"localId"' <<<"$C"; then echo "Bu kimlikle bir hesap bulunamadı."; exit 1; fi
if grep -q 'admin\\": *true' <<<"$C"; then echo "Bu hesap YÖNETİCİ. (Sitede çıkış yapıp yeniden girince geçerli olur.)"; else echo "Bu hesap yönetici DEĞİL."; fi
