// Independent, Z-up millimetre scene. The shared CAD payload is only read.
(function rsSimulation(){
'use strict';
const root=document.getElementById('real-simulation'),get=id=>document.getElementById('rs-'+id);
const canvas=get('scene'),ctx=canvas.getContext('2d',{alpha:false}),back=document.createElement('canvas'),bg=back.getContext('2d');
const PI=Math.PI,T=2*PI,cos=Math.cos,sin=Math.sin,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),lerp=(a,b,t)=>a+(b-a)*t;
const add=(p,q)=>p.map((v,i)=>v+q[i]),sub=(p,q)=>p.map((v,i)=>v-q[i]),mul=(p,k)=>p.map(v=>v*k),unit=p=>mul(p,1/(Math.hypot(...p)||1)),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
let seed=173,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let foliage=[],rsStatic=[],glass=[],lid=[],caseTop=[],moving=[],flow=[],mesh=rsStatic,hardware={},ready=false,preparing=false;
const pot=[52,259],tank=[370,197],bottom=-197,water=-34;
const camera={yaw:-.36,pitch:.53,zoom:1,center:[186,219,25],span:795,high:615};
let W,H,D,F,X,Y,cy,sy,sp,cp,depth,zbuf,base,frame,dirty=true,labels=false,closed=false,request=0,stamp=0;
const sim={ac:true,power:false,pump:false,angle:0,soil:20,stage:'off',elapsed:0,span:0,pulses:0,baseline:0,minutes:0,status:'Power off',waterTime:0,reading:0};
const color=(hex,v=1)=>[(hex>>16)*v,((hex>>8)&255)*v,(hex&255)*v];
function triangle(a,b,c,col,k=1){
 const rgb=typeof col==='number'?color(col,k):mul(col,k);
 mesh.push(...a,...b,...c,...rgb);
}
function quad(a,b,c,d,col,k){triangle(a,b,c,col,k);triangle(a,c,d,col,k)}
function lathe(x,y,profile,col,seg=96){
 for(let i=1;i<profile.length;i++){
 const [r,z]=profile[i-1],[r2,z2,hue=col,k=1]=profile[i],len=Math.hypot(z2-z,r2-r)||1;
 for(let j=0;j<seg;j++){
 const a=j*T/seg,b=(j+1)*T/seg,at=(r,t,h)=>[x+r*cos(t),y+r*sin(t),h];
 const light=(-.52*cos(a)-.35*sin(a))*(z2-z)/len+.77*(r-r2)/len;
 quad(at(r,a,z),at(r,b,z),at(r2,b,z2),at(r2,a,z2),hue,k*(.75+.34*Math.max(0,light)+.07*light));
 }
 }
}
function rod(a,b,r,col,n=9){
 const u=unit(sub(b,a)),v=unit(cross(u,Math.abs(u[2])<.92?[0,0,1]:[1,0,0])),w=cross(u,v);
 let p=mul(v,r);
 for(let i=1;i<=n;i++){
 const q=add(mul(v,r*cos(i*T/n)),mul(w,r*sin(i*T/n)));
 quad(add(a,p),add(b,p),add(b,q),add(a,q),col,.75+.38*Math.max(0,(-p[0]*.5-p[1]*.25+p[2]*.8)/r));p=q;
 }
}
function tube(pts,r,col,n=9){for(let i=1;i<pts.length;i++)rod(pts[i-1],pts[i],r,col,n)}
function path(pts,steps=9){
 const p=[pts[0]];
 for(let i=0;i<pts.length-1;i++){
 const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)];
 for(let j=1;j<=steps;j++){
 const t=j/steps;p.push(b.map((v,k)=>v+.5*t*(c[k]-a[k]+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(3*(v-c[k])+d[k]-a[k])))));
 }
 }
 return p;
}
function ellipse(p,r,rz,col,n=8){
 const [x,y,z]=p;lathe(x,y,[[0,z-rz],[r*.85,z-rz*.45],[r,z],[r*.8,z+rz*.6],[0,z+rz]],col,n)
}
function houseplant(){
 const [x,y]=pot;
 lathe(x,y,[[0,bottom],[142,bottom],[146,bottom+4],[151,-178],[150,-175],[144,-174],[140,-188],[0,-188,0x864127]],0xc6734b);
 lathe(x,y,[[0,-188],[116,-188],[120,-184],[121,-179,0x8e432d],[124,-166,0xb55a37],[152,-15,0xdf8054],[154,-6,0xb36142],[155,-3,0x9c4a2e],[163,-3],[166,1],[168,5],[170,31],[169,34],[166,36,0xf1a67b],[155,36,0xf4ac7e],[152,33],[151,12,0x904032]],0xd97548,144);
 for(const [z,r] of [[7,168.3],[27,169.8],[-143,128.7],[-141,129.1]])lathe(x,y,[[r,z],[r+.5,z+.7],[r,z+1.2]],0xe79368);
 lathe(x,y,[[152,17],[0,17]],0x493022);
 for(let i=0;i<2200;i++){
 const r=150*Math.sqrt(rand()),t=T*rand(),a=x+r*cos(t),b=y+r*sin(t),s=.65+rand()*3;
 const hue=[0x412b1f,0x593823,0x806047,0x2d2119,0x986e4c,0xd2b392][Math.floor(rand()**2*6)];
 triangle([a-s,b,17.1],[a,b+s,17.1],[a+s,b-s,17+rand()*2],hue,.8+rand()*.26);
 }
 mesh=foliage;
 // Curved leaves with a folded midrib, branching veins and tapered petioles.
 for(let j=0;j<21;j++){
 const az=j*2.4+.5,u=[cos(az),sin(az),0],v=[-u[1],u[0],0],h=j/21;
 const start=[x-21+rand()*15,y+9+rand()*18,17],reach=(1-h)*67+17;
 const foot=add(start,[u[0]*reach,u[1]*reach,107+h*111+rand()*18]);
 const stalk=path([start,add(start,[u[0]*reach*.18,u[1]*reach*.18,(foot[2]-17)*.55]),foot],5);
 tube(stalk,1.7+rand()*.8,0x568539,6);
 const length=83+rand()*48,width=length*(.215+rand()*.105),curl=(rand()-.5)*28;
 function leaf(t,k){
 const w=width*Math.pow(Math.max(0,sin(PI*t**.83)),.79);
 return add(add(add(foot,mul(u,t*length*(1-.46*h))),mul(v,w*k+curl*t*t)),[0,0,length*((.37+h*.53)*t-(.84-h*.36)*t*t)+sin(t*PI)*19+w*(.18*Math.abs(k)-.27*k*k+.19*sin(j)*k)+sin(t*14+j)*k*k*2]);
 }
 const tone=[0x467c30,0x36702e,0x589439,0x255f35,0x629d3b,0x307941][j%6];
 for(let i=0;i<18;i++){
 const t=i/18,b=(i+1)/18;
 for(let k=-4;k<4;k++){
 const f=k/4,g=f+.25,light=.78+.22*h+.14*sin(t*PI)+.055*sin(i*2.08)+.12*(k>0?1:0)+.07*cos(az);
 quad(leaf(t,f),leaf(t,g),leaf(b,g),leaf(b,f),tone,light);
 }
 rod(leaf(t,0),leaf(b,0),.68*(1-t)+.15,0xa0bd60,4);
 if(i%3===1&&i<15)for(const side of [-1,1])tube([leaf(t,0),leaf(t+.07,side*.46),leaf(t+.14,side*.86)],.26,0x83a94c,3);
 }
 }
}
function buildRoom(){
 seed=173;houseplant();mesh=rsStatic;foliage=new Float32Array(foliage);
 const [x,y]=tank;
 // Open cylindrical glass vessel. The water has its own depth-tested surfaces.
 lathe(x,y,[[0,bottom],[95,bottom],[100,-193],[100,-185],[94,-183],[0,-183]],0xa5c6c3);
 for(const z of [-184,13])lathe(x,y,[[96,z-2],[100,z-2],[101,z+1],[100,z+3],[96,z+3],[96,z-2]],0xcce2dc);
 mesh=glass;
 lathe(x,y,[[98,-183],[98,water],[0,water,0x6ec9ce]],0x58afbd);
 lathe(x,y,[[100,-184],[100,13]],0xe3f6fa);
 mesh=rsStatic;
 for(let j=0;j<4;j++){
 const a=-2.57+j*1.64;
 rod([x+100*cos(a),y+100*sin(a),-182],[x+100*cos(a),y+100*sin(a),11],.88,0xf0fdfb);
 }
 for(let i=0;i<13;i++){
 const h=-160+i*12,a=-1.55,b=a+(i%3?.09:.2);
 rod([x+101*cos(a),y+101*sin(a),h],[x+101*cos(b),y+101*sin(b),h],.85,0xe5f7f6);
 }
 // Route from the relocated pump outlet to the far soil, outside the saddle.
 flow=path([[376.3,170,-155],[376.3,170,-122],[385,184,-12],[371,193,73],[325,211,110],[246,223,116],[183,225,95],[157.3,224,65],[157.3,224,49]],12);
 tube(flow,5.1,0x87aeb0,14);
 tube(flow.map(p=>add(p,[-2,-3,2.8])),.85,0xe7fbfa,5);
 lathe(157.3,224,[[4,47],[6,47],[6,55],[5,55]],0x344f49,22);
 const cables=[
 [0xc74826,[[175,57,52],[214,63,44],[263,99,25],[303,161,34],[326,207,12],[339,196,-66],[341,180,-167]]],
 [0x2a3636,[[175,59,52],[214,65,44],[263,101,25],[303,163,34],[326,209,12],[339,198,-66],[341,182,-167]]],
 [0xbd4827,[[57,34,17],[44,47,26],[11,63,47],[2,62,54]]],
 [0x273233,[[54,40,17],[46,46,24],[22,52,25],[11,59,13]]],
 [0xb84924,[[18,70,12],[51,78,32],[73,77,42],[80,12,34]]],
 [0x31423a,[[43,57,12],[56,64,35],[72,66,42],[79,34,33]]],
 [0xe99439,[[106,44,33],[98,77,38],[30,96,56],[14,120,60],[35,133,51]]],
 [0x236954,[[78,52,33],[73,93,46],[52,108,45]]],
 [0xcd4d2b,[[51,69,17],[63,75,48],[108,67,41],[119,21,16]]],
 [0x28635a,[[78,40,33],[73,70,50],[77,135,51]]],
 [0x38484e,[[156,21,16],[164,38,45],[174,57,52]]],
 [0xb13924,[[151,23,17],[158,41,41],[174,59,52]]]];
 for(const [col,pts] of cables)tube(path(pts),1.05,col,7);
 for(const sign of [-1,1])tube(path([[14,108+sign,46],[9,115,57+sign],[12,147,63+sign],[49,155,58+sign],[33,164,49+sign]]),.84,sign>0?0xc64524:0xc5a371,6);
}
async function unpack(){
 const all=JSON.parse(document.getElementById('pt-geometry').textContent);
 for(const id of ['Body','Lid','esp','soil','servo','horn','probe','battery','buck','switch','cap','relay','buzz','pump']){
 const encoded=atob(all[id]),raw=new Uint8Array(encoded.length);
 for(let i=0;i<encoded.length;i++)raw[i]=encoded.charCodeAt(i);
 const bytes=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
 const pos=new Int16Array(bytes),norm=new Int8Array(bytes),rgb=new Uint8Array(bytes);
 const part=[];
 for(let i=0;i<bytes.byteLength;i+=36){
 const a=i/2;
 const group=id==='Body'?caseTop:id==='Lid'?lid:id==='horn'||id==='probe'?moving:part;
 const light=.67+.38*Math.max(0,(-.48*norm[i+6]-.42*norm[i+7]+.78*norm[i+8])/127);
 for(let j=0;j<18;j+=6)if(id==="pump")group.push(pos[a+j]/100+219,230-pos[a+j+2]/100,pos[a+j+1]/100-227);else group.push(pos[a+j]/100,pos[a+j+1]/100,pos[a+j+2]/100);
 group.push(rgb[i+9]*light,rgb[i+10]*light,rgb[i+11]*light);
 }
 if(part.length){
 // Omit only facets too small to hit a pixel at the overview scale.
 const coarse=[],lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 for(let i=0;i<part.length;i+=12){
 for(let j=0;j<9;j++){
 const k=j%3;lo[k]=Math.min(lo[k],part[i+j]);hi[k]=Math.max(hi[k],part[i+j]);
 }
 const a=part[i+3]-part[i],b=part[i+4]-part[i+1],c=part[i+5]-part[i+2],
 d=part[i+6]-part[i],e=part[i+7]-part[i+1],f=part[i+8]-part[i+2];
 if((b*f-c*e)**2+(c*d-a*f)**2+(a*e-b*d)**2>.000144)
 for(let j=0;j<12;j++)coarse.push(part[i+j]);
 }
 hardware[id]={center:mul(add(lo,hi),.5),radius:Math.hypot(...sub(hi,lo))*.5,full:new Float32Array(part),coarse:new Float32Array(coarse)};
 }
 }
 buildRoom();
 rsStatic=new Float32Array(rsStatic);caseTop=new Float32Array(caseTop);lid=new Float32Array(lid);moving=new Float32Array(moving);glass=new Float32Array(glass);
}

// Orthographic software renderer. Cache the opaque scene and depth buffer between camera moves.
function project(p){
 const [x,y,z]=p;
 return [X+F*(cy*x+sy*y),Y-F*((cy*y-sy*x)*sp+cp*z),cp*(sy*x-cy*y)+sp*z];
}
const coords=new Float64Array(9);
function raster(arr,spin=0,alpha=1,cut=false){
 const co=cos(spin),si=sin(spin),bytes=frame.data;
 for(let i=0;i<arr.length;i+=12){
 for(let j=0;j<9;j+=3){
 let x=arr[i+j],y=arr[i+j+1],z=arr[i+j+2];
 if(spin){const a=x-32,b=z-48.4;x=32+a*co+b*si;z=48.4-a*si+b*co}
 const dy=sy*x-cy*y;
 coords[j]=X+F*(cy*x+sy*y);coords[j+1]=Y+F*(dy*sp-cp*z);coords[j+2]=cp*dy+sp*z;
 }
 const x=coords[0],y=coords[1],z=coords[2],dx=coords[3]-x,dy=coords[4]-y,bx=coords[6]-x,by=coords[7]-y,det=dx*by-dy*bx;
 if(Math.abs(det)<.055)continue;
 const left=Math.max(0,Math.ceil(Math.min(x,coords[3],coords[6]))),right=Math.min(W-1,Math.floor(Math.max(x,coords[3],coords[6]))),top=Math.max(0,Math.ceil(Math.min(y,coords[4],coords[7]))),end=Math.min(H-1,Math.floor(Math.max(y,coords[4],coords[7])));
 if(right<left||end<top)continue;
 const r=arr[i+9],g=arr[i+10],b=arr[i+11];
 for(let v=top;v<=end;v++)for(let u=left;u<=right;u++){
 const p=((u-x)*by-(v-y)*bx)/det,q=(dx*(v-y)-dy*(u-x))/det;
 if(p<-.00001||q<-.00001||p+q>1.00001)continue;
 const d=z+p*(coords[5]-z)+q*(coords[8]-z),ix=v*W+u;
 if(d<depth[ix])continue;
 if(cut){
 const h=arr[i+2]+p*(arr[i+5]-arr[i+2])+q*(arr[i+8]-arr[i+2]);
 const f=arr[i+1]+p*(arr[i+4]-arr[i+1])+q*(arr[i+7]-arr[i+1]);
 if(h>(f>86?43:12))continue;
 }
 const t=ix*4;
 if(alpha===1){
 depth[ix]=d;
 const grain=arr===rsStatic?((ix*73517^(ix>>>4)*13)%9)-4:0;
 bytes[t]=r+grain;bytes[t+1]=g+grain;bytes[t+2]=b+grain;bytes[t+3]=255;
 }else{
 const k=1-alpha;bytes[t]=r*alpha+bytes[t]*k;bytes[t+1]=g*alpha+bytes[t+1]*k;bytes[t+2]=b*alpha+bytes[t+2]*k;
 }
 }
 }
}
function backdrop(){
 const wall=bg.createLinearGradient(0,0,W,H);wall.addColorStop(0,'#fdfdf7');wall.addColorStop(1,'#d5dfd8');
 bg.fillStyle=wall;bg.fillRect(0,0,W,H);
 const edge=Math.max(0,Math.min(H*.49,project([186,220,bottom])[1]-F*370*sp));
 bg.fillStyle='#fff9';for(let j=0;j<3;j++)bg.fillRect(W*(.04+j*.104),0,W*.092,edge*.82);
 bg.fillStyle='#b7b8a9';bg.fillRect(0,edge-2,W,2);
 const wood=bg.createLinearGradient(0,edge,0,H);wood.addColorStop(0,'#e8d7bc');wood.addColorStop(.6,'#f5e7d1');wood.addColorStop(1,'#e3cdad');
 bg.fillStyle=wood;bg.fillRect(0,edge,W,H-edge);
 for(let j=0;j<400;j++){
 const a=edge+(H-edge)*(j/400);bg.strokeStyle=j%50?'rgba(135,93,50,.04)':'rgba(135,93,50,.13)';
 bg.beginPath();bg.moveTo(0,a);bg.bezierCurveTo(W*.25,a+sin(j)*6,W*.75,a+cos(j)*5,W,a);bg.stroke();
 }
 for(const [x,y,r] of [[...pot,145],[...tank,97]]){
 const p=project([x,y,bottom]);bg.save();bg.translate(p[0],p[1]);bg.scale(r*F,r*F*sp);
 const shade=bg.createRadialGradient(.06,.04,.25,.14,-.08,1.56);
 shade.addColorStop(0,'#322a22ac');shade.addColorStop(.55,'#4a342852');shade.addColorStop(1,'#42311b00');bg.fillStyle=shade;bg.fillRect(-2,-2,4,4);bg.restore();
 }
}
function drawBase(){
 cy=cos(camera.yaw);sy=sin(camera.yaw);sp=sin(camera.pitch);cp=cos(camera.pitch);
 F=Math.min(W/camera.span,(H-83*D)/camera.high)*camera.zoom;
 X=Y=0;const center=project(camera.center);X=W/2-center[0];Y=H*.49-center[1];
 backdrop();base=bg.getImageData(0,0,W,H);zbuf.fill(-1e7);frame=base;depth=zbuf;
 raster(rsStatic);
 // Cut away foliage in the mechanical inspection view so the complete arc stays visible.
 if(get('focus').value!=='arm')raster(foliage);
 for(const part of Object.values(hardware)){
 const [x,y]=project(part.center),r=part.radius*F;
 if(x+r>=0&&y+r>=0&&x-r<W&&y-r<H)raster(F<2.12?part.coarse:part.full);
 }
 raster(caseTop,0,1,!closed);if(closed)raster(lid);
 raster(glass,0,.28);
 dirty=false;
}
function pivot(p){
 const a=(sim.angle-10)*PI/180,x=p[0]-32,z=p[2]-48.4;
 return [32+x*cos(a)+z*sin(a),p[1],48.4-x*sin(a)+z*cos(a)];
}
function visible([x,y,d],margin=3){
 return x>=0&&x<W&&y>=0&&y<H&&d>=depth[Math.floor(y)*W+Math.floor(x)]-margin;
}
function spot(p,r,col,margin=5){
 const a=project(p);if(!visible(a,margin))return;
 ctx.fillStyle=col;ctx.beginPath();ctx.arc(a[0],a[1],r,0,T);ctx.fill();
}
function indicator(p,on){
 const a=project(p);if(!visible(a,10))return;
 const k=Math.max(3*D,F*2);
 spot(p,k+1.2*D,'#fff',10);spot(p,k,on?'#eb5721':'#42574c',10);
 if(on)spot(p,k*.47,'#ffecad',10);
}
function overlay(){
 if(sim.pump){
 const time=sim.waterTime;
 for(let i=0;i<flow.length-1;i++){
 const a=project(flow[i]),b=project(flow[i+1]);if(!visible(a,7))continue;
 const progress=i/flow.length;
 if(progress>time/.66)continue;
 ctx.lineWidth=Math.max(2*D,5.5*F);ctx.lineCap='round';
 ctx.strokeStyle=(time*2.35-progress*14+16)%1<.27?'#b6faff':'#168bb1';
 ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
 }
 if(time>.66){
 for(let j=0;j<45;j++){
 const f=(time*3.7+j/45)%1;
 spot([157.3+sin(f*6)*.85,224,47-29*f*f],Math.max(D*1.6,F*(1.75+f)),'#3daace');
 }
 for(let j=0;j<16;j++){
 const f=(time*2+j*.137)%1;
 spot([157+f*12*cos(j*2.4),224+f*12*sin(j*2.4),18+17*f*(1-f)],F*(1.6-f),'#8ad1df');
 }
 }
 }
 indicator([132,18,25],sim.pump);
 indicator([71,136,56],sim.pump&&sim.waterTime%.8<.43);
 if(!labels)return;
 const names=[['ESP32 · 38-pin',[92,36,37]],['SG90 servo',[24,144,55]],['YL-69 probe',pivot([60,165,48.4])],['5 V relay',[137,17,24]],['DC pump',[360,178,-160]],['Delivery tube',[302,214,112]],['MH-FMD',[71,136,55]],['2S battery',[35,21,21]],['LM2596',[30,64,21]]];
 const mobile=W/D<570,rows=[[],[]];
 for(const [i,[name,pos]] of names.entries()){
 if(mobile&&i>=5&&get('focus').value!=='hose')break;
 const focus=get('focus').value;
 if((focus==='arm'&&![1,2].includes(i))||(focus==='tank'&&i!==4)||(focus==='hose'&&i!==5))continue;
 if(focus==='hose'&&i===5)pos.splice(0,3,157.3,224,49);
 const a=project(pos);if(a[0]<0||a[0]>W||a[1]<0||a[1]>H)continue;
 const side=a[0]<W*.46?0:1;
 rows[side].push({a,name});
 }
 const fs=D*(mobile?10.5:12),lh=fs*2.38;
 ctx.font='bold '+fs+'px Arial';ctx.textBaseline='middle';
 for(const [side,list] of rows.entries()){
 list.sort((a,b)=>a.a[1]-b.a[1]);
 const minY=54*D,maxY=H-69*D;
 let last=minY-lh;
 list.forEach(({a,name},i)=>{
 const y=clamp(a[1],last+lh,maxY-(list.length-i-1)*lh),w=ctx.measureText(name).width+fs*1.25;
 const x=side?W-w-9*D:9*D,end=side?x:x+w;last=y;
 ctx.lineWidth=1.2*D;ctx.strokeStyle='#174c39';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(end+(side?-1:1)*fs,y);ctx.lineTo(end,y);ctx.stroke();
 ctx.fillStyle='#b94e27';ctx.beginPath();ctx.arc(a[0],a[1],3.2*D,0,T);ctx.fill();ctx.strokeStyle='white';ctx.stroke();
 ctx.fillStyle='#ffffffef';ctx.beginPath();ctx.roundRect(x,y-fs,w,fs*2,4*D);ctx.fill();ctx.strokeStyle='#c4d2c9';ctx.stroke();
 ctx.fillStyle='#174c39';ctx.fillText(name,x+fs*.62,y);
 });
 }
}
let dynamic,pixels,pose=-1;
function render(){
 if(!ready||!W||!H)return;
 if(dirty){drawBase();pose=-1}
 if(pose!==sim.angle){pose=sim.angle;
 frame=dynamic;depth=pixels;frame.data.set(base.data);depth.set(zbuf);
 raster(moving,(sim.angle-10)*PI/180);
 }
 ctx.putImageData(frame,0,0);overlay();
}
function resize(){
 if(root.hidden)return;
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 D=Math.min(2,Math.max(1.35,devicePixelRatio),Math.sqrt(1850000/(w*h)));
 if(W===Math.round(w*D)&&H===Math.round(h*D))return;
 W=back.width=canvas.width=Math.round(w*D);H=back.height=canvas.height=Math.round(h*D);
 zbuf=new Float32Array(W*H);pixels=new Float32Array(W*H);dynamic=ctx.createImageData(W,H);
 invalidate();
}

// Simulated manual cycle, independent of the stored firmware and hardware permissions.
const write=(id,v)=>{if(get(id).textContent!==v)get(id).textContent=v},click=(id,fn)=>get(id).addEventListener('click',fn);
let audio=null,sound=false;
function relay(active){
 if(active===sim.pump)return;
 sim.pump=active;sim.waterTime=0;
 if(sound&&audio){
 const now=audio.currentTime;
 for(const offset of [0,.014]){
 const osc=audio.createOscillator(),gain=audio.createGain();
 osc.type='triangle';osc.frequency.value=(active?1250:800)*(offset?1:1.4);
 gain.gain.setValueAtTime(.13,now+offset);gain.gain.exponentialRampToValueAtTime(.0001,now+offset+.026);
 osc.connect(gain);gain.connect(audio.destination);osc.start(now+offset);osc.stop(now+offset+.03);
 }
 }
}
function stage(id,label,span){
 sim.stage=id;sim.status=label;sim.span=span;sim.elapsed=0;sim.from=sim.angle;
}
function start(){
 sim.pulses=0;sim.reading=0;
 stage('dip','Lowering probe',sim.ac?1.6:.8);
}
function retract(next){
 relay(false);sim.after=next;stage('retract','Lifting probe',1.6);
}
function wait(message){relay(false);sim.angle=0;stage('wait',message,14400)}
function stop(){
 sim.power=false;relay(false);stage('off','Power off',0);sim.angle=0;
}
function pumpOn(){
 relay(true);sim.base=sim.soil;sim.window=5;stage('water',sim.ac?'Watering · pulse '+(sim.pulses+1):'Watering to target',sim.ac?3:15);
}
function acDecide(){
 const m=sim.reading;
 if(!sim.pulses)sim.baseline=m;
 if(m>=(sim.pulses?55:35))return wait(sim.pulses?'Target reached':'Wet enough');
 if(sim.pulses>=2&&m-sim.baseline<3)return wait('No moisture rise · stopped');
 if(sim.pulses>=5)return wait('Pulse limit reached');
 stage('prep','Relay preparation',.69);
}
function advance(dt){
 if(!sim.power)return;
 sim.elapsed=Math.round((sim.elapsed+dt)*1e6)/1e6;
 const t=clamp(sim.elapsed/sim.span,0,1),ease=t*t*(3-2*t);
 switch(sim.stage){
 case 'dip':
 sim.angle=100*ease;
 if(t===1)stage('read','Reading soil',sim.ac?2:.7);
 break;
 case 'read':
 if(t===1){
 sim.reading=sim.soil;
 if(sim.ac)retract('decide');
 else if(sim.soil>=60)retract('Wet enough');else pumpOn();
 }
 break;
 case 'retract':
 sim.angle=sim.from*(1-ease);
 if(t===1){if(sim.after==='decide')acDecide();else wait(sim.after)}
 break;
 case 'prep':if(t===1)pumpOn();break;
 case 'water':
 sim.waterTime=sim.elapsed;
 sim.soil=Math.min(100,sim.soil+7*dt);
 if(sim.ac){
 if(t===1){relay(false);sim.pulses++;stage('soak','Soaking · pulse '+sim.pulses,60)}
 }else{
 if(t===1)retract('Runtime limit');
 else if(Math.round(sim.elapsed*1000)%50===0&&sim.soil>=60)retract('Target reached');
 else if(sim.elapsed>=sim.window){
 if(sim.soil-sim.base<1)retract('No moisture rise');
 else{sim.base=sim.soil;sim.window+=5}
 }
 }
 break;
 case 'soak':if(t===1)stage('dip','Rechecking soil',1.6);break;
 case 'wait':if(t===1)start();break;
 }
}
function ui(){
 get('power').setAttribute('aria-pressed',String(sim.power));get('power').querySelector('span').textContent=sim.power?'Power ON':'Power OFF';
 const m=Math.round(sim.soil)+'%',angle=Math.round(20+sim.angle*.8);
 write('stage-name',sim.status);write('moist',m);write('level',m);get('soil').value=Math.round(sim.soil);
 write('pump',sim.pump?'ON':'OFF');write('relay',sim.pump?'Closed · ON':'Open · OFF');
 write('angle',sim.ac?angle+'°':Math.round(1500-4*sim.angle)+' µs · ≈'+angle+'°');
 write('buzz',sim.pump?'Alert':'Silent');
 for(const k of ['pump','relay','buzz'])get(k).classList.toggle('rs-active',sim.pump);
 get('run').disabled=sim.power&&sim.stage!=='wait';get('skip').disabled=!['soak','wait'].includes(sim.stage);
 const rem=Math.max(0,Math.ceil(sim.span-sim.elapsed));
 write('timing',sim.stage==='wait'?'Next cycle '+[Math.floor(rem/3600),Math.floor(rem/60)%60,rem%60].map(n=>String(n).padStart(2,'0')).join(':'):sim.power?rem+' s':'');
 write('rule-title',sim.ac?'AC · Intermittent watering':'AGPT · Continuous watering');
 write('rule',sim.ac?'Below 35%, retract before each 3 s pulse. Soak for 60 s, then dip again. Stop at 55% or five pulses.':'Keep the probe dipped until 60%. Below 15% is critical. Check every 50 ms and stop within 15 s.');
 for(const k of ['ac','agpt'])get(k).setAttribute('aria-pressed',String(sim.ac===(k==='ac')));
}
let pending=0,clock=0;
function tick(now){
 request=0;
 if(root.hidden||document.hidden)return;
 const dt=stamp?Math.min(2,(now-stamp)/1000):0;stamp=now;
 const before=sim.angle,previous=sim.stage;
 if(sim.power){
 pending+=dt;
 while(pending>=.01){advance(.01);pending-=.01}
 }
 if(previous!==sim.stage||now-clock>(sim.stage==='wait'?500:100)){ui();clock=now}
 if(dirty||before!==sim.angle||previous!==sim.stage||sim.pump||refresh){render();refresh=false}
 if(sim.power)schedule();
}
let refresh=true;
function schedule(){if(!request&&!root.hidden&&!document.hidden)request=requestAnimationFrame(tick)}
function invalidate(){dirty=true;schedule()}
function update(){stamp=0;pending=0;refresh=true;ui();schedule()}
function run(){sim.power=true;start();update()}
click('power',()=>{if(sim.power){stop();update()}else run()});
click('run',run);
click('skip',()=>{if(['wait','soak'].includes(sim.stage)){advance(sim.span-sim.elapsed+.001);update()}});
for(const k of ['ac','agpt'])click(k,()=>{
 if(sim.ac===(k==='ac'))return;
 const active=sim.power;stop();sim.ac=k==='ac';if(active)run();else update();
});
function soil(v){sim.soil=v;update()}
get('soil').oninput=e=>soil(+e.target.value);click('dry',()=>soil(20));click('wet',()=>soil(75));
click('sound',async()=>{
 try{if(!audio)audio=new AudioContext();await audio.resume();sound=!sound;get('sound').setAttribute('aria-pressed',String(sound));write('sound',sound?'Sound on':'Sound off')}
 catch{write('sound','Audio unavailable');get('sound').disabled=true}
});
click('lid',()=>{closed=!closed;get('lid').setAttribute('aria-pressed',String(closed));write('lid',closed?'Remove lid':'Show lid');invalidate()});
click('labels',()=>{labels=!labels;get('labels').setAttribute('aria-pressed',String(labels));refresh=true;schedule()});
function zoom(k){
 camera.zoom=clamp(k,.55,5);write('zoom',Math.round(camera.zoom*100)+'%');get('minus').disabled=camera.zoom<=.55;get('plus').disabled=camera.zoom>=5;invalidate();
}
const views={
 all:[-.36,.53,[186,219,25],795,615],
 case:[-.15,1.2,[85,78,33],237,208],
 arm:[-2.64,.38,[50,159,43],168,119],
 tank:[-.1,.35,[370,197,-86],283,300],
 hose:[.62,.52,[157,223,57],209,196]
};
function focus(k){
 const [yaw,pitch,center,span,high]=views[k];Object.assign(camera,{yaw,pitch,center,span,high});get('focus').value=k;
 if(['case','arm'].includes(k)&&closed)get('lid').click();zoom(1);
}
get('focus').onchange=e=>focus(e.target.value);
click('reset',()=>focus('all'));click('minus',()=>zoom(camera.zoom/1.2));click('plus',()=>zoom(camera.zoom*1.2));
const pointers=new Map();
function orbit(x,y){camera.yaw-=x;camera.pitch=clamp(camera.pitch+y,.11,1.5);invalidate()}
canvas.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);canvas.focus({preventScroll:true});
});
function distance(){const [a,b]=[...pointers.values()];return Math.max(4,Math.hypot(a[0]-b[0],a[1]-b[1]))}
canvas.addEventListener('pointermove',e=>{
 const old=pointers.get(e.pointerId);if(!old)return;
 const dist=pointers.size>1?distance():0;
 pointers.set(e.pointerId,[e.clientX,e.clientY]);
 if(dist)zoom(camera.zoom*distance()/dist);
 else orbit((e.clientX-old[0])*.009,(e.clientY-old[1])*.006);
});
for(const k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,e=>pointers.delete(e.pointerId));
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(camera.zoom*Math.exp(-clamp(e.deltaY,-150,150)*.0017))},{passive:false});
canvas.onkeydown=e=>{
 const dir={ArrowUp:[0,.09],ArrowDown:[0,-.09],ArrowLeft:[-.13,0],ArrowRight:[.13,0]}[e.key];
 if(dir)orbit(...dir);else if(['+','='].includes(e.key))zoom(camera.zoom*1.2);else if(e.key==='-')zoom(camera.zoom/1.2);else if(e.key==='0')focus('all');else return;e.preventDefault();
};
const viewer=get('viewer');
function full(on){
 viewer.classList.toggle('rs-wide',on);get('full').querySelector('span').textContent=on?'Exit full screen':'Full screen';get('full').setAttribute('aria-expanded',String(on));
 if(!root.hidden){get('full').focus({preventScroll:true});resize()}
}
click('full',()=>full(!viewer.classList.contains('rs-wide')));
document.addEventListener('keydown',e=>{
 if(!viewer.classList.contains('rs-wide'))return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();full(false)}
 if(e.key==='Tab'){
 const list=[...viewer.querySelectorAll('button:enabled,select,input,canvas')];
 if(e.target===(e.shiftKey?list[0]:list.at(-1))){e.preventDefault();(e.shiftKey?list.at(-1):list[0]).focus()}
 }
},true);
async function activate(){
 stamp=0;
 if(root.hidden||document.hidden){
 cancelAnimationFrame(request);request=0;pointers.clear();
 if(root.hidden){if(viewer.classList.contains('rs-wide'))full(false);stop();ui()}
 return;
 }
 resize();ui();
 if(!preparing&&!ready){
 preparing=true;
 try{await unpack();ready=true;get('wait').hidden=true;invalidate()}
 catch{write('wait','Unable to decode local CAD. Open this file in a current browser with DecompressionStream support.')}
 }
 schedule();
}
new ResizeObserver(resize).observe(canvas);
new MutationObserver(activate).observe(root,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',activate);
activate();
})();
