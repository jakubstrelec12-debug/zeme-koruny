import {present,coverBetween} from './tactics.js?v=0.9.6';
const ranged=u=>u.ranged??['crossbow','bow','gun'].includes(u.type),distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function enemyPlan(u,c){
 const players=c.units.filter(v=>!v.enemy&&present(v)&&!v.evacuated),allies=c.units.filter(v=>v!==u&&v.enemy&&present(v)&&!v.routing);
 if(u.task==='raidGoal'&&u.goal&&Math.hypot(u.x-u.goal[0],u.z-u.goal[1])>5&&!players.some(v=>distance(v,u)<7))return{kind:'move',point:u.goal,reason:'Obchvat k ohroženému úseku'};
 const fort=(c.works||[]).filter(w=>w.active&&w.hp>0),blocked=c.route&&u.goal&&!c.route(u.x,u.z,...u.goal).length;
 if(fort.length&&(blocked||u.stuckFor>3)){const w=fort.filter(w=>!c.lineOfSight||c.lineOfSight(u,w)).sort((a,b)=>distance(u,a)-distance(u,b))[0];if(w&&(!players.some(p=>distance(p,u)<4)))return{kind:'breach',work:w,reason:'Nepřítel se snaží prolomit opevnění'};}
 const strategic=c.strategyPlan?.(u);if(strategic)return strategic;
 const visible=players.filter(v=>distance(v,u)<(u.task==='guard'?23:30));
 if(!visible.length){if(u.task==='guard')return{kind:'hold',reason:'Střeží postavení'};return{kind:'move',point:u.goal,reason:u.task==='scout'?'Průzkum přístupu':'Postup k cíli'};}
 const scored=visible.map(t=>{let score=30-distance(u,t)+(100-t.morale)*.08;if(u.type==='knight'){if(ranged(t))score+=20;if(t.type==='pike'&&t.hold&&t.bracing!==false)score-=30;if(c.slow(t.x,t.z)<.7)score-=14;}if(ranged(u)&&t.type==='pike')score+=3;return{t,score}}).sort((a,b)=>b.score-a.score);const target=scored[0].t,d=distance(u,target),reach=c.stats[u.type].range;
 const work=(c.works||[]).filter(w=>w.active&&w.hp>0&&(!c.lineOfSight||c.lineOfSight(u,w))&&distance(u,w)<Math.max(8,reach+1)).find(w=>coverBetween(u,target,w.bars).ranged<1);
 if(work&&!visible.some(v=>distance(v,u)<4))return{kind:'breach',work,reason:'Nepřítel rozbíjí předsunutý polní kryt'};
 const supply=(c.posts||[]).find(p=>p.owner==='player'&&distance(u,p)<24);
 if(supply&&u.id%4===0&&u.task!=='guard'&&u.task!=='raidGoal'&&!visible.some(v=>distance(v,u)<8))return distance(u,supply)>3?{kind:'move',point:[supply.x,supply.z],reason:'Lehký oddíl napadá skladiště'}:{kind:'hold',reason:'Lehký oddíl zajišťuje skladiště'};

 if(ranged(u)){
  const front=allies.filter(v=>!ranged(v)&&v.type!=='knight').sort((a,b)=>distance(a,target)-distance(b,target))[0];
  const close=visible.find(v=>distance(v,u)<4.8&&!v.routing);
  if(close){const dx=u.x-close.x,dz=u.z-close.z,n=Math.hypot(dx,dz)||1;return{kind:'move',point:[u.x+dx/n*6,u.z+dz/n*6],reason:'Střelci ustupují za pěchotu'};}
  if(d<=reach&&(!c.lineOfSight||c.lineOfSight(u,target))&&coverBetween(u,target,c.defenses).ranged>=.6)return{kind:'attack',target,reason:'Střelba z druhého sledu'};
  if(u.ineffective>=2||c.lineOfSight&&!c.lineOfSight(u,target)){const side=chooseSide(u,target,c);return{kind:'move',point:[target.x+reach*.7,target.z+side*6],reason:'Hledá volnou palebnou linii'};}
  if(front){const dx=front.x-target.x,dz=front.z-target.z,n=Math.hypot(dx,dz)||1;const p=[front.x+dx/n*4.5,front.z+dz/n*4.5+(u.id%2?1.5:-1.5)];if(distance(u,front)>4||d>reach)return{kind:'move',point:p,reason:'Střelci postupují za pěchotou'};}
  return{kind:'move',point:[target.x+reach*.8,target.z+2],reason:'Přesun do dostřelu'};
 }
 if(u.type==='knight'){
  const brace=visible.find(v=>v.type==='pike'&&v.hold&&v.bracing!==false&&!v.routing&&distance(v,target)<9);
  if((brace||u.stuckFor>4||u.task?.startsWith('flank'))&&!u.flankReached){const side=chooseSide(u,target,c),p=[target.x+7,target.z+side*9];if(Math.hypot(u.x-p[0],u.z-p[1])>3)return{kind:'flank',point:p,target,reason:'Jízda hledá nechráněný bok'};}
  return{kind:'attack',target,reason:brace?'Nájezd na volný bok':'Nájezd na oslabené oddíly'};
 }
 if(d<reach+.6)return{kind:'attack',target,reason:'Pěchota drží protivníka'};
 if(u.stuckFor>5||u.ineffective>=3){const side=chooseSide(u,target,c);return{kind:'move',point:[target.x+4,target.z+side*6],reason:'Pěchota mění směr útoku'};}
 if(u.task==='guard'&&d>12)return{kind:'hold',reason:'Drží obranné postavení'};
 return{kind:'attack',target,reason:'Pěchota kryje postup střelců'};
}
function chooseSide(u,target,c){let best=1,bestRisk=Infinity;for(const side of [-1,1]){const x=target.x+7,z=Math.max(-28,Math.min(28,target.z+side*9));let risk=0;for(const p of c.units.filter(v=>!v.enemy&&present(v))){const d=Math.hypot(p.x-x,p.z-z);risk+=(p.type==='pike'&&p.hold?35:12)/Math.max(1,d);}if(c.slow(x,z)<.7)risk+=10;if(!c.walkable(x,z))risk+=30;risk+=Math.hypot(u.x-x,u.z-z)*.035;if(risk<bestRisk){bestRisk=risk;best=side}}return best;}
