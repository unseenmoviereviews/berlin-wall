let renderer,stopScene=()=>{},redraw=()=>{}
function model(kind,markers=false,phase=0){
stopScene()
const T=THREE,world=new T.Scene(),cam=new T.OrthographicCamera(-12,12,10,-10,.1,150),el=document.querySelector('.frame'),canvas=document.createElement('canvas')
if(renderer===undefined){try{renderer=canvas.getContext('webgl2',{alpha:true,antialias:true})?new T.WebGLRenderer({canvas,alpha:true,antialias:true}):null}catch{renderer=null}}
let view=renderer?.domElement||canvas;el.prepend(view)
const black=0x172823,grey=0x91a195,cream=0xffe5ae,red=0xee3823,green=0x477355,dark=0x254236,white=0xd4dbc1,yellow=0xe3b95c,blue=0x537779,ink=0x12251e,colors=[green,red,cream,blue,dark,yellow],boxes=[],mats={},cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,16),ball=new T.SphereGeometry(.5,16,12)
function b(x,y,z,w,h,d,c,geo=cube,rz=0){
let mesh=new T.Mesh(geo,mats[c]??=new T.MeshLambertMaterial({color:c}));mesh.scale.set(w,h,d);mesh.position.set(x,y+h/2,z);mesh.rotation.z=rz;world.add(mesh);boxes.push(mesh);return mesh}
const cyl=(x,y,z,w,h,c)=>b(x,y,z,w,h,w,c,tube)
function human(x,z,i=0,y=0){b(x,y,z,.31,.53,.25,black);b(x,y+.5,z,.46,.58,.32,colors[i%6]);b(x,y+1.08,z,.32,.33,.31,cream);b(x,y+1.36,z,.36,.12,.33,black)}
function crowd(n,z,sign=false){for(let i=0;i<n;i++){
let x=i%10*1.56-7+Math.sin(i*31)*.4,v=z+Math.floor(i/10)*1.22+Math.sin(i)*.3;human(x,v,(i*13+Math.floor(i/3))%6);if(sign&&i%4===0){b(x+.3,0,v,.08,2.6,.08,black);b(x+.3,2,v,1.7,.85,.09,i%8?red:white)}}}
function building(x,z,h,w=4,d=3){b(x,0,z,w,h,d,x<0?grey:0xc4ac7c);b(x,h,z,w+.24,.32,d+.22,black);b(x-.7,h,z,.45,1.2,.48,dark)
for(let i=1;i<h-.6;i+=1.55)for(let j=-1;j<=1;j++){b(x+j*w*.31,i,z+d/2,.62,.86,.1,(i+j)%3===0?cream:dark);b(x+j*w*.31,i-.08,z+d/2,.75,.09,.24,white)}
b(x,0,z+d/2,.82,1.6,.14,black)}
function barrier(z=1,h=2.9,gap=0,paint=false){
for(let x=-9.5;x<10;x++){if(Math.abs(x)<gap)continue;b(x,0,z,.973,h,.35,x%3===.5?0xacb5a6:white)
if(h>2.4)b(x,h-.18,z,.36,1,.36,grey,tube,Math.PI/2)
if(paint){b(x,.3,z+.19,.93,1.9,.07,colors[Math.abs(Math.round(x+10))%6]);b(x,1,z+.24,.65,.68,.05,cream,ball);b(x,.6,z+.28,.18,1.35,.06,black,cube,x)}}}
function wire(z){for(let x=-9;x<=9;x+=2)b(x,0,z,.08,1.4,.09,dark);for(let j=0;j<4;j++)b(0,.26+j*.32,z,19,.047,.044,black)
for(let i=0;i<46;i++){b(i*.4-9,.47,z,.055,.84,.05,black,cube,i%2?.62:-.62)}}
function tower(x,z){b(x,0,z,1.45,5.4,1.45,grey);b(x,5,z,2.6,.76,2.6,white);b(x,5.76,z,2.5,1.14,2.5,black)
for(let i of [-1.21,0,1.21])for(let j of [-1.21,1.21]){b(x+i,5.76,z+j,.13,1.2,.13,grey);b(x+j,5.76,z+i,.13,1.2,.13,grey)}
b(x,6.9,z,2.95,.25,2.95,white);cyl(x,7.15,z,.17,1,black);b(x,7.63,z,.81,.68,.9,black);b(x,7.7,z+.46,.55,.53,.05,cream);cyl(x-1,7,z,.05,2,black);b(x,2,z+.74,.38,.2,.05,ink)}
function tank(x,z,s,c){for(let i of [-.89,.89]){b(x,.15,z+i,4,.75,.55,black);for(let j=-1.5;j<2;j+=.75)b(x+j,.17,z+i,.61,.63,.62,c,tube).rotation.x=Math.PI/2}
b(x,.89,z,4.3,.55,2,c);b(x,1.44,z,2.4,.83,1.74,c);cyl(x-.45,2.24,z,.83,.2,black);b(x+s*2,1.84,z,3.3,.19,.2,c);b(x+s*3.6,1.81,z,.4,.26,.27,black);cyl(x,2.25,z,.04,1.6,ink)}
function booth(open){b(-4,0,0,3.6,2.5,2.3,cream);b(-4,1.1,0,3.68,1.07,2.34,dark);b(-4,2.45,0,4,.24,2.8,white)
for(let i of [-5.7,-4,-2.3])b(i,1,1.2,.13,1.4,.1,cream)
b(-1.5,0,0,.24,1.25,.29,black)
for(let i=0;i<12;i++)b(-1.5+(open?.16:.48)*i,1+(open?.45:0)*i,0,.5,.17,.18,i%2?white:red,cube,open?1.23:0)}
function gate(){for(let x=-5;x<=5;x+=2){cyl(x,0,-2,.8,5.3,white);b(x,0,-2,1.05,.52,1.2,grey);b(x,5,-2,1.13,.42,1.24,cream)}
b(0,5.4,-2,11.9,1.34,2.8,white);b(0,6.74,-2,12.4,.27,3.1,grey);b(0,7,-2,5,.5,2,dark)
for(let i=-1.5;i<=1.5;i++){b(i,7.5,-2,.37,1.04,1,green);b(i,8.12,-1.45,.41,.75,.43,green)}}
const cut=kind==='tunnel',level=cut?4:.72
b(0,-level,0,20,level,13,cut?0x774e38:ink);b(0,-.16,0,20,.16,13,0x72866a)
b(0,0,2,20,.022,4.2,0x465954)
for(let i=-9;i<=9;i+=2)b(i,.028,2,1,.02,.09,cream)
switch(kind){
case 'city':for(let i=-7;i<=7;i+=4.6)building(i,-3,4+Math.abs(i%4));for(let i=-8;i<=8;i+=2)human(i,3,i+8);b(0,.06,0,.2,.03,13,red);break
case 'plane':b(0,.06,1,18,.1,5,black);for(let x=-8;x<9;x+=2)b(x,.17,1,1,.04,.14,white)
b(0,3,0,13,1.85,1.95,white,ball);b(1,3.6,0,3,.42,12,grey);b(-5,4,0,2.1,2,.25,white);b(-5,4,0,2,.24,5,white);b(4,4,0,1,.55,1.45,black)
for(let z of [-3,3]){b(1,3.2,z,3,1.16,1.16,dark,ball);b(2.53,2.6,z,.11,2.5,.14,black)}for(let i=-3;i<=3;i++)b(i,4,.94,.39,.37,.08,black);break
case 'protest':building(-6,-4,6);building(0,-4,7);building(6,-4,6);crowd(54,-.9,true);break
case 'wire':case 'house':building(-5,-3,7,5);building(1,-3,8,6);building(6,-3,6);wire(.4);human(1,-.6,0);human(-4,3,3);human(-3,4,2);if(kind==='house')for(let i=0;i<3;i++)b(1+1.86*(i-1),1,-1.36,.68,.9,.2,0xaa5938);break
case 'tank':building(-6,-5,5);building(6,-5,5);tank(-5,2,1,0x7f8655);tank(5,2,-1,green);tank(-6,-1.2,1,0x7f8655);tank(6,-1.2,-1,green);b(0,.06,0,.18,.04,13,red);break
case 'steam':case 'metro':for(let z of [1,2.55])b(0,.08,z,20,.15,.15,black)
for(let x of [-6,0,6]){let steam=kind==='steam'&&x===6;b(x,.6,1.8,5.85,2.85,2.4,steam?black:kind==='metro'?yellow:green);b(x,3.42,1.8,5.9,.22,2.51,grey)
for(let i=-2;i<=2;i++){b(x+i,1.84,3,.74,1,.08,steam?grey:black);b(x+i,.21,2.7,.77,.78,.46,black,tube).rotation.x=Math.PI/2}if(steam)cyl(x+2,3.6,1.8,.83,1.35,black)}
if(kind==='metro'){b(0,0,-3,20,1,5,grey);for(let x=-9;x<10;x+=3)b(x,0,-2,.48,5.6,.52,green);b(0,5.5,-3,20,.41,5,grey)}break
case 'early':barrier(0,2.2);wire(-2);building(-5,-4,5);break
case 'tunnel':building(-7,0,5);building(7,0,4);for(let z=-6;z<7;z++)b(0,0,z,.42,2.4,.96,white)
b(0,-3,6.52,14,1,.1,black);for(let x of [-7,7]){b(x,-3,6.52,.85,3,.12,black);b(x,.03,3,.8,.04,6,ink)}
for(let x=-7;x<=7;x++)b(x,-2.57,6.61,.58,.1,.06,yellow);if(phase){let d=phase===1?1:-1;for(let x=-5;x<=5;x+=3)for(let i of [-1,1])b(x,-2.63+i*.15,6.7,.55,.14,.08,red,cube,-i*d*.55)}break
case 'armor':barrier(1,2,1.8);b(0,.6,1,2,1.45,4.7,green);for(let x of [-1,1])for(let z of [-.8,.4,1.6,2.8])b(x,.05,z,.99,.5,.99,black,tube).rotation.z=1.57;b(0,1.55,3.36,1.65,.32,.14,black);break
case 'wall':barrier(4);barrier(-5.9,2);wire(-4);tower(-5,-1);b(0,.06,0,20,.04,2,dark);b(0,.07,2.65,20,.04,1.55,0xd5be89);for(let x of [-8,0,8]){cyl(x,0,-2,.12,4.3,black);b(x,4.3,-2,1,.33,.56,cream)}break
case 'queue':booth(false);barrier(0,2.7,5);crowd(phase===1?12:34,-5);if(phase===2)human(2,3,1);break;case 'pass':case 'open':booth(kind==='open');if(kind==='open'){barrier(0,2.7,5);crowd(28,-5);crowd(15,2.6)}else for(let i=0;i<6;i++)human(1,1+i*.95,i);break
case 'flag':building(-5,-4,6,5);building(0,-4,6,5);building(5,-4,6,5);cyl(0,0,-1,.13,9,black);[yellow,red,black].forEach((c,i)=>b(1.75,7+i*.62,-1,3.5,.62,.15,c));crowd(37,.7);break;case 'gate':case 'free':gate();if(kind==='gate')barrier(.5);crowd(23,2.8);break
case 'balloon':barrier(2);b(0,4,0,6,6.2,6,cream,ball);b(0,2,0,1.1,.86,1.1,dark);for(let i of [-1,1])b(i*.84,2.6,0,.06,2.3,.06,black,cube,-i*.28);building(-7,-3,4);break
case 'demolition':barrier(1,2.9,4);for(let i=0;i<4;i++)b(-2+i,.04,2+i,.95,.4,2.9,white);b(1,0,-2,3,2.3,2,yellow);b(1,1.2,-2,3.1,.73,2.1,black);b(2,1,-2,.48,7,.45,yellow,cube,-.58);b(5.7,4,-2,.05,3.4,.05,black);b(5.7,1.2,-2,1,2.9,.4,grey);break
case 'gallery':barrier(-1,3,0,true);for(let i=0;i<7;i++)human(i*2-6,2+Math.sin(i),i);break
default:let music=['concert','rock'].includes(kind);b(0,0,-2,13,1.1,4,black);b(0,1,-4,12,4.7,.3,music?ink:green);for(let i of [-5,5])b(i,1,-2,1.1,4.8,1.2,dark);b(0,5.7,-2,12,.31,.44,black)
for(let i=-4;i<=4;i+=2){b(i,5.26,-2,.58,.55,.58,i%4?red:yellow);if(music||i===0)human(i,-1.63,1+i+4,1.1)}
if(!music)b(0,1.1,-.68,kind==='press'?8:1.6,1.14,.77,0xa55a36);crowd(music?43:23,.6)
}
world.add(new T.HemisphereLight(0xfffadd,0xb0c0b0,1.65))
let sun=new T.DirectionalLight(0xffefc2,2.2);sun.position.set(-7,13,6);world.add(sun)
let angle=cut?.18:.54,pitch=cut?.24:.48,zoom=1,drag
function draw(){
let w=el.clientWidth,h=el.clientHeight,aspect=w/h,size=Math.max(10,13/aspect)/zoom
Object.assign(cam,{left:-size*aspect,right:size*aspect,top:size,bottom:-size});let cy=cut?0:2.5
cam.position.set(40*Math.sin(angle)*Math.cos(pitch),40*Math.sin(pitch)+cy,40*Math.cos(angle)*Math.cos(pitch));cam.lookAt(0,cy,0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
if(renderer){renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false);renderer.render(world,cam)}
else software(view,w,h,boxes,cam,T)
if(markers){let coords=[[-5,7,-1],[5,2.5,4],[3,1,-4],[1,0,0]];el.querySelectorAll('.hot').forEach((a,i)=>{let v=new T.Vector3(...coords[i]).project(cam);a.style.left=50*(1+v.x)+'%';a.style.top=50*(1-v.y)+'%'})}}
redraw=(operation)=>{if(operation==='reset'){angle=cut?.18:.54;pitch=cut?.24:.48;zoom=1}else if(operation==='+'||operation==='-')zoom=Math.min(2.2,Math.max(.7,zoom+(operation==='+'?.2:-.2)));else angle+=operation;draw()}
view.onpointerdown=e=>{drag=[e.clientX,e.clientY];view.setPointerCapture(e.pointerId)}
view.onpointermove=e=>{if(!drag)return;angle-=(e.clientX-drag[0])*.009;pitch=Math.min(1.39,Math.max(.12,pitch+(e.clientY-drag[1])*.007));drag=[e.clientX,e.clientY];draw()}
view.onlostpointercapture=()=>drag=null;let ro=new ResizeObserver(draw);ro.observe(el);draw()
stopScene=()=>{ro.disconnect();[cube,tube,ball,...Object.values(mats)].forEach(o=>o.dispose());view.onpointermove=null;view.onpointerdown=null;stopScene=()=>{}}
}
function software(view,w,h,boxes,cam,T){
view.width=w*1.5;view.height=h*1.5;let ctx=view.getContext('2d');ctx.scale(1.5,1.5)
let faces=[]
for(let m of boxes){m.updateMatrixWorld();let g=m.geometry,a=g.attributes.position,idx=g.index.array,v=Array.from({length:a.count},(_,i)=>new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld))
for(let i=0;i<idx.length;i+=3){let pts=[v[idx[i]],v[idx[i+1]],v[idx[i+2]]],n=new T.Triangle(...pts).getNormal(new T.Vector3());if(n.dot(cam.position)<0)continue;let p=pts.map(t=>t.clone().project(cam));faces.push([p.reduce((s,q)=>s+q.z,0),p,m.material.color.clone().multiplyScalar(.5+.6*Math.max(0,n.dot(new T.Vector3(-.5,.8,.4)))).getStyle()])}}
faces.sort((a,b)=>b[0]-a[0]);for(let [,p,c] of faces){ctx.beginPath();p.forEach(v=>ctx.lineTo((1+v.x)*w/2,(1-v.y)*h/2));ctx.closePath();ctx.strokeStyle=ctx.fillStyle=c;ctx.lineWidth=.6;ctx.fill();ctx.stroke()}}

