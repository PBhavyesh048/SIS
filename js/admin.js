// Account menu and per-account policy editor. All writes also check the role in portal.js.
(function accountUI(){
  'use strict';
  const root=document.getElementById('sis-overlay').attachShadow({mode:'open'});
  root.innerHTML=`
    <link rel="stylesheet" href="css/account.css">
    <dialog aria-labelledby="account-title">
      <header><div><small>MN / 4Hs</small><h2 id="account-title">Account</h2></div>
        <button id="close" aria-label="Close">×</button></header>
      <div id="menu">
        <p id="identity"></p>
        <button id="settings">Admin panel</button>
        <button id="projects">Project selection</button>
        <button id="password">Change password</button>
        <button id="exit">Sign out</button>
      </div>
      <div id="admin" hidden>
        <p>Changes apply immediately to tabs in this browser profile on this site.</p>
        <label for="subject">Manage access for</label>
        <select id="subject"><option value="viewer">All viewers</option></select>
        <div id="activation"></div>
        <h3>Visible sections</h3>
        <div id="visibility" class="grid"></div>
        <h3>Document and firmware tabs</h3><div id="documents" class="grid"></div>
        <div id="editors">
          <h3>Editing permissions</h3>
          <div id="rights" class="grid"></div>
          <button id="reset">Reset user password</button>
        </div>
        <p id="message" role="status"></p>
        <button id="back">Back to account</button>
      </div>
    </dialog>`;
  const el=id=>root.getElementById(id), box=root.querySelector('dialog');
  SIS.people.forEach(name=>el('subject').add(new Option(name,name)));
  function switchItem(parent,key,text){
    const label=document.createElement('label'), input=document.createElement('input');
    input.type='checkbox';input.dataset.flag=key;
    label.append(input,document.createTextNode(text));el(parent).append(label);
  }
  switchItem('activation','enabled','Allow sign-in');
  Object.entries(SIS.sections).forEach(([key,label])=>switchItem('visibility',key,label));
  for(const group of Object.values(SIS.tabs))Object.entries(group).forEach(([key,label])=>switchItem('documents',key,label));
  Object.entries(SIS.actions).forEach(([key,[,label]])=>switchItem('rights',key,label));
  function sync(){
    if(!SIS.isAdmin()){el('admin').hidden=true;el('settings').hidden=true;return}
    const name=el('subject').value, viewer=name==='viewer';
    el('activation').hidden=el('editors').hidden=viewer;
    for(const input of root.querySelectorAll('[data-flag]')){
      const key=input.dataset.flag, section=SIS.actions[key]?.[0];
      input.checked=SIS.flag(name,key);
      input.disabled=!!section&&!SIS.flag(name,section);
    }
  }
  function panel(on){
    on=on&&SIS.isAdmin();
    el('account-title').textContent=on?'Admin panel':'Account';
    el('menu').hidden=on;el('admin').hidden=!on;box.classList.toggle('large',on);
    el('message').textContent='';
    if(on){sync();el('subject').focus()}else el('settings').hidden=!SIS.isAdmin();
  }
  SIS.account=()=>{
    const who=SIS.identity();if(!who)return;
    el('identity').textContent=who.name?who.name+' · '+who.role:'Viewer access';
    el('projects').hidden=location.hash==='#selection';
    el('password').hidden=!who.name;
    el('exit').textContent=who.name?'Sign out':'Return to sign in';
    panel(false);box.showModal();
  };
  el('subject').onchange=()=>{el('message').textContent='';sync()};
  root.addEventListener('change',e=>{
    const key=e.target.dataset.flag;
    if(!key||!SIS.isAdmin())return;
    try{
      SIS.update(el('subject').value,key,e.target.checked);
      el('message').textContent='Saved in this browser.';
    }catch{el('message').textContent='Could not save access. Check browser storage.'}
    sync();
  });
  el('close').onclick=()=>box.close();
  el('settings').onclick=()=>panel(true);
  el('back').onclick=()=>{panel(false);el('settings').focus()};
  el('exit').onclick=()=>SIS.leave();
  el('projects').onclick=()=>{box.close();location.hash='selection'};
  el('password').onclick=()=>{box.close();SIS.password()};
  el('reset').onclick=()=>{
    if(!SIS.isAdmin()||!SIS.people.includes(el('subject').value))return;
    box.close();SIS.password(true);SIS.auth.getElementById('target').value=el('subject').value;
  };
  document.addEventListener('sis-policy',sync);
})();
