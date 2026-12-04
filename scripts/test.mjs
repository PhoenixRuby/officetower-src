import {readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const perf=['furniture-lod.mjs','render-performance.mjs','performance-recording.mjs'];
const files=process.argv.includes('--performance')?perf:readdirSync(root+'tests').filter(n=>n.endsWith('.mjs')&&n!=='prepare-chair.mjs').sort();
let failed=0;for(const f of files){const r=spawnSync(process.execPath,['tests/'+f],{cwd:root,encoding:'utf8'});console.log(`${r.status===0?'PASS':'FAIL'} ${f}`);if(r.status!==0){failed++;console.log(r.stderr||r.error||r.stdout);}}
console.log(`${files.length-failed}/${files.length} passed`);process.exitCode=failed?1:0;
