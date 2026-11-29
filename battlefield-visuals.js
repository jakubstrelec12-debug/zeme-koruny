import * as THREE from './vendor/three.module.js';
import {atlasTexture} from './illustrated.js?v=0.9.3r2';

// These coordinates follow the existing schematic battlefield. They never alter navigation.
const ponds=[new THREE.Vector4(1,-20,29,13),new THREE.Vector4(3,20,28,13)];
const noiseGLSL=`
uniform sampler2D meadowAtlas;
float hash21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1)),f.x),f.y);}
float fbm(vec2 p){return noise2(p)*.57+noise2(p*2.03+13.4)*.28+noise2(p*4.09-6.8)*.15;}
float pondRadius(vec2 p,vec4 pond){vec2 q=(p-pond.xy)/pond.zw;float a=atan(q.y,q.x);return length(q)/(1.+sin(a*7.)*.035+cos(a*11.)*.025);}
vec3 groundTile(vec2 uv,vec2 tile){vec2 f=fract(uv);return texture2D(meadowAtlas,(tile+mix(vec2(.004),vec2(.996),f))*.5).rgb;}
`;

function makeWearMask(own,ground,obstacles,defenses,mission){
 const n=2048,canvases=Array.from({length:3},()=>{const c=document.createElement('canvas');c.width=c.height=n;const ctx=c.getContext('2d');ctx.fillStyle='#000';ctx.fillRect(0,0,n,n);return c});
 const xy=(x,z)=>[(x+95)/190*n,(z+80)/160*n];
 function path(channel,points,width,alpha=1){const c=canvases[channel].getContext('2d');c.strokeStyle='#fff';c.globalAlpha=alpha;c.lineCap=c.lineJoin='round';c.lineWidth=width/190*n;c.beginPath();for(let i=0;i<points.length;i++){const p=xy(...points[i]);i?c.lineTo(...p):c.moveTo(...p)}c.stroke();c.globalAlpha=1;}
 function patch(x,z,rx,rz,opacity){const c=canvases[1].getContext('2d'),p=xy(x,z);c.save();c.translate(...p);c.scale(rx/190*n,rz/160*n);const g=c.createRadialGradient(0,0,.05,0,0,1);g.addColorStop(0,`rgba(255,255,255,${opacity})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();}
 const sudomer=mission.id==='sudomer',urban=!!mission.urban;
 const road=[[-70,1],[-45,0],[-30,-.5],[-19,0],[-4,0],[16,.5],[35,2],[65,3]];
 // A grassy strip survives between the two worn wheel tracks.
 path(1,road,5,.22);for(const side of [-1,1]){const rut=road.map(([x,z],i)=>[x,z+side*.8+Math.sin(i*1.7)*.08]);path(0,rut,1.25,.30);path(0,rut,.55,.76);path(2,rut,.16,.7);}
 if(sudomer){
 path(1,[[-41,-11],[-34,-13],[-29,-8],[-24,1]],2.3,.45);path(0,[[-41,-11],[-34,-13],[-29,-8],[-24,1]],.7,.28);
 path(1,[[-22,8],[-19,5],[-15,2],[-9,0]],3.3,.55);path(0,[[-22,8],[-19,5],[-15,2],[-9,0]],.65,.32);
 }else if(urban){for(const z of [-1.5,1.5])path(2,[[-55,z],[55,z]],.25,.42);path(1,[[8,-42],[8,42]],6,.22);}
 else {const lane=[[-25,-32],[-19,-15],[-18,0],[-15,29]];for(const side of [-1,1]){path(1,lane,3.1,.24);path(0,lane.map(([x,z])=>[x+side*.65,z]),.45,.7);}for(const o of obstacles){const z=Math.max(-30,Math.min(30,o.z)),from=[Math.max(-43,Math.min(43,o.x)),0];path(1,[from,[o.x,z]],1.4,.25);}}
 for(const o of obstacles)patch(o.x,o.z,o.r+2,o.r+1.6,.72);
 for(const d of defenses)if(d.type==='wagon'){patch(d.x,d.z,3.7,2.5,.85);for(const side of [-1,1])path(2,[[d.x-3,d.z+side*.8],[d.x+1,d.z+side*.8]],.16,.40);}
 for(const [,x,z]of mission.friendly)patch(x,z,3.3,2.9,.48);
 patch(mission.rally[0],mission.rally[1],5,4,.4);
 if(!urban)for(let i=0;i<10;i++)path(1,[[-52+i*.7,-29],[-47+i*.7,-16]],.35,.42);
 const pixels=canvases.map(c=>c.getContext('2d').getImageData(0,0,n,n).data),out=new Uint8Array(n*n*4);
 for(let i=0;i<n*n;i++){out[i*4]=pixels[0][i*4];out[i*4+1]=pixels[1][i*4];out[i*4+2]=pixels[2][i*4];out[i*4+3]=255;}
 const t=own(new THREE.DataTexture(out,n,n,THREE.RGBAFormat));t.magFilter=t.minFilter=THREE.LinearFilter;t.flipY=false;t.needsUpdate=true;return t;
}

export function createBattleTerrain({own,ground,obstacles,defenses,mission}){
 const mask=makeWearMask(own,ground,obstacles,defenses,mission),atlas=atlasTexture(mission.season==='winter'?'winter-surfaces':'sudomer-surfaces');
 const material=own(new THREE.MeshStandardMaterial({roughness:.97,metalness:0,color:'#ffffff'}));
 material.customProgramCacheKey=()=> 'battle-meadow-092-'+mission.id;
 material.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{meadowAtlas:{value:atlas},wearMask:{value:mask},wetPond:{value:mission.id==='sudomer'?ponds[0]:new THREE.Vector4(10000,10000,1,1)},dryPond:{value:mission.id==='sudomer'?ponds[1]:new THREE.Vector4(10000,10000,1,1)},seasonGreen:{value:mission.season==='summer'?1:0},seasonAutumn:{value:mission.season==='autumn'?1:0},seasonSnow:{value:mission.season==='winter'?1:0}});
  s.vertexShader='varying vec3 meadowWorld;varying float meadowSteep;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmeadowWorld=(modelMatrix*vec4(transformed,1.)).xyz;meadowSteep=1.-abs(normal.y);');
  s.fragmentShader='varying vec3 meadowWorld;varying float meadowSteep;uniform sampler2D wearMask;uniform vec4 wetPond;uniform vec4 dryPond;uniform float seasonGreen;uniform float seasonAutumn;uniform float seasonSnow;\n'+noiseGLSL+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
vec2 p=meadowWorld.xz,uv=p/4.5;vec3 wear=texture2D(wearMask,(p+vec2(95.,80.))/vec2(190.,160.)).rgb;
float broad=fbm(p*.075),detail=fbm(p*.7),wetR=pondRadius(p,wetPond),dryR=pondRadius(p,dryPond);
vec3 meadow=groundTile(uv,vec2(0.,1.));meadow=mix(meadow,groundTile(uv*.731+vec2(.12,.42),vec2(0.,1.)),.28);
vec3 worn=groundTile(uv,vec2(1.,1.)),soil=groundTile(p/5.1,vec2(0.,0.)),silt=groundTile(p/6.3,vec2(1.,0.));
float bank=1.-smoothstep(.94,1.10,wetR+(detail-.5)*.065);float drained=1.-smoothstep(.98,1.14,dryR+(detail-.5)*.08);
vec3 base=mix(meadow,worn,clamp((broad-.25)*.45+wear.g*.86,0.,.9));
float road=clamp(wear.r*(.78+detail*.35),0.,1.);base=mix(base,soil,road);base*=1.-wear.b*.18;
base=mix(base,mix(soil,silt,.32)*.74,bank*.8);
float moist=fbm(p*.21+17.)*.30+(1.-smoothstep(.55,1.,dryR))*.16;
base=mix(base,silt*(1.-moist),drained);
base=mix(base,soil,smoothstep(.18,.4,meadowSteep)*.7*(1.-seasonSnow));
base*=.94+noise2(p*.13)*.10;
base*=mix(vec3(1.),vec3(.83,1.08,.80),seasonGreen);
base=mix(base,base*vec3(1.03,.94,.82),seasonAutumn*.62);
base=mix(base,base*vec3(.98,1.,1.025),seasonSnow);
diffuseColor.rgb*=base;
`);
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.99,.72,bank*.7+drained*.2);');
 };
 return material;
}

export function createSudomerWater(mesh,{own,mobile,scene}){
 const reflection=own(new THREE.WebGLRenderTarget(mobile?256:512,mobile?256:512,{depthBuffer:true}));
 const mirror=new THREE.PerspectiveCamera(),textureMatrix=new THREE.Matrix4(),bias=new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
 const uniforms={reflection:{value:reflection.texture},reflectionMatrix:{value:textureMatrix},clock:{value:0},eye:{value:new THREE.Vector3()},wetPond:{value:ponds[0]},hasReflection:{value:0}};
 const material=own(new THREE.ShaderMaterial({uniforms,transparent:true,depthWrite:false,toneMapped:false,vertexShader:`
varying vec3 waterWorld;varying vec4 reflectionUv;uniform mat4 reflectionMatrix;
void main(){vec4 w=modelMatrix*vec4(position,1.);waterWorld=w.xyz;reflectionUv=reflectionMatrix*w;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`
uniform sampler2D reflection;uniform float clock;uniform vec3 eye;uniform vec4 wetPond;uniform float hasReflection;varying vec3 waterWorld;varying vec4 reflectionUv;
${noiseGLSL}
void main(){vec2 p=waterWorld.xz;float r=pondRadius(p,wetPond);float edge=1.-smoothstep(.87,1.005,r);
float a=sin(p.x*.73+p.y*1.41+clock*.8+noise2(p*.13)*3.),b=sin(p.x*1.94-p.y*.61-clock*.6);vec2 ripple=vec2(a,b)*.002;
vec2 ref=reflectionUv.xy/reflectionUv.w+ripple;vec3 refl=texture2D(reflection,clamp(ref,.002,.998)).rgb;
float cloud=fbm(p*.035+vec2(clock*.001,0.));vec3 sky=mix(vec3(.21,.29,.31),vec3(.46,.49,.46),smoothstep(.3,.8,cloud));refl=mix(sky,refl,hasReflection*.65)*.48;
vec3 deep=vec3(.057,.105,.088),shallows=vec3(.16,.18,.105);float depth=smoothstep(.76,.99,r);vec3 bottom=mix(deep,shallows,depth);
float fresnel=.25+.25*pow(1.-max(0.,normalize(eye-waterWorld).y),3.);vec3 c=mix(bottom,refl,fresnel);
float spark=pow(max(0.,sin(p.x*.8+p.y*4.1+clock*.6+fbm(p*.22)*2.)),28.)*(.3+.7*noise2(p*.4))*.004;c+=spark;float shore=smoothstep(.94,.99,r)*(1.-smoothstep(.99,1.005,r));c+=shore*.012;
gl_FragColor=vec4(c,mix(.08,.98,smoothstep(0.,.28,edge)));}`
 }));
 mesh.material=material;mesh.renderOrder=0;let rendering=false,frame=0,lastCamera='';
 // A small planar reflection is refreshed at a capped cadence; no second shadow pass.
 mesh.onBeforeRender=(renderer,world,camera)=>{
  if(rendering||!camera.isPerspectiveCamera)return;
  uniforms.eye.value.copy(camera.position);
  const key=camera.position.toArray().map(x=>x.toFixed(2)).join(',')+camera.projectionMatrix.elements[8]+camera.projectionMatrix.elements[9];
  if(++frame%4!==1&&key===lastCamera)return;lastCamera=key;
  rendering=true;const target=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate;
  const direction=new THREE.Vector3();camera.getWorldDirection(direction);const look=camera.position.clone().add(direction),level=mesh.position.y;
  mirror.copy(camera,false);mirror.position.copy(camera.position);mirror.position.y=2*level-camera.position.y;look.y=2*level-look.y;
  mirror.up.set(0,-1,0);mirror.lookAt(look);mirror.updateMatrixWorld();textureMatrix.copy(bias).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
  const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-level).applyMatrix4(mirror.matrixWorldInverse),clip=new THREE.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant),m=mirror.projectionMatrix.elements,q=new THREE.Vector4((Math.sign(clip.x)+m[8])/m[0],(Math.sign(clip.y)+m[9])/m[5],-1,(1+m[10])/m[14]);clip.multiplyScalar(2/clip.dot(q));m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1-.002;m[14]=clip.w;mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  const hidden=[];world.traverse(o=>{if(o.visible&&o.renderOrder>=10){hidden.push(o);o.visible=false}});
  mesh.visible=false;
  try{renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(reflection);renderer.render(world,mirror);uniforms.hasReflection.value=1;}
  finally{mesh.visible=true;for(const o of hidden)o.visible=true;renderer.shadowMap.autoUpdate=shadow;renderer.setRenderTarget(target);rendering=false;}
 };
 return {update(time){uniforms.clock.value=time;},dispose(){mesh.onBeforeRender=()=>{};}};
}

export function addContactShadows({root,own,ground,obstacles,defenses}){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const c=canvas.getContext('2d'),g=c.createRadialGradient(64,64,6,64,64,62);g.addColorStop(0,'rgba(22,19,13,.30)');g.addColorStop(.35,'rgba(22,19,13,.22)');g.addColorStop(1,'rgba(22,19,13,0)');c.fillStyle=g;c.fillRect(0,0,128,128);
 const texture=own(new THREE.CanvasTexture(canvas)),material=own(new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 for(const o of [...obstacles,...defenses.filter(d=>d.type==='wagon').map(d=>({...d,w:3.9,d:1.8}))]){
  const w=(o.w||o.r*1.4)+1.7,d=(o.d||o.r*1.4)+1.5,geo=own(new THREE.PlaneGeometry(w,d,3,3));geo.rotateX(-Math.PI/2);const p=geo.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,ground(o.x+p.getX(i),o.z+p.getZ(i))+.035);geo.computeVertexNormals();const mesh=new THREE.Mesh(geo,material);mesh.position.set(o.x,0,o.z);root.add(mesh);
 }
}

export function enhanceCityGround({own,ground,obstacles,defenses,mission,materials}){
 const mask=makeWearMask(own,ground,obstacles,defenses,mission),atlas=atlasTexture('sudomer-surfaces');
 for(const material of new Set(materials)){
  const previous=material.onBeforeCompile,cache=material.customProgramCacheKey.bind(material);
  material.customProgramCacheKey=()=>cache()+'-city-092';
  material.onBeforeCompile=s=>{previous(s);s.uniforms.cityWear={value:mask};s.uniforms.meadowAtlas={value:atlas};if(s.uniforms.surfaceRelief)s.uniforms.surfaceRelief.value*=.48;
  s.fragmentShader='uniform sampler2D cityWear;\n'+noiseGLSL+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
vec2 city=surfacePos.xz;vec3 cityMask=texture2D(cityWear,(city+vec2(95.,80.))/vec2(190.,160.)).rgb;
vec3 dust=groundTile(city/4.5,vec2(0.,0.));float dusty=cityMask.g*(.15+.18*fbm(city*.3));diffuseColor.rgb=mix(diffuseColor.rgb,dust,dusty);
diffuseColor.rgb*=1.-cityMask.b*.12;roughnessFactor=mix(.94,.69,cityMask.r*.5+cityMask.b*.3);`);
  };
 }
}
