// Rendering only: campaign dates, statistics, objectives and controls are not changed here.
export const directionalAtlases=['pikeShot-pike','pikeShot-musket','rifles-austrian','rifles-jager','rifles-prussian','modern-civilian','modern-smg','modern-german','modern-german-smg'];
export function unitVisualProfile(era,type,enemy){
 if(!era||era==='medieval')return{atlas:'sudomer-'+(type==='knight'?'knight':type==='bow'||type==='crossbow'?'bow':type==='gun'?'gun':'pike'),directional:true,tintBlue:enemy&&type!=='knight'};
 // The live later-period missions contain no cavalry; retain their period-specific fallback.
 if(type==='knight')return{atlas:era,directional:false,tintBlue:false};
 if(era==='pikeShot')return{atlas:type==='pike'||type==='enemy'?'pikeShot-pike':'pikeShot-musket',directional:true,tintBlue:enemy};
 if(era==='rifles')return{atlas:enemy?'rifles-prussian':type==='bow'?'rifles-jager':'rifles-austrian',directional:true,tintBlue:false};
 if(era==='modern')return{atlas:enemy?(type==='crossbow'?'modern-german-smg':'modern-german'):(type==='gun'?'modern-smg':'modern-civilian'),directional:true,tintBlue:false};
 throw new Error('Unknown visual era '+era);
}
