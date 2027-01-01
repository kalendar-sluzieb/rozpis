# Rozpis služieb – kontext projektu

Pokyny pre prácu na tejto appke. Repozitár je **verejný**, preto tu nie sú osobné ani prístupové údaje. Ak niečo také potrebuješ, spýtaj sa vlastníka.

## 1. Čo to je

Webová appka s mesačným rozpisom služieb. Číta rozpis z Google tabuľky, ukazuje služby po dňoch, moje služby, 24ku, dispozície a adminom porovnanie s plánovacou tabuľkou. Statická stránka na GitHub Pages bez servera: https://kalendar-sluzieb.github.io/rozpis/

Používa sa hlavne na telefóne (Android Chrome, iPhone Safari, PWA na ploche).

## 2. Spolupráca

- Všetko po slovensky, stručne a k veci. Krátke zhrnutie výsledku, žiadne rozprávanie krokov.
- Pokyny sú často diktované hlasom. Čítaj zámer, nie doslovné slová. Ak je zmena lacná, urob najrozumnejšiu verziu a povedz, čo si zvolil. Pýtaj sa len pri nevratných rozhodnutiach.
- Radšej odporúčanie než séria otázok.
- **„Vráť to, čo zmizlo":** hľadaj `Preč` v `CHANGELOG.md`, vezmi kód verzie pred ňou (`git show <commit>:index.html`) a prenes len danú vec. Ak tam nie je, pozri `archiv/prehlad`.
- **Každú zmenu appky daj najprv do interaktívneho náhľadu** (súkromný artifact „Náhľad rozpisu služieb" v účte vlastníka, stále ten istý odkaz). Screenshot nestačí.
- **Nahrávaj až po výslovnom „nahraj"**, pri každej verzii zvlášť. Všeobecný súhlas sa neráta.
- **Odmietnuté a vyhodené veci sa vždy archivujú** (trvalý súhlas vlastníka): vetva `archiv/<kategoria>-<nazov>` s celou appkou v tom stave a záznam vo vetve `archiv/prehlad` (README: obrázky, prípadne GIF, dátum, popis, prečo skončila, čo sa dá vytiahnuť). Mená na obrázkoch vymyslené, nástroj na fotenie je v `archiv/prehlad` v `nastroj/`. Archív nemaž. Keď sa má niečo vrátiť, prenes len danú vec do aktuálnej verzie.
- Pred odovzdaním otestuj v reálnom prehliadači a povedz, čo si overil a čo nie.
- Pri artifactoch hovor „vytvorený/aktualizovaný", nie „publikovaný".

## 3. Tvrdé obmedzenia

1. Google tabuľky (Google Sheets) sú **len na čítanie** a berú sa ako nemenné. Nikdy ich neupravuj, nepresúvaj v nich údaje, nevytváraj ich kópie ani nemeň ich zdieľanie. Úpravu tabuľky ani **nenavrhuj a nespomínaj** ako možnosť, a to ani pre vlastníka, z akéhokoľvek dôvodu. Riešenie hľadaj vždy na strane appky, botov alebo repozitára. Ak tam žiadne nie je, povedz to rovno a tabuľku nechaj tak.
2. Do repozitára, commitov, náhľadu ani chatu nepatria: PIN-y, heslá, tokeny, telefóny, e-maily ani ID neverejných tabuliek.
3. Kontakty sa nikdy nekódujú pevne. Appka ich číta naživo a ukazuje až po prihlásení. V náhľade a testoch musia byť vymyslené.
4. ID neverejných tabuliek patria len do šifrovaného `vault.json` a do GitHub secrets.
5. Prihlásenia a zadávanie secretov robí vlastník. Testovací PIN si vypýtaj od neho.
6. Bezpečnostné zistenia hlás vlastníkovi, nepíš ich do tohto súboru, issues ani commitov.

## 4. Súbory

| Súbor | Účel |
|---|---|
| `index.html` | Celá appka (HTML + CSS + JS), bez buildu. Upravuje sa priamo. |
| `vault.json` | Šifrovaná konfigurácia. |
| `sw.js` | Service worker, network-first. |
| `manifest.webmanifest`, `icons/` | PWA. |
| `bg/` | Obrázkové pozadia (WebP na výšku, pomer asi 0,62, `-s` je ukážka 150×200 do Nastavení). |
| `fonts/` | Písmo Inter (OFL) pre vzhľad Material mimo zariadení Apple, tie majú vlastné systémové. |
| `CHANGELOG.md` | Prehľad zmien po verziách. Číta ho aj appka (Nastavenia → Zoznam zmien), drž preto formát `## verzia – dátum` a odrážky `- `. |
| `desk.json` | Verejný výťah 24ky, generuje bot. |
| `sheets.json`, `plan-sheets.json` | Zoznamy hárkov (názov + gid), generuje bot. |
| `tools/*.mjs` | Skripty pre GitHub Actions. |
| `.github/workflows/` | `desk.yml` a `plan-sheets.yml` každých 30 min, `sheets.yml` denne. |

- `tools/desk-lib.mjs` je generovaný z funkcií v `index.html` (`fold, MONTH_KEYS, lev, monthIdx, parseMonthTitle, dkClean, dkTok, dkTeam, dkMatch, dkCell, dkIni, dkBuild`). Pri zmene parsovania 24ky ho vygeneruj znova.
- Boty commitujú do `main`, preto pred každým pushom `git pull --rebase`.

## 5. Dáta a načítavanie

- Každý mesiac je samostatný hárok, dispozície sú hárky „Dispo M/RRRR". Číta sa cez read-only gviz endpoint (CSV, záloha JSONP).
- `GVS` číta hárky a skladá ich zoznam: `sheets.json` + pevný zoznam v kóde + hádané názvy na 14 mesiacov dopredu (`guess`, overí `okMonth`).
- `STANDALONE` dáva `months()` a `month(t,d)` pre hlavný dokument aj plán.
- Názvy mesiacov sa rozpoznávajú tolerantne (`parseMonthTitle`, `parseDispoTitle`): emoji, medzery, krátky rok. Plánovacie hárky čítaj podľa `gid`, nie podľa názvu.
- Mesiace sú v `localStorage` (`kal_cache`): najprv sa ukáže uložená verzia, potom živá. Export si vždy vypýta živý mesiac (`liveFor`).
- Obnova: každých 5 min pri otvorenej appke, po návrate z pozadia najviac raz za minútu, ručne cez Zdroje údajov.
- Samoaktualizácia: appka porovnáva `BUILD` na konci `index.html` a pri rozdiele sa načíta znova.

## 6. Prihlásenie

- Tok: `openPick` → `setMe` → `login` → `pinAsk` → `unlockRaw` → `vaultOpen` → `cfgApply`.
- V strede kolesa je logo `LOGO_SVG` (vektor priamo v kóde).
- Vizuál: `pickGo` animuje vybrané meno do stredu kolesa, `pickPin` premení to isté okno (`#psh` → `#pin`) na PIN, `pinWin` ukáže fajku. Veľkosť kolesa ráta `wheelHTML` podľa dĺžky mien a displeja, `wheelSpin` ho pomaly otáča a preklápa mená, aby neboli hore nohami.
- Bez prihlásenia appka funguje, ale bez kontaktov. 24ka je vtedy z `desk.json`.
- Zmena PIN-u platí len na danom zariadení.
- Admini sú v konštante `ADMINS`, admin funkcie stráži `canDetail()`.

## 7. Funkcie

- **Otvorenie:** vždy dnešný mesiac a deň. Neexistujúci, nedohľadaný a nenačítaný mesiac má vlastnú obrazovku `emptyHTML(t,k)` (kalendár so skutočným rozložením dní), spoločnú pre rozpis aj Detail mesiaca.
- **Zobrazenia:** kalendár a zoznam dní, pripnutá hlavička, mini kalendár.
- **Voľná služba v mini kalendári:** svietiaca bodka v rohu dňa (`.mc-t em.fr`). Text v rámiku do bunky nepatrí, nezmestí sa.
- **Štatistiky v hlavičke:** služieb, krátkych, víkendov a na 24ke sú tlačidlá, `goMine(t)` skáče po daných službách od prvej dokola. V mini kalendári vyberá deň.
- **Karta dňa:** sloty RN/TS, SP1–SP3, SP/RN, TS/SP/RN, 24R #1, 24R #2, 24S, 24P a riadky 24ky. Číslo pri 24R je len interný kľúč (`s.slot`), v UI, exporte aj porovnaní sa ukazuje cez `slN` ako „24R" a prehodené mená medzi dvoma 24R nie sú rozdiel. Pred názvom služby sú hodinky (`dpIc`), aby boli pod sebou zarovnané, ručičky ukazujú jej začiatok.
- **Dispozície:** guličky pri dni, vždy v dvoch riadkoch, zarovnané doprava, `ceil(n/2)` v prvom.
  Po ťuknutí `dpOpen(d)` ukáže, kto čo zadal. Číta `GVS.dispo` (gviz inak zahadzuje farebné štvorčeky v číselných stĺpcoch). Farby služieb sú čitateľné od januára 2027, predtým boli len podfarbením buniek.
- **Prechody:** `dpFly` presúva guličky medzi dňom a kartou, `vmFrom`/`vmTo` držia ten istý deň pri prepnutí kalendár ↔ zoznam (do kalendára sa v aktuálnom mesiaci vždy vyberie dnešok; z políčka sa roztiahne priamo skutočná karta cez `transform` a `clip-path`, nie kópia, inak to na konci cukne; počas letu trieda `vmo` vypína ostatné nabiehania), `lgFly` a `lgGlow` po prihlásení, `shDrag` sťahuje každé okno `.psh` prstom a zatvorí ho, okná sa hneď otvoria také vysoké, aby ukázali čo najviac (`max-height` pri `.psh.psh.psh`, bez medzistupňa) (pripája ho `MutationObserver`, zatvára cez klik na `.pbd`).
- **Zasúvanie hlavičky** (`#hbt`): podklad `.hbp`/`.jbh` mení výšku, starý obsah je dočasná kópia `.hbg`, ikonky a služba letia v `.hbf`, všetko 460 ms a rovnaká krivka. Rozbalená má pod poslednou dlaždicou rovnaký okraj ako po bokoch, spodné hrany sa nesmú stretnúť v jednej úrovni. Dá sa aj potiahnuť prstom vo všetkých vzhľadoch: `tog(1)` pohyb zastaví a prst ním posúva (`at`), po pustení ho `go` dokončí alebo vráti aj s pôvodným posunom stránky. Uchopiť sa dá kdekoľvek na hlavičke (`touch-action:none`, trvalý poslucháč pohybu na `.hb`). Spodný okraj má vždy svetlú hranu a tieň, v Material (`.jbh`) aj o niečo svetlejší materiál (`--he`), inak splýva s kartami pod ním. V Material je namiesto šípky úchyt ako na oknách v iOS, reaguje aj na ťuknutie. Karty pod hlavičkou pri tom stoja: rozdiel výšky vyrovná `scrollBy` na začiatku, zoznam sa posúva len celkom hore na stránke (pohyb celého zoznamu pod prstom na telefóne preblikával). Starý a nový obsah sa musia prekrývať, inak je v polovici prázdno. Hlavička nesmie dostať `clip-path`, `opacity` ani `filter`, sklo v nej by sa počas pohybu neroztieralo a na konci by naskočilo. Okná odstraňuje `shGone` až po skutočnom konci pohybu, nie po pevnom čase.
- **Zbalená hlavička v Material** (trieda `hcm`, inde `hcol`, prepína `hbAp`): žiadny stredný blok, ostáva riadok s mesiacom a logom a pod ním služba priamo na skle, bez dlaždíc a štatistík (chce to vlastník). Stmavenie hlavičky je len 0,6 z kariet, lebo pod ňou sú už stmavené karty.
- **Posun mesiacov** (`mNx`, `mOk`): potiahnutím aj šípkami len na mesiace, ktoré majú hárok alebo načítané údaje, hádané názvy sa nerátajú. Keď vedľa nič nie je, obsah ide za prstom len kúsok a pružne sa vráti (`rbDays`, v oknách `dtSwipe`, spoločné `rbD` a `rbB`), vo všetkých vzhľadoch. Výber mesiaca z ponuky ostáva voľný.
- **Živá služba:** `LIVE` a `liveTick` (15 s) ukazujú v hlavičke priebeh a zostávajúci čas, po skončení riadok plynule vymenia. Pred dnešnou službou `lvFit` odpočítava („Pracuješ za …“, na úzkom displeji len „Za …“).
- **Text o službe v hlavičke** je bez mena („Pracuješ o 3 dni“), vlastník chce čo najmenej textu.
- **Rýchlosť rozpisu:** pri novom mesiaci alebo zobrazení sa hneď rozložia len dni pri displeji, ostatné majú triedu `cq` (odhad výšky) a dorobí ich `cqRun` po animácii. Pred meraním alebo skokom na vzdialený deň zavolaj `cqAll()`. Trieda `nr` (`nrOn`) sú karty pri displeji: len tie majú materiál, zasúvanie a zmenšovanie dlhých mien. Nedávaj animácie ani vlastné vrstvy na všetky dni naraz.
- **Tabuľka dispozícií, ťuknutie:** `dtTap`/`dtMark`, meno zvýrazní stĺpec, políčko stĺpec aj riadok, deň riadok a otvorí kartu (`dpShow`). Metlička v rohu tabuľky (`.dtx`) výber zruší. V Glass mená hore nemajú podklad (vlastník ho nechce), riadky pod nimi pri posúvaní zmiznú cez `dtEdge`.
- **Mini časová os:** `tlWatch`/`tlPlay` ju rozbehnú, až keď deň ostane na displeji, po príprave pozadia (`_bgOK`) a po posune mesiaca. Pri prekreslení toho istého mesiaca sa nezačína odznova (`TL`).
- **Export:** kalendár (ICS), text do schránky, obrázok.
- **Tabuľka dispozícií:** Nastavenia → Rozpis, pre všetkých prihlásených. Celý mesiac v tvare hárka, vždy z hlavného dokumentu, mesiace šípkami aj potiahnutím (`dt*` funkcie). Dole riadok „Služby" ráta zadané služby na človeka (dve v jednom políčku sú dve, hárok má „Dni" a ráta jednu).
- **Viac symbolov v jednom políčku:** `dpCode` vráti viac písmen (napr. `bg`), farbu delí `dpBg`, v stĺpci Spolu je človek raz a v karte dňa je pri každej svojej službe.
- **Admin panel:** Detail mesiaca (vlastný mesiac `DET.k`, šípky aj potiahnutie cez spoločné `dtSwipe(c,fn)`), Zdroj dokumentu.
- **Štvrtý riadok hlavičky** (`#hero`, `renderHero`): jedna dlaždica s krúžkom, v ňom počet voľných služieb (alebo fajka), text a šípka, ťuknutie skočí na najbližšiu voľnú. Vedľa je dlaždica `#cmpc` (`cmpPaint`), zarovnaná so stĺpcami štatistík nad ňou: admin má Porovnať, ostatní prihlásení Dispozície (`dtOpen`, to isté okno ako z Nastavení), odhlásený nič. Nič viac sem nedávaj, vlastník chce jednoduchý riadok.
- **Porovnávanie** (len admini): dlaždica Porovnať (`#cmpc`, `cmpPaint`) otvorí jedno okno s prepínačom Rozpis a plán, Rozpis a dispo, Plán a dispo (`pdTab`, naposledy vybraté drží `SET.pdt`). Nič sa neporovnáva na pozadí, pri dňoch nie sú značky a v Nastaveniach o tom nič nie je (chce to vlastník). Údaje aj PIN si pýta až okno po ťuknutí.
- **Okno rozdielov:** jedno `#pds` (`pd*` funkcie), `PD.t`: 0 plán ↔ dispozície, 1 plán ↔ rozpis, 2 rozpis ↔ dispozície, rovnako bez ohľadu na čítaný dokument (`pdDoc`). Pri dispozíciách (`cmpDiffD`) je rozdiel služba v deň, keď človek chcel voľno, nič nezadal alebo zadal inú službu (`DPS`). Kto v hárku dispozícií nie je, ten sa preskočí. Okno má vlastný mesiac `PD.k`, šípky aj potiahnutie, rozpis v pozadí sa nemení. Ťuknutie na deň (`cmpGo`) naň skočí aj v inom mesiaci.
- **Logá:** `BR_TV` (hore v Nastaveniach aj dole nad verziou, zdieľaný obrázok), v riadku s mesiacom `#brm` je len špirála a `BR_24` (len 24 s červeným pásikom, bez špirály, tlačidlo `.dkb` na oddeľovači `.dsk`, cez `--br24`), vektory v kóde. V ikone appky je len špirála.
- **Nastavenia, poradie:** Účet → Rozpis (dispozície) → Admin panel → Vzhľad → Aplikácia (moje služby, vibrácie, animácie, pulzujúci info panel `SET.glo`, vypnutý len jemne svieti, plocha) → Plávajúce tlačidlá → Export → Zdroje údajov → O appke (Zoznam zmien) → logo TV JOJ → verzia.
- **Zoznam zmien:** `openLog`, `logFill`, `logParse`. Vždy živo z `CHANGELOG.md`, ukazuje len číslo verzie a texty zmien, bez úvodu, dátumov a odkazov na kód.
- **Nastavenia, vzhľad:** každá položka je rovnaká dlaždica `.stg-i` (ikonka vľavo, text, vpravo prepínač, šípka alebo nič). Tlačidlá skladá `sRow(ikonka,text,akcia,{r,s,c,a})`, ikonky sú v `SIC`. Šípka znamená, že sa otvorí ďalšie okno.
- **Okná nad sebou:** `setAct` otvorí kartu nad Nastaveniami a tie ostanú otvorené. Každé zatvorenie okna volá `shBack()` (posúvanie stránky, obnova Nastavení, fokus). Vysunutie zospodu zaisťuje `MutationObserver` pri `shDrag`: pred triedou `on` si vynúti východiskový štýl, bez toho sa animácia občas preskočí.
- **Zdroje údajov:** každý riadok má vlastné obnovenie (`srcRef`), prvý riadok „Obnoviť všetko“ obnoví všetky (`srcAll`). Riadky: odhlásený 1, prihlásený 2, admin 3.
- **24ka, zasunutie:** ťuknutie kdekoľvek na sekciu 24ky (`.dsk`, `dkTog`) zasunie alebo vysunie redakciu vo všetkých dňoch naraz aj pod mini kalendárom, pamätá si to `SET.dkh` (trieda `dkh` na `html`), predvolene vysunuté.
- **Plávajúce tlačidlá:** dve rovnaké kapsuly: `#fab` (hore `#upb` Hore, dole `#tdb` Dnes, ikonka s malým popisom) a `#snv` (šípky nad sebou, Predošlá a Ďalšia služba). Dnes je vidno vždy (vlastník na tom trvá), šípka ukazuje smer, terčík (`here`) len keď si naozaj na dnešku (`dirT`: vidno aspoň 60 % karty, v kalendári je vybraný). Hore sa vysunie až po posunutí (`off`). Vypínajú sa v Nastaveniach (`SET.fbd`, `fbu`, `fbn`), podržaním sa presúvajú a po pustení sa prichytia k bližšiemu ľavému alebo pravému okraju, výška je voľná (`SET.pos` = strana 0/1, podiel výšky), navzájom sa neprekryjú (`clear`). Musia byť zreteľne oddelené od kariet pod nimi (chce to vlastník): svetlejší materiál (`--fe`), svetlá hrana a výrazný tieň, v oboch vzhľadoch.
- **24ka:** stavy `DKS` 0 nič, 1 načítava, 2 hotovo, 3 chyba (opakuje sa po 4/8/12/16 s).

Odmietnuté, nerobiť bez vyzvania: plávajúci „ostrov" so zbalenou hlavičkou, One UI štýl, šedé off-bunky, zvýraznenie sviatkov, nový vzhľad s prechodmi, monochromatické UI, vzhľad celej appky v štýle JOJ a JOJ 24 (televízny s kosodĺžnikmi aj čistý v hlbokej modrej), karty bez rámikov, ikonky vychádzajúceho slnka, kávy a oblaku, prenesenie dlaždíc z Nastavení na zvyšok appky, guľa alebo kruh v strede zbalenej hlavičky, 3D vzhľad appky, tehlová stena v pozadí, v Glass svetlo pod prstom, odlesk cez dnešok po otvorení, pružné okná so zmenšením appky, posun pozadia pri posúvaní, prerolovanie čísel, pozadia Strižňa, Zvuková vlna a Svetlá štúdia, Dnes a Hore v jednom meniacom sa tlačidle, vzhľad Glass.

## 8. Štýl

- Dva vzhľady, `SET.bg` (Nastavenia → Vzhľad): 0 „Klasický" (v starších záznamoch „Dark" alebo „Pôvodný"), 2 „Moderný" (predvolený, v starších záznamoch „Material" alebo „Frost", v kóde triedy `jb` aj `fr` na `html`, zapína `applyBg`). Hodnota 1 bola „Glass" (aj „Sklenený"), vlastník ju zrušil, je v `archiv/vzhlad-glass` a pri načítaní sa mení na 2. Ručný výber vzhľadu značí `SET.bgc`: uložená 0 bez neho je len stará predvolená hodnota a mení sa na 2. Štýly `html.jb` ostávajú, Moderný na nich stojí. Kde sa v tomto súbore píše Glass alebo Material, platí to pre Moderný, Dark je Klasický. Každú zmenu vzhľadu skontroluj v oboch.
- **Material** je matné sklo podľa zamknutej obrazovky iPhonu (Apple Materials a Vibrancy, ľudovo glassmorphism). Stavia na Glass, celý je v bloku `html.fr` na konci štýlov: materiál `--fm`, výplne `--f1` až `--f3`, systémové farby iOS, pružina `--sp`, tenké veľké číslice, biele aktívne prvky, `--acc` je biela (vlastník nechce texty ani ikonky do žlta či iných farieb), farbu nesie len druh služby. Bunky v zozname aj v mini kalendári majú rovnaký štýl: vlastná služba je plná farba (`--cf`), cudzia neutrálne sklo. Bunka v zozname je ako karta v iOS: vľavo ikonka s hodinkami vo farbe služby, meno, pod ním služba a čas, dole biely posuvník (do 360 px šírky je namiesto ikonky farebný prúžok). Nič tu nežiari ani nepulzuje (vlastník to nechce), ani stredný blok, preto sa prepínač „Pulzujúci info panel“ v Material neukazuje. Prepínače v Nastaveniach sú neutrálne sklo s podlhovastým bielym jazdcom ako v iOS: zapnutý má svetlú dráhu, vypnutý tmavú. Žiadna zelená ani tmavý krúžok (vlastník ich nechce). Načítavanie mesiaca (`LOADER`, v oknách `LDW`) je osem hasnúcich lúčov ako v iOS na malej sklenej doske, v Klasickom ostávajú čiarky. Točí sa aj pri vypnutých Animáciách. Skok na službu ju raz nadvihne (`frP`). Karta dňa pod mini kalendárom má tie isté bunky a guličky dispozícií ako zoznam (`mc-r`, `dpDots`), len v Material. okná odsadené od okrajov, Nastavenia v skupinách. Živé `backdrop-filter` má len hlavička, plávajúce tlačidlá a okná, nikdy nie karty dní.
- **Pozadie sa vyberá zvlášť** (Nastavenia → Vzhľad → Pozadie), len v Modernom: `SET.wp`, aktuálne vracia `WP()`, bez výberu 18 Space (tak to chce vlastník, vlastná voľba ostáva aj po prepnutí do Klasického a späť). Klasický má vždy tmavé pozadie a výber sa v ňom neukazuje (chce to vlastník), voľba pre Moderný sa pamätá. Trieda `wb` na `html` znamená, že sa pozadie kreslí, `jb` je len vzhľad kariet. Zoznam je `BGW` (názov, shader, farby zálohy bez WebGL2, obrázok), miesta 1 (Ambient), 2 (Aurora), 5 (Rainbow), 7 (Dusk), 8 (Blossom), 9 (Python), 10 (Alps), 12 (Mosaic) a 13 (Vortex) ostávajú prázdne, aby sa neposunuli uložené voľby (platné čísla vymenúva `WP()`, vyradené dajú predvolené pozadie): Dark, Underwater, Sunset (stály západ slnka, vlastník nechce, aby sa menil podľa hodiny), Liquid (zelená hore, oranžová dole) a obrázky z `bg/` (Mario, Ink, Neon, Bliss, Pixels, Space, kreslí ich `bgImg`, stoja). Liquid a obrázky sú ostré pozadia (trieda `lq`), preto karty pod sebou majú jeho vopred rozmazanú kópiu: obrázky ju majú hotovú v `BGB` (48 px WebP priamo v kóde, pomer strán, stmavenie materiálu `--fa` podľa jasu), pre Liquid ju ráta `mtImg`. `mtSet` ju nastaví a všetky podklady kariet vytvorí nanovo. Podklad je malý `<img>`, nie CSS pozadie vo veľkosti displeja: to na telefóne pri viacerých kartách nestíhalo a ostával podklad predošlého obrázka. Nový obrázok = súbory v `bg/`, riadok v `BGW` aj v `BGB`. `mtSync` vkladá do kariet `.mtb` a drží ju zarovnanú s displejom: v pokoji cez `ScrollTimeline` (posúva ju grafika, nie skript), skriptom len počas animácií (`mtRun`) a v prehliadačoch bez podpory. Pri zmene mesiaca ide materiál s kartou. Nová karta mimo `#days` a `.jsg` musí byť vo výbere v `mtSync`, inak ostane bez podkladu. Hornú hranicu `SET.wp` má `WP()`. Nové pozadie = ďalší riadok, shader len doplní farbu `C` medzi `BGA` a `BGZ(k)`, `k` je sila príklonu k farbe služby. Nech je tmavé a mäkké. Výber je kompaktná mriežka 5 × 2 bez popisov, názov vybraného je v nadpise. Ukážky sú hotové obrázky `bg/<názov>-s.webp`, aj pre pohyblivé pozadia, nekresli ich za behu. Názvy pozadí sú po anglicky, vzhľadov po slovensky, tak ich chce vlastník.
- Pohyblivé pozadia (Underwater, Sunset, Liquid): `#jbg` kreslí `bgDraw` do plátna v rozlíšení displeja (najviac 2×), farebné ťahy `BGF` s desatinnou presnosťou a zrnom, preto nemá pásy ani kocky. Kreslí sa len pri zapnutí a zmene veľkosti okna. Nad ním je pohyblivé plátno `.jbm` v rozlíšení 0,3 displeja (`q`), kreslí ho grafický čip (WebGL2, `bgGL`), bez WebGL2 záloha v 2D zo škvŕn `BGL`. `bgTick` prekresľuje 30-krát za sekundu, pri posúvaní 10-krát (Liquid vtedy a počas animácií stojí), rýchlosť je násobok času v `bgTick`. Pod otvoreným oknom, pri výbere mesiaca a pri vypnutých Animáciách stojí. Nerob to samostatnými vrstvami s CSS animáciou, posúvanie kleslo na polovicu snímok. Pripnutá hlavička má kópiu pozadia (`--jbb`) aj výrez plátna (`.jbh`), aby cez ňu nepresvital text. Vysúvacie okná vlastné pozadie nemajú (vlastník ho nechce): sú priehľadné, stránku za nimi rozmaže `.pbd` a karty v nich cez prepísané `--card` a `--bg`. Pod otvoreným oknom animácie rozpisu stoja, inak by sa rozmazanie rátalo pri každom snímku.
- Pozadie nesmie prebiť text (vlastníkovi už raz prekážalo): pohyblivé pozadia nech sú tmavé a mäkké, bez ostrých čiar (okrem Liquid, ten má pod kartami rozmazanú kópiu).
- Karty vzhľadu Glass sú len priesvitné (`--gl`), nedávaj na ne `backdrop-filter`, na telefóne to sekalo. `--uc-bg` je tu priesvitné, na plávajúce prvky ho nedávaj. Pravidlá píš cez `:where(html.jb)`, aby nemenili poradie štýlov.
- Šrafovanie neexistujúcich služieb a dní bez služby je len v Dark, Glass ho vypína cez `--hs`.
- V oboch vzhľadoch žiadne animácie s obrysom (krúžok, rámik okolo dňa), vlastník ich nechce: vždy mäkká žiara (`jgl`, `fpg`). Označená vlastná služba (`.s.open`, vybraný deň v kalendári) pulzuje cez `jgp`. Na displejoch s P3 sú pozadia v širších farbách (`BGP`).
- Sklo v Glass: odlesk na hornej hrane (`--gle`, `--glr`), jemná vinetácia pozadia (`--vg`). Pozadie sa výrazne prikláňa k farbe najbližšej služby (`bgTint`, v shaderi `K`).
- Zmena mesiaca, v oboch vzhľadoch (`jslOut`, `jslIn`): kópia viditeľných kariet odíde nabok a nové prídu vedľa nej, bez miznutia. `jsShow` bráni tomu, aby sa viditeľné služby pri prekreslení po načítaní znova schovali.
- V Glass má zásuvka 24ky pri animácii jeden panel, ktorý mení výšku (`dkj`), lebo dva priesvitné kusy cez seba menia odtieň. V oboch vzhľadoch skok na službu bliká cez `fpg` rovnako ako stred zbalenej hlavičky (`ctrGlow`), raz, s jedným decentným popnutím. Logo 24 je v Glass vo farbe textu 24ky (`--br24j`).
- Tmavá téma, akcent `--acc`, mobile-first (~390 px), safe-area.
- Vanilla JS bez závislostí, globálne funkcie, krátky kód, minimum komentárov.
- Texty v UI krátke, bez výkričníkov. Animácie rešpektujú `RM` (`prefers-reduced-motion` alebo vypnuté Animácie, trieda `noan`).

## 9. Testovanie

- `python3 -m http.server 8765` v koreni a Playwright s Chromium, viewport 390×844.
- Živé dáta vyžadujú prístup na `docs.google.com`. Bez neho podstrč fixtúry pre gviz URL.
- Skontroluj: žiadne chyby v konzole, vzhľad, prepnutie a obnovu zdroja, stav odhlásený / prihlásený / admin.
- Dotyk na reálnom telefóne sa tu otestovať nedá, treba to povedať.

## 10. Nahrávanie appky (po „nahraj")

1. `git pull --rebase origin main`
2. V `index.html` zvýš `VERSION` (posledné číslo +1) a nastav `BUILD='YYYYMMDDTHHMMSS'` na aktuálny čas. Bez zmeny `BUILD` sa zariadenia neaktualizujú.
3. Rýchly test v prehliadači.
4. Dopíš verziu navrch `CHANGELOG.md` (čo je nové a opravené, zrozumiteľne pre používateľa, bez osobných údajov a bezpečnostných detailov). Čo z appky zmizlo alebo sa nahradilo, zapíš riadkom `- **Preč:** …`. Pod nadpis predošlej verzie doplň odkaz `[kód <commit>]`, ak chýba.
5. Pridaj zmenené súbory po jednom, commit `0.8.NNN: stručný popis po slovensky`, `git push origin HEAD:main`.
6. Napíš číslo verzie a čo je v nej. Pages nasadí do 1–2 minút.

Pri zmene, ktorá sa netýka appky (napr. tento súbor), sa verzia nezvyšuje.

## 11. Pasce

- ID plánu je známe až po `vaultOpen`, skôr sa plán načítať nedá. Pri chybách typu „funguje až po vypnutí a zapnutí" hľadaj najprv poradie udalostí.
- `window._ov` nastavuj len synchrónne tesne pred `months()`/`month()`.
- Stále bežiace animácie (`infinite`) nikdy nerob cez `left`, `width` ani podobné vlastnosti, len cez `transform` a `opacity`. Inak sa celá stránka prepočítava pri každom snímku a všetko ostatné seká. Platí to aj pre `color`, `filter` a `box-shadow` (pulzovanie dnešku je preto priesvitnosť hotovej žiary). Svetielko na službách mimo displeja vypína trieda `ofs` (`VIO`).
- Samsung Internet v tmavom režime prefarbuje svetlé plochy na čierne, stlmuje obrázky a ikonky a `color-scheme` ignoruje (merané na telefóne vlastníka, verzia 31), aj `only dark`, ktoré tu ostáva pre ostatné prehliadače. Presné farby nechá len pri `<canvas>`, WebGL, bielom texte, `paint()` a prechode ako výplni v SVG. Presné je len ako jediná vrstva; dve vrstvy, `padding-box` a rámik spolu s oblými rohmi ju stlmia presne na polovicu. Prvky s rámikom preto kreslí s dvojnásobným jasom (`--pk` 2, podľa pravidiel s `border` ho nastavuje `bk`). Logá `.brl` a `.wlg` nahrádza plátnom (`svC`), 24 v `.dkb` kreslí `paint(l24)` (je v každom dni, plátna spomaľovali), veľké tvary v SVG prefarbí aj s prechodom. Kópie prvkov s vypočítanými štýlmi (`SNP`, `VMP`, `dkTog`, `.hbp`) musia preberať aj `--pb` a `--pk`, inak počas animácie stratia výplň; podklad `.hbp` je plátno. Aj jediná vrstva `paint()` bez rámika býva stlmená na polovicu podľa polohy na displeji (ľavý stĺpec áno, pravý nie), kruhové prechody obracia na čierne a tmavý text na bielej prefarbí. Vlastné služby, dni so službou v mini kalendári, štítok Dnes, dnešný deň (aj s textom) a krúžky farieb pri exporte majú preto výplň z malých plátien (`sf`, `sfT`, trieda `sfc`) a svetielko na osi je plátno `sfk`. Kruhové prechody kreslí tiež `paint(pb)`. **Čo letí cez displej, musí byť na plátne:** `paint()` počas pohybu mení jas a farebný text nie je presný. Celé prihlásenie (koleso `.pit`, stred `.wc`, kruh `.lga` aj s fajkou, klávesy, bodky PIN-u) a skratku `.sl` v hlavičke preto kreslí `sfG`, farebné mená a písmeno `sfX`, letiaci kruh `lgCv`, guličky v `dpFly` sú tiež plátna. Jednu vrstvu `paint()` stlmí na polovicu aj vtedy, keď je karta vysoká (asi od 150 px, nižšie vedľa nej nechá), preto majú karty v oknách (`WQ`: dispozície, porovnanie, Detail, Nastavenia, Zoznam zmien) výplň z malého plátna (`sfW`, trieda `sfw`) a krúžok okolo môjho mena kreslí `sfR`. Novú vysokú plochu pridaj do `WQ`. Plátno sa vkladá ako prvé dieťa, v štýloch preto používaj `:first-of-type`, nie `:first-child`. Kontrola: zostava, v ktorej `paint()` kreslí s jasom 0,12, hneď ukáže, čo na plátne nie je. Klon s vypočítanými štýlmi z práve prekresleného obsahu si najprv vypýtaj cez `_sf(prvok)`. Do plátna sa prekresľujú aj ukážky pozadí, náhľad exportovaného obrázka a kresba prázdneho mesiaca (`sfV`). Vybraný mesiac v ponuke a vybrané meno majú v Samsungu tmavšiu výplň s bielym textom. Tmavé tiene a okraje zosvetľuje: čierne tiene sa vynechajú (`sd`) a v Klasickom je `--line` priesvitná. Pozadie `body` sa cez `paint()` na celú stránku neprenesie, kreslí ho `html`. Preto sa len preň (`SI`, blok nad `hap`) všetky pozadia v štýloch prepíšu na `paint(pb)` s pôvodnou hodnotou v `--pb`, obrázky pozadia sú plátna (`siC`, `cloneNode` ich dokreslí aj do kópií) a biele ikonky majú prechod `#siw` (len od verzie 31, staršie by ho mohli stmaviť na čierno). Svetlá plocha s tmavým textom musí mať `color` v tom istom pravidle, vtedy sa vynechá, inak by bol biely text na bielej. Chromium s núteným stmavením (`--enable-features=WebContentsForceDark --blink-settings=forceDarkModeEnabled=true,forceDarkBackgroundBrightnessThreshold=60`, `colorScheme:'light'`, `only dark` nahradené za `dark`) to napodobní len približne, stlmenie nie.
- Nič nesmie pri animácii presiahnuť šírku displeja: prehliadač na telefóne dočasne roztiahne stránku (`innerWidth` narastie) a hlavička aj plávajúce tlačidlá uskočia. Letiacu kartu preto oreže `#days` roztiahnutý po okraje displeja (`jsEdge`, trieda `jso`, spoločné pre zmenu mesiaca aj zobrazenia). Orezanie nikdy nedávaj na rodiča `.app`, je užší než karty a hlavička a odreže im okraje. Po jej skončení sa nabiehacie animácie kalendára hneď ukončia (`finish`), inak by sa prehrali druhýkrát.
- Na vysokom displeji sa stránka s mini kalendárom nedá posúvať a `ScrollTimeline` vtedy nepôsobí. Podklad karty (`mtSync`) preto musí mať rovnakú polohu aj v `style.transform`, inak ostane karta jednoliato tmavá. Mini kalendár testuj aj na výške 1000 px.
- Pri zmene mesiaca sa hýbe priame dieťa `#days` (v mini kalendári `#mcv`), nie karta v ňom, polohu podkladu rátaj od neho. Úvodné rozsvietenie kalendára (`vfade`) má len trieda `anim`, inak ho prehrajú aj kópie. Kópie pri prepnutí zobrazenia (`vmCal`, `vmDays`) sú `position:fixed`, lebo výška dní sa po prvej snímke mení a stránka sa posunie.
- Karty mini kalendára v Modernom majú stmavenie len 0,7 z kariet v zozname (chce to vlastník).
- Rôzni používatelia majú rôzne lokálne nastavenia a staršiu cache. Admin funkcie over pre viac účtov.
