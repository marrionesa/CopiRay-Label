import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';

export const labelPage={current:{widthMm:100,heightMm:150}};

export const applyLabelSize=(widthMm:number,heightMm:number)=>{
 const width=Math.max(20,Math.min(1200,Number(widthMm)||100));
 const height=Math.max(20,Math.min(1200,Number(heightMm)||150));
 const pxPerMm=width<80&&height<60?6.2:4.2;
 labelPage.current={widthMm:width,heightMm:height};
 localStorage.setItem('copiray-label-size',JSON.stringify(labelPage.current));
 window.dispatchEvent(new CustomEvent('copiray:label-size',{detail:labelPage.current}));
 const label=document.querySelector<HTMLElement>('.label');
 if(label){label.style.setProperty('width',`${width*pxPerMm}px`,'important');label.style.setProperty('height',`${height*pxPerMm}px`,'important');label.style.setProperty('flex-basis',`${width*pxPerMm}px`,'important');label.dataset.size=`${width} × ${height} mm`}
 const ruler=document.querySelector<HTMLElement>('.ruler');
 if(ruler)ruler.textContent=`0　　　${Math.round(width/4)}　　　${Math.round(width/2)}　　　${Math.round(width*0.75)}　　　${Math.round(width)} mm`;
 const status=document.querySelector<HTMLElement>('.status');
 const size=status?.querySelectorAll('span')[1];
 if(size)size.textContent=`${width} × ${height} mm · 300 DPI`;
};

function LabelSizePanel(){
 const [open,setOpen]=useState(false),[width,setWidth]=useState(String(labelPage.current.widthMm)),[height,setHeight]=useState(String(labelPage.current.heightMm));
 useEffect(()=>{const show=()=>{setWidth(String(labelPage.current.widthMm));setHeight(String(labelPage.current.heightMm));setOpen(true)};window.addEventListener('copiray:open-label-size',show);return()=>window.removeEventListener('copiray:open-label-size',show)},[]);
 const apply=()=>applyLabelSize(Number(width),Number(height));
 const preset=(w:number,h:number)=>{setWidth(String(w));setHeight(String(h));applyLabelSize(w,h)};
 if(!open)return null;
 return <aside className="label-size-panel"><header><div><span className="eyebrow">TAMAÑO DE ETIQUETA</span></div><button className="label-size-close" onClick={()=>setOpen(false)}>×</button></header><div className="label-size-presets"><button onClick={()=>preset(100,150)}>100 × 150</button><button onClick={()=>preset(100,100)}>100 × 100</button><button onClick={()=>preset(58,40)}>58 × 40</button></div><div className="label-size-fields"><label>Ancho (mm)<input type="number" min="20" max="1200" value={width} onChange={event=>setWidth(event.target.value)}/></label><label>Alto (mm)<input type="number" min="20" max="1200" value={height} onChange={event=>setHeight(event.target.value)}/></label></div><button className="label-size-apply" onClick={apply}>Aplicar tamaño</button><small>Las medidas se guardan en el documento y se usan al generar ZPL.</small></aside>;
}

export function mountLabelSizePanel(){try{const stored=JSON.parse(localStorage.getItem('copiray-label-size')||'null');if(stored?.widthMm&&stored?.heightMm)labelPage.current=stored}catch{}const host=document.createElement('div');host.id='copiray-label-size-root';document.body.appendChild(host);createRoot(host).render(<LabelSizePanel/>);const openFromFooter=(event:Event)=>{if((event.target as HTMLElement).closest('.status'))window.dispatchEvent(new CustomEvent('copiray:open-label-size'))};document.addEventListener('click',openFromFooter);const applyWhenReady=()=>{if(document.querySelector('.label')){applyLabelSize(labelPage.current.widthMm,labelPage.current.heightMm);observer.disconnect()}};const observer=new MutationObserver(applyWhenReady);observer.observe(document.body,{childList:true,subtree:true});applyWhenReady()}
