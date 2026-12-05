import {readFileSync,writeFileSync,mkdirSync,existsSync,renameSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {exportGLB} from './glb-export.mjs';
import {createLOD} from './lod-models.mjs';
import list from './model-build-list.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const digest=b=>createHash('sha256').update(b).digest('hex');
export async function buildModels({base=root,entries=list,force=false}={}){
 const cache=join(base,'cache/models');mkdirSync(cache,{recursive:true});const manifest=join(cache,'manifest.json');let old={};try{old=JSON.parse(readFileSync(manifest)).models||{};}catch{}const models={};
 for(const e of entries){if(!/^[a-zA-Z0-9_-]+$/.test(e.id)||Object.hasOwn(models,e.id))throw Error('Invalid model id');const hash=createHash('sha256');for(const f of [...new Set([e.source,...e.dependencies])].sort()){hash.update(f+'\0');hash.update(readFileSync(resolve(base,f)));}hash.update(readFileSync(new URL('./glb-export.mjs',import.meta.url)));hash.update(JSON.stringify(e));const key=hash.digest('hex');const dir=join(cache,e.id),file=join(dir,'model.glb');mkdirSync(dir,{recursive:true});if(!force&&old[e.id]?.hash===key&&existsSync(file)&&digest(readFileSync(file))===old[e.id].outputHash){models[e.id]=old[e.id];console.log('CACHE '+e.id);continue;}const mod=await import(pathToFileURL(resolve(base,e.source)).href+'?hash='+key);const glb=exportGLB(await mod.createModel(e.id));writeFileSync(file+'.tmp',glb);renameSync(file+'.tmp',file);models[e.id]={hash:key,outputHash:digest(glb),path:`js/models/${e.id}/model.glb`};console.log('BUILD '+e.id);}
 for(const e of entries){const m=models[e.id];m.lods={};for(const tier of ['medium','far']){const b=exportGLB(createLOD(e.id,tier));writeFileSync(join(cache,e.id,(tier==='medium'?'lod1':'lod2')+'.glb'),b);m.lods[tier]={path:`js/models/${e.id}/${tier==='medium'?'lod1':'lod2'}.glb`,outputHash:digest(b)};}}
 writeFileSync(manifest,JSON.stringify({version:1,models},null,2)+'\n');return models;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await buildModels({force:process.argv.includes('--force')});
