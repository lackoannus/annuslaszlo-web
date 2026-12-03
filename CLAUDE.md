# annuslaszlo-web – szabályok Claude-nak

- Astro statikus oldal. Nyelv: magyar. Ügyfeleket **magázza**, egyes szám első személyben (én) beszél.
- Hangnem: prémium, modern, hozzáértő, közvetlen. Csak valós, igazolható állítás. Nincs túlzás, nincs „100%”, nincs „mi”.
- A munkamódszerben az AI-t NEM említjük (Lacko döntése, 2026-12-02). Az AI promóciós videó mint szolgáltatás szerepelhet.
- Weboldal típusok és árak: `src/tipusok.ts` (Lacko árlistája alapján). Személyes adatok és ügyfélvélemények: `src/adatok.ts` (üres vélemény lista = a szekció nem látszik). Referencia = egy `.md` a `src/munkak/` mappában.
- Lacko korábbi munkáihoz (BYD, Ring, Erős Krisztina kozmetika (régi nevén GMS), Károlyház, Konstantin társasház) itt csak hivatkozunk, azokat nem módosítjuk.
- Feature ágon dolgozz, kis commitokkal. main-be csak Lacko engedélyével. Élesítés (`eles`) csak az ő jóváhagyásával.
- Build előtt és után: `npm run build` hiba nélkül fusson.
