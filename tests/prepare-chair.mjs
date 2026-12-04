import * as T from '../src/vendor/three.module.js';
import {prepare} from '../src/js/models/chair/index.js';
import {readFileSync} from 'node:fs';
const original=globalThis.fetch;try{globalThis.fetch=async()=>{const b=readFileSync(new URL('../cache/models/chair/model.glb',import.meta.url));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}};await prepare(T);}finally{globalThis.fetch=original;}
