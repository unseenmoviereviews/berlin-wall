let renderer,stopScene=()=>{},redraw=()=>{}
function model(kind,markers=false,phase=0){
stopScene()
const T=THREE,world=new T.Scene(),cam=new T.PerspectiveCamera(40,1,16,175),el=document.querySelector('.frame'),canvas=document.createElement('canvas')
if(renderer===undefined){try{renderer=canvas.getContext('webgl2',{alpha:true,antialias:true})?new T.WebGLRenderer({canvas,alpha:true,antialias:true}):null}catch{renderer=null}}
let view=renderer?.domElement||canvas;el.prepend(view)
const black=0x251e22,grey=0xa69b8c,cream=0xf1c998,red=0xee3823,green=0x536640,dark=0x254236,white=0xd4dbc1,yellow=0xe3b95c,blue=0x537779,ink=0x12251e,colors=[green,red,cream,blue,dark,yellow],boxes=[],mats={},cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,16),ball=new T.SphereGeometry(.5,16,12)
function b(x,y,z,w,h,d,c,geo=cube,rz=0){
let mesh=new T.Mesh(geo,mats[c]??=new T.MeshLambertMaterial({color:c}));mesh.scale.set(w,h,d);mesh.position.set(x,y+h/2,z);mesh.rotation.z=rz;world.add(mesh);boxes.push(mesh);return mesh}
const skin=0xd99363,hair=0x30251e,rim=0x986b46
const coat=new T.CylinderGeometry(.46,.36,1,7),limb=new T.CylinderGeometry(.44,.34,1,6),head=new T.SphereGeometry(.5,7,6),files=[]
function fabric(col,brick=false){
let c=document.createElement('canvas');c.width=c.height=128;let g=c.getContext('2d');g.fillStyle='#'+col.toString(16).padStart(6,'0');g.fillRect(0,0,128,128)
let seed=1990,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
for(let i=0;i<7000;i++){g.fillStyle=r()>.5?'#00000015':'#fff1ca16';g.fillRect(r()*128,r()*128,1+r()*3,r()*2)}
if(brick){g.fillStyle='#23161255';for(let y=0;y<128;y+=8){g.fillRect(0,y,128,1);for(let x=y%16?8:0;x<128;x+=16)g.fillRect(x,y,1,8)}}
else{g.fillStyle='#1714131a';for(let j=0;j<42;j++)g.fillRect(r()*128,0,r()*2,r()*110)}
let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter;files.push(tex);return new T.MeshLambertMaterial({map:tex,flatShading:true})}
if(renderer){for(let c of [grey,white,0x9b866d,0x554e4a,0xacb5a6,0x774e38,0xc4ac7c,0xaa5938])mats[c]=fabric(c,c===0xc4ac7c||c===0xaa5938)}
const cyl=(x,y,z,w,h,c)=>b(x,y,z,w,h,w,c,tube)
function human(x,z,i=0,y=0){
let uniform=kind==='wire'&&i===0,top=uniform?0x555b42:colors[i%6],pants=i%3?0x3b4143:0x303540,sign=i%2?-1:1,rows=boxes.length
for(let k of [-1,1]){
b(x+.108*k,y+.015,z+.075*sign*k,.18,.13,.32,black,head)
b(x+.106*k,y+.1,z+.073*sign*k,.205,.76,.215,pants,limb,-k*.072)
b(x+.26*k,y+.99,z,.18,.4,.2,top,limb,k*.18)
b(x+.295*k,y+.75,z+.04,.14,.31,.15,top,limb,-k*.13)
b(x+.286*k,y+.687,z+.08,.132,.175,.16,skin,head)}
b(x,y+.79,z,.57,.65,.39,top,coat);b(x,y+.81,z,.47,.085,.345,black,coat)
b(x,y+1.39,z,.156,.15,.164,skin,limb);b(x,y+1.47,z,.324,.386,.35,skin,head);b(x,y+1.645,z-.028,.35,.245,.376,uniform?green:hair,head)
b(x,y+1.58,z+.159,.061,.085,.068,skin,head)
if(uniform){cyl(x,1.79+y,z,.43,.14,green);b(x,y+1.77,z+.135,.36,.044,.26,black)}
let theta=kind==='concert'||kind==='rock'||kind==='speech'||kind==='press'?z>0?Math.PI:0:Math.sin(i*4)*.7
for(let m of boxes.slice(rows)){let u=m.position.x-x,v=m.position.z-z;m.position.x=x+u*Math.cos(theta)+v*Math.sin(theta);m.position.z=z-u*Math.sin(theta)+v*Math.cos(theta);m.rotation.y=theta}}
function crowd(n,z,sign=false){for(let i=0;i<n;i++){
let x=i%10*1.56-7+Math.sin(i*31)*.4,v=z+Math.floor(i/10)*1.22+Math.sin(i)*.3;human(x,v,(i*13+Math.floor(i/3))%6);if(sign&&i%4===0){b(x+.3,0,v,.08,2.6,.08,black);b(x+.3,2,v,1.7,.85,.09,i%8?red:white)}}}
function building(x,z,h,w=4,d=3){b(x,0,z,w,h,d,x<0?grey:0xc4ac7c);b(x,h,z,w+.24,.32,d+.22,black);b(x-.7,h,z,.45,1.2,.48,dark)
for(let i=1;i<h-.6;i+=1.55)for(let j=-1;j<=1;j++){b(x+j*w*.31,i,z+d/2,.62,.86,.1,(i+j)%3===0?cream:dark);b(x+j*w*.31,i-.08,z+d/2,.75,.09,.24,white)}
for(let lv=1;lv<h-.6;lv+=1.55){b(x,lv-.17,z+d/2,w+.1,.095,.17,rim);for(let q=-1;q<=1;q++){b(x+q*w*.31,lv,z+d/2+.065,.043,.88,.045,grey);b(x+q*w*.31,lv+.58,z+d/2+.065,.62,.046,.05,grey)}}
b(x+.24*w,h,z,.054,1.45,.056,black);b(x+.24*w,h+1.29,z,1.05,.052,.06,black)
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
b(x,.89,z,4.3,.55,2,c);b(x,1.24,z,2.74,1.21,2.04,c,head);b(x,1.03,z,4.64,.58,2.1,c,coat);for(let k of [-1,1]){b(x+s*2.04,1.16,z+k*.71,.16,.2,.22,cream,head);b(x,.93,z+k,4.45,.11,.7,c)};cyl(x-.45,2.24,z,.83,.2,black);b(x+s*2,1.84,z,3.3,.19,.2,c);b(x+s*3.6,1.81,z,.4,.26,.27,black);cyl(x,2.25,z,.04,1.6,ink)}
function booth(open){b(-4,0,0,3.6,2.5,2.3,cream);b(-4,1.1,0,3.68,1.07,2.34,dark);b(-4,2.45,0,4,.24,2.8,white)
for(let i of [-5.7,-4,-2.3])b(i,1,1.2,.13,1.4,.1,cream)
b(-1.5,0,0,.24,1.25,.29,black)
for(let i=0;i<12;i++)b(-1.5+(open?.16:.48)*i,1+(open?.45:0)*i,0,.5,.17,.18,i%2?white:red,cube,open?1.23:0)}
function gate(){for(let x=-5;x<=5;x+=2){cyl(x,0,-2,.8,5.3,white);b(x,0,-2,1.05,.52,1.2,grey);b(x,5,-2,1.13,.42,1.24,cream)}
b(0,5.4,-2,11.9,1.34,2.8,white);b(0,6.74,-2,12.4,.27,3.1,grey);b(0,7,-2,5,.5,2,dark)
for(let i=-1.5;i<=1.5;i++){b(i,7.5,-2,.37,1.04,1,green);b(i,8.12,-1.45,.41,.75,.43,green)}}
const cut=kind==='tunnel',level=cut?4:.72
b(0,-level,0,20,level,13,cut?0x774e38:ink);b(0,-.16,0,20,.16,13,0x9b866d)
b(0,0,2,20,.022,4.2,0x554e4a)
for(let i=-9;i<=9;i+=2)b(i,.028,2,1,.02,.09,cream)
let move=[],prop=[],load=[],other=[],start,runner,shadow;switch(kind){
case 'city':for(let i=-7;i<=7;i+=4.6)building(i,-3,4+Math.abs(i%4));for(let i=-8;i<=8;i+=2)human(i,3,i+8);b(0,.06,0,.2,.03,13,red);break
case 'plane':
b(0,.06,1,20,.1,5,black);for(let x=-9;x<10;x+=2)b(x,.17,1,1,.04,.14,white)
for(let x=-9;x<10;x+=1.5){cyl(x,.02,3.6,.16,.14,yellow);cyl(x,.02,-1.6,.16,.14,yellow)}
for(let x of [-6,6]){b(x,0,-4,5,1.7,3,grey);b(x,1.7,-4,5.2,.24,3.1,dark);b(x,.5,-2.46,4,.78,.1,black)}
tower(0,-4.6)
b(-2.1,.31,5.3,3.5,.35,1.5,green);b(-3.27,.66,5.3,1.15,1,1.45,green)
b(-3.27,1.01,5.3,1.17,.49,1.47,ink);b(-3.27,1.51,5.3,1.22,.15,1.53,dark);b(-4.03,.48,5.3,.63,.48,1.41,green)
for(let z of [4.56,6.04]){
 b(-3.65,.9,z,.08,.68,.05,green);b(-2.89,.9,z,.08,.68,.05,green);b(-1.51,.66,z,2.3,.25,.07,dark)
 for(let x of [-3.49,-1.03]){b(x,.21,z,.65,.23,.65,black,tube).rotation.x=Math.PI/2;b(x,.26,z,.31,.13,.31,grey,tube).rotation.x=Math.PI/2}
}
shadow=b(0,.19,1,7,.02,1.3,ink,ball);start=boxes.length
b(0,2,1,8.3,1.21,1.31,white,ball);b(0,2.43,1,1.65,.21,10,grey);b(-3.4,2.65,1,1.14,1.41,.17,white,cube,.3);b(-3.4,2.7,1,1.3,.11,3.5,white);b(2.93,2.61,1,.78,.34,.9,black)
for(let z of [-2.45,-.65,2.65,4.45]){b(.28,2.12,z,1.74,.77,.72,dark,ball);prop.push(b(1.18,1.9,z,.08,1.2,.08,black))}
for(let i=-2;i<=2;i++){b(i*.8,2.67,1.59,.25,.21,.09,black);b(i*.8,2.67,.41,.25,.21,.09,black)}
for(let z of [.23,1.77]){b(0,1.55,z,.1,.82,.1,grey);b(0,1.25,z,.55,.23,.55,black,tube).rotation.x=Math.PI/2}
move=boxes.slice(start);for(let j=0;j<3;j++)load.push(b(j*.82-2.4,.68,5.3,.76,.7,.86,yellow));break
case 'protest':building(-6,-4,6);building(0,-4,7);building(6,-4,6);start=boxes.length;crowd(54,-.9,true);move=boxes.slice(start);break
case 'wire':case 'house':building(-5,-3,7,5);building(1,-3,8,6);building(6,-3,6);wire(.4);start=boxes.length;human(1,-.6,0);if(at===6)move=boxes.slice(start);human(-4,3,3);human(-3,4,2);if(kind==='house')for(let i=0;i<3;i++)b(1+1.86*(i-1),1,-1.36,.68,.9,.2,0xaa5938);break
case 'tank':building(-6,-5,5);building(6,-5,5);start=boxes.length;tank(-5,2,1,0x7f8655);tank(5,2,-1,green);tank(-6,-1.2,1,0x7f8655);tank(6,-1.2,-1,green);move=boxes.slice(start);b(0,.06,0,.18,.04,13,red);break
case 'steam':case 'metro':for(let z of [1,2.55])b(0,.08,z,20,.15,.15,black)
start=boxes.length;for(let x of [-6,0,6]){let steam=kind==='steam'&&x===6;b(x,.6,1.8,5.85,2.85,2.4,steam?black:kind==='metro'?yellow:green);b(x,3.42,1.8,5.9,.22,2.51,grey)
for(let i=-2;i<=2;i++){b(x+i,1.84,3,.74,1,.08,steam?grey:black);b(x+i,.21,2.7,.77,.78,.46,black,tube).rotation.x=Math.PI/2}if(steam)cyl(x+2,3.6,1.8,.83,1.35,black)}
move=boxes.slice(start);if(kind==='metro'){b(0,0,-3,20,1,5,grey);for(let x=-9;x<10;x+=3)b(x,0,-2,.48,5.6,.52,green);b(0,5.5,-3,20,.41,5,grey)}break
case 'early':barrier(0,2.2);wire(-2);building(-5,-4,5);break
case 'tunnel':building(-7,0,5);building(7,0,4);for(let z=-6;z<7;z++)b(0,0,z,.42,2.4,.96,white)
b(0,-3,6.52,14,1,.1,black);for(let x of [-7,7]){b(x,-3,6.52,.85,3,.12,black);b(x,.03,3,.8,.04,6,ink)}
for(let x=-7;x<=7;x++)b(x,-2.57,6.61,.58,.1,.06,yellow);runner=b(0,-2.78,6.8,.56,.56,.56,red,ball);if(phase){let d=phase===1?1:-1;for(let x=-5;x<=5;x+=3)for(let i of [-1,1])b(x,-2.63+i*.15,6.7,.55,.14,.08,red,cube,-i*d*.55)}break
case 'armor':barrier(1,2,1.8);start=boxes.length;b(0,.6,1,2,1.45,4.7,green);for(let x of [-1,1])for(let z of [-.8,.4,1.6,2.8])b(x,.05,z,.99,.5,.99,black,tube).rotation.z=1.57;b(0,1.55,3.36,1.65,.32,.14,black);move=boxes.slice(start);break
case 'wall':barrier(4);barrier(-5.9,2);wire(-4);tower(-5,-1);b(0,.06,0,20,.04,2,0x6c6760);b(0,.07,2.65,20,.04,1.55,0xd5be89);for(let x of [-8,0,8]){cyl(x,0,-2,.12,4.3,black);b(x,4.3,-2,1,.33,.56,cream)}break
case 'queue':booth(false);barrier(0,2.7,5);crowd(phase===1?12:34,-5);if(phase===2)human(2,3,1);break;case 'pass':case 'open':booth(kind==='open');if(kind==='open'){barrier(0,2.7,5);crowd(28,-5);crowd(15,2.6)}else for(let i=0;i<6;i++)human(1,1+i*.95,i);break
case 'flag':building(-5,-4,6,5);building(0,-4,6,5);building(5,-4,6,5);cyl(0,0,-1,.13,9,black);[yellow,red,black].forEach((c,i)=>b(1.75,7+i*.62,-1,3.5,.62,.15,c));crowd(37,.7);break;case 'gate':case 'free':gate();if(kind==='gate')barrier(.5);crowd(23,2.8);break
case 'balloon':barrier(2);b(0,4,0,6,6.2,6,cream,ball);b(0,2,0,1.1,.86,1.1,dark);for(let i of [-1,1])b(i*.84,2.6,0,.06,2.3,.06,black,cube,-i*.28);building(-7,-3,4);break
case 'demolition':barrier(1,2.9,4);for(let i=0;i<4;i++)b(-2+i,.04,2+i,.95,.4,2.9,white);b(1,0,-2,3,2.3,2,yellow);b(1,1.2,-2,3.1,.73,2.1,black);b(2,1,-2,.48,7,.45,yellow,cube,-.58);b(5.7,4,-2,.05,3.4,.05,black);move=[b(5.7,1.2,-2,1,2.9,.4,grey)];break
case 'gallery':barrier(-1,3,0,true);for(let i=0;i<7;i++)human(i*2-6,2+Math.sin(i),i);break
default:let music=['concert','rock'].includes(kind);b(0,0,-2,13,1.1,4,black);b(0,1,-4,12,4.7,.3,music?ink:green);for(let i of [-5,5])b(i,1,-2,1.1,4.8,1.2,dark);b(0,5.7,-2,12,.31,.44,black)
for(let i=-4;i<=4;i+=2){b(i,5.26,-2,.58,.55,.58,i%4?red:yellow);if(music||i===0)human(i,-1.63,1+i+4,1.1)}
if(!music)b(0,1.1,-.68,kind==='press'?8:1.6,1.14,.77,0xa55a36);crowd(music?43:23,.6);if(music){for(let i=1;i<=4;i++)other.push(b(0,1.75,-1,1,.025,1,cream,new T.RingGeometry(.95,1,48)));other.forEach(m=>m.rotation.x=-Math.PI/2)}
}
const evening=['open','queue','rock','steam','balloon','concert','metro'].includes(kind)
if(renderer){
let sky=document.createElement('canvas');sky.width=2;sky.height=256;let g=sky.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,evening?'#191831':'#628b90');gr.addColorStop(.52,evening?'#935250':'#efb479');gr.addColorStop(1,evening?'#2a1f24':'#ffd199');g.fillStyle=gr;g.fillRect(0,0,2,256)
let tex=new T.CanvasTexture(sky);tex.colorSpace=T.SRGBColorSpace;world.background=tex;files.push(tex)
world.fog=new T.Fog(evening?0x674857:0xf2b175,39,70)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
if(!cut){
b(0,-.27,0,110,.19,110,0x655a51)
function facade(col,floors){
let mat=fabric(col),g=mat.map.image.getContext('2d'),h=128/floors
for(let r=0;r<floors;r++){
g.fillStyle='#43322c80';g.fillRect(0,h*r,128,2)
for(let s=0;s<5;s++){
let x=7+s*25,y=h*(r+.21)
g.fillStyle='#e0c3a2';g.fillRect(x-2,y-1,17,h*.61)
g.fillStyle=evening&&(s*3+r*4+floors)%5<2?'#fac479':'#443f40'
g.fillRect(x,y,13,h*.54);g.fillStyle='#817160';g.fillRect(x+6,y,1,h*.54);g.fillRect(x,y+h*.16,13,1)
}}
return mat}
for(let j=0;j<29;j++){
let u=j*6.283/29,h=3+(j*7%11)*.65,x=Math.cos(u)*26,z=Math.sin(u)*26
let floors=Math.round(h/1.6),key='house'+floors+'-'+(j%3===0)
mats[key]??=facade(j%3?0xb49880:0x836e5c,floors)
b(x,0,z,5.45,h,5.56,key);b(x,h,z,5.75,.34,5.8,black)
}
if(!['plane','tunnel','metro','concert','rock','press','speech','gate','free'].includes(kind)){
for(let x of [-8.8,8.8]){cyl(x,0,4.75,.082,4.28,black);b(x,4.21,4.4,.09,.09,.88,black);b(x,4.14,4,.3,.14,.58,cream)}
for(let x=-12;x<13;x+=1.5)b(x,.012,4.63,1.47,.115,.32,grey)
}}
for(let m of boxes){m.castShadow=m.scale.y>.09&&Math.abs(m.position.x)<13&&Math.abs(m.position.z)<11;m.receiveShadow=true}
let idle=new Map()
for(let m of boxes){if(move.includes(m)||other.includes(m)||load.includes(m)||m===shadow||m===runner)continue;let key=m.geometry.uuid+m.material.uuid;if(!idle.has(key))idle.set(key,[]);idle.get(key).push(m)}
for(let group of idle.values())if(group.length>=4){let inst=new T.InstancedMesh(group[0].geometry,group[0].material,group.length);group.forEach((m,i)=>{m.updateMatrix();inst.setMatrixAt(i,m.matrix);world.remove(m)});inst.castShadow=inst.receiveShadow=true;world.add(inst);files.push(inst)}
}
world.add(new T.HemisphereLight(evening?0xcad2ff:0xffebd2,0xe2ac99,evening?1.25:1.72))
let sun=new T.DirectionalLight(0xffefc2,2.2);sun.color.setHex(evening?0xffb465:0xffdfb4);sun.intensity=evening?2.6:3;sun.position.set(-10,12,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.2,far:48});sun.shadow.normalBias=.026;sun.shadow.bias=-.0004;world.add(sun)
let initial=cut?[.08,.13]:markers?[.43,.79]:kind==='plane'?[.28,.29]:kind==='wall'?[.54,.39]:[.34,.26],angle=initial[0],pitch=initial[1],zoom=1,drag
function draw(){
let w=el.clientWidth,h=el.clientHeight,aspect=w/h,size=Math.max(10,13/aspect)/zoom
cam.aspect=aspect;cam.fov=2*Math.atan(Math.max(markers?9:6.4,12/aspect)/33/zoom)*180/Math.PI;let cy=cut?.5:kind==='wall'?3.6:2.6
cam.position.set(33*Math.sin(angle)*Math.cos(pitch),33*Math.sin(pitch)+cy,33*Math.cos(angle)*Math.cos(pitch));cam.lookAt(0,cy,0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
if(renderer){renderer.setPixelRatio(Math.min(devicePixelRatio,2));if(view.width!==Math.floor(w*renderer.getPixelRatio())||view.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false);renderer.render(world,cam)}
else software(view,w,h,boxes,cam,T)
if(markers){let coords=[[-5,7,-1],[5,2.5,4],[4,1,-4],[-1,.16,0]];el.querySelectorAll('.hot').forEach((a,i)=>{let v=new T.Vector3(...coords[i]).project(cam);a.style.left=50*(1+v.x)+'%';a.style.top=50*(1-v.y)+'%'})}}
redraw=(operation)=>{if(operation==='reset'){angle=initial[0];pitch=initial[1];zoom=1}else if(operation==='+'||operation==='-')zoom=Math.min(2.2,Math.max(.7,zoom+(operation==='+'?.2:-.2)));else angle+=operation;draw()}
view.onpointerdown=e=>{drag=[e.clientX,e.clientY];view.setPointerCapture(e.pointerId)}
view.onpointermove=e=>{if(!drag)return;angle-=(e.clientX-drag[0])*.009;pitch=Math.min(1.39,Math.max(.12,pitch+(e.clientY-drag[1])*.007));drag=[e.clientX,e.clientY];draw()}
view.onlostpointercapture=()=>drag=null;let ro=new ResizeObserver(draw);ro.observe(el);draw()
let raf,controls,playing=false
if(!markers&&(move.length||runner||other.length)){
let base=move.map(m=>m.position.clone()),pos=0,then=0
controls=document.createElement('div');controls.className='motion';controls.innerHTML='<button class="small" aria-label="Воспроизведение или пауза">▶</button><input type="range" aria-label="Ход события" min="0" max="1000" value="0"><output></output>'
el.after(controls);let [toggle,range,status]=controls.children
function change(p){
pos=p;range.value=Math.round(p*1000);let label='',clamp=t=>Math.max(0,Math.min(1,t))
if(kind==='plane'){
let t=clamp(p/.7),x=-7.5+9.5*(1-(1-t)**2),y=4.35*(1-clamp(t/.52))**2
move.forEach((m,j)=>{m.position.copy(base[j]);m.position.x+=x;m.position.y+=y-.92})
prop.forEach(m=>m.rotation.x=96*t);shadow.position.x=x
load.forEach((m,j)=>{let f=clamp((p-.7-j*.085)/.11);m.visible=f>0;m.position.z=1+4.3*f;m.position.x=1+(j*.82-3.4)*f;m.position.y=1.24+Math.sin(f*Math.PI)*.6-.21*f})
label=p<.364?'Снижение':p<.7?'Пробег':'Разгрузка'
}else if(kind==='tank'){
move.forEach((m,j)=>{let side=Math.sign(base[j].x);m.position.x=base[j].x+side*(3.6*(1-clamp(p*3))+4*clamp((p-(side>0?.53:.74))/.26))});label=p<.33?'Выдвижение':p<.53?'27 октября':'Отвод 28 октября'
}else if(kind==='steam'||kind==='metro'){move.forEach((m,j)=>m.position.x=base[j].x+24*p-12);label=kind==='steam'?'Проезд без остановки':'Закрытая платформа'}
else if(runner){runner.position.x=(phase===1?1:-1)*(clamp((p-.12)/.76)*14-7);runner.position.y=-2.5+2.5*(1-clamp(p/.12)+clamp((p-.88)/.12));label=phase===1?'Запад → Восток':'Восток → Запад'}
else if(kind==='armor'){move.forEach((m,j)=>m.position.z=base[j].z-5*(1-clamp(p*1.45)));label=p<.69?'Движение к стене':'Машина застряла'}
else if(kind==='wire'){move.forEach((m,j)=>{m.position.z=base[j].z-1+5*p;m.position.y=base[j].y+1.46*Math.sin(clamp((p-.2)/.42)*Math.PI)});label='15 августа 1961'}
else if(kind==='demolition'){move[0].position.y=1.46+2.75*p;label='Подъём секции'}
else if(kind==='protest'){move.forEach((m,j)=>m.position.z=base[j].z-1.45+2*p);label='Демонстрация'}
else {other.forEach((m,i)=>{let r=((p+i*.25)%1)*9;m.scale.set(r,r,1)});label='Распространение звука'}
status.textContent=label;draw()}
function play(on){playing=on;toggle.textContent=on?'Ⅱ':'▶';cancelAnimationFrame(raf);if(on){if(pos>=1)pos=0;then=performance.now();raf=requestAnimationFrame(tick)}}
function tick(now){if(now-then>(renderer?33:90)){change(Math.min(1,pos+Math.min(now-then,180)/8500));then=now}if(pos>=1)play(false);else raf=requestAnimationFrame(tick)}
range.oninput=()=>{play(false);change(+range.value/1000)};toggle.onclick=()=>play(!playing);change(0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play(true)
}
stopScene=()=>{cancelAnimationFrame(raf);controls?.remove();ro.disconnect();sun.shadow.dispose();[cube,tube,ball,coat,head,limb,...files,...Object.values(mats)].forEach(o=>o.dispose());view.onpointermove=null;view.onpointerdown=null;stopScene=()=>{}}
}
function software(view,w,h,boxes,cam,T){
view.width=w*1.5;view.height=h*1.5;let ctx=view.getContext('2d');ctx.scale(1.5,1.5)
let faces=[]
for(let m of boxes){if(!m.visible)continue;m.updateMatrixWorld();let g=m.geometry,a=g.attributes.position,idx=g.index.array,v=Array.from({length:a.count},(_,i)=>new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld))
for(let i=0;i<idx.length;i+=3){let pts=[v[idx[i]],v[idx[i+1]],v[idx[i+2]]],n=new T.Triangle(...pts).getNormal(new T.Vector3());if(n.dot(cam.position)<0)continue;let p=pts.map(t=>t.clone().project(cam));faces.push([p.reduce((s,q)=>s+q.z,0),p,m.material.color.clone().multiplyScalar(.5+.6*Math.max(0,n.dot(new T.Vector3(-.5,.8,.4)))).getStyle()])}}
faces.sort((a,b)=>b[0]-a[0]);for(let [,p,c] of faces){ctx.beginPath();p.forEach(v=>ctx.lineTo((1+v.x)*w/2,(1-v.y)*h/2));ctx.closePath();ctx.strokeStyle=ctx.fillStyle=c;ctx.lineWidth=.6;ctx.fill();ctx.stroke()}}

