# Země koruny — České země v bitvách

Mobilní 3D strategie z českých dějin od husitských válek do roku 1945. **Verze 0.9.6.**

[Spustit hru](https://jakubstrelec12-debug.github.io/zeme-koruny/)

## Strategická bitva — Předpolí Vyšehradu (0.9.6)

V menu otevři **Strategická bitva**. Jde o samostatné fiktivní cvičení na historickém pozadí roku 1420, s úvodem a podklady z kroniky Vyšehradu. Nevydává ekonomiku, rozestavení ani alternativní výsledky za rekonstrukci skutečné bitvy. Původních 12 historických misí, volné obléhání a průvodce zůstávají dostupné.

Začínáš se 240 zásobami, dvěma sudličníky a kušníky. Bez držení zdrojů žádné zásoby automaticky nepřibývají. Každý bod musíš skutečně obsadit 9 s; první vlastní zajištění dá jednou 25 zásob. Příjem zastaví napadení bodu, jeho ztráta nebo nepřítel do 5,5 m od průchozí zásobovací cesty do tábora. Dokončené vlastní brány cestu zachovávají. Přerušované trasy na mapě jsou zelené při zásobování a červené při blokádě.

| Bod | Příjem | Podmínka |
| --- | ---: | --- |
| A — vesnice a potraviny | 1,20 zásoby/s | Vlastní nenapadený bod a volná cesta |
| B — les a stavební zásoby | 0,80 zásoby/s | Navíc potřebuje dokončený sklad |
| C — obchodní cesta | 1,50 zásoby/s | Vlastní nenapadený bod a volná cesta |

Sklad sám další zásoby nevytváří. V této bitvě se posily vždy cvičí v kasárnách, nelze je okamžitě povolat do týlu.

| Tábor | Armáda včetně výcviku | Kapacita zásob | Rozvoj |
| --- | ---: | ---: | --- |
| I | 4 oddíly | 260 | Počáteční stav; sudličníci a kušníci |
| II | 7 oddílů | 450 | 120 zásob, 20 s; sklad a 1 zásobovaný vlastní bod; odemkne píšťalníky |
| III | 10 oddílů | 650 | 180 zásob, 25 s; sklad, kasárna a 2 zásobované vlastní body; odemkne jízdu |

Rozvoj se pozastaví při nepříteli do 12 m od tábora. Výcvik stojí 50 zásob za sudličníky, 60 za kušníky, 80 za píšťalníky a 105 za jízdu. Základní časy jsou 18 / 20 / 24 / 28 s, tábor II je zkrátí na 90 % a III na 80 % (zaokrouhleno nahoru). Fronta kasáren má tři místa; platí společný limit armády. Již zahájený výcvik si ponechá svůj zaplacený čas.

**Role:** sudličníci na pozici chrání blízké střelce před pěchotou a čelí jízdě. Jízda má vyšší účinek proti střelcům a do boku protivníka, který bojuje s jiným cílem. Píšťalníci mají bonus proti jízdě. Výhody doplňují původní terén, morálku, kryt a formace; nejsou automatickou výhrou podle typu oddílu.

**Soupeř:** první útok přijde za 90 s (lze ho spustit dříve), další v odstupu 75 s. Patnáct sekund předem průzkum oznámí zvolený směr. Soupeř vyhodnotí slabší bok, zastoupení pěchoty/střelců a opevnění. Součástí útoku může být výpad na zásobování, jednotky mohou přebírat body a ničit sklady. Má celkem 18 útočných oddílů ve čtyřech útocích plus počáteční stráže. Pokud na bojišti zůstává příliš mnoho útočníků, další útok se odloží.

**Tři výhry:** odrazit všechny čtyři útoky při zachování vlastního tábora; po zahájení bitvy s táborem II držet nepřátelský tábor dvěma bojeschopnými oddíly 20 s; nebo za stejných podmínek kontrolovat cestu C a držet nepřátelský sklad jedním oddílem 35 s. Zásobovací výpad vyžaduje méně vojáků u skladu než přímé dobytí tábora, ale současně musíš udržet cestu C. Blízký nepřítel obsazování zablokuje, nedržený postup klesá. Výběr plánu v **Tábor a plán** nastaví pokyny a označený cíl; ostatní cesty nezamyká. Ztráta vlastního tábora znamená porážku.

## Jednodušší ovládání na mobilu (0.9.5)

- Krátké klepnutí vybírá oddíl nebo zadává rozkaz. Tažení jedním prstem posouvá mapu, dva prsty mění přiblížení. Po přiblížení ani po tažení se nesmí vydat nechtěný rozkaz. Tlačítko **Vojsko** vrací pohled k armádě.
- Spodní panel nabízí **Přesun, Útok, Držet, Ústup**. Další taktika, odpočinek, ošetření, formace a polní kryt jsou pod **••• u názvu oddílu**. Hlavní volby jsou **Armáda, Stavět, Nabídka**. Posily, kronika, malá mapa a pauza jsou v Nabídce.
- **Stavět** otevře malý panel nad mapou a zastaví čas. Vyber typ, klepni na místo (u zdi na začátek a konec) a potvrď **✓ Postavit**. Půdorys i průhledný objem ukazují plán. Cena se strhne až při potvrzení. Hra sama vybere volný bojeschopný oddíl bez aktivního přesunu, mimo blízkého nepřítele. Pokud takový oddíl není, řekne proč. Křížek plán zahodí bez útraty.
- Klepnutí na budovu otevře její vlastní panel. V kasárnách se cvičí přímo třemi tlačítky a fronta má zbývající čas. **Opravit** pošle volný oddíl k právě zvolené stavbě; 25 zásob se strhne při zahájení práce. Nový rozkaz cestu k opravě zruší. Další možnosti umožní zrušit výcvik či potvrdit rozebrání stavby.
- V menu je **Naučit se ovládání**: bezpečný průvodce na volném bojišti bez automatických útoků. Hráč vybere oddíl, zadá přesun a skutečně dokončí první opevnění. Průvodce lze kdykoli zavřít.

Mobilní rozhraní se zapíná na dotykových zařízeních a v oknech užších než 900 px. Široká obrazovka s myší zachovává původní ovládání. Testováno skutečným během herních pravidel a dotykovými pointer událostmi při rozměrech 393×852 a 852×393; fyzický iPhone a Safari tím ověřené nejsou.

## Opevnění a vlastní základna (0.9.4)

V menu vyber období prostřednictvím historické mise a spusť **Budování pevnosti**. Jde o výslovně fiktivní cvičné bojiště: 650 počátečních zásob, příjem 0,65/s a kapacita 1200. Příprava ani přestávka mezi útoky nemá časový limit; všech pět útoků spouští hráč tlačítkem ve Stavbách. Historické mise lze dál hrát původním způsobem a stavby jsou dostupné i v nich.

Ve hře otevři **Stavby**. Vybraný oddíl automaticky dojde na okraj staveniště a staví. Hradbu vyznač dvěma klepnutími, ostatní stavbu jedním; náhled půdorysu a celkovou cenu vždy potvrdíš. Hradby jsou souvislé, bez skrytých mezer mezi úseky. Bránami mohou procházet vlastní oddíly, protivník je musí obejít nebo zničit. Natočení brány a budov lze změnit před umístěním.

| Stavba | Zásoby | Čas | Odolnost | Funkce |
| --- | ---: | ---: | ---: | --- |
| Palisáda / polní val | 18 / 4 m | 6 s | 260 | Souvislé úseky, až 24 m na jeden plán |
| Kamenná hradba / zpevněný val | 36 / 4 m | 12 s | 480 | Odolnější linie |
| Brána | 55 | 15 s | 380 | Průchod pro vlastní armádu |
| Strážní věž / bunkr v roce 1945 | 85 | 22 s | 330 | Automatická obranná palba |
| Kasárna | 110 | 24 s | 450 | Oddíl za 65 zásob / 20 s, fronta 3, armáda do 10 oddílů |
| Sklad | 75 | 18 s | 320 | +0,25 zásoby/s, ošetření a munice do 7 m; v historických misích +100 ke kapacitě |

Limit je 40 nových staveb/úseků, z toho nejvýše dvě kasárna a dva sklady. Útok či nový rozkaz přeruší práci: rozestavěný zbytek zmizí a vrátí 60 % dosud nevyužitých zásob. Dokončené části zůstanou. Rozebráním dokončené stavby získáš 25 % ceny. Oprava rozkazem oddílu do 7 m stojí 25 zásob a 8 s. Kasárna a sklady nepracují, pokud je nepřítel blíže než 12 m. Po rozkazu k ústupu se výcvik zruší. Zničení kasáren ztratí jejich frontu. Obranné věže mají vlastní výdrž a po zničení přestanou střílet; nepřítel se pokouší prolomit zablokovanou cestu.

Výhry z volného obléhání neodemykají ani nepřepisují historickou kampaň.

## Dvanáct hratelných misí

| Mise | Datum | Hlavní herní cíl |
| --- | --- | --- |
| Sudoměř | 25. 3. 1420 | Obrana vozového tábora mezi rybníkem a podmáčeným dnem |
| Mladá Vožice | 5. 4. 1420 | Prolomení plaňkové brány a obsazení dvou míst se zásobami |
| Vítkov | 14. 7. 1420 | Obrana dvou srubů a vyčkání na pomoc Pražanů |
| Vyšehrad | 1. 11. 1420 | Obrana obléhací linie proti čelnímu a bočnímu útoku |
| Kutná Hora | 21.–22. 12. 1421 | Průlom z obklíčení a vyvedení nejméně tří oddílů |
| Malešov | 7. 6. 1424 | Obrana výšiny, protiútok a obsazení protějšího návrší |
| Bílá hora | 8. 11. 1620 | Obrana do rozkazu k ústupu a záchrana tří oddílů |
| Chlum | 3. 7. 1866 | Puškový boj zadního voje a vyvedení tří oddílů |
| Pražské povstání | 5.–9. 5. 1945 | Barikáda, severní zásoby, jižní průchod a zajištění křižovatky |
| Obrana Brna | 15. 8. 1645 | Prachárna, jižní průlom a obrana brány |
| Trutnov | 27. 6. 1866 | Postup přes předpolí a svah k výšině |
| Boj o rozhlas | 5. 5. 1945 | Střelivo, boční přístup a zajištění prostoru před rozhlasem |

Každá mise začíná historickým úvodem. Kronika uvádí velitele, protivníka, zdroje a odlišuje doložené události od herní interpretace. Výhry se ukládají lokálně; všechny mise lze hrát bez odemykání.

## Ovládání

- Klepnutí na vlastní oddíl nebo kartu dole: výběr.
- Klepnutí na zem: přesun. Na nepřítele: útok.
- Klepnutí na bránu v Mladé Vožici: útok na opevnění.
- Dva prsty: posun a přiblížení mapy. Jedním prstem pouze se zapnutou ručkou; na počítači pravým tlačítkem. +/− mění přiblížení.
- Držet pozici: obrana bez přesunu. Ústup: návrat k zálohám.
- Zálohy: 80 zásob za oddíl; nejvýše sedm živých vlastních oddílů.
- Ikona kroniky nahoře: historický úvod. Pauza zastaví průběh bitvy.

## Verze 0.4 — tažení a manévry

- Původní mise mají konkrétní fáze: přípravu, průzkum či první střet, tlak na obranu, obchvat a rozhodnutí. Postup mezi fázemi reaguje na kontakt, ztráty, stav obrany nebo splnění úkolu. Časové meze brání zablokování scénáře; nejde o přesné historické časování.
- Protivník plánuje oddíly společně. Střelci se drží za pěchotou, pod blízkým tlakem ustupují a při neúčinné palbě hledají jiný úhel. Jízda hledá bok a oslabené střelce, zohledňuje zapřené sudličníky, bahno a průchodnost. Rozhodování se obnovuje s odstupem, ne každý snímek. Vzdálené jednotky postupují k cíli; výběr bojových cílů má omezený dohled.
- Sudoměř má pojmenované vodní plochy a bahnité dno. Vítkov má neprůchodný strmý úsek, vinice a schematický přístup k Praze. U Vyšehradu jsou obléhací prostředky a různě ohrožené části linie. Malešov má pole a závěrečný protiútok.
- Mladá Vožice vyžaduje skutečné prolomení brány (klepni na dřevěná vrata), potom obsazení obou míst se zásobami po osmi sekundách. Zničená brána přestane blokovat pohyb a krytí. Hrad není cílem.
- Kutná Hora je zimní průlom: přiveď nejméně tři vlastní oddíly do cílové oblasti směrem ke Kolínu. Vítězství nevyžaduje zničení celého protivníkova vojska.
- V pauze je deník průběhu bitvy. Seznam šesti misí se na mobilu posouvá. Opraveny i karty oddílů po restartu nebo přechodu mezi misemi se stejným počtem jednotek.

## Verze 0.3 — živé bojiště

- Bojiště: hustší trsy trávy, keře, listí ve větru, členité břehy, naplavené dřevo, vyšlapaná půda, stany, bedny, sudy, pytle, dříví a ohniště. Sdílené detaily ve všech misích.
- Vojáci: animované údery a střelba, nabíjení, reakce na zásahy, chůze a koňský krok, přizpůsobení jednotlivých figur svahu. Padlé figury zůstávají na bojišti v omezeném poolu (nejvýše 48 za každou stranu).
- Taktika: tlačítkem měnitelný šik, řada a kolona; skutečné rozestavení figur. Krytí za vozy, sruby a valy se počítá podle dráhy útoku. Zapření sudličníci čelí nájezdu, jízda získává sílu po rozjezdu a ztrácí ji v bahně. Morálka klesá po zásazích a ztrátách v okolí. Vlastní prchající oddíly se za frontou obnovují, nepřátelské opouštějí pole. Navigace obchází vozy, budovy a vodu.
- Zvuk: původní procedurální vítr, kroky, bahno, kopyta, kuše, píšťaly, bojové údery, signály a okolní příroda. Zapnutí v kampani nebo v pauze; volba se pamatuje. České povely používají český hlas zařízení, je-li dostupný, jinak zazní signál. Pauza a opuštění bitvy zvuk ztlumí.

## Grafika a boj

Vlastní 3D terén pro každou misi, průchozí bláto a neprůchozí voda, sruby a valy, vozy s koly a pavézami, průsvitné listí, procedurální povrchy, sluneční stíny, vlající praporce a kouř. Modely bojovníků mají oděv, boty, přilby či kápě, sudlice, štíty, kuše a píšťaly. Jízda má vlastní modely koní. Statické prostředí a části oddílů používají instancování.

Bláto a stoupání zpomalují pohyb. Obrana vlastního postavení a výšková výhoda zvyšují sílu obránců; sudličníci mají výhodu proti jízdě. Každá mise používá vlastní skladbu a směry útoků. Na Vítkově přicházejí řízené posily; u Malešova je pro vítězství nutné obsazení cíle.

## Lokální spuštění

```sh
python3 -m http.server 8080
```

Potom otevři http://localhost:8080. Není třeba sestavení, účet ani API klíč. Pro iPhone používej webovou adresu v Safari. GitHub Pages: branch `main`, složka `/(root)`.

## Historické podklady a omezení

Viz [HISTORIE.md](HISTORIE.md) a zdroje v herní kronice. Mapy jsou schematické, nikoliv geodetické rekonstrukce. Počty jednotek, časování, zásoby a cíle představují herní zpracování. Hra netvrdí, že přesně zachycuje rozmístění vojáků nebo vzhled každé stavby. Grafika ještě nedosahuje detailů původního realistického konceptu. Rozehranou misi zatím nelze uložit; budování základny je dostupné od verze 0.9.4.

## Ověření

Ověřeno vytvoření všech dvanácti 3D scén a skutečné vykreslení přes WebGL2/EGL. Funkční testy kontrolují historické úvody, pozastavení, výběr oddílů, rozkazy, zálohy, podmáčený terén a obcházení vody, pomoc na Vítkově, obsazení cíle u Malešova, boj, porážku, opakování a zaznamenávání vítězství. Testy navíc ověřují průchod kolem překážek, účinek krytí, formace, nájezd proti zapřeným sudličníkům, útěk a obnovení morálky a vyčištění padlých po restartu. Zvuk je ověřen offline vykreslením Web Audio včetně ztlumení, konečných vzorků a špiček bez ořezu. Nové kontroly pokrývají kontakt jako spouštěč fáze, bránu jako skutečnou podmínku postupu, AI druhého sledu a obchvatu, prolomení a změnu kolize brány, obsazení dvou míst a úspěšný průlom při přeživších nepřátelích. Nativní kontrolní render neověřuje rychlost na fyzickém iPhonu ani skutečné vícedotykové ovládání zařízení.

Čisté testy herních pravidel:

```sh
node tests/tactics.mjs
node tests/operations.mjs
node tests/eras.mjs
node tests/field-orders.mjs
node tests/navigation.mjs
node tests/battle-input.mjs
node tests/mobile-controls.mjs
node tests/strategy-battle.mjs
node tests/fortifications.mjs
```

## Licence

Three.js 0.170.0 je přibalen lokálně pod MIT licencí, viz `vendor/THREE-LICENSE.txt`. Modely, textury a textové shrnutí jsou vytvořené pro tento projekt; historické texty jsou vlastní parafráze uvedených podkladů.

## Nové epochy ve verzi 0.5

Menu rozděluje mise do čtyř období. Pikenýři, mušketýři a arkebuzíři roku 1620 mají vlastní modely zbraní; roku 1866 je nahrazují pěšáci s puškami, rakouskými bílými kabáty a pruskými tmavými uniformami. Roku 1945 bojují povstalci v civilním oblečení proti pěchotě v polních uniformách. Domy, zídky a městské barikády mají fyzický vliv na pohyb a kryt. Jde o schematickou dobovou stylizaci, ne o přesné uniformologické zpracování.

Bílá hora a Chlum používají obranu s následným ústupem. Únik před rozkazem se nezapočítává. Po jeho vydání se zpřístupní cílová oblast a skončí možnost povolat nové posily. Záchrana tří oddílů je místní úspěch, historická porážka celé armády zůstává uvedena ve výsledku. Stávající splněné mise v úložišti prohlížeče zůstávají zachovány.

## Verze 0.6 — aktivní polní úkoly

- Praha vyžaduje tři povinné přesuny a závěrečnou obranu dvěma oddíly. Najmutí jediného střeleckého oddílu bez rozkazů již nevede k vítězství. Čas nedokáže přeskočit nesplněný úkol.
- Brno 1645, Trutnov 1866 a Boj o rozhlas mají vlastní mapové prvky, historické úvody a tři úkoly. Sudoměř, Vítkov, Vyšehrad a Malešov rozšiřují původní obranu o polní úkol s odměnou.
- V roce 1945 mají vlastní oddíly omezený počet salv (STŘ). Zadní zásobovací místo obnovuje munici, pokud u něj není bezprostřední nepřítel; zajištění střeliva obnoví zásoby bojujících skupin. Nepřátelská munice se samostatně nepočítá.
- Budovy a vozidla blokují střelbu. Nízké zdi a vozy poskytují kryt. Nájezdové oddíly mohou postupovat k cíli mimo hlavní frontu a vybrané fáze mají omezené posily. Finální úsek se drží 20 sekund dvěma oddíly; není třeba pronásledovat zbylé vzdálené hlídky přes celou mapu.
- Nové fasády, zasklená okna, římsy, taškové střechy, svody, částečně zničený blok, dekorativní nákladní auta, zásobovací bedny a improvizované barikády. Vozidla nejsou ovladatelnými bojovými jednotkami. Grafika zůstává stylizovanou procedurální 3D scénou.
- Hledání cesty kontroluje i spojení skutečné pozice s navigační sítí a průchodnost každého sousedního úseku, aby nevedlo oddíly přes úzkou zeď.

Ověření 0.6: všech 12 scén, dostupnost každého polního cíle, nativní kontrolní rendery pěti map, zákaz střelby skrz dům, doplňování střeliva, neopakovatelné odměny, podmínka dvou oddílů, termíny a zablokované přeskočení úkolu. Čtyři hlavní scénáře prošly automatizovaným hraním se skutečným pohybem, nepřátelskou palbou, posilami a zásobováním bez nezranitelnosti. Regrese výslovně ověřuje, že nečinná Praha s přivolanými střelci nezvítězí. Fyzický iPhone a skutečná vícedotyková gesta nejsou tímto testem ověřeny.

## Verze 0.7 — nový vizuál historické RTS

[Skutečné porovnání grafiky 0.6/0.7](https://jakubstrelec12-debug.github.io/zeme-koruny/grafika.html)

Základní barevné plochy nahradilo sedm sad lokálních fotografovaných materiálů s normálovými mapami. Povrchy jsou mapované podle světových souřadnic, aby se textura nenatahovala přes jednotlivé stavební bloky. Terén kombinuje trávu, hlínu a půdu; cesty mají měkké okraje. Lesy mají objemové, nepravidelné koruny, keře, výraznější siluety a kontaktní stíny. Scéna používá přehlednější RTS kameru, HDR vykreslení, prostorové kontaktní ztmavení a sjednocené barevné podání. Řídicí panely nově připomínají pergamen a bronz. Voda má fyzikální materiál a rákosové břehy.

Počáteční načtení zahrnuje přibližně 2 MB materiálů, které se následně znovu používají ve všech misích. Původ a licence: [ASSETS.md](ASSETS.md). Načítání obrázků má tři pokusy; materiály se načtou před první scénou. Varianta renderovacího cíle respektuje podporu plovoucích formátů GPU. Počet volání a trojúhelníků v diagnostice zahrnuje hlavní scénu, nikoli pouze závěrečný celoobrazovkový průchod.

Ověření: všech dvanáct 3D scén s fotografovanými materiály, všechny polní cíle a původní testy mechanik. Čtyři hlavní operace nadále prošly aktivním dohráním pod palbou. Nativní rendery kontrolují skutečné shadery, fototextury a výstupní obraz; rychlost na fyzickém iPhonu jimi ověřena není.

## Verze 0.9.3 — aktivní taktika, obrana a zásobování

Tlačítko **Rozkazy** otevírá během bitvy přehled možností vybraného oddílu. Plánování bitvu pozastaví. Původní rozkazy přesunu, držení, formací, ústupu a posil zůstávají dostupné. Výtvarné podklady a podoba existujících map zůstávají z verze 0.9.2; nové herní objekty používají stejné schválené atlasy.

- **Zteč** u pěchoty na blízko: 8 s, pohyb ×1,35, útok ×1,3, utržené zásahy ×1,18. Stojí 35 výdrže, obnova 26 s. Vyžaduje nepřítele do 18 m a průchozí cestu.
- **Soustředěná salva** u střelců: příští salva do 8 s má útok ×1,6 a větší morální otřes. V roce 1945 spotřebuje dvě běžné salvy munice. Stejná cena a obnova jako zteč; nepřeskakuje nabíjení.
- **Semknout obranu** u pěchoty: 12 s, při stání utržené zásahy ×0,62, vlastní útok ×0,8 a pohyb ×0,65. Stojí 25 výdrže, obnova 30 s.
- **Krycí palba** u střelců: 9 s, zásahy ×0,65, ale s větším morálním otřesem. Zasaženého protivníka na 3 s zpomalí na 72 % rychlosti a sníží jeho útok na 85 %. Cena 25 výdrže, obnova 30 s.
- **Přeskupení**: 10 zásob a 6 s práce mimo nepřítele, obnoví 40 morálky a 55 výdrže.
- **Ošetření a doplnění**: 35 zásob a 10 s v týlu nebo u vlastního nenapadeného skladiště, obnoví 30 % maximálního stavu, 25 morálky, 35 výdrže a munici.
- **Polní kryt / barikáda**: 50 zásob a 12 s práce, umístění do 8 m od oddílu. Dvě chráněná křídla a průchozí střed; nejvýše tři aktivní nebo rozestavěné kryty. Střelce je nutné postavit za křídlo, otevřený průchod nekryje. Kryt má 200 výdrže a protivník ho může ostřelovat a zničit. Oprava stojí 25 zásob a 8 s práce v blízkosti.

Každá mapa má dvě dosažitelná **skladiště A a B**. Zajištění trvá 9 s v okruhu bodu bez nepřítele. První vlastní obsazení dá jednou 35 zásob; následně místo produkuje 0,45 zásoby/s, pokud ho nepřítel nenapadá. Opakované dobývání první odměnu neopakuje. Skladiště umožňuje předsunuté doplňování, v roce 1945 také zásobování municí. Nepřítel může bod obsadit, zastavit příjem a obnovovat zde morálku. Vybrané lehké oddíly se pokoušejí vlastní skladiště napadat.

Výdrž se obnovuje především při klidu, rychleji u vlastního zajištěného skladiště. Útočný a obranný režim se nesčítají. Stavba a ostatní práce blokují boj oddílu; při přiblížení nepřítele nebo zásahu se přeruší. Přesun práci zruší. Vrací se pouze 60 % dosud neodpracované části ceny, nikoli celá cena. Žádné práce ani časové režimy nepokračují během pauzy.

Stavba ověřuje vodu, původní překážky, sklon, jiné oddíly i zachování dosud dostupných cest k jednotkám a cílům. Stavitel dochází až do volného středu krytu, aby sám nezablokoval dokončení. Pokud místo během práce obsadí jiný oddíl, stavba počká a hra jej vyzve k přesunu. Dokončené kryty skutečně mění průchodnost; jejich zničení ji znovu otevře. Jsou oddělené od povinné brány u Mladé Vožice, takže zničení polního krytu nemůže přeskočit její úkol. Umělá inteligence rozpoznává novou ochranu a může místo střelby do krytého oddílu ničit samotný kryt.

Ověřeno jednotkovými testy a skutečným během hry: nabídka rozkazů, umístění stavby klepnutím, neplatné umístění bez stržení ceny, dokončení s přesunem, zachovaný průchod, nepřátelská palba do krytu, oprava, zničení a přepočet cest, zajištění skladu a skutečné doplňování, spotřeba munice a větší zásah ze salvy, dostupnost dvou míst ve všech dvanácti mapách a původní regresní scénář nečinného střeleckého oddílu. Stavební a zdravotnické časy jsou herní zkratky, nikoli historické rekonstrukce skutečného průběhu prací.

## Verze 0.9.2 — grafický standard v celé kampani

Grafika ze Sudoměře je rozšířená do všech dvanácti misí. Venkov má prolínané povrchy, zachovaný travnatý pás mezi vyjetými kolejemi, opotřebení kolem staveb a postavení, správně zasazené kontaktní stíny a stíny skutečných obrazových objektů. Letní, podzimní a časně jarní mapy používají odlišné palety a porosty. Zimní Kutná Hora má vlastní atlas sněhu, udusaného sněhu, tající půdy a ojíněného dna. Praha zůstává městským bojištěm: fotografovaná dlažba má jemnější reliéf, prach u budov a stopy provozu. Neviditelné pomocné modely prostředí nekreslí náhradní stíny.

Všechny skutečně používané role ve všech obdobích mají čtyři samostatné směry a šest fází. Nové atlasy zahrnují pikenýra a mušketýra 17. století, rakouskou řadovou pěchotu a myslivce, pruskou pěchotu a civilní i vojenské jednotky roku 1945 s odlišenými puškami a samopaly. Zobrazení je stále předrenderované 2.5D. Staré grafické podklady zůstávají v projektu jako záloha pro nevyužité role; živá kampaň nepoužívá jejich zrcadlené dvousměrové animace.

Kontrola: skutečné GPU rendery všech dvanácti map a střeleckých/pochodových póz ze všech období, testy zbraní a kompletnosti animačních polí, původní testy velení. Porovnání s 0.9.1 potvrdilo shodné kolize, obrany, výšky, průchodnost, zpomalování i trasy ke všem úkolům ve všech mapách. Pravidla, mise, statistiky a ovládání zůstaly stejné. Galerie skutečných záběrů celé kampaně je v `grafika.html`.

## Verze 0.9.1 — Sudoměř jako vzor grafiky

Sudoměř má vlastní vizuální profil: čtyři nové materiály povrchu se prolínají podle břehů, vyjetých kolejí, prošlapaných pěšin a prostoru tábora. Vypuštěné dno používá stejný výškový terén jako vojáci, místo samostatné vodorovné desky. Markovec má jemně průhledné mělčiny, pohyblivé odlesky a malé plošné odrazy s omezenou frekvencí aktualizace. Časně jarní pobřeží tvoří vrby, olše, suché rákosí, ostřice a hladké kameny. U chalup jsou výtvarně doplněné pletené ploty a vzdálené zahradní meze.

Čtyři nové atlasy jednotek mají každý čtyři směry a šest fází (klid, čtyři fáze kroku, útok). Baseline nohou je měřena z průhlednosti každého obrázku. Ostatní mise dál používají grafický profil 0.9. Nové objekty Sudoměře jsou dekorace; kolize, pravidla, úkoly i ovládání se nemění. Staré neviditelné modely prostředí v Sudoměři už nekreslí náhradní stíny: stín vrhá skutečný obrázek objektu, doplněný jemným kontaktním stínem. Výrazně se tím snižuje počet vykreslených trojúhelníků.

Ověřeno skutečným GPU renderem všech nových shaderů, náhledy celku / detailu / břehu, průchodností všech dvanácti map a původními testy pravidel a ovládání. Vzhled krajiny je dobová výtvarná interpretace schematické mapy, nikoli přesná rekonstrukce lokality. Porovnání je v `grafika.html`.

## Verze 0.9 — předrenderovaná historická grafika

Pouze grafická aktualizace. Detailní průhledné atlasy nahrazují viditelné procedurální vojáky, jízdu, chalupy, městské domy, sruby, válečné vozy, nákladní auta, stromy a keře. Čtyři sady výzbroje a oděvů odpovídají obdobím husitských válek, 17. století, roku 1866 a roku 1945. Oddíly střídají klidovou fázi, dvě fáze chůze a útočnou fázi; obraz se zrcadlí podle směru pohybu. Jde o 2.5D vykreslení na prostorovém terénu, nikoli nové plnohodnotné 3D modely. Pevná orientace kamery umožňuje dávkovat prostředí do instancí. Původní modely poskytují prostorové stíny. Barevné zpracování je méně kontrastní, voda dostala jemné pohyblivé odlesky.

Kolize, cesty, ovládání, úkoly, statistiky i obsah dvanácti misí zůstávají zachovány. Obrázky staveb jsou dobové výtvarné interpretace; nepředstavují přesné rekonstrukce konkrétních domů. Skutečné kontrolní rendery jsou na `grafika.html`.

## Verze 0.8 — spolehlivější dotykové velení

- Karta oddílu pouze vybírá, neposouvá kameru. Výběr funguje i přes očíslované značky nad vlastními oddíly. Zásah se počítá vůči skutečným postavám místo velkého kruhu kolem středu formace.
- Drobný pohyb prstu při klepnutí se toleruje. Rozkaz používá původní místo dotyku; velké tažení v režimu velení neposune mapu ani nevydá rozkaz.
- Mapu posouvají dva prsty, pravé/myší prostřední tlačítko nebo jednofingerové tažení s výslovně zapnutou ručkou. Uvolnění jednoho prstu po přiblížení nemůže vydat rozkaz. Zrušení gesta, ztráta zachycení a pauza čistí stav dotyků.
- **Vojsko** obnoví kameru a běžné přiblížení u vybraného oddílu; současně vypne režim ručky. **Bojiště** přizpůsobí pohled prostoru mise a úkolům. Výhled při oddálení nezahlcuje mlha.
- **Přesun** vynutí cílové místo i v blízkosti jiného vlastního oddílu. Přijatý rozkaz potvrdí zpráva a přerušovaná trasa. Nedostupný cíl nesmaže předchozí platný rozkaz. Ustupující oddíl vysvětlí, proč nemůže přijmout rozkaz.
- Modely mají tvarovaná torza, stehna, drobné obličejové prvky, řemení a váčky. Značky odpovídají číslům na kartách a drží čitelnou velikost na obrazovce. Jde o dílčí zlepšení; původní výtvarný koncept zůstává nesplněným cílem, nejde o hotovou realistickou grafiku.

Ověřeno syntetickými pointer událostmi nad skutečnou scénou: chvění prstu, výběr krajního vojáka, rozkaz u jiného oddílu, nulový pohyb kamery při výběru, uzamčené tažení jedním prstem, pohyb a přiblížení dvěma prsty, ukončení gesta, ručka, návrat kamery a pozastavení během dotyku. Kontrola zahrnuje všechny mise, krátkou mobilní obrazovku s vyhrazeným prostorem pro panely a skutečné nativní 3D vykreslení. Čtyři operace nadále prošly aktivním dohráním. Test neověřuje fyzický displej iPhonu ani chování konkrétního Safari.
