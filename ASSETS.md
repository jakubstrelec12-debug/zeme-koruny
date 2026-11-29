# Výtvarné podklady verze 0.7

Fotografované povrchy pocházejí z Poly Haven a jsou publikované pod CC0: https://polyhaven.com/license. Jsou přibaleny přímo v projektu; hra během hraní nekomunikuje s Poly Haven. Barevné mapy mají rozlišení 1024², normálové mapy 512² a jsou optimalizované do JPEG.

- [leafy_grass](https://polyhaven.com/a/leafy_grass)
- [brown_mud_03](https://polyhaven.com/a/brown_mud_03)
- [forest_ground_04](https://polyhaven.com/a/forest_ground_04)
- [plastered_wall](https://polyhaven.com/a/plastered_wall)
- [rocky_terrain_02](https://polyhaven.com/a/rocky_terrain_02)
- [roof_tiles_14](https://polyhaven.com/a/roof_tiles_14)
- [cobblestone_floor_01](https://polyhaven.com/a/cobblestone_floor_01)

Ostatní modely, terén, vegetace a rozhraní jsou procedurální práce projektu. Záběry v assets/previews vznikly skutečným vykreslením enginu, bez uživatelských panelů; nejde o koncepty ani generované představy výsledku. Snímky 06 odpovídají zveřejněné verzi 0.6, snímky 07 nové verzi 0.7. Nová verze mění také kameru.

## Vlastní grafika 0.9

`assets/illustrated/*.webp`: vlastní grafické podklady vytvořené nástrojem OpenAI Image Generation pro tento projekt; nepřebírají grafiku jiných her. Čtyři animační atlasy jednotek (4 × 6 polí), vesnické a městské stavby (3 × 2) a přírodní prvky (3 × 3). PNG originály byly převedeny do WebP s průhledností, kvalita 90. Zadání: realistické předrenderované dobové RTS jednotky a architektura českých zemí, jednotné světlo shora zleva, pohled ze zvýšené kamery, plné objekty v pravidelné mřížce, průhledné pozadí. Postavy mají fáze klid / chůze A / chůze B / útok. Sada pikeShot byla dodatečně upravena odstraněním nepravého šachovnicového pozadí. Nature: dub, bříza, borovice, zimní dub, dva keře, žulové skály, rákosí, bylinný trs. Architektura je výtvarná dobová interpretace, nikoli přesná rekonstrukce konkrétní historické stavby.

`props.webp` (3 × 2): plátěný stan, sudy a bedny, kamenná zídka, palisáda, seník s vozíkem a uliční barikáda. Stejné vlastní generované podklady a licence jako výše.

## Vlastní grafika Sudoměře 0.9.1

Nové soubory v `assets/illustrated/` vznikly vestavěným OpenAI Image Generation a byly převedeny z původních PNG do WebP (kvalita 88, průhlednost zachována). Prompty byly zaměřené na realistické herní podklady české krajiny a výzbroje roku 1420, jednotné světlo zleva shora a přesnou atlasovou mřížku.

- `sudomer-surfaces.webp`: čtyři dlaždice v mřížce 2 × 2, fotografický kolmý pohled bez stínů — časně jarní luční trávník, sešlapaný trávník, vlhká hlína a popraskaný rybniční jíl.
- `sudomer-banks.webp`: mřížka 3 × 3 na průhledném pozadí — hlavatá vrba, olše, vrbový keř, suché rákosí, ostřice, trnitý keř, mokré kameny, kořeny a travnatý trs.
- `sudomer-pike.webp`, `sudomer-bow.webp`, `sudomer-gun.webp`, `sudomer-knight.webp`: každý 6 × 4 polí. Čtyři směry (čelní pravý, zadní pravý, zadní levý, čelní levý), v každém směru klid, čtyři fáze kroku a útok. Husitský pěšák s halapartnou, kušník, střelec s ranou ručnicí a královský jezdec na kaštanovém koni. Bez kopírování grafiky jiné hry. Modré odění nepřátelské pěchoty je vykreslené shaderem z původního atlasu.

Přesné paty animačních polí jsou v `unit-frames.js`. Podklady jsou výtvarné interpretace, nikoli archeologická rekonstrukce konkrétního vojáka či porostu.
