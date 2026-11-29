import assert from 'node:assert/strict';
import {createFieldCommand} from '../field-command.js';
import {enemyPlan} from '../commander.js';
const make=(modern=false,teleport=true)=>{let time=0,money=300;const events=[],units=[],works=[],mission={id:'test',rally:[-20,0],urban:modern,friendly:[]},stats={pike:{range:modern?22:2.6},bow:{range:20},gun:{range:12},enemy:{range:3},crossbow:{range:20}};
const engineering={works,validate:()=>({ok:true}),addWork(x,z){const w={x,z,id:works.length+1,pending:true,active:false,hp:200,maxHP:200};works.push(w);return w;},setProgress(){},completeWork(w){if(this.blocked)return false;w.active=true;w.pending=false;return true},removeWork(w){w.active=false;w.pending=false},repairWork(w){w.hp=w.maxHP},addSite:()=>({}),updateSite(){},reset(){works.length=0}};
const world={engineering,lineOfSight:()=>true,route:(x,z,a,b)=>[[a,b]]};const engine=createFieldCommand({mission,world,units,stats,time:()=>time,supplies:()=>money,spend:n=>money>=n?(money-=n,true):false,gain:n=>money=Math.min(300,money+n),event:e=>events.push(e),freePoint:(x,z)=>[x,z],order(u,x,z){engine.cancel(u,'move',false);if(teleport){u.x=x;u.z=z;}u.route=[[x,z]];return true;}});
const add=(type='pike',enemy=false,x=-20,z=0)=>{const u={id:units.length+1,type,enemy,x,z,hp:100,maxHP:100,morale:100,ammo:modern?20:null,maxAmmo:20,route:[],hold:false,moving:false,routing:false};units.push(u);engine.register(u);return u;};
const step=(n,dt=.1)=>{for(let i=0;i<Math.round(n/dt);i++){time+=dt;engine.tick(dt);for(const u of units.filter(u=>!u.enemy&&u.hp>0))engine.tickUnit(u,dt);}};
return{engine,units,works,stats,world,add,step,get money(){return money},set money(v){money=v},get time(){return time}};};
{
 const c=make(true),u=c.add(),foe=c.add('enemy',true,-10,0);assert(c.engine.execute(u,'strike').ok);assert.equal(c.engine.state(u).energy,65);assert.equal(c.engine.modifiers(u).damage,1.6);assert.equal(c.engine.modifiers(u).ammo,2);assert(!c.engine.execute(u,'strike').ok,'Cooldown prevents repeated salvos');c.engine.afterAttack(u,foe);assert.equal(c.engine.modifiers(u).damage,1);assert.equal(c.money,300,'Active orders use energy, not hidden supply costs');
 assert(c.engine.execute(u,'cover').ok);c.engine.afterAttack(u,foe);assert.equal(c.engine.modifiers(foe).speed,.72);c.step(3.2);assert.equal(c.engine.modifiers(foe).speed,1,'Suppression expires');
}
{
 const c=make(),u=c.add();assert(c.engine.execute(u,'cover').ok);assert.equal(c.engine.modifiers(u).incoming,.62);u.moving=true;assert.equal(c.engine.modifiers(u).incoming,1,'Moving loses stationary protection');u.moving=false;c.step(12.2);assert.equal(c.engine.modifiers(u).incoming,1);
}
{
 const c=make(true),u=c.add();u.hp=40;u.morale=40;u.ammo=1;assert(c.engine.execute(u,'recover').ok);assert.equal(c.money,265);c.step(5);assert.equal(u.hp,40,'No instant healing before work completes');c.step(5.2);assert.equal(u.hp,70);assert.equal(u.ammo,20);assert.equal(u.morale,65);
 u.hp=30;assert(c.engine.execute(u,'recover').ok);c.step(3);const paid=c.money;c.engine.cancel(u,'move');assert(c.money>paid&&c.money<paid+35,'Refund is partial, never a resale profit');const hp=u.hp;c.step(12);assert.equal(u.hp,hp,'Canceled work cannot finish later');
}
{
 const c=make(),u=c.add();assert(!c.engine.execute(u,'build',{x:0,z:0}).ok,'Cannot build remotely');assert.equal(c.money,300);assert(!c.engine.execute(u,'build',{x:NaN,z:0}).ok,'Invalid coordinates cannot debit resources');
 assert(c.engine.execute(u,'build',{x:-22,z:0}).ok);assert.equal(c.money,250);c.step(12.2);assert(c.works[0].active);c.works[0].hp=45;assert(c.engine.execute(u,'repair').ok);c.step(8.2);assert.equal(c.works[0].hp,200);
 c.works.push({active:true},{pending:true});assert(!c.engine.available(u,'build').ok,'Three active/pending works cap');
}
{
 const c=make(false,false),u=c.add('pike',false,-20,-6);assert(c.engine.execute(u,'build',{x:-20,z:0}).ok);u.z=-1.2;c.step(1);assert.equal(c.engine.state(u).job.progress,0,'A builder approaching along a wing must reach the safe middle first');u.z=-.3;c.world.engineering.blocked=true;c.step(12.2);assert(c.engine.state(u).job.waiting,'Blocked completion is explicit instead of a silent stall');assert(!c.works[0].active);c.world.engineering.blocked=false;c.step(.3);assert(c.works[0].active,'Construction resumes once the footprint clears');
}
{
 const c=make(),u=c.add();u.hp=20;assert(c.engine.execute(u,'recover').ok);c.add('enemy',true,-19,0);c.step(.1);assert.equal(c.engine.state(u).job,null,'Threat interrupts unsafe work');assert.equal(u.hp,20);assert(c.money<300,'Interrupted work still costs resources');
 c.money=5;assert(!c.engine.execute(u,'recover').ok);assert.equal(c.money,5,'Invalid actions do not debit money');
}
{
 const c=make(),u=c.add();c.money=0;const p=c.engine.posts[0];u.x=p.x;u.z=p.z;const foe=c.add('enemy',true,p.x,p.z);c.step(10);assert.equal(p.owner,'neutral','Contested post cannot be captured');foe.x=40;foe.z=25;c.step(9.2);assert.equal(p.owner,'player');assert(c.money>=35&&c.money<36);const amount=c.money;c.step(10);assert(Math.abs(c.money-amount-4.5)<.01,'Owned uncontested point produces supply');assert(c.engine.supplyPoint(u));const safe=c.money;foe.x=p.x+10;foe.z=p.z;c.step(1);assert.equal(c.money,safe,'A threatened site cannot quietly produce supplies');foe.x=40;foe.z=25;
 u.x=-40;u.z=28;foe.x=p.x;foe.z=p.z;c.step(9.3);assert.equal(p.owner,'enemy');const held=c.money;c.step(2);assert.equal(c.money,held,'Enemy-owned post stops income');foe.x=40;foe.z=25;u.x=p.x;u.z=p.z;c.step(9.3);assert.equal(p.owner,'player');assert(c.money-held<1,'Recapture never repeats first-capture reward');
}
{
 const player={id:1,type:'bow',enemy:false,x:0,z:2.25,hp:100,morale:100},enemy={id:4,type:'crossbow',enemy:true,x:10,z:0,hp:100,morale:100},bar={x:5,z:2.25,length:2.2,depth:.65,angle:Math.PI/2,type:'field',active:true},work={x:5,z:2.25,hp:200,active:true,bars:[bar]};
 const c={units:[player,enemy],stats:{crossbow:{range:20}},works:[work],posts:[],defenses:[bar],slow:()=>1,walkable:()=>true,lineOfSight:()=>true};assert.equal(enemyPlan(enemy,c).kind,'breach','AI can target an actual player-built cover');c.lineOfSight=()=>false;assert.notEqual(enemyPlan(enemy,c).kind,'breach','Cover behind a building cannot be shot through it');c.lineOfSight=()=>true;
 c.works=[];c.defenses=[];c.posts=[{x:0,z:16,owner:'player'}];player.x=-15;player.z=0;assert.equal(enemyPlan(enemy,c).reason,'Lehký oddíl napadá skladiště');enemy.x=0;enemy.z=16;assert.equal(enemyPlan(enemy,c).kind,'hold','Raider remains long enough to capture');
}
console.log('PASS: energy/cooldowns, real combat modifiers, suppression expiry, delayed recovery, interruption and partial refunds, construction/repair, three-cover cap, contested capture, supply income, no recapture farming and responsive AI.');
