import * as T from '../src/vendor/three.module.js';
import {proceduralAccessory} from '../src/js/models/seat-accessories.js';
import {equipmentFactory} from '../src/js/models/equipment.js';
export function createModel(id){if(id==='paperCarton')return equipmentFactory(T).create({type:id,x:0,z:0,rotation:0},true).root;const geo=new T.BoxGeometry(1,1,1),mats=new Map();const material=color=>{if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.85}));return mats.get(color);};const box=(g,x,y,z,w,h,d,c)=>{const m=new T.Mesh(geo,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m;};return proceduralAccessory(T,id,box,material,{});}
