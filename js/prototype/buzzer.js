(() => {
'use strict';
const buzzerRoot=document.getElementById('buzzer-lab');
const buzzerGet=buzzerId=>buzzerRoot.querySelector('#buzzer-'+buzzerId);
const buzzerViewer=buzzerGet('viewer'), buzzerStage=buzzerGet('stage');
let buzzerCanvas=buzzerGet('canvas');
const buzzerLimit=(buzzer_n,buzzer_lo,buzzer_hi)=>Math.min(buzzer_hi,Math.max(buzzer_lo,buzzer_n));
const buzzerStore='buzzer-view.v1';
const buzzerPresets={Iso:[-.32,.86],Top:[0,Math.PI/2],Back:[0,-Math.PI/2],Left:[Math.PI/2,0]};
const buzzerDefault=()=>({buzzer_view:'Iso',buzzer_yaw:-.32,buzzer_pitch:.86,buzzer_zoom:1,buzzer_x:0,buzzer_y:0,buzzer_explode:false,buzzer_labels:true});
let buzzerState=buzzerDefault();
try{
 const buzzerSaved=Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(buzzerStore))||{}).map(([buzzerKey,buzzerValue])=>['buzzer_'+buzzerKey.slice(7),buzzerValue]));
 if(buzzerSaved&&Object.keys(buzzerState).every(buzzer_k=>typeof buzzerSaved[buzzer_k]===typeof buzzerState[buzzer_k])&&
 buzzerSaved.buzzer_zoom>=.4&&buzzerSaved.buzzer_zoom<=5&&
 Math.abs(buzzerSaved.buzzer_x)<=2&&Math.abs(buzzerSaved.buzzer_y)<=2&&Number.isFinite(buzzerSaved.buzzer_yaw)&&Number.isFinite(buzzerSaved.buzzer_pitch)&&
 (buzzerSaved.buzzer_view===''||Object.hasOwn(buzzerPresets,buzzerSaved.buzzer_view)))buzzerState=buzzerSaved;
}catch{}
let buzzerTimer;
function buzzerSave(){
 clearTimeout(buzzerTimer);
 try{localStorage.setItem(buzzerStore,JSON.stringify(Object.fromEntries(Object.entries(buzzerState).map(([buzzerKey,buzzerValue])=>['buzzer-'+buzzerKey.slice(7),buzzerValue]))))}catch{}
}

// MH-FMD photo reference in millimeters, Y up. No FC-07 geometry.
// Drawing offsets separate coplanar ink. They are not physical measurements.
function buzzerUnpack(){
 const parts=[],ink={"MH-FMD": [142, 24, "P4AP4fAB8AAP//x/AB/B//AAP8Af4fAB8AAP//x/gD/B//4AP8Af4fAB8AAP//x/gD/B//+AP8Af4fAB8AAP//x/gD/B///AP+Af4fAB8AAPgAB/wD/B8B/gP+A/4fAB8AAPgAB/wH/B8AfgP+A/4fAB8AAPgAB/wH/B8APwPuA74fAB8AAPgAB9wHfB8AHwPvB74fAB8AAPgAB94PfB8AHwPvB74fAB8AAPgAB94PfB8AHwPvB74f//8AAP//h94PfB8AH4Pnjz4f//8AAP//h88efB8AH4Pnjz4f//8AAP//h88efB8AH4Pnjz4f//8f+P//h88efB8AHwPj3j4fAB8f+PgAB8e8fB8AHwPj3j4fAB8f+PgAB8e8fB8AHwPj3j4fAB8f+PgAB8e8fB8APwPh3D4fAB8AAPgAB8O4fB8APwPh/D4fAB8AAPgAB8P4fB8AfgPh/D4fAB8AAPgAB8P4fB8B/APg+D4fAB8AAPgAB8HwfB///APg+D4fAB8AAPgAB8HwfB//8APg+D4fAB8AAPgAB8HwfB//4APgcD4fAB8AAPgAB8DgfB//gA"], "GND": [78, 24, "AH/AB+AHwf/wAAH/8AfwB8H//gAH//wH8AfB//+AD//+B/gHwf//wB/g/gf8B8HwH+AfgD8H/AfB8AfgPwAfB/4HwfAD8D4AGAfeB8HwAfA+AAAH3wfB8AHwPgAAB88HwfAB8H4AAAfPh8HwAfh+A/+Hx8fB8AH4fgP/h8fHwfAB+H4D/4fD58HwAfA+A/+Hw+fB8AHwPgAPh8H3wfAB8D4AD4fA98HwA/A/AA+HwP/B8APwH4APh8B/wfAH4B/gf4fAf8HwH8AP//8HwD/B///AB//+B8A/wf//AAH/+AfAH8H//gAAf8AHwB/B//gA"], "I/O": [47, 26, "AAHwAAAAPgHgD/AAPgHgP/wAPgHg//8APgHh//+APgPj+B/APgPD8A/APgPH4AfgPgPHwAPgPgPHwAPgPgfHwAPgPgePwAPwPgePgAPwPgePgAPwPgePwAPwPg+HwAPgPg8HwAPgPg8HwAPgPg8H4AfgPg8D8A/APh8D+B+APh8B//+APh4A//8APh4AP/wAPh4AD/AAAD4AAAAA"], "VCC": [74, 24, "/AB+AP8AAD/AAHwAfAP/4AD/+AB8AHwP//AD//wAPgD8H//4B//+AD4A+D+B/A/gfwA+APg/AHwPwB8AHwDwfgA+H4APgB8B8HwAMB8ADAAfAfB8AAAfAAAADwHgfAAAHwAAAA+D4PwAAD8AAAAPg+D8AAA/AAAAB4PA/AAAPwAAAAfHwPwAAD8AAAADx8B8AAAfAAAAA8eAfAAwHwAMAAPvgHwAPB8ADwAB7wB+AH4fgB+AAe8APwD8D8A/AAHvAD/B/A/wfwAA/gAf//gH//4AAP4AD//wA//8AAD+AAP/wAD/8AAAfAAA/wAAP8AA"], "102": [58, 24, "AfgAfwAH8AAD+AD/gB/8AAf4Af/AP/4AH/gD/+B//wA++Afj4H4/ADz4B8HwfB8AMPgHwfD4HwAg+AeB8AAfAAD4B4DwAB8AAPgPgPAAPwAA+A+A+AB+AAD4D4D4APwAAPgPgPgB/AAA+A+A+APwAAD4D4DwB+AAAPgHgPAPwAAA+AeB8B+AAAD4B8HwPwAAAPgHwfB+AAAA+APj4HwAAD//w//g//+AP//B/8D//4A//8D/gP//gD//wH4A//+A"], "REMOVE SEAL": [255, 24, "P//AH//8H8AH8AH+AH4APz//+AAA/4Af//wA/gAfAAA///Af//wf4A/wB/+APgA+P//4AAP/4B///AD+AB8AAD//+B///B/gD/Af/+A+AD4///gAB//wH//8AP4AHwAAP//8H//8H+AP8D//8B8Afj//+AAP//gf//wB/wAfAAA+AP4fAAAf8A/wfwP4HwB8PgAAAB+B/B8AAAHvAB8AAD4Afh8AAB/wH/B+AfgfAHw+AAAAHwD8HwAAAe8AHwAAPgA+HwAAH/Af8PwA/A+AeD4AAAAfAHgfAAAD74AfAAA+AD4fAAAfcB3w+AB8D4D4PgAAAB8AAB8AAAPHgB8AAD4APh8AAB94PfD4AHwPgPg+AAAAH8AAHwAAA8eAHwAAPgB+HwAAH3g98PgAfAeA8D4AAAAP+AAfAAAHx8AfAAA+APwf//gfeD3x+AB+B8HwP//wAA//gB//+AfHwB8AAD///B//+B88efHwAH4HwfA///AAA//wH//4B4PAHwAAP//4H//4Hzx58fAAfgPB4D//8AAA//gf//gPg8AfAAA//+Af//gfPHnx+AB+A+PgP//wAAAf/B//+A+D4B8AAD//wB8AAB8e8fD4AHwB4+A+AAAAAAH8HwAAD//gHwAAPgfgHwAAHx7x8PgAfAHjwD4AAAAAAH4fAAAP/+AfAAA+A+AfAAAfHvHw+AB8AffAPgAAAAAAPh8AAB//8B8AAD4B8B8AAB8O4fD8APwA94A+AAAADgA+HwAAH//wHwAAPgH4HwAAHw/h8H4B+AD3gD4AAAA/AHwfAAAeAPAfAAA+APgfAAAfD+HwfwPwAPeAPgAAAB+A/B8AAD4A+B8AAD4A/B///h8HwfA///AAfwA///wAH//8H//+PgD4H//4PgB+H//+HwfB8B//4AB/AD///AAP//gf//4+APgf//g+AD4f//4fB8HwB/+AAH8AP//8AAf/8B///nwAfB//+D4APx///h8DgfAB/gAAPgA///wAAP+AH//+fAB8H//4"], "AFTER": [117, 24, "AP4AH//5///z//+H//gAAP4AH//5///z//+H//4AAP4AH//5///z//+H//8AAf8AH//5///z//+H//+AAe8AHwAAAfAD4AAHwB/AAe8AHwAAAfAD4AAHwA/AA++AHwAAAfAD4AAHwAfAA8eAHwAAAfAD4AAHwAfAA8eAHwAAAfAD4AAHwAfAB8fAHwAAAfAD4AAHwA/AB8fAH//wAfAD//8HwB+AB4PAH//wAfAD//8H//+AD4PAH//wAfAD//8H//8AD4PgH//wAfAD//8H//wAD//gHwAAAfAD4AAH//gAD//gHwAAAfAD4AAHwPwAH//wHwAAAfAD4AAHwHwAH//wHwAAAfAD4AAHwD4AHgDwHwAAAfAD4AAHwD8APgD4HwAAAfAD4AAHwB8APgD4HwAAAfAD///HwB+APgD4HwAAAfAD///HwA/AfAB8HwAAAfAD///HwAfAfAB8HwAAAfAD///HwAfg"], "WASHING": [167, 24, "+APgD4H8AAH/AD4APh8H4AfAB/wA+AfwD4H8AAf/wD4APh8H8AfAH/8AfAfwHwH8AA//4D4APh8H8AfAf//AfAfwHwP+AB//8D4APh8H+AfA///gfAfwHwPeAD8D+D4APh8H/AfB/g/gfA94HwPeAD4B+D4APh8H/AfB+APwPg94PgffAD4A8D4APh8H/gfD8AHwPg94PgePAD4AAD4APh8H3gfD4AGAPg94PgePAD+AAD4APh8H3wfD4AAAPg98Pg+PgB/wAD4APh8HzwfD4AAAHx48PA+PgB//AD///h8Hz4fH4AAAHx48fA8HgAf/4D///h8Hx8fH4D/4Hx48fB8HgAH/8D///h8Hx8fH4D/4Dx4+eB8HwAA/+D///h8Hw+fH4D/4DzweeB//wAAD+D4APh8Hw+fD4D/4D7we+B//wAAA/D4APh8HwffD4AD4D7we+D//4AAAfD4APh8HwPfD4AD4B7we8D//4BwAfD4APh8HwP/D8AD4B7gf8DwB4H4A+D4APh8HwH/B+AD4B/gP8HwB8D8B+D4APh8HwH/B/gf4B/gP8HwB8D//+D4APh8HwD/A///wA/gP4HwB8B//8D4APh8HwD/Af//gA/gP4PgA+A//4D4APh8HwB/AH/+AA/AH4PgA+AH/AD4APh8HwB/AB/wA"], "低电平触发": [170, 34, "AAAAAAAAAAAAAAAAAAAAAAAAAQAAAADgADwAAHgAAAAAAAAeAA8AAQHgYAAA8AP+AAB4AAAAAAAAHgAPAAHh4eAAAeA//wAAeAAB////4B4ADwAD4+HwAAHn//4AAHgAAf///+Af8A8AA+Pg+AAD5//gAAB4AAH////gP/gPAAPD4HwAA8f/wAP///8B////4D/wDwAHw+A4AAfHw8AD////AAAeAAB48f/8B4PgIAAHhwPAA////wAIHgQAePH//A////8AD4cDwAP///8AfB4PgPjh//wf////AA+HA8ADwHgPADweD4D//cc8D////wAfhwPAA8B4DwA+Hg8B//3HPA////8AH4cDwAPAeA8AHh4fAP/9xzwID4AAAD+HA8AD////AB4eHgBzncc8AA+AAAB/h///g////wAfHj4Ac53HPAAPgAAAf4f//4P///8ADx48AHOdxzwAH//4AD+H//+D////AAgeBAB//cc8AB///AA3h///g8B4DwAAHgAAf/3HPAA///wAF4cB4APAeA8D////+H/9//wAP//4AAeHAeADwHgPA/////hznf/8AH8A+AAHhwHgA////wP////4c53//AD/gfAAB4cB4AP///8D////+HOcDwAA/8HwAAeHAeAD////AAAeAAB//A8AAfvD4AAHhwDwA////wAAHgAAf/wPeAPz58AAB4cA8gPAeAGAAB4AAH/8D3gH4f/AAAeHHvMDwHgB4AAeAABznA84H8D/gAAHhw7zgAB4AeAAHgAAc5wPPD+AfwAAB4cOe4AAeAPgAB4AAPOcf/x/Af/AAAeP/3+AAHgD4AAeAADzn//8Pg//8AAHj/d/gAB//8AAHgAA45///hx/9/8AB5/3vwAAf//AAB4AAeP9/94Qf8P/gAePw58AAD//gAAeAAHjvcAOAH8A/wAHjgIOAAAf/wAAHgAAQDgACAA8AB4AAAgAAAAAAAAAAAAAAAAAAAAAAAAAAA=="], "Buzzer module": [249, 25, "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAA+AAAAA//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAD4AAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAPgAAAAP//wAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAA+AAAAA///gAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAD4AAAAD4B+AAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAPgAAAAPgD4AAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAA+AAAAA+APgfA+B//j//AP4B8cAD4+B8AB/AAfHw+B8D4B/AAD4A+B8D4H/+P/8D/4HzwAPn8f4Af/AH/fD4HwPgf/AAPgD4HwPgf/4//wf/wffAA+/5/wD/+A/98PgfA+D/+AA+AfAfA+B//j//B8PB98AD////AfB8H4fw+B8D4Ph4AD//8B8D4AB8AD4PgeD8AAP4/x+D4D4fA/D4HwPh8DwAP//AHwPgAPgAfA+B4PgAA/B+D4PgPh8D8PgfA+HwPAA//+AfA+AB+AD8DwHw+AAD8HwPg+A+HwHw+B8D4eA+AD//+B8D4APwAfgf//DwAAPgfA+HwB8+AfD4HwPj//4APgD8HwPgB+AD8B//8PAAA+B8D4fAHz4B8PgfA+P//gA+AHwfA+AHwAPgH//w8AAD4HwPh8AfPgHw+B8D4//+AD4AfB8D4A+AB8AfAADwAAPgfA+HwB8+AfD4HwPj4AAAPgB8HwPgHwAPgB8AAPAAA+B8D4PgPh8B8PgfA+PgAAA+AHwfB+A+AB8AD4AA8AAD4HwPg+A+HwPw+D8D4fAAAD4A/B+P4HwAPgAPgeDwAAPgfA+D4D4fA/D8fwPh8DwAP//8H//g//9//4fD4PAAA+B8D4Hw/B+H8P//A+D4fAA///gP++D//3//h//A8AAD4HwPgP/4D/3wf98D4P/4AD//8Afz4P//f/+D/4DwAAPgfA+Af/AH+fA/nwPgf/AAP//AA+Pg//9//4D+APAAA+B8D4AfwAPx8B8fA+AfwAA="], "Low level trigger": [278, 32, "AAAAAAAAAAAAAD4AAAAAAAAAA+AAAAAAHwAAAAAAAAAAAAA+AAAAAAAAAAAAPgAAAAAAAAAD4AAAAAAfAAAAAAAAAAAAAD4AAAAAAAAAAAA+AAAAAAAAAAPgAAAAAB8AAAAAAAAAAAAAPgAAAAAAAAAAAD4AAAAAAAAAA+AAHgAAHwAAAAAAAAAAAAA+AAAAAAAAAAAAPgAAAAAAAAAD4AAeAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAA+AAAAAAAAAAPgAB4AAAAAAAAAAAAAAAAAPgAAAAAAAAAAAD4AAAAAAAAAA+AAPgAAAAAAAAAAAAAAAAA+AAAP4B8B8B8APgH8B8AfA/gD4AH/x8cfAPj4A+PgH8A+OD4AAD/4HwP4HwA+B/8D4D4P/gPgAf/Hzx8D/vgP++B/8D54PgAAf/wPA/geAD4P/4PgPh//A+AB/8ffHwf++B/74P/4Pvg+AAD4Pg8D+B4APg+Hg+A+Hw8D4AA+B98fD8P4Pw/g+Hg++D4AAfAfD4O4PgA+HwPB8Hw+B4PgAD4D8B8Pgfg+B+HwPB+APgAB8B8Ph7w8AD4fA8HwfD4Hg+AAPgPgHw+B+D4H4fA8HwA+AAHwHweHvDwAPh4D4fB4PAfD4AA+A+AfD4D4PgPh4D4fAD4AA+APh4ccPAA+P//g+Ph//8PgAD4DwB8fAPh8A+P//h4APgAD4A+Hzx58AD4//+D4+H//w+AAPgPAHx8A+HwD4//+HgA+AAPgD4PPHngAPj//4Pjwf//D4AA+A8AfHwD4fAPj//4eAD4AA+APg88eeAA+PgAAefB8AAPgAD4DwB8fAPh8A+PgAB4APgAB8B8D3g94AD4+AAB98HwAA+AAPgPAHw+A+D4D4+AAHgA+AAHwHwH+D/AAPh8AAD3gPgAD4AA+A8AfD4H4Pgfh8AAeAD4AAfAfAf4P8AA+HwPAPeA+B4PgAD4DwB8Pgfg+B+HwPB4AP//w+H4B/AfwAD4Ph8A/4B8Pg+AAPgPAHw/D+D8P4Ph8HgA///B//AH8B+AAPg//gB/AH/8D4AA/w8AfB/74H/vg//geAD//8D/4APwH4AA+B/8AH8AP/gPgAB/DwB8D/PgP8+B/8B4AP//wD+AA+APgAD4B/AAfgAP4A+AAD8PAHwH4+Afj4B/AHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+B8D4HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8PwHw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/+Af/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/wA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AA/wAAAAAAA=="]};
 let part;
 const start=(id,mat)=>{
  part={buzzer_id:id,buzzer_mat:mat,buzzer_pos:[],buzzer_norm:[],buzzer_idx:[]};parts.push(part);
 };
 function face(points,normal){
  const n=part.buzzer_pos.length/3;
  points.forEach((p,i)=>{part.buzzer_pos.push(...p);part.buzzer_norm.push(...(Array.isArray(normal[0])?normal[i]:normal))});
  part.buzzer_idx.push(n,n+1,n+2,n,n+2,n+3);
 }
 function flat(x,y,z,w,d,up=1){
  face([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],[0,up,0]);
 }
 function sides(x,y,z,w,h,d){
  for(const s of [-1,1]){
   const a=x+s*w/2,b=z+s*d/2,l=y-h/2,u=y+h/2;
   face([[a,l,z-d/2],[a,l,z+d/2],[a,u,z+d/2],[a,u,z-d/2]],[s,0,0]);
   face([[x-w/2,l,b],[x+w/2,l,b],[x+w/2,u,b],[x-w/2,u,b]],[0,0,s]);
  }
 }
 function box(x,y,z,w,h,d){
  sides(x,y,z,w,h,d);flat(x,y+h/2,z,w,d);flat(x,y-h/2,z,w,d,-1);
 }
 function ring(x,y,z,r,inner=0,up=1,edge=false){
  const pt=(t,R)=>{
   let c=Math.cos(t),s=Math.sin(t);
   if(edge&&R===r)R/=Math.max(Math.abs(c),Math.abs(s));
   return [x+c*R,y,z+s*R];
  };
  for(let i=0;i<96;i++){
   const a=i*Math.PI/48,b=(i+1)*Math.PI/48;
   face([pt(a,r),pt(b,r),pt(b,inner),pt(a,inner)],[0,up,0]);
  }
 }
 function wall(x,y,z,r,h,sign=1){
  for(let i=0;i<96;i++){
   const a=i*Math.PI/48,b=(i+1)*Math.PI/48;
   const pt=(t,dy)=>[x+r*Math.cos(t),y+dy,z+r*Math.sin(t)],n=t=>[sign*Math.cos(t),0,sign*Math.sin(t)];
   face([pt(a,-h/2),pt(b,-h/2),pt(b,h/2),pt(a,h/2)],[n(a),n(b),n(b),n(a)]);
  }
 }
 function cylinder(x,y,z,r,h){
  wall(x,y,z,r,h);ring(x,y+h/2,z,r);ring(x,y-h/2,z,r,0,-1);
 }
 function print(text,x,y,z,width,up=1){
  const [w,h,packed]=ink[text],mask=atob(packed),stride=Math.ceil(w/8),unit=width/w;
  for(let j=0;j<h;j++){
   let first=-1;
   for(let i=0;i<=w;i++){
    const set=i<w&&(mask.charCodeAt(j*stride+(i>>3))&(128>>(i&7)));
    if(set&&first<0)first=i;
    if(!set&&first>=0){
     flat(x+((i+first-w)/2)*unit,y,z+up*(j+.5-h/2)*unit,(i-first)*unit,unit*1.01,up);first=-1;
    }
   }
  }
 }
 // The board is a rectangular plate with an open through-hole and printed ring.
 start(0,0);sides(0,0,0,31,1.6,12.5);wall(.3,0,0,1.5,1.6,-1);
 for(const s of [1,-1]){
  start(0,s>0?0:1);
  ring(.3,.8*s,0,6.25,1.5,s,true);
  flat(-10.725,.8*s,0,9.55,12.5,s);flat(11.025,.8*s,0,8.95,12.5,s);
 }
 start(0,5);ring(.3,.812,0,2.5,2.26);
 print('MH-FMD',9.24,.813,-5.2,5.1);
 print('低电平触发',4.45,.813,4.53,6.6);
 for(const [label,z] of [['GND',-1.84],['I/O',.70],['VCC',3.24]])print(label,9.71,.813,z,label==='I/O'?2:3.1);
 print('Buzzer module',8.6,-.815,-.96,10.4,-1);print('Low level trigger',8.6,-.815,.96,10.4,-1);
 start(0,4);flat(-9.4,-.816,-3.4,1.5,1.5,-1);ring(-9.4,-.816,3.5,.75,0,-1);
 start(1,2);cylinder(-9.3,5.55,0,6,9.5);
 // The seal stays with the housing in both states. The aperture size is unknown.
 start(1,5);cylinder(-9.3,10.4,0,5.75,.2);box(-13,10.4,5.5,5,.2,5);
 start(1,6);print('REMOVE SEAL',-9.3,10.52,-2.0,8.65);print('AFTER',-9.3,10.52,0,4.65);
 print('WASHING',-9.3,10.52,2,7.2);ring(-13,10.52,5.5,1.83,1.59);
 flat(-13,10.52,5.5,2.1,.32);flat(-13,10.52,5.5,.32,2.1);
 start(2,2);box(5.7,1.35,.2,1.3,1.1,2.9);
 start(3,2);box(5.3,1.05,-4.7,1.38,.5,1.25);
 start(3,4);for(const x of [4.455,6.145])box(x,1.05,-4.7,.31,.5,1.25);
 start(3,5);print('102',5.3,1.316,-4.7,1.13);
 start(4,2);box(14,2.05,.7,3,2.5,7.62);
 for(const [i,z] of [-1.84,.70,3.24].entries()){
  start(5+i,3);box(16.25,2.05,z,6.5,.64,.64);
 }
 for(const p of parts){
  p.buzzer_pos=new Float32Array(p.buzzer_pos);p.buzzer_norm=new Float32Array(p.buzzer_norm);
  p.buzzer_idx=new Uint16Array(p.buzzer_idx);p.buzzer_vertices=new Float32Array(p.buzzer_pos.length*2);
 }
 return parts;
}
// The same projected positions, depth and vertex lighting feed both drawing paths.
function buzzerRenderer(buzzerSurface,buzzerParts,buzzerCPU=false){
 const buzzer_gl=!buzzerCPU&&buzzerSurface.getContext('webgl',{alpha:true,antialias:true});
 if(buzzer_gl){
  const buzzer_program=buzzer_gl.createProgram();
  for(const [buzzer_type,buzzer_code] of [
   [buzzer_gl.VERTEX_SHADER,'attribute vec3 buzzerPosition,buzzerColor; uniform vec2 buzzerSize; varying vec3 buzzerTint; void main(){gl_Position=vec4(buzzerPosition.xy*vec2(2.,-2.)/buzzerSize+vec2(-1.,1.),-buzzerPosition.z/180.,1.);buzzerTint=buzzerColor;}'],
   [buzzer_gl.FRAGMENT_SHADER,'precision mediump float; uniform float buzzerAlpha; varying vec3 buzzerTint; void main(){gl_FragColor=vec4(buzzerTint*buzzerAlpha,buzzerAlpha);}']]){
   const buzzer_shader=buzzer_gl.createShader(buzzer_type);buzzer_gl.shaderSource(buzzer_shader,buzzer_code);buzzer_gl.compileShader(buzzer_shader);
   if(!buzzer_gl.getShaderParameter(buzzer_shader,buzzer_gl.COMPILE_STATUS))throw Error(buzzer_gl.getShaderInfoLog(buzzer_shader));
   buzzer_gl.attachShader(buzzer_program,buzzer_shader);buzzer_gl.deleteShader(buzzer_shader);
  }
  buzzer_gl.linkProgram(buzzer_program);
  if(!buzzer_gl.getProgramParameter(buzzer_program,buzzer_gl.LINK_STATUS))throw Error(buzzer_gl.getProgramInfoLog(buzzer_program));
  buzzer_gl.useProgram(buzzer_program);buzzer_gl.enable(buzzer_gl.DEPTH_TEST);
  const buzzer_a=buzzer_gl.getAttribLocation(buzzer_program,'buzzerPosition'),buzzer_b=buzzer_gl.getAttribLocation(buzzer_program,'buzzerColor'),buzzer_size=buzzer_gl.getUniformLocation(buzzer_program,'buzzerSize');
  const buzzerAlpha=buzzer_gl.getUniformLocation(buzzer_program,'buzzerAlpha');
  buzzer_gl.enableVertexAttribArray(buzzer_a);buzzer_gl.enableVertexAttribArray(buzzer_b);
  for(const buzzer_part of buzzerParts){
   buzzer_part.buzzer_buffer=buzzer_gl.createBuffer();buzzer_part.buzzer_indices=buzzer_gl.createBuffer();
   buzzer_gl.bindBuffer(buzzer_gl.ELEMENT_ARRAY_BUFFER,buzzer_part.buzzer_indices);buzzer_gl.bufferData(buzzer_gl.ELEMENT_ARRAY_BUFFER,buzzer_part.buzzer_idx,buzzer_gl.STATIC_DRAW);
  }
  return (buzzer_parts,buzzer_w,buzzer_h)=>{
   if(buzzer_gl.isContextLost())return;
   buzzer_gl.viewport(0,0,buzzer_w,buzzer_h);buzzer_gl.clear(buzzer_gl.COLOR_BUFFER_BIT|buzzer_gl.DEPTH_BUFFER_BIT);buzzer_gl.uniform2f(buzzer_size,buzzer_w,buzzer_h);
   for(const buzzer_p of buzzer_parts){
    buzzer_gl.uniform1f(buzzerAlpha,1);
    buzzer_gl.bindBuffer(buzzer_gl.ARRAY_BUFFER,buzzer_p.buzzer_buffer);buzzer_gl.bufferData(buzzer_gl.ARRAY_BUFFER,buzzer_p.buzzer_vertices,buzzer_gl.DYNAMIC_DRAW);
    buzzer_gl.vertexAttribPointer(buzzer_a,3,buzzer_gl.FLOAT,false,24,0);buzzer_gl.vertexAttribPointer(buzzer_b,3,buzzer_gl.FLOAT,false,24,12);
    buzzer_gl.bindBuffer(buzzer_gl.ELEMENT_ARRAY_BUFFER,buzzer_p.buzzer_indices);buzzer_gl.drawElements(buzzer_gl.TRIANGLES,buzzer_p.buzzer_idx.length,buzzer_gl.UNSIGNED_SHORT,0);
   }
  };
 }
 const buzzer_ctx=buzzerSurface.getContext('2d');
 let buzzer_img,buzzer_depth;
 return (buzzer_parts,buzzer_w,buzzer_h)=>{
  if(!buzzer_img||buzzer_img.width!==buzzer_w||buzzer_img.height!==buzzer_h){buzzer_img=buzzer_ctx.createImageData(buzzer_w,buzzer_h);buzzer_depth=new Float32Array(buzzer_w*buzzer_h)}
  buzzer_depth.fill(-Infinity);const buzzer_rgba=buzzer_img.data;buzzer_rgba.fill(0);
  for(const {buzzer_vertices:buzzer_v,buzzer_idx,buzzer_mat} of buzzer_parts){
   for(let buzzer_i=0;buzzer_i<buzzer_idx.length;buzzer_i+=3){
    const buzzer_a=buzzer_idx[buzzer_i]*6,buzzer_b=buzzer_idx[buzzer_i+1]*6,buzzer_c=buzzer_idx[buzzer_i+2]*6,buzzer_x=buzzer_v[buzzer_a],buzzer_y=buzzer_v[buzzer_a+1];
    const buzzer_dx=buzzer_v[buzzer_b]-buzzer_x,buzzer_dy=buzzer_v[buzzer_b+1]-buzzer_y,buzzer_ex=buzzer_v[buzzer_c]-buzzer_x,buzzer_ey=buzzer_v[buzzer_c+1]-buzzer_y,buzzer_det=buzzer_dx*buzzer_ey-buzzer_dy*buzzer_ex;
    if(Math.abs(buzzer_det)<1e-6)continue;
    const buzzer_left=Math.max(0,Math.floor(Math.min(buzzer_x,buzzer_v[buzzer_b],buzzer_v[buzzer_c]))),buzzer_right=Math.min(buzzer_w,Math.ceil(Math.max(buzzer_x,buzzer_v[buzzer_b],buzzer_v[buzzer_c])));
    const buzzer_top=Math.max(0,Math.floor(Math.min(buzzer_y,buzzer_v[buzzer_b+1],buzzer_v[buzzer_c+1]))),buzzer_bottom=Math.min(buzzer_h,Math.ceil(Math.max(buzzer_y,buzzer_v[buzzer_b+1],buzzer_v[buzzer_c+1])));
    for(let buzzer_row=buzzer_top;buzzer_row<buzzer_bottom;buzzer_row++)for(let buzzer_col=buzzer_left;buzzer_col<buzzer_right;buzzer_col++){
     const buzzer_u=((buzzer_col+.5-buzzer_x)*buzzer_ey-(buzzer_row+.5-buzzer_y)*buzzer_ex)/buzzer_det,buzzer_t=((buzzer_row+.5-buzzer_y)*buzzer_dx-(buzzer_col+.5-buzzer_x)*buzzer_dy)/buzzer_det,buzzer_q=1-buzzer_u-buzzer_t;
     if(buzzer_u<0||buzzer_t<0||buzzer_q<0)continue;
     const buzzer_offset=buzzer_row*buzzer_w+buzzer_col,buzzer_z=buzzer_q*buzzer_v[buzzer_a+2]+buzzer_u*buzzer_v[buzzer_b+2]+buzzer_t*buzzer_v[buzzer_c+2];
     if(buzzer_z<=buzzer_depth[buzzer_offset])continue;
     buzzer_depth[buzzer_offset]=buzzer_z;
     for(let buzzer_k=3;buzzer_k<6;buzzer_k++)buzzer_rgba[buzzer_offset*4+buzzer_k-3]=(buzzer_q*buzzer_v[buzzer_a+buzzer_k]+buzzer_u*buzzer_v[buzzer_b+buzzer_k]+buzzer_t*buzzer_v[buzzer_c+buzzer_k])*255;
     buzzer_rgba[buzzer_offset*4+3]=255;
    }
   }
  }
  buzzer_ctx.putImageData(buzzer_img,0,0);
 };
}

const buzzerFinishes=[[.035,.21,.44],[.07,.33,.67],[.112,.121,.14],[1,.76,.31],[.76,.8,.84],[1,1,1],[.04,.28,.65]];
let buzzerParts,buzzerDraw,buzzerFrame=0,buzzerSpread=+buzzerState.buzzer_explode,buzzerTime=0,buzzerChosen=-1;
const buzzerPointers=new Map();

const buzzerNames=[
 ['Buzzer seal','Seal','REMOVE SEAL AFTER WASHING. The sound aperture is hidden in the reference photo.'],
 ['Resistor 102','102','The marking decodes to 1 kΩ [CALC]. Its base-resistor role is inferred [VAR].'],
 ['Mounting hole','Mount','The sheet estimates a single central through-hole [CALC ±1 mm]. Verify it before drilling.'],
 ['Driver','Driver','The PNP circuit is inferred [CALC]. Exact part marking is Not specified in source.'],
 ['GND','GND','Common ground with the ESP32. Verify the header labels before wiring.'],
 ['I/O','I/O','GPIO27 sinks current to request sound. Pull up to 3V3 for silence at reset.'],
 ['VCC','VCC','Use 3V3 with direct GPIO27 control. Never use 5 V on the direct path.']
];
function buzzerSVG(buzzer_tag,buzzer_parent){
 const buzzer_node=document.createElementNS('http://www.w3.org/2000/svg',buzzer_tag);buzzer_parent.append(buzzer_node);return buzzer_node;
}
const buzzerTags=buzzerNames.map(([buzzer_title,buzzer_short,buzzer_detail],buzzer_i)=>{
 const buzzer_group=buzzerSVG('g',buzzerGet('overlay')),buzzer_line=buzzerSVG('path',buzzer_group),buzzer_dot=buzzerSVG('circle',buzzer_group);
 const buzzer_button=document.createElement('button');
 buzzer_button.type='button';buzzer_button.setAttribute('aria-controls','buzzer-detail');
 buzzer_button.onclick=()=>{buzzerChosen=buzzerChosen===buzzer_i?-1:buzzer_i;buzzerQueue()};
 buzzerGet('targets').append(buzzer_button);
 return {buzzer_group,buzzer_line,buzzer_dot,buzzer_button,buzzer_title,buzzer_short,buzzer_detail};
});
function buzzerQueue(){
 if(!buzzerRoot.hidden&&!document.hidden&&!buzzerFrame)buzzerFrame=requestAnimationFrame(buzzerPaint);
}
function buzzerPaint(buzzer_now){
 buzzerFrame=0;
 if(buzzerRoot.hidden||document.hidden||!buzzerDraw)return;
 const buzzer_w=buzzerStage.clientWidth,buzzer_h=buzzerStage.clientHeight;
 if(buzzer_w<=1||buzzer_h<=1)return;
 const buzzer_ratio=Math.min(2,Math.max(1.65,window.devicePixelRatio||1),Math.sqrt(2100000/(buzzer_w*buzzer_h)));
 const buzzer_W=Math.round(buzzer_w*buzzer_ratio),buzzer_H=Math.round(buzzer_h*buzzer_ratio);
 if(buzzerCanvas.width!==buzzer_W||buzzerCanvas.height!==buzzer_H){buzzerCanvas.width=buzzer_W;buzzerCanvas.height=buzzer_H}
 const buzzer_target=+buzzerState.buzzer_explode,buzzer_dt=Math.max(0,Math.min(50,buzzer_now-buzzerTime));buzzerTime=buzzer_now;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)buzzerSpread=buzzer_target;
 else buzzerSpread+=Math.sign(buzzer_target-buzzerSpread)*Math.min(Math.abs(buzzer_target-buzzerSpread),buzzer_dt/430);
 if(buzzerSpread!==buzzer_target)buzzerQueue();
 const buzzer_spread=buzzerSpread*buzzerSpread*(3-2*buzzerSpread);
 const {buzzer_yaw,buzzer_pitch,buzzer_zoom}=buzzerState,buzzer_cs=Math.cos(buzzer_yaw),buzzer_sn=Math.sin(buzzer_yaw),buzzer_ct=Math.cos(buzzer_pitch),buzzer_st=Math.sin(buzzer_pitch);
 const buzzer_bounds=[Infinity,-Infinity,Infinity,-Infinity];

 const buzzer_visible=buzzerParts;
 // Offsets are illustrative display spacing, never used for fit checks.
 const buzzer_lift=id=>[0,8,6,9,5,5,5,5][id];
 const buzzer_shift=id=>buzzer_spread*(id>=5?7:id===4?2:0);
 for(const buzzer_part of buzzer_visible){
  const {buzzer_id,buzzer_mat,buzzer_pos,buzzer_norm,buzzer_vertices:buzzer_v}=buzzer_part,buzzer_color=buzzerFinishes[buzzer_mat],buzzer_offset=buzzer_lift(buzzer_id)*buzzer_spread;
  for(let buzzer_i=0,buzzer_j=0;buzzer_i<buzzer_pos.length;buzzer_i+=3,buzzer_j+=6){

   const buzzer_x=buzzer_pos[buzzer_i]+buzzer_shift(buzzer_id),buzzer_y=buzzer_pos[buzzer_i+1]+buzzer_offset,buzzer_z=buzzer_pos[buzzer_i+2];
   const buzzer_d=buzzer_z*buzzer_cs-buzzer_x*buzzer_sn,buzzer_u=buzzer_x*buzzer_cs+buzzer_z*buzzer_sn,buzzer_t=buzzer_d*buzzer_st-buzzer_y*buzzer_ct;
   buzzer_v[buzzer_j]=buzzer_u;buzzer_v[buzzer_j+1]=buzzer_t;buzzer_v[buzzer_j+2]=buzzer_d*buzzer_ct+buzzer_y*buzzer_st;
   if(buzzer_u<buzzer_bounds[0])buzzer_bounds[0]=buzzer_u;if(buzzer_u>buzzer_bounds[1])buzzer_bounds[1]=buzzer_u;
   if(buzzer_t<buzzer_bounds[2])buzzer_bounds[2]=buzzer_t;if(buzzer_t>buzzer_bounds[3])buzzer_bounds[3]=buzzer_t;

   const buzzer_ax=buzzer_norm[buzzer_i],buzzer_az=buzzer_norm[buzzer_i+2];
   const buzzer_nx=buzzer_ax*buzzer_cs+buzzer_az*buzzer_sn,buzzer_nd=buzzer_az*buzzer_cs-buzzer_ax*buzzer_sn;
   const buzzer_ny=buzzer_nd*buzzer_st-buzzer_norm[buzzer_i+1]*buzzer_ct,buzzer_nz=buzzer_nd*buzzer_ct+buzzer_norm[buzzer_i+1]*buzzer_st;
   const buzzer_diffuse=Math.max(0,-.44*buzzer_nx-.72*buzzer_ny+.54*buzzer_nz);
   const buzzer_spec=Math.pow(Math.max(0,-.26*buzzer_nx-.41*buzzer_ny+.87*buzzer_nz),buzzer_mat===4?14:45);
   const buzzer_edge=Math.pow(1-Math.min(1,Math.abs(buzzer_nz)),3);
   const buzzer_shade=(buzzer_mat===3||buzzer_mat===5?.81:.6)+.42*buzzer_diffuse+.16*Math.max(0,.78*buzzer_nx-.4*buzzer_ny+.34*buzzer_nz)-.14*buzzer_edge;
   const buzzer_gleam=buzzer_spec*(buzzer_mat===4?.52:buzzer_mat===3?.4:buzzer_mat===2?.14:.08)+(buzzer_mat===2?.055*buzzer_edge+.105*Math.pow(Math.max(0,-.59*buzzer_nx+.60*buzzer_ny+.53*buzzer_nz),12):0);
   for(let buzzer_c=0;buzzer_c<3;buzzer_c++)buzzer_v[buzzer_j+3+buzzer_c]=Math.min(1,buzzer_color[buzzer_c]*buzzer_shade+buzzer_gleam);
  }
 }

 const buzzer_padding=buzzerState.buzzer_labels?56:18;
 const buzzer_rail=buzzerState.buzzer_labels?(buzzer_w<460?64:100):0;
 const buzzer_side=buzzer_cs>=0?1:-1;
 const buzzer_scale=buzzer_zoom*Math.min((buzzer_w-buzzer_rail-32)/Math.max(18,buzzer_bounds[1]-buzzer_bounds[0]),Math.max(1,buzzer_h-2*buzzer_padding)/Math.max(20,buzzer_bounds[3]-buzzer_bounds[2]));
 const buzzer_ox=buzzer_w*(.5+buzzerState.buzzer_x)-buzzer_side*buzzer_rail*.5-(buzzer_bounds[0]+buzzer_bounds[1])*.5*buzzer_scale;
 const buzzer_oy=buzzer_h*(.5+buzzerState.buzzer_y)-(buzzer_bounds[2]+buzzer_bounds[3])*.5*buzzer_scale;
 for(const buzzer_part of buzzer_visible){
  const buzzer_v=buzzer_part.buzzer_vertices;
  for(let buzzer_j=0;buzzer_j<buzzer_v.length;buzzer_j+=6){buzzer_v[buzzer_j]=(buzzer_ox+buzzer_v[buzzer_j]*buzzer_scale)*buzzer_ratio;buzzer_v[buzzer_j+1]=(buzzer_oy+buzzer_v[buzzer_j+1]*buzzer_scale)*buzzer_ratio}
 }
 buzzerDraw(buzzer_visible,buzzer_W,buzzer_H);
 buzzerGet('targets').hidden=!buzzerState.buzzer_labels;
 buzzerGet('overlay').style.display=buzzerState.buzzer_labels?'':'none';
 const buzzer_info=buzzerGet('detail');
 buzzer_info.hidden=!buzzerState.buzzer_labels||buzzerChosen<0;
 if(!buzzerState.buzzer_labels)return;

 const buzzer_anchors=[[-14.7,10.52,5.5,1],[6.1,1.3,-4.7,3],[.3,.8,2.35,0],[5.7,1.9,.2,2],[19.5,2.05,-1.84,5],[19.5,2.05,.70,6],[19.5,2.05,3.24,7]];
 const buzzer_rows=[[],[],[]];
 buzzer_anchors.forEach(([buzzer_x,buzzer_y,buzzer_z,buzzer_id],buzzer_i)=>{
  const buzzer_tag=buzzerTags[buzzer_i],buzzer_selected=buzzerChosen===buzzer_i;
  buzzer_tag.buzzer_x=buzzer_ox+buzzer_scale*((buzzer_x+buzzer_shift(buzzer_id))*buzzer_cs+buzzer_z*buzzer_sn);
  buzzer_tag.buzzer_y=buzzer_oy+buzzer_scale*((buzzer_z*buzzer_cs-(buzzer_x+buzzer_shift(buzzer_id))*buzzer_sn)*buzzer_st-(buzzer_y+buzzer_lift(buzzer_id)*buzzer_spread)*buzzer_ct);

  const buzzer_name=buzzer_tag.buzzer_title,buzzer_text=buzzer_w<490?buzzer_tag.buzzer_short:buzzer_name;
  if(buzzer_tag.buzzer_button.textContent!==buzzer_text)buzzer_tag.buzzer_button.textContent=buzzer_text;
  buzzer_tag.buzzer_button.setAttribute('aria-label',buzzer_name);buzzer_tag.buzzer_button.setAttribute('aria-pressed',String(buzzer_selected));
  buzzer_tag.buzzer_group.classList.toggle('buzzer-selected',buzzer_selected);
  buzzer_tag.buzzer_dot.setAttribute('cx',buzzer_tag.buzzer_x);buzzer_tag.buzzer_dot.setAttribute('cy',buzzer_tag.buzzer_y);buzzer_tag.buzzer_dot.setAttribute('r',buzzer_selected?5:3.6);

  if(buzzer_selected){
   const detail=buzzer_name+' · '+buzzer_tag.buzzer_detail;
   if(buzzer_info.textContent!==detail)buzzer_info.textContent=detail;
  }
  buzzer_rows[buzzer_i>=4?2:buzzer_i>=2?1:0].push(buzzer_tag);
 });
 buzzer_rows.forEach((row,side)=>{
  const pins=side===2;
  row.sort((a,b)=>pins?a.buzzer_y-b.buzzer_y:a.buzzer_x-b.buzzer_x);
  row.forEach((tag,i)=>{
   const x=pins?(buzzer_side>0?buzzer_w-buzzer_rail/2:buzzer_rail/2):(buzzer_side>0?0:buzzer_rail)+(buzzer_w-buzzer_rail)*(.22+(side?.39:.54)*i);
   const y=pins?buzzer_h*(.31+i*.19):side?buzzer_h-26:26;
   tag.buzzer_button.style.left=x+'px';tag.buzzer_button.style.top=y+'px';
   const elbow=pins?'H'+(x-buzzer_side*buzzer_rail*.5):'V'+(side?buzzer_h-46:46);
   tag.buzzer_line.setAttribute('d','M'+x+' '+y+elbow+'L'+tag.buzzer_x+' '+tag.buzzer_y);
  });
 });
}
function buzzerSync(){
 buzzerGet('labels').setAttribute('aria-pressed',String(buzzerState.buzzer_labels!==false));
 for(const buzzer_button of buzzerRoot.querySelectorAll('[data-buzzer-view]'))buzzer_button.setAttribute('aria-pressed',String(buzzer_button.dataset.buzzerView===buzzerState.buzzer_view));
 buzzerGet('percent').textContent=Math.round(buzzerState.buzzer_zoom*100)+'%';
 buzzerGet('explode').setAttribute('aria-pressed',String(buzzerState.buzzer_explode));
 clearTimeout(buzzerTimer);buzzerTimer=setTimeout(buzzerSave,200);buzzerQueue();
}
function buzzerView(buzzer_name){
 [buzzerState.buzzer_yaw,buzzerState.buzzer_pitch]=buzzerPresets[buzzer_name];
 Object.assign(buzzerState,{buzzer_view:buzzer_name,buzzer_x:0,buzzer_y:0,buzzer_zoom:1});buzzerSync();
}
function buzzerRotate(buzzer_x,buzzer_y){
 buzzerState.buzzer_yaw=(buzzerState.buzzer_yaw+buzzer_x)%(2*Math.PI);buzzerState.buzzer_pitch=(buzzerState.buzzer_pitch+buzzer_y)%(2*Math.PI);
 buzzerState.buzzer_view='';buzzerSync();
}
function buzzerPan(buzzer_x,buzzer_y){
 buzzerState.buzzer_x=buzzerLimit(buzzerState.buzzer_x+buzzer_x,-2,2);buzzerState.buzzer_y=buzzerLimit(buzzerState.buzzer_y+buzzer_y,-2,2);buzzerSync();
}
function buzzerZoom(buzzer_f,buzzer_x=0,buzzer_y=0){
 const buzzer_next=buzzerLimit(buzzerState.buzzer_zoom*buzzer_f,.4,5),buzzer_k=buzzer_next/buzzerState.buzzer_zoom;
 buzzerState.buzzer_zoom=buzzer_next;buzzerPan((buzzer_x-buzzerState.buzzer_x)*(1-buzzer_k),(buzzer_y-buzzerState.buzzer_y)*(1-buzzer_k));
}
function buzzerGesture(){
 const [buzzer_a,buzzer_b]=buzzerPointers.values();
 return buzzer_b?[(buzzer_a.buzzer_x+buzzer_b.buzzer_x)/2,(buzzer_a.buzzer_y+buzzer_b.buzzer_y)/2,Math.hypot(buzzer_a.buzzer_x-buzzer_b.buzzer_x,buzzer_a.buzzer_y-buzzer_b.buzzer_y)]:[buzzer_a.buzzer_x,buzzer_a.buzzer_y,0];
}
function buzzerRelease(){
 for(const buzzer_id of buzzerPointers.keys())if(buzzerCanvas.hasPointerCapture?.(buzzer_id))buzzerCanvas.releasePointerCapture(buzzer_id);
 buzzerPointers.clear();
}
function buzzerBind(){
 buzzerCanvas.oncontextmenu=buzzer_e=>buzzer_e.preventDefault();
 buzzerCanvas.onpointerdown=buzzer_e=>{
  if(![0,2].includes(buzzer_e.button)||buzzerPointers.size>=2)return;
  try{buzzerCanvas.setPointerCapture(buzzer_e.pointerId)}catch{}
  buzzerPointers.set(buzzer_e.pointerId,{buzzer_x:buzzer_e.clientX,buzzer_y:buzzer_e.clientY,buzzer_pan:buzzer_e.button===2||buzzer_e.shiftKey});
  buzzerCanvas.focus({preventScroll:true});
 };
 buzzerCanvas.onpointermove=buzzer_e=>{
  const buzzer_p=buzzerPointers.get(buzzer_e.pointerId);if(!buzzer_p)return;
  const [buzzer_x,buzzer_y,buzzer_d]=buzzerGesture();buzzer_p.buzzer_x=buzzer_e.clientX;buzzer_p.buzzer_y=buzzer_e.clientY;
  const [buzzer_X,buzzer_Y,buzzer_D]=buzzerGesture(),buzzer_r=buzzerCanvas.getBoundingClientRect();
  if(!buzzer_r.width||!buzzer_r.height)return;
  if(buzzer_p.buzzer_pan||buzzerPointers.size===2){
   if(buzzer_d>3&&buzzer_D>3)buzzerZoom(buzzer_D/buzzer_d,(buzzer_x-buzzer_r.left)/buzzer_r.width-.5,(buzzer_y-buzzer_r.top)/buzzer_r.height-.5);
   buzzerPan((buzzer_X-buzzer_x)/buzzer_r.width,(buzzer_Y-buzzer_y)/buzzer_r.height);
  }else buzzerRotate((buzzer_X-buzzer_x)*.009,(buzzer_Y-buzzer_y)*.009);
 };
 for(const buzzer_type of ['pointerup','pointercancel','lostpointercapture','pointerleave'])buzzerCanvas.addEventListener(buzzer_type,buzzer_e=>{
  if(buzzer_type!=='pointerleave'||!buzzerCanvas.hasPointerCapture?.(buzzer_e.pointerId))buzzerPointers.delete(buzzer_e.pointerId);
 });
 buzzerCanvas.addEventListener('wheel',buzzer_e=>{
  buzzer_e.preventDefault();const buzzer_r=buzzerCanvas.getBoundingClientRect();if(!buzzer_r.width||!buzzer_r.height)return;
  buzzerZoom(Math.exp(-buzzerLimit(buzzer_e.deltaY*(buzzer_e.deltaMode?16:1),-160,160)*.0018),(buzzer_e.clientX-buzzer_r.left)/buzzer_r.width-.5,(buzzer_e.clientY-buzzer_r.top)/buzzer_r.height-.5);
 },{passive:false});
 buzzerCanvas.onkeydown=buzzer_e=>{
  const buzzer_dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[buzzer_e.key];
  if(buzzer_dir)buzzer_e.shiftKey?buzzerPan(.06*buzzer_dir[0],.06*buzzer_dir[1]):buzzerRotate(.15*buzzer_dir[0],.15*buzzer_dir[1]);
  else if(['+','=','-'].includes(buzzer_e.key))buzzerZoom(buzzer_e.key==='-'?.8:1.25);
  else if(buzzer_e.key==='Home')buzzerGet('reset').click();else return;
  buzzer_e.preventDefault();
 };
 buzzerCanvas.addEventListener('webglcontextlost',buzzer_e=>buzzer_e.preventDefault());
 buzzerCanvas.addEventListener('webglcontextrestored',()=>{buzzerInitRenderer();buzzerQueue()});
}
function buzzerInitRenderer(){
 try{buzzerDraw=buzzerRenderer(buzzerCanvas,buzzerParts)}
 catch{
  const buzzer_fresh=buzzerCanvas.cloneNode(false);buzzerCanvas.replaceWith(buzzer_fresh);buzzerCanvas=buzzer_fresh;
  buzzerDraw=buzzerRenderer(buzzerCanvas,buzzerParts,true);buzzerBind();
 }
}
let buzzerOverflow='',buzzerBlocked=[];
function buzzerWide(buzzer_on){
 if(buzzerViewer.classList.contains('buzzer-wide')===buzzer_on)return;
 buzzerViewer.classList.toggle('buzzer-wide',buzzer_on);
 const buzzer_b=buzzerGet('expand');buzzer_b.setAttribute('aria-pressed',String(buzzer_on));
 buzzer_b.title=buzzer_on?'Exit full screen':'Full screen';buzzer_b.setAttribute('aria-label',buzzer_b.title);
 if(buzzer_on){
  buzzerOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
  buzzerBlocked=[...document.querySelectorAll('body>header,.layout>aside,#modules,body>footer,#buzzer-reference')].filter(buzzer_el=>!buzzer_el.inert);
  for(const buzzer_el of buzzerBlocked)buzzer_el.inert=true;
 }else{
  document.body.style.overflow=buzzerOverflow;
  for(const buzzer_el of buzzerBlocked)buzzer_el.inert=false;
  buzzerBlocked=[];
 }
 if(!buzzerRoot.hidden)buzzer_b.focus({preventScroll:true});
 buzzerQueue();
}
buzzerGet('expand').onclick=()=>buzzerWide(!buzzerViewer.classList.contains('buzzer-wide'));
document.addEventListener('keydown',buzzer_e=>{
 if(buzzer_e.key==='Escape'&&buzzerViewer.classList.contains('buzzer-wide')&&!document.querySelector('dialog[open]')){
  buzzer_e.stopPropagation();buzzerWide(false);
 }
},true);
for(const buzzer_b of buzzerRoot.querySelectorAll('[data-buzzer-view]'))buzzer_b.onclick=()=>buzzerView(buzzer_b.dataset.buzzerView);
buzzerGet('plus').onclick=()=>buzzerZoom(1.25);
buzzerGet('minus').onclick=()=>buzzerZoom(.8);
buzzerGet('explode').onclick=()=>{buzzerState.buzzer_explode=!buzzerState.buzzer_explode;buzzerSync()};
buzzerGet('reset').onclick=()=>{
 buzzerStop();buzzerChosen=-1;buzzerState=buzzerDefault();buzzerSync();
};

// Only display the two sequences with stated on/off intervals. No audio or hardware.
let buzzerPattern='',buzzerPulse=0;
function buzzerSignal(low){
 buzzerGet('state').dataset.on=String(low);
 buzzerGet('value').textContent=low?'LOW · ON':'HIGH · OFF';
}
function buzzerStop(){
 clearTimeout(buzzerPulse);buzzerPattern='';buzzerSignal(false);
 for(const key of ['signal','dry','timeout'])buzzerGet(key).setAttribute('aria-pressed','false');
 buzzerGet('signal').textContent='Pull LOW';
}
for(const key of ['signal','dry','timeout']){
 buzzerGet(key).onclick=()=>{
  const stop=buzzerPattern===key;buzzerStop();if(stop)return;
  buzzerPattern=key;buzzerGet(key).setAttribute('aria-pressed','true');
  if(key==='signal'){buzzerSignal(true);buzzerGet('signal').textContent='Set HIGH';return}
  let count=0;
  function next(){
   if(buzzerPattern!==key)return;
   if(count===(key==='dry'?4:6)){buzzerStop();return}
   buzzerSignal((count++%2)===0);buzzerPulse=setTimeout(next,key==='dry'?100:500);
  }
  next();
 };
}
buzzerGet('labels').onclick=()=>{buzzerState.buzzer_labels=!buzzerState.buzzer_labels;buzzerChosen=-1;buzzerSync()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){buzzerStop();cancelAnimationFrame(buzzerFrame);buzzerFrame=0;buzzerRelease()}else buzzerQueue()});
function buzzerRoute(){
 if(buzzerRoot.hidden){
  buzzerStop();if(buzzerParts)buzzerSave();
  buzzerWide(false);buzzerRelease();cancelAnimationFrame(buzzerFrame);buzzerFrame=0;return;
 }
 if(!buzzerParts){buzzerParts=buzzerUnpack();buzzerBind();buzzerInitRenderer()}
 buzzerSync();
}
const buzzerTabs=Array.from(buzzerGet('reference').querySelectorAll('[role=tab]'));
function buzzerTab(buzzerIndex){
 buzzerTabs.forEach((buzzerButton,buzzer_i)=>{
  const buzzerActive=buzzer_i===buzzerIndex;
  buzzerButton.tabIndex=buzzerActive?0:-1;
  buzzerButton.setAttribute('aria-selected',String(buzzerActive));
  buzzerRoot.querySelector('#'+buzzerButton.getAttribute('aria-controls')).hidden=!buzzerActive;
 });
 const buzzerCurrent=buzzerTabs[buzzerIndex],buzzerStrip=buzzerCurrent.parentElement;
 buzzerCurrent.focus({preventScroll:true});
 const buzzerRect=buzzerCurrent.getBoundingClientRect(),buzzerRail=buzzerStrip.getBoundingClientRect();
 if(buzzerRect.left<buzzerRail.left+8)buzzerStrip.scrollLeft+=buzzerRect.left-buzzerRail.left-8;
 else if(buzzerRect.right>buzzerRail.right-8)buzzerStrip.scrollLeft+=buzzerRect.right-buzzerRail.right+8;
}
buzzerTabs.forEach((buzzerButton,buzzer_i)=>{
 buzzerButton.onclick=()=>buzzerTab(buzzer_i);
 buzzerButton.onkeydown=buzzer_e=>{
  if(buzzer_e.altKey||buzzer_e.ctrlKey||buzzer_e.metaKey)return;
  const buzzer_n=buzzerTabs.length;
  const buzzerNext={Home:0,End:buzzer_n-1,ArrowLeft:(buzzer_i+buzzer_n-1)%buzzer_n,ArrowRight:(buzzer_i+1)%buzzer_n}[buzzer_e.key];
  if(buzzerNext===undefined)return;
  buzzer_e.preventDefault();buzzerTab(buzzerNext);
 };
});
new ResizeObserver(buzzerQueue).observe(buzzerStage);
new MutationObserver(buzzerRoute).observe(buzzerRoot,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('blur',buzzerRelease);
window.addEventListener('pagehide',()=>{buzzerStop();if(buzzerParts)buzzerSave()});
buzzerRoute();
})();
