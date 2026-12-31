import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BARCODE_KINDS, BarcodeKind} from './barcode';

function BarcodePalette(){
 const [open,setOpen]=useState(false),[kind,setKind]=useState<BarcodeKind>('code128');
 useEffect(()=>{const onClick=(event:MouseEvent)=>{const object=(event.target as HTMLElement).closest<HTMLElement>('.object');if(!object?.querySelector('.bars'))return;const current=object.dataset.barcodeKind as BarcodeKind|undefined;if(current&&BARCODE_KINDS.some(option=>option.value===current))setKind(current);setOpen(true)};document.addEventListener('click',onClick);return()=>document.removeEventListener('click',onClick)},[]);
 const apply=()=>window.dispatchEvent(new CustomEvent('copiray:set-barcode-kind',{detail:kind}));
 if(!open)return null;
 return <aside className="barcode-palette"><header><span className="eyebrow">CÓDIGO SELECCIONADO</span><button className="barcode-palette-close" onClick={()=>setOpen(false)}>×</button></header><select value={kind} onChange={event=>setKind(event.target.value as BarcodeKind)}><optgroup label="Lineales"><option value="code128">Code 128</option><option value="code39">Code 39</option><option value="ean13">EAN-13</option><option value="ean8">EAN-8</option><option value="upca">UPC-A</option><option value="upce">UPC-E</option><option value="itf14">ITF-14</option><option value="gs1-128">GS1-128</option></optgroup><optgroup label="2D y GS1"><option value="gs1datamatrix">GS1 DataMatrix</option><option value="qrcode">QR Code</option><option value="datamatrix">Data Matrix</option><option value="pdf417">PDF417</option></optgroup></select><button onClick={apply}>Aplicar al elemento</button><small>Code 128, Code 39, EAN, UPC, ITF-14, GS1, QR, Data Matrix y PDF417.</small></aside>;
}

export function mountBarcodePalette(){const host=document.createElement('div');host.id='copiray-barcode-palette';document.body.appendChild(host);createRoot(host).render(<BarcodePalette/>)}
