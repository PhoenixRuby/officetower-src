import './prepare-chair.mjs';
import assert from 'node:assert/strict';
import * as T from '../src/vendor/three.module.js';
import {prepare as prepareCabinet} from '../src/js/models/cabinet/index.js';
import {readFileSync as readCabinetFile} from 'node:fs';
const cabinetFetch=globalThis.fetch;globalThis.fetch=async url=>{const b=readCabinetFile(new URL('../cache/models/cabinet/model.glb',import.meta.url));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};};await prepareCabinet(T);globalThis.fetch=cabinetFetch;
import {deskFactory} from '../src/js/models/office-desk.js';
import {applyAdjacency} from '../src/js/layout/adjacency.js';
const f=deskFactory(T);
for(const variant of ['left','right']){
 const d=f.create({id:'seam',variant,x:0,z:0,rotation:0},{wiring:false});
 d.root.updateMatrixWorld(true);
 const main=new T.Box3().setFromObject(d.root.children.find(o=>o.userData.deskBoard==='main'));
 const side=new T.Box3().setFromObject(d.root.children.find(o=>o.userData.deskBoard==='side'));
 assert.ok(Math.abs(side.min.z-main.max.z-.001)<1e-6);
 assert.ok(Math.abs(side.max.y-main.max.y)<1e-6);
 for(const e of [d.edges.left,d.edges.right,d.frontDivider]){
  const trim=new T.Box3().setFromObject(e.lowerTrim);
  assert.ok(trim.max.y-main.max.y>.001);
  assert.ok(new T.Box3().setFromObject(e.lowerBody).max.y<main.max.y-.01);
 }
}
console.log('desk seam and trim height passed');
for(const variant of ['left','right']){
 const d=f.create({id:'dots',variant,x:0,z:0,rotation:0},{wiring:false});
 for(const [e,cols] of [[d.edges.back,25],[d.edges.left,variant==='left'?16:4],[d.edges.right,variant==='right'?16:4],[d.frontDivider,4]]){
  const dots=e.g.children.find(o=>o.userData.deskDots);assert.equal(dots.count,cols*8);
  const m=new T.Matrix4(),rows=new Map();for(let i=0;i<dots.count;i++){dots.getMatrixAt(i,m);const k=[m.elements[13].toFixed(3),m.elements[14].toFixed(3)].join(',');rows.set(k,(rows.get(k)||0)+1);}assert.equal(rows.size,8);for(const count of rows.values())assert.equal(count,cols);
 }
}
for(const variant of ['left','right']){
 const d=f.create({id:'emboss',variant,x:0,z:0,rotation:0},{wiring:false});
 for(const e of [d.edges.back,d.edges.left,d.edges.right,d.frontDivider]){
  const dots=e.g.children.find(o=>o.userData.deskDots),cols=dots.count/8,m=new T.Matrix4(),xs=[],ys=[];
  dots.geometry.computeBoundingBox();const b=dots.geometry.boundingBox;assert.ok(b.max.z>=.003);assert.ok(b.min.z+.011>.0095);
  for(let i=0;i<dots.count;i++){dots.getMatrixAt(i,m);xs.push(m.elements[12]);ys.push(m.elements[13]);assert.ok(Math.abs(Math.abs(m.elements[14])-.011)<1e-6);}
  assert.ok(Math.abs(Math.max(...ys)+Math.min(...ys)-.708)<1e-6);assert.ok(Math.abs(Math.min(...ys)-.146)<1e-6);
  assert.ok(Math.abs(Math.max(...xs)-Math.min(...xs)+.01-(e.length-.076)*(cols===4?.5:.8))<1e-6);
 }
}
console.log('emboss symmetry, width and depth passed');

for(const variant of ['left','right']){
 const d=f.create({id:'outlet-depth',variant,x:0,z:0,rotation:0},{wiring:false});
 const k=d.root.children.find(o=>o.userData.kickplate),body=k.children[0];
 assert.ok(Math.abs(body.scale.z-.1)<1e-8);assert.equal(body.scale.y,.105);
 assert.ok(Math.abs(body.position.z-body.scale.z/2-.0095)<1e-8);
 const top=body.position.y+body.scale.y/2;
 for(const e of [d.edges.back,d.edges.left,d.edges.right,d.frontDivider]){
 const dots=e.g.children.find(o=>o.userData.deskDots),m=new T.Matrix4();
 for(let i=0;i<dots.count;i++){dots.getMatrixAt(i,m);assert.ok(m.elements[13]-.005>top);}
 }
}
console.log('outlet depth and emboss clearance passed');
