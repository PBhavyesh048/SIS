(function auth(root){

'use strict';
const enter=SIS.enter;delete SIS.enter;
const byId = id => root.getElementById(id);
const login = byId('login'), update = byId('update'), manager = byId('manager');
const role = () => login.elements.role.value;
const tabs = [byId('mine'),byId('resetUser')];
let override = false;
function field(id,label,secret=false) {
  const input = '<input required id="'+id+'" type="'+(secret?'password':'text')+'" autocapitalize="none" spellcheck="false" autocomplete="off">';
  return '<div><label for="'+id+'">'+label+'</label>'+(secret
    ? '<div class="secret">'+input+'<button type="button" aria-controls="'+id+'">Show</button></div>'
    : input)+'</div>';
}
function clearError(form) {
  form.querySelector('.error').textContent='';
  form.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
}
function fail(form,message,id) {
  form.querySelector('.error').textContent=message;
  if(id) {
    byId(id).setAttribute('aria-invalid','true');
    byId(id).focus();
  }
}
function showRole() {
  const viewer=role()==='Viewer';
  byId('info').hidden=!viewer;
  byId('credentials').hidden=viewer;
  byId('credentials').innerHTML=viewer?'':field('username','Username')+field('password','Password',true);
  byId('action').textContent='Continue as '+role();
  clearError(login);
}
login.onchange=e=>{if(e.target.name==='role')showRole()};
root.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button.matches('.close,[data-dismiss]'))button.closest('dialog').close();
  if(button.closest('.secret')){
    const input=button.previousElementSibling;
    input.type=input.type==='password'?'text':'password';
    button.textContent=input.type==='password'?'Show':'Hide';
  }
});
byId('help').onclick=()=>byId('guide').showModal();
function selectTab(index) {
  override=index===1;
  tabs.forEach((tab,i)=>{
    tab.setAttribute('aria-selected',String(i===index));
    tab.tabIndex=i===index?0:-1;
  });
  byId('panel').setAttribute('aria-labelledby',tabs[index].id);
  byId('details').innerHTML=(override
    ? field('previous','Admin password (verification)',true)+field('target','Target User username')
    : '<div><label for="account">Account type</label><select id="account"><option>User</option><option>Admin</option></select></div>'+field('target','Username')+field('previous','Previous password',true))
    +field('next',override?'New password for User':'New password',true)+field('repeat','Re-enter new password',true);
  if(!override){
    byId('account').value=role()==='Admin'?'Admin':'User';
    byId('target').value=byId('username')?.value||'';
  }
  byId('save').textContent=override?'Reset user password':'Change password';
  clearError(update);
}
tabs.forEach((tab,i)=>{
  tab.onclick=()=>{if(override!==(i===1))selectTab(i)};
  tab.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();
    const next=e.key==='Home'?0:e.key==='End'?1:1-i;
    tabs[next].click();tabs[next].focus();
  };
});
byId('change').onclick=()=>{selectTab(0);manager.showModal()};
SIS.password=(reset=false)=>{
  const current=SIS.identity();
  if(!current||current.role==='Viewer'||(reset&&current.role!=='Admin'))return;
  login.elements.role.value=current.role;showRole();
  byId('username').value=current.name;
  selectTab(reset?1:0);manager.showModal();
};
manager.onclose=()=>{byId('details').replaceChildren();clearError(update)};
function finish(title,message){
  byId('status').textContent=title;
  byId('message').textContent=message;
  byId('result').querySelector('button').textContent=SIS.identity()?'Done':'Return to portal access';byId('result').showModal();
}
// Local prototype only. Each account has a separate salted verifier.
const accounts = new Map([...directory.users,directory.admin].map(user=>[user.name,user.role]));
const key=name=>'mn.4hs.preview.v1.'+name;
const normalize=id=>byId(id).value.trim().toLowerCase();
async function derive(password,salt){
  const enc=new TextEncoder();
  const material=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:210000,hash:'SHA-256'},material,256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
async function matches(name,password){
  const record=JSON.parse(localStorage.getItem(key(name))) || [directory.admin,...directory.users].find(user=>user.name===name);
  return await derive(password,record.salt)===record.hash;
}
function handle(form,submit){
  form.oninput=()=>clearError(form);
  form.onsubmit=async event=>{
    event.preventDefault();
    if(form.inert)return;
    clearError(form);
    form.inert=true;
    try{await submit()}
    catch{fail(form,'Open this file in a browser with local storage and Web Crypto enabled.')}
    finally{form.inert=false;form.querySelector('[aria-invalid]')?.focus()}
  };
}
handle(login,async()=>{
  const selected=role(),accountName=selected==='Viewer'?'':normalize('username');
  if(selected!=='Viewer'){
    const name=accountName;
    if(accounts.get(name)!==selected||!await matches(name,byId('password').value))
      return fail(login,'Check the selected role, username and password.','password');
    if(!SIS.enabled(name))return fail(login,'This account is disabled. Contact the Admin.');
    if(role()!==selected||root.querySelector('.page').hidden)return;
    showRole();
  }
  enter(selected,accountName);
});
handle(update,async()=>{
  const reset=override, type=reset?'User':byId('account').value;
  const name=normalize('target'), next=byId('next').value;
  const previous=byId('previous').value, repeat=byId('repeat').value;
  const source=byId('target');
  if(accounts.get(name)!==type)return fail(update,'Enter a valid '+type+' username.','target');
  if(!next.trim())return fail(update,'Enter a new password.','next');
  if(next!==repeat)return fail(update,'The new passwords don’t match.','repeat');
  const valid=await matches(reset?directory.admin.name:name,previous);
  if(!manager.open||source!==byId('target'))return;
  if(!valid)return fail(update,reset?'Admin verification failed.':'The previous password is incorrect.','previous');
  const salt=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  const hash=await derive(next,salt);
  if(!manager.open||source!==byId('target'))return;
  localStorage.setItem(key(name),JSON.stringify({salt,hash}));
  manager.close();
  showRole();
  finish('Password updated','The new password for '+name+' is saved in this browser. You can now sign in with it.');
});
showRole();

})(SIS.auth);
