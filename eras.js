// Unit roles retain stable save/input identifiers; equipment and performance follow the era.
export const eraNames={medieval:'Husitské války',pikeShot:'Třicetiletá válka',rifles:'Válka roku 1866',modern:'Druhá světová válka'};
const unit=(name,range,dps,speed,hp,cooldown,symbol='✦')=>({name,range,dps,speed,hp,cooldown,symbol});
export const eraStats={
 pikeShot:{pike:unit('Pikenýři',3.4,16,2.5,190,1.3,'⚔'),bow:unit('Mušketýři',23,17,2.35,135,5.8),gun:unit('Střelci s arkebuzou',21,14,2.6,140,4.5),enemy:unit('Ligističtí pikenýři',3.4,12,2.4,160,1.5),crossbow:unit('Císařští mušketýři',16,13,2.3,130,5.8)},
 rifles:{pike:unit('Řadová pěchota',24,13,2.6,165,4.2),bow:unit('Rakouští myslivci',27,14,2.8,140,4),gun:unit('Pěší záloha',24,12,2.65,160,4.2),enemy:unit('Pruská pěchota',18,13,2.65,145,2.5),crossbow:unit('Pruský střelecký oddíl',20,12,2.7,125,2.4)},
 modern:{pike:unit('Povstalci s puškami',18,16,2.8,165,2.2),bow:unit('Střelecký oddíl',22,17,2.6,135,2.6),gun:unit('Oddíl se samopaly',11,25,3,145,.8),enemy:unit('Německá pěchota',19,14,2.6,145,2.2),crossbow:unit('Němečtí samopalníci',12,19,2.8,135,1)}
};
export function evacuationOpen(mission,operation){return mission.kind==='breakout'||mission.kind==='withdrawal'&&operation?.final;}
