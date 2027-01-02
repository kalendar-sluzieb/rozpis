# Zmeny

Prehľad verzií appky, najnovšia hore. **Preč** je to, o čo appka v danej verzii prišla. Hľadaj v texte „Preč": vec, ktorá zmizla vo verzii X, je naposledy v kóde verzie pred ňou. Odkaz „kód" otvorí celú appku v stave danej verzie. Veci, ktoré sa do appky nikdy nedostali, sú v [archíve](https://github.com/kalendar-sluzieb/rozpis/tree/archiv/prehlad).

## 0.8.299 – 2. 1. 2027
[kód b367fdf](https://github.com/kalendar-sluzieb/rozpis/tree/b367fdf)

- Objednávka a faktúra majú pri odosielaní každá vlastné tlačidlo Poslať.
- Keď hodiny alebo suma na faktúre nesedia s rozpisom, ukáže sa upozornenie s oboma číslami. Ťuknutím sa vrátia hodiny z rozpisu.
- Okná Nastavenia, Objednávka a faktúra a Faktúra už pri ťukaní nepreblikávajú.
- Opravené: v Samsung Internete sa náhľad faktúry kreslil cez riadok s mesiacom.
- Appka sa už nedá približovať prstami.
- Adresa a predmet e-mailu majú ikonky, predmet je prehľadnejšie v dvoch riadkoch.
- **Preč:** spoločné tlačidlo na otváranie objednávky a faktúry, značka Otvorené s dátumom a vysvetľujúca veta pod nadpisom.

## 0.8.298 – 2. 1. 2027
[kód 7ff3b88](https://github.com/kalendar-sluzieb/rozpis/tree/7ff3b88)

- Nové v Nastaveniach pri exporte: Poslať objednávku a faktúru. Oba e-maily sa vyplnia z rozpisu, vidno ich vopred a otvoria sa v telefóne, odoslanie potvrdíš v nich.
- Faktúra: dá sa pridať suma nad rámec.
- Faktúra: pri rýchlom otvorení sa vždy prepne na skončený mesiac.
- Detail mesiaca je pre adminov v rozbalenej hlavičke vedľa porovnávania a dispozícií.
- Pozadia majú vo výbere nové poradie.
- Exportovať faktúru (beta) sa volá Exportovať faktúru ako PDF.
- **Preč:** Admin panel v Nastaveniach, teda aj prepínanie zdroja dokumentu.
- **Preč:** upozornenie pred službou v exporte do kalendára.
- **Preč:** prepínač Zvýrazňovať moje služby v Modernom vzhľade, v Klasickom ostal.

## 0.8.297 – 2. 1. 2027
[kód 3a3ac7b](https://github.com/kalendar-sluzieb/rozpis/tree/3a3ac7b)

- Faktúra: vľavo hore je čiernobiele logo TV JOJ.
- Faktúra: keď register nedá číslo registrácie, appka na to upozorní a dá sa doplniť ručne. Inak sa vyplní samo.
- Faktúra: dátum vystavenia je vždy posledný deň vybraného mesiaca.
- **Preč:** časť Doklad v okne faktúry, teda aj ručná zmena dátumu vystavenia.
- **Preč:** číslo strany dole na faktúre.

## 0.8.296 – 2. 1. 2027
[kód b7a8206](https://github.com/kalendar-sluzieb/rozpis/tree/b7a8206)

- Faktúra: telefón a e-mail sú predvyplnené a dajú sa prepísať. Vlastné údaje ostanú len v tvojom zariadení, po vymazaní poľa sa vráti pôvodný údaj.
- Faktúra: suma sa ráta úplne sama.
- Faktúra: po otvorení je vybraný skončený mesiac (do 15. dňa predošlý, potom aktuálny).
- Faktúra: dátum vystavenia je posledný deň vybraného mesiaca, dá sa zmeniť ručne.
- **Preč:** pole Cena za hodinu.

## 0.8.295 – 2. 1. 2027
[kód a8aa9d7](https://github.com/kalendar-sluzieb/rozpis/tree/a8aa9d7)

- Panel dňa pod mini kalendárom už pri prepínaní dní neprebliká. Podklad stojí a obsah sa plynule vymení v smere posunu.
- Faktúra: Dodávateľ a Odberateľ sa ťuknutím rozbalia a ďalším zbalia. Vyberajú sa len zo zoznamu z verejného registra.
- Faktúra: číslo aj variabilný symbol sa tvoria samy z dátumu vystavenia.
- Faktúra: predvolený odberateľ má doplnené aj DIČ a IČ DPH.
- **Preč:** ručné vypĺňanie údajov dodávateľa a odberateľa (okrem DIČ a IBAN), polia na číslo faktúry a variabilný symbol.

## 0.8.294 – 2. 1. 2027
[kód 66a2328](https://github.com/kalendar-sluzieb/rozpis/tree/66a2328)

- Nové v Nastaveniach, časť Export: Exportovať faktúru (beta). Z rozpisu pripraví faktúru za vybraný mesiac a uloží ju ako PDF. Zatiaľ sa na tom pracuje, údaje si pred odoslaním skontroluj.
- Hodiny, suma, číslo faktúry, variabilný symbol, text aj splatnosť (14 dní od vystavenia) sa doplnia samy. Meno, adresa, IČO a odberateľ sa čítajú z verejného registra Štatistického úradu SR.
- Ručne stačí raz vyplniť hodinovú sadzbu, DIČ a IBAN. Ostanú uložené len v tvojom zariadení a dajú sa vymazať.
- Faktúra je len pre neplatiteľov DPH.

## 0.8.293 – 2. 1. 2027
[kód fdc5468](https://github.com/kalendar-sluzieb/rozpis/tree/fdc5468)

- Celkové hodiny v rozbalenej hlavičke sú väčšie a výraznejšie, od oddelení ich delí tenká čiara a medzery sú rovnomerné.
- Hlavička sa pri prepnutí medzi zoznamom a mini kalendárom vždy zbalí, oboma smermi.
- Admini majú v rozbalenej hlavičke vedľa seba Porovnať (lupa) aj Dispozície (mriežka).
- Posúvač po službách má v Klasickom vzhľade rovnaký štýl ako plávajúce tlačidlá.
- Počet obsadených služieb pri voľnej službe sa už na bežnom telefóne neorezáva.
- **Preč:** položka Zobraziť dispozície v Nastaveniach. Dispozície sa otvárajú z rozbalenej hlavičky.
- **Preč:** slovo „hodín“ pod celkovým počtom hodín.

## 0.8.292 – 2. 1. 2027
[kód 452ccef](https://github.com/kalendar-sluzieb/rozpis/tree/452ccef)

- Nový posúvač po mojich službách: pri pravom okraji je úchyt. Keď ho potiahneš, vysunie sa os mesiaca a skáčeš po svojich službách. Funguje v zozname dní aj v mini kalendári, keď je hlavička zabalená.
- Rozbalená hlavička je nižšia a jednoduchšia. Ukazuje hodiny spolu a hodiny podľa oddelení: Správy, 24ka, Ranné a Topstar.
- Počet služieb, krátkych, cez víkend a na 24ke je v malom riadku pod hodinami. Ťuknutie ťa stále prenesie na dané dni.
- Vybraný deň v mini kalendári je oveľa zreteľnejší.
- Export do kalendára: farba služby je aj v názve ako krúžok, pripomienka je zapísaná presnejšie a nový export má prepísať starý.
- Opravené: tmavý pruh pri okraji karty pri potiahnutí na mesiac, ktorý neexistuje, a tmavé bloky v kartách pri rýchlom posúvaní.
- Opravené: v mini kalendári v Klasickom vzhľade sa text „Nepracuješ“ zobrazuje správne.
- **Preč:** veľké samostatné dlaždice so štatistikami v hlavičke a text „obsadených“ pri počte služieb. Keď je všetko obsadené, počet sa už neukazuje.

## 0.8.291 – 1. 1. 2027
[kód 1ea9ce4](https://github.com/kalendar-sluzieb/rozpis/tree/1ea9ce4)

- V prehliadači Samsung Internet majú mať ikonky, fajky, krúžky a svetlé okraje rovnaké farby ako v ostatných prehliadačoch, v oboch vzhľadoch.
- Karty dní sú odolnejšie proti chybe, pri ktorej občas chýbal kus karty a ostal po ňom tmavý obdĺžnik.
- Jazyk sa prepne priamo na mieste. Appka sa pri tom znova nenačíta a Nastavenia ostanú otvorené tam, kde boli.
- Tlačidlo Dnes má stále rovnaký symbol.
- **Preč:** šípka na tlačidle Dnes, ktorá ukazovala smer k dnešku.

## 0.8.290 – 1. 1. 2027
[kód 65c5084](https://github.com/kalendar-sluzieb/rozpis/tree/65c5084)

- Appka je aj po anglicky. Jazyk sa prepína v Nastaveniach v sekcii Jazyk, predvolená ostáva slovenčina. Zoznam zmien je len po slovensky.
- Symbol 24 s čiarou, ktorý zasúva redakciu 24ky, je presne v strede spodnej časti karty dňa a už sa netlačí na službu nad ním.
- Tlačidlo Hore a Dnes má stále rovnaký plný tvar. Kým si celkom hore, je v ňom len Dnes, po posunutí sa plynule presunie nižšie a pribudne Hore.

## 0.8.289 – 1. 1. 2027
[kód 796b869](https://github.com/kalendar-sluzieb/rozpis/tree/796b869)

- Plávajúce tlačidlá sa po 1,5 sekundy bez pohybu samy skryjú. Ukážu sa pri posúvaní alebo po ťuknutí na obrazovku. Vypnúť sa to dá v Nastaveniach prepínačom Automaticky skrývať.
- Presunuté plávajúce tlačidlá pri rýchlom posúvaní stoja na mieste. Hore sa vysunie nad Dnes a nepohne ním.
- Hore a Dnes majú v Nastaveniach jeden spoločný prepínač.
- Ikonka prepínania zobrazenia ukazuje to, na čo prepne: v zozname dní kalendár, v mini kalendári zoznam.
- Ukážky pozadí v Nastaveniach sú malé a v jednom riadku.
- **Preč:** pozadia Dark a Bliss v Modernom a samostatné prepínače Hore a Dnes. Kto mal Dark alebo Bliss, má teraz Space.

## 0.8.288 – 1. 1. 2027
[kód 6a5807c](https://github.com/kalendar-sluzieb/rozpis/tree/6a5807c)

- Prepnutie do mini kalendára ide vždy na dnešný deň a zbalí horný panel. Karta dňa pod ním je stále otvorená, aj s 24kou.
- Výber mesiaca aj všetky okná ponúkajú len mesiace, ktoré naozaj existujú. Pri potiahnutí ďalej obsah všade rovnako zapruží.
- Zoznam aj mini kalendár sú bližšie k hornému panelu. Po skoku na deň sa predošlý deň celý skryje.
- Kým v Modernom nie sú na obrazovke karty, napríklad pri otvorení appky, pozadie je rozmazané ako matné sklo.
- Horný panel v Modernom má stále rovnaký tmavší odtieň, aj keď je pod ním len pozadie.
- Okno otvorené nad iným oknom už pozadie nerozmazáva a nestmavuje dvakrát.
- Porovnanie má nové názvy: Výmeny, Kontrola plánu a Všetky zmeny, s krátkym vysvetlením pod nimi. Vždy sa otvorí na Výmenách a stĺpce majú nové názvy aj poradie.
- Detail mesiaca zvýrazní prihláseného človeka.
- Nastavenia sa dajú zavrieť aj potiahnutím hore, keď sú posunuté celkom dole.
- Prepínač Animácie sa volá Pohyblivé pozadia a zastaví už len pozadie.
- **Preč:** prepínač na vypnutie všetkých animácií, v Modernom pôvodné logo 24 pri dni (v zozname je z neho kapsula so šípkou, v mini kalendári nie je) a zatvorenie karty dňa pod mini kalendárom.

## 0.8.287 – 1. 1. 2027
[kód b171d3f](https://github.com/kalendar-sluzieb/rozpis/tree/b171d3f)

- Karty dní v Modernom už neostanú priehľadné a nečitateľné. Stávalo sa to pri posúvaní s pozadím Underwater.
- Keby karte podklad predsa chýbal alebo sa posunul, appka ho do pol sekundy sama opraví.

## 0.8.286 – 1. 1. 2027
[kód d2a9781](https://github.com/kalendar-sluzieb/rozpis/tree/d2a9781)

- Zdieľanie služieb ako obrázok má v Modernom rovnaký štýl ako appka: vybrané pozadie, matné karty dní a farebné služby s hodinkami a časovou osou. V Klasickom ostáva pôvodný.

## 0.8.285 – 1. 1. 2027
[kód b90bccb](https://github.com/kalendar-sluzieb/rozpis/tree/b90bccb)

- Pozadia v Modernom sa výrazne hýbu: Mario beží ako hra, v Space letí raketa nad otáčajúcou sa planétou, v Bliss plávajú oblaky a vlní sa tráva, Ink tečie, z Pixels odlietajú kocky a Liquid sa vlní rýchlejšie. Dark ostáva stáť.
- Underwater je oveľa svetlejšie a azúrové, s lúčmi svetla a bublinkami.
- S pozadím sa jemne hýbe aj sklo pod kartami. Pri vypnutých Animáciách všetko stojí.
- **Preč:** pozadia Sunset a Neon, tmavé Underwater. Kto mal Sunset alebo Neon, má teraz Space.

## 0.8.284 – 1. 1. 2027
[kód 50df5d2](https://github.com/kalendar-sluzieb/rozpis/tree/50df5d2)

- Samsung Internet: karty v dispozíciách, Porovnaní, Detaile mesiaca, Nastaveniach a Zozname zmien majú rovnaké pozadie bez ohľadu na výšku.
- Samsung Internet: krúžok okolo tvojho mena v dispozíciách, krížik a šípky v oknách majú správnu farbu.

## 0.8.283 – 31. 12. 2026
[kód 2456496](https://github.com/kalendar-sluzieb/rozpis/tree/2456496)

- Mini kalendár v Modernom je svetlejší a po posune na iný mesiac už nestráca priehľadnosť.
- Posun mesiacov v mini kalendári nebliká a karty majú správny tvar od začiatku pohybu.
- Prepínanie medzi zoznamom a mini kalendárom je plynulé, kalendár pri tom neodskočí a karty ani hlavička nie sú po bokoch orezané.
- Samsung Internet: meno, kruh a skratka služby majú pri prihlasovaní správne farby počas celého pohybu, rovnako guličky dispozícií.

## 0.8.282 – 31. 12. 2026
[kód 2f7df82](https://github.com/kalendar-sluzieb/rozpis/tree/2f7df82)

- Prechod medzi zoznamom a kalendárom je plynulý, hlavička a plávajúce tlačidlá už neuskočia a kalendár sa na konci nerozsvieti druhýkrát.
- Po prvom otvorení sa neukáže nesprávny text, že ďalšia služba nie je naplánovaná, kým sa ďalší mesiac načítava.
- V Modernom je čitateľný názov mesiaca na kresbe prázdneho mesiaca.
- Samsung Internet: moje služby, dni so službou v kalendári, Dnes a farby pri exporte majú správne farby.
- Samsung Internet: svetielko na časovej osi a žiara pri dnešku už nie sú čierne, vybraný mesiac v ponuke je zvýraznený.
- Samsung Internet: v Klasickom je znova vidno šrafovanie dní bez služby, ukážky pozadí a náhľad exportovaného obrázka nie sú stlmené.

## 0.8.281 – 31. 12. 2026
[kód d9e01a2](https://github.com/kalendar-sluzieb/rozpis/tree/d9e01a2)

- Samsung Internet: karty, bunky, okná a pozadie majú v oboch vzhľadoch plný jas, predtým boli stlmené asi na polovicu.
- Samsung Internet: biele ikonky už nie sú zošednuté a logá TV JOJ a 24 majú správne farby.
- Samsung Internet: v Klasickom sa vrátilo šrafovanie dní bez služby, okraje kariet sú jemnejšie a okolo hlavičky a tlačidiel už nie je sivá žiara.

## 0.8.280 – 31. 12. 2026
[kód 94c8501](https://github.com/kalendar-sluzieb/rozpis/tree/94c8501)

- Oprava: v prehliadači Samsung Internet s tmavým režimom sa už nestrácajú bunky, dlaždice a posuvníky, farby sú ako v ostatných prehliadačoch.

## 0.8.279 – 31. 12. 2026

[kód 5001696](https://github.com/kalendar-sluzieb/rozpis/tree/5001696)

- Vzhľady sú dva: Klasický (predtým Dark) a Moderný (predtým Material). Predvolený je Moderný. Ak chceš Klasický, vyber si ho v Nastaveniach a ostane ti.
- Prihlásení majú v rozbalenej hlavičke dlaždicu Dispozície.
- Predvolené pozadie v Modernom je Space, vlastný výber sa pamätá.
- Moderný má nové načítavanie mesiaca a nové prepínače v Nastaveniach.
- Plávajúce tlačidlá sú zreteľne oddelené od kariet pod nimi.
- Lepšia ochrana farieb v prehliadačoch, ktoré si stránky samy stmavujú (napríklad Samsung Internet).
- Oprava: v 24ke sa namiesto mena už neukážu samotné hodiny.
- **Preč:** vzhľad Glass, pozadia Ambient, Dusk, Alps, Mosaic a Vortex.

## 0.8.278 – 31. 12. 2026
[kód e82b6f3](https://github.com/kalendar-sluzieb/rozpis/tree/e82b6f3)

- **Nový vzhľad Material:** matné sklo v štýle iPhonu, nové bunky služieb s farebnou ikonkou, okná odsadené od okrajov a Nastavenia v skupinách (Nastavenia → Vzhľad).
- **Nové pozadia pre Glass a Material:** Liquid a desať obrázkov, výber je prehľadná mriežka.
- **Hlavička sa vysúva a zasúva aj potiahnutím prstom,** uchopiť sa dá kdekoľvek, vo všetkých vzhľadoch. Pri tom sa plynule prelína a karty pod ňou stoja.
- **Jednoduchší štvrtý riadok hlavičky:** krúžok s počtom voľných služieb, ťuknutie skočí na najbližšiu voľnú.
- **Porovnať (admin):** jedno tlačidlo v hlavičke otvorí okno s prepínačom Rozpis a plán, Rozpis a dispo, Plán a dispo.
- **Posun mesiacov:** potiahnutím a šípkami len na mesiace, ktoré už majú rozpis. Keď ďalší nie je, obsah sa len trochu posunie a pružne sa vráti.
- **Rýchlejšia appka:** plynulejšie posúvanie, rýchlejšia zmena mesiaca, prepnutie na zoznam aj otvorenie Nastavení.
- Hlavička má zreteľnejší spodný okraj, v texte o najbližšej službe už nie je meno.
- **Preč:** pozadia Aurora a Rainbow, tri lupy a pôvodný štvrtý riadok v hlavičke, meno v texte „pracuješ o…“.

## 0.8.277 – 31. 12. 2026
[kód 9c3b129](https://github.com/kalendar-sluzieb/rozpis/tree/9c3b129)

- **Zoznam zmien:** úplne dole v Nastaveniach, v sekcii O appke. Ukazuje, čo je nové v jednotlivých verziách, najnovšia je hore.

## 0.8.276 – 31. 12. 2026
[kód 61a4823](https://github.com/kalendar-sluzieb/rozpis/tree/61a4823)

- Opravené: prechod z dňa v mini kalendári na deň v zozname je plynulý a na konci necukne. Z políčka sa roztiahne priamo karta dňa a rovnako sa zmenší späť.

## 0.8.275 – 30. 12. 2026
[kód 7286807](https://github.com/kalendar-sluzieb/rozpis/tree/7286807)

- **Nové pozadie Rainbow:** farby dúhy sa rýchlo prelievajú cez celý displej (Nastavenia → Vzhľad, pri vzhľade Glass).
- Opravené: pozadie Sunset je stále západ slnka, rovnaké ako v ukážke.
- Ukážky pozadí v Nastaveniach sú väčšie, v dvoch radoch po troch.
- **Preč:** zmena pozadia Sunset podľa hodiny (nočná obloha s hviezdami a mesiacom, modrá denná obloha).

## 0.8.274 – 30. 12. 2026
[kód 7d130da](https://github.com/kalendar-sluzieb/rozpis/tree/7d130da)

- **Porovnania v hlavičke (admin):** tri lupy Rozpis vs Plán, Rozpis vs Dispo a Plán vs Dispo. Každá otvorí zoznam rozdielov, ťuknutie na deň naň skočí v rozpise.
- **Plávajúce tlačidlá:** po presunutí sa prichytia k bližšiemu okraju a navzájom sa neprekryjú. Hore a Dnes sú v jednej úzkej kapsule, Hore sa vysunie až po posunutí, Dnes je vidno vždy. V Nastaveniach sa dajú vypnúť zvlášť.
- **Voľná služba v mini kalendári:** svietiaca bodka v rohu dňa.
- **Vzhľad Dark** má vždy tmavé pozadie, výber pozadia je len pri vzhľade Glass.
- **Preč:** v Admin paneli voľba Porovnávať rozpis a riadok Porovnanie plánu s dispozíciami, v hlavičke počet rozdielov, pri dňoch značky „≠“ (nahradili ich lupy).
- **Preč:** nápis „voľná“ v rámiku v mini kalendári (nahradila ho bodka).
- **Preč:** široké samostatné tlačidlá Dnes a Hore (nahradila ich kapsula).

## 0.8.273 – 30. 12. 2026
[kód 28f0e12](https://github.com/kalendar-sluzieb/rozpis/tree/28f0e12)

- Pozadie sa dá vybrať zvlášť v Nastaveniach → Vzhľad, v ktoromkoľvek vzhľade: Dark, Ambient, Aurora, Underwater a Sunset, ktorý sa mení podľa hodiny. Kým si nič nevyberieš, ostáva pozadie ako doteraz.
- Vzhľady majú nové názvy a ikonky: Pôvodný je Dark, Sklenený je Glass.
- Mini časová os pri službách nabehne, až keď je deň naozaj vidno, aj pri posúvaní. Pri obnove údajov sa už nezačína odznova.
- Opravené: úplne hore ostával nad hlavičkou úzky pásik, cez ktorý presvitalo pozadie.
- **Preč:** ikonka špirály pri vzhľade Sklenený, nahradila ju tabuľka skla.

## 0.8.272 – 30. 12. 2026
[kód 8a2e512](https://github.com/kalendar-sluzieb/rozpis/tree/8a2e512)

- Šípky na predošlú a ďalšiu službu sú nad sebou v jednej úzkej kapsule.
- Všetky vysúvacie okná sa hneď otvoria tak vysoko, aby ukázali čo najviac, a potiahnutím dole sa rovno zatvoria.
- Tabuľka dispozícií je nižšia, bežný mesiac sa zmestí na displej celý.
- Dispozície: políčko Voľno je svetlejšie a má jemný lem, nevyplnené políčko je bez lemu.
- Dispozície v Sklenenom vzhľade sú čistejšie: bez tmavého pozadia pod menami, s oblejšími políčkami a jemne vyplneným dneškom.
- Nastavenia → Aplikácia: položka sa volá Pulzujúci info panel a po vypnutí panel jemne svieti, len nepulzuje.
- Opravené: pri presúvaní šípok sa okolo nich neukáže hranatý rám.
- **Preč:** medzistupeň výšky okien (zväčšenie potiahnutím hore alebo ťuknutím na rúčku).
- **Preč:** guma v tabuľke dispozícií, nahradila ju metlička.
- **Preč:** farebný obrys plávajúcich tlačidiel pri presúvaní, nahradila ho jemná žiara.

## 0.8.271 – 30. 12. 2026
[kód 7d9a78e](https://github.com/kalendar-sluzieb/rozpis/tree/7d9a78e)

- Pôvodný vzhľad má rovnaké animácie ako Sklenený: plynulá zmena mesiaca, pulzovanie označenej služby, jemné skákanie po službách a mäkká žiara.
- Predošlá a Ďalšia služba sú jedno malé tlačidlo so šípkami.
- Tlačidlo Dnes je zobrazené stále a ukazuje, ktorým smerom je dnešok.
- Plávajúce tlačidlá majú v Sklenenom vzhľade rovnaké sklo ako karty.
- Nastavenia → Plávajúce tlačidlá: Dnes, Hore aj Predošlá a ďalšia služba sa dajú skryť.
- Nastavenia → Aplikácia: svietenie najbližšej služby v zbalenej hlavičke sa dá vypnúť.
- Opravené: v kalendári šípky na predošlú a ďalšiu službu nezmiznú v mesiaci bez tvojich služieb.
- **Preč:** nápisy Predošlá a Ďalšia na plávajúcich tlačidlách.
- **Preč:** farebné rámiky a krúžky v animáciách Pôvodného vzhľadu a jeho výrazné trojité popnutie služby.

## 0.8.270 – 30. 12. 2026
[kód 730eab9](https://github.com/kalendar-sluzieb/rozpis/tree/730eab9)

Všetko sa týka Skleneného vzhľadu, Pôvodný ostáva bez zmeny.

- Pozadie sa ladí do farby najbližšej služby a na okrajoch jemne tmavne.
- Karty, dlaždice a okná majú na hornej hrane jemný odlesk skla.
- Pri zmene mesiaca starý mesiac plynule odíde nabok a nový príde hneď vedľa neho.
- Opravené: pri zmene mesiaca rozpis na chvíľu zmizol a blikol.

## 0.8.269 – 30. 12. 2026
[kód cd36c38](https://github.com/kalendar-sluzieb/rozpis/tree/cd36c38)

Všetko sa týka Skleneného vzhľadu, Pôvodný ostáva bez zmeny.

- Pozadie sa hýbe: farby sa prelievajú, neóny sa vlnia a pláva v nich veľké rozmazané logo. Podklad je takmer čierny a svietia len farby.
- Označená vlastná služba aj vybraný deň so službou v kalendári svietia a pulzujú rovnako ako stred zbalenej hlavičky.
- Pri skákaní po službách služba raz jemne popne a zažiari vo svojej farbe.
- Logo 24 má rovnaké farby ako text redakcie 24ky.
- Karty sú menej priehľadné, aby sa text dobre čítal.
- Opravené: karta dňa pri zasúvaní a vysúvaní 24ky už nemení odtieň.
- **Preč:** nehybné pozadie so škvrnami a kvapkami spreja.
- **Preč:** šrafovanie služieb, ktoré sa v daný deň nerobia, a dní bez služby v kalendári.
- **Preč:** farebné rámiky a krúžky v animáciách, namiesto nich je mäkká žiara.

## 0.8.268 – 29. 12. 2026
[kód fdb5b6f](https://github.com/kalendar-sluzieb/rozpis/tree/fdb5b6f)

- Sklenený vzhľad má farebnejšie pozadie s rozmazanými ťahmi spreja a je ostrejšie, bez viditeľných kociek.
- Sklenený vzhľad: vysúvacie okná sú priehľadné, vidno cez ne rozmazaný rozpis.
- Logo TV JOJ je v Nastaveniach aj dole, medzi zdrojmi údajov a verziou.
- **Preč:** špirála v logu 24 pri redakcii 24ky, ostalo len 24 s červeným pásikom.
- **Preč:** vlastné pozadie so špirálou vo vysúvacích oknách Skleneného vzhľadu.

## 0.8.267 – 29. 12. 2026
[kód ec8ca53](https://github.com/kalendar-sluzieb/rozpis/tree/ec8ca53)

- Nastavenia → Vzhľad: na výber je Pôvodný a nový Sklenený, s veľkou fialovou špirálou na pozadí a priesvitnými kartami. Každý si vyberá sám, predvolený ostáva Pôvodný.
- Appka je plynulejšia: posúvanie zoznamu je hladšie a v pokoji takmer nezaťažuje telefón.
- Admin panel: pri Porovnaní plánu s dispozíciami pribudol krátky popis, na čo slúži.
- Opravené: na najužších displejoch sa v hlavičke prekrývali čísla vyplnených a voľných služieb.

## 0.8.266 – 29. 12. 2026
[kód d8a6253](https://github.com/kalendar-sluzieb/rozpis/tree/d8a6253)

- Redakcia 24ky sa zasúva a vysúva ťuknutím kdekoľvek na jej časť karty, nielen na logo 24.
- Opravené: editori 24ky sú vždy na novom riadku, aj keď v daný deň nie je booker.

## 0.8.265 – 29. 12. 2026
[kód 781378c](https://github.com/kalendar-sluzieb/rozpis/tree/781378c)

- Karta otvorená z Nastavení sa po zavretí vráti do Nastavení na to isté miesto, nie na úvodnú obrazovku.
- Opravené: Nastavenia sa niekedy otvorili bez vysunutia zospodu.

## 0.8.264 – 29. 12. 2026
[kód e211aed](https://github.com/kalendar-sluzieb/rozpis/tree/e211aed)

- Ťuknutie na logo 24 pri ktoromkoľvek dni zasunie alebo vysunie redakciu 24ky vo všetkých dňoch naraz, aj na karte dňa pod kalendárom. Appka si to na danom zariadení pamätá.
- Opravené: svetielko na čiare vlastných služieb zbytočne brzdilo celú appku.

## 0.8.263 – 29. 12. 2026
[kód db2aaae](https://github.com/kalendar-sluzieb/rozpis/tree/db2aaae)

- Červená špirála pred názvom mesiaca v hlavičke, celé logo TV JOJ hore v Nastaveniach a na zdieľanom obrázku, logo 24 pri redakcii 24ky.
- Ikona appky má v rohu malú červenú špirálu. Na ploche sa môže zmeniť až po čase alebo po novom pridaní appky.
- Počet voľných služieb v hlavičke je biely.
- Admin panel: nové „Porovnanie plánu s dispozíciami" ukáže rozdiely jedným ťuknutím, aj keď je porovnávanie vypnuté.
- V každom okne rozdielov sa mesiace prepínajú potiahnutím aj šípkami, názvy stĺpcov sú hore a ťuknutie na deň v zozname z hlavičky funguje aj v inom mesiaci.
- Okná rozdielov majú nové názvy: „Plán vs rozpis", „Rozpis vs dispozície" a „Plán vs dispozície".
- Porovnávanie sa zapína položkami „Zapnúť porovnávanie s plánom" a „Zapnúť porovnávanie s dispozíciami".
- Lupa v hlavičke je väčšia a má popis „zoznam".
- Opravené: po zapnutí porovnávania lupa občas ostala schovaná.
- **Preč:** žltá farba porovnania s plánom, nahradila ju fialová.
- **Preč:** fialová farba počtu voľných služieb.
- **Preč:** farebné pásiky na ľavom okraji zdieľaného obrázka.

## 0.8.262 – 29. 12. 2026
[kód fa8c2de](https://github.com/kalendar-sluzieb/rozpis/tree/fa8c2de)

- Služby, víkendy a karta dňa pod mini kalendárom sú bez farebného pásika na ľavom okraji.
- Dnešný deň nemá rámček okolo celej karty. „Dnes" je štítok v štýle názvu dňa a svieti a pulzuje spolu s kalendárikom.
- Víkendy a sviatky majú fialový kalendárik.
- Opravené: dlhší názov sviatku pod mini kalendárom sa na úzkom displeji zmestí.
- **Preč:** farebný pásik na ľavom okraji služieb, víkendových kariet a karty pod mini kalendárom.
- **Preč:** fialový rámček okolo karty dnešného dňa.
- **Preč:** bodka pri nápise „Dnes".

## 0.8.261 – 29. 12. 2026
[kód d6fb776](https://github.com/kalendar-sluzieb/rozpis/tree/d6fb776)

- Po odhlásení sa zo zariadenia vymažú aj uložené kontakty.

## 0.8.260 – 29. 12. 2026
[kód 85220ac](https://github.com/kalendar-sluzieb/rozpis/tree/85220ac)

- Nastavenia majú jednotný vzhľad: každá položka je rovnaká dlaždica s ikonkou, šípka znamená, že sa otvorí ďalšie okno.
- Rovnaký vzhľad má aj výber zdroja dokumentu.
- Prihlásenie: v strede kruhu s menami je logo.
- **Preč:** pôvodný vzhľad Nastavení.
- **Preč:** ikonka postavy v strede kruhu s menami.

## 0.8.259 – 29. 12. 2026
[kód 5af04d1](https://github.com/kalendar-sluzieb/rozpis/tree/5af04d1)

- Pri každej službe sú malé hodinky, ručičky ukazujú jej začiatok.
- 24R sa všade píše bez #1 a #2, aj v exporte do kalendára.
- Porovnanie s plánom: prehodené mená medzi dvoma 24R sa už neukazujú ako rozdiel.
- Opravené: riadok s vlastnou službou bol zbytočne vyšší ako ostatné.
- **Preč:** čísla #1 a #2 pri 24R.

## 0.8.258 – 29. 12. 2026
[kód af35288](https://github.com/kalendar-sluzieb/rozpis/tree/af35288)

- Mini kalendár: po prepnutí je v aktuálnom mesiaci vždy vybraný dnešný deň.
- Detail mesiaca: medzi mesiacmi sa dá prechádzať potiahnutím prsta alebo šípkami.
- Nová obrazovka pre mesiac, ktorý ešte nemá rozpis, nenašiel sa alebo sa nepodarilo načítať. Rovnaká je v rozpise aj v detaile mesiaca.
- Admin panel: Detail mesiaca a Zdroj dokumentu majú rovnaké tlačidlá ako zvyšok nastavení a hneď vidno, ktorý zdroj sa číta.
- **Preč:** pôvodná hláška pre mesiac bez rozpisu.

## 0.8.257 – 29. 12. 2026
[kód 41ba1de](https://github.com/kalendar-sluzieb/rozpis/tree/41ba1de)

- Nastavenia: voľba porovnávania rozpisu má rovnaký vzhľad ako tlačidlá exportu.
- **Preč:** pôvodný vzhľad voľby porovnávania.

## 0.8.256 – 29. 12. 2026
[kód 857ae48](https://github.com/kalendar-sluzieb/rozpis/tree/857ae48)

- Admin panel: rozpis sa dá porovnávať s plánom alebo s dispozíciami, prípadne porovnávanie vypnúť. Aktívne je vždy len jedno.
- Porovnanie s dispozíciami ukáže služby v dňoch, keď človek chcel voľno, nič nezadal alebo zadal inú službu. Má azúrovú farbu, plán zostáva žltý.
- Oprava: porovnanie s plánom sa nezacyklí, keď plánovacia tabuľka nie je odomknutá.
- **Preč:** samostatný prepínač „Porovnávať s plánom".

## 0.8.255 – 29. 12. 2026
[kód 55b40b8](https://github.com/kalendar-sluzieb/rozpis/tree/55b40b8)

- Hlavička pred dnešnou službou odpočítava, za koľko začína, namiesto textu „Pracuješ dnes“.
- Tabuľka dispozícií: guma v ľavom hornom rohu zruší zvýraznený stĺpec aj riadok.
- **Preč:** text „Pracuješ dnes" v hlavičke.

## 0.8.254 – 29. 12. 2026
[kód 453a020](https://github.com/kalendar-sluzieb/rozpis/tree/453a020)

- Okná s dlhším obsahom sa dajú potiahnutím hore zväčšiť takmer na celý displej. Potiahnutie dole ich zmenší a potom zavrie, ťuknutie na čiarku hore veľkosť prepína.

## 0.8.253 – 29. 12. 2026
[kód bc0cfec](https://github.com/kalendar-sluzieb/rozpis/tree/bc0cfec)

- Živá služba: keď práve robíš, hlavička ukazuje zostávajúci čas a priebeh. Po skončení sa plynule zmení na ďalšiu službu.
- Každé okno sa dá zavrieť potiahnutím prsta dole.
- Guličky dispozícií priletia pri otvorení karty k menám a po zavretí sa vrátia.
- Prepnutie kalendár a zoznam drží ten istý deň, políčko sa roztiahne na kartu dňa a naopak.
- Po prihlásení kruh odletí do hlavičky a rozsvietia sa tvoje služby.
- Tabuľka dispozícií: ťuknutie na meno zvýrazní stĺpec, na políčko stĺpec aj riadok, na deň otvorí jeho kartu.

## 0.8.252 – 29. 12. 2026
[kód 44d4fb6](https://github.com/kalendar-sluzieb/rozpis/tree/44d4fb6)

- Nové prihlasovanie: po ťuknutí na meno sa v tom istom okne plynule otvorí zadanie PIN-u a správny PIN potvrdí zelená fajka.
- Koleso mien sa pomaly otáča, farby idú dookola ako dúha a mená sa prispôsobia veľkosti displeja.
- Kratší text pri výbere mena.
- Oprava: odkaz Obnoviť pôvodný PIN sa ukáže len tomu, kto si PIN na danom zariadení zmenil.
- **Preč:** pôvodný výber mena a samostatné okno na PIN.

## 0.8.251 – 28. 12. 2026
[kód 0a45e86](https://github.com/kalendar-sluzieb/rozpis/tree/0a45e86)

- Tabuľka dispozícií má dole riadok Služby so súčtom zadaných služieb pre každého človeka.
- Oprava: dve služby zadané v jednom políčku sa zobrazia správne. Políčko aj gulička sa rozdelia na dve farby a v karte dňa je človek pri oboch službách.
- Nastavenia: Zobraziť dispozície je tlačidlo v rovnakom štýle ako export.

## 0.8.250 – 28. 12. 2026
[kód 1f68336](https://github.com/kalendar-sluzieb/rozpis/tree/1f68336)

- Nové: ťuknutím na počet služieb, krátkych, víkendov alebo služieb na 24ke v hlavičke rozpis skáče po týchto službách v zobrazenom mesiaci, od prvej po poslednú a znova dokola.
- V mini kalendári sa namiesto skoku vyberie daný deň.

## 0.8.249 – 28. 12. 2026
[kód 3047e75](https://github.com/kalendar-sluzieb/rozpis/tree/3047e75)

- Nové: tabuľka dispozícií na celý mesiac v rovnakom rozložení ako pôvodný hárok. Je v Nastaveniach v sekcii Rozpis pre všetkých prihlásených, mesiace sa prepínajú šípkami alebo potiahnutím prsta.
- Z karty dispozícií dňa zmizla veta o farbách v starších mesiacoch.
- **Preč:** veta o farbách v karte dispozícií.

## 0.8.248 – 28. 12. 2026
[kód c332905](https://github.com/kalendar-sluzieb/rozpis/tree/c332905)

- Mini kalendár: po ťuknutí zapulzuje len vybraný deň, ostatné dni sa už nevykresľujú odznova.
- Mini kalendár: „Zobraziť v rozpise" je ikona v riadku služby vedľa pridania do kalendára, veľké tlačidlo zmizlo.
- **Preč:** veľké tlačidlo „Zobraziť v rozpise" pod mini kalendárom.

## 0.8.247 – 28. 12. 2026
[kód ce24ca8](https://github.com/kalendar-sluzieb/rozpis/tree/ce24ca8)

- Appka prehliadaču oznamuje, že je už tmavá, aby jej neprefarboval vzhľad (Samsung Internet).
- Pribudol tento prehľad zmien.

## 0.8.246 – 28. 12. 2026
[kód 59989e1](https://github.com/kalendar-sluzieb/rozpis/tree/59989e1)

- Nové: po ťuknutí na guličky pri dni sa otvorí karta dispozícií, teda kto môže akú službu, kto chce voľno a kto nič nezadal. Farby konkrétnych služieb fungujú od januára 2027.
- Oprava: guličky ukazujú všetky farby z hárka, časť sa predtým pri čítaní strácala.

## 0.8.245 – 28. 12. 2026
[kód e521bdc](https://github.com/kalendar-sluzieb/rozpis/tree/e521bdc)

- Nové: prepínač Animácie v nastaveniach.
- Nastavenia: sekcia Aplikácia s novým poradím, Zdroje údajov samostatne a „Obnoviť všetko" ako prvý riadok.

## 0.8.244 – 28. 12. 2026
[kód 0485b60](https://github.com/kalendar-sluzieb/rozpis/tree/0485b60)

- Každý zdroj údajov sa dá obnoviť samostatne.
- Nové poradie sekcií v nastaveniach.
- 24ka sa pri chybe skúsi načítať znova.
- Pri pláne sa ukáže dôvod, keď sa nenačíta.

## Do 0.8.243 – 27. a 28. 12. 2026
[kód 8331a07](https://github.com/kalendar-sluzieb/rozpis/tree/8331a07)

Zmeny po presune na GitHub, ešte bez zvyšovania čísla verzie:
- Porovnávanie s plánom a skok po rozdieloch (admin).
- Automatická aktualizácia appky a zoznamu hárkov.
- 24ka aj bez prihlásenia.
- Po otvorení vždy dnešný deň, hláška pre mesiac, ktorý ešte neexistuje.
- Prehľadnejší export, zdieľanie ako text rovno kopíruje.
- Návod na pridanie na plochu podľa prehliadača.
- Animácie, tmavšie karty, dlhé mená bez troch bodiek.
- **Preč:** prehľad zmien v Nastaveniach (naposledy v kóde `54c2a58`).
- **Preč:** žltý pruh pri rozdieloch oproti plánu (naposledy v kóde `2c5128b`).
