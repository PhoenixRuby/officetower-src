import assert from 'node:assert/strict';
import {resolveTier,chooseTier} from '../src/js/objects/model-resources.js';
const r={id:'seat:test',urls:{near:'model.glb',medium:'lod1.glb'}};
assert.equal(resolveTier(r,'far'),'medium');assert.equal(resolveTier({id:'x',urls:{near:'a'}},'far'),'near');
assert.equal(chooseTier(40),'far');assert.equal(chooseTier(49,'far'),'far');assert.equal(chooseTier(105,'medium'),'medium');assert.equal(chooseTier(130,'medium'),'near');assert.throws(()=>resolveTier(r,'bad'));console.log('resource tiers verified');
