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
- **Zobrazenia:** kalendár a zoznam dní, pripnutá hlavička, mini kalendár. Ikonka prepínača ukazuje to zobrazenie, na ktoré prepne (chce to vlastník).
- **Medzera pod hlavičkou:** v zozname aj v mini kalendári 12 px ako medzi kartami, v Klasickom 20 px kvôli šípke (`#days` `margin-top`), väčšiu vlastník nechce. Po skoku na deň je ešte menšia (`dGap`, `hbOff`), aby sa predošlý deň celý skryl pod hlavičku. Keď vlastník povie „klasické zobrazenie“, myslí zoznam dní, nie vzhľad Klasický.
- **Karta dňa pod mini kalendárom** je vždy otvorená (chce to vlastník): `mcSel` výber nikdy neruší, mesiac bez mojich služieb má vybraný prvý deň. 24ka je v nej vždy vysunutá a logo nie je tlačidlo (`deskFix`, trieda `fx`).
- **Výmena dňa v karte pod mini kalendárom** (`mcSwap`, chce to vlastník): karta aj jej sklo `.mtb` stoja, mení sa len obsah v `.mcx > .mcw`. Starý sa rozostrí a odíde v smere posunu, nový pružne dôjde za ním, výška sa plynule zmení. Pri rýchlom preskakovaní posúvačom je kratšia, bez rozostrenia a bez starej vrstvy. Nikdy neprepisuj `innerHTML` celej `.mc-i`, zmizne sklo a karta preblikne.
- **Vybraný deň v mini kalendári (Moderný)** musí byť na prvý pohľad zreteľný (chce to vlastník): zdvihnuté väčšie políčko s tieňom, bielym krúžkom a tmavou medzerou vnútri, na voľnom dni aj na službe. Dnešok je zdvihnutá plná biela bez krúžku. Krúžok stojí, nič na ňom nebliká, v Samsungu ho kreslí `sfO`.
- **Voľná služba v mini kalendári:** svietiaca bodka v rohu dňa (`.mc-t em.fr`). Text v rámiku do bunky nepatrí, nezmestí sa.
- **Štatistiky v hlavičke:** služieb, krátkych, víkendov a na 24ke sú tlačidlá, `goMine(t)` skáče po daných službách od prvej dokola. V mini kalendári vyberá deň.
- **Karta dňa:** sloty RN/TS, SP1–SP3, SP/RN, TS/SP/RN, 24R #1, 24R #2, 24S, 24P a riadky 24ky. Číslo pri 24R je len interný kľúč (`s.slot`), v UI, exporte aj porovnaní sa ukazuje cez `slN` ako „24R" a prehodené mená medzi dvoma 24R nie sú rozdiel. Pred názvom služby sú hodinky (`dpIc`), aby boli pod sebou zarovnané, ručičky ukazujú jej začiatok.
- **Dispozície:** guličky pri dni, vždy v dvoch riadkoch, zarovnané doprava, `ceil(n/2)` v prvom.
  Po ťuknutí `dpOpen(d)` ukáže, kto čo zadal. Číta `GVS.dispo` (gviz inak zahadzuje farebné štvorčeky v číselných stĺpcoch). Farby služieb sú čitateľné od januára 2027, predtým boli len podfarbením buniek.
- **Prechody:** `dpFly` presúva guličky medzi dňom a kartou, `vmFrom`/`vmTo` držia ten istý deň pri prepnutí kalendár ↔ zoznam (prepnutie do kalendára ide vždy na dnešok, aj z iného mesiaca, a prepnutie oboma smermi vždy zbalí hlavičku cez `hbTog(0,1)`, chce to vlastník; `hbTog` s `nm` pri tom nesmie vypnúť `overflowAnchor`, inak deň v zozname odskočí; z políčka sa roztiahne priamo skutočná karta cez `transform` a `clip-path`, nie kópia, inak to na konci cukne; počas letu trieda `vmo` vypína ostatné nabiehania), `lgFly` a `lgGlow` po prihlásení, `shDrag` sťahuje každé okno `.psh` prstom a zatvorí ho, okná sa hneď otvoria také vysoké, aby ukázali čo najviac (`max-height` pri `.psh.psh.psh`, bez medzistupňa) (pripája ho `MutationObserver`, zatvára cez klik na `.pbd`).
- **Zasúvanie hlavičky** (`#hbt`): podklad `.hbp`/`.jbh` mení výšku, starý obsah je dočasná kópia `.hbg`, ikonky a služba letia v `.hbf`, všetko 460 ms a rovnaká krivka. Rozbalená má pod poslednou dlaždicou rovnaký okraj ako po bokoch, spodné hrany sa nesmú stretnúť v jednej úrovni. Dá sa aj potiahnuť prstom vo všetkých vzhľadoch: `tog(1)` pohyb zastaví a prst ním posúva (`at`), po pustení ho `go` dokončí alebo vráti aj s pôvodným posunom stránky. Uchopiť sa dá kdekoľvek na hlavičke (`touch-action:none`, trvalý poslucháč pohybu na `.hb`). Spodný okraj má vždy svetlú hranu a tieň, v Material (`.jbh`) aj o niečo svetlejší materiál (`--he`), inak splýva s kartami pod ním. V Material je namiesto šípky úchyt ako na oknách v iOS, reaguje aj na ťuknutie. Karty pod hlavičkou pri tom stoja: rozdiel výšky vyrovná `scrollBy` na začiatku, zoznam sa posúva len celkom hore na stránke (pohyb celého zoznamu pod prstom na telefóne preblikával). Starý a nový obsah sa musia prekrývať, inak je v polovici prázdno. Hlavička nesmie dostať `clip-path`, `opacity` ani `filter`, sklo v nej by sa počas pohybu neroztieralo a na konci by naskočilo. Okná odstraňuje `shGone` až po skutočnom konci pohybu, nie po pevnom čase.
- **Zbalená hlavička v Material** (trieda `hcm`, inde `hcol`, prepína `hbAp`): žiadny stredný blok, ostáva riadok s mesiacom a logom a pod ním služba priamo na skle, bez dlaždíc a štatistík (chce to vlastník). Stmavenie hlavičky je len 0,6 z kariet, lebo pod ňou sú už stmavené karty. Kde karty nie sú, stmaví pozadie pod ňou `#hbu` (rovnaký tvar, pod kartami, výšku mení spolu s hlavičkou), takže má stále rovnaký odtieň.
- **Posun mesiacov** (`mNx`, `mOk`): potiahnutím aj šípkami len na mesiace, ktoré majú hárok alebo načítané údaje, hádané názvy sa nerátajú. Keď vedľa nič nie je, obsah ide za prstom len kúsok a pružne sa vráti (`rbDays`, v oknách `dtSwipe`, spoločné `rbD` a `rbB`), vo všetkých vzhľadoch. Aj ponuka po ťuknutí na názov mesiaca ukazuje len existujúce mesiace (`mOk`). Platí to v celej appke (chce to vlastník): okno porovnania berie len mesiace so skutočným hárkom v oboch porovnávaných zdrojoch (`mEx`). Jediná výnimka je dnešný mesiac pri otvorení.
- **Živá služba:** `LIVE` a `liveTick` (15 s) ukazujú v hlavičke priebeh a zostávajúci čas, po skončení riadok plynule vymenia. Pred dnešnou službou `lvFit` odpočítava („Pracuješ za …“, na úzkom displeji len „Za …“).
- **Text o službe v hlavičke** je bez mena („Pracuješ o 3 dni“), vlastník chce čo najmenej textu.
- **Rýchlosť rozpisu:** pri novom mesiaci alebo zobrazení sa hneď rozložia len dni pri displeji, ostatné majú triedu `cq` (odhad výšky) a dorobí ich `cqRun` po animácii. Pred meraním alebo skokom na vzdialený deň zavolaj `cqAll()`. Trieda `nr` (`nrOn`) sú karty pri displeji: len tie majú materiál, zasúvanie a zmenšovanie dlhých mien. Nedávaj animácie ani vlastné vrstvy na všetky dni naraz.
- **Tabuľka dispozícií, ťuknutie:** `dtTap`/`dtMark`, meno zvýrazní stĺpec, políčko stĺpec aj riadok, deň riadok a otvorí kartu (`dpShow`). Metlička v rohu tabuľky (`.dtx`) výber zruší. V Glass mená hore nemajú podklad (vlastník ho nechce), riadky pod nimi pri posúvaní zmiznú cez `dtEdge`.
- **Mini časová os:** `tlWatch`/`tlPlay` ju rozbehnú, až keď deň ostane na displeji, po príprave pozadia (`_bgOK`) a po posune mesiaca. Pri prekreslení toho istého mesiaca sa nezačína odznova (`TL`).
- **Export:** kalendár (ICS), text do schránky, obrázok. Obrázok má vzhľad aktuálneho štýlu: Moderný kreslí `imgFr` (vybrané pozadie, matné karty, bunky ako v zozname), Klasický `shareImg`. Pri zmene buniek v Modernom uprav aj `imgFr`. ICS: kalendáre v telefóne farbu zo súboru väčšinou neberú, preto ju nesie aj farebný krúžok v názve (`ICSE`). `SEQUENCE` a `LAST-MODIFIED` musia pri každom exporte rásť, inak kalendár starú udalosť neprepíše. Upozornenie pred službou v exporte už nie je, v telefónoch nefungovalo (`archiv/export-upozornenie-pred-sluzbou`).
- **Tabuľka dispozícií:** otvára sa len z rozbalenej hlavičky, pre všetkých prihlásených, v Nastaveniach nie je (chce to vlastník, Nastavenia sú len na nastavovanie). Celý mesiac v tvare hárka, vždy z hlavného dokumentu, mesiace šípkami aj potiahnutím (`dt*` funkcie). Dole riadok „Služby" ráta zadané služby na človeka (dve v jednom políčku sú dve, hárok má „Dni" a ráta jednu).
- **Viac symbolov v jednom políčku:** `dpCode` vráti viac písmen (napr. `bg`), farbu delí `dpBg`, v stĺpci Spolu je človek raz a v karte dňa je pri každej svojej službe.
- **Faktúra** (Nastavenia → Export → Exportovať faktúru ako PDF, `openInv`, funkcie `iv*`, okno `#inv`): pre všetkých prihlásených. Hodiny, dátumy, číslo a variabilný symbol dopĺňa z rozpisu, číslo je dátum vystavenia (31/01/2027), teda vždy posledný deň mesiaca vybraného hore. Pri každom otvorení je vybraný skončený mesiac (`ivDk`: do 15. dňa predošlý, potom aktuálny) (chce to vlastník). Osobné údaje sú len v `localStorage` (`kal_inv`, podľa prihláseného), nikam sa neposielajú a nikdy nepatria do kódu, commitov ani náhľadu. Text na faktúre je vždy automatický podľa vybraného mesiaca, pole nemá. Dátum vystavenia sa nedá meniť a časť Doklad v okne nie je (chce to vlastník), splatnosť je vždy 14 dní po ňom, dátum dodania nie je v okne ani na faktúre (chce to vlastník). V okne sú len nevyhnutné polia (chce to vlastník): hodiny, odmeny pod názvom „Nad rámec“ (tak ich volá vlastník, nepovinné, suma v eurách na daný mesiac, na faktúre druhý riadok „Nad rámec“, v objednávke nie sú, `ivSum`), DIČ, IBAN, telefón a e-mail a riadky Dodávateľ a Odberateľ, ktoré sa ťuknutím rozbalia a ďalším zbalia (`ivCard`, `ivTog`). Dodávateľ aj odberateľ sa len vyberajú zo zoznamu z registra, ich údaje sa nedajú prepísať ani vyplniť ručne (chce to vlastník), jediné pole je Hľadať. Telefón a e-mail sú predvyplnené z kontaktov prihláseného a dajú sa prepísať (chce to vlastník): vlastné sa pamätajú v zariadení (`te`, `em`), prázdne pole vráti známe (`ivCt`). SWIFT je z IBAN-u (`IVB`), úrad a číslo registrácie z registra, polia nemajú (chce to vlastník, čo najmenej vecí na pokazenie). Len keď register číslo registrácie nedá, ukáže sa pod dodávateľom upozornenie a povinné pole (`rn`), inak tam nič navyše nie je (chce to vlastník). Číslo faktúry ani variabilný symbol (číslo bez lomiek) pole nemajú (chce to vlastník). Predvolený odberateľ je v kóde ako IČO (`IVTO`) a napevno jeho DIČ a IČ DPH (`IVTD`, chce to vlastník, v registri nie sú), názov a adresa sa pri každom otvorení čítajú živo z registra (`ivRef`, chce to vlastník), rovnako údaje vybraného dodávateľa. Faktúra je vždy po slovensky, len pre neplatiteľa DPH. PDF skladá `ivPdf` bez knižnice: strana z plátna v 300 DPI a nad ňou neviditeľný text, aby sa dal kopírovať. Náhľad aj PDF kreslí to isté `ivDraw`. Meno, adresu, IČO, úrad a číslo zápisu dopĺňa hľadanie (`ivFind`, `ivRpo`, `ivPick`) vo verejnom registri ŠÚ SR `api.statistics.sk/rpo/v1/search` (bez kľúča, CORS povolený, CC BY, preto je pod výsledkami zdroj): podľa mena, názvu alebo IČO, po otvorení samo podľa mena prihláseného, kým nemá IČO, a jediná nájdená živnosť sa hneď vyberie. Register občas odpovedá až po 10 s, preto sa dotaz po 2,5 a 7 s opakuje. DIČ v ňom nie je, píše sa ručne. V artifacte cudzie adresy nejdú, náhľad má preto vymyslené výsledky. Vľavo hore v riadku s číslom faktúry (to je vpravo) je čiernobiele logo TV JOJ (`ivLogo`, chce to vlastník), číslo strany tam nie je. Inak bez QR kódu a cudzích log (chce to vlastník).
- **Kontrola faktúry s rozpisom** (`ivWn`, chce to vlastník): keď hodiny alebo suma za ne nesedia s rozpisom mesiaca, v okne faktúry pod Spolu aj pri odosielaní nad Poslať je upozornenie s oboma číslami, ťuknutie vráti hodiny z rozpisu (`ivFix`). Nad rámec sa do porovnania neráta, odoslanie sa neblokuje.
- **Poslať objednávku a faktúru** (Nastavenia → Export, `openMail`, funkcie `ml*`, okno `#mls`): pevná možnosť pre všetkých prihlásených, bez upozornení na koniec mesiaca (chce to vlastník). Ukazuje oba e-maily tak, ako odídu: objednávku s hodinami a sumami podľa oddelení (`mlOrd`, z rozpisu) a faktúru s náhľadom PDF. Každý z nich má na spodku svojej karty vlastné tlačidlo Poslať (`go`, `.mlg`). Obálka pri Komu a štítok pri Predmete sú len ozdobné ikonky, nič neposielajú (chce to vlastník), predmet je v okne zalomený pred názvom mesiaca, v e-maile je v jednom riadku, vysvetľujúca veta pod nadpisom nie je a pod ním vlastnú hlášku (`IV.mw`), spoločné prepínacie tlačidlo 1/2, 2/2 vlastník odmietol (`archiv/export-spolocne-tlacidlo-odoslania`). Appka nemá server, e-mail sa len otvorí vyplnený a odosiela ho človek, appka si nepamätá ani neukazuje, či bol otvorený alebo odoslaný (chce to vlastník). Objednávka ide cez `mailto:` (tabuľka len ako riadky textu), faktúra cez zdieľanie súboru, to nevie vyplniť príjemcu, preto je adresa v schránke. PDF sa chystá vopred (`mlPdf`), zdieľanie musí prísť hneď po ťuknutí. Texty e-mailov sú vždy po slovensky a neutrálne, podpis je len meno. Adresy príjemcov do kódu nepatria: číta ich `cfgApply` zo šifrovaného `vault.json` (`m.o` objednávka, `m.f` faktúra), kým tam nie sú, každý ich napíše raz v okne (`IV.a`). Okno má s faktúrou spoločné `IV` aj mesiac (`ivInit`).
- **Detail mesiaca** (len admini) sa otvára z rozbalenej hlavičky (`#cmpe`, chce to vlastník). Admin panel v Nastaveniach už nie je, prepínanie zdroja dokumentu vlastník zrušil (`archiv/nastavenia-zdroj-dokumentu`), rozpis sa vždy číta z hlavného dokumentu. V detaile (prihlásený človek je zvýraznený, `.pc.mine`, vlastný mesiac `DET.k`, šípky aj potiahnutie cez spoločné `dtSwipe(c,fn)`).
- **Štvrtý riadok hlavičky** (`#hero`, `renderHero`): nízky riadok (36 px), jedna dlaždica s krúžkom, v ňom počet voľných služieb (alebo fajka), text, počet obsadených (len keď je niečo voľné) a šípka, ťuknutie skočí na najbližšiu voľnú. Vedľa sú dlaždice (`cmpPaint`): admin má tri len s ikonkou, Porovnať (`#cmpc`), Dispozície (`#cmpd`) a Detail mesiaca (`#cmpe`), s textom by sa vedľa seba nezmestili (trieda `ad2`, počet obsadených je tam skrytý). Ostatní prihlásení majú jednu s ikonkou a textom, Dispozície (`#cmpc`, `dtOpen`), odhlásený nič. Nič viac sem nedávaj, vlastník chce jednoduchý riadok.
- **Porovnávanie** (len admini): dlaždica Porovnať (`#cmpc`, `cmpPaint`) otvorí jedno okno s prepínačom Výmeny (Rozpis vs Plán), Kontrola plánu (Dispo vs Plán), Všetky zmeny (Dispo vs Rozpis), v tomto poradí, stĺpce sú Pôvodné a Zmenené, pri dispozíciách Meno, Dispozícia, V pláne alebo V rozpise, vysvetlenie je menším textom pod názvom (`pdTab`), okno sa vždy otvorí na Výmenách (chce to vlastník). Nič sa neporovnáva na pozadí, pri dňoch nie sú značky a v Nastaveniach o tom nič nie je (chce to vlastník). Údaje aj PIN si pýta až okno po ťuknutí.
- **Okno rozdielov:** jedno `#pds` (`pd*` funkcie), `PD.t`: 0 plán ↔ dispozície, 1 plán ↔ rozpis, 2 rozpis ↔ dispozície, rovnako bez ohľadu na čítaný dokument (`pdDoc`). Pri dispozíciách (`cmpDiffD`) je rozdiel služba v deň, keď človek chcel voľno, nič nezadal alebo zadal inú službu (`DPS`). Kto v hárku dispozícií nie je, ten sa preskočí. Okno má vlastný mesiac `PD.k`, šípky aj potiahnutie, rozpis v pozadí sa nemení. Ťuknutie na deň (`cmpGo`) naň skočí aj v inom mesiaci.
- **Logá:** `BR_TV` (hore v Nastaveniach aj dole nad verziou, zdieľaný obrázok), v riadku s mesiacom `#brm` je len špirála a `BR_24` (len 24 s červeným pásikom, bez špirály, tlačidlo `.dkb` na oddeľovači `.dsk`, cez `--br24`), vektory v kóde. V ikone appky je len špirála.
- **Nastavenia, poradie:** Účet → Vzhľad → Jazyk → Aplikácia (moje služby len v Klasickom, v Modernom ich vlastník nechce a cudzie sú vždy jemne stlmené, `DIM`, vibrácie, pohyblivé pozadia, pulzujúci info panel `SET.glo`, vypnutý len jemne svieti, plocha) → Plávajúce tlačidlá → Export → Zdroje údajov → O appke (Zoznam zmien) → logo TV JOJ → verzia.
- **Jazyk:** slovenčina (predvolená) a angličtina, `SET.lang` (`sk`/`en`), prepína `setLang` na mieste, bez načítania appky, okno Nastavení sa pri tom nesmie pohnúť ani zavrieť (chce to vlastník). Konštanta, ktorá pri štarte ráta s `TT` alebo `EN`, musí byť `let` a nastavovať sa cez `lgr(()=>{…})`, pevné texty v HTML a prvky vytvorené pri štarte patria do `lgStat()`. Každý nový text v UI píš cez `TT('slovensky','English')`, dátumy cez `DMY(d,m)` a `MLO(m)`, skratky dní `WDS`. Nikdy neprekladaj to, čo sa porovnáva s tabuľkou alebo slúži ako kľúč: názvy hárkov, skratky dní (`x.dn`), mená, sloty, `MONTH_KEYS`, kódy chýb (`Error('mesiac')`) a funkcie pre `tools/desk-lib.mjs`. Po slovensky ostáva `CHANGELOG.md` aj `manifest.webmanifest`. Pri zmene textu skontroluj oba jazyky, angličtinu aj na šírke 340 px.
- **Prehľad mesiaca v rozbalenej hlavičke** (`#nxs2 .stc`, `renderStats`): jedna nízka dlaždica, všetko na stred. Hore sú hodiny spolu, najväčšie a najvýraznejšie číslo, za ním len malé „h“ a pod ním žiadny text (chce to vlastník), a vedľa hodiny podľa oddelení (Správy, 24ka, Ranné, Topstar), to je najdôležitejšie (chce to vlastník) a nikdy sa to ničím neprepisuje. Celkové hodiny majú viac miesta a od oddelení ich delí tenká zvislá čiara, medzery medzi oddeleniami sú rovnaké. Riadok s počtami pod nimi je vycentrovaný pri sebe, nie roztiahnutý po okraje (chce to vlastník). Pod nimi malým písmom počet služieb, krátkych, cez víkend a na 24ke, vždy slovom (samotné ikonky vlastník odmietol, nie sú jasné), sú to tlačidlá `goMine`. Os mesiaca ani farebný pruh s podielom oddelení do hlavičky nepatria (vlastník ich odmietol). Rozbalená hlavička má byť čo najnižšia, teraz má asi 252 px (chce to vlastník), nepridávaj do nej ďalšie riadky. Staršie podoby: `archiv/hlavicka-os-interaktivna`, `archiv/hlavicka-prehlad-dva-riadky`, `archiv/hlavicka-os-a-ikonky`, `archiv/hlavicka-pruh-oddeleni`.
- **Hodiny podľa oddelení** (`depParse`, `depSplit`, `depOf`, v položke rozpisu `o`): Spravodajstvo `sp`, 24ka `k`, Ranné `rn`, Topstar `ts`. Prechody medzi oddeleniami sa čítajú z hlavičky hárku mesiaca („od 14 SP, od 19 RN"), piatok, nedeľa a sviatky si ich berú z riadka Týždeň. SP/RN a TS/SP/RN sa teda aj v nedeľu a cez sviatky preklápajú v rovnaký čas ako od pondelka do štvrtka, hoci je v hlavičke len „16:00 - 22:00 RN" (potvrdil vlastník). Prednosť má to, čo je napísané pri mene v bunke. Až keď hlavička prechod nemá, platia štandardné (RN/TS od 9:00 TS, SP/RN od 18:00 RN, TS/SP/RN od 14:00 SP a od 19:00 RN). Súčet oddelení sa musí rovnať hodinám v štatistike.
- **Meno v Nastaveniach** sa nedá rozkliknúť (chce to vlastník), okno Môj profil je v `archiv/nastavenia-moj-profil`.
- **Posúvač po mojich službách** (`RL`, `rlUp`, `rlDraw`, plátno `#rlc`, rozmazanie úchytu `#rlb`, dotyk `#rlh`): je len pri zbalenej hlavičke (`SET.hc`), pri rozbalenej nie je ani úchyt (chce to vlastník). Je aj v mini kalendári (chce to vlastník): tam úchyt stojí pri vybranom dni a ťahanie vyberá moje služby cez `mcSel`, stránka sa nehýbe (`rlCal`, `rlMc`), krátke ťuknutie na úchyt dostane deň alebo tlačidlo pod ním. V zozname dní je v pokoji len úchyt zasunutý v pravom okraji (chce to vlastník), ktorý sleduje miesto v zozname (`rlAt`). Po priložení prsta zavibruje, vysunie sa a vľavo od palca nesie kapsulu s názvom služby, rovnakú ako pri najbližšej službe v hlavičke (chce to vlastník, deň bez služby má číslo dňa), a s ním príde os mesiaca: len biela čiara s farebnými pásikmi, bez kapsuly a orámovania (chce to vlastník). Pásiky sú oblé s mäkkým rozptýleným tieňom, nikdy nie s tmavým obrysom. V Klasickom má rovnaký vzhľad ako plávajúce tlačidlá (chce to vlastník): tmavá výplň, okraj, čiarka úchytu aj os v akcente (`RL.ac`), v Modernom ostáva biele sklo. Pri zmene plávajúcich tlačidiel uprav aj `gl` v `rlDraw`. Dátum pod kapsulu nepatrí, je potom príliš hrubá (`archiv/ovladanie-posuvac-datum`). Úchyt aj pásiky smú zasahovať do služieb, karty sa nezužujú (`archiv/ovladanie-posuvac-zuzene-karty`). V pokoji z okraja vidno 22 px, dotyk má 40 × 80 px, užší sa palcom zle chytal. Plávajúce tlačidlá vpravo sú preto o 16 px ďalej od okraja (`--rw`, trieda `rl`). Ťahaním preskakuje po mojich službách (`rlSel`, každá zavibruje) a stránka na ich deň plynule dôjde (`rlGo`), v mesiaci bez služieb ide po všetkých dňoch. Samotné priloženie prsta stránku neposunie. Po pustení sa os úplne schová a úchyt vráti. Len po prihlásení a do šírky 700 px. Plávajúce tlačidlá sú pri ťahaní skryté (trieda `rlg`). Kreslí sa len pri pohybe (`rlHot`). Výška plátna je z `100svh`, nie z `innerHeight`, inak by skákala s lištou prehliadača. Stála os pri okraji vlastník odmietol (`archiv/ovladanie-os-pri-okraji`).
- **Zoznam zmien:** `openLog`, `logFill`, `logParse`. Vždy živo z `CHANGELOG.md`, ukazuje len číslo verzie a texty zmien, bez úvodu, dátumov a odkazov na kód.
- **Nastavenia, vzhľad:** každá položka je rovnaká dlaždica `.stg-i` (ikonka vľavo, text, vpravo prepínač, šípka alebo nič). Tlačidlá skladá `sRow(ikonka,text,akcia,{r,s,c,a})`, ikonky sú v `SIC`. Šípka znamená, že sa otvorí ďalšie okno.
- **Nastavenia, zatvorenie ťahom:** ako každé okno ťahom dole, navyše keď sú posunuté celkom dole, aj ťahom hore (`shDrag`, smer `g`), okno vtedy odletí hore.
- **Prekreslenie okien** (Nastavenia, Objednávka a faktúra, Faktúra): vždy cez `domUp(b,h)`, nikdy nie cez `innerHTML`. Porovná starú a novú šablónu a vymení len to, čo sa zmenilo, inak okno pri každom ťuknutí preblikne (chce to vlastník, majú byť stabilné). Náhľad faktúry kreslí `ivPv` len pri zmene.
- **Približovanie** prstami aj dvojitým ťuknutím je vypnuté (chce to vlastník): `viewport`, `touch-action` na `html,body` a `gesturestart` pre iPhone.
- **Okná nad sebou:** `setAct` otvorí kartu nad Nastaveniami a tie ostanú otvorené. Každé zatvorenie okna volá `shBack()` (posúvanie stránky, obnova Nastavení, fokus). Vysunutie zospodu zaisťuje `MutationObserver` pri `shDrag`: pred triedou `on` si vynúti východiskový štýl, bez toho sa animácia občas preskočí.
- **Len jedno rozmazanie:** keď je okno nad iným oknom, spodné má `.pbd` priesvitné (`:has`), inak by sa rozmazanie aj stmavenie sčítali. Doska s ikonkou načítavania ho na už rozmazanom pozadí (`ldg`) nemá.
- **Zdroje údajov:** každý riadok má vlastné obnovenie (`srcRef`), prvý riadok „Obnoviť všetko“ obnoví všetky (`srcAll`). Riadky: odhlásený 1, prihlásený 2, admin 3.
- **24ka, zasunutie:** ťuknutie kdekoľvek na sekciu 24ky (`.dsk`, `dkTog`) zasunie alebo vysunie redakciu vo všetkých dňoch zoznamu naraz (pod mini kalendárom je vždy vysunutá), pamätá si to `SET.dkh` (trieda `dkh` na `html`), predvolene vysunuté. Pri zasunutej je logo 24 s čiarou presne v strede medzi bunkami a spodkom karty (chce to vlastník): v Modernom 7 px, v Klasickom 9 px, pri vysunutej je medzera nad ním rovnaká.
- **Plávajúce tlačidlá:** dve rovnaké kapsuly: `#fab` (hore `#upb` Hore, dole `#tdb` Dnes, ikonka s malým popisom) a `#snv` (šípky nad sebou, Predošlá a Ďalšia služba). Predvolene sa obe automaticky skrývajú (`SET.fbh`, `fbShow`, triedy `fbh` a `fbz`): ukážu sa pri posúvaní a po ťuknutí, po 1,5 s pokoja zmiznú, pri držaní a presúvaní nie. Inak je Dnes vidno vždy (vlastník na tom trvá), vždy s tým istým terčíkom, bez šípky smeru (chce to vlastník). Kapsula `#fab` má stále plnú výšku ako `#snv` (chce to vlastník): kým nie je Hore (`off`), Dnes je v jej strede a o niečo väčšie, po posunutí sa presunie do spodnej polovice a hore pribudne Hore. Vypínajú sa v Nastaveniach (`SET.fbd` Hore aj Dnes naraz, sú jedno tlačidlo, `SET.fbn`, skrývanie `fbh`), podržaním sa presúvajú a po pustení sa prichytia k bližšiemu ľavému alebo pravému okraju, výška je voľná (`SET.pos` = strana 0/1, podiel výšky; `place` ich drží od spodku displeja podľa zapamätanej výšky `FH`, nikdy nie cez `top` alebo percentá, inak pri posúvaní skáču so skrývaním lišty prehliadača), navzájom sa neprekryjú (`clear`). Musia byť zreteľne oddelené od kariet pod nimi (chce to vlastník): svetlejší materiál (`--fe`), svetlá hrana a výrazný tieň, v oboch vzhľadoch.
- **24ka:** stavy `DKS` 0 nič, 1 načítava, 2 hotovo, 3 chyba (opakuje sa po 4/8/12/16 s).

Odmietnuté, nerobiť bez vyzvania: plávajúci „ostrov" so zbalenou hlavičkou, One UI štýl, šedé off-bunky, zvýraznenie sviatkov, nový vzhľad s prechodmi, monochromatické UI, vzhľad celej appky v štýle JOJ a JOJ 24 (televízny s kosodĺžnikmi aj čistý v hlbokej modrej), karty bez rámikov, ikonky vychádzajúceho slnka, kávy a oblaku, prenesenie dlaždíc z Nastavení na zvyšok appky, guľa alebo kruh v strede zbalenej hlavičky, 3D vzhľad appky, tehlová stena v pozadí, v Glass svetlo pod prstom, odlesk cez dnešok po otvorení, pružné okná so zmenšením appky, posun pozadia pri posúvaní, prerolovanie čísel, pozadia Strižňa, Zvuková vlna a Svetlá štúdia, Sunset a Neon, Dnes a Hore v jednom meniacom sa tlačidle, vzhľad Glass.

## 8. Štýl

- Dva vzhľady, `SET.bg` (Nastavenia → Vzhľad): 0 „Klasický" (v starších záznamoch „Dark" alebo „Pôvodný"), 2 „Moderný" (predvolený, v starších záznamoch „Material" alebo „Frost", v kóde triedy `jb` aj `fr` na `html`, zapína `applyBg`). Hodnota 1 bola „Glass" (aj „Sklenený"), vlastník ju zrušil, je v `archiv/vzhlad-glass` a pri načítaní sa mení na 2. Ručný výber vzhľadu značí `SET.bgc`: uložená 0 bez neho je len stará predvolená hodnota a mení sa na 2. Štýly `html.jb` ostávajú, Moderný na nich stojí. Kde sa v tomto súbore píše Glass alebo Material, platí to pre Moderný, Dark je Klasický. Každú zmenu vzhľadu skontroluj v oboch.
- **Material** je matné sklo podľa zamknutej obrazovky iPhonu (Apple Materials a Vibrancy, ľudovo glassmorphism). Stavia na Glass, celý je v bloku `html.fr` na konci štýlov: materiál `--fm`, výplne `--f1` až `--f3`, systémové farby iOS, pružina `--sp`, tenké veľké číslice, biele aktívne prvky, `--acc` je biela (vlastník nechce texty ani ikonky do žlta či iných farieb), farbu nesie len druh služby. Bunky v zozname aj v mini kalendári majú rovnaký štýl: vlastná služba je plná farba (`--cf`), cudzia neutrálne sklo. Bunka v zozname je ako karta v iOS: vľavo ikonka s hodinkami vo farbe služby, meno, pod ním služba a čas, dole biely posuvník (do 360 px šírky je namiesto ikonky farebný prúžok). Nič tu nežiari ani nepulzuje (vlastník to nechce), ani stredný blok, preto sa prepínač „Pulzujúci info panel“ v Material neukazuje. Prepínače v Nastaveniach sú neutrálne sklo s podlhovastým bielym jazdcom ako v iOS: zapnutý má svetlú dráhu, vypnutý tmavú. Žiadna zelená ani tmavý krúžok (vlastník ich nechce). Načítavanie mesiaca (`LOADER`, v oknách `LDW`) je osem hasnúcich lúčov ako v iOS na malej sklenej doske, v Klasickom ostávajú čiarky. Točí sa aj pri `noan`. Skok na službu ju raz nadvihne (`frP`). Karta dňa pod mini kalendárom má tie isté bunky a guličky dispozícií ako zoznam (`mc-r`, `dpDots`), len v Material. okná odsadené od okrajov, Nastavenia v skupinách. Živé `backdrop-filter` má len hlavička, plávajúce tlačidlá a okná, nikdy nie karty dní.
- **Pozadie sa vyberá zvlášť** (Nastavenia → Vzhľad → Pozadie), len v Modernom: `SET.wp`, aktuálne vracia `WP()`, bez výberu 18 Space (tak to chce vlastník, vlastná voľba ostáva aj po prepnutí do Klasického a späť). Klasický má vždy tmavé pozadie a výber sa v ňom neukazuje (chce to vlastník). Triedy `wb` a `lq` na `html` znamenajú, že sa pozadie kreslí. Zoznam je `BGW` (názov, shader, farby zálohy, obrázok, iný súbor pre shader): 0 tmavý podklad Klasického (nekreslí sa nič, vo výbere nie je), 3 Underwater (svetlé azúrové), 6 Liquid, 11 Mario, 14 Ink, 17 Pixels, 18 Space. Ostatné miesta sú po vyradených a ostávajú prázdne, aby sa neposunuli uložené voľby (platné čísla vymenúva `WP()`, vyradené dajú Space). Dark a Bliss vlastník z výberu odstránil. Výber je jeden riadok malých ukážok bez popisov (veľké vlastník nechce) v poradí Space, Pixels, Ink, Mario, Liquid, Underwater (`BGO`, chce to vlastník, nové pozadie pridaj aj tam), názov vybraného je v nadpise. Ukážky sú hotové obrázky `bg/<názov>-s.webp`, nekresli ich za behu. Názvy pozadí sú po anglicky, vzhľadov po slovensky, tak ich chce vlastník.
- **Všetky pozadia sa hýbu, a výrazne** (chce to vlastník). Kreslí ich jeden shader na pozadie cez WebGL2 (`bgDraw` → `bgGL` → `bgTick`), spoločný začiatok je `BGA`, koniec `BGZ`. Hýbu sa konkrétne veci, nie celý obrázok: v Mario oblaky, kríky, kocky a huba (oblaky a postavičky sú v `mario-a.webp`, zvyšok je kreslený), v Space raketa (`space-r.webp`), pruhy a planéta (kreslené), Ink a Pixels tečú z obrázka a pridávajú vlastné kvapky a kocky. Súradnice kresby `P` sú 476 × 768, na úzkom displeji vidno asi 65 až 411.
- **Priebeh:** 30 prekreslení za sekundu, pri posúvaní 20. Počas zmeny mesiaca, zobrazenia a hlavičky, pod oknom, pri výbere mesiaca a pri vypnutom prepínači Pohyblivé pozadia stojí. Keď telefón nestíha, `_bgQ` zníži rozlíšenie. Po strate grafiky (`webglcontextlost`) sa pozadie vytvorí znova. Bez WebGL2 ostane obrázok alebo farebný prechod. Čas `_bgt` sa občas vráti na začiatok, pri veľkých číslach by pohyb trhal.
- **Podklad kariet** (`.mtb`) je rozmazaná kópia pozadia a hýbe sa s ním: `mat` nakreslí pozadie v šírke 48 px, prečíta ho až o snímku neskôr (inak telefón čaká na grafiku), `mtBlur` ho rozmaže a `mtPut` rozdá plátnam v kartách pri displeji. Rozmazanie je zámerne menšie, aby bolo pohyb pod kartami vidieť. Kým sa obrázok načíta, ukáže sa kópia z `BGB`. Karta má malý hotový obrázok cez `bitmaprenderer` (`mtDr`, inak 2D plátno), plátno 2D by grafika držala vo veľkosti displeja. Preto z neho nečítaj cez `getContext('2d')`, len cez `drawImage`. Stmavenie je primiešané priamo v obrázku plátna (`mtDr`, `_mb.f`), pod ním má `.mtb` priemernú farbu pozadia `--fd`, takže ani pri vypadnutom podklade nie je nič čierne. Nerob ho cez `.mtb::after`: tá je v jednej vrstve s textom a pri vypadnutej dlaždici (asi 512 px) by v karte ostal tmavý hranatý obdĺžnik. `mtFresh` po posúvaní, zmenách a návrate z pozadia prepnutím triedy `rp` vynúti nové vykreslenie viditeľných kariet. Stmavenie `--fa` je v `BGB`, pre Underwater a Liquid ho ráta `mtFa`. Podklad majú všetky dni vopred (vzdialené sa dorábajú po štyroch), aby pri rýchlom posúvaní nechýbal. Vodorovný posun zoznamu prstom (`mtTx`) sa do zarovnania neráta, inak ostane pri okraji karty pruh. `mtSync` drží podklad zarovnaný s displejom: v pokoji cez `ScrollTimeline`, skriptom len počas animácií (`mtRun`). Nová karta mimo `#days` a `.jsg` musí byť vo výbere v `mtSync` aj `mtPut`. Vždy, keď na obrazovke nie je žiadna karta (otvorenie appky, načítavanie, prázdny mesiac, chyba; trieda `ldg`), prekryje celé pozadie tá istá rozmazaná kópia (`#jbl`, `ldPut`, `ldBg`), aby to ladilo s matným sklom kariet. Karta bez podkladu by bola priehľadná a nečitateľná, preto každých 500 ms poistka pri `mtReq` skontroluje viditeľné karty a chybný podklad obnoví, dovtedy má karta náhradné tmavé pozadie (`:not(:has(>.mtb))`). Podmienky na podklad píš cez `WP()`, nikdy cez číslo pozadia (`WP()>5` vynechalo Underwater).
- Nové pozadie = riadok v `BGW`, ukážka, číslo vo `WP()`, pri obrázku aj súbor a riadok v `BGB`. Nerob pohyb samostatnými vrstvami s CSS animáciou, posúvanie kleslo na polovicu snímok. Vysúvacie okná vlastné pozadie nemajú (vlastník ho nechce): sú priehľadné, stránku za nimi rozmaže `.pbd`.
- Pozadie nesmie prebiť text (vlastníkovi už raz prekážalo): čitateľnosť drží stmavená rozmazaná kópia pod kartami, nie tmavé pozadie.
- Karty vzhľadu Glass sú len priesvitné (`--gl`), nedávaj na ne `backdrop-filter`, na telefóne to sekalo. `--uc-bg` je tu priesvitné, na plávajúce prvky ho nedávaj. Pravidlá píš cez `:where(html.jb)`, aby nemenili poradie štýlov.
- Šrafovanie neexistujúcich služieb a dní bez služby je len v Dark, Glass ho vypína cez `--hs`.
- V oboch vzhľadoch žiadne animácie s obrysom (krúžok, rámik okolo dňa), vlastník ich nechce: vždy mäkká žiara (`jgl`, `fpg`). Označená vlastná služba (`.s.open`, vybraný deň v kalendári) pulzuje cez `jgp`. Na displejoch s P3 sú kreslené pozadia v širších farbách (`BGP`).
- Sklo v Glass: odlesk na hornej hrane (`--gle`, `--glr`), jemná vinetácia pozadia (`--vg`).
- Zmena mesiaca, v oboch vzhľadoch (`jslOut`, `jslIn`): kópia viditeľných kariet odíde nabok a nové prídu vedľa nej, bez miznutia. `jsShow` bráni tomu, aby sa viditeľné služby pri prekreslení po načítaní znova schovali.
- V Glass má zásuvka 24ky pri animácii jeden panel, ktorý mení výšku (`dkj`), lebo dva priesvitné kusy cez seba menia odtieň. V oboch vzhľadoch skok na službu bliká cez `fpg` rovnako ako stred zbalenej hlavičky (`ctrGlow`), raz, s jedným decentným popnutím. Logo 24 je v zozname v Modernom sklenená kapsula s textom 24 a šípkou (`.dkb i.l2`), pod mini kalendárom tam nie je vôbec (chce to vlastník), v Klasickom je pôvodné `BR_24`.
- Tmavá téma, akcent `--acc`, mobile-first (~390 px), safe-area.
- Vanilla JS bez závislostí, globálne funkcie, krátky kód, minimum komentárov.
- Texty v UI krátke, bez výkričníkov. Animácie rešpektujú `RM` (len `prefers-reduced-motion`, trieda `noan`). Prepínač „Pohyblivé pozadia“ (`SET.an`, len v Modernom) zastaví iba pozadie v `bgTick`, ostatné animácie sa v appke vypnúť nedajú (chce to vlastník).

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
- **Samsung Internet** v tmavom režime prefarbuje stránku po svojom. Pred každou zmenou farieb, pozadí, kariet, ikoniek alebo animácií si prečítaj časť 12. Pozadie `body` sa cez `paint()` na celú stránku neprenesie, kreslí ho `html`.
- Nič nesmie pri animácii presiahnuť šírku displeja: prehliadač na telefóne dočasne roztiahne stránku (`innerWidth` narastie) a hlavička aj plávajúce tlačidlá uskočia. Letiacu kartu preto oreže `#days` roztiahnutý po okraje displeja (`jsEdge`, trieda `jso`, spoločné pre zmenu mesiaca aj zobrazenia). Orezanie nikdy nedávaj na rodiča `.app`, je užší než karty a hlavička a odreže im okraje. Po jej skončení sa nabiehacie animácie kalendára hneď ukončia (`finish`), inak by sa prehrali druhýkrát.
- Na vysokom displeji sa stránka s mini kalendárom nedá posúvať a `ScrollTimeline` vtedy nepôsobí. Podklad karty (`mtSync`) preto musí mať rovnakú polohu aj v `style.transform`, inak ostane karta jednoliato tmavá. Mini kalendár testuj aj na výške 1000 px.
- Pri zmene mesiaca sa hýbe priame dieťa `#days` (v mini kalendári `#mcv`), nie karta v ňom, polohu podkladu rátaj od neho. Úvodné rozsvietenie kalendára (`vfade`) má len trieda `anim`, inak ho prehrajú aj kópie. Kópie pri prepnutí zobrazenia (`vmCal`, `vmDays`) sú `position:fixed`, lebo výška dní sa po prvej snímke mení a stránka sa posunie.
- Karty mini kalendára v Modernom majú stmavenie len 0,7 z kariet v zozname (chce to vlastník).
- Rôzni používatelia majú rôzne lokálne nastavenia a staršiu cache. Admin funkcie over pre viac účtov.

## 12. Samsung Internet: ako obísť stmavovanie

Samsung Internet v tmavom režime sám prefarbuje stránky, aj keď sú už tmavé. Bez ochrany má appka čierne bunky, stlmené farby a šedé ikonky. Všetko tu je zistené z testov a snímok na telefóne vlastníka (Samsung Internet 31, jadro Chrome 148). **Postup pri každej zmene vzhľadu: 12.4 a 12.5.**

### 12.1 Čo prehliadač robí

| Čo je v CSS alebo HTML | Čo s tým spraví |
|---|---|
| `color-scheme`, aj `only dark` | Ignoruje. V kóde ostáva pre ostatné prehliadače, ochranu nenahrádza. |
| `background-color`, CSS prechody, kruhové prechody | Svetlé a sýte plochy stmaví alebo obráti na čierne, priesvitná biela (sklo) zmizne. |
| `<img>`, `url()` v pozadí, `data:` obrázky | Stlmí, biela má asi polovičný jas. |
| `box-shadow` | Čierny tieň zosvetlí na sivú žiaru, biely krúžok (`inset 0 0 0 1.5px`) zošedivie. |
| `border-color` | Tmavé okraje zosvetlí, preto je `--line` v Klasickom priesvitná. |
| Text | Biely nechá. Tmavý zosvetlí, farebný mierne posunie. Tmavý text na bielej ploche je preto nečitateľný. |
| SVG `stroke` a `fill` farbou | Stlmí aj biele ikonky, veľké tvary prefarbí vrátane prechodov. |

### 12.2 Čo nechá na pokoji

1. **`<canvas>`** (2D aj WebGL). Jediný spôsob, ktorý je presný vždy: pri každej veľkosti, polohe aj počas pohybu.
2. **Čistý biely text.**
3. **Prechod ako výplň malej ikonky v SVG** (`stroke:url(#siw)`), len od verzie 31. Staršie ho môžu zmeniť na čierny, preto sa pre ne nezapína.
4. **CSS `paint()`** (Paint Worklet) len s podmienkami:
   - musí byť jediná vrstva pozadia. Dve vrstvy alebo `padding-box` majú presne polovičný jas,
   - s rámikom a oblými rohmi má presne polovičný jas, preto sa kreslí dvojnásobným (`--pk:2`),
   - bez rámika býva tiež polovičný: pri vysokých kartách (asi od 150 px, nižšie vedľa nich sú v poriadku) a niekedy podľa polohy na displeji. Dopredu sa to určiť nedá,
   - počas pohybu cez displej mení jas.

Preto platí: **drobné stojace plochy cez `paint()` (rieši sa samo), všetko veľké, výrazné, susediace s rovnakými kartami alebo pohyblivé cez `<canvas>`.**

### 12.3 Ako je to urobené v `index.html`

Všetko beží len pri `SI` (rozpoznaný Samsung Internet). V ostatných prehliadačoch sa nesmie zmeniť nič.

- **Automatický prepis štýlov** (blok s `registerPaint('pb')`): `all` prejde všetky pravidlá a `fix` zmení `background` na `paint(pb)`, pôvodná hodnota ide do `--pb`. Platí aj pre štýly v atribúte `style` (`inl`, aj pri prvkoch pridaných neskôr). `bk` nastaví `--pk` podľa rámika, `sd` vyhodí čierne tiene. Bežné nové CSS teda netreba upravovať.
- **Čo `fix` vynechá** (`no`, `dk`): `url()`, `conic-gradient`, `currentcolor`, opakovanie a `center`, pozadie s veľkosťou za lomkou a pravidlá s tmavým textom. Také pozadie ostane prehliadaču, treba ho riešiť plátnom.
- **Plátna pre vybrané prvky** (`sfA` ich hľadá podľa `MQ`, sleduje pribúdanie prvkov aj zmeny tried):

| Funkcia, zoznam | Na čo je |
|---|---|
| `sf` (`.s.me`, `.mc-d.h`, `.stg-dot`) | Vlastné služby, dni so službou, krúžky farieb. Svetielko na osi je `.sfk`. |
| `sfT` (`MT`) | Štítok Dnes a dnešný deň: biela plocha aj s tmavým textom na jednom plátne, pôvodný text je priehľadný. |
| `sfW` (`WQ`) | Karty v oknách: plátno 2×2, v Klasickom zvislý prechod 2×64, roztiahnuté na celú kartu. |
| `sfR` (`RQ`) | Krúžok okolo môjho mena v dispozíciách. |
| `sfG` (`GQ`), `sfX` (`TQ`) | Celé prihlásenie a skratka služby v hlavičke, farebné mená a písmená v nich. |
| `sfV` | Ukážky pozadí, náhľad exportovaného obrázka, kresba prázdneho mesiaca. |
| `sfO` (`OQ`) | Krúžky, svetlé rámiky a svetlé hrany (plávajúce tlačidlá, hlavička, bodky PIN-u, vybrané položky, dnešok). Číta `border` a `box-shadow` bez rozmazania a kreslí ich navrch, z hlavičky len spodný pás. |
| `siC` | Obrázok pozadia ako plátno, keď nie je WebGL2. Pozadie aj podklad kariet sú inak plátna vo všetkých prehliadačoch. |
| `svC` | Logá `.brl` a `.wlg`. Logo 24 v dňoch kreslí `paint(l24)`, plátien by bolo priveľa. |
| `lgCv`, `dpFly`, podklad `.hbp` | Letiaci kruh po prihlásení, letiace guličky, hlavička pri zasúvaní. |

- **Kópie prvkov:** `cloneNode` je upravený (vo všetkých prehliadačoch), aby skopíroval aj obsah plátien. Kópie s vypočítanými štýlmi (`SNP`, `VMP`) musia preberať `--pb` a `--pk`.

### 12.4 Postup pri novom alebo zmenenom prvku

1. **Malá stojaca plocha** (čip, tlačidlo, bunka do asi 100 px výšky): obyčajné CSS, jedna vrstva pozadia. Nič viac netreba.
2. **Karta alebo plocha, ktorá môže byť vysoká, alebo viac rovnakých kariet pod sebou:** pridaj selektor do `WQ`.
3. **Sýta alebo svetlá plocha, na ktorej záleží** (farba služby, vybraný stav): plátno cez `sf`, teda do `MQ` s vlastnou vetvou.
4. **Čokoľvek, čo letí cez displej:** celé na plátne, aj farebný text (`GQ`, `TQ`). `paint()` ani CSS farba nestačia.
5. **Tmavý text na svetlej ploche:** v Samsungu radšej tmavšia výplň s bielym textom (ako vybraný mesiac), inak plocha aj text na jednom plátne (`sfT`). `color` daj do toho istého pravidla ako `background`, podľa toho to spozná `dk`.
6. **Obrázok:** `siC(adresa)` alebo `sfV`, nikdy len `<img>` či `url()`.
7. **Ikonka:** stačí `stroke="currentColor"` alebo `fill="currentColor"` v SVG, v oboch vzhľadoch dostane prechod (`siw` biela, `sia` akcent, `sim` tlmená, `sib` a `sid` červená, `si-<farba>` hodinky služby). Inú farbu pridaj k tým pravidlám. Priesvitnosť rieš cez `stroke-opacity`, nie farbou. Nekresli ikonky cez `border` (fajka v Nastaveniach je preto SVG `.stg-ck`). Väčšie logo cez `svC`.
8. **Krúžok alebo obrys:** nie cez `box-shadow`, ale plátno: pridaj selektor do `OQ` (`sfO`), pri kruhoch `sfR`, `cvF`.

Zásady pre plátna:

- Jednofarebná výplň stačí ako plátno 2×2 roztiahnuté cez CSS, rohy oreže `border-radius:inherit`. Plátno v plnej veľkosti rob len pre text, okraj a tvary.
- Trieda `sfc`, `position:absolute`, `z-index:-1`, rodič má `position:relative` a `isolation:isolate` a vypnuté pôvodné pozadie.
- Vkladá sa ako prvé dieťa. V štýloch preto používaj `:first-of-type`, nie `:first-child`, a mysli na to pri `children[0]` a `firstElementChild`. Vlastné plátno nikdy nehľadaj len cez `querySelector('canvas')`, v karte sa nájde skôr to jej, píš aj rodiča (náhľad faktúry sa takto kreslil cez riadok s mesiacom).
- Musí sa prekresliť pri zmene vzhľadu, stavu a veľkosti (kľúč `e._sf`, `RO`). Farbu čítaj z `--pb`, lebo `background` je už prepísaný.
- Obsah, z ktorého sa hneď robí kópia, najprv spracuj cez `_sf(prvok)`.
- Nedávaj plátno do každej bunky rozpisu, stovky plátien spomalia posúvanie. Mimo displeja sa dorábajú postupne.
- Farby neladiť zosvetľovaním „od oka". Dvojnásobný jas patrí len plochám s rámikom (`--pk`), inde by boli v časti prípadov presvietené.

### 12.5 Ako to otestovať

Skutočné stmavenie sa mimo telefónu napodobniť nedá, over preto tri veci a na konci si vypýtaj snímku od vlastníka.

1. **Zhoda s Chrome:** rovnaká obrazovka s bežným `userAgent` a s `SamsungBrowser/31.0` v ňom. Musia vyzerať rovnako, v oboch vzhľadoch (cez `http://localhost`, inak `paint()` nefunguje).
2. **Zostava so stlmeným `paint()`**, najužitočnejšia kontrola: `sed "s/k=+P.get('--pk')||1/k=.12/" index.html > kópia/index.html`. Čo v nej stmavne, to kreslí `paint()` a Samsung to môže stlmiť. Veľké, výrazné a letiace prvky musia ostať rovnaké. Pri animáciách kontroluj snímky počas pohybu, nielen výsledok.
3. **Nútené stmavenie v Chromiu** na hľadanie tmavého textu na tmavej ploche: `--enable-features=WebContentsForceDark --blink-settings=forceDarkModeEnabled=true,forceDarkBackgroundBrightnessThreshold=60`, `colorScheme:'light'` a `only dark` nahradené za `dark`. Je to len približné, stlmenie na polovicu neukáže.
4. **Snímka z telefónu:** porovnaj farbu karty a medzery vedľa nej. Ak je rozdiel medzi nimi polovičný oproti susednej karte, je to stlmený `paint()` a prvok patrí na plátno.

Pri novej neznámej chybe nehádaj po jednej verzii: urob testovaciu stránku s viacerými spôsobmi kreslenia tej istej farby vedľa seba, vlastník ju otvorí v Samsung Internete a pošle snímku.
