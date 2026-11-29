import {directionalAtlases} from './visual-profiles.js?v=0.9.5';
import * as THREE from './vendor/three.module.js';
const atlases=new Map();
const specialLayouts={'fortress':[3,2],...Object.fromEntries(directionalAtlases.map(name=>[name,[6,4]])),'winter-surfaces':[2,2],'sudomer-surfaces':[2,2],'sudomer-banks':[3,3],'sudomer-pike':[6,4],'sudomer-bow':[6,4],'sudomer-gun':[6,4],'sudomer-knight':[6,4]};
export function atlasTexture(name){const t=atlases.get(name);if(!t)throw new Error('Missing atlas '+name);return t;}
export async function loadIllustrations(load=null,progress=null){
 const loader=new THREE.TextureLoader();let loaded=0;const names=['medieval','pikeShot','rifles','modern','village','city','nature','props',...Object.keys(specialLayouts)];progress?.(0,names.length);await Promise.all(names.map(async name=>{
 const file='../illustrated/'+name+'.webp';let t,error;for(let attempt=0;attempt<3;attempt++){try{t=await (load?load(file):loader.loadAsync(new URL('./assets/illustrated/'+name+'.webp',import.meta.url).href));break}catch(e){error=e;if(attempt<2)await new Promise(r=>setTimeout(r,250*(attempt+1)));}}if(!t)throw error;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;atlases.set(name,t);progress?.(++loaded,names.length);
 }));
}
export function illustration(name,col,row,flip=false){
 const source=atlases.get(name);if(!source)throw new Error('Missing illustrated atlas '+name);
 const t=source.clone(),cols=specialLayouts[name]?.[0]||(['village','city','nature','props'].includes(name)?3:4),rows=specialLayouts[name]?.[1]||(name==='nature'?3:['city','village','props'].includes(name)?2:6);
 const guard=name==='nature'||name==='sudomer-banks'?.03:0;t.repeat.set((flip?-1:1)*(1-2*guard)/cols,1/rows);t.offset.set((col+(flip?1-guard:guard))/cols,1-(row+1)/rows);t.needsUpdate=true;return t;
}
export function shadowProxy(material){const m=material.clone();m.colorWrite=false;m.depthWrite=false;return m;}
// Camera orientation is fixed in this RTS; instanced cutouts share a single draw per atlas cell.
export const billboardRotation=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(.46,.85,.68),new THREE.Vector3(),new THREE.Vector3(0,1,0))));
export const billboardUp=new THREE.Vector3(0,1,0).applyEuler(billboardRotation);
