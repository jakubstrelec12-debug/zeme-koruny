export const formations=['block','line','column'];
export const formationNames={block:'Šik',line:'Řada',column:'Kolona'};
export const present=u=>u.hp>0&&!u.escaped;
export function formationSlots(type,formation='block'){
 const count=type==='knight'?3:6,spacing=type==='knight'?1.45:.82;
 return Array.from({length:count},(_,i)=>formation==='line'?[(i-(count-1)/2)*spacing,0]:formation==='column'?[(i%2-.5)*spacing,(Math.floor(i/2)-(Math.ceil(count/2)-1)/2)*1.05]:[(i%3-1)*spacing,(Math.floor(i/3)-(Math.ceil(count/3)-1)/2)*1.05]);
}
export function coverBetween(a,b,defenses){
 let result={ranged:1,melee:1,label:''};
 for(const c of defenses){if(c.active===false)continue;if(Math.hypot(b.x-c.x,b.z-c.z)>c.length/2+7)continue;
 const dx=Math.cos(c.angle),dz=-Math.sin(c.angle),nx=-dz,nz=dx;
 const da=(a.x-c.x)*nx+(a.z-c.z)*nz,db=(b.x-c.x)*nx+(b.z-c.z)*nz;
 if(da*db>0||Math.abs(da-db)<.001)continue;
 const t=da/(da-db),x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;
 if(Math.abs((x-c.x)*dx+(z-c.z)*dz)<=c.length/2+.2&&Math.abs(db)<6){
 const factor=c.type==='wagon'?.48:c.type==='srub'?.38:c.type==='field'?.58:.66;
 if(factor<result.ranged)result={ranged:factor,melee:c.type==='wagon'?.78:.87,label:c.label||(c.type==='wagon'?'Za vozovou hradbou':c.type==='srub'?'Za srubem':'Za valem')};
 }}return result;
}
export function combatModifiers(a,b,ground,cover){
 const braced=b.type==='pike'&&b.bracing!==false&&b.hold&&!b.moving&&!b.routing;
 const charge=a.type==='knight'&&a.chargeDistance>=7&&!a.routing;
 const ranged=a.ranged??['bow','gun','crossbow'].includes(a.type);
 let multiplier=1;if(ground(a.x,a.z)-ground(b.x,b.z)>1)multiplier*=1.12;
 if(a.type==='pike'&&a.bracing!==false&&b.type==='knight')multiplier*=a.hold?2.05:1.5;
 if(a.formation==='line'&&ranged)multiplier*=1.08;
 multiplier*=Math.max(.65,.65+(a.morale??100)*.0035);
 if(charge)multiplier*=braced?.55:1.7;
 multiplier*=ranged?cover.ranged:cover.melee;
 return {multiplier,charge,counter:charge&&braced?25:0,moraleShock:charge&&!braced?18:0};
}
export function moraleAfterHit(morale,damage,maxHP,shock=0){return Math.max(0,morale-damage/maxHP*92-shock)}
