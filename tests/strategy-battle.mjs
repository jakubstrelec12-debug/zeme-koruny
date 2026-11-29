import assert from 'node:assert/strict';
import {createStrategyBattle,strategyMission,strategyCombat,strategicSites} from '../strategy-battle.js';
import {missions} from '../campaign.js';
function make(){let money=240,health=100,id=0;const units=[],events=[],works=[],posts=strategicSites.map(p=>({...p,owner:'neutral',contested:false}));const add=(type,x,z,enemy=false)=>{const u={id:++id,type,x,z,enemy,hp:150,hold:true,route:[],morale:100};units.push(u);return u};add('pike',-27,0);add('bow',-25,0);const mission=strategyMission(missions.find(m=>m.id==='vysehrad')),world={engineering:{works,addSite:()=>({}),updateSite(){}},landmarks:[],route:(x,z,a,b)=>[[a,b]]};const game=createStrategyBattle({mission,world,posts,units,createUnit:add,order:(u,x,z)=>{u.route=[[x,z]]},health:()=>health,event:x=>events.push(x),supplies:()=>money,gain:n=>money=Math.min(game.limit(),money+n),spend:n=>money>=n?(money-=n,true):false});return{game,units,events,posts,works,add,get money(){return money},set money(n){money=n},set health(n){health=n},tier2(){works.push({active:true,type:'warehouse',x:-30,z:8});posts[0].owner='player';game.tick(1);money=240;assert(game.upgradeCamp().ok);game.tick(20);assert.equal(game.tier,2);}};}
{
 const c=make();c.game.tick(10);assert.equal(c.money,240);c.posts[0].owner='player';c.game.tick(1);assert.equal(c.game.income,1.2);const enemy=c.add('enemy',-24,-7,true);c.game.tick(1);assert.equal(c.game.income,0,'Raider physically blocks the supply corridor');enemy.hp=0;c.game.tick(1);assert.equal(c.game.income,1.2);c.posts[1].owner='player';c.game.tick(1);assert.equal(c.game.income,1.2,'Wood needs a warehouse');c.works.push({type:'warehouse',active:true,x:-30,z:8});c.game.tick(1);assert.equal(c.game.income,2);
 c.money=200;assert(c.game.upgradeCamp().ok);c.game.tick(19);assert.equal(c.game.tier,1);const threat=c.add('enemy',-28,0,true);c.game.tick(5);assert.equal(c.game.tier,1,'Upgrade pauses under attack');threat.hp=0;c.game.tick(1);assert.equal(c.game.tier,2);assert.equal(c.game.armyLimit(),7);assert(c.game.training('gun').ok);assert(!c.game.training('knight').ok);c.works.push({type:'barracks',active:true,x:-30,z:-8});c.money=240;c.game.tick(1);assert(c.game.upgradeCamp().ok);c.game.tick(25);assert.equal(c.game.tier,3);assert(c.game.training('knight').ok);assert.equal(c.game.armyLimit(),10);
}
{
 const c=make();for(let n=0;n<4;n++){c.game.tick(n?75:90);assert.equal(c.game.waves,n+1);for(const u of c.units.filter(u=>u.strategyAssault))u.hp=0;}c.game.tick(.1);assert.equal(c.game.result,true);assert(c.game.resultPath.startsWith('Obrana'));
}
{
 const c=make();c.tier2();c.game.launch();c.game.tick(.1);for(const u of c.units){if(u.strategyGuard)u.hp=0;if(!u.enemy){u.x=28;u.z=-5;}}c.game.tick(19);assert.equal(c.game.result,null);c.game.tick(1.1);assert.equal(c.game.result,true);assert(c.game.resultPath.startsWith('Protiútok'));
}
{
 const c=make();c.tier2();c.game.launch();c.game.tick(.1);for(const u of c.units){if(u.strategyGuard)u.hp=0;if(!u.enemy){u.x=u.id===1?29:-28;u.z=u.id===1?17:0;}}c.game.tick(20);assert.equal(c.game.status.cut,0,'Enemy depot alone does not cut the whole supply line');c.posts[2].owner='player';c.game.tick(34);assert.equal(c.game.result,null);c.game.tick(1.1);assert.equal(c.game.result,true);assert(c.game.resultPath.startsWith('Zásobování'));
}
{
 const c=make();for(const u of c.units.filter(u=>!u.enemy)){u.x=-7;u.z=-19;}c.game.tick(75);assert(c.game.status.scout.includes('jižní'),'Scout announces the weaker flank');c.game.tick(15);assert(c.units.filter(u=>u.strategyAssault).every(u=>u.strategyWaypoint[1]===19));assert(c.events.some(e=>e.includes('Průzkum:')));c.health=0;c.game.tick(.1);assert.equal(c.game.result,false);
}
{
 const a={type:'knight',enemy:true,x:3,z:0,hp:100},b={type:'bow',enemy:false,x:0,z:0,hp:100};assert(strategyCombat(a,b,[]).multiplier>1);const guard={type:'pike',enemy:false,x:1,z:0,hp:100,hold:true};assert(strategyCombat({...a,type:'enemy'},b,[guard]).guard);const target={type:'enemy',x:0,z:4,hp:100};assert(strategyCombat(a,{...b,type:'pike',target},[]).flank);assert(strategyCombat({...a,type:'gun'},{...b,type:'knight'},[]).multiplier>1);
}
console.log('PASS connected resource economy, blockade, warehouse dependency, paid interruptible camp tiers, roster/army caps, three distinct victories, adaptive announced flank and role/support bonuses');
