import './prepare-chair.mjs';
import assert from 'node:assert/strict';
import * as T from '../src/vendor/three.module.js';
import {prepare as prepareCabinet} from '../src/js/models/cabinet/index.js';
import {readFileSync as readCabinetFile} from 'node:fs';
const cabinetFetch=globalThis.fetch;globalThis.fetch=async url=>{const b=readCabinetFile(new URL('../cache/models/cabinet/model.glb',import.meta.url));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};};await prepareCabinet(T);globalThis.fetch=cabinetFetch;
import {createModel} from '../src/js/models/fileSorter/model.js';
import {exportGLB} from '../scripts/glb-export.mjs';
import {prepare,create} from '../src/js/models/fileSorter/index.js';
import {deskFactory} from '../src/js/models/office-desk.js';
import {getModel} from '../src/js/objects/model-registry.js';
const original=createModel(),bytes=exportGLB(original);let requests=0;
globalThis.fetch=async url=>{assert.ok(url.href.endsWith('/fileSorter/model.glb'));requests++;return {ok:true,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)};};
await Promise.all([prepare(T),prepare(T)]);await prepare(T);assert.equal(requests,1);
const a=create(T),b=create(T);assert.equal(a.children.length,7);assert.equal(a.userData.surface,'top');
for(let i=0;i<7;i++){const x=original.children[i],y=a.children[i];assert.ok(x.position.distanceTo(y.position)<1e-8);assert.ok(x.scale.distanceTo(y.scale)<1e-8);assert.ok(x.quaternion.angleTo(y.quaternion)<1e-7);assert.equal(x.material.color.getHex(),y.material.color.getHex());assert.equal(x.material.roughness,y.material.roughness);assert.equal(y.geometry,b.children[i].geometry);assert.equal(y.material,b.children[i].material);assert.equal(y.geometry,a.children[0].geometry);}
a.children[0].position.x=10;assert.equal(b.children[0].position.x,0);
const f=deskFactory(T),spec={id:'test',type:'officeDesk',variant:'left',x:0,z:0,rotation:0,parts:{sorter:{kind:'fileSorter',x:.2,z:.3,rotation:30}}};const part=f.createAccessory('sorter',spec.parts.sorter,spec);assert.equal(part.userData.movablePart,'sorter');assert.equal(part.userData.spec,spec);assert.equal(part.position.y,.7);assert.equal(part.children[0].geometry,b.children[0].geometry);const root=f.create(spec,{wiring:false}).root;assert.ok(root.children.some(o=>o.userData.movablePart==='sorter'));assert.equal(getModel('seat:fileSorter').architecture,'v6');assert.equal(getModel('seat:chair').architecture,'v6');
