# Země koruny — Husitská tažení

Mobilní 3D strategie ze skutečných husitských bitev. **Verze 0.3.0.**

[Spustit hru](https://jakubstrelec12-debug.github.io/zeme-koruny/)

## Čtyři hratelné mise

| Mise | Datum | Hlavní herní cíl |
| --- | --- | --- |
| Sudoměř | 25. 3. 1420 | Obrana vozového tábora mezi rybníkem a podmáčeným dnem |
| Vítkov | 14. 7. 1420 | Obrana dvou srubů a vyčkání na pomoc Pražanů |
| Vyšehrad | 1. 11. 1420 | Obrana obléhací linie proti čelnímu a bočnímu útoku |
| Malešov | 7. 6. 1424 | Obrana výšiny, protiútok a obsazení protějšího návrší |

Každá mise začíná historickým úvodem. Kronika uvádí velitele, protivníka, zdroje a odlišuje doložené události od herní interpretace. Výhry se ukládají lokálně; všechny mise lze hrát bez odemykání.

## Ovládání

- Klepnutí na vlastní oddíl nebo kartu dole: výběr.
- Klepnutí na zem: přesun. Na nepřítele: útok.
- Tažení: posun kamery. Dva prsty nebo +/−: přiblížení a oddálení.
- Držet pozici: obrana bez přesunu. Ústup: návrat k zálohám.
- Zálohy: 80 zásob za oddíl; nejvýše sedm živých vlastních oddílů.
- Ikona kroniky nahoře: historický úvod. Pauza zastaví průběh bitvy.

## Verze 0.3 — živé bojiště

- Bojiště: hustší trsy trávy, keře, listí ve větru, členité břehy, naplavené dřevo, vyšlapaná půda, stany, bedny, sudy, pytle, dříví a ohniště. Sdílené detaily ve všech čtyřech misích.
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

Viz [HISTORIE.md](HISTORIE.md) a zdroje v herní kronice. Mapy jsou schematické, nikoliv geodetické rekonstrukce. Počty jednotek, časování, zásoby a cíle představují herní zpracování. Hra netvrdí, že přesně zachycuje rozmístění vojáků nebo vzhled každé stavby. Grafika ještě nedosahuje detailů původního realistického konceptu. Zatím bez budování základny, kampaně mimo husitské války nebo ukládání rozehrané mise.

## Ověření

Ověřeno vytvoření všech čtyř 3D scén a skutečné vykreslení přes WebGL2/EGL. Funkční testy kontrolují historické úvody, pozastavení, výběr oddílů, rozkazy, zálohy, podmáčený terén a obcházení vody, pomoc na Vítkově, obsazení cíle u Malešova, boj, porážku, opakování a zaznamenávání vítězství. Testy navíc ověřují průchod kolem překážek, účinek krytí, formace, nájezd proti zapřeným sudličníkům, útěk a obnovení morálky a vyčištění padlých po restartu. Zvuk je ověřen offline vykreslením Web Audio včetně ztlumení, konečných vzorků a špiček bez ořezu. Nativní kontrolní render neověřuje rychlost na fyzickém iPhonu ani skutečné vícedotykové ovládání zařízení.

## Licence

Three.js 0.170.0 je přibalen lokálně pod MIT licencí, viz `vendor/THREE-LICENSE.txt`. Modely, textury a textové shrnutí jsou vytvořené pro tento projekt; historické texty jsou vlastní parafráze uvedených podkladů.
