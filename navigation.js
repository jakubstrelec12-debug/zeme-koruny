// Bounded A* navigation, shared by all squads. No corner cutting through cover.
export function createNavigator(walkable){
 const size=1.25,minX=-45,minZ=-35,cols=73,rows=57,total=cols*rows,grid=new Uint8Array(total);
 const point=i=>[minX+i%cols*size,minZ+Math.floor(i/cols)*size];
 for(let i=0;i<total;i++)grid[i]=walkable(...point(i))?1:0;
 function nearest(x,z){const cx=Math.max(0,Math.min(cols-1,Math.round((x-minX)/size))),cz=Math.max(0,Math.min(rows-1,Math.round((z-minZ)/size)));let best=-1,distance=Infinity;for(let r=0;r<6;r++){for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){const xx=cx+dx,zz=cz+dz;if(xx<0||zz<0||xx>=cols||zz>=rows)continue;const id=zz*cols+xx;if(!grid[id]||!clear([x,z],point(id)))continue;const p=point(id),d=Math.hypot(p[0]-x,p[1]-z);if(d<distance){best=id;distance=d}}if(best>=0)return best}return best}
 function clear(a,b){const length=Math.hypot(b[0]-a[0],b[1]-a[1]),steps=Math.ceil(length/.35);for(let i=0;i<=steps;i++)if(!walkable(a[0]+(b[0]-a[0])*i/Math.max(1,steps),a[1]+(b[1]-a[1])*i/Math.max(1,steps)))return false;return true}
 return function route(x,z,tx,tz){const start=nearest(x,z),end=nearest(tx,tz);if(start<0||end<0)return[];const endPoint=walkable(tx,tz)?[tx,tz]:point(end);if(clear([x,z],endPoint))return[endPoint];
 const heap=[],cost=new Float32Array(total).fill(Infinity),parent=new Int32Array(total).fill(-1),closed=new Uint8Array(total);
 const push=(id,f)=>{let i=heap.length;heap.push({id,f});while(i>0){const p=(i-1)>>1;if(heap[p].f<=f)break;heap[i]=heap[p];i=p}heap[i]={id,f}};
 const pop=()=>{const first=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let c=i*2+1;if(c+1<heap.length&&heap[c+1].f<heap[c].f)c++;if(last.f<=heap[c].f)break;heap[i]=heap[c];i=c}heap[i]=last}return first.id};
 const ex=end%cols,ez=Math.floor(end/cols);cost[start]=0;push(start,0);let found=false;
 while(heap.length){const cur=pop();if(closed[cur])continue;closed[cur]=1;if(cur===end){found=true;break}const xx=cur%cols,zz=Math.floor(cur/cols);for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;const nx=xx+dx,nz=zz+dz;if(nx<0||nx>=cols||nz<0||nz>=rows)continue;const next=nz*cols+nx;if(!grid[next]||closed[next]||!clear(point(cur),point(next))||dx&&dz&&(!grid[zz*cols+nx]||!grid[nz*cols+xx]))continue;const g=cost[cur]+(dx&&dz?1.4142:1);if(g<cost[next]){cost[next]=g;parent[next]=cur;push(next,g+Math.hypot(ex-nx,ez-nz))}}}
 if(!found)return[];const raw=[];for(let i=end;i!==start&&i>=0;i=parent[i])raw.push(point(i));raw.push(point(start));raw.reverse();raw[raw.length-1]=endPoint;const path=[];let anchor=[x,z];for(let i=0;i<raw.length;){let next=i;while(next+1<raw.length&&clear(anchor,raw[next+1]))next++;path.push(raw[next]);anchor=raw[next];i=next+1}return path;
 };
}
