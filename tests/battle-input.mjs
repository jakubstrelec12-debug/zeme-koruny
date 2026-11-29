import assert from 'node:assert/strict';
import {createBattleInput,pointSegmentDistance} from '../battle-input.js';
let taps=[],pans=[],zooms=[],hand=false;const input=createBattleInput({tap:(...p)=>taps.push(p),pan:(...p)=>pans.push(p),zoom:(...p)=>zooms.push(p),panEnabled:()=>hand});
const e=(id,x,y,type='touch',button=0)=>({pointerId:id,clientX:x,clientY:y,pointerType:type,button});
input.down(e(1,100,100));input.move(e(1,111,110));input.up(e(1,111,110));assert.equal(taps.length,1,'Natural tap jitter still selects');assert.deepEqual(taps[0].slice(0,2),[100,100],'Tap uses the intended press coordinate');assert.equal(pans.length,0);
input.down(e(1,100,100));input.move(e(1,160,180));input.up(e(1,160,180));assert.equal(taps.length,1);assert.equal(pans.length,0,'One-finger drag never pans in command mode');
input.down(e(1,100,100));input.down(e(2,180,100));input.move(e(2,210,100));input.up(e(2,210,100));input.move(e(1,120,100));input.up(e(1,120,100));assert.equal(zooms.length,1);assert.equal(taps.length,1,'Pinch release cannot become a command');
hand=true;input.down(e(1,20,20));input.move(e(1,50,40));input.move(e(1,70,60));input.up(e(1,70,60));assert.equal(pans.length,2);assert.deepEqual(pans[1],[{x:50,y:40},{x:70,y:60}],'Panning uses incremental coordinates');assert.equal(taps.length,1);hand=false;
input.down(e(1,20,20,'mouse',2));input.move(e(1,40,45,'mouse',2));input.up(e(1,40,45,'mouse',2));assert.equal(pans.length,3);assert.equal(taps.length,1);
input.down(e(1,100,100));input.up(e(1,150,160));assert.equal(taps.length,1,'A distant pointer-up without move events is not a tap');
input.down(e(1,10,10));input.cancel(e(1,10,10));assert.equal(input.active,0);assert.equal(taps.length,1);input.down(e(1,10,10));input.reset();input.up(e(1,10,10));assert.equal(taps.length,1);
assert.equal(pointSegmentDistance({x:5,y:7},{x:0,y:0},{x:10,y:0}),7);
console.log('PASS: touch jitter, intended tap location, locked command camera, incremental pan, pinch-release suppression, mouse pan, cancellation and body picking geometry.');
// Modern mobile default: dragging pans, but taps still select and pinch release stays suppressed.
let touchTaps=0,touchPans=0,touchZooms=0;const mobileInput=createBattleInput({tap:()=>touchTaps++,pan:()=>touchPans++,zoom:()=>touchZooms++,dragPanEnabled:()=>true});
mobileInput.down(e(1,40,40));mobileInput.move(e(1,49,46));mobileInput.up(e(1,49,46));assert.equal(touchTaps,1);assert.equal(touchPans,0);
mobileInput.down(e(1,40,40));mobileInput.move(e(1,80,80));mobileInput.move(e(1,90,90));mobileInput.up(e(1,90,90));assert.equal(touchPans,2);assert.equal(touchTaps,1);
mobileInput.down(e(1,40,40));mobileInput.down(e(2,120,40));mobileInput.move(e(2,150,40));mobileInput.up(e(2,150,40));mobileInput.move(e(1,70,50));mobileInput.up(e(1,70,50));assert.equal(touchZooms,1);assert.equal(touchTaps,1);assert.equal(touchPans,2);
console.log('PASS: one-finger drag-pan option, natural tap jitter, no move orders from dragging or pinch release.');
