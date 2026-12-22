// Hash routes keep static deployments and file:// working without rewrite rules.
(function router(){
  'use strict';
  const workspace=document.getElementById('sis-workspace'), progress=document.getElementById('sis-progress');
  const auth=SIS.auth.querySelector('.page'), selection=SIS.selection.querySelector('.page');
  const account=SIS.selection.getElementById('account');
  const labs=['soil','relay','sg90-lab','pump-lab','buzzer-lab','lm2596-lab','pack-lab'];
  const group=id=>labs.includes(id)||id.startsWith('relay-')?'lab':
    ['setup','cycle'].includes(id)?'overview':id;
  const first=()=>Object.keys(SIS.sections).find(SIS.visible);
  let loadPromise, ready=false, active='', serial=0;
  SIS.inPrototype=()=>!workspace.hidden;
  function script(path){
    return new Promise((resolve,reject)=>{
      const node=document.createElement('script');
      node.async=false;node.src=path;
      node.onload=resolve;node.onerror=()=>reject(Error(path));
      document.head.append(node);
    });
  }
  async function boot(){
    const bar=progress.querySelector('progress'),status=progress.querySelector('p');
    const {assets,modules}=SIS.files;
    bar.max=assets.length+modules.length;bar.value=0;
    const fetchGroup=files=>Promise.all(files.map(f=>script(f).then(()=>bar.value++)));
    status.textContent='Loading diagrams, documents and 3D models…';
    await fetchGroup(assets);
    for(const [name,text] of Object.entries(SIS.data)){
      const target=document.getElementById(name);
      if(target?.tagName==='SCRIPT')target.textContent=text;
    }
    status.textContent='Preparing interactive sections…';
    await fetchGroup(modules);
    SIS.data=Object.create(null);
    ready=true;
  }
  function route(){
    const token=++serial, who=SIS.identity();
    let id=location.hash.slice(1);
    if(!who)id='login';
    else if(!id||id==='login')return SIS.leave();
    else if(id!=='selection'&&!SIS.visible(group(id)))id=first()||'selection';
    if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);
    account.textContent=who?.name?who.name+' · '+who.role:'Viewer access';
    const card=SIS.selection.querySelector('[aria-labelledby=plant]');
    card.disabled=!first();card.title=card.disabled?'No sections enabled for this account':'';
    if(id===active)return;
    active=id;
    document.querySelectorAll('dialog[open]').forEach(d=>d.close());
    for(const shadow of [SIS.auth,SIS.selection,document.getElementById('sis-overlay').shadowRoot])
      shadow.querySelectorAll('dialog[open]').forEach(d=>d.close());
    const project=!['login','selection'].includes(id);
    auth.hidden=id!=='login';selection.hidden=id!=='selection';
    workspace.hidden=!project||!ready;
    progress.hidden=!project||ready;
    const label=project?'Static Prototype':id==='selection'?'Select Project Type':'Portal access';
    document.title=label+' | Smart Automatic Irrigation System';
    document.querySelector('meta[name=theme-color]').content=id==='selection'?'#0a0a0a':'#174c39';
    window.scrollTo(0,0);
    if(ready) document.dispatchEvent(new Event('sis-route'));
    if(project&&!ready){
      loadPromise??=boot();
      loadPromise.then(()=>{
        if(token!==serial)return;
        progress.hidden=true;workspace.hidden=false;
        document.dispatchEvent(new Event('sis-route'));
        window.scrollTo(0,0);
      }).catch(error=>{
        progress.querySelector('p').textContent='Unable to load '+error.message+'. Check the project files and refresh.';
      });
    }
  }
  account.onclick=SIS.account;
  SIS.selection.querySelector('[aria-labelledby=plant]').onclick=()=>{if(first())location.hash=first()};
  SIS.selection.querySelector('[aria-labelledby=rover]').onclick=()=>{
    SIS.selection.getElementById('selection').textContent='Non-Static Prototype selected';
    SIS.selection.querySelector('dialog').showModal();
  };
  document.addEventListener('sis-navigate',route);
  window.addEventListener('hashchange',route);
  SIS.refresh();
})();
