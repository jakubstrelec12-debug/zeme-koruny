# Země koruny — Husitské války

První hratelný prototyp mobilní 3D strategie. Smyšlená mise **Stráž nad brodem**, zasazená do jižních Čech kolem roku 1420. Nejde o rekonstrukci konkrétní bitvy. Grafika je zatím procedurální; nedosahuje detailů schváleného výtvarného konceptu.

## Spuštění

Na GitHub Pages: nahraj obsah složky do kořene samostatného repozitáře. V Settings → Pages vyber Deploy from a branch → main → /(root). Potom otevři adresu stránky v Safari/Chrome.

Lokálně: `python3 -m http.server 8080`, poté `http://localhost:8080`. Soubor `samostatna-hra.html` obsahuje vše v jednom souboru a na počítači jde otevřít i přímo. iOS Náhled souborů nemusí JavaScript spustit; pro mobil používej webovou adresu.

## Ovládání

- Oddíl vyber klepnutím nebo kartou dole.
- Klepnutí na zem: přesun. Klepnutí na nepřítele: útok.
- Tažení: posun kamery. Dva prsty, kolečko nebo +/−: přiblížení a oddálení.
- Posily: 80 zásob, maximálně 7 živých vlastních oddílů.
- Udrž stav vsi nad nulou a poraz všechny tři útoky.
- Držení pozice, ústup, pauza, nápověda a opakování mise jsou v rozhraní.

## Ověření a omezení

Automaticky ověřena logika menu, výběru a rozkazů, trasy přes most, držení pozice, pauzy, posil, vln, zásahů, restartu a vyhodnocení mise. Test používá skutečný Three.js s nahrazeným rendererem: nekontroluje vykreslení WebGL, skutečná dotyková gesta ani výkon fyzického iPhonu. Mobilní rozložení a výkon je nutné potvrdit na zařízení. Jednoduché vyhýbání překážkám, žádné stavění základny, zatím jedna mise.

## Technika a licence

Statické HTML/CSS/JS, lokálně přibalený Three.js 0.170.0 (MIT, licence ve vendor/THREE-LICENSE.txt), vlastní procedurální modely a textury. Bez účtů, API klíčů a externích požadavků. Rekord se ukládá jen lokálně v prohlížeči.
