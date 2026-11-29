import assert from 'node:assert/strict';
import {missions} from '../campaign.js';
import {operations} from '../operations.js';
import {unitVisualProfile} from '../visual-profiles.js';
import {unitFeet} from '../unit-frames.js';
for(const m of missions){
 const roles=[...m.friendly.map(x=>[x[0],false]),...operations[m.id].flatMap(p=>p.groups.flatMap(g=>g.types.map(t=>[t,true]))),...['pike','bow','gun'].map(t=>[t,false])];
 for(const [type,enemy]of roles){const p=unitVisualProfile(m.era,type,enemy);assert(p.directional,m.id+' '+type+' must use directional artwork');assert.equal(unitFeet[p.atlas].length,4);for(const row of unitFeet[p.atlas]){assert.equal(row.length,6);assert(row.every(x=>x>=0&&x<.3),'Sensible ground anchors in '+p.atlas);}
 if(m.era==='modern')assert(p.atlas.startsWith('modern-'),'1945 must never use medieval weapons');
 if(m.era==='rifles')assert(p.atlas.startsWith('rifles-'),'1866 must keep its own uniforms');
 if(m.era==='pikeShot')assert(p.atlas.startsWith('pikeShot-'),'17th-century units must keep matchlocks and pikes');
 }
}
assert.notEqual(unitVisualProfile('modern','gun',false).atlas,unitVisualProfile('modern','pike',false).atlas,'SMG and rifle stay distinct');
assert.notEqual(unitVisualProfile('modern','crossbow',true).atlas,unitVisualProfile('modern','enemy',true).atlas,'Enemy SMG and rifle stay distinct');
assert.notEqual(unitVisualProfile('rifles','bow',false).atlas,unitVisualProfile('rifles','pike',false).atlas,'Jager remains distinct from line infantry');
console.log('PASS: directional art and complete grounded frames for every live role in all 12 missions; period uniforms, rifle/SMG and Jager distinctions.');
