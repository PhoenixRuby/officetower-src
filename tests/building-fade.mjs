import assert from 'node:assert/strict';
import * as T from '../src/vendor/three.module.js';
import {buildingFade,injectCoverage} from '../src/js/core/building-fade.js';
const f=buildingFade(T), root=new T.Group(), geometry=new T.BoxGeometry();
const original=new T.MeshStandardMaterial(), glass=new T.MeshBasicMaterial({transparent:true,opacity:.4}), custom=new T.ShaderMaterial({uniforms:{night:{value:0}},fragmentShader:'void main(){gl_FragColor=vec4(1.);}' });
const a=new T.Mesh(geometry,original),b=new T.Mesh(geometry,[glass,custom]);a.castShadow=true;root.add(a,b);
f.apply(root,.25);assert.equal(a.material.transparent,false);assert.equal(a.material.depthWrite,true);assert.equal(b.material[0].opacity,.4);assert.equal(b.material[1].uniforms.night,custom.uniforms.night);assert.equal(b.material[1].uniforms.buildingCoverage.value,.25);assert.ok(a.customDepthMaterial);assert.ok(injectCoverage('void main() { }').includes('discard'));
const shader={uniforms:{},fragmentShader:'void main() {}'};a.material.onBeforeCompile(shader);assert.equal(shader.uniforms.buildingCoverage.value,.25);f.apply(root,.8);assert.equal(shader.uniforms.buildingCoverage.value,.8);f.restore();assert.equal(a.material,original);assert.equal(b.material[0],glass);assert.equal(a.customDepthMaterial,undefined);

// Custom floor shader may declare p and threshold in its main scope.
const source='void main(){vec2 p=vec2(0.);float threshold=0.;gl_FragColor=vec4(p,threshold,1.);}';
const injected=injectCoverage(source);assert.ok(injected.includes('buildingFadePixel'));assert.equal((injected.match(/vec2 p=/g)||[]).length,1);assert.ok(injected.includes('discard;\n  }'));
f.apply(root,.3);const retained=a.material, retainedDepth=a.customDepthMaterial;let disposed=0;retained.addEventListener('dispose',()=>disposed++);f.restore();assert.equal(disposed,0);f.apply(root,.7);assert.equal(a.material,retained);assert.equal(a.customDepthMaterial,retainedDepth);f.clear();assert.equal(disposed,1);assert.equal(a.material,original);f.apply(root,.5);assert.notEqual(a.material,retained);f.clear();

f.apply(root,.4);const old=a.material;let released=0;old.addEventListener('dispose',()=>released++);f.rotate();assert.equal(a.material,original);assert.equal(released,0);assert.ok(f.stats().retiredVariants>0);f.apply(root,.6);assert.notEqual(a.material,old);const replacement=a.material;f.restore();assert.equal(f.releaseRetired(),true);assert.equal(released,1);assert.equal(f.stats().retiredVariants,0);f.apply(root,.7);assert.equal(a.material,replacement);f.clear();
