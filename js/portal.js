// No role is read from a URL or persisted session. Each tab signs in independently.
const SIS = (() => {
  'use strict';
  function mount(name) {
    const host = document.getElementById('sis-' + name);
    const root = host.attachShadow({mode:'open'});
    root.append(host.querySelector('template').content);
    return root;
  }
  const auth = mount('auth'), selection = mount('selection');
  const links = [...document.querySelectorAll('#sections a')];
  const sections = Object.fromEntries(links.map(a=>[a.hash.slice(1),a.textContent.trim()]));
  const tabs={
    'code-studio':{'cs-ac':'AC firmware','cs-agpt':'AGPT firmware'},
    wiring:{'wire-btn-source-ac':'AC documents','wire-btn-source-agpt':'AGPT documents'},
    'build-guide':{'bg-pdf':'Guide PDF','bg-md':'Guide research'}
  };
  const tabKeys=Object.assign({},...Object.values(tabs));
  const tab=id=>!!current&&(isAdmin()||flag(subject(),id));
  const actions = {
    code:['code-studio','Edit logic and sketches'],
    wiring:['wiring','Manage wiring files'],
    replace:['build-guide','Replace and restore guides'],
    remove:['build-guide','Remove guide files'],
    verify:['verification','Edit verification records'],
    notes:['lab','Save lab notes']
  };
  const people = directory.users.map(u=>u.name);
  const policyKey = 'mn.4hs.portal.policy.v1';
  let current = null;
  function read(){
    try { return JSON.parse(localStorage.getItem(policyKey)) || {}; }
    catch { return {}; }
  }
  // A missing flag keeps the original local grant where one exists.
  function flag(name, key, data=read()){
    const custom = data[name]?.[key];
    if(typeof custom==='boolean')return custom;
    try {
      if(key==='verify')return localStorage.getItem('saIS_verification_v1.user')==='yes';
      if(key==='code')return localStorage.getItem('mn.4hs.cs.v1.grant')!=='no';
      if(key==='replace'||key==='remove')
        return JSON.parse(localStorage.getItem('mn.4hs.build-guide.v1.permissions'))?.[key]!==false;
    } catch {}
    return key!=='verify';
  }
  const enabled=name=>name===directory.admin.name || (people.includes(name)&&flag(name,'enabled'));
  const isAdmin=()=>current?.role==='Admin';
  const subject=()=>current?.name||'viewer';
  function visible(id){
    return !!current && Object.hasOwn(sections,id) &&
      (isAdmin() || (current.role==='Viewer'||enabled(current.name)) && flag(subject(),id) && (!tabs[id]||Object.keys(tabs[id]).some(tab)));
  }
  function can(action){
    return !!current && Object.hasOwn(actions,action) && (isAdmin() ||
      current.role==='User' && visible(actions[action][0]) && flag(current.name,action));
  }
  function refresh(){
    if(current?.role==='User' && !enabled(current.name))return leave();
    links.forEach(link=>link.hidden=!visible(link.hash.slice(1)));
    for(const id of Object.keys(tabKeys))document.getElementById(id).hidden=!tab(id);
    document.dispatchEvent(new Event('sis-policy'));
    document.dispatchEvent(new Event('sis-navigate'));
  }
  function write(names,key,value){
    if(!isAdmin() || !Object.hasOwn({...sections,...tabKeys,...actions,enabled:1},key))throw Error('Admin access required');
    const data=read();
    for(const name of names){
      if(!people.includes(name) && !(name==='viewer' && Object.hasOwn({...sections,...tabKeys},key)))throw Error('Invalid account');
      data[name]={...data[name],[key]:!!value};
    }
    localStorage.setItem(policyKey,JSON.stringify(data));
    refresh();
  }
  function leave(){
    current=null;
    for(const root of [auth,selection,document.getElementById('sis-overlay').shadowRoot,document])
      root?.querySelectorAll('dialog[open]').forEach(d=>d.close());
    auth.getElementById('login').reset();
    auth.querySelector('[name=role]').dispatchEvent(new Event('change',{bubbles:true}));
    location.hash='login';
    refresh();
  }
  addEventListener('storage',event=>{
    if(current?.name && (!event.key||event.key==='mn.4hs.preview.v1.'+current.name))return leave();
    if(!event.key || event.key===policyKey)refresh();
  });
  function enter(role,name){
    current=Object.freeze({role,name});
    location.hash='selection';
    refresh();
  }
  return {
    auth,selection,sections,tabs,tab,people,actions,enabled,isAdmin,identity:()=>current,visible,can,flag,refresh,enter,leave,
    update:(name,key,val)=>write([name],key,val),
    all:key=>people.every(name=>flag(name,key)),
    grantAll:(key,val)=>write(people,key,val),
    data:Object.create(null)
  };
})();
