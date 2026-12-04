import assert from 'node:assert/strict';
import {EditorManager} from '../src/js/editor/editor-manager.js';
import {CeilingEditor} from '../src/js/editor/panels/ceiling-editor.js';
const nodes=new Map();const $=id=>{if(!nodes.has(id))nodes.set(id,{value:'',setAttribute(k,v){this[k]=v},replaceChildren(){}});return nodes.get(id)};
const kinds=['lamp','roundVent'].map(kind=>({dataset:{kind},setAttribute(k,v){this[k]=v}}));globalThis.document={querySelectorAll:()=>kinds,activeElement:null};globalThis.Option=class{};
let draft={ceiling:{}};const context={get draft(){return draft},$,draw(){},change(fn){fn()},checkpoint(){},planCeilingCells:()=>[{id:'a',parts:[[0,0,1,1]]}],msg(){}};
const manager=new EditorManager();manager.define('ceiling',c=>new CeilingEditor(c));const e=manager.register('ceiling',context);assert.equal(kinds[0].onclick,undefined);manager.activate('ceiling');kinds[1].onclick();assert.equal(kinds[1]['aria-pressed'],'true');e.paint(.5,.5);assert.equal(draft.ceiling.a,'roundVent');manager.activate('floor');assert.equal(kinds[1].onclick,null);assert.equal($('#region-init').onclick,null);draft={ceiling:{}};manager.activate('ceiling');assert.equal(e.kind,'roundVent');e.paint(.5,.5);assert.equal(draft.ceiling.a,'roundVent');manager.activate(null);assert.equal(kinds[1].onclick,null);console.log('editor manager lifecycle passed');
