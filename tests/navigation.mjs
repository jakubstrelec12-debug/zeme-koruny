import assert from 'node:assert/strict';
import {createNavigator} from '../navigation.js';
const walkable=(x,z)=>!(x>.2&&x<.6&&Math.abs(z)<4);
const route=createNavigator(walkable)(.61,0,-3,0);assert(route.length>1,'Thin wall requires a detour');
let a=[.61,0];for(const b of route){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.05);for(let i=0;i<=n;i++)assert(walkable(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n),'Every smoothed segment must stay on the accessible side of the wall');a=b;}
console.log('PASS: real starting position connects to the reachable grid side and no segment crosses a thin barrier.');

const corner=(x,z)=>!(x>-7&&x<-3.8&&z>3.93&&z<8),turn=createNavigator(corner)(-3.93,3.9,-2,14);assert(turn.length);let c=[-3.93,3.9];for(const d of turn){const n=Math.ceil(Math.hypot(d[0]-c[0],d[1]-c[1])/.025);for(let i=0;i<=n;i++)assert(corner(c[0]+(d[0]-c[0])*i/Math.max(1,n),c[1]+(d[1]-c[1])*i/Math.max(1,n)),'Actual position must travel through its grid anchor before turning');c=d;}
