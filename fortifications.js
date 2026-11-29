// Gameplay costs and footprints are shared by planning, validation and construction.
export const buildingRules={
 wall:{name:'Palisáda',cost:18,duration:6,hp:260,length:4,depth:.75,col:2,row:0,width:4.8,height:3.5},
 stone:{name:'Kamenná hradba',cost:36,duration:12,hp:480,length:4,depth:1,col:2,row:0,width:4.8,height:4},
 gate:{name:'Brána',cost:55,duration:15,hp:380,length:4,depth:1,col:1,row:0,width:5.2,height:4.8},
 tower:{name:'Strážní věž',cost:85,duration:22,hp:330,length:3,depth:3,col:0,row:0,width:4.5,height:7},
 barracks:{name:'Kasárna',cost:110,duration:24,hp:450,length:6,depth:4,col:0,row:1,width:7.5,height:5.4},
 warehouse:{name:'Sklad',cost:75,duration:18,hp:320,length:4,depth:4,col:1,row:1,width:5.7,height:4.8}
};
export function buildingName(type,era){if((era==='rifles'||era==='modern')&&type==='wall')return'Polní val';if((era==='rifles'||era==='modern')&&type==='stone')return'Zpevněný val';if(era==='modern'&&type==='tower')return'Kulometný bunkr';return buildingRules[type]?.name||'Polní kryt';}
export function wallPlan(a,b,type='wall'){
 if(!['wall','stone'].includes(type)||![a?.x,a?.z,b?.x,b?.z].every(Number.isFinite))return[];
 const x=Math.round(a.x/2)*2,z=Math.round(a.z/2)*2,horizontal=Math.abs(b.x-x)>=Math.abs(b.z-z),delta=horizontal?b.x-x:b.z-z,count=Math.max(1,Math.min(6,Math.round(Math.abs(delta)/4))),sign=Math.sign(delta)||1;
 return Array.from({length:count},(_,i)=>({type,x:x+(horizontal?sign*(i*4+2):0),z:z+(horizontal?0:sign*(i*4+2)),angle:horizontal?0:Math.PI/2}));
}
export function footprint(p){const r=buildingRules[p.type];return{x:p.x,z:p.z,angle:p.angle||0,length:r.length,depth:r.depth,type:'field',active:false,passAllies:p.type==='gate'};}
export function inside(x,z,b,pad=0){const dx=x-b.x,dz=z-b.z;return Math.abs(dx*Math.cos(b.angle)-dz*Math.sin(b.angle))<b.length/2+pad&&Math.abs(dx*Math.sin(b.angle)+dz*Math.cos(b.angle))<b.depth/2+pad;}
