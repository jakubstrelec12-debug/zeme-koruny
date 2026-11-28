import assert from 'node:assert/strict';
import {missions} from '../campaign.js';
import {createOperation} from '../operations.js';
import {eraStats,evacuationOpen} from '../eras.js';
import {combatModifiers} from '../tactics.js';
import {enemyPlan} from '../commander.js';
assert.equal(missions.length,12);
for(const id of ['bilahora','chlum']){
 const m=missions.find(m=>m.id===id),op=createOperation(m);op.tick(0,{});
 assert(!evacuationOpen(m,op),'Rear guard cannot evacuate in preparation');
 let t=0;while(!op.final){t+=50;op.tick(t,{enemies:0,health:100});}
 assert(evacuationOpen(m,op),'Withdrawal unlocks after holding phases');
 assert.equal(m.evacuationNeed,3);assert(m.outcome.includes('poráž')||m.outcome.includes('poražen')||m.outcome.includes('pruským vítězstvím'));
}
const praha=missions.find(m=>m.id==='praha1945');assert.equal(praha.kind,'operation');assert.equal(praha.capture,null);
assert(eraStats.rifles.crossbow.cooldown<eraStats.rifles.pike.cooldown,'Prussian breechloaders fire faster');
for(const era of ['rifles','modern'])for(const st of Object.values(eraStats[era]))assert(st.range>4,'All later infantry use firearms');
const attacker={type:'pike',ranged:true,bracing:false,formation:'line',morale:100},target={type:'enemy',x:10,z:0};
const hit=combatModifiers({...attacker,x:0,z:0},target,()=>0,{ranged:.4,melee:1});assert(hit.multiplier<.5,'Cover reduces rifle fire even with a stable pike role ID');
const shooter={...target,enemy:true,hp:100,ranged:true,morale:100,goal:[0,0],task:'advance'},player={...attacker,x:0,z:0,hp:100,enemy:false};
const plan=enemyPlan(shooter,{units:[shooter,player],stats:eraStats.modern,defenses:[],slow:()=>1,walkable:()=>true});assert.equal(plan.kind,'attack','Modern infantry fires at range rather than charging with a polearm');
console.log('PASS: twelve missions; withdrawal gating; historical defeats; later firearms, cadence, cover and ranged AI.');
