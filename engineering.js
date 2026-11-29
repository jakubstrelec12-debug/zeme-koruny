import * as THREE from './vendor/three.module.js';
import {illustration,billboardRotation,billboardUp} from './illustrated.js?v=0.9.3r2';
import {createNavigator} from './navigation.js?v=0.9.3r2';
// All art is reused from the approved 0.9.3 assets. Only new gameplay objects are added.
export function createEngineering(c){
 const works=[],sites=[],objects=new Set();let nextId=1;
 function asset(group,name,col,row,x,z,w,h,anchor=.12,opacity=1){const map=illustration(name,col,row),m=new THREE.MeshBasicMaterial({map,alphaTest:.3,transparent:opacity<1,opacity,side:THREE.DoubleSide}),geo=new THREE.PlaneGeometry(w,h),mesh=new THREE.Mesh(geo,m),off=billboardUp.clone().multiplyScalar((.5-anchor)*h);mesh.rotation.copy(billboardRotation);mesh.position.set(x+off.x,c.ground(x,z)+off.y+.035,z+off.z);mesh.castShadow=true;group.add(mesh);return mesh;}
 function release(group){c.root.remove(group);group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map?.dispose();o.material.dispose();}});objects.delete(group);}
 const segments=(x,z,angle)=>[-1,1].map(side=>({x:x+Math.cos(angle)*side*2.25,z:z-Math.sin(angle)*side*2.25,length:2.2,depth:.65,angle,type:'field',active:false}));
 function nearSegment(x,z,b,pad=0){const dx=x-b.x,dz=z-b.z;return Math.abs(dx*Math.cos(b.angle)-dz*Math.sin(b.angle))<b.length/2+pad&&Math.abs(dx*Math.sin(b.angle)+dz*Math.cos(b.angle))<b.depth/2+pad;}
 function validate(x,z,angle,points=[],units=[],builder=null){
  if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(angle))return{ok:false,reason:'Vyber volné místo na mapě.'};
  if(x< -39||x>39||z< -28||z>28)return{ok:false,reason:'Kryt umísti dál od okraje mapy.'};
  if(works.some(w=>(w.active||w.pending)&&Math.hypot(w.x-x,w.z-z)<8))return{ok:false,reason:'Od jiného polního krytu ponech alespoň 8 m.'};
  const bars=segments(x,z,angle);for(const b of bars)for(const along of [-1.1,0,1.1])for(const across of [-.5,0,.5]){const xx=b.x+Math.cos(angle)*along+Math.sin(angle)*across,zz=b.z-Math.sin(angle)*along+Math.cos(angle)*across;if(!c.walkable(xx,zz))return{ok:false,reason:'Tady je voda, stavba nebo stávající překážka.'};if(Math.abs(c.ground(xx,zz)-c.ground(x,z))>1.25)return{ok:false,reason:'Svah je pro tento polní kryt příliš prudký.'};}
  if(units.some(u=>u!==builder&&(Math.hypot(u.x-x,u.z-z)<2.5||bars.some(b=>nearSegment(u.x,u.z,b,1)))))return{ok:false,reason:'Ve staveništi stojí jiný oddíl. Nejprve ho přesuň.'};
  const origin=points[0]||[x,z],before=points.slice(1).filter(p=>c.route(...origin,...p).length);for(const b of bars)b.active=true;c.defenses.push(...bars);
  try{const route=createNavigator(c.walkable);if(before.some(p=>!route(...origin,...p).length))return{ok:false,reason:'Kryt by přerušil cestu k oddílům nebo cíli mise.'};}
  finally{for(const b of bars)c.defenses.splice(c.defenses.indexOf(b),1);}
  return{ok:true};
 }
 function addWork(x,z,angle,type){const group=new THREE.Group();c.root.add(group);objects.add(group);const bars=segments(x,z,angle),w={id:'field-'+nextId++,x,z,angle,type,hp:200,maxHP:200,active:false,pending:true,bars,group,meshes:[]};
  for(const b of bars){const mesh=asset(group,'props',2,type==='barricade'?1:0,b.x,b.z,3.6,2.8,.22,.35);w.meshes.push(mesh);b.label=type==='barricade'?'Za barikádou':'Za polním krytem';c.defenses.push(b);}
  // Effects code targets a group's position; the art remains in world coordinates in its child group.
  const anchor=new THREE.Group();anchor.position.set(x,c.ground(x,z),z);group.add(anchor);w.effectGroup=anchor;
  const bar=new THREE.Mesh(new THREE.PlaneGeometry(3,.12),new THREE.MeshBasicMaterial({color:'#a4bf87',depthTest:false}));bar.position.set(x,c.ground(x,z)+2.8,z);bar.rotation.copy(billboardRotation);bar.renderOrder=12;group.add(bar);w.bar=bar;works.push(w);return w;
 }
 function setProgress(w,f){if(!w.pending)return;for(const m of w.meshes)m.material.opacity=.35+Math.min(1,f)*.65;w.bar.scale.x=Math.max(.01,f);}
 function completeWork(w,units=[]){if(!w.pending)return false;if(units.some(u=>w.bars.some(b=>nearSegment(u.x,u.z,b,.6))))return false;w.pending=false;w.active=true;for(const b of w.bars)b.active=true;for(const m of w.meshes){m.material.opacity=1;m.material.transparent=false;m.material.needsUpdate=true;}w.bar.scale.x=1;c.rebuild();return true;}
 function removeWork(w){if(!w)return;const changed=w.active;w.active=false;w.pending=false;for(const b of w.bars){b.active=false;const i=c.defenses.indexOf(b);if(i>=0)c.defenses.splice(i,1);}if(objects.has(w.group))release(w.group);if(changed)c.rebuild();}
 function damageWork(w,n){if(!w.active||w.hp<=0)return false;w.hp=Math.max(0,w.hp-n);if(w.hp<=0){removeWork(w);return true;}w.bar.scale.x=w.hp/w.maxHP;w.bar.material.color.set(w.hp<70?'#be7659':'#a4bf87');return false;}
 function repairWork(w){if(!w.active)return;w.hp=w.maxHP;w.bar.scale.x=1;w.bar.material.color.set('#a4bf87');}
 function addSite(p){const group=new THREE.Group();c.root.add(group);objects.add(group);asset(group,'props',1,0,p.x,p.z,2.7,2.5,.1);const geo=new THREE.RingGeometry(3.8,3.95,48);geo.rotateX(-Math.PI/2);const ring=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:'#d0bb86',transparent:true,opacity:.65,depthWrite:false}));ring.position.set(p.x,c.ground(p.x,p.z)+.08,p.z);group.add(ring);const v={group,ring};sites.push(v);return v;}
 function updateSite(v,owner,contested,progress){v.ring.material.color.set(contested?'#e1ae63':owner==='player'?'#a4bf87':owner==='enemy'?'#c27662':'#d0bb86');v.ring.material.opacity=.45+progress*.45;}
 function reset(){for(const w of works)removeWork(w);works.length=0;for(const v of sites)if(objects.has(v.group))release(v.group);sites.length=0;}
 return{works,sites,validate,addWork,setProgress,completeWork,removeWork,damageWork,repairWork,addSite,updateSite,reset};
}
