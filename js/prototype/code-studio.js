(()=>{
'use strict';
const patterns={"P_READ": [[2500, 100]], "P_PUMP_T": [[2800, 150], [0, 80], [1400, 150]], "P_PUMP_A": [[1, 220], [0, 100], [1, 70]], "P_PAUSE": [[2000, 500]], "P_DRY": [[2500, 100], [0, 100], [2500, 100]], "P_TANK": [[2500, 500], [0, 150], [2500, 100], [0, 100], [2500, 100]], "P_SENS": [[2500, 100], [0, 100], [2500, 100], [0, 100], [2500, 100], [0, 100], [2500, 100]], "P_BATT": [[2500, 100], [0, 100], [2500, 100], [0, 100], [2500, 100], [0, 100], [2500, 100], [0, 100], [2500, 100]]};
// Virtual milliseconds. Hardware inputs are deterministic, no sketch text is executed.
const clamp=(v,a,b)=>Math.min(b,Math.max(v,a)), pct=v=>clamp(v,0,100);
const commands={ac:['help','status','start','read','cal dry','cal wet','jog 20','jog 100','stop','auto','reset'],agpt:['start','stop','status','pulse on','pulse off','clear']};
function settings(source,base,ac){
 const names=ac?'PUMP_ENABLED RELAY_ACTIVE_HIGH BUZZER_PASSIVE MOIST_LOW MOIST_TARGET PULSE_MS SOAK_MS FIRST_CYCLE_MS MAX_PULSES DAILY_PUMP_CAP_MS MIN_RISE ANGLE_RETRACT ANGLE_DIP SERVO_STEP_MS SETTLE_MS VBAT_WARN VBAT_LOCK VBAT_RELEASE':'COMMISSIONED PULSE_DEFAULT AUTO_4H DRY WET TARGET CRITICAL MIN_RAW MAX_RAW MAX_SPREAD HOME_US DIP_US SETTLE_MS RETURN_MS WINDOW_MS MAX_RUN_MS MIN_RISE CUT_MV WARN_MV RECOVER_MV PERIOD SAMPLE';
 const c={},fail=s=>{throw Error(s)};
 function shape(text,read){
 text=text.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,s=>s.startsWith('/')?'':s);
 for(const k of names.split(' ')){
 const re=new RegExp('\\b'+k+'\\s*=\\s*(true|false|-?\\d+(?:\\.\\d+)?[fFuUlL]*)\\s*(?=[,;])');
 const value=text.match(re)?.[1];if(!value)fail('Expected a literal for '+k);
 const v=value==='true'||value==='false'?value==='true':parseFloat(value);
 if(read)c[k]=v;else if(typeof c[k]!==typeof v)fail('Check the type of '+k);
 text=text.replace(re,k+'=');
 }
 return text.replace(/\s+/g,'');
 }
 const input=shape(source,true);
 if(input!==shape(base,false))fail('Only literal tuning changes are simulated. Edited logic requires an ESP32 compiler.');
 const require=(ok,s)=>{if(!ok)fail('Check '+s)};
 for(const [k,v] of Object.entries(c))if(typeof v==='number')require(Number.isFinite(v)&&v>=0&&v<=4294967295&&(/^(VBAT_|MOIST_|MIN_RISE)/.test(k)||Number.isInteger(v)),k);
 if(!ac){
 require([c.DRY,c.WET].every(v=>v>=c.MIN_RAW&&v<=c.MAX_RAW)&&Math.abs(c.DRY-c.WET)>=300,'calibration');
 require(c.CRITICAL<c.TARGET&&c.TARGET<=100,'threshold');
 require(c.SAMPLE>0&&c.WINDOW_MS>=c.SAMPLE&&c.WINDOW_MS<c.MAX_RUN_MS&&c.MIN_RISE>0&&c.MAX_RUN_MS<c.PERIOD&&c.SETTLE_MS>=300&&c.RETURN_MS>=1500,'timing');
 require([c.HOME_US,c.DIP_US].every(v=>v>=1000&&v<=2000)&&c.HOME_US!==c.DIP_US,'servo limits');
 require(c.CUT_MV<c.WARN_MV&&c.WARN_MV<c.RECOVER_MV,'battery limits');
 }else{
 require(c.SERVO_STEP_MS&&c.PULSE_MS&&c.MAX_PULSES<=255&&c.MAX_PULSES>0&&c.MOIST_LOW<=c.MOIST_TARGET&&c.MOIST_TARGET<=100,'AC tuning');
 c.PERIOD=14400000;
 }
 return c;
}
function machine(ac,c,b,nvs,emit,why=1){
 const s={t:0,state:ac?'IDLE':'LOCKED',fault:ac?nvs.fault:'none',raw:0,spread:0,valid:false,m:0,today:0,pulses:0,pulse:c.PULSE_DEFAULT,servo:ac?c.ANGLE_RETRACT:null,pack:b.mv,auto:ac||c.AUTO_4H,next:ac?c.FIRST_CYCLE_MS:c.PERIOD,pattern:'',start:0};
 let due=Infinity,day=86400000,job='',low=false,from=s.servo,target=from,baseline=0,windowAt=0,checked=0,sampled=0,reported=0,warned=false,line=[],bad=false,notes=[],soundAt=0;
 const out=m=>emit(s.t,m),sec=()=>Math.floor(s.t/1000),cal=()=>nvs.dry-nvs.wet>=200;
 const play=(name,seq)=>{s.pattern=name;soundAt=s.t;notes=seq};
 function buzz(){
 let age=s.t-soundAt;
 for(const [hz,ms] of notes){if(age<ms)return [s.pattern,hz];age-=ms}
 if(!ac&&s.state==='PUMPING'&&s.pulse)return ['40 ms chirp',(s.t-s.start)%2500<40?1:0];
 return ['Silent',0];
 }
 function soil(){
 // Reproducible ordered ADC samples. AC uses the trimmed spread, AGPT uses extrema.
 const a=[],mid=ac?12:2,r=Math.round(b.raw);
 for(let i=-mid;i<=mid;i++)a.push(clamp(r+Math.round(i*b.noise/(ac?20:4)),0,4095));
 s.raw=a[mid];s.spread=ac?a[22]-a[2]:a[4]-a[0];
 return ac?s.raw>10&&s.raw<4090&&s.spread<=300:a[0]>=c.MIN_RAW&&a[4]<=c.MAX_RAW&&s.spread<=c.MAX_SPREAD;
 }
 function set(state,ms=Infinity){
 s.state=state;s.start=s.t;due=s.t+ms;out('[STATE] t='+sec()+'s '+state);
 }
 const alarm=()=>{const name={DRY_BREACH:'P_DRY',EMPTY_TANK:'P_TANK',SENSOR_FAULT:'P_SENS'}[s.fault];if(name)play(name,patterns[name])};
 function fault(name){s.fault=nvs.fault=name;out("[ALERT] t="+sec()+"s code="+name+" latched=1 (type 'reset' after fixing)");alarm()}
 function battery(){
 const v=b.mv/1000;
 if(v<=c.VBAT_LOCK)low=true;else if(v>=c.VBAT_RELEASE)low=false;
 out('[BATT] v='+v.toFixed(2)+' '+(low?'LOCKOUT':v<=c.VBAT_WARN?'WARNING':'OK'));
 if(low||v<=c.VBAT_WARN)play('P_BATT',patterns.P_BATT);
 return !low;
 }
 function move(angle,state,min=0){
 from=s.servo;target=clamp(angle,10,170);s.relaxed=false;
 set(state,Math.max(min,Math.abs(target-from)*c.SERVO_STEP_MS));
 }
 function dip(j){job=j;move(c.ANGLE_DIP,'DIPPING')}
 function start(){
 s.pulses=0;s.next=s.t+c.PERIOD;
 if(s.fault!=='NONE'){out('[CYCLE] skipped, fault='+s.fault);alarm()}
 else if(!cal())out("[CYCLE] skipped, run 'cal dry' and 'cal wet'");
 else if(!battery())out('[CYCLE] skipped, low battery');
 else dip('cycle');
 }
 function end(reason,pause=false){
 if(pause)play('P_PAUSE',patterns.P_PAUSE);
 s.next=s.t+c.PERIOD;out('[CYCLE] end reason='+reason+' pulses='+s.pulses+' next_in=14400s');set('IDLE');
 }
 function decide(){
 if(!s.pulses)baseline=s.m;
 if(s.m>=(s.pulses?c.MOIST_TARGET:c.MOIST_LOW))return end(s.pulses?'TARGET_REACHED':'MOIST_ENOUGH',true);
 if(s.pulses>=2&&s.m-baseline<c.MIN_RISE){fault('EMPTY_TANK');return end('NO_RESPONSE')}
 if(s.pulses>=c.MAX_PULSES){if(s.m<c.MOIST_LOW)fault('DRY_BREACH');return end('MAX_PULSES',s.m>=c.MOIST_LOW)}
 if(!b.gate)return end('PUMP_DISABLED (would pump now)',true);
 if(s.today+c.PULSE_MS>c.DAILY_PUMP_CAP_MS)return end('DAILY_CAP',true);
 if(!battery())return end('LOW_BATT');
 const p=c.BUZZER_PASSIVE?'P_PUMP_T':'P_PUMP_A';play(p,patterns[p]);set('PUMP_PREP',300+notes.reduce((v,n)=>v+n[1],0));
 }
 function reading(){
 const ok=soil();play('P_READ',patterns.P_READ);
 const prefix='[SOIL] t='+sec()+'s raw_med='+s.raw+' spread='+s.spread;
 if(!ok){s.valid=false;s.m=-1;out(prefix+' state=FAULT');return}
 if(job==='dry'||job==='wet')nvs[job]=s.raw;
 s.valid=cal();if(s.valid)s.m=pct((nvs.dry-s.raw)*100/(nvs.dry-nvs.wet));
 out(prefix+(s.valid?' moist='+s.m.toFixed(0)+'% state='+(s.m<c.MOIST_LOW?'DRY':s.m<c.MOIST_TARGET?'OK':'WET'):' (not calibrated)'));
 if(job==='dry'||job==='wet')out('[CAL] dry='+nvs.dry+' wet='+nvs.wet+' '+(cal()?'VALID':'INCOMPLETE (need dry - wet >= 200)'));
 }
 function acTick(){
 if(s.t>=day){day+=86400000;s.today=0}
 if(['DIPPING','RETRACTING','JOGGING'].includes(s.state))s.servo=from+Math.sign(target-from)*Math.min(Math.abs(target-from),Math.floor((s.t-s.start)/c.SERVO_STEP_MS));
 if(s.state==='IDLE'){if(s.auto&&s.t>=s.next)start();return}
 if(s.t<due)return;
 switch(s.state){
 case 'DIPPING':set('SETTLING',c.SETTLE_MS);break;
 case 'SETTLING':reading();move(c.ANGLE_RETRACT,'RETRACTING',500);break;
 case 'RETRACTING':
 s.relaxed=true;
 if(s.m<0&&cal()){fault('SENSOR_FAULT');if(job==='cycle')end('SENSOR_FAULT');else set('IDLE')}
 else if(job==='cycle')decide();else set('IDLE');break;
 case 'JOGGING':s.relaxed=true;set('IDLE');break;
 case 'PUMP_PREP':nvs.pumping=true;set('PUMPING',c.PULSE_MS);break;
 case 'PUMPING':nvs.pumping=false;s.today+=c.PULSE_MS;s.pulses++;
 out('[PUMP] pulse='+s.pulses+'/'+c.MAX_PULSES+' run_ms='+c.PULSE_MS+' today_ms='+s.today);
 play('P_PAUSE',patterns.P_PAUSE);set('SOAKING',c.SOAK_MS);break;
 case 'SOAKING':dip('cycle');break;
 }
 }
 function status(){
 out('[STATUS] state='+s.state+' fault='+s.fault+' auto='+Number(s.auto)+' pump_enabled='+Number(b.gate));
 out('[STATUS] dry='+nvs.dry+' wet='+nvs.wet+' batt='+(b.mv/1000).toFixed(2)+'V pumped_today_ms='+s.today+' next_in='+Math.max(0,Math.floor((s.next-s.t)/1000))+'s');
 }
 function acCommand(v){
 v=v.trim().toLowerCase();if(!v)return;
 if(v==='help')out('status | start | read | cal dry | cal wet | jog <10-170> | stop | auto | reset');
 else if(v==='status')status();
 else if(v==='stop'){nvs.pumping=false;s.auto=false;move(c.ANGLE_RETRACT,'JOGGING',1000);out("[CMD] stopped. Type 'auto' to resume.")}
 else if(v==='auto'){s.auto=true;s.next=s.t+c.FIRST_CYCLE_MS;out('[CMD] auto on')}
 else if(s.state!=='IDLE')out('[CMD] busy, only status / stop');
 else if(v==='start')start();
 else if(['read','cal dry','cal wet'].includes(v))dip(v.split(' ').pop());
 else if(v.startsWith('jog ')){const a=clamp(parseInt(v.slice(4),10)||0,10,170);out('[SERVO] target='+a);move(a,'JOGGING',1000)}
 else if(v==='reset'){s.fault=nvs.fault='NONE';out('[CMD] fault cleared')}
 else out('[CMD] unknown, type help');
 }
 // AGPT controller. Keep phase names as they appear on the serial wire.
 function event(e){
 out(s.t+' ms '+s.state+' '+e+' relay='+(s.state==='PUMPING'?'ON':'OFF')+' pack='+s.pack+'mV raw='+s.raw+' soil='+(s.valid?s.m.toFixed(2)+'%':'NA')+' target='+c.TARGET+'% pulse='+Number(s.pulse)+' fault='+s.fault);
 }
 function bursts(n,first=100){
 const seq=[];for(let i=0;i<n;i++)seq.push([1,i?100:first],[0,100]);play(n+'× '+(['','Home','Dip / dry','Tank','Sensor / servo','BATT'][n]),seq);
 }
 function halt(reason,n,inhibit=false){
 s.state='FAULT';s.fault=reason;
 if(inhibit||b.error){s.servo=null;if(!inhibit)s.fault='SERVO_ERROR'}else s.servo=c.HOME_US;
 bursts(n,n===3?500:100);event(reason);
 }
 function pack(){
 s.pack=b.mv;if(s.state==='LOCKED')return;
 if(s.pack<=c.CUT_MV||s.pack>8500){
 const cause=s.pack<=c.CUT_MV?'BATTERY_LOW':'DIVIDER_RANGE';
 if(s.state!=='FAULT'||s.fault!==cause)halt(cause,5,true);
 }else if(s.pack<=c.WARN_MV&&!warned){warned=true;event('BATTERY_WARNING')}
 else if(s.pack>c.RECOVER_MV)warned=false;
 }
 function home(ok){
 if(b.error)return halt('SERVO_ERROR',4,true);
 s.servo=c.HOME_US;s.state='RETRACT';s.start=s.t;bursts(ok?1:0,1500);event(ok?'TARGET_MET_HOME_COMMANDED':'HOME_COMMANDED');
 }
 function begin(){
 if(s.state!=='IDLE')return event('START_REJECTED');
 pack();if(s.state!=='IDLE')return;
 s.valid=false;if(b.error)return halt('SERVO_ERROR',4,true);
 s.servo=c.DIP_US;s.state='DIP';s.start=s.t;s.next=s.t+c.PERIOD;bursts(2);event('TARGET_MODE');
 }
 function agTick(){
 const age=s.t-s.start;
 if(s.state==='PUMPING'&&age>=c.MAX_RUN_MS)return halt('TANK_NO_RISE_RUNTIME',3);
 if(s.t-checked>=c.SAMPLE){checked+=Math.floor((s.t-checked)/c.SAMPLE)*c.SAMPLE;pack()}
 if(s.state==='RETRACT'&&age>=c.RETURN_MS){s.state='IDLE';s.valid=false;event('STANDBY_TRAVEL_TIME_ELAPSED')}
 if(s.auto&&s.state==='IDLE'&&s.t>=s.next)return begin();
 if(s.state==='DIP'?age>=c.SETTLE_MS:s.state==='PUMPING'&&s.t-sampled>=c.SAMPLE){
 sampled=s.t;s.valid=soil();if(!s.valid)return halt('SENSOR_FAULT',4);
 s.m=pct(100*(s.raw-c.DRY)/(c.WET-c.DRY));
 if(s.m>=c.TARGET)return home(true);
 if(s.state==='DIP'){
 baseline=s.m;s.state='PUMPING';s.start=windowAt=s.t;
 if(s.m<c.CRITICAL)bursts(2);
 event(s.m<c.CRITICAL?'DRY_CRITICAL':'BELOW_TARGET');
 }else if(s.t-windowAt>=c.WINDOW_MS){
 if(s.m-baseline<c.MIN_RISE)return halt('TANK_NO_RISE',3);
 windowAt=s.t;baseline=s.m;
 }
 }
 if(s.state==='PUMPING'&&s.t-reported>=1000){reported=s.t;event('LIVE')}
 }
 function agCommand(v){
 if(v==='stop'){if(['DIP','PUMPING'].includes(s.state)){home(false);event('ABORTED')}else event('ALREADY_OFF')}
 else if(v==='start')begin();
 else if(v==='clear'&&s.state==='FAULT'){pack();if(s.pack<=c.RECOVER_MV||s.pack>8500)return event('CHECK_SUPPLY');s.fault='none';s.next=s.t+c.PERIOD;home(false)}
 else if(v==='pulse on'||v==='pulse off'){s.pulse=v==='pulse on';event(s.pulse?'PULSE_ON':'PULSE_OFF')}
 else if(v==='status'){if(['LOCKED','IDLE'].includes(s.state)){s.raw=Math.round(b.raw);s.valid=false}event('STATUS')}
 else out('start | stop | status | pulse on | pulse off | clear (fault only)');
 }
 function send(text){
 for(const x of new TextEncoder().encode(text)){
 if(x===10||(!ac&&x===13)){
 if(line.length&&!bad)(ac?acCommand:agCommand)(String.fromCharCode(...line));
 line=[];bad=false;
 }else if(ac){if(line.length<32)line.push(x)}
 else if(x<32||x>126||line.length>=23)bad=true;else line.push(x);
 }
 return bad?'Invalid line buffered':line.length?line.length+' bytes buffered':'';
 }
 function deadline(skip){
 if(ac)return s.state==='IDLE'?(s.auto?s.next:Infinity):due;
 if(s.state==='DIP')return s.start+c.SETTLE_MS;
 if(s.state==='RETRACT')return s.start+c.RETURN_MS;
 if(s.state==='PUMPING')return Math.min(s.start+c.MAX_RUN_MS,skip?windowAt+c.WINDOW_MS:sampled+c.SAMPLE,reported+1000);
 return s.state==='IDLE'&&s.auto?s.next:Infinity;
 }
 function advance(ms,skip=false){
 const until=s.t+ms,phase=s.state;
 for(let i=0;i<30000&&s.t<until;i++){
 const batteryDue=!ac&&s.pack!==b.mv?checked+c.SAMPLE:Infinity;
 const t=Math.max(s.t+1,Math.min(until,deadline(false),batteryDue,ac?day:Infinity));
 if(s.state==='PUMPING'&&b.tank&&b.wet)b.raw=Math.max(0,b.raw-(t-s.t)*.125);
 s.t=t;if(ac)acTick();else agTick();
 if(skip&&s.state!==phase)break;
 }
 }
 if(ac){
 out('[BOOT] SIS firmware, reset_reason='+why+(why===9?' (BROWNOUT)':''));
 if(nvs.pumping){nvs.pumping=false;fault('RESET_IN_PULSE')}
 status();
 }else{
 if(b.gate)s.state='IDLE';pack();if(s.state==='IDLE')home(false);
 if(s.state==='LOCKED')out('LOCKED: calibrate and verify before enabling COMMISSIONED');
 out('115200 NL | start | stop | status | pulse on | pulse off | clear');
 }
 return {s,buzz,send,advance,deadline,halt};
}
const root=document.getElementById('code-studio'),$=id=>document.getElementById('cs-'+id), click=(id,fn)=>$(id).addEventListener('click',fn), txt=(id,text)=>{if($(id).textContent!==String(text))$(id).textContent=text};
const keys=['ac','agpt'],base={ac:$('src-ac').textContent,agpt:$('src-agpt').textContent},saved={},prefix='mn.4hs.cs.v1.',grantKey=prefix+'grant';
let key='ac',editing=false,ready=false,saving=false,ticket=0,proposal=null,scale=100;
const current=()=>saved[key]?.text??base[key],source=()=>editing?$('buffer').value:current(),msg=t=>txt('notice',t);
const canGrant=()=>bgRole()==='Admin';
function granted(){return SIS.all('code')}
const allowed=()=>SIS.can('code')&&SIS.tab('cs-'+key);
function authorize(){
 if(!allowed()||saving||!ready){msg('Sketch management requires permission and available local storage.');return false}return true;
}
function policy(){
 $('file').disabled=!allowed()||!ready||saving;
 $('permission').hidden=!canGrant();$('grant').disabled=!canGrant();$('grant').checked=granted();
 $('manage').hidden=!allowed();
 for(const id of ['upload','edit','reset','save','cancel'])$(id).disabled=!allowed()||!ready||saving;
 $('reset').disabled||=!saved[key];
 for(const id of ['upload','edit','reset'])$(id).hidden=editing;
 for(const id of ['save','cancel'])$(id).hidden=!editing;
 $('buffer').hidden=!editing;$('code').hidden=editing;$('buffer').readOnly=!allowed()||!editing||saving;
 for(const k of keys)$(k).disabled=editing||saving;
 $('load').disabled=editing||saving;
}
function syncRole(){
 ticket++;proposal=null;$('confirm').close();$('file').value='';
 if(editing){editing=false;$('buffer').value='';draw();msg('Editing closed because account access changed.')}
 policy();
}
document.addEventListener('bg-session',()=>{syncRole();if(!SIS.tab('cs-'+key)&&!root.hidden)select(key)});
window.addEventListener('storage',e=>{if(!e.key||e.key===grantKey)syncRole()});
$('grant').onchange=()=>{
 if(!canGrant()){policy();return msg('Admin access required.')}
 try{SIS.grantAll('code',$('grant').checked);msg(granted()?'User sketch management enabled.':'User sketch management revoked.')}
 catch{msg('Could not save this permission.')}policy();
};
const database=new Promise(resolve=>{
 try{
 const req=indexedDB.open(prefix+'studio',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('sketches');
 req.onsuccess=()=>resolve(req.result);req.onerror=req.onblocked=()=>resolve(null);
 }catch{resolve(null)}
});
async function record(k,value,id){
 const db=await database;
 if(!db)throw Error('Storage unavailable');
 const write=value!==undefined;
 if(write&&(!allowed()||id!==ticket||key!==k))throw Error('Access changed');
 return new Promise((resolve,reject)=>{
 const tx=db.transaction('sketches',write?'readwrite':'readonly'),store=tx.objectStore('sketches');
 const op=!write?store.get(k):value?store.put(value,k):store.delete(k);
 tx.oncomplete=()=>resolve(op.result);tx.onabort=tx.onerror=()=>reject(Error('Storage operation failed'));
 });
}
function propose(value,title,body){
 if(!authorize())return;
 if(value!==null&&(!value.trim()||value.includes('\0')))return msg('Choose a non-empty text sketch.');
 proposal={k:key,id:ticket,value};
 txt('question',title);txt('message',body);$('confirm').showModal();
}
click('no',()=>$('confirm').close());
click('yes',async()=>{
 if(!$('confirm').open||!authorize()||!proposal||proposal.id!==ticket||key!==proposal.k)return;
 const {k,id,value}=proposal,entry=value===null?null:{text:value,time:Date.now()};
 $('confirm').close();saving=true;policy();
 try{await record(k,entry,id);saved[k]=entry;editing=false;$('buffer').value='';draw();msg(entry?'Override saved locally.':'Embedded default restored.');txt('check','Source changed. Load to check it and restart the model.')}
 catch(e){msg('Save failed. '+e.message)}
 finally{saving=false;policy()}
});
click('edit',()=>{if(!authorize())return;editing=true;$('buffer').value=current();policy();find();$('buffer').focus();msg('Editing a local copy. Save or cancel before switching tabs.')});
click('cancel',()=>{if(!authorize())return;editing=false;$('buffer').value='';policy();draw();msg('Edits discarded.')});
click('save',()=>{if(authorize()&&editing)propose(source(),'Save Override?','Confirm you have permission to store this code. Review safety gates before physical use. No firmware is flashed.')});
click('reset',()=>{if(authorize()&&!editing)propose(null,'Reset to Embedded Default?','Delete the saved '+key.toUpperCase()+' override in this browser? This cannot be undone.')});
let picker;
click('upload',()=>{if(!authorize()||editing)return;picker={k:key,id:ticket};$('file').click()});
$('file').onchange=async e=>{
 if(!authorize()||editing||!picker||picker.k!==key||picker.id!==ticket)return;
 const f=e.target.files[0],id=ticket;e.target.value='';if(!f)return;
 if(!/\.(ino|cpp|txt)$/i.test(f.name))return msg('Choose an .ino, .cpp or .txt file.');
 try{const text=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer());
 if(id===ticket&&authorize()&&!editing)propose(text,'Replace '+key.toUpperCase()+' sketch?','Confirm you have rights to use '+f.name+'. This replaces the local copy. Verify safety locks before hardware use.')}
 catch{msg('Unable to read this UTF-8 sketch.')}
};
async function copy(value,id){
 try{await navigator.clipboard.writeText(value)}catch{
 const t=document.createElement('textarea'),prev=document.activeElement;t.style.cssText='position:fixed;top:0;opacity:0';t.value=value;root.append(t);t.select();
 let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();prev.focus({preventScroll:true});if(!ok)return txt(id,'Copy unavailable. Select and copy manually.')
 }
 txt(id,'Copied');
}
function download(value,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([value],{type:'text/plain;charset=utf-8'}));a.download=name;root.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
click('copy',()=>copy(source(),'notice'));click('download',()=>download(source(),key==='ac'?'smart_irrigation_ac_megatronicals.ino':'smart_irrigation_agpt_mn4hs.ino'));
// Search ranges can cross syntax tokens. Never interpret source as HTML.
const lex=/^[ \t]*#\w+[^\n]*|\/\*[\s\S]*?(?:\*\/|(?![\s\S]))|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\b(?:0x[\da-fA-F]+|\d+(?:\.\d+)?)[uUlLfF]*\b|\b[A-Za-z_]\w*\b/gm;
const keywords=new Set('constexpr const bool char int long unsigned float double void uint8_t uint16_t uint32_t int32_t enum struct namespace static_assert static if else while for switch case return break continue true false nullptr sizeof String'.split(' '));
let tokens=[],matches=[],index=-1;
function draw(){
 tokens=[];
 for(const m of current().matchAll(lex)){
 const w=m[0],kind=w.trimStart().startsWith('#')?'direct':w[0]==='/'?'comment':/^["']/.test(w)?'str':/^\d/.test(w)?'num':keywords.has(w)?'key':/^(Serial|Preferences|ledc\w+|analog\w+|gpio_\w+|millis|pinMode|digitalWrite|HIGH|LOW|OUTPUT|constrain|map|enableLoopWDT)$/.test(w)?'api':'';
 if(kind)tokens.push([m.index,m.index+w.length,kind]);
 }
 txt('name',key==='ac'?'sis_irrigation AC.ino':'SIS_Target AGPT.ino');
 txt('source',saved[key]?'Local Override (modified) · '+new Date(saved[key].time).toLocaleString():'Embedded Default');
 find();
}
function paint(){
 const v=current(),frag=document.createDocumentFragment();let t=0,h=0,pos=0;
 v.split('\n').forEach((line,i)=>{
 const row=document.createElement('div'),num=document.createElement('span'),body=document.createElement('span');
 row.className='cs-line';num.textContent=i+1;num.setAttribute('aria-hidden','true');row.append(num,body);
 const end=pos+line.length;
 while(pos<end){
 while(tokens[t]?.[1]<=pos)t++;while(matches[h]?.[1]<=pos)h++;
 const token=tokens[t],hit=matches[h],a=token&&token[0]<=pos,m=hit&&hit[0]<=pos;
 const next=Math.min(end,token?.[a?1:0]??end,hit?.[m?1:0]??end);
 const node=document.createElement(m?'mark':'span');node.textContent=v.slice(pos,next);
 if(m){if(h===index)node.className='cs-active'}else if(a)node.className='cs-'+token[2];
 body.append(node);pos=next;
 }
 pos++;frag.append(row);
 });
 $('code').replaceChildren(frag);
}
function find(delta=0){
 const v=source(),q=$('find').value;
 if(!delta){
 matches=[];if(q)for(const m of v.matchAll(new RegExp(q.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&'),'gi')))matches.push([m.index,m.index+m[0].length]);
 index=matches.length?0:-1;
 }else if(matches.length)index=(index+delta+matches.length)%matches.length;
 txt('lines',v.split('\n').length+' lines · Arduino C++');txt('count',(index+1)+'/'+matches.length);
 $('prev').disabled=$('next').disabled=!matches.length;
 if(editing){
 if(index>=0&&document.activeElement!==$('buffer')){const t=$('buffer');t.setSelectionRange(...matches[index]);t.scrollTop=(v.slice(0,matches[index][0]).split('\n').length-1)*parseFloat(getComputedStyle(t).lineHeight);if(delta)t.focus()}
 return;
 }
 paint();const m=$('code').querySelector('.cs-active');
 if(m){const r=m.getBoundingClientRect(),box=$('code'),p=box.getBoundingClientRect();box.scrollTop+=r.top-p.top-p.height/3;box.scrollLeft+=r.left-p.left-p.width/2}
}
$('find').oninput=()=>find();$('find').onkeydown=e=>{if(e.key==='Enter')find(e.shiftKey?-1:1)};
$('buffer').oninput=()=>{if(!allowed())return syncRole();find()};
click('next',()=>find(1));click('prev',()=>find(-1));
click('wrap',()=>{const on=$('editor').classList.toggle('cs-wrap');$('wrap').setAttribute('aria-pressed',String(on));$('buffer').wrap=on?'soft':'off'});
$('buffer').wrap='off';
function zoom(n){scale=clamp(n,70,200);$('editor').style.setProperty('--cs-size',scale*.14+'px');txt('size',scale+'%');$('minus').disabled=scale===70;$('plus').disabled=scale===200}
click('plus',()=>zoom(scale+10));click('minus',()=>zoom(scale-10));click('normal',()=>zoom(100));
function fullscreen(on){$('editor').classList.toggle('cs-wide',on);txt('full',on?'Exit Fullscreen':'Expand Fullscreen');if(!root.hidden)$('full').focus()}
click('full',()=>fullscreen(!$('editor').classList.contains('cs-wide')));
document.addEventListener('keydown',e=>{
 if(!$('editor').classList.contains('cs-wide')||$('confirm').open)return;
 if(e.key==='Escape'){e.preventDefault();fullscreen(false)}
 if(e.key==='Tab'){
 const list=[...$('editor').querySelectorAll('button:enabled,input:enabled,textarea,[tabindex="0"]')].filter(n=>n.getClientRects().length);
 if(e.target===(e.shiftKey?list[0]:list.at(-1))){e.preventDefault();(e.shiftKey?list.at(-1):list[0]).focus()}
 }
},true);
const bench={raw:3200,noise:0,mv:7400,gate:false,tank:true,wet:true,error:false},nvs={dry:0,wet:0,fault:'NONE',pumping:false};
let sim,cfg,logs=[],paused=false,dirty=false,connected=true,history=[],cursor=0,then=performance.now(),carry=0,audio,osc,gain,sound=false;
const ac=()=>key==='ac',note=v=>txt('note',v),mismatch=()=>$('baud').value!=='115200';
function clock(t){
 const pad=n=>String(Math.floor(n)).padStart(2,'0');
 return pad(t/3600000)+':'+pad(t/60000%60)+':'+pad(t/1000%60)+'.'+String(t%1000).padStart(3,'0');
}
function emit(t,text,tx=false){
 if(!connected)return;
 const tags=tx?['TX']:[];
 if(!tx){
 if(/^\[STATE\]|^\d+ ms /.test(text))tags.push('STATE/PHASE');
 if(/SOIL|soil=|SENSOR|CAL/.test(text))tags.push('SOIL');
 if(/BATT|pack=|DIVIDER/.test(text))tags.push('BATT');
 if(/PUMP|relay=ON|TARGET_MET/.test(text))tags.push('PUMP');
 if(/ALERT| FAULT |state=FAULT|WARNING|LOCKOUT|REJECTED|CHECK_SUPPLY|fault=(?!none|NONE)/.test(text))tags.push('FAULT/ALERT');
 if(/^\[CMD\]|STATUS|start \||PULSE_O|ABORTED|ALREADY_OFF|REJECTED/.test(text))tags.push('CMD');
 }
 logs.push({t,text,tags,tx});if(logs.length>800)logs.shift();dirty=true;
}
function visible(){
 const tag=$('filter').value,q=$('search').value.toLowerCase();
 return logs.filter(x=>(tag==='All'||x.tags.includes(tag))&&x.text.toLowerCase().includes(q));
}
const format=x=>($('time').checked?'['+clock(x.t)+'] ':'')+(x.tx?'TX  ':'RX  ')+x.text;
function flush(force=false){
 if(!force&&(!dirty||paused))return;
 const div=$('log'),pos=div.scrollTop,frag=document.createDocumentFragment();
 for(const x of visible()){
 const row=document.createElement('div');row.textContent=format(x);
 row.className=x.tx?'cs-tx':x.tags.includes('FAULT/ALERT')?'cs-alert':x.tags.includes('STATE/PHASE')||x.tags.includes('PUMP')?'cs-run':'';
 frag.append(row);
 }
 div.replaceChildren(frag);div.scrollTop=$('follow').checked?div.scrollHeight:pos;dirty=false;
}
for(const id of ['search','filter','time','follow'])$(id).oninput=()=>flush(true);
click('clear',()=>{logs=[];flush(true)});
click('pause',()=>{paused=!paused;txt('pause',paused?'Resume':'Pause');note(paused?'Display paused. Simulation continues.':'Display resumed.');if(!paused)flush(true)});
const logText=()=>visible().map(format).join('\n');
click('copylog',()=>copy(logText(),'note'));click('export',()=>download(logText(),key+'_simulated_serial.txt'));
function button(id,label,fn){const x=document.createElement('button');x.type='button';x.textContent=label;x.onclick=fn;$(id).append(x)}
function send(v){
 if(!connected||!sim)return note('Connect the simulator first.');
 if(mismatch())return note('Command blocked by baud mismatch. Select 115200.');
 if(v){history.push(v);if(history.length>100)history.shift()}cursor=history.length;
 emit(sim.s.t,v,true);
 const result=sim.send(v+['\n','\r','\r\n',''][$('ending').selectedIndex]);
 note(result?result+' · waiting for '+(ac()?'LF':'CR or LF'):'');update();
}
$('send').onsubmit=e=>{e.preventDefault();send($('command').value);$('command').value=''};
$('command').onkeydown=e=>{
 if(!['ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();cursor=clamp(cursor+(e.key==='ArrowUp'?-1:1),0,history.length);e.target.value=history[cursor]||'';
};
for(const [k,label] of Object.entries({phase:'State / phase',relay:'Relay',servo:'Servo',soil:'Soil · raw / % / spread',pack:'Pack',fault:'Fault',usage:'Pump budget / pulse',auto:'Next auto-cycle',buzzer:'Buzzer'})){
 const card=document.createElement('div'),title=document.createElement('small'),v=document.createElement('b');
 title.textContent=label;v.id='cs-'+k;card.append(title,v);$('stats').append(card);
}
function tone(hz){
 if(!gain)return;
 osc.frequency.value=hz>1?hz:2100;gain.gain.value=hz&&sound&&!root.hidden&&!document.hidden ? .022 : 0;
}
click('audio',async()=>{
 try{
 if(!audio){audio=new AudioContext();gain=audio.createGain();gain.gain.value=0;osc=audio.createOscillator();osc.connect(gain);gain.connect(audio.destination);osc.start()}
 await audio.resume();sound=!sound;$('audio').setAttribute('aria-pressed',String(sound));txt('audio',sound?'Sound on':'Sound off');update();
 }catch{note('Audio unavailable. The visual indicator remains active.')}
});
function update(){
 if(!sim)return;
 const s=sim.s,on=s.state==='PUMPING',a=ac(),[pattern,hz]=sim.buzz();
 txt('clock',clock(s.t));txt('phase',s.state);txt('relay',on?'ON':'OFF');$('relay').classList.toggle('cs-on',on);
 txt('servo',s.servo===null?'Detached':s.servo+(a?'°':' µs')+(s.relaxed?' · relaxed':''));
 txt('soil',s.raw+' / '+(s.valid?s.m.toFixed(2)+'%':'NA')+' / '+s.spread);
 txt('pack',a?(bench.mv/1000).toFixed(2)+' V':s.pack+' mV');txt('fault',s.fault);
 txt('usage',a?s.today+' ms today':'pulse '+Number(s.pulse));
 txt('auto',!s.auto||['LOCKED','FAULT'].includes(s.state)?'Inactive':clock(Math.max(0,s.next-s.t)).slice(0,8));
 txt('buzzer',pattern);$('buzzer').classList.toggle('cs-on',!!hz);tone(a&&!cfg.BUZZER_PASSIVE&&hz?1:hz);
 txt('values','Dry '+nvs.dry+' · Wet '+nvs.wet+' · '+(nvs.dry-nvs.wet>=200?'Valid':'Uncalibrated'));
 $('raw').value=Math.round(bench.raw);txt('rawval',Math.round(bench.raw));txt('noiseval',bench.noise);txt('mvval',(bench.mv/1000).toFixed(2)+' V');
 flush();
}
function boot(why=1){
 then=performance.now();carry=0;sim=machine(ac(),cfg,bench,nvs,emit,why);update();
}
function connect(ok){
 connected=ok;txt('link',ok?'Disconnect':'Connect');
 $('command').disabled=$('send').querySelector('button').disabled=!ok;
 for(const b of $('quick').children)b.disabled=!ok;
}
function load(switched=false){
 if(editing||saving)return;
 let error='';
 try{cfg=settings(current(),base[key],ac())}catch(e){
 if(!switched){txt('check','Load rejected. '+e.message+' Previous model still active.');return}
 cfg=settings(base[key],base[key],ac());error='Override unsupported. '+e.message+' Running embedded defaults. ';
 }
 logs=[];dirty=true;paused=false;txt('pause','Pause');$('filter').selectedIndex=0;$('search').value='';$('command').value='';
 history=[];cursor=0;note('');connect(true);
 bench.gate=ac()?cfg.PUMP_ENABLED:cfg.COMMISSIONED;$('gate').checked=bench.gate;
 txt('check',error+'Simulated '+key.toUpperCase()+' · '+$('board').value+' · '+$('port').value+' · Soil 34, pack 35, servo 18, relay 26, buzzer 27. No binary generated.');
 boot();
}
click('load',()=>load());click('reboot',()=>boot(3));
click('link',()=>{connect(!connected);note(connected?'Simulated serial connected.':'Disconnected. The virtual board keeps running.')});
$('baud').onchange=()=>txt('baudnote',mismatch()?'Framing mismatch. Both sketches use Serial.begin(115200). Select 115200 to send commands.':'');
for(const id of ['board','port'])$(id).onchange=()=>txt('check','Load to apply the simulated board and port.');
for(const id of ['raw','noise','mv'])$(id).oninput=()=>{bench[id]=+$(id).value;update()};
for(const id of ['wet','tank','error'])$(id).onchange=()=>{
 bench[id]=$(id).checked;
 if(id==='error'&&bench.error&&!ac()&&bench.gate)sim.halt('SERVO_ERROR',4,true);
 update();
};
$('gate').onchange=()=>{bench.gate=$('gate').checked;boot(3);note('Virtual board restarted. Source unchanged.')};
click('cal',()=>{nvs.dry=3200;nvs.wet=1450;note('Simulated calibration stored for this session.');update()});
click('brown',()=>{nvs.pumping=true;boot(9);note('Injected a brownout with the persistent pumping flag set.')});
for(const [name,v] of [['Dry Air 3850',3850],['Dry Soil 3200',3200],['Moist 2350',2350],['Wet 1450',1450],['Unplugged/Short 0',0],['High Noise Spread',null]]){
 button('presets',name,()=>{if(v!==null)bench.raw=v;bench.noise=v===null?400:0;$('noise').value=bench.noise;update()});
}
click('skip',()=>{
 const end=!ac()&&sim.s.pack!==bench.mv?sim.s.t+cfg.SAMPLE:sim.deadline(true);
 sim.advance(Number.isFinite(end)?Math.max(1,end-sim.s.t):1000,true);then=performance.now();update();
});
function select(k){
 if(editing||saving)return;
 if(!SIS.tab('cs-'+k))k=keys.find(x=>SIS.tab('cs-'+x));
 if(!k)return;
 key=k;ticket++;
 for(const x of keys){
 $(x).setAttribute('aria-selected',String(x===key));$(x).tabIndex=x===key?0:-1;$(x+'-panel').hidden=x!==key;
 }
 $(key+'-panel').append($('editor'));$('find').value='';msg('');policy();draw();$('code').scrollTo(0,0);
 txt('core',ac()?'Arduino-ESP32 2.x / 3.x':'Arduino-ESP32 3.x only');
 txt('lock',ac()?'Sim PUMP_ENABLED':'Sim COMMISSIONED');
 $('inject').hidden=ac();$('brown').hidden=$('calibration').hidden=!ac();bench.error=$('error').checked=false;
 $('ending').selectedIndex=0;$('quick').replaceChildren();
 for(const v of commands[key])button('quick',v,()=>send(v));
 load(true);
}
for(const k of keys){
 click(k,()=>{if(k!==key)select(k)});
 $(k).onkeydown=e=>{
 const to=['ArrowLeft','ArrowRight'].includes(e.key)?keys[1-keys.indexOf(k)]:({Home:'ac',End:'agpt'})[e.key];
 if(to){e.preventDefault();$(to).click();$(to).focus()}
 };
}
let timer;
$('usb').title=location.protocol==='file:'||!navigator.serial?'Web Serial needs a supported secure origin.':'Physical USB is outside this offline simulator.';
function schedule(){
 clearInterval(timer);then=performance.now();
 if(root.hidden||document.hidden){tone(0);if(root.hidden&&$('editor').classList.contains('cs-wide'))fullscreen(false);return}
 if(!sim||!SIS.tab('cs-'+key))select(key);
 timer=setInterval(()=>{
 const now=performance.now();carry+=(now-then)*Number($('speed').value);then=now;
 const ms=Math.floor(carry);carry-=ms;sim.advance(ms);update();
 },20);
}
new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',schedule);
policy();schedule();
Promise.all(keys.map(async k=>{saved[k]=await record(k)})).then(()=>{
 ready=true;policy();if(sim&&saved[key])select(key);
}).catch(()=>{msg('Storage unavailable. Embedded firmware is read-only.');policy()});

})();
