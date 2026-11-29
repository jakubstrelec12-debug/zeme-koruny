import assert from 'node:assert/strict';
import {idleBuilders,createControlGuide} from '../mobile-controls.js';
const unit=(id,x=0,extra={})=>({id,x,z:0,hp:100,enemy:false,route:[],routing:false,...extra});
const units=[unit(1),unit(2,1,{route:[[10,0]]}),unit(3,2,{tactics:{job:{id:'build'}}}),unit(4,3,{routing:true}),unit(5,4,{hp:0}),unit(6,20),unit(7,30,{enemy:true}),unit(8,-20)];
const present=u=>u.hp>0;
assert.deepEqual(idleBuilders(units,[{x:0,z:0}],present).map(u=>u.id),[1,8],'Auto assignment never steals moving, working, routed or nearby fighting squads');
const guide=createControlGuide();assert.equal(guide.event('move'),0);assert.equal(guide.event('select'),1);assert.equal(guide.event('build','wrong'),1);assert.equal(guide.event('move'),2);assert.equal(guide.event('build','work-1'),2);assert.equal(guide.event('complete','wrong'),2);assert.equal(guide.event('complete','work-1'),3,'Tutorial waits for actual construction completion');
console.log('PASS idle safe builder selection and tutorial completion from real gameplay events');
