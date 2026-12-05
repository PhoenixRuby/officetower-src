import {applyTheme} from './ui-theme.js';
import {readOfficeFile} from './office-import.js';
import {adaptiveChoice} from './adaptive-choice.js';
import {floorPreview} from './thumbnail-display.js';
import {createProjectMenu} from './project-menu.js';
import {all,save,remove,validate,uid,download} from '../storage/layouts.js?v=6.0.0-preview.5.17';
import {basicProject} from './project-template.js';
import {projectThumbnail} from './project-thumbnail.js?v=6.0.0-preview.5.17';
import {floorsOf} from './levels.js?v=63.2.65';
import {projectDialog} from './project-dialog.js?v=49';
import {initVersionInfo} from './version-info.js?v=6.0.0-preview.5.17';
import {exportProject} from '../version.js';
import {loadingProgress} from './loading-progress.js';
const $=s=>document.querySelector(s);
initVersionInfo();
applyTheme();setInterval(()=>applyTheme(),30000);

let settingsInit;
$('#home-settings').onclick=async()=>{
  if(!settingsInit) settingsInit=import('./home-view-settings.js').then(m=>m.initHomeViewSettings());
  try{await settingsInit;$('#view-settings').click()}catch(e){settingsInit=null;status.textContent=e.message;}
};
let records=[],busy=false;const home=$('#project-home'),status=$('#project-message');
const fail=e=>{status.textContent=e.message;busy=false;loadingProgress.hide();home.classList.remove('home-entering','home-leaving');home.hidden=false;document.body.classList.remove('initializing');document.body.classList.add('project-pending');};
let logoDispose;const logo=$("#home-logo");let logoLoading=false,firstDrag=null;async function startLogo(){if(logoLoading||logoDispose||busy)return;logoLoading=true;try{const [T,m]=await Promise.all([import("three"),import("./home-logo.js")]);await m.prepareLogo(T);if(!busy)logoDispose=m.homeLogo(T,logo,firstDrag)}catch(e){console.warn(e)}finally{logoLoading=false;firstDrag=null}}logo.addEventListener("pointerdown",e=>{if(logoDispose||e.button!==0)return;firstDrag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,down:true};startLogo()});window.addEventListener('pointermove',e=>{if(firstDrag?.id===e.pointerId){firstDrag.dx=e.clientX-firstDrag.x;firstDrag.dy=e.clientY-firstDrag.y}});for(const type of ["pointerup","pointercancel"])window.addEventListener(type,e=>{if(firstDrag?.id===e.pointerId)firstDrag.down=false});logo.addEventListener("keydown",e=>{if(e.key==="Enter")startLogo()});
async function activate(make,{animate=true}={}){if(busy)return;busy=true;try{const r=validate(await make());if(!records.some(x=>x.id===r.id))await save(r);localStorage.setItem('office-layout',r.id);logoDispose?.();logoDispose=null;home.classList.remove('home-entering');if(animate&&!home.hidden){home.classList.add('home-leaving');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)await new Promise(r=>setTimeout(r,350));}home.hidden=true;home.classList.remove('home-leaving');document.body.classList.remove('project-pending');document.body.classList.add('initializing');loadingProgress.show();await import('../app.js?v=6.0.0-preview.5.42.10');}catch(e){fail(e)}}
function create(template){return async()=>{if(busy)return;const name=await projectDialog({title:'建立辦公室',value:template||'新辦公室',fieldLabel:'辦公室名稱',confirmText:'建立辦公室'});if(name)activate(()=>{const r=basicProject(uid());if(template==='標準開放式樓層'){r.floorCells=['1,1','2,1','3,1'];r.objects.push({...r.objects[0],id:uid(),x:r.objects[0].x-3.375},{...r.objects[0],id:uid(),x:r.objects[0].x+3.375});r.ceiling={};}return {...r,name}})}}
async function importFile(f){if(!f||busy)return;try{const data=validate(await readOfficeFile(f));await activate(()=>({...data,id:uid()}));}catch(e){await projectDialog({title:'匯入失敗',message:e.message,confirmText:'關閉',infoOnly:true})}}
$('#project-create').onclick=create();$('#project-import').onclick=()=>$('#project-file').click();$('#project-file').onchange=e=>{importFile(e.target.files[0]);e.target.value=''};
const drop=$('#home-drop');document.body.append(drop);let dragDepth=0;const isFile=e=>Array.from(e.dataTransfer?.types||[]).includes('Files');const resetDrop=()=>{dragDepth=0;drop.hidden=true;};const canDrop=()=>!home.hidden&&!busy&&!document.querySelector('dialog[open]');
window.addEventListener('dragenter',e=>{if(home.hidden||!isFile(e))return;e.preventDefault();if(canDrop()){dragDepth++;drop.hidden=false;}});
window.addEventListener('dragover',e=>{if(home.hidden||!isFile(e))return;e.preventDefault();e.dataTransfer.dropEffect=canDrop()?'copy':'none';if(canDrop())drop.hidden=false;});
window.addEventListener('dragleave',e=>{if(!isFile(e))return;if(--dragDepth<=0||!e.relatedTarget&& (e.clientX<=0||e.clientY<=0||e.clientX>=innerWidth||e.clientY>=innerHeight))resetDrop();});
window.addEventListener('drop',e=>{if(home.hidden||!isFile(e))return;e.preventDefault();resetDrop();if(!canDrop())return;const files=e.dataTransfer.files;if(files.length!==1){status.textContent='一次請匯入一個配置檔';return;}importFile(files[0]);});
window.addEventListener('blur',resetDrop);

for(const b of home.querySelectorAll('[data-template]'))b.onclick=create(b.dataset.template);
const search=$('#project-search'),sort=adaptiveChoice($('#project-sort'),{options:[{value:'recent',label:'最近編輯',icon:'clock'},{value:'name',label:'名稱',icon:'name'}],value:'recent',storageKey:'office-home-sort',onChange:render});search.oninput=render;

function render(){const list=$('#project-saved');list.replaceChildren();$('#project-count').textContent=`${records.length} 個存檔`;const rows=records.filter(r=>r.name.toLowerCase().includes(search.value.toLowerCase())).sort((a,b)=>sort.value==='name'?a.name.localeCompare(b.name,'zh-Hant'): (b.updatedAt||0)-(a.updatedAt||0));for(const r of rows){const card=document.createElement('article');card.className='home-record';const open=document.createElement('div');open.className='home-open';const level=r.lastEditedLevel??r.thumbnailLevel??0;const img=floorPreview(r,level,true);const info=document.createElement('button');info.type='button';info.className='home-open-info';const name=document.createElement('strong'),meta=document.createElement('span');name.textContent=r.name;const floors=floorsOf(r);const overlay=document.createElement('span');overlay.className='home-floor-overlay';const heading=document.createElement('strong');heading.textContent=`樓層資訊 · 共 ${floors.length} 個樓層`;overlay.append(heading);const floorList=document.createElement('span');floorList.className='home-floor-list';floorList.tabIndex=0;floorList.setAttribute('aria-label','樓層清單');overlay.append(floorList);for(const f of floors.slice().reverse()){const line=document.createElement('span');line.className='home-floor-line';line.classList.toggle('current',f.level===level);const badge=document.createElement('b'),info=document.createElement('span'),name=document.createElement('strong'),count=document.createElement('small');badge.className='home-floor-badge';badge.textContent=`${f.level+(r.buildingSettings?.first??1)}F`;name.textContent=f.floorName||'未命名樓層';count.textContent=`${f.objects.filter(o=>o.type==='officeDesk').length} 個座位`;info.append(name,count);line.append(badge,info);floorList.append(line)}img.append(overlay);meta.textContent=`${floors.length} 個樓層 · ${floors.reduce((n,f)=>n+f.objects.filter(o=>o.type==='officeDesk').length,0)} 個座位`;info.append(name,meta);open.append(img,info);info.onclick=()=>activate(()=>r);const footer=document.createElement('footer'),date=document.createElement('small');date.textContent=r.updatedAt?'編輯於 '+new Date(r.updatedAt).toLocaleDateString('zh-TW'):'尚無編輯時間';footer.append(date);const menu=createProjectMenu();const action=menu.addAction;action('開啟',()=>activate(()=>r));action('重新命名',async()=>{const n=await projectDialog({title:'重新命名',value:r.name});if(n){await save({...r,name:n});await refresh()}});action('建立副本',async()=>{const n=await projectDialog({title:'建立副本',value:r.name+' 副本'});if(n){await save({...r,id:uid(),name:n});await refresh()}});action('匯出',()=>download(r.name+'.json',new Blob([JSON.stringify(exportProject(r),null,2)],{type:'application/json'})));action('刪除',async()=>{if(await projectDialog({title:'刪除辦公室',name:r.name,message:'此操作無法復原',danger:true})){await remove(r.id);await refresh()}});card.append(open,footer,menu.element);card.style.setProperty('--entry-index',Math.min(list.children.length,10));list.append(card)}if(!rows.length)list.textContent=records.length?'沒有符合的辦公室':'尚無辦公室存檔';}
async function refresh(){records=await all();render()}
// Resolve the startup destination before exposing any homepage content.
const returning=sessionStorage.getItem('office-return-home')==='1';
sessionStorage.removeItem('office-return-home');

if(!returning&&localStorage.getItem('office-layout')){document.body.classList.add('initializing');loadingProgress.show();}
refresh().then(()=>{
  const id=localStorage.getItem('office-layout');
  const last=records.find(r=>r.id===id);
  if(last&&!returning)return activate(()=>last,{animate:false});
  if(id)localStorage.removeItem('office-layout');
  loadingProgress.hide();
  const animate=true;
  if(animate)home.classList.add('home-entering');
  document.body.classList.remove('initializing');
  document.body.classList.add('project-pending');
  home.hidden=false;
  if(animate)setTimeout(()=>home.classList.remove('home-entering'),1200);
}).catch(fail);
