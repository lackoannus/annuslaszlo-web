# annuslaszlo-web – szabályok Claude-nak

- Astro statikus oldal. Nyelv: magyar. Ügyfeleket **magázza**, egyes szám első személyben (én) beszél.
- Hangnem: prémium, modern, hozzáértő, közvetlen. Csak valós, igazolható állítás. Nincs túlzás, nincs „100%”, nincs „mi”.
- Személyes adatok és árak csak a `src/adatok.ts`-ben. Referencia = egy `.md` a `src/munkak/` mappában.
- Lacko korábbi munkáihoz (BYD, Ring, GMS, Károlyház, Konstantin társasház) itt csak hivatkozunk, azokat nem módosítjuk.
- Feature ágon dolgozz, kis commitokkal. main-be csak Lacko engedélyével. Élesítés (`eles`) csak az ő jóváhagyásával.
- Build előtt és után: `npm run build` hiba nélkül fusson.
