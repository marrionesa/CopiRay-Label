const clearGuides=()=>document.querySelectorAll('.drag-guide-layer').forEach(node=>node.remove());

const showGuides=(selected:HTMLElement)=>{
 clearGuides();
 const content=selected.closest('.label-content') as HTMLElement|null;
 if(!content)return;
 const layer=document.createElement('div');layer.className='drag-guide-layer';content.appendChild(layer);
 const selectedBox={left:Number.parseFloat(selected.style.left)||0,top:Number.parseFloat(selected.style.top)||0,width:Number.parseFloat(selected.style.width)||0,height:Number.parseFloat(selected.style.height)||0};
 const objects=[...content.querySelectorAll<HTMLElement>('.object')].filter(object=>object!==selected).map(object=>({object,left:Number.parseFloat(object.style.left)||0,top:Number.parseFloat(object.style.top)||0,width:Number.parseFloat(object.style.width)||0,height:Number.parseFloat(object.style.height)||0}));
 const candidates=objects.filter(item=>Math.abs(item.left-selectedBox.left)<.8||Math.abs(item.top-selectedBox.top)<.8||Math.abs(item.left+item.width-(selectedBox.left+selectedBox.width))<.8||Math.abs(item.top+item.height-(selectedBox.top+selectedBox.height))<.8).slice(0,8);
 candidates.forEach(({left,top,width,height})=>{
  if(Math.abs(left-selectedBox.left)<.8){const line=document.createElement('div');line.className='drag-guide-line vertical';line.style.left=`${left}%`;layer.appendChild(line)}
  if(Math.abs(top-selectedBox.top)<.8){const line=document.createElement('div');line.className='drag-guide-line horizontal';line.style.top=`${top}%`;layer.appendChild(line)}
  if(Math.abs(left+width-(selectedBox.left+selectedBox.width))<.8){const line=document.createElement('div');line.className='drag-guide-line vertical';line.style.left=`${left+width}%`;layer.appendChild(line)}
  if(Math.abs(top+height-(selectedBox.top+selectedBox.height))<.8){const line=document.createElement('div');line.className='drag-guide-line horizontal';line.style.top=`${top+height}%`;layer.appendChild(line)}
 });
};

export function mountDragGuides(){
 let dragging=false,frame=0;
 const refresh=()=>{if(!dragging)return;const selected=document.querySelector<HTMLElement>('.object.selected');if(selected)showGuides(selected)};
 const schedule=()=>{window.cancelAnimationFrame(frame);frame=window.requestAnimationFrame(refresh)};
 document.addEventListener('mousedown',event=>{const target=(event.target as HTMLElement).closest('.object') as HTMLElement|null;if(!target||event.button!==0)return;dragging=true;schedule()},true);
 document.addEventListener('mousemove',()=>{if(dragging)schedule()});
 document.addEventListener('mouseup',()=>{if(!dragging)return;dragging=false;clearGuides()},true);
 document.addEventListener('click',()=>{if(!dragging)clearGuides()},true);
 window.addEventListener('blur',()=>{dragging=false;window.cancelAnimationFrame(frame);clearGuides()});
}
