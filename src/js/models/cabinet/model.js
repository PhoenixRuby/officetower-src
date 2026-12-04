import * as T from '../../../vendor/three.module.js';
export function createModel(){
 const geometry=new T.BoxGeometry(1,1,1),mats=new Map(),gray=0xc7c9ca;
 function material(color){if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.85}));return mats.get(color)}
 function box(p,x,y,z,w,h,d,color){const m=new T.Mesh(geometry,material(color));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m;}
 const cab=new T.Group();box(cab,0,.59,0,.397,.025,.467,gray);box(cab,0,.078,0,.397,.018,.467,gray);for(const x of [-.19,.19]){box(cab,x,.33,0,.017,.51,.467,gray);for(const z of [-.17,.17]){const wheel=new T.Mesh(new T.CylinderGeometry(.029,.029,.023,12),material(0x343b42));wheel.rotation.z=Math.PI/2;wheel.position.set(x,.035,z);cab.add(wheel)}}box(cab,0,.33,-.225,.37,.51,.016,gray);
 let y=.09,i=0;for(const h of [.185,.15,.15]){const d=new T.Group();d.name=`drawer_${++i}`;cab.add(d);d.position.y=y;const front=box(d,0,h/2,.233,.365,h-.007,.018,0xcbcdd0);box(d,0,.012,0,.34,.016,.42,0x9c9fa0);for(const x of [-.16,.16])box(d,x,.05,0,.014,.08,.42,0x9c9fa0);box(d,0,.05,-.20,.34,.08,.014,0x9c9fa0);const handle=box(d,0,h*.67,.244,.13,.022,.008,0x747b7b);front.name=`drawer_${i}_front`;handle.name=`drawer_${i}_handle`;box(d,0,.025,0,.21,.012,.297,0xfff9e9);y+=h;}
 return cab;
}
