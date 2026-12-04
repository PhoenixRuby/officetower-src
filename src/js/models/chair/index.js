import {prepareStaticModel,instantiateStaticModel} from '../../objects/model-loader.js';
import {chairMaterials} from './materials.js';
import {bindChair} from './behavior.js';
export {applyChairSettings,rollChairCasters} from './behavior.js';
export {chairSettings} from './state.js';
export const prepare=T=>prepareStaticModel(T,'seat:chair',new URL('./model.glb',import.meta.url));
export function makeChair(T,part){const chair=instantiateStaticModel(T,'seat:chair'),materials=chairMaterials(T);chair.traverse(o=>{if(o.isMesh){const m=materials[o.userData.materialRole];if(!m)throw Error('Missing chair material role');o.material=m;}});return bindChair(chair,part);}
