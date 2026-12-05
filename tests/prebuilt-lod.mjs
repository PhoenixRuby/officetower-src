import assert from 'node:assert/strict';
import * as T from '../src/vendor/three.module.js';
import {readFileSync} from 'node:fs';
import {parseStaticGLB,instantiateModelResource} from '../src/js/objects/model-loader.js';
import {prepare,resource} from '../src/js/models/chair/index.js';
import {chairProxyManager} from '../src/js/core/chair-proxy.js';
const read=(id,file)=>{const b=readFileSync(new URL(`../cache/models/${id}/${file}`,import.meta.url));return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength);};
for(const id of ['chair','cabinet','fileSorter'])for(const file of ['model.glb','lod1.glb','lod2.glb'])assert.ok(parseStaticGLB(T,read(id,file)).children.length);
globalThis.fetch=async url=>({ok:true,arrayBuffer:async()=>read('chair',new URL(url).pathname.split('/').pop())});await prepare(T);
for(const [tier,name] of [[1,'medium'],[2,'far']]){const g=instantiateModelResource(T,resource,name),p=chairProxyManager(T).template(tier);assert.equal(p.length,g.children.length);assert.ok(p.every((x,i)=>x.geometry===g.children[i].geometry&&x.part===g.children[i].userData.proxyPart));}
console.log('Prebuilt GLB tiers and chair geometry reuse verified');
