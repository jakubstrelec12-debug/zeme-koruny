import {buildingRules,buildingName,inside} from './fortifications.js?v=0.9.6';
import {present} from './tactics.js?v=0.9.6';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),limit=(v,a,b)=>Math.max(a,Math.min(b,v));
export const commandRules={strike:{energy:35,cooldown:26},cover:{energy:25,cooldown:30},regroup:{cost:10,duration:6},recover:{cost:35,duration:10},build:{cost:50,duration:12},repair:{cost:25,duration:8}};
export function createFieldCommand(c){
 const posts=[];let closed=false;
 const alive=()=>c.units.filter(present),foes=u=>alive().filter(v=>v.enemy!==u.enemy&&!v.routing),danger=(u,r=12)=>foes(u).some(v=>dist(v,u)<r),now=()=>c.time();
 const state=u=>u.tactics||(u.tactics={energy:100,mode:null,until:0,cooldowns:{strike:0,cover:0},job:null,suppressedUntil:0});
 function usablePost(u){return posts.find(p=>p.owner===(u.enemy?'enemy':'player')&&!p.contested&&dist(p,u)<5&&!danger(u,12));}
 function warehouse(u){return c.world.engineering.works.find(w=>w.active&&w.type==='warehouse'&&dist(w,u)<7&&!danger(u));}
 const atRear=u=>!!warehouse(u)||Math.hypot(u.x-c.mission.rally[0],u.z-c.mission.rally[1])<8||!!usablePost(u);
 function targetFor(u){const reach=c.stats[u.type].range>4?c.stats[u.type].range:18;const list=foes(u).filter(v=>!v.routing&&dist(v,u)<=reach&&c.world.lineOfSight(u,v));return list.includes(u.target)?u.target:list.sort((a,b)=>dist(a,u)-dist(b,u))[0];}
 function repairTarget(u){return c.world.engineering.works.filter(w=>w.active&&w.hp<w.maxHP&&dist(w,u)<7).sort((a,b)=>dist(a,u)-dist(b,u))[0];}
 function available(u,id){
  if(!u||u.enemy||!present(u))return{ok:false,reason:'Vyber vlastní oddíl.'};if(u.routing)return{ok:false,reason:'Oddíl se musí nejprve znovu seřadit.'};const s=state(u),rule=commandRules[id];if(!rule)return{ok:false,reason:'Neznámý rozkaz.'};
  if(s.job)return{ok:false,reason:'Oddíl už pracuje. Nejprve dokonči nebo zruš práci.'};
  if(rule.cost&&c.supplies()<rule.cost)return{ok:false,reason:'Chybí zásoby: potřebuješ '+rule.cost+' ◈.'};
  if(rule.energy&&s.energy<rule.energy)return{ok:false,reason:'Chybí výdrž: potřebuješ '+rule.energy+'.'};
  const wait=(s.cooldowns[id]||0)-now();if(wait>0)return{ok:false,reason:'Znovu za '+Math.ceil(wait)+' s.'};
  if(id==='strike'){if(!targetFor(u))return{ok:false,reason:c.stats[u.type].range>4?'Žádný nepřítel v dostřelu a přímém výhledu.':'Žádný nepřítel do 18 m a v přímém výhledu.'};if(u.ammo!==null&&u.ammo<2)return{ok:false,reason:'Potřebuješ alespoň dvě salvy munice.'};}
  if(id==='cover'&&c.stats[u.type].range>4&&(!targetFor(u)||u.ammo===0))return{ok:false,reason:'Pro krycí palbu potřebuješ munici a cíl v dostřelu.'};
  if(['regroup','recover','build','repair'].includes(id)&&danger(u,12))return{ok:false,reason:'Nejprve se vzdal od nepřítele alespoň 12 m.'};
  if(id==='regroup'&&u.morale>=99&&s.energy>=95)return{ok:false,reason:'Oddíl má plnou výdrž i morálku.'};
  if(id==='recover'&&!atRear(u))return{ok:false,reason:'Doplňování je možné u záloh nebo vlastního skladiště.'};
  if(id==='recover'&&u.hp>=u.maxHP&&u.morale>=95&&(u.ammo===null||u.ammo===u.maxAmmo))return{ok:false,reason:'Oddíl je v plném stavu.'};
  if(id==='build'&&c.world.engineering.works.filter(w=>(w.active||w.pending)&&!buildingRules[w.type]).length>=3)return{ok:false,reason:'Současně můžeš mít nejvýše tři polní kryty.'};
  if(id==='repair'&&!repairTarget(u))return{ok:false,reason:'Přesuň se do 7 m od poškozeného polního krytu.'};
  return{ok:true,reason:rule.cost?rule.cost+' ◈ · '+rule.duration+' s':rule.energy+' výdrže · obnova '+rule.cooldown+' s'};
 }
 function cancel(u,reason='Práce zrušena',notify=true){const s=state(u),j=s.job;if(!j)return false;const fraction=1-Math.min(1,j.progress/j.duration),refund=Math.floor(j.cost*fraction*.6);if(j.work)c.world.engineering.removeWork(j.work);for(const q of s.queue||[]){c.world.engineering.removeWork(q.work);c.gain(Math.floor(q.cost*.6));}s.queue=[];s.job=null;if(refund)c.gain(refund);if(notify)c.event(reason+(refund?' · vráceno '+refund+' ◈.':'.'));return true;}

 function buildSpot(u,w){const b=w.bars[0],candidates=[];for(const side of [-1,1])for(const along of [0,-b.length/2-1,b.length/2+1]){const across=side*(b.depth/2+1.1),x=w.x+Math.cos(b.angle)*along+Math.sin(b.angle)*across,z=w.z-Math.sin(b.angle)*along+Math.cos(b.angle)*across;candidates.push({x,z});}return candidates.sort((a,b)=>dist(a,u)-dist(b,u)).find(p=>c.world.walkable(p.x,p.z)&&c.world.route(u.x,u.z,p.x,p.z).length);}
 function beginConstruction(u,j){const spot=buildSpot(u,j.work);if(!spot||!c.order(u,spot.x,spot.z,null,true))return false;j.x=spot.x;j.z=spot.z;state(u).job=j;return true;}
 function construct(u,plans){
  if(!u||u.enemy||!present(u)||u.routing)return{ok:false,reason:'Vyber bojeschopný vlastní oddíl.'};
  const s=state(u);if(s.job)return{ok:false,reason:'Oddíl už pracuje. Dokonči nebo zruš jeho práci.'};if(danger(u))return{ok:false,reason:'Nejprve se vzdal od nepřítele alespoň 12 m.'};
  const points=[c.mission.rally,...c.units.filter(v=>!v.enemy&&present(v)).map(v=>[v.x,v.z]),...(c.protectedPoints?.()||[])],check=c.world.engineering.validatePlan(plans,points,c.units.filter(present),u);if(!check.ok)return check;
  const cost=plans.reduce((n,p)=>n+buildingRules[p.type].cost,0);if(c.supplies()<cost)return{ok:false,reason:'Plán stojí '+cost+' ◈. Chybí zásoby.'};
  const jobs=plans.map(p=>{const r=buildingRules[p.type];return{id:'build',cost:r.cost,duration:r.duration,progress:0,construction:true,label:buildingName(p.type,c.mission.era),work:c.world.engineering.addBuilding(p,c.mission.era)};});
  if(!beginConstruction(u,jobs[0])){for(const j of jobs)c.world.engineering.removeWork(j.work);return{ok:false,reason:'K vnějšímu okraji staveniště nevede cesta.'};}
  c.spend(cost);s.queue=jobs.slice(1);c.event('Zadána stavba: '+jobs.length+' úseků / budov · '+cost+' ◈. Oddíl je postaví postupně.');return{ok:true};
 }
 function execute(u,id,point=null){if(id==='repair'&&point?.work&&(!point.work.active||point.work.hp>=point.work.maxHP||dist(u,point.work)>=7))return{ok:false,reason:'Poškozená stavba musí být do 7 m od oddílu.'};const permission=available(u,id);if(!permission.ok)return permission;const s=state(u),rule=commandRules[id];
  if(id==='strike'||id==='cover'){
   const ranged=c.stats[u.type].range>4,target=targetFor(u);if(id==='strike'&&!ranged&&!c.order(u,target.x,target.z,target,true))return{ok:false,reason:'K cíli nevede cesta.'};
   s.energy-=rule.energy;s.cooldowns[id]=now()+rule.cooldown;s.mode=id==='strike'?(ranged?'volley':'charge'):(ranged?'suppress':'guard');s.until=now()+(id==='strike'?8:ranged?9:12);
   if(ranged||id==='cover'){u.moving=false;u.route=[];u.hold=true;u.moveOnly=false;u.target=target||null;}c.event(id==='strike'?(ranged?'Soustředěná salva připravena.':'Oddíl vyráží ke zteči.'):ranged?'Oddíl zahajuje krycí palbu.':'Oddíl se semkl do obrany.');return{ok:true};
  }
  let work=null;
  if(id==='build'){
   if(!point||!Number.isFinite(point.x)||!Number.isFinite(point.z)||Math.hypot(point.x-u.x,point.z-u.z)>8)return{ok:false,reason:'Kryt umísti do 8 m od vybraného oddílu.'};
   const protectedPoints=[c.mission.rally,...posts.map(p=>[p.x,p.z]),...c.units.filter(v=>!v.enemy&&present(v)).map(v=>[v.x,v.z]),...(c.protectedPoints?.()||[])];
   const plan=c.world.engineering.validate(point.x,point.z,Math.PI/2,protectedPoints,c.units.filter(present),u);if(!plan.ok)return plan;
   if(!c.order(u,point.x,point.z,null,true))return{ok:false,reason:'Na staveniště nevede cesta.'};
   work=c.world.engineering.addWork(point.x,point.z,Math.PI/2,c.mission.urban?'barricade':'earthwork');
  }
  if(!c.spend(rule.cost)){if(work)c.world.engineering.removeWork(work);return{ok:false,reason:'Chybí zásoby.'};}
  const target=id==='repair'?(point?.work||repairTarget(u)):null;
  if(id!=='build'){u.route=[];u.hold=true;}u.target=null;u.structure=null;
  s.job={id,cost:rule.cost,duration:rule.duration,progress:0,x:point?.x??u.x,z:point?.z??u.z,work,target};
  c.event({regroup:'Oddíl se přeskupuje a odpočívá.',recover:'Probíhá ošetření a doplnění oddílu.',build:'Oddíl připravuje polní kryt. Průchod uprostřed zůstane volný.',repair:'Oddíl opravuje polní kryt.'}[id]);return{ok:true};
 }
 function tickUnit(u,dt){const s=state(u);if(s.mode&&now()>=s.until)s.mode=null;
  s.energy=Math.min(100,s.energy+dt*(danger(u,12)?.12:u.moving?.45:usablePost(u)?2:1.1));
  const j=s.job;if(!j)return false;
  if(u.routing||!present(u)){cancel(u,'Oddíl nemůže pokračovat v práci');return false;}
  if(danger(u,12)){cancel(u,'Práci přerušil blížící se nepřítel');return false;}
  if(j.id==='repair'&&!j.target?.active){cancel(u,'Opravovaný kryt byl zničen');return false;}
  if(j.id==='build'&&Math.hypot(u.x-j.x,u.z-j.z)>.4){j.waiting=c.units.some(v=>v!==u&&!v.enemy&&present(v)&&Math.hypot(v.x-j.x,v.z-j.z)<1.8);if(j.waiting&&!j.warned){j.warned=true;c.event('Stavba čeká: odveď jiný oddíl ze středu staveniště.');}return false;}j.waiting=false;
  u.route=[];u.hold=true;u.moving=false;u.target=null;j.progress+=dt;
  if(j.work)c.world.engineering.setProgress(j.work,j.progress/j.duration);
  if(j.progress<j.duration)return true;
  if(j.id==='build'){
   if(!c.world.engineering.completeWork(j.work,c.units.filter(present))){j.progress=j.duration-.1;j.waiting=true;if(!j.warned){j.warned=true;c.event('Stavba čeká: odveď oddíl z budovaného křídla.');}return true;}
   c.event(j.construction?j.label+' dokončeno.':'Polní kryt dokončen · střelci za ním mají ochranu.');
  }else if(j.id==='repair'){if(j.target?.active)c.world.engineering.repairWork(j.target);c.event('Polní kryt opraven.');}
  else{u.morale=Math.min(100,u.morale+(j.id==='regroup'?40:25));s.energy=Math.min(100,s.energy+(j.id==='regroup'?55:35));if(j.id==='recover'){u.hp=Math.min(u.maxHP,u.hp+u.maxHP*.3);if(u.ammo!==null)u.ammo=u.maxAmmo;}c.event(j.id==='regroup'?'Oddíl znovu nabral síly a odvahu.':'Oddíl ošetřen a doplněn.');}
  s.job=null;if(s.queue?.length){const next=s.queue.shift(),remaining=s.queue;s.queue=[];if(beginConstruction(u,next))s.queue=remaining;else{c.world.engineering.removeWork(next.work);c.gain(Math.floor(next.cost*.6));for(const q of remaining){c.world.engineering.removeWork(q.work);c.gain(Math.floor(q.cost*.6));}c.event('Další stavba je nedostupná. Uvolni cestu a zadej ji znovu.');}}return true;
 }
 function modifiers(u){const s=state(u),active=s.mode&&now()<s.until;return{speed:(s.suppressedUntil>now()?.72:1)*(active&&s.mode==='charge'?1.35:active&&s.mode==='guard'?.65:1),damage:(s.suppressedUntil>now()?.85:1)*(active&&s.mode==='volley'?1.6:active&&s.mode==='charge'?1.3:active&&s.mode==='suppress'?.65:active&&s.mode==='guard'?.8:1),incoming:active&&s.mode==='guard'&&!u.moving?.62:active&&s.mode==='charge'?1.18:1,shock:active&&s.mode==='volley'?8:active&&s.mode==='suppress'?7:0,ammo:active&&s.mode==='volley'?2:1};}
 function afterAttack(a,b){const s=state(a);if(s.mode==='suppress'&&now()<s.until)state(b).suppressedUntil=now()+3;if(s.mode==='volley')s.mode=null;}
 function register(u){state(u);}
 function tick(dt){if(closed)return;
  for(const p of posts){const friendly=alive().some(u=>!u.enemy&&!u.routing&&dist(u,p)<4.2),hostile=alive().some(u=>u.enemy&&!u.routing&&dist(u,p)<5.3);p.threatened=alive().some(u=>!u.routing&&u.enemy===(p.owner==='player')&&p.owner!=='neutral'&&dist(u,p)<12);p.contested=friendly&&hostile||p.threatened;const side=friendly&&!hostile?'player':hostile&&!friendly?'enemy':null;
   if(side&&side!==p.owner){if(p.capturing!==side){p.capturing=side;p.progress=0;c.event(side==='player'?'Oddíl zajišťuje skladiště '+p.name+' · udrž bod 9 s.':'Nepřítel přebírá skladiště '+p.name+' · zasáhni, než ho obsadí.');}p.progress+=dt;if(p.progress>=9){p.owner=side;p.progress=0;p.capturing=null;if(side==='player'&&!p.claimed){p.claimed=true;c.gain(c.mission.siteBonus??35);}c.event(side==='player'?'Skladiště '+p.name+' zajištěno · příjem zásob a předsunuté doplňování.':'Nepřítel obsadil skladiště '+p.name+'.');}}
   else{p.progress=Math.max(0,p.progress-dt*.6);if(!p.progress)p.capturing=null;}
   if(p.owner==='player'&&!hostile&&!p.threatened)c.gain(dt*(c.mission.siteIncome??.45));
   if(p.owner==='enemy'&&!friendly&&!p.threatened)for(const u of alive().filter(u=>u.enemy&&dist(u,p)<5)){u.morale=Math.min(100,u.morale+dt*1.2);}
   c.world.engineering.updateSite(p.visual,p.owner,p.contested,p.progress/9);
  }
 }
 if(c.mission.siteSpecs){for(const spec of c.mission.siteSpecs){const point=c.freePoint(spec.x,spec.z);if(!point)throw new Error('Resource site cannot be placed: '+spec.name);const p={...spec,x:point[0],z:point[1],owner:'neutral',progress:0,capturing:null,claimed:false,contested:false};p.visual=c.world.engineering.addSite(p);posts.push(p);}}
 else for(const [i,side]of [-1,1].entries()){
  const desired=c.mission.urban?[-21,side*11.5]:[Math.max(-29,c.mission.rally[0]+4),side*16],candidates=[desired,[Math.max(-31,c.mission.rally[0]-6),side*15],[-34,side*13],[-29,side*23]];let point=null;for(const candidate of candidates){const p=c.freePoint(...candidate);if(p&&!(c.mission.friendly||[]).some(([,x,z])=>Math.hypot(x-p[0],z-p[1])<6.5)&&c.world.route(...c.mission.rally,...p).length&&!posts.some(v=>Math.hypot(v.x-p[0],v.z-p[1])<12)){point=p;break;}}
  if(!point)continue;
  const p={id:i+1,name:i?'B':'A',x:point[0],z:point[1],owner:'neutral',progress:0,capturing:null,claimed:false,contested:false};p.visual=c.world.engineering.addSite(p);posts.push(p);
 }
 return{posts,register,available,construct,execute,cancel,tickUnit,tick,modifiers,afterAttack,atRear,supplyPoint:u=>usablePost(u)||warehouse(u),state,targetFor,
 status(u){const s=state(u);return{energy:Math.round(s.energy),mode:s.mode&&now()<s.until?s.mode:null,seconds:s.mode?Math.max(0,Math.ceil(s.until-now())):0,job:s.job?{id:s.job.id,label:s.job.label,queued:s.queue?.length||0,waiting:!!s.job.waiting,seconds:Math.max(0,Math.ceil(s.job.duration-s.job.progress))}:null};},
 dispose(){closed=true;for(const u of c.units)if(u.tactics?.job)cancel(u,'',false);c.world.engineering.reset();}
 };
}
