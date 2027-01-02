# Archív nepoužitých verzií

Odmietnuté a odložené podoby appky Rozpis služieb. Každá má vlastnú vetvu `archiv/…` s celou appkou v tom stave. Do appky sa nenasadzujú, tá ide len z `main`. Mená na obrázkoch sú vymyslené.

## Obsah

**Celý vzhľad**  
- [Prechody namiesto rámikov](#vzhlad-prechody)
- [Monochromatický vzhľad](#vzhlad-monochrom)
- [Karty bez rámikov s ikonkami](#vzhlad-bez-ramikov)
- [Celá appka v štýle Nastavení](#vzhlad-podla-nastaveni)
- [Celá appka v 3D](#vzhlad-3d)
- [Televízny vzhľad JOJ](#vzhlad-joj-televizny)
- [Čistý vzhľad 24](#vzhlad-24-cisty)
- [Pozadia Farebný sprej a Tehlová stena](#pozadie-sprej-a-tehly)
- [Efekty skla v Sklenenom](#efekty-sklo)
- [Pozadia Strižňa, Zvuková vlna a Svetlá štúdia](#pozadia-strizna-zvuk-svetla)
- [Pozadie Aurora](#pozadie-aurora)
- [Frost s farebnými bunkami](#frost-farebne-bunky)
- [Material so štítkami a žiarou](#material-stitky-ziara)
- [Pozadia Rainbow, Blossom a Python](#pozadia-rainbow-blossom-python)
- [Vzhľad Glass](#vzhlad-glass)
- [Pozadia Ambient, Dusk, Alps, Mosaic a Vortex](#pozadia-ambient-a-obrazky)
- [Pozadia Sunset, Neon a tmavé Underwater](#pozadia-sunset-neon)
- [Pozadia Dark a Bliss](#pozadia-dark-bliss)

**Hlavička**  
- [Plochý kruh](#hlavicka-kruh)
- [Prvá 3D guľa](#hlavicka-gula-prva)
- [Guľa s nálepkou](#hlavicka-gula-nalepka)
- [Guľa s textom ako družica](#hlavicka-gula-druzica)
- [Svietiaca guľa](#hlavicka-gula-svietiaca)
- [Riadok s logami](#hlavicka-loga-riadok)
- [Logo pri počte služieb](#hlavicka-logo-pocty)
- [Celé logo pri mesiaci](#hlavicka-logo-mesiac)
- [Stredový blok v zbalenej hlavičke Material](#hlavicka-material-stredovy-blok)
- [Štvrtý riadok s tromi lupami](#hlavicka-tri-lupy)
- [Farebný pruh s podielom oddelení v hlavičke](#hlavicka-pruh-oddeleni)
- [Jemná os a počty s ikonkami v hlavičke](#hlavicka-os-a-ikonky)
- [Prehľad mesiaca v dvoch riadkoch](#hlavicka-prehlad-dva-riadky)
- [Os mesiaca s výberom služby v hlavičke](#hlavicka-os-interaktivna)

**Drobnosti**  
- [Ikonky: káva, slnko, oblak, mesiac](#ikonky-kava-slnko)
- [Ikonky: prázdne slnko, plné slnko, mesiac](#ikonky-slnko-mesiac)
- [Dnes a Hore v jednom tlačidle](#tlacidlo-dnes-hore-spolu)
- [Šípka smeru na tlačidle Dnes](#tlacidlo-dnes-sipka)
- [Stála os služieb pri okraji](#ovladanie-os-pri-okraji)
- [Posúvač s osou v sklenej kapsule](#ovladanie-posuvac-os-v-kapsule)
- [Posúvač so zúženými kartami](#ovladanie-posuvac-zuzene-karty)
- [Dátum pri posúvači](#ovladanie-posuvac-datum)
- [Môj profil v Nastaveniach](#nastavenia-moj-profil)
- [Zdroj dokumentu v Nastaveniach](#nastavenia-zdroj-dokumentu)
- [Upozornenie pred službou v exporte](#export-upozornenie-pred-sluzbou)
- [Spoločné tlačidlo na objednávku a faktúru](#export-spolocne-tlacidlo-odoslania)
- [Sunset podľa hodiny](#pozadie-sunset-podla-hodiny)
- [Značky rozdielov pri dňoch](#porovnanie-znacky-pri-dnoch)
- [Prepínač porovnávania a počet rozdielov](#porovnanie-prepinac-a-pocet)
- [Logo 24 v Modernom a prepínač Animácie](#drobnosti-logo-24-a-animacie)
- [Text pri prihlásení](#text-prihlasenia)
- [Nové ikony appky](#ikona-appky)

## Celý vzhľad

<a id="vzhlad-prechody"></a>
### Prechody namiesto rámikov

- **Vetva:** [`archiv/vzhlad-prechody`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/vzhlad-prechody), krok `4479bb3`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Karty bez rámikov s farebnými prechodmi, krúžok zostávajúceho času v hlavičke, ikonky pri službách a štatistikách.
- **Prečo skončila:** Nový vzhľad sa nepáčil.
- **Dá sa z nej vytiahnuť:** krúžok času, ikonky štatistík, prechody na kartách

![Prechody namiesto rámikov – prehľad obrazoviek](obrazky/vzhlad-prechody.jpg)

<a id="vzhlad-monochrom"></a>
### Monochromatický vzhľad

- **Vetva:** [`archiv/vzhlad-monochrom`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/vzhlad-monochrom), krok `c951312`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Predošlý vzhľad, ale ovládanie je sivobiele a farbu majú len služby. V Nastaveniach je prepínač nového a pôvodného vzhľadu.
- **Prečo skončila:** Nový vzhľad sa nepáčil.
- **Dá sa z nej vytiahnuť:** sivobiele ovládanie, sivé koleso mien, prepínač vzhľadu

![Monochromatický vzhľad – prehľad obrazoviek](obrazky/vzhlad-monochrom.jpg)

<a id="vzhlad-bez-ramikov"></a>
### Karty bez rámikov s ikonkami

- **Vetva:** [`archiv/vzhlad-bez-ramikov`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/vzhlad-bez-ramikov), krok `a5bcbc6`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Pôvodný vzhľad, z nového zostali len karty služieb bez rámikov a ikonky rána, dňa a večera.
- **Prečo skončila:** Nepáčilo sa.
- **Dá sa z nej vytiahnuť:** karty bez rámikov, ikonky rána, dňa a večera

![Karty bez rámikov s ikonkami – prehľad obrazoviek](obrazky/vzhlad-bez-ramikov.jpg)

<a id="vzhlad-podla-nastaveni"></a>
### Celá appka v štýle Nastavení

- **Vetva:** [`archiv/vzhlad-podla-nastaveni`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/vzhlad-podla-nastaveni), krok `3e30d87`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Dlaždice z Nastavení a prihlásenia prenesené na hlavičku, dni aj ostatné okná.
- **Prečo skončila:** Nepáčilo sa, Nastavenia ostali len pri sebe.
- **Dá sa z nej vytiahnuť:** jednotné dlaždice v hlavičke a na dňoch

![Celá appka v štýle Nastavení – prehľad obrazoviek](obrazky/vzhlad-podla-nastaveni.jpg)

<a id="vzhlad-3d"></a>
### Celá appka v 3D

- **Vetva:** [`archiv/vzhlad-3d`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/vzhlad-3d), krok `cfc916c`
- **Dátum:** 29. 12. 2026
- **Čo to je:** WebGL kreslí dlaždice ako kvádre so svetlom, tieňom a hĺbkou, vlastné služby svietia. Scéna reaguje na posun, prst a náklon telefónu. **Štandardne vypnuté**, zapína sa v Nastavenia → Aplikácia → 3D vzhľad. Obsahuje aj svietiacu guľu.
- **Prečo skončila:** Bol to test, do appky sa nechcel. Plynulosť a batéria na telefóne nie sú zmerané.
- **Dá sa z nej vytiahnuť:** 3D PIN klávesnica, 3D koleso mien, svietiace služby, zatlačenie dlaždice pri dotyku

![Celá appka v 3D – animácia](obrazky/vzhlad-3d.gif)

![Celá appka v 3D – prehľad obrazoviek](obrazky/vzhlad-3d.jpg)

<a id="vzhlad-joj-televizny"></a>
### Televízny vzhľad JOJ

- **Vetva:** [`archiv/vzhlad-joj-televizny`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/vzhlad-joj-televizny), krok `2a5fd82`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Celá appka podľa vysielacej grafiky JOJ a JOJ 24: modré prechody, kosodĺžniky, červené lomky, deň ako titulok v správach, veľká špirála v pozadí, zúžené písmo Archivo.
- **Prečo skončila:** Pôsobila zastarane, ako televízna appka spred dvadsiatich rokov. Modrá mala byť oveľa tmavšia.
- **Dá sa z nej vytiahnuť:** prelet šikmých pásov pri zmene mesiaca, točiaca sa špirála pri načítaní, červené „DNES“ s bodkou, obrázok na zdieľanie, farby kolesa mien

![Televízny vzhľad JOJ – prehľad obrazoviek](obrazky/vzhlad-joj-televizny.jpg)

<a id="vzhlad-24-cisty"></a>
### Čistý vzhľad 24

- **Vetva:** [`archiv/vzhlad-24-cisty`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/vzhlad-24-cisty), krok `4e10170`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Celá appka v hlbokej modrej z loga 24, ploché karty bez rámikov, jedna červená, moje služby plnou farbou, písmo Geist, jemné šikmé svetlo za hlavičkou.
- **Prečo skončila:** Nepáčila sa.
- **Dá sa z nej vytiahnuť:** plná farba mojich služieb, hlboká modrá, svetlo za hlavičkou, točiaca sa špirála pri načítaní, obrázok na zdieľanie

![Čistý vzhľad 24 – prehľad obrazoviek](obrazky/vzhlad-24-cisty.jpg)

<a id="pozadie-sprej-a-tehly"></a>
### Pozadia Farebný sprej a Tehlová stena

- **Vetva:** [`archiv/pozadie-sprej-a-tehly`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/pozadie-sprej-a-tehly), krok `d01a306` (Nastavenia → Vzhľad → Sklenený → Pozadie)
- **Dátum:** 29. 12. 2026
- **Čo to je:** Dve z troch skúšobných pozadí pre vzhľad Sklenený: sýtejšie škvrny spreja a sprej na naznačených tehlách.
- **Prečo skončili:** Vybral sa jemný sprej, doplnený o viac farieb.
- **Dá sa z nich vytiahnuť:** kreslenie tehál (`V.br` v `bgDraw`), sýtejšie farby (`BGV`)

![Farebný sprej](obrazky/pozadie-sprej-a-tehly-1.jpg)

![Tehlová stena](obrazky/pozadie-sprej-a-tehly-2.jpg)

<a id="efekty-sklo"></a>
### Efekty skla v Sklenenom

- **Vetva:** [`archiv/efekty-sklo`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/efekty-sklo), krok `cd0dfa0` (Nastavenia → Vzhľad → Sklenený)
- **Dátum:** 30. 12. 2026
- **Čo to je:** Päť skúšobných efektov: šikmý odlesk cez dnešný deň po otvorení appky, svetlo pod prstom, prerolovanie čísel v hlavičke, okná s dopružením a zmenšením rozpisu za nimi, pomalší posun pozadia pri posúvaní.
- **Prečo skončili:** Vlastník ich nechcel, ostal len odlesk na hrane kariet a farba pozadia podľa služby.
- **Dá sa z nich vytiahnuť:** odlesk a svetlo pod prstom (`x-tg`), čísla (`numRoll`), okná (`.ppn`, `.app` s `transform`), posun pozadia (`BGV`, v shaderi `V`)

![Odlesk po otvorení, svetlo pod prstom, prerolovanie čísel](obrazky/efekty-sklo.jpg)

<a id="pozadia-strizna-zvuk-svetla"></a>
### Pozadia Strižňa, Zvuková vlna a Svetlá štúdia

- **Vetva:** [`archiv/pozadia-strizna-zvuk-svetla`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/pozadia-strizna-zvuk-svetla), krok `fb34462`
- **Dátum:** 30. 12. 2026
- **Čo to je:** Tri pohyblivé pozadia na výber v Nastaveniach: rozmazaná časová os zo strižne s hlavou prehrávača, tri svietiace zväzky zvukových vĺn a rozostrené farebné svetlá.
- **Prečo skončila:** Vo výbere ostali len Dark, Ambient, Aurora, Underwater a Sunset.
- **Dá sa z nej vytiahnuť:** každé pozadie zvlášť, je to jeden riadok v zozname `BGW`

![Pozadia Strižňa, Zvuková vlna a Svetlá štúdia](obrazky/pozadia-strizna-zvuk-svetla.jpg)

<a id="pozadie-aurora"></a>
### Pozadie Aurora

- **Vetva:** [`archiv/pozadie-aurora`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/pozadie-aurora), krok `be2415d`
- **Dátum:** 31. 12. 2026
- **Čo to je:** Pohyblivé pozadie so zeleno-modrou polárnou žiarou (riadok `Aurora` v `BGW`), v appke bolo do verzie 0.8.277.
- **Prečo skončila:** Majiteľ ho dal odstrániť, nahradili ho obrázkové pozadia.
- **Dá sa z nej vytiahnuť:** shader polárnej žiary

![Pozadie Aurora vo vzhľade Glass](obrazky/pozadie-aurora.jpg)

<a id="frost-farebne-bunky"></a>
### Frost s farebnými bunkami

- **Vetva:** [`archiv/frost-farebne-bunky`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/frost-farebne-bunky), krok `962cf3f`
- **Dátum:** 31. 12. 2026
- **Čo to je:** Prvá podoba vzhľadu Frost: celé bunky služieb zafarbené, akcent v odtieni pozadia (žltkastý pri Liquid), tmavý stredný blok zbalenej hlavičky.
- **Prečo skončila:** Farby textov a buniek nesedeli s Apple Materials, stredný blok nebol priesvitný.
- **Dá sa z nej vytiahnuť:** akcent podľa pozadia, zafarbené bunky

![Frost s farebnými bunkami, zoznam, kalendár a zbalená hlavička](obrazky/frost-farebne-bunky.jpg)

<a id="material-stitky-ziara"></a>
### Material so štítkami a žiarou

- **Vetva:** [`archiv/material-stitky-ziara`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/material-stitky-ziara), krok `f221195`
- **Dátum:** 31. 12. 2026
- **Čo to je:** Vzhľad Material (vtedy Frost) s farebným štítkom služby nad menom, žiarou okolo stredného bloku a veľkými ukážkami pozadí s popismi.
- **Prečo skončila:** Žiara a usporiadanie bunky nesedeli s Apple Materials, výber pozadí bol príliš dlhý.
- **Dá sa z nej vytiahnuť:** farebné štítky služieb, výber pozadí s popismi

![Zoznam, zbalená hlavička so žiarou a Nastavenia](obrazky/material-stitky-ziara.jpg)

<a id="pozadia-rainbow-blossom-python"></a>
### Pozadia Rainbow, Blossom a Python

- **Vetva:** [`archiv/pozadia-rainbow-blossom-python`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/pozadia-rainbow-blossom-python), krok `fcc0419`
- **Dátum:** 31. 12. 2026
- **Čo to je:** Pohyblivá dúha a dva obrázky na pozadie (kvety a zelený had).
- **Prečo skončila:** Vlastník ich v ponuke nechcel.
- **Dá sa z nej vytiahnuť:** shader dúhy, obrázky v `bg/` aj s rozmazanými kópiami v `BGB`

![Rainbow, Blossom a Python](obrazky/pozadia-rainbow-blossom-python.jpg)

<a id="vzhlad-glass"></a>
### Vzhľad Glass

- **Vetva:** [`archiv/vzhlad-glass`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/vzhlad-glass), krok `f36d9b8`
- **Dátum:** 31. 12. 2026
- **Čo to je:** Priesvitné karty s farebnými bunkami služieb nad pohyblivým pozadím, svietiaci stredný blok v zbalenej hlavičke. V appke bol do verzie 0.8.278, predtým sa volal Sklenený.
- **Prečo skončila:** Vlastník nechal len dva vzhľady, Klasický (predtým Dark) a Moderný (predtým Material).
- **Dá sa z nej vytiahnuť:** farebné sklené bunky, žiara služieb, stredný blok na skle

![Vzhľad Glass – zoznam, zbalená hlavička, kalendár a pozadie Space](obrazky/vzhlad-glass.jpg)

<a id="pozadia-ambient-a-obrazky"></a>
### Pozadia Ambient, Dusk, Alps, Mosaic a Vortex

- **Vetva:** [`archiv/pozadia-ambient-a-obrazky`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/pozadia-ambient-a-obrazky), krok `753b9e8`
- **Dátum:** 31. 12. 2026
- **Čo to je:** Pohyblivé tekuté farby s neónmi a otáčajúcim sa logom (Ambient) a štyri obrázky na pozadie. V appke boli do verzie 0.8.278.
- **Prečo skončila:** Vlastník ich v ponuke nechcel.
- **Dá sa z nej vytiahnuť:** shader `BGS`, kreslenie loga `bgLogo`, obrázky v `bg/` aj s rozmazanými kópiami v `BGB`

![Ambient, Dusk, Alps, Mosaic a Vortex](obrazky/pozadia-ambient-a-obrazky.jpg)

<a id="pozadia-sunset-neon"></a>
### Pozadia Sunset, Neon a tmavé Underwater

- **Vetva:** [`archiv/pozadia-sunset-neon`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/pozadia-sunset-neon), krok `445c9e0`
- **Dátum:** 1. 1. 2027
- **Čo to je:** Stály západ slnka s pomalými oblakmi, obrázok neónových trubíc a pôvodné tmavé Underwater. V appke boli do verzie 0.8.284, obrázkové pozadia vtedy ešte stáli.
- **Prečo skončila:** Vlastník Sunset a Neon v ponuke nechcel, Underwater chcel oveľa svetlejšie a azúrové, ostatné v pohybe.
- **Dá sa z nej vytiahnuť:** shadery v `BGW` (Sunset, Underwater), `bg/neon.webp` s kópiou v `BGB`, stojace obrázky cez `bgImg`, príklon farby pozadia k službe (`bgTint`)

![Sunset, Neon a tmavé Underwater](obrazky/pozadia-sunset-neon.jpg)

<a id="pozadia-dark-bliss"></a>
### Pozadia Dark a Bliss

- **Vetva:** [`archiv/pozadia-dark-bliss`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/pozadia-dark-bliss), krok `6a5807c`
- **Dátum:** 1. 1. 2027
- **Čo to je:** Jednofarebné tmavé pozadie a zelená lúka s plávajúcimi oblakmi, vlniacou sa trávou a tieňmi. V Modernom boli do verzie 0.8.288.
- **Prečo skončila:** Vlastník ich vo výbere pozadí nechcel.
- **Dá sa z nej vytiahnuť:** shader Bliss v `BGW` (miesto 16), obrázky `bg/bliss.webp` a `bg/bliss-s.webp`, kópia v `BGB`, Dark je miesto 0 vo `WP()`

![Dark a Bliss](obrazky/pozadia-dark-bliss.jpg)

## Hlavička

<a id="hlavicka-kruh"></a>
### Plochý kruh

- **Vetva:** [`archiv/hlavicka-kruh`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-kruh), krok `bc21c47`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Stred zbalenej hlavičky ako kruh podľa prihlásenia: mesiac, služba a odpočet.
- **Prečo skončila:** Nahradila ho guľa, tá sa tiež nepoužila.
- **Dá sa z nej vytiahnuť:** kruhový stred bez WebGL

![Plochý kruh – detail](obrazky/hlavicka-kruh-detail.jpg)

![Plochý kruh – prehľad obrazoviek](obrazky/hlavicka-kruh.jpg)

<a id="hlavicka-gula-prva"></a>
### Prvá 3D guľa

- **Vetva:** [`archiv/hlavicka-gula-prva`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-gula-prva), krok `672bd72`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Farebná guľa s vytlačenou službou, okolo nej obieha mesiac, deň, čas a odpočet. Bez WebGL, len CSS a SVG.
- **Prečo skončila:** Obiehajúci text bol neprehľadný.
- **Dá sa z nej vytiahnuť:** obiehajúci text v SVG

![Prvá 3D guľa – animácia](obrazky/hlavicka-gula-prva.gif)

![Prvá 3D guľa – prehľad obrazoviek](obrazky/hlavicka-gula-prva.jpg)

<a id="hlavicka-gula-nalepka"></a>
### Guľa s nálepkou

- **Vetva:** [`archiv/hlavicka-gula-nalepka`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-gula-nalepka), krok `b117843`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Skutočná 3D guľa (WebGL) s nálepkou služby, mesiacom a odpočtom na povrchu, vzadu deň a čas. Otáča sa prstom so zotrvačnosťou a náklonom telefónu.
- **Prečo skončila:** Nezapadala do appky, text nemal byť na guli.
- **Dá sa z nej vytiahnuť:** otáčanie prstom, náklon telefónu, nálepka na guli

![Guľa s nálepkou – animácia](obrazky/hlavicka-gula-nalepka.gif)

![Guľa s nálepkou – prehľad obrazoviek](obrazky/hlavicka-gula-nalepka.jpg)

<a id="hlavicka-gula-druzica"></a>
### Guľa s textom ako družica

- **Vetva:** [`archiv/hlavicka-gula-druzica`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-gula-druzica), krok `e39b464`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Tmavá guľa s nálepkou, okolo nej v priestore obieha pás textu: vpredu ju prekrýva, vzadu sa schová. Hlavička sa rozbaľuje potiahnutím nadol a úchytkou namiesto šípky.
- **Prečo skončila:** Text mal obiehať v rovine a guľa bola malá.
- **Dá sa z nej vytiahnuť:** pás textu v priestore, rozbalenie hlavičky potiahnutím

![Guľa s textom ako družica – animácia](obrazky/hlavicka-gula-druzica.gif)

![Guľa s textom ako družica – prehľad obrazoviek](obrazky/hlavicka-gula-druzica.jpg)

<a id="hlavicka-gula-svietiaca"></a>
### Svietiaca guľa

- **Vetva:** [`archiv/hlavicka-gula-svietiaca`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-gula-svietiaca), krok `e1ebb1e`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Názov služby je vyrezaný do hrubého plášťa a jadro cez neho žiari ako planéta pred výbuchom. Lúče menia smer pri otáčaní, text obieha po obvode. Slabšia žiara je o krok skôr (`a07a727`).
- **Prečo skončila:** Nakoniec sa guľa v hlavičke nechcela.
- **Dá sa z nej vytiahnuť:** lúče, vyrezaný text so žiarou, kruh textu po obvode, rozbalenie potiahnutím

![Svietiaca guľa – animácia](obrazky/hlavicka-gula-svietiaca.gif)

![Svietiaca guľa – prehľad obrazoviek](obrazky/hlavicka-gula-svietiaca.jpg)

<a id="hlavicka-loga-riadok"></a>
### Riadok s logami

- **Vetva:** [`archiv/hlavicka-loga-riadok`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-loga-riadok), krok `4bdfff8`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Nad mesiacom v rozbalenej hlavičke bol samostatný riadok, vľavo TV JOJ a vpravo 24. V zbalenej sa schoval.
- **Prečo skončila:** Riadok zaberal miesto navyše a 24 sa opakovala. Logo TV JOJ sa presunulo do riadku s počtom služieb.
- **Dá sa z nej vytiahnuť:** riadok s dvoma logami

![Riadok s logami – detail](obrazky/hlavicka-loga-riadok-detail.jpg)

![Riadok s logami – prehľad obrazoviek](obrazky/hlavicka-loga-riadok.jpg)

<a id="hlavicka-logo-pocty"></a>
### Logo pri počte služieb

- **Vetva:** [`archiv/hlavicka-logo-pocty`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-logo-pocty), krok `941c906`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Logo TV JOJ v riadku s počtom vyplnených a voľných služieb, veľkosť sa menila podľa miesta.
- **Prečo skončila:** Pri zapnutom porovnávaní sa na užších telefónoch schovalo. Presunulo sa do riadku s mesiacom.
- **Dá sa z nej vytiahnuť:** prispôsobenie loga voľnému miestu

![Logo pri počte služieb – detail](obrazky/hlavicka-logo-pocty-detail.jpg)

![Logo pri počte služieb – prehľad obrazoviek](obrazky/hlavicka-logo-pocty.jpg)

<a id="hlavicka-logo-mesiac"></a>
### Celé logo pri mesiaci

- **Vetva:** [`archiv/hlavicka-logo-mesiac`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-logo-mesiac), krok `52caa23`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Celé logo TV JOJ s nápisom vľavo v riadku s mesiacom, na úzkych displejoch menšie. Druhé logo dole v Nastaveniach nad verziou.
- **Prečo skončila:** V riadku s mesiacom ostala len špirála, vycentrovaná spolu s názvom mesiaca. Celé logo sa presunulo hore do Nastavení.
- **Dá sa z nej vytiahnuť:** celé logo v riadku s mesiacom, logo nad verziou

![Celé logo pri mesiaci – detail](obrazky/hlavicka-logo-mesiac-detail.jpg)

![Celé logo pri mesiaci – prehľad obrazoviek](obrazky/hlavicka-logo-mesiac.jpg)

<a id="hlavicka-material-stredovy-blok"></a>
### Stredový blok v zbalenej hlavičke Material

- **Vetva:** [`archiv/hlavicka-material-stredovy-blok`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-material-stredovy-blok), krok `fcc0419`
- **Dátum:** 31. 12. 2026
- **Čo to je:** Zbalená hlavička so svetlejším obdĺžnikom v strede, v ňom mesiac, služba a zostávajúci čas, po bokoch ikonky.
- **Prečo skončila:** Obdĺžnik navyše bol zbytočný a celok pôsobil tmavo, nahradil ho riadok s mesiacom a služba priamo na skle.
- **Dá sa z nej vytiahnuť:** rozloženie do jedného riadku

![Zbalená hlavička so stredovým blokom](obrazky/hlavicka-material-stredovy-blok.jpg)

<a id="hlavicka-tri-lupy"></a>
### Štvrtý riadok s tromi lupami

- **Vetva:** [`archiv/hlavicka-tri-lupy`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-tri-lupy), krok `402e933`
- **Dátum:** 31. 12. 2026
- **Čo to je:** V rozbalenej hlavičke percentá v krúžku, počet vyplnených, počet voľných s bodkou a tri lupy na porovnanie, každá otvárala vlastné okno. V Material šípka na zasúvanie.
- **Prečo skončila:** Riadok bol preplnený a drobný, nahradila ho dlaždica voľných služieb a jedno tlačidlo Porovnať.
- **Dá sa z nej vytiahnuť:** percentá v krúžku, priame lupy na každé porovnanie

![Štvrtý riadok s tromi lupami](obrazky/hlavicka-tri-lupy.jpg)

<a id="hlavicka-pruh-oddeleni"></a>
### Farebný pruh s podielom oddelení v hlavičke

- **Vetva:** [`archiv/hlavicka-pruh-oddeleni`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-pruh-oddeleni), krok `c296a52` (návrh, nevydané)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Pod hodinami podľa oddelení tenký farebný pruh s ich podielom a rovnaká farebná bodka pri každom názve.
- **Prečo skončila:** Nepáčila sa, hlavička sa vrátila k tenkej sivej čiare.
- **Dá sa z nej vytiahnuť:** pruh s plynulým prechodom medzi mesiacmi (`dpBar`), farby oddelení (`dpCol`)

![Farebný pruh s podielom oddelení v hlavičke v Modernom a Klasickom](obrazky/hlavicka-pruh-oddeleni.jpg)

<a id="hlavicka-os-a-ikonky"></a>
### Jemná os a počty s ikonkami v hlavičke

- **Vetva:** [`archiv/hlavicka-os-a-ikonky`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-os-a-ikonky), krok `96843d9` (návrh, nevydané)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Hodiny spolu a podľa oddelení v jednom riadku, pod nimi jemná os mesiaca a tri ikonky s počtom krátkych, víkendov a služieb na 24ke.
- **Prečo skončila:** Os zaberala miesto a nevyzerala pekne, z ikoniek nebolo jasné, čo znamenajú.
- **Dá sa z nej vytiahnuť:** kreslenie jemnej osi s leskom (`TM`, `tlUp`, `tlRun`, `tlDraw`)

![Jemná os a počty s ikonkami v hlavičke v Modernom a Klasickom](obrazky/hlavicka-os-a-ikonky.jpg)

<a id="hlavicka-prehlad-dva-riadky"></a>
### Prehľad mesiaca v dvoch riadkoch

- **Vetva:** [`archiv/hlavicka-prehlad-dva-riadky`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-prehlad-dva-riadky), krok `db952de` (návrh, nevydané)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Hodiny spolu cez dva riadky, vpravo hore počty služieb s popismi, pod nimi hodiny podľa oddelení a dole jemná os.
- **Prečo skončila:** Krátke, víkendy a služby na 24ke nie sú také dôležité a hlavička bola stále vysoká.
- **Dá sa z nej vytiahnuť:** rozloženie so spoločnou bunkou cez dva riadky (`.stc`, `.sth`, `.stq`)

![Prehľad mesiaca v dvoch riadkoch v Modernom a Klasickom](obrazky/hlavicka-prehlad-dva-riadky.jpg)

<a id="hlavicka-os-interaktivna"></a>
### Os mesiaca s výberom služby v hlavičke

- **Vetva:** [`archiv/hlavicka-os-interaktivna`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/hlavicka-os-interaktivna), krok `09f17e5` (návrh, nevydané)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Štatistiky a hodiny podľa oddelení v samostatných dlaždiciach, pod nimi os mesiaca. Ťahaním po osi sa vyberala služba a jej popis prekryl riadok oddelení.
- **Prečo skončila:** Hodiny majú byť vidno stále, os má byť len ozdoba a hlavička zaberala takmer polovicu obrazovky.
- **Dá sa z nej vytiahnuť:** výber služby ťahaním po osi so skokom na deň (`tlTouch`, `tlSel`), stĺpce s linkou priebehu

![Os mesiaca s výberom služby v hlavičke v Modernom a Klasickom](obrazky/hlavicka-os-interaktivna.jpg)

## Drobnosti

<a id="ikonky-kava-slnko"></a>
### Ikonky: káva, slnko, oblak, mesiac

- **Vetva:** [`archiv/ikonky-kava-slnko`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/ikonky-kava-slnko), krok `1b79410`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Ikonka pri názve služby podľa začiatku: káva, slnko, slnko s oblakom, mesiac.
- **Prečo skončila:** Slnko s oblakom pôsobilo ako predpoveď počasia.
- **Dá sa z nej vytiahnuť:** ikonka kávy, sada podľa času

![Ikonky: káva, slnko, oblak, mesiac – detail](obrazky/ikonky-kava-slnko-detail.jpg)

![Ikonky: káva, slnko, oblak, mesiac – prehľad obrazoviek](obrazky/ikonky-kava-slnko.jpg)

<a id="ikonky-slnko-mesiac"></a>
### Ikonky: prázdne slnko, plné slnko, mesiac

- **Vetva:** [`archiv/ikonky-slnko-mesiac`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/ikonky-slnko-mesiac), krok `58f505a`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Od 4:00 prázdne slnko, od 9:30 plné slnko, od 13:00 mesiac.
- **Prečo skončila:** Nahradili ich hodinky, tie sú v appke.
- **Dá sa z nej vytiahnuť:** tri ikonky podľa začiatku služby

![Ikonky: prázdne slnko, plné slnko, mesiac – detail](obrazky/ikonky-slnko-mesiac-detail.jpg)

![Ikonky: prázdne slnko, plné slnko, mesiac – prehľad obrazoviek](obrazky/ikonky-slnko-mesiac.jpg)

<a id="tlacidlo-dnes-hore-spolu"></a>
### Dnes a Hore v jednom tlačidle

- **Vetva:** [`archiv/tlacidlo-dnes-hore-spolu`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/tlacidlo-dnes-hore-spolu), krok `ca0002d`
- **Dátum:** 30. 12. 2026
- **Čo to je:** Jedno plávajúce tlačidlo, ktoré sa mení podľa miesta: mimo dneška Dnes so šípkou, na dnešku Hore, úplne hore Dnes s terčíkom.
- **Prečo skončila:** Vlastník chcel zasa dve samostatné tlačidlá.
- **Dá sa z nej vytiahnuť:** prepínanie textu a ikonky s oneskorením, aby druhé ťuknutie netrafilo iné tlačidlo (`#tdb`, `set`, `upd`)

![Dnes a Hore v jednom tlačidle, štyri stavy](obrazky/tlacidlo-dnes-hore-spolu.jpg)

<a id="tlacidlo-dnes-sipka"></a>
### Šípka smeru na tlačidle Dnes

- **Vetva:** [`archiv/tlacidlo-dnes-sipka`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/tlacidlo-dnes-sipka), krok `40a8d07`
- **Dátum:** 1. 1. 2027
- **Čo to je:** Ikonka na tlačidle Dnes ukazovala šípkou, ktorým smerom je dnešok. Terčík bol len vtedy, keď bol dnešok na displeji.
- **Prečo skončila:** Vlastník chce stále ten istý symbol.
- **Dá sa z nej vytiahnuť:** zistenie smeru k dnešku (`dirT`), otáčanie šípky (`#tdb.up`)

![Šípka smeru na tlačidle Dnes v Modernom a Klasickom: na dnešku, pod ním, v inom mesiaci](obrazky/tlacidlo-dnes-sipka.jpg)

<a id="ovladanie-os-pri-okraji"></a>
### Stála os služieb pri okraji

- **Vetva:** [`archiv/ovladanie-os-pri-okraji`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/ovladanie-os-pri-okraji), krok `795ccc5`
- **Dátum:** 1. 1. 2027
- **Čo to je:** Zvislá os mesiaca stále vidno pri pravom okraji zoznamu dní, prst po nej preskakoval po mojich službách. Karty boli o 22 px užšie.
- **Prečo skončila:** Vlastník chce pri okraji len zasunutý úchyt, os sa má vysunúť až pod prstom.
- **Dá sa z nej vytiahnuť:** užšie karty a natesnané texty (trieda `rl`), posunuté plávajúce tlačidlá (`--rw`), lesk po odpracovaných službách

![Stála os služieb v Modernom a Klasickom, v pokoji a pod prstom](obrazky/ovladanie-os-pri-okraji.jpg)

<a id="ovladanie-posuvac-os-v-kapsule"></a>
### Posúvač s osou v sklenej kapsule

- **Vetva:** [`archiv/ovladanie-posuvac-os-v-kapsule`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/ovladanie-posuvac-os-v-kapsule), krok `8a1c370` (návrh, nevydané)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Po chytení úchytu sa pri okraji vysunula os mesiaca v sklenej kapsule s orámovaním.
- **Prečo skončila:** Kapsula zakrývala služby v pravom stĺpci a pôsobila ťažko. Ostala len biela čiara s pásikmi.
- **Dá sa z nej vytiahnuť:** sklenená kapsula osi s rozmazaním (`#rlp`, `gl`)

![Posúvač s osou v sklenej kapsule v Modernom a Klasickom](obrazky/ovladanie-posuvac-os-v-kapsule.jpg)

<a id="ovladanie-posuvac-zuzene-karty"></a>
### Posúvač so zúženými kartami

- **Vetva:** [`archiv/ovladanie-posuvac-zuzene-karty`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/ovladanie-posuvac-zuzene-karty), krok `7d77493` (návrh, nevydané)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Počas ťahania posúvača sa karty zúžili a spravili osi miesto, kapsula služby bola nad palcom.
- **Prečo skončila:** Zúžené služby sa nepáčili.
- **Dá sa z nej vytiahnuť:** zúženie kariet pri displeji bez zmeny výšky (`rlNar`, `rlWid`), kapsula nad palcom

![Posúvač so zúženými kartami v Modernom a Klasickom](obrazky/ovladanie-posuvac-zuzene-karty.jpg)

<a id="ovladanie-posuvac-datum"></a>
### Dátum pri posúvači

- **Vetva:** [`archiv/ovladanie-posuvac-datum`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/ovladanie-posuvac-datum), krok `be1b8a2` (návrh, nevydané)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Pri ťahaní posúvača bol pod názvom služby malý dátum, napríklad „Po 18.1.“, na dnešku „Dnes“.
- **Prečo skončila:** Kapsula bola kvôli druhému riadku príliš hrubá.
- **Dá sa z nej vytiahnuť:** text dátumu v kapsule (`ds` v `rlDraw`), slovensky aj anglicky

![Dátum pod názvom služby pri posúvači v Modernom a Klasickom](obrazky/ovladanie-posuvac-datum.jpg)

<a id="nastavenia-moj-profil"></a>
### Môj profil v Nastaveniach

- **Vetva:** [`archiv/nastavenia-moj-profil`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/nastavenia-moj-profil), krok `8a1c370` (návrh, nevydané)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Ťuknutie na meno v Nastaveniach otvorilo okno s odpracovanými a zostávajúcimi hodinami a osou mesiaca.
- **Prečo skončila:** Rozklikávanie mena sa zrušilo, os a hodiny sú priamo v rozbalenej hlavičke.
- **Dá sa z nej vytiahnuť:** odpracované a zostávajúce hodiny, listovanie mesiacov na osi (`PRF`, `renderProf`, `prDraw`)

![Môj profil v Nastaveniach v Modernom a Klasickom](obrazky/nastavenia-moj-profil.jpg)

<a id="nastavenia-zdroj-dokumentu"></a>
### Zdroj dokumentu v Nastaveniach

- **Vetva:** [`archiv/nastavenia-zdroj-dokumentu`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/nastavenia-zdroj-dokumentu), krok `4ea0f1e` (návrh, v appke do verzie 0.8.297)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Admini mohli v Admin paneli prepnúť, či appka číta hlavný rozpis, alebo plánovaciu tabuľku.
- **Prečo skončila:** Prepínať zdroj už netreba. Plán sa dá stále porovnať s rozpisom z hlavičky.
- **Dá sa z nej vytiahnuť:** okno s výberom dokumentu a prepnutie celej appky naň (`openDocSheet`, `switchDoc`, `docPlan`)

![Zdroj dokumentu v Modernom a Klasickom](obrazky/nastavenia-zdroj-dokumentu.jpg)

<a id="export-spolocne-tlacidlo-odoslania"></a>
### Spoločné tlačidlo na objednávku a faktúru

- **Vetva:** [`archiv/export-spolocne-tlacidlo-odoslania`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/export-spolocne-tlacidlo-odoslania), krok `5db9cb4` (verzia 0.8.298)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Dole v okne bolo jedno tlačidlo, ktoré sa prepínalo: najprv 1/2 Otvoriť objednávku, potom 2/2 Otvoriť faktúru. Pri každom e-maile bola ešte malá ikonka.
- **Prečo skončila:** Bolo neohrabané a mätúce. Objednávka aj faktúra majú teraz každá vlastné tlačidlo Poslať.
- **Dá sa z nej vytiahnuť:** postupné otváranie oboch e-mailov (`mlNx`)

![Spoločné tlačidlo v Modernom a Klasickom](obrazky/export-spolocne-tlacidlo-odoslania.jpg)

<a id="export-upozornenie-pred-sluzbou"></a>
### Upozornenie pred službou v exporte

- **Vetva:** [`archiv/export-upozornenie-pred-sluzbou`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/export-upozornenie-pred-sluzbou), krok `f28a1d9` (návrh, v appke do verzie 0.8.297)
- **Dátum:** 2. 1. 2027
- **Čo to je:** Do exportovaného kalendára sa k službám pridalo upozornenie 30 minút až 3 hodiny vopred.
- **Prečo skončila:** V telefónoch nefungovalo.
- **Dá sa z nej vytiahnuť:** prepínač s výberom času a zápis upozornenia do súboru (`SET.al`, `VALARM` v `buildIcs`)

![Upozornenie pred službou v Modernom a Klasickom](obrazky/export-upozornenie-pred-sluzbou.jpg)

<a id="pozadie-sunset-podla-hodiny"></a>
### Sunset podľa hodiny

- **Vetva:** [`archiv/pozadie-sunset-podla-hodiny`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/pozadie-sunset-podla-hodiny), krok `7d130da` (verzia 0.8.274)
- **Dátum:** 30. 12. 2026
- **Čo to je:** Pozadie Sunset sa menilo podľa hodiny: večer hviezdy a mesiac, cez deň modrá obloha, západ len okolo šiestej večer.
- **Prečo skončila:** Večer vyzeralo inak než v ukážke a pôsobilo ako chyba. Teraz je to stály západ slnka.
- **Dá sa z nej vytiahnuť:** nočná a denná obloha ako samostatné pozadia

![Sunset o 20:20, na poludnie a o 17:50](obrazky/pozadie-sunset-podla-hodiny.jpg)

<a id="porovnanie-znacky-pri-dnoch"></a>
### Značky rozdielov pri dňoch

- **Vetva:** [`archiv/porovnanie-znacky-pri-dnoch`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/porovnanie-znacky-pri-dnoch), krok `fd4e525`
- **Dátum:** 30. 12. 2026
- **Čo to je:** Pri dni značka „≠“ s počtom rozdielov, fialová s plánom, azúrová s dispozíciami, ťuknutie otvorilo len ten deň. V hlavičke dve lupy a porovnanie plánu s dispozíciami v Admin paneli. Porovnávalo sa samo na pozadí.
- **Prečo skončila:** Vlastník značky pri dňoch nechcel. Všetky tri porovnania sú teraz lupy v hlavičke.
- **Dá sa z nej vytiahnuť:** značky pri dňoch (`.cmpx`, `.cmpw`), porovnávanie na pozadí (`cmpRun`, `cmpRefresh`, `cmpKeys`), okno len pre jeden deň (`PD.o`)

![Značky rozdielov pri dňoch](obrazky/porovnanie-znacky-pri-dnoch.jpg)

<a id="porovnanie-prepinac-a-pocet"></a>
### Prepínač porovnávania a počet rozdielov

- **Vetva:** [`archiv/porovnanie-prepinac-a-pocet`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/porovnanie-prepinac-a-pocet), krok `085f658`
- **Dátum:** 30. 12. 2026
- **Čo to je:** V Admin paneli výber Vypnuté / s plánom / s dispozíciami, vždy len jedno. V hlavičke počet dní s rozdielom a vedľa neho lupa so zoznamom.
- **Prečo skončila:** Obe porovnania sú zapnuté stále a v hlavičke sú namiesto počtu dve lupy.
- **Dá sa z nej vytiahnuť:** skákanie po dňoch s rozdielom ťuknutím na počet (`cmpJump`), fajka pri zhode, preškrtnutý kruh, keď nie je s čím porovnať

![Prepínač porovnávania a počet rozdielov v hlavičke](obrazky/porovnanie-prepinac-a-pocet.jpg)

<a id="drobnosti-logo-24-a-animacie"></a>
### Logo 24 v Modernom a prepínač Animácie

- **Vetva:** [`archiv/drobnosti-logo-24-a-animacie`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/drobnosti-logo-24-a-animacie), krok `b171d3f`
- **Dátum:** 1. 1. 2027
- **Čo to je:** Posledná verzia (0.8.287) s malým logom 24 pri dni v Modernom aj pod mini kalendárom, s prepínačom Animácie, ktorý vypol všetky animácie, a s kartou dňa pod mini kalendárom, ktorá sa dala zavrieť.
- **Prečo skončila:** Logo neladilo s Moderným vzhľadom a pod mini kalendárom nebolo na čo ťukať. Prepínač teraz zastaví len pozadie a karta dňa má byť stále otvorená.
- **Dá sa z nej vytiahnuť:** logo 24 v sivej (`--br24j`), vypnutie všetkých animácií (`applyAn`), zatvorenie karty dňa (`mcSel`)

![Logo 24 v Modernom a prepínač Animácie](obrazky/drobnosti-logo-24-a-animacie.jpg)

<a id="text-prihlasenia"></a>
### Text pri prihlásení

- **Vetva:** [`archiv/text-prihlasenia`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/text-prihlasenia), krok `40376fa`
- **Dátum:** 28. 12. 2026
- **Čo to je:** Nadpis „Tvoje služby vždy po ruke" a prehľad toho, čo sa dá po prihlásení robiť.
- **Prečo skončila:** Nepáčil sa, ostal pôvodný text.
- **Dá sa z nej vytiahnuť:** znenie textu

![Text pri prihlásení – detail](obrazky/text-prihlasenia-detail.jpg)

![Text pri prihlásení – prehľad obrazoviek](obrazky/text-prihlasenia.jpg)

<a id="ikona-appky"></a>
### Nové ikony appky

- **Vetva:** [`archiv/ikona-appky`](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/ikona-appky), krok `926e439`, súbory `icons/ikona-kalendar-logo.svg` a `icons/ikona-logo.svg`
- **Dátum:** 29. 12. 2026
- **Čo to je:** Kalendár s veľkým logom namiesto riadkov služieb a samotné logo.
- **Prečo skončila:** Ikona sa nemala meniť, len doplniť. Do pôvodnej sa pridalo malé logo medzi riadky.
- **Dá sa z nej vytiahnuť:** obe ikony ako vektor

![Nové ikony appky](obrazky/ikona-appky.jpg)

## Neuložené

Len ako poznámka, kód sa nezachoval: plávajúci „ostrov" so zbalenou hlavičkou, One UI štýl, šedé off-bunky, zvýraznenie sviatkov. Bez kódu ostali aj nápady: budík pred službou, server na PIN-y.

## Ako pridať ďalšiu vec

1. Odmietnutú verziu ulož ako vetvu `archiv/<kategoria>-<nazov>` (`vzhlad`, `hlavicka`, `ikonky`, `text`, prípadne nová kategória).
2. Obrázky sprav nástrojom v `nastroj/`: `shot.js` odfotí obrazovky s vymyslenými menami, `make.py` ich zloží. Pohyblivé veci aj ako GIF.
3. Do tohto súboru pridaj názov, vetvu, dátum, popis, prečo skončila a čo sa z nej dá vytiahnuť.
4. Nikdy sem nepatria skutočné mená na obrázkoch, kontakty, PIN-y ani ID neverejných tabuliek.

Pri návrate sa z vetvy prenáša len daná vec do aktuálnej appky, nie celá stará verzia.
