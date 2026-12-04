import './prepare-chair.mjs';
import assert from 'node:assert/strict';
import * as T from '../src/vendor/three.module.js';
import {prepare as prepareCabinet} from '../src/js/models/cabinet/index.js';
import {readFileSync as readCabinetFile} from 'node:fs';
const cabinetFetch=globalThis.fetch;globalThis.fetch=async url=>{const b=readCabinetFile(new URL('../cache/models/cabinet/model.glb',import.meta.url));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};};await prepareCabinet(T);globalThis.fetch=cabinetFetch;
import {deskFactory} from '../src/js/models/office-desk.js';
import {applyAdjacency} from '../src/js/layout/adjacency.js';
const f=deskFactory(T);
for(const rotation of [0,90,180,270])for(const variants of [['left','right'],['right','left'],['left','left']]){
 const r=rotation*Math.PI/180;
 const a=f.create({id:'a',type:'officeDesk',variant:variants[0],x:0,z:0,rotation},{wiring:false});
 const b=f.create({id:'b',type:'officeDesk',variant:variants[1],x:1.2*Math.cos(r),z:-1.2*Math.sin(r),rotation},{wiring:false});
 applyAdjacency([a,b]);assert.equal(+a.edges.right.g.visible + +b.edges.left.g.visible,1);
 assert.equal(a.sharedSupports.children.length+b.sharedSupports.children.length,2);
 assert.ok(a.supports.some(p=>!p.leg.visible));assert.ok(b.supports.some(p=>!p.leg.visible));
 for(const d of [a,b])for(const k of ["left","right","extension"]){const g=d.edges[k].g;const ends=g.children.filter(c=>c.userData.dividerEnd);assert.equal(ends.length,2);for(const e of ends){const bb=new T.Box3().setFromObject(e);assert.ok(Number.isFinite(bb.max.x));}}
 applyAdjacency([a]);assert.ok(a.supports.every(p=>p.leg.visible&&p.foot.visible));assert.equal(a.sharedSupports.children.length,0);assert.ok(a.edges.right.g.visible);
}
console.log('shared desk support passed');

for(const rotation of [0,90,180,270]){
 const r=rotation*Math.PI/180;const a=f.create({id:'a',type:'officeDesk',variant:'right',x:0,z:0,rotation},{wiring:false});const b=f.create({id:'b',type:'officeDesk',variant:'left',x:1.2*Math.cos(r),z:-1.2*Math.sin(r),rotation},{wiring:false});
 applyAdjacency([a,b]);assert.equal(a.lowerJunctions.children.length+b.lowerJunctions.children.length,1);assert.equal(a.frontDivider.roundedEnds.filter(r=>r.inset).length,1);assert.equal(b.frontDivider.roundedEnds.filter(r=>r.inset).length,1);applyAdjacency([a]);assert.equal(a.lowerJunctions.children.length,0);assert.ok(a.frontDivider.roundedEnds.every(r=>!r.inset));
}
console.log('T junction passed');
for(const rotation of [0,90,180,270]){
 const r=rotation*Math.PI/180;const a=f.create({id:'a',type:'officeDesk',variant:'left',x:0,z:0,rotation},{wiring:false});const b=f.create({id:'b',type:'officeDesk',variant:'right',x:1.2*Math.cos(r),z:-1.2*Math.sin(r),rotation},{wiring:false});
 applyAdjacency([a,b]);assert.ok(a.joins.children.length+b.joins.children.length>0);assert.ok(a.edges.back.upperEnds.some(e=>e.inset>0));assert.ok(b.edges.back.upperEnds.some(e=>e.inset>0));applyAdjacency([a]);assert.ok(a.edges.back.upperEnds.every(e=>e.inset===0));assert.equal(a.joins.children.length,0);
}
console.log('upper panel junction passed');
