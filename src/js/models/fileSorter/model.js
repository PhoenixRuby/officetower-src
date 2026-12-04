import * as T from '../../../vendor/three.module.js';
// Original file sorter dimensions, in metres.
export function createModel(){
 const g=new T.Group(),geometry=new T.BoxGeometry(1,1,1),materials=new Map();
 function b(x,y,z,w,h,d,color){if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.85}));const m=new T.Mesh(geometry,materials.get(color));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m;}
 b(0,.009,0,.28,.018,.145,0x49535c);
 b(0,.078,-.074,.28,.16,.009,0x49535c);
 for(const x of [-.13,-.065,0,.065,.13])b(x,.075,0,.008,.136,.146,0x30363c).rotation.x=.14;
 return g;
}
