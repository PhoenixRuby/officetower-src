import assert from 'node:assert/strict';
import {getModel,modelRegistry} from '../src/js/objects/model-registry.js';
import {createObjectManager} from '../src/js/objects/object-manager.js';
const calls=[];const make=id=>({create:s=>{calls.push([id,s]);return s}});
const m=createObjectManager({desk:make('desk'),equipment:make('equipment'),avatar:()=>42});
for(const type of ['officeDesk','copier','shredder','paperCarton','laptop','unknown','toString']){const s={type};assert.equal(m.create(s),s);assert.equal(calls.at(-1)[0],type==='officeDesk'?'desk':'equipment')}
assert.equal(m.createAvatar(),42);assert.equal(getModel('toString'),undefined);assert.equal(getModel('paperCarton').architecture,'legacy');assert.ok(getModel('paperCarton').interactions.includes('cross-object'));assert.ok(getModel('seat:chair').interactions.includes('cross-object'));assert.equal(getModel('character').modelType,'external');assert.ok(Object.isFrozen(modelRegistry));
