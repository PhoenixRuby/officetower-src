if(Number(process.versions.node.split(".")[0])<22)throw Error("Node.js 22+ required");
import {validateModels} from "./validate-models.mjs";
import {buildModels} from "./build-models.mjs";
import "./model-status.mjs";
import {writeFileSync,cpSync,rmSync,mkdirSync,readFileSync,readdirSync,statSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const src=join(root,'src'),site=join(root,'site');
const entries=['index.htm','js','css','assets','vendor','manifest.webmanifest'];
for(const name of entries)statSync(join(src,name));
const models=await buildModels({force:process.argv.includes("--force")});
validateModels();
rmSync(site,{recursive:true,force:true});mkdirSync(site);
for(const name of entries)cpSync(join(src,name),join(site,name),{recursive:true});
for(const name of ['CHANGELOG.md','ROADMAP.md','MODULE_MAP.md','KNOWN_ISSUES.md','TESTING.md','MODEL-SPEC.md','MODEL-MIGRATION.md','MODEL-METRICS.json']){cpSync(join(root,name),join(site,name));verify(join(root,name),join(site,name));}
function verify(a,b){if(statSync(a).isDirectory()){for(const n of readdirSync(a))verify(join(a,n),join(b,n));}else if(!readFileSync(a).equals(readFileSync(b)))throw Error('Output mismatch: '+b);}
for(const name of entries)verify(join(src,name),join(site,name));
console.log('site built and verified');
for(const [id,m] of Object.entries(models)){const dest=join(site,m.path);mkdirSync(join(dest,'..'),{recursive:true});cpSync(join(root,'cache/models',id,'model.glb'),dest);verify(join(root,'cache/models',id,'model.glb'),dest);for(const [tier,l] of Object.entries(m.lods)){const target=join(site,l.path),source=join(root,'cache/models',id,(tier==='medium'?'lod1':'lod2')+'.glb');cpSync(source,target);verify(source,target);}if(id!=='chair')rmSync(join(dest,'..','model.js'),{force:true});}

writeFileSync(join(site,"js/objects/model-versions.js"),"export default "+JSON.stringify(Object.fromEntries(Object.entries(models).flatMap(([id,m])=>[[id,m.outputHash],...Object.entries(m.lods).map(([tier,l])=>[id+'@'+tier,l.outputHash])])))+";\n");

// Verify the runtime LOD dependency after build-only model sources are removed.
await import(new URL("../site/js/core/furniture-lod.js",import.meta.url));
console.log("Deployed furniture LOD module import verified");
