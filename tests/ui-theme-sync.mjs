import assert from 'node:assert/strict';
const store=new Map(), listeners={}; const buttons=['auto','dark','light','auto','dark','light'].map(mode=>({dataset:{uiTheme:mode},setAttribute(k,v){this[k]=v}}));
let dark=false;globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};globalThis.document={body:{classList:{toggle:(k,v)=>dark=v,add(){}}},documentElement:{style:{}},querySelectorAll:s=>s==='[data-ui-theme]'?buttons:[],addEventListener:(k,v)=>listeners[k]=v};const events=[];globalThis.window={addEventListener:(k,v)=>listeners[k]=v,dispatchEvent:e=>events.push(e.detail)};globalThis.MutationObserver=class{observe(){}};
globalThis.ResizeObserver=class{observe(){} unobserve(){}};globalThis.requestAnimationFrame=()=>1;
const {applyTheme,themeMode}=await import('../src/js/layout/ui-theme.js');
for(const [index,mode] of [[1,'dark'],[5,'light'],[3,'auto']]){listeners.click({target:{closest:()=>buttons[index]},preventDefault(){}});assert.equal(themeMode(),mode);assert.equal(buttons.filter(b=>b['aria-pressed']==='true').length,2);assert.ok(buttons.filter(b=>b['aria-pressed']==='true').every(b=>b.dataset.uiTheme===mode));if(mode!=='auto')assert.equal(dark,mode==='dark');}
store.set('office-ui-theme','night');applyTheme();assert.equal(dark,true);console.log('theme sync passed');

assert.deepEqual(events,['dark','light','auto']);
