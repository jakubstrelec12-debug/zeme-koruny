// Historical facts paraphrased from the linked museums and local institutions.
// Timings, squad sizes, map proportions and objectives are game adaptations.
export const missions = [
 {id:'sudomer',title:'Sudoměř',subtitle:'Mezi rybníky',date:'25. března 1420',region:'JIŽNÍ ČECHY',commander:'Břeněk ze Švihova, Valkoun z Adlaru a Jan Žižka',enemy:'Královská jízda a strakoničtí křížovníci',season:'spring',weather:'Podvečer · vlhká půda',objective:'Udrž vozovou hradbu',objectiveName:'Vozový tábor',kind:'defend',waves:[22,64,106],supply:160,income:.15,relief:0,base:[-11,0],rally:[-19,0],capture:null,
 intro:'Dne 25. března 1420 se u Sudoměře střetla skupina husitů s královskou jízdou a strakonic­kými křížovníky. Husity vedli Břeněk ze Švihova, Valkoun z Adlaru a Jan Žižka. Boj se odehrál v prostoru mezi rybníky Markovec a Škaredý. Vodní plochy a podmáčený terén omezovaly možnosti útočníků.',
 briefing:'Chraň vozový tábor na úzkém průchodu. Postav sudličníky před střelce a nedovol jízdě obejít hradbu přes bahnité dno. Zálohy jsou omezené.',
 outcome:'Husité u Sudoměře útok odrazili. Výhodné postavení a využití terénu patří k hlavním souvislostem tohoto střetnutí.',
 note:'Poloha rybníků a podmáčeného dna je ve hře schematická. Rozmístění vozů, počet vojáků a tři vlny útoku slouží hratelnosti; nejsou přesnou rekonstrukcí.',
 sources:[['Husitské muzeum v Táboře','https://www.husitskemuzeum.cz/sudomer-1420-z-pohledu-historie-a-archeologie/'],['Jihočeská univerzita – Sudoměř','https://old.pf.jcu.cz/others/okoli/ost/sudomer.htm']],
 friendly:[['pike',-7.5,0],['bow',-10,-2],['gun',-10,2]],enemyWaves:[['enemy','knight'],['enemy','knight','enemy'],['knight','enemy','knight']],positions:[[30,0],[31,-3],[32,4]],color:'#aeb6a6',sun:'#ffe0ad',exposure:1.02},
 {id:'vitkov',title:'Vítkov',subtitle:'Sruby nad Prahou',date:'14. července 1420',region:'PRAHA',commander:'Jan Žižka z Trocnova',enemy:'Vojsko první křížové výpravy',season:'summer',weather:'Letní odpoledne · suchý svah',objective:'Udrž sruby do příchodu pomoci',objectiveName:'Dřevěné sruby',kind:'relief',waves:[18,58,98],supply:80,income:.3,relief:85,base:[-12,0],rally:[-24,-7],capture:null,
 intro:'V červenci 1420 obléhala Prahu křižácká vojska krále Zikmunda. Vrch Vítkov chránil přístupové cesty, po nichž se do města dopravovaly potraviny. Jan Žižka zde nechal zřídit dva dřevěné sruby a příkopy. Dne 14. července obránci čelili útoku; v kritické chvíli jim pomohli bojovníci z Prahy.',
 briefing:'Braň úzký hřbet a oba sruby. Pěchota útočníků musí stoupat svahem. Udrž postavení, než dorazí pražská pomoc, a odraz poslední nápor.',
 outcome:'Obrana Vítkova uspěla a cesty zásobující Prahu zůstaly otevřené. Střetnutí přispělo k nezdaru první křížové výpravy.',
 note:'Sruby a význam zásobovacích cest jsou doložené. Podoba návrší, pražské panorama, velikost oddílů a čas příchodu posil jsou výtvarnou a herní interpretací.',
 sources:[['Vojenský historický ústav Praha','https://www.vhu.cz/husite-na-vitkove-1420-odhaleni-zizkovy-sochy-1950/']],
 friendly:[['pike',-7,-3],['pike',-7,3],['bow',-12,0]],enemyWaves:[['enemy','enemy'],['enemy','crossbow','enemy'],['enemy','enemy','crossbow']],positions:[[30,0],[29,-6],[29,6]],color:'#b7c4b6',sun:'#fff0ce',exposure:1.04},
 {id:'vysehrad',title:'Vyšehrad',subtitle:'Pankrácká pláň',date:'1. listopadu 1420',region:'PRAHA A PANKRÁC',commander:'Hynek Krušina z Lichtenburka',enemy:'Královské vojsko Zikmunda Lucemburského',season:'autumn',weather:'Listopadové ráno · nízká oblačnost',objective:'Udrž obléhací pozice',objectiveName:'Obléhací linie',kind:'flanks',waves:[25,66,108],supply:160,income:.55,relief:0,base:[-12,0],rally:[-24,0],capture:null,
 intro:'Husité obléhali královskou posádku Vyšehradu a přerušili její zásobování. Zikmund se pokusil pevnosti pomoci útokem na Pankráci. Husitským silám velel Hynek Krušina z Lichtenburka. Dne 1. listopadu 1420 královské vojsko zaútočilo čelně i z boku. Vyšehradská posádka dodržela předchozí dohodu a do boje nezasáhla.',
 briefing:'Braň obléhací linii u valů. Po prvním čelním útoku se připrav na tlak z jižního boku. Rozděl oddíly mezi obě ohrožené cesty.',
 outcome:'Královský pokus prorazit obležení selhal. Vyšehradská posádka pevnost předala husitům; po jejich vstupu následovalo rozsáhlé ničení.',
 note:'Velitel, datum, obležení a útok z boku vycházejí z historických podkladů. Podoba valů, silueta pevnosti, rozměry mapy a útoky ve vlnách jsou zjednodušené.',
 sources:[['Encyklopedie Prahy 2','https://encyklopedie.praha2.cz/udalosti/795-bitva-u-vysehradu']],
 friendly:[['pike',-6,-5],['pike',-6,6],['bow',-11,-4],['gun',-11,5]],enemyWaves:[['enemy','crossbow','enemy'],['enemy','knight','enemy'],['knight','enemy','crossbow','enemy']],positions:[[30,-3],[25,23],[31,12]],color:'#adb4b1',sun:'#dce1d8',exposure:.96},
 {id:'malesov',title:'Malešov',subtitle:'Rozkol pod kalichem',date:'7. června 1424',region:'KUTNOHORSKO',commander:'Jan Žižka z Trocnova',enemy:'Koalice Žižkových odpůrců včetně Pražanů',season:'summer',weather:'Červnové odpoledne · zvlněná pole',objective:'Odraz útok a ovládni protější návrší',objectiveName:'Výchozí postavení',kind:'counterattack',waves:[20,59,98],supply:160,income:.65,relief:0,base:[-13,0],rally:[-23,0],capture:[23,0],
 intro:'Dne 7. června 1424 porazilo Žižkovo vojsko u Malešova své protivníky, mezi nimi také pražské husity. Husitské války nebyly jen bojem proti vnějším výpravám: střetávaly se v nich i různé proudy domácího hnutí. Tato mise zachycuje právě takový vnitřní konflikt.',
 briefing:'Využij výšiny k odražení nepřítele. Po třetím útoku přejdi do protiútoku a drž označené návrší dvanáct sekund. Samotná obrana tentokrát nestačí.',
 outcome:'Žižkovo vítězství u Malešova oslabilo jeho domácí odpůrce. Střetnutí připomíná, jak složité byly vztahy mezi jednotlivými husitskými svazy.',
 note:'Datum a účast Pražanů jsou doložené. Přesné bojiště a detaily taktiky jsou předmětem výkladů. Hra proto nepředkládá sporné vyprávění o spuštěných vozech jako jistotu. Dobytí návrší je herní cíl.',
 sources:[['Tvrz Malešov – historie','https://www.tvrzmalesov.cz/historie-tvrze'],['Městys Malešov','https://malesov-kh.cz/mestys/historie-obce/']],
 friendly:[['pike',-7,-3],['pike',-7,3],['bow',-11,-4],['gun',-11,4]],enemyWaves:[['enemy','crossbow'],['enemy','crossbow','enemy'],['enemy','knight','crossbow']],positions:[[30,-3],[28,5],[31,0]],color:'#b8c2b0',sun:'#ffdfaa',exposure:1.03}
];
export const adaptation='Historická událost, herně upravené bojiště. Jedna figurka nepředstavuje přesný počet skutečných bojovníků.';
