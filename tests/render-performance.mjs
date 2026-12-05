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

const {dynamicShaderWarmup,sceneCandidates,advanceTransition}=await import('../src/js/core/shader-prewarm.js');
const tasks2=[],events2=[],programs=[],mat={},mesh={type:'Mesh',geometry:{attributes:{}},material:mat},mesh2={...mesh},root2={children:[mesh,mesh2]};let target=null,paused2=true,compiled=0;
const mock={extensions:{has:()=>true},info:{programs},getRenderTarget:()=>target,setRenderTarget:t=>target=t,compile(group){group.traverse(o=>assert.equal(o.material,mat));compiled++;if(!programs.length)programs.push({isReady:()=>true});}};
const manager=dynamicShaderWarmup(mock,{}, {},()=>sceneCandidates(root2),(type,d)=>events2.push([type,d]),()=>paused2,{schedule:cb=>tasks2.push(cb),now:()=>0,batchSize:1,contexts:()=>[null,'HDR']});
manager.queue();manager.queue();tasks2.shift()();assert.equal(compiled,0);paused2=false;tasks2.shift()();assert.equal(compiled,1);assert.equal(target,null);while(tasks2.length)tasks2.shift()();assert.equal(compiled,2);assert.equal(manager.stats().duplicates,1);assert.equal(manager.stats().newPrograms,1);assert.equal(manager.stats().ready,1);manager.queue();manager.cancel();tasks2.shift()();assert.equal(compiled,2);
assert.equal(advanceTransition({painted:false,elapsed:0},1200),0);assert.equal(advanceTransition({painted:true,elapsed:0},110),110);assert.equal(advanceTransition({painted:true,elapsed:550},110),600);
const failureTasks=[],failureEvents=[];const originalMat={};const failureObject={type:'Mesh',geometry:{attributes:{}},material:originalMat};const failureMock={...mock,compile(){throw Error('test compile failure');}};
const failureManager=dynamicShaderWarmup(failureMock,{}, {},()=>[{object:failureObject,material:mat}],(type)=>failureEvents.push(type),()=>false,{schedule:cb=>failureTasks.push(cb),now:()=>0,contexts:()=>['HDR']});failureManager.queue();failureTasks.shift()();assert.equal(failureObject.material,originalMat);assert.equal(target,null);assert.equal(failureManager.stats().errors,1);assert.ok(failureEvents.includes('shader-warmup-error'));

assert.equal(advanceTransition({painted:true,elapsed:0},862),120);
assert.equal(advanceTransition({painted:true,elapsed:120},-1),120);
