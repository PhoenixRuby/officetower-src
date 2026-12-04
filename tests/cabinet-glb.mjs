import assert from 'node:assert/strict';
import * as T from '../src/vendor/three.module.js';
import {createModel} from '../src/js/models/cabinet/model.js';
import {exportGLB} from '../scripts/glb-export.mjs';
import {prepare,create} from '../src/js/models/cabinet/index.js';
const bytes=exportGLB(createModel());globalThis.fetch=async()=>({ok:true,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)});await prepare(T);const a=create(T),b=create(T);const d=a.getObjectByName('drawer_1');a.getObjectByName('drawer_1_front').userData.action();for(let i=0;i<100;i++)d.userData.tick();assert.equal(d.position.z,.263);assert.equal(a.getObjectByName('drawer_2').position.z,0);assert.equal(b.getObjectByName('drawer_1').position.z,0);a.getObjectByName('drawer_1_handle').userData.action();for(let i=0;i<100;i++)d.userData.tick();assert.equal(d.position.z,0);assert.equal(a.getObjectByName('drawer_1_front').geometry,b.getObjectByName('drawer_1_front').geometry);
