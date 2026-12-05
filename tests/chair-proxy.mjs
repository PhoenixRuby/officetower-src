import './prepare-chair.mjs';
import {makeChair} from '../src/js/models/chair/index.js';
import assert from 'node:assert/strict';
import * as T from '../src/vendor/three.module.js';
import {buildChair} from '../src/js/models/chair/model.js';
import {chairMaterials} from '../src/js/models/chair/materials.js';
import {chairProxyManager} from '../src/js/core/chair-proxy.js';
const root=new T.Group(),chair=makeChair(T),roles=chairMaterials(T);chair.userData.movablePart='chair';root.add(chair);chair.traverse(o=>{if(o.isMesh){o.userData.materialRole=Object.keys(roles).find(k=>roles[k]===o.material);o.castShadow=true;}});const camera=new T.PerspectiveCamera(55),manager=chairProxyManager(T),stats={};const original=chair.children.slice();for(const [z,tier] of [[40,'chairFar'],[12,'chairMedium'],[2,null]]){camera.position.z=z;camera.updateMatrixWorld();const undo=manager.apply([root],camera,600,false,stats);if(tier){assert.equal(stats[tier],1);assert.ok(stats.chairSavedMeshes>0);assert.ok(stats.chairSavedTriangles>0);assert.equal(chair.children.at(-1).isGroup,true);}else assert.equal(stats.chairFar+stats.chairMedium,0);undo();assert.deepEqual(chair.children,original);assert.ok(original.every(o=>o.visible));}camera.position.z=40;camera.updateMatrixWorld();const head=chair.getObjectByName('curved padded headrest');chair.remove(head);const undo=manager.apply([root],camera,600,false,stats);assert.ok(chair.children.at(-1).children.filter(o=>o.userData.proxyPart==='head').every(o=>!o.visible));undo();console.log('Chair proxy tiers, savings, restoration and headrest passed');
