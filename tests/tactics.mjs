import assert from 'node:assert/strict';
import {coverBetween,combatModifiers,formationSlots,moraleAfterHit,present} from '../tactics.js';
import {createNavigator} from '../navigation.js';
const wagon=[{x:0,z:0,length:4,depth:1.8,angle:Math.PI/2,type:'wagon'}];
assert(coverBetween({x:5,z:0},{x:-3,z:0},wagon).ranged<.5,'wagon intercepts fire');
assert.equal(coverBetween({x:5,z:12},{x:-3,z:12},wagon).ranged,1,'unobstructed fire gets no cover reduction');
const horse={type:'knight',chargeDistance:9,morale:100,x:3,z:0},pike={type:'pike',hold:true,moving:false,x:0,z:0};
const braced=combatModifiers(horse,pike,()=>0,{ranged:1,melee:1});
assert.equal(braced.counter,25,'braced polearms counter a charge');
assert(braced.multiplier<combatModifiers(horse,{...pike,hold:false},()=>0,{ranged:1,melee:1}).multiplier);
assert(formationSlots('bow','line').at(-1)[0]>formationSlots('bow','column').at(-1)[0],'line is wider than column');
assert(moraleAfterHit(30,20,100)<23,'a substantial hit can break shaken troops');
assert(!present({hp:50,escaped:true}),'escaped troops no longer contest a mission');
const walkable=(x,z)=>!(Math.abs(x)<1.2&&Math.abs(z)<3),plan=createNavigator(walkable),path=plan(-7,0,7,0);
assert(path.length>=2,'route has to go around the barricade');let previous=[-7,0];
for(const p of path){for(let i=0;i<=40;i++)assert(walkable(previous[0]+(p[0]-previous[0])*i/40,previous[1]+(p[1]-previous[1])*i/40),'every path segment stays out of the obstacle');previous=p;}
assert.deepEqual(createNavigator(()=>false)(0,0,5,5),[],'fully blocked map fails without a loop');
console.log('PASS: cover, charge, bracing, formations, morale, escape and obstacle navigation.');
