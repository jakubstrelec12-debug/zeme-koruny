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

## Rozšíření celé kampaně 0.9.2

Vestavěný OpenAI Image Generation vytvořil devět dalších atlasů (6 × 4 polí) a zimní povrchy (2 × 2). PNG originály byly převedeny do WebP s kvalitou 88, průhlednost u postav zachována. Jde o vlastní výtvarné interpretace, bez grafiky převzaté z jiných her.

- `pikeShot-pike.webp`, `pikeShot-musket.webp`: pikenýr v kyrysu a mušketýr s doutnákovou mušketou, 17. století. Barva odění protistrany je změněná pouze vykreslovacím shaderem.
- `rifles-austrian.webp`, `rifles-jager.webp`, `rifles-prussian.webp`: bílá rakouská řadová uniforma, šedozelený myslivec s kloboukem a pruská tmavomodrá pěchota s přilbou s hrotem.
- `modern-civilian.webp`, `modern-smg.webp`, `modern-german.webp`, `modern-german-smg.webp`: civilní povstalec a vojenský pěšák roku 1945, každá strana má oddělené pušky a samopaly. Bez nacistických symbolů.
- `winter-surfaces.webp`: zimní tráva se sněhem, udusaný sníh, tající hlína a ojíněná půda.

Společné zadání postav: realistický předrenderovaný atlas 1536 × 1024, přesně šest sloupců a čtyři řady; skutečná průhlednost; tentýž člověk a výstroj; čtyři směry (čelní pravý, zadní pravý, zadní levý, čelní levý); klid, čtyři různé fáze kroku a útok; celé tělo a zbraň v každém poli; jednotné denní světlo zleva shora. Celá znění výrobních zadání jsou v `assets/illustrated/production-092.json`.


## Stavby pevnosti — 0.9.4

`assets/illustrated/fortress.webp` (1536×1024, 3×2, původní alfa zachována): nově vygenerovaná věž, palisádová brána, kamenná hradba, kasárna, sklad a bunkr. Vestavěné generování obrázků; referenční atlas village sloužil pouze jako vodítko stylu. Export WebP quality 90. Původní schválené atlasy zůstaly beze změny. Souvislé hradby používají prostorovou geometrii, dřevo a stávající místní CC0 povrchy, aby půdorys odpovídal průchodnosti.

Prompt: “Create a NEW transparent game sprite atlas, 1536x1024, exactly 3 columns by 2 rows, each cell512x512. Input image is ONLY a style reference: realistic detailed historical RTS structures with crisp timber/stone textures, fixed elevated isometric camera, soft daylight upper left, muted earthy colors. TOP LEFT tall timber watchtower with roof and raised lookout platform; TOP CENTER palisade gateway with strong wooden posts and double doors; TOP RIGHT straight segment of tall stone crenellated defensive wall. BOTTOM LEFT long modest medieval timber military barracks with shingle roof; BOTTOM CENTER timber supply warehouse with crates and barrels; BOTTOM RIGHT squat WWII concrete and sandbag machine gun bunker. Each structure wholly inside its cell with transparent margins, centered base at about88% cell height. True alpha transparent background, no scene, landscape, people, grid, labels or text.”
