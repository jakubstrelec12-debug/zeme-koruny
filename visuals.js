import {loadIllustrations} from './illustrated.js?v=0.9.3r2';
import * as THREE from './vendor/three.module.js';
// Local CC0 photographed surfaces. Never depend on a third-party host during play.
export const surfaceNames=['leafy_grass','brown_mud_03','forest_ground_04','plastered_wall','rocky_terrain_02','roof_tiles_14','cobblestone_floor_01'];
const surfaces=new Map();let ready=null;
export function loadVisualAssets(load=null){if(ready)return ready;const loader=new THREE.TextureLoader();const fetchTexture=load||((file)=>loader.loadAsync(new URL('./assets/materials/'+file,import.meta.url).href));const read=async file=>{let error;for(let i=0;i<3;i++){try{return await fetchTexture(file)}catch(e){error=e;if(i<2)await new Promise(r=>setTimeout(r,350*(i+1)))}}throw error};let artReady=0,artTotal=0;const report=()=>{const note=document.getElementById('load-note');if(note)note.textContent='Povrchy '+surfaces.size+' / '+surfaceNames.length+' · Jednotky a okolí '+artReady+' / '+artTotal;};ready=Promise.all([loadIllustrations(load,(n,total)=>{artReady=n;artTotal=total;report()}),Promise.all(surfaceNames.map(async name=>{const [color,normal]=await Promise.all([read(name+'-color.jpg'),read(name+'-normal.jpg')]);color.colorSpace=THREE.SRGBColorSpace;normal.colorSpace=THREE.NoColorSpace;for(const t of [color,normal]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true}surfaces.set(name,{color,normal});report();}))]);return ready;}
export function visualAssetCount(){return surfaces.size}
const varying='varying vec3 surfacePos; varying vec3 surfaceNormal;';
const vertex=`#include <begin_vertex>
vec4 surfaceVertex=vec4(transformed,1.0);vec3 surfaceN=objectNormal;
#ifdef USE_INSTANCING
surfaceVertex=instanceMatrix*surfaceVertex;surfaceN=mat3(instanceMatrix)*surfaceN;
#endif
surfacePos=(modelMatrix*surfaceVertex).xyz;surfaceNormal=normalize(mat3(modelMatrix)*surfaceN);`;
const helpers=`
vec3 weights(){vec3 w=pow(abs(normalize(surfaceNormal)),vec3(5.0));return w/(w.x+w.y+w.z);}
vec4 sampleSurface(sampler2D tex, float scale){vec3 p=surfacePos/scale;vec3 w=weights();return texture2D(tex,p.yz)*w.x+texture2D(tex,p.xz)*w.y+texture2D(tex,p.xy)*w.z;}
vec3 normalSurface(sampler2D tex,float scale){vec3 p=surfacePos/scale,w=weights(),s=sign(surfaceNormal);vec3 a=texture2D(tex,p.yz).xyz*2.0-1.0,b=texture2D(tex,p.xz).xyz*2.0-1.0,c=texture2D(tex,p.xy).xyz*2.0-1.0;a.xy*=surfaceRelief;b.xy*=surfaceRelief;c.xy*=surfaceRelief;return normalize(vec3(a.z*s.x,a.y,a.x)*w.x+vec3(b.x,b.z*s.y,b.y)*w.y+vec3(c.x,c.y,c.z*s.z)*w.z);}`;
export function surfaceMaterial(name,{color='#ffffff',scale=2,relief=.45,roughness=.93,terrain=null,...rest}={}){
 const a=surfaces.get(name);if(!a)throw new Error('Visual assets were not loaded: '+name);
 const mat=new THREE.MeshStandardMaterial({map:a.color,normalMap:a.normal,color,roughness,...rest});
 mat.customProgramCacheKey=()=>name+'-'+scale+'-'+relief+'-'+(terrain?.season||'surface');
 mat.onBeforeCompile=shader=>{shader.uniforms.surfaceScale={value:scale};shader.uniforms.surfaceRelief={value:relief};
 shader.vertexShader=varying+'\n'+shader.vertexShader.replace('#include <begin_vertex>',vertex);
 shader.fragmentShader=varying+'\nuniform float surfaceScale;uniform float surfaceRelief;\n'+helpers+'\n'+shader.fragmentShader;
 let colorCode='diffuseColor *= sampleSurface(map,surfaceScale);';let normalCode='vec3 surfaceWorldN=normalSurface(normalMap,surfaceScale);';
 if(terrain){const dirt=surfaces.get('brown_mud_03'),forest=surfaces.get('forest_ground_04');Object.assign(shader.uniforms,{pathMask:{value:terrain.mask},dirtColor:{value:dirt.color},dirtNormal:{value:dirt.normal},forestColor:{value:forest.color},seasonSnow:{value:terrain.season==='winter'?1:0},seasonDry:{value:terrain.season==='autumn'?.35:0}});
 shader.fragmentShader='uniform sampler2D pathMask;uniform sampler2D dirtColor;uniform sampler2D dirtNormal;uniform sampler2D forestColor;uniform float seasonSnow;uniform float seasonDry;\n'+shader.fragmentShader;
 colorCode=`vec3 grass=sampleSurface(map,surfaceScale).rgb;vec3 dirt=sampleSurface(dirtColor,3.2).rgb;vec3 forest=sampleSurface(forestColor,4.8).rgb;vec2 macro=surfacePos.xz;float mottling=sin(macro.x*.19+sin(macro.y*.17))*sin(macro.y*.13+cos(macro.x*.15));float road=texture2D(pathMask,vMapUv).r;grass*=mix(vec3(.65,1.13,.78),vec3(1.04,.97,.76),seasonDry);grass=mix(grass,forest,smoothstep(.36,.86,mottling)*.3);grass=mix(grass,vec3(.72,.76,.74),seasonSnow*.92);diffuseColor.rgb*=mix(grass,dirt,road*.93)*(1.0+mottling*.13);`;
 normalCode='float roadNormal=texture2D(pathMask,vMapUv).r;vec3 surfaceWorldN=normalize(mix(normalSurface(normalMap,surfaceScale),normalSurface(dirtNormal,3.2),roadNormal));';
 }
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',colorCode).replace('#include <normal_fragment_maps>',normalCode+'normal=normalize((viewMatrix*vec4(surfaceWorldN,0.0)).xyz);');
 };
 return mat;
}
export function createBattlePost(renderer){
 const target=new THREE.WebGLRenderTarget(1,1,{depthBuffer:true,type:renderer.extensions.has('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType});target.depthTexture=new THREE.DepthTexture(1,1,THREE.UnsignedIntType);
 const metrics={calls:0,triangles:0};const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1),size=new THREE.Vector2();
 const material=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{image:{value:target.texture},depth:{value:target.depthTexture},resolution:{value:size},inverseProjection:{value:new THREE.Matrix4()},exposure:{value:1}},vertexShader:'varying vec2 uvPost;void main(){uvPost=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 varying vec2 uvPost;uniform sampler2D image;uniform sampler2D depth;uniform vec2 resolution;uniform mat4 inverseProjection;uniform float exposure;
 vec3 positionAt(vec2 p){float d=texture2D(depth,p).x;vec4 v=inverseProjection*vec4(p*2.-1.,d*2.-1.,1.);return v.xyz/v.w;}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec2 uv=uvPost;vec3 c=texture2D(image,uv).rgb;float z=texture2D(depth,uv).x;
 if(z<.99999){vec3 p=positionAt(uv),n=normalize(cross(dFdx(p),dFdy(p)));if(dot(n,p)>0.)n=-n;float occ=0.;float radius=clamp(260./max(12.,-p.z),4.,13.);for(int i=0;i<8;i++){float a=float(i)*2.39996;vec2 off=vec2(cos(a),sin(a))*radius*(.4+.6*float(i+1)/8.)/resolution;vec3 q=positionAt(clamp(uv+off,.001,.999)),d=q-p;float l=length(d);occ+=smoothstep(.035,.27,dot(d,n))*(1.-smoothstep(.08,2.5,l));}c*=1.-occ*.065;}
 // Restrained local contrast and warm highlights keep the silhouettes readable.
 c=aces(c*exposure);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.04);c=(c-.5)*1.025+.5;c*=vec3(1.005,1.005,1.0);float v=dot(uv-.5,uv-.5);c*=1.-v*.18;gl_FragColor=vec4(pow(max(c,0.),vec3(1./2.2)),1.);
 }`});scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),material));
 return{metrics,render(world,view){renderer.getDrawingBufferSize(size);if(target.width!==size.x||target.height!==size.y)target.setSize(size.x,size.y);material.uniforms.inverseProjection.value.copy(view.projectionMatrixInverse);material.uniforms.exposure.value=renderer.toneMappingExposure;const previous=renderer.getRenderTarget();renderer.setRenderTarget(target);renderer.render(world,view);metrics.calls=renderer.info.render.calls;metrics.triangles=renderer.info.render.triangles;renderer.setRenderTarget(previous);renderer.render(scene,camera);},dispose(){target.dispose();material.dispose()}};
}
