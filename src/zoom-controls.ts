function zoomButton(direction:'in'|'out'){
  const buttons=[...document.querySelectorAll<HTMLButtonElement>('.actions button')];
  if(direction==='in')buttons[3]?.click();
  else if(direction==='out')buttons[2]?.click();
}

export function mountZoomControls(){
  const bind=()=>{
    const workspace=document.querySelector<HTMLElement>('.workspace');
    if(!workspace||workspace.dataset.zoomBound==='true')return;
    workspace.dataset.zoomBound='true';
    workspace.addEventListener('wheel',event=>{
      event.preventDefault();
      zoomButton(event.deltaY<0?'in':'out');
    },{passive:false});
  };
  document.addEventListener('keydown',event=>{
    if(!event.ctrlKey&&!event.metaKey)return;
    if(event.key==='+'||event.key==='='){event.preventDefault();zoomButton('in');}
    else if(event.key==='-'){event.preventDefault();zoomButton('out');}
  });
  const observer=new MutationObserver(bind);observer.observe(document.body,{childList:true,subtree:true});bind();
}
