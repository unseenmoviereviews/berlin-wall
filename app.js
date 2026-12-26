let stopScene=()=>{}
const root=document.querySelector('#root'),num=i=>String(i).padStart(2,'0')
let read=[],last=-1,at=0,tab=0
try{read=JSON.parse(localStorage.berlinRead||'[]');last=Number(localStorage.berlinLast??-1)}catch{}
const btn=(label,fn,prime=false)=>`<button class="btn ${prime?'primary':''}" onclick="${fn}">${label}</button>`
function page(html,active=-1,scroll=true){stopScene();root.innerHTML=html;document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('on',i===active));if(scroll)window.scrollTo(0,0)}
function entry(i){let s=stories[i];return `<button class="entry" onclick="story(${i})"><span class="index">${num(timelineOrder.indexOf(i)+1)}</span><span><span class="meta">${s.date}</span><strong>${s.title}</strong></span><span>${read.includes(i)?'✓':'→'}</span></button>`}
