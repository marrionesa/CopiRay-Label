const labels=(size:number)=>['0',String(size/4),String(size/2),String(size*.75),`${size} mm`];
const pageSize=()=>{const status=document.querySelector<HTMLElement>('.status');const text=status?.querySelectorAll('span')[1]?.textContent||'';const match=text.match(/([\d.]+)\s*×\s*([\d.]+)\s*mm/);if(match)return{widthMm:Number(match[1]),heightMm:Number(match[2])};try{return JSON.parse(localStorage.getItem('copiray-label-size')||'null')||{widthMm:100,heightMm:150}}catch{return{widthMm:100,heightMm:150}}};

export function mountWorkspaceRulers(){
  if(document.querySelector('.workspace-rulers-overlay'))return;
  const overlay=document.createElement('div');overlay.className='workspace-rulers-overlay';
  const horizontal=document.createElement('div');horizontal.className='ruler-scale';
  const vertical=document.createElement('div');vertical.className='vertical-ruler';
  const guides=document.createElement('div');guides.className='canvas-guides';
  ['left','right','top','bottom'].forEach(side=>{const line=document.createElement('i');line.className=`guide-${side}`;guides.appendChild(line)});
  overlay.append(horizontal,vertical,guides);document.body.appendChild(overlay);
  const sync=()=>{
    const stage=document.querySelector<HTMLElement>('.stage');const label=document.querySelector<HTMLElement>('.label');if(!stage||!label)return;
    const stageRect=stage.getBoundingClientRect();const labelRect=label.getBoundingClientRect();const left=labelRect.left-stageRect.left;const top=labelRect.top-stageRect.top;const size=pageSize();
    horizontal.replaceChildren(...labels(size.widthMm).map(value=>{const span=document.createElement('span');span.textContent=value;return span}));
    vertical.replaceChildren(...labels(size.heightMm).map(value=>{const span=document.createElement('span');span.textContent=value;return span}));
    horizontal.style.left=`${labelRect.left}px`;horizontal.style.top=`${Math.max(stageRect.top,labelRect.top-30)}px`;horizontal.style.width=`${labelRect.width}px`;
    vertical.style.left=`${Math.max(0,labelRect.left-22)}px`;vertical.style.top=`${labelRect.top}px`;vertical.style.height=`${labelRect.height}px`;
    guides.style.setProperty('left',`${stageRect.left}px`,'important');guides.style.setProperty('top',`${stageRect.top}px`,'important');guides.style.setProperty('width',`${stageRect.width}px`,'important');guides.style.setProperty('height',`${stageRect.height}px`,'important');
    const l=labelRect.left-stageRect.left,t=labelRect.top-stageRect.top,w=labelRect.width,h=labelRect.height;
    const set=(selector:string,style:Record<string,string>)=>{const node=guides.querySelector<HTMLElement>(selector);if(node)Object.entries(style).forEach(([key,value])=>node.style.setProperty(key,value,'important'))};
    set('.guide-left',{left:`${l}px`,right:'auto'});set('.guide-right',{left:`${l+w}px`,right:'auto'});set('.guide-top',{top:`${t}px`,bottom:'auto'});set('.guide-bottom',{top:`${t+h}px`,bottom:'auto'});
  };
  window.setInterval(sync,120);sync();
}
