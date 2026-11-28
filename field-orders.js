// Explicit battlefield tasks: no timer may silently skip an unfinished objective.
export function createFieldOrders(){let active=null,progress=0,entered=0,done=new Set(),status=null;return {
 begin(phase,time){active=phase.checkpoint||null;progress=0;entered=time;status=null;},
 tick(dt,time,units){if(!active)return null;const a=active,ours=units.filter(u=>!u.enemy&&u.hp>0&&!u.escaped&&!u.routing&&Math.hypot(u.x-a.x,u.z-a.z)<(a.radius||4)),theirs=units.some(u=>u.enemy&&u.hp>0&&!u.escaped&&!u.routing&&Math.hypot(u.x-a.x,u.z-a.z)<(a.radius||4)+2);const complete=done.has(a.id);if(!complete)progress=ours.length>=(a.units||1)&&!theirs?Math.min(a.hold,progress+dt):Math.max(0,progress-dt*.3);if(progress>=a.hold)done.add(a.id);status={...a,progress,complete:done.has(a.id),newlyComplete:!complete&&done.has(a.id),contested:theirs,secondsLeft:a.deadline?Math.max(0,a.deadline-(time-entered)):null,failed:!done.has(a.id)&&!!a.deadline&&time-entered>=a.deadline};return status;},
 get active(){return active},get status(){return status},get complete(){return !active||done.has(active.id)},get completed(){return [...done]}
 };}
