// Touch commands and camera gestures have separate lifetimes. A multi-touch
// gesture never becomes a tap when its first finger is released.
export function createBattleInput({tap,pan,zoom,canUse=()=>true,capture=()=>{},release=()=>{},panEnabled=()=>false,dragPanEnabled=()=>false}){
 const pointers=new Map();let multi=false,last=null;const position=e=>({x:e.clientX,y:e.clientY}),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const pair=()=>{const [a,b]=[...pointers.values()].map(p=>p.point);return{mid:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},distance:distance(a,b)}};
 function down(e){if(!canUse()||pointers.has(e.pointerId))return;const point=position(e),isMouse=e.pointerType==='mouse';pointers.set(e.pointerId,{start:point,point,last:point,moved:false,dragPan:!isMouse&&dragPanEnabled(),pan:panEnabled()||isMouse&&(e.button===1||e.button===2),threshold:isMouse?7:17,button:e.button||0});capture(e.pointerId);if(pointers.size>1){multi=true;last=pair();}}
 function move(e){const p=pointers.get(e.pointerId);if(!p)return;const point=position(e);p.point=point;p.moved=p.moved||distance(p.start,point)>p.threshold;
 if(pointers.size>=2){const current=pair();if(last){const ratio=current.distance>12&&last.distance>12?last.distance/current.distance:1;zoom(ratio,last.mid,current.mid);}multi=true;last=current;return;}
 if(!multi&&(p.pan||p.dragPan)&&p.moved)pan(p.last,point);p.last=point;
 }
 function up(e,cancel=false){const p=pointers.get(e.pointerId);if(!p)return;pointers.delete(e.pointerId);const point=position(e),isTap=!cancel&&!multi&&!p.moved&&distance(p.start,point)<=p.threshold&&!p.pan&&p.button===0&&canUse();release(e.pointerId);if(isTap)tap(p.start.x,p.start.y,e.pointerType||'touch');if(!pointers.size){multi=false;last=null}else last=null;}
 return{down,move,up,cancel(e){up(e,true)},reset(){for(const id of pointers.keys())release(id);pointers.clear();multi=false;last=null},get active(){return pointers.size}};
}
export function pointSegmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy;if(l<.01)return Math.hypot(p.x-a.x,p.y-a.y);const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/l));return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);}
