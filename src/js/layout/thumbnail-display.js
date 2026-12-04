export function floorPreview(layout,level,cover=false){
 const box=document.createElement('span');box.className='floor-preview'+(cover?' home-preview':'');
 const image=layout.floorThumbnails?.[level]??(layout.thumbnailLevel===level?layout.thumbnail:null);
 const img=document.createElement('img');img.alt='樓層預覽';
 const fallback=()=>{box.classList.add('preview-placeholder');img.src='assets/project-building.png';};
 if(typeof image==='string'&&/^data:image\/(webp|png);base64,/.test(image)){img.src=image;img.onerror=()=>{img.onerror=null;fallback()};}else fallback();box.append(img);
 if(cover){const badge=document.createElement('span');badge.className='preview-level';badge.textContent=(level+(layout.buildingSettings?.first??1))+'F';box.append(badge);}return box;
}