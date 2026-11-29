import {buildingRules} from './fortifications.js?v=0.9.6';
export function createBaseManagement(c){
 const trainingCost=65,trainingTime=20;
 const training=type=>c.strategy?.()?.training(type)||{ok:['pike','bow','gun'].includes(type),cost:65,duration:20,reason:'Neznámý oddíl.'},armyLimit=()=>c.strategy?.()?.armyLimit()||10;
 const active=()=>c.world.engineering.works.filter(w=>w.active&&buildingRules[w.type]);
 const threatened=w=>c.units.some(u=>u.enemy&&c.present(u)&&!u.routing&&Math.hypot(u.x-w.x,u.z-w.z)<12);
 function train(w,type){if(!w?.active||w.type!=='barracks'||!['pike','bow','gun','knight'].includes(type))return{ok:false,reason:'Vyber dokončená kasárna.'};if(c.withdrawal())return{ok:false,reason:'Po rozkazu k ústupu nelze cvičit oddíly.'};const spec=training(type);if(!spec.ok)return{ok:false,reason:spec.reason};if(w.queue.length>=3)return{ok:false,reason:'Ve frontě už jsou tři oddíly.'};const queued=active().reduce((n,b)=>n+(b.queue?.length||0),0);if(c.units.filter(u=>!u.enemy&&c.present(u)).length+queued>=armyLimit())return{ok:false,reason:'Limit armády je '+armyLimit()+' oddílů včetně výcviku.'};if(!c.spend(spec.cost))return{ok:false,reason:'Výcvik stojí '+spec.cost+' ◈.'};w.queue.push({type,time:0,cost:spec.cost,duration:spec.duration});c.event('Výcvik zahájen · '+c.stats[type].name+' · '+spec.duration+' s.');return{ok:true};}
 function cancelTraining(w){for(const j of w.queue||[])c.gain(Math.floor(j.cost*(1-j.time/(j.duration||trainingTime))*.6));w.queue=[];}
 function salvage(w){if(!w.active)return;cancelTraining(w);c.world.engineering.removeWork(w);c.gain(Math.floor(buildingRules[w.type].cost*.25));c.event('Stavba rozebrána · čtvrtina zásob zachráněna.');}
 function tick(dt){for(const w of active()){
  if(w.type==='warehouse'&&c.mission.kind!=='strategy'&&!threatened(w))c.gain(dt*.25);
  if(w.type==='barracks'&&w.queue.length){if(c.withdrawal()){cancelTraining(w);continue;}if(threatened(w))continue;const j=w.queue[0];j.time=Math.min(j.duration||trainingTime,j.time+dt);if(j.time>=(j.duration||trainingTime)){let spot=null;for(let r=4;r<=8&&!spot;r+=2)for(let i=0;i<12;i++){const x=w.x+Math.cos(i*Math.PI/6)*r,z=w.z+Math.sin(i*Math.PI/6)*r;if(c.world.walkable(x,z)&&c.world.route(...c.mission.rally,x,z).length&&!c.units.some(u=>c.present(u)&&Math.hypot(u.x-x,u.z-z)<2.5)){spot=[x,z];break;}}if(spot){w.queue.shift();const u=c.createUnit(j.type,...spot);u.hold=true;c.event('Výcvik dokončen · '+c.stats[j.type].name+'.');}}}
  if(w.type==='tower'){w.cool-=dt;if(w.cool>0)continue;const range=c.mission.era==='modern'?19:17,t=c.units.filter(u=>u.enemy&&c.present(u)&&!u.routing&&Math.hypot(u.x-w.x,u.z-w.z)<range&&c.world.lineOfSight(w,u)).sort((a,b)=>Math.hypot(a.x-w.x,a.z-w.z)-Math.hypot(b.x-w.x,b.z-w.z))[0];if(t){w.cool=3;c.damage(t,23,4);c.effects({x:w.x,z:w.z,group:w.effectGroup},t,c.mission.era==='modern'?'gun':'bow');}}
 }}
 return{training,armyLimit,train,cancelTraining,salvage,tick,threatened,limit:()=>c.strategy?.()?.limit()||(c.mission.kind==='fortress'?1200:300+active().filter(w=>w.type==='warehouse').length*100)};
}
