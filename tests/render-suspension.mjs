import assert from 'node:assert/strict';
import {createRenderSuspension} from '../src/js/core/render-suspension.js';
let dialogs=[],sizes=0,dirty=0,time=0,events=[];
const gate=createRenderSuspension(()=>dialogs,()=>sizes++,()=>dirty++,{now:()=>time,event:t=>events.push(t)});
assert.equal(gate.resize(true),true);assert.equal(sizes,1);
gate.resize();time=100;gate.resize();time=249;assert.equal(gate.tick(),false);assert.equal(sizes,1);time=250;assert.equal(gate.tick(),true);assert.equal(sizes,2);assert.deepEqual(events.slice(1),['resize-start','render-suspend','resize-end','renderer-set-size','render-resume']);
dialogs=[{dataset:{sceneRender:'pause'}}];assert.equal(gate.tick(),false);gate.resize();time=500;assert.equal(gate.tick(),false);assert.equal(sizes,2);dialogs=[];assert.equal(gate.tick(),true);assert.equal(sizes,3);gate.tick();assert.equal(dirty,3);
console.log('render suspension tests passed');
