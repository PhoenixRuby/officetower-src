import assert from 'node:assert/strict';
import * as T from '../src/vendor/three.module.js';
import {cacheStaticMatrices,shaderWarmup} from '../src/js/core/render-performance.js';
const parent=new T.Group(), root=new T.Group(), child=new T.Object3D();parent.add(root);root.add(child);child.position.set(1,2,3);cacheStaticMatrices(root);assert.equal(child.matrixAutoUpdate,false);parent.position.x=5;parent.updateMatrixWorld(true);assert.equal(child.getWorldPosition(new T.Vector3()).x,6);assert.equal(parent.matrixAutoUpdate,true);
globalThis.document={hidden:false};let calls=0;const tasks=[];const renderer={extensions:{has:()=>true},compile:()=>calls++};const queue=shaderWarmup(renderer,{}, {},fn=>tasks.push(fn));queue();queue();tasks.shift()();tasks.shift()();assert.equal(calls,1);queue();document.hidden=true;tasks.shift()();assert.equal(calls,1);renderer.extensions.has=()=>false;queue();assert.equal(tasks.length,0);console.log('render performance tests passed');

// Warmup submits bounded batches and restores live materials immediately.
const {fadeWarmup}=await import('../src/js/core/render-performance.js');
const batchQueue=[],events=[],obj={material:'original'},jobs=Array.from({length:9},()=>({object:obj,material:'fade'}));let submitted=0;
const warm=fadeWarmup({extensions:{has:()=>true},compile(group){group.traverse(o=>assert.equal(o.material,'fade'));submitted++;}}, {}, {},()=>jobs,(type)=>events.push(type),()=>false,cb=>batchQueue.push(cb));
warm.queue();batchQueue.shift()();assert.equal(submitted,4);assert.equal(obj.material,'original');while(batchQueue.length)batchQueue.shift()();assert.equal(submitted,9);assert.ok(events.includes('fade-warmup-submitted'));warm.queue();warm.cancel();batchQueue.shift()();assert.equal(submitted,9);
