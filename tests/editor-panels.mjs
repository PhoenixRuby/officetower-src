import assert from 'node:assert/strict';
import {createRegionEditor} from '../src/js/editor/panels/region-editor.js';
import {createGroundEditor} from '../src/js/editor/panels/ground-editor.js';
import {createCeilingEditor} from '../src/js/editor/panels/ceiling-editor.js';
import {createCircuitEditorBase} from '../src/js/editor/panels/circuit-editor-base.js';
import {editorBase} from '../src/js/editor/editor-base.js';
import {normalizeLighting,assignmentIds,selectLamps,circuitType,emergencyCircuit} from '../src/js/layout/light-circuits.js';
class Element {constructor(){this.value='';this.children=[];this.style={};} addEventListener(){} replaceChildren(...x){this.children=x} append(...x){this.children.push(...x)} setAttribute(){} remove(){} get lastChild(){return this.children.at(-1)} }
const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)};
globalThis.document={createElement:()=>new Element(),activeElement:null};globalThis.Option=class {constructor(name,id){this.value=id;this.text=name}};
let n=0;const base=editorBase({$,dlg:new Element(),draft:{id:'test',departments:[],edges:[],objects:[],ceiling:{},groundRegions:[]},layer:'floor',departmentId:'',departmentAction:'select',groundId:'',regionId:'',activeFloor:0,panelId:'',circuitId:'',placingSwitch:false,allowShared:false,sharedContext:'',lightingSignature:'',uid:()=>`id${++n}`,draw:()=>{},change:fn=>fn(),copy:structuredClone,effectiveFootprint:()=>[[0,0,4,4]],clip:rs=>rs,normalizeLighting,assignmentIds,selectLamps,circuitType,emergencyCircuit,planCeilingCells:()=>[],msg:()=>{},ceilingKind:()=> 'roundVent'});
const region=createRegionEditor(base),ground=createGroundEditor(base),ceiling=createCeilingEditor(base),circuit=createCircuitEditorBase(base);
region.syncDepartments();$('#department-new').onclick();$('#department-name').value='A';$('#department-color').value='#ffffff';region.finishDepartment({start:[0,0],end:[1,1]});assert.equal(base.draft.departments[0].name,'A');region.syncDepartments();
ground.syncGround();ceiling.migrateRegions();ceiling.syncRegions();assert.equal(base.draft.ceilingRegions.length,1);
for(const layer of ['ac','lighting']){base.layer=layer;circuit.syncLightingTools();$('#switch-add').onclick();const c=base.draft.lightCircuits.find(c=>c.id===base.circuitId);assert.equal(c.type,layer==='ac'?'ac':'normal');circuit.syncLightingTools();assert.equal(base.draft.lightPanels.at(-1).keys.length,1);}
// The editor must always read the current draft, not a snapshot captured at construction.
base.draft={...base.draft,departments:[]};region.syncDepartments();assert.equal(base.departmentId,'');
console.log('editor panel smoke tests passed');

// Browser native methods reject an incorrect receiver; simulate this in Node.
const nativeCopy=function(value){assert.equal(this,undefined);return structuredClone(value)};
base.copy=value=>nativeCopy(value);
base.draft.departments=[{id:'a',rects:[[0,0,1,1]]},{id:'b',rects:[[2,2,3,3]]}];
base.departmentId='a';base.departmentAction='select';base.scale=100;base.pos=e=>e.point;base.cv={setPointerCapture(id){assert.equal(id,1)}};base.snapSwitch={checked:false};
assert.equal(region.startDeptDrag({pointerId:1,point:[2.5,2.5]}),true);assert.equal(base.departmentId,'b');assert.equal(base.deptDrag,undefined);
region.startDeptDrag({pointerId:1,point:[2.5,2.5]});assert.equal(base.deptDrag.area,'b');region.moveDept({point:[2.6,2.5]});assert.equal(base.draft.departments[1].rects[0][0],2.1);assert.equal(base.deptDrag.initial.departments[1].rects[0][0],2);
assert.equal(base.draft.departments[0].rects[0][0],0);
