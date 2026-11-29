import * as THREE from './vendor/three.module.js';
const atlases=new Map();
const specialLayouts={'sudomer-surfaces':[2,2],'sudomer-banks':[3,3],'sudomer-pike':[6,4],'sudomer-bow':[6,4],'sudomer-gun':[6,4],'sudomer-knight':[6,4]};
export function atlasTexture(name){const t=atlases.get(name);if(!t)throw new Error('Missing atlas '+name);return t;}
export async function loadIllustrations(load=null){
 const loader=new THREE.TextureLoader();await Promise.all(['medieval','pikeShot','rifles','modern','village','city','nature','props',...Object.keys(specialLayouts)].map(async name=>{
 const file='../illustrated/'+name+'.webp';const t=await (load?load(file):loader.loadAsync(new URL('./assets/illustrated/'+name+'.webp',import.meta.url).href));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;atlases.set(name,t);
 }));
}
export function illustration(name,col,row,flip=false){
 const source=atlases.get(name);if(!source)throw new Error('Missing illustrated atlas '+name);
 const t=source.clone(),cols=specialLayouts[name]?.[0]||(['village','city','nature','props'].includes(name)?3:4),rows=specialLayouts[name]?.[1]||(name==='nature'?3:['city','village','props'].includes(name)?2:6);
 t.repeat.set((flip?-1:1)/cols,1/rows);t.offset.set((col+(flip?1:0))/cols,1-(row+1)/rows);t.needsUpdate=true;return t;
}
export function shadowProxy(material){const m=material.clone();m.colorWrite=false;m.depthWrite=false;return m;}
// Camera orientation is fixed in this RTS; instanced cutouts share a single draw per atlas cell.
export const billboardRotation=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(.46,.85,.68),new THREE.Vector3(),new THREE.Vector3(0,1,0))));
export const billboardUp=new THREE.Vector3(0,1,0).applyEuler(billboardRotation);
