import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from '../src/vendor/three.module.js';
import {smallIds,prepareSmallModel,createSmallModel} from '../src/js/models/small-models.js';
import {createModel} from '../scripts/small-model-source.mjs';
import {equipmentFactory} from '../src/js/models/equipment.js';
globalThis.fetch=async url=>{const id=new URL(url).pathname.split('/').at(-2);const b=readFileSync(new URL(`../cache/models/${id}/model.glb`,import.meta.url));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};};
for(const id of smallIds){await prepareSmallModel(T,id);const a=createSmallModel(T,id),b=createModel(id);const x=new T.Box3().setFromObject(a),y=new T.Box3().setFromObject(b);assert.ok(x.min.distanceTo(y.min)<1e-6&&x.max.distanceTo(y.max)<1e-6,id);assert.notEqual(a,createSmallModel(T,id));}
const {root}=equipmentFactory(T).create({type:'paperCarton',x:1,z:2,rotation:90});const lid=root.getObjectByName('carton_lid'),flap=root.getObjectByName('carton_flap'),stack=root.getObjectByName('carton_stack');flap.userData.action();lid.userData.tick();assert.ok(lid.rotation.x<0);const h=stack.scale.y;stack.userData.action();assert.ok(stack.scale.y<h);assert.equal(root.position.x,1);console.log('six model bounds and carton actions passed');
