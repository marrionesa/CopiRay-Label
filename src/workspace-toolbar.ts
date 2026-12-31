export function mountWorkspaceToolbar(){
  if(document.querySelector('.workspace-toolbar-overlay'))return;
  const toolbar=document.createElement('div');toolbar.className='workspace-toolbar workspace-toolbar-overlay';
  const info=document.createElement('span');info.className='workspace-info';info.textContent='LOCAL-FIRST  ·  MULTIMARCA  ·  ZPL NATIVO  ·  COLA SEGURA';
  const controls=document.createElement('div');controls.className='workspace-controls';
  const actions=()=>[...document.querySelectorAll<HTMLButtonElement>('.actions button')];
  const button=(label:string,index:number)=>{const item=document.createElement('button');item.type='button';item.textContent=label;item.onclick=()=>actions()[index]?.click();return item};
  controls.append(button('−',2));const zoom=document.createElement('span');zoom.className='workspace-zoom';zoom.textContent='100%';controls.append(zoom);controls.append(button('+',3));controls.append(button('↶',0));controls.append(button('↷',1));
  const edition=document.createElement('button');edition.className='workspace-edition';edition.onclick=()=>document.querySelector<HTMLElement>('.license-chip')?.click();
  const documentButton=document.createElement('button');documentButton.className='workspace-document';documentButton.textContent='▣  CopiRay Label';
  toolbar.append(info,controls,edition,documentButton);document.body.appendChild(toolbar);
  const sync=()=>{const workspace=document.querySelector<HTMLElement>('.workspace');if(!workspace)return;const rect=workspace.getBoundingClientRect();toolbar.style.left=`${rect.left}px`;toolbar.style.top=`${rect.top}px`;toolbar.style.width=`${rect.width}px`;const current=document.querySelector<HTMLElement>('.actions span');if(current)zoom.textContent=current.textContent||'100%';const license=document.querySelector<HTMLElement>('.license-chip');const editionName=license?.textContent?.trim()||'Standard';edition.textContent=`●  ${editionName.toUpperCase()}`;};
  window.setInterval(sync,120);sync();
}
