#!/usr/bin/env bash
# Az első feltöltés előtt létrehozza a feltöltő üres listafájlját a tárhelyen.
# Miért kell? A feltöltő (FTP-Deploy-Action) előbb le akarja tölteni ezt a fájlt. Ha nincs ott,
# a Nethely megszakítja a kapcsolatot (ECONNRESET), és az egész feltöltés leáll.
# Ha a fájl már ott van, nem nyúl hozzá.
set -u
tanusitvany=()
fajl='.ftp-deploy-sync-state.json'

# A jelszó a szabványos bemeneten megy át, így a futó parancsok listájában nem látszik.
jelszo="${FTP_PASS//\\/\\\\}"
jelszo="${jelszo//\"/\\\"}"
ftp() {
  printf 'user = "%s:%s"\n' "$FTP_USER" "$jelszo" \
    | curl -sS --ssl-reqd --connect-timeout 20 --retry 2 --retry-all-errors --retry-delay 5 "${tanusitvany[@]}" -K - "$@"
}

# A mappa listájából nézzük meg, ott van-e már (egy nem létező fájl letöltése okozza a hibát).
# A "LIST -a" a ponttal kezdődő fájlokat is mutatja; ha a szerver nem ismeri, marad a sima lista.
listaz() { ftp -X 'LIST -a' "ftp://${FTP_HOST}/" || ftp "ftp://${FTP_HOST}/"; }
lista="$(listaz)"; kod=$?
if [ "$kod" -eq 60 ]; then
  # A kapcsolat így is titkosított. A feltöltő lépés alapból szintén nem ellenőrzi a tanúsítványt.
  echo "::warning::Az FTP szerver tanúsítványa nem ellenőrizhető, enélkül folytatom."
  tanusitvany=(--insecure)
  lista="$(listaz)"; kod=$?
fi
if [ "$kod" -ne 0 ]; then
  echo "::error::Nem sikerült belépni a tárhelyre vagy kiolvasni a mappát (curl hibakód: $kod)."
  exit 1
fi
if grep -qF -- "$fajl" <<< "$lista"; then
  echo "A listafájl már megvan, nincs teendő."
  exit 0
fi

ures="$(mktemp)"
printf '{"description":"DO NOT DELETE THIS FILE. FTP-Deploy-Action","version":"1.0.0","generatedTime":%s000,"data":[]}' "$(date +%s)" > "$ures"
if ! ftp -T "$ures" "ftp://${FTP_HOST}/${fajl}"; then
  echo "::error::Nem sikerült létrehozni a listafájlt."
  exit 1
fi
echo "Első feltöltés: üres listafájl létrehozva."
