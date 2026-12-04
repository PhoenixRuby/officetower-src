import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/js/app.js',import.meta.url),'utf8');
const body=src.match(/function selectView\(target\)\{[^}]+\}/)[0];
const run=new Function('initial','isDemo',`let exteriorView=initial==='exterior',demo=isDemo,controls={mode:exteriorView?'overview':initial},calls=[];function mode(v){calls.push(v);controls.mode=v;demo=false;} ${body};return {selectView,calls};`);
for(const initial of ['exterior','overview','walk','third']){const r=run(initial,false);r.selectView(initial);assert.equal(r.calls.length,0);for(const target of ['exterior','overview','walk','third']){r.selectView(target);const n=r.calls.length;r.selectView(target);assert.equal(r.calls.length,n);}}
const r=run('overview',true);r.selectView('overview');assert.equal(r.calls.length,1);
for(const [id,target] of [['building-exterior','exterior'],['overview','overview'],['walk','walk'],['third','third']])assert.ok(src.includes(`$('#${id}').onclick=()=>selectView('${target}')`));
console.log('view selection passed');
