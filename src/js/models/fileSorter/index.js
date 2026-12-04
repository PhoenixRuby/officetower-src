import {prepareStaticModel,instantiateStaticModel} from '../../objects/model-loader.js';
export const prepare=T=>prepareStaticModel(T,'seat:fileSorter',new URL('./model.glb',import.meta.url));
export function create(T){const g=instantiateStaticModel(T,'seat:fileSorter');g.userData.surface='top';return g;}
