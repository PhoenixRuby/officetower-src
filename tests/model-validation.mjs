import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inspectGLB,validateModels} from '../scripts/validate-models.mjs';
const report=validateModels({write:false});assert.equal(Object.keys(report.models).length,3);assert.equal(report.models.cabinet.triangles,504);assert.ok(report.models.chair.triangles>0);const b=readFileSync(new URL('../cache/models/cabinet/model.glb',import.meta.url));assert.throws(()=>inspectGLB(b.subarray(0,-1)));const corrupt=Buffer.from(b);corrupt.writeUInt32LE(1,4);assert.throws(()=>inspectGLB(corrupt));console.log('model validation tests passed');
