import assert from 'node:assert/strict';
import {wireRoute} from '../src/js/layout/wire-route.js';
const a={x:10,y:50},b={x:90,y:50},r={l:40,r:60,t:30,b:70};
assert.deepEqual(wireRoute(a,b,[],100,100),[a,b]);
const p=wireRoute(a,b,[r],100,100);assert.ok(p.length>=4);for(let i=1;i<p.length;i++){const x=p[i-1],y=p[i];assert.ok(x.x===y.x||x.y===y.y);assert.ok(!(x.x===y.x?x.x>r.l&&x.x<r.r&&Math.max(x.y,y.y)>r.t&&Math.min(x.y,y.y)<r.b:x.y>r.t&&x.y<r.b&&Math.max(x.x,y.x)>r.l&&Math.min(x.x,y.x)<r.r))}assert.deepEqual(wireRoute(a,{x:50,y:50},[r],100,100),[]);
