import {surfaceMaterial} from './visuals.js?v=0.9.6';
import {buildingRules,footprint,inside} from './fortifications.js?v=0.9.6';
import * as THREE from './vendor/three.module.js';
import {illustration,billboardRotation,billboardUp} from './illustrated.js?v=0.9.6';
import {createNavigator} from './navigation.js?v=0.9.6';
// Existing illustration style is preserved; continuous walls use matching timber and masonry geometry.
export function createEngineering(c){
 const works=[],sites=[],objects=new Set();let nextId=1;
 function asset(group,name,col,row,x,z,w,h,anchor=.12,opacity=1){const map=illustration(name,col,row),m=new THREE.MeshBasicMaterial({map,alphaTest:.3,transparent:opacity<1,opacity,side:THREE.DoubleSide}),geo=new THREE.PlaneGeometry(w,h),mesh=new THREE.Mesh(geo,m),off=billboardUp.clone().multiplyScalar((.5-anchor)*h);mesh.rotation.copy(billboardRotation);mesh.position.set(x+off.x,c.ground(x,z)+off.y+.035,z+off.z);mesh.castShadow=true;group.add(mesh);return mesh;}
 function release(group){c.root.remove(group);group.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)o.geometry.dispose();if(o.material){o.material.map?.dispose();o.material.normalMap?.dispose();o.material.dispose();}});objects.delete(group);}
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

 function validatePlan(plans,points=[],units=[],builder=null){
  if(!plans.length||plans.some(p=>!buildingRules[p.type]||![p.x,p.z,p.angle||0].every(Number.isFinite)))return{ok:false,reason:'Nejprve vyber platné staveniště.'};
  const existing=works.filter(w=>w.active||w.pending),count=existing.length+plans.length;
  if(count>40)return{ok:false,reason:'Limit pevnosti je 40 staveb a úseků.'};
  for(const type of ['barracks','warehouse'])if(existing.filter(w=>w.type===type).length+plans.filter(p=>p.type===type).length>2)return{ok:false,reason:'Nejvýše dvě kasárna a dva sklady.'};
  const bars=plans.map(footprint);
  for(const [i,p]of plans.entries()){
   if(!buildingRules[p.type]||!Number.isFinite(p.x)||!Number.isFinite(p.z)||Math.abs(p.x)>38||Math.abs(p.z)>27)return{ok:false,reason:'Stavbu umísti dál od okraje bojiště.'};
   const b=bars[i];for(let a=-b.length/2+.25;a<b.length/2;a+=.65)for(let d=-b.depth/2;d<=b.depth/2;d+=.5){const x=p.x+Math.cos(b.angle)*a+Math.sin(b.angle)*d,z=p.z-Math.sin(b.angle)*a+Math.cos(b.angle)*d;if(!c.walkable(x,z)||existing.some(w=>w.bars.some(q=>inside(x,z,q,.05)))||bars.slice(0,i).some(q=>inside(x,z,q,-.05)))return{ok:false,reason:'Staveniště protíná překážku nebo jinou stavbu.'};if(Math.abs(c.ground(x,z)-c.ground(p.x,p.z))>1.4)return{ok:false,reason:'Svah je příliš prudký.'};}
   if(units.some(u=>u!==builder&&inside(u.x,u.z,b,.65)))return{ok:false,reason:'Přesuň oddíl ze staveniště.'};
  }
  // Pending plans reserve their future footprint too. A friendly gate keeps an enclosure accessible.
  const reserved=existing.filter(w=>w.pending).flatMap(w=>w.bars),was=reserved.map(b=>b.active),origin=points[0],before=origin?points.slice(1).filter(p=>c.route(...origin,...p).length):[];
  for(const b of reserved)b.active=true;for(const b of bars)b.active=true;c.defenses.push(...bars);
  try{const route=createNavigator(c.walkable);if(before.some(p=>!route(...origin,...p).length))return{ok:false,reason:'Uzavřel bys cestu k oddílu nebo cíli. Nech otvor pro bránu.'};}
  finally{for(const [i,b]of reserved.entries())b.active=was[i];for(const b of bars)c.defenses.splice(c.defenses.indexOf(b),1);}
  return{ok:true};
 }
 function wallMeshes(group,p,era){
  const r=buildingRules[p.type],field=era==='rifles'||era==='modern',stone=p.type==='stone';let material;
  if(stone||field){material=surfaceMaterial(field?'brown_mud_03':'rocky_terrain_02',{color:field?'#918370':'#c4bb9e',scale:field?2:1.7,relief:.7});material.map=material.map.clone();material.normalMap=material.normalMap.clone();}
  else{const canvas=document.createElement('canvas');canvas.width=128;canvas.height=256;const ctx=canvas.getContext('2d');ctx.fillStyle='#786344';ctx.fillRect(0,0,128,256);for(let i=0;i<240;i++){ctx.fillStyle=i%2?'#a08a5a55':'#30291c55';ctx.fillRect((i*53)%128,(i*97)%256,1+(i%2),20+(i*17)%80);}const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;material=new THREE.MeshStandardMaterial({map,roughness:1,color:'#d7bd8e',emissive:'#695131',emissiveIntensity:.38});}
  material.transparent=true;material.opacity=.35;const meshes=[],base=c.ground(p.x,p.z),add=(geo,pos)=>{const m=new THREE.Mesh(geo,material);m.position.set(...pos);m.rotation.y=p.angle;m.castShadow=true;m.receiveShadow=true;group.add(m);meshes.push(m);return m;};
  if(stone||field){const height=field?1.6:2.8;add(new THREE.BoxGeometry(4.04,height,field?1.1:r.depth),[p.x,base+height/2,p.z]);if(!field)for(let i=0;i<5;i++){const a=-1.7+i*.85;add(new THREE.BoxGeometry(.5,.65,r.depth+.1),[p.x+Math.cos(p.angle)*a,base+height+.3,p.z-Math.sin(p.angle)*a]);}}
  else{for(const [geo,y]of [[new THREE.CylinderGeometry(.15,.19,2.6,7),1.3],[new THREE.ConeGeometry(.15,.4,7),2.8]]){const m=new THREE.InstancedMesh(geo,material,14),matrix=new THREE.Matrix4();for(let i=0;i<14;i++){const a=-1.87+i*.288,x=p.x+Math.cos(p.angle)*a,z=p.z-Math.sin(p.angle)*a;matrix.makeTranslation(x,c.ground(x,z)+y,z);m.setMatrixAt(i,matrix);}m.castShadow=true;m.receiveShadow=true;group.add(m);meshes.push(m);}for(const y of [.75,1.85]){const offset=.23;add(new THREE.BoxGeometry(4.06,.18,.18),[p.x+Math.sin(p.angle)*offset,base+y,p.z+Math.cos(p.angle)*offset]);}}
  return meshes;
 }
 function addBuilding(p,era){const r=buildingRules[p.type],group=new THREE.Group();c.root.add(group);objects.add(group);const b=footprint(p),w={...p,id:'building-'+nextId++,hp:r.hp,maxHP:r.hp,active:false,pending:true,bars:[b],group,meshes:[],queue:[],cool:0};
  const modern=era==='modern',field=era==='rifles'||modern;let name='fortress',col=r.col,row=r.row,height=r.height;
  if(p.type==='wall'){name='props';col=2;row=modern?1:0;height=2.7;}
  if(field&&p.type==='stone'){name='props';col=2;row=modern?1:0;height=3.3;}
  if(modern&&p.type==='tower'){col=2;row=1;height=3.5;}
  // Period barracks and stores are modest timber field buildings; the bunker appears only in 1945.
  if(['wall','stone'].includes(p.type))w.meshes.push(...wallMeshes(group,p,era));else w.meshes.push(asset(group,name,col,row,p.x,p.z,r.width,height,.12,.35));b.label=p.type==='gate'?'U brány':'Za opevněním';c.defenses.push(b);
  const anchor=new THREE.Group();anchor.position.set(p.x,c.ground(p.x,p.z),p.z);group.add(anchor);w.effectGroup=anchor;
  const bar=new THREE.Mesh(new THREE.PlaneGeometry(3,.12),new THREE.MeshBasicMaterial({color:'#a4bf87',depthTest:false}));bar.position.set(p.x,c.ground(p.x,p.z)+height*.8,p.z);bar.rotation.copy(billboardRotation);bar.renderOrder=12;group.add(bar);w.bar=bar;works.push(w);return w;
 }
 function addSite(p){const group=new THREE.Group();c.root.add(group);objects.add(group);asset(group,'props',p.kind==='camp'?0:1,0,p.x,p.z,p.kind==='camp'?6.5:2.7,p.kind==='camp'?5.5:2.5,p.kind==='camp'?.16:.1);const geo=new THREE.RingGeometry(3.8,3.95,48);geo.rotateX(-Math.PI/2);const ring=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:'#d0bb86',transparent:true,opacity:.65,depthWrite:false}));ring.position.set(p.x,c.ground(p.x,p.z)+.08,p.z);group.add(ring);const v={group,ring};sites.push(v);return v;}

 function updateSupplyRoute(v,route,connected){if(!v.supplyLine){v.supplyLine=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineDashedMaterial({color:'#b6ca8b',transparent:true,opacity:.6,dashSize:.65,gapSize:.35,depthWrite:false}));v.group.add(v.supplyLine);}const line=v.supplyLine;line.visible=route.length>1;if(!line.visible)return;const points=[];for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));for(let n=0;n<=steps;n++){const x=a[0]+(b[0]-a[0])*n/steps,z=a[1]+(b[1]-a[1])*n/steps;points.push(new THREE.Vector3(x,c.ground(x,z)+.13,z));}}line.geometry.dispose();line.geometry=new THREE.BufferGeometry().setFromPoints(points);line.material.color.set(connected?'#bfd395':'#df9a70');line.computeLineDistances();
 }
 function updateSite(v,owner,contested,progress){v.ring.material.color.set(contested?'#e1ae63':owner==='player'?'#a4bf87':owner==='enemy'?'#c27662':'#d0bb86');v.ring.material.opacity=.45+progress*.45;}
 function reset(){for(const w of works)removeWork(w);works.length=0;for(const v of sites)if(objects.has(v.group))release(v.group);sites.length=0;}
 return{works,sites,validatePlan,addBuilding,validate,addWork,setProgress,completeWork,removeWork,damageWork,repairWork,addSite,updateSite,updateSupplyRoute,reset};
}
