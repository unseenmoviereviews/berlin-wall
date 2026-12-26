let cursor=0,escapeMode=false,letters=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']
function dateText(s){return s.replace(/(\d{2})\.(\d{2})\.(\d{4})/g,(_,day,m,y)=>+day+' '+letters[+m-1]+' '+y)}
function home(){catalog(0)}
function escapes(){catalog(routes[cursor]&&cursor!==27?cursor:6,true)}
function catalog(start=cursor,escape=false){
escapeMode=escape
let ids=escape?timelineOrder.filter(i=>routes[i]&&i!==27):timelineOrder
let pos=Math.max(0,ids.indexOf(start)),n=ids.length
page(`<div class="film"><div class="reel" aria-label="${escape?'Побеги':'События истории Берлина'}" tabindex="0">${ids.map((id,j)=>{
let s=stories[id],k=timelineOrder.indexOf(id),art=Math.floor(k/6)
return `<section class="slide" data-id="${id}" aria-label="${j+1} из ${n}" style="--sx:${k%2*100}%;--sy:${Math.floor(k%6/2)*50}%;--scene:url('${asset('panels'+art)}')">
<div class="drawing" role="img" aria-label="Художественная реконструкция. ${s.title}"></div>
<span class="recon">Реконструкция</span><div class="copyblock"><div class="when">${dateText(s.date)}</div>
<h2>${s.title}</h2>
<p>${s.lead}</p>
<div class="slidebuttons"><button class="btn primary" data-go="read">Изучить событие <b>↗</b></button>
<button class="btn" data-go="${escape?'map':id===1?'air':[11,15,18,26,27,29,5].includes(id)?'steps':'model'}">${escape?'Маршрут':'3D-сцена'}</button>
${!escape&&routes[id]?'<button class="btn routebtn" data-go="map">Маршрут</button>':''}<button class="btn video-short" data-go="video" aria-label="Видео на YouTube">▶ Видео</button></div></div>
</section>`}).join('')}</div>
<div class="belt"><button class="swipe" id="before" aria-label="Предыдущее событие">←</button><div class="position"><span id="ordinal"></span><div id="rail"></div><span>${num(n)}</span></div><span class="instruction">${escape?'Побеги · ':''}Перетаскивайте события влево или вправо</span><button class="swipe" id="after" aria-label="Следующее событие">→</button></div></div>`,escape?2:0)
let box=document.querySelector('.reel'),slides=Array.from(box.children),before=document.querySelector('#before'),after=document.querySelector('#after'),stride=()=>slides[1].offsetLeft-slides[0].offsetLeft,drag=null,guard=0,frameID
let rail=document.querySelector('#rail')
rail.innerHTML=ids.map((id,j)=>`<button aria-label="${j+1}. ${stories[id].title}" title="${stories[id].title}"></button>`).join('')
Array.from(rail.children).forEach((b,j)=>b.onclick=()=>go(j))
function update(i){
pos=i;cursor=ids[pos];document.querySelector('#ordinal').textContent=num(i+1)
slides.forEach((el,j)=>{el.classList.toggle('active',j===pos);el.inert=j!==pos;rail.children[j].className=j===pos?'here':j<pos?'passed':''})
before.disabled=pos===0;after.textContent=pos===n-1?'Тест':'→';after.setAttribute('aria-label',pos===n-1?'Перейти к тесту':'Следующее событие')}
function go(i,smooth=true){i=Math.max(0,Math.min(n-1,i));update(i);box.scrollTo({left:i*stride(),behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})}
let nearest=()=>Math.max(0,Math.min(n-1,Math.round(box.scrollLeft/stride())))
box.onscroll=()=>{cancelAnimationFrame(frameID);frameID=requestAnimationFrame(()=>{if(nearest()!==pos)update(nearest())})}
before.onclick=()=>go(pos-1);after.onclick=()=>pos===n-1?testIntro():go(pos+1)
box.onpointerdown=e=>{if(e.pointerType==='touch'||e.button!==0)return;drag={x:e.clientX,left:box.scrollLeft,i:nearest(),moved:false}}
box.onpointermove=e=>{if(!drag)return;let delta=e.clientX-drag.x;if(!drag.moved&&Math.abs(delta)>4){drag.moved=true;box.classList.add('moving');box.setPointerCapture(e.pointerId)}if(drag.moved)box.scrollLeft=drag.left-delta}
function release(e){if(!drag)return;let {moved,x,i}=drag;drag=null;if(!moved)return;guard=performance.now()+320;let dx=x-e.clientX,target=Math.abs(dx)>Math.min(65,stride()*.15)?i+Math.sign(dx)*Math.max(1,Math.round(Math.abs(dx)/stride())):i;box.classList.remove('moving');go(target)}
box.onpointerup=box.onpointercancel=release;box.onpointerleave=e=>{if(drag&&!drag.moved)drag=null}
box.onclick=e=>{if(performance.now()<guard)return;let t=e.target.closest('[data-go]');if(t){let id=+t.closest('section').dataset.id;story(id,t.dataset.go==='read'?'':t.dataset.go)}}
let key=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(pos+(e.key==='ArrowLeft'?-1:1))}if(e.key==='Home')go(0);if(e.key==='End')go(n-1)}
document.addEventListener('keydown',key);go(pos,false)
let ro=new ResizeObserver(()=>go(pos,false));ro.observe(box)
stopScene=()=>{cancelAnimationFrame(frameID);box.onscroll=null;ro.disconnect();document.removeEventListener('keydown',key);stopScene=()=>{}}}



