# Rozpis služieb

Webová appka s mesačným rozpisom služieb, robená hlavne pre telefón. Rozpis číta naživo z Google tabuľky, nič v nej nemení.

**Otvoriť:** https://kalendar-sluzieb.github.io/rozpis/

## Čo vie

- **Rozpis:** celý mesiac ako kalendár alebo zoznam dní, vždy sa otvorí na dnešku.
- **Moje služby:** po výbere mena ukáže najbližšiu službu, priebeh práve bežiacej a počty hodín, služieb, krátkych, víkendov a služieb na 24ke.
- **Dispozície:** pri každom dni guličky, po ťuknutí kto čo zadal. V Nastaveniach je celá mesačná tabuľka.
- **24ka:** redakcia pri každom dni.
- **Export:** služby do kalendára v telefóne, ako text alebo ako obrázok.
- **Pre adminov:** detail mesiaca, výber zdroja a porovnanie rozpisu, plánu a dispozícií.

Bez prihlásenia vidno rozpis a 24ku. Kontakty a celá tabuľka dispozícií sú až po prihlásení menom a PIN-om.

## Pridanie na plochu

- **Android (Chrome):** menu ⋮ → Pridať na plochu
- **iPhone (Safari):** Zdieľať → Pridať na plochu

Nové verzie sa stiahnu samy po otvorení appky. Číslo verzie je úplne dole v Nastaveniach. Bez pripojenia sa ukáže naposledy uložený rozpis.

## Keď niečo nesedí

- **Starý rozpis:** Nastavenia → Zdroje údajov → Obnoviť všetko. Inak sa obnovuje každých 5 minút a po návrate do appky.
- **Mesiac chýba:** v tabuľke ešte nie je alebo sa nepodarilo načítať, appka to napíše.
- **Stará ikona na ploche:** odstráň appku z plochy a pridaj ju znova.

## Súbory

| Súbor | Účel |
|---|---|
| `index.html` | celá appka, bez buildu a bez závislostí |
| `vault.json` | šifrovaná konfigurácia |
| `sw.js`, `manifest.webmanifest`, `icons/` | pridanie na plochu a otvorenie bez pripojenia |
| `desk.json` | výťah 24ky, generuje sa sám |
| `sheets.json`, `plan-sheets.json` | zoznamy hárkov, generujú sa samy |
| `tools/`, `.github/workflows/` | skripty, ktoré tieto súbory obnovujú |
| `CHANGELOG.md` | zmeny po verziách, aj čo z appky zmizlo |
| `CLAUDE.md` | pravidlá a technický popis pre úpravy appky |

Appka beží na GitHub Pages z vetvy `main`, bez vlastného servera. Lokálne sa spustí príkazom `python3 -m http.server 8765` v koreni repozitára.

## História a archív

- [Prehľad verzií](CHANGELOG.md) s odkazom na kód verzie
- [Archív nepoužitých podôb](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/prehlad) s obrázkami

Repozitár je verejný. Nepatria sem PIN-y, heslá, kontakty ani odkazy na neverejné tabuľky.
