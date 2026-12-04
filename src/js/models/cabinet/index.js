import {prepareStaticModel,instantiateStaticModel} from '../../objects/model-loader.js';
import {bindCabinet} from './behavior.js';
export const prepare=T=>prepareStaticModel(T,'seat:cabinet',new URL('./model.glb',import.meta.url));
export const create=T=>bindCabinet(instantiateStaticModel(T,'seat:cabinet'));
