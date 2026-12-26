const loc=[[13.3777,52.51627],[13.403,52.473],[13.443,52.516],[13.394,52.5368],[13.39038,52.50755],[13.129,52.55],[13.3889,52.52],[13.3931,52.5078],[13.4477,52.4879],[13.3434,52.4855],[13.3762,52.5186],[13.46,52.557],[13.469,52.459],[13.258,52.435],[13.413,52.522],[13.398,52.5546],[13.376,52.509],[13.439,52.505],[13.403,52.495],[13.409,52.514],[13.44,52.475],[13.193,52.535],[13.455,52.59],[13.366,52.55]]
const sites=[15,3,10,0,4,1,9,11,14,17,16,6,7,2,8,12,5,22,13]
const routes={
6:['north',[[963,504],[945,465],[931,427]],'Руппинер-штрассе','Перекрёсток с Бернауэр-штрассе','Французский сектор','На пересечении двух улиц Шуман преодолел проволочное заграждение. Показано направление прыжка, дистанция условна.'],
7:['north',[[1270,360],[1254,327]],'Фасад дома № 48','Тротуар в Веддинге','Зона у бывшего дома обозначена приблизительно. Граница проходила вдоль фасада. Зикман получила смертельные травмы при падении.'],
9:['train',[[13.129,52.550],[13.142,52.548],[13.151,52.545]],'Альбрехтсхоф','Внешняя граница','Шпандау','Поезд двигался с территории ГДР на восток, к Шпандау. Конечная точка обозначает западную часть города, место остановки точно не показано.'],
10:['south',[[947,663],[954,753],[957,804]],'Митте','Циммерштрассе','Кройцберг','Западной стороны достиг Кульбайк. Фехтер остался у стены со стороны Митте. Линия обозначает общее направление попытки.'],
11:['north',[[878,579],[848,510],[821,466]],'Шёнхольцер-штрассе, 7','Под Бернауэр-штрассе','Бернауэр-штрассе, 78/79','В сентябре 1962 года по этому маршруту прошли 29 человек. Расположение шахт дано по адресам, изгибы выработки не установлены.'],
12:['elsen',[[1096,731],[1020,810],[945,892],[905,931]],'Трептов','Эльзенштрассе','Угол Гейдельбергер-штрассе','Нойкёльн','У перекрёстка машина застряла в проломе. Последнюю часть пути Энгельс преодолел без машины. Показан участок у границы.'],
15:['north',[[553,764],[492,684],[439,657]],'Штрелицер-штрассе, 55','Под Бернауэр-штрассе','Бернауэр-штрассе, 97','Ход вёл из двора на востоке в подвал бывшей пекарни на западе. Нанесена примерная ось между участками, без точной привязки подземных работ.'],
22:['canal',[[13.46965,52.4606],[13.469,52.459]],'Подступы к каналу','Пограничная полоса','В районе садовых участков у Брицского канала пограничники открыли огонь. Ни Гаудиан, ни Геффрой западного берега не достигли. Показан район попытки.'],
23:['berlin',[[13.455,52.59],[13.258,52.435]],'Бланкенбург','Целендорф','Отмечены районы старта и падения. Источники не позволяют достоверно восстановить всю траекторию аэростата.'],
27:['bridge',[[830,281],[642,248],[410,226]],'Борнхольмер-штрассе','Мост Бёзебрюкке','Веддинг','В ночь на 10 ноября 1989 года люди прошли по мосту через железнодорожные пути в Веддинг.']}
function asset(k){return 'assets/'+k+(k===41||String(k).startsWith('panels')?'.png':'.jpg')}
let charts={},activeChart
function mountMap(el,key,ids,choose,selected=-1,routeId=-1,quiz=false){
const [west,south,east,north,W]=areas[key],H=Math.round(W*(north-south)/(east-west)/.608),project=([x,y])=>x>100?[x,y]:[(x-west)*W/(east-west),(north-y)*H/(north-south)]
let data=routes[routeId],path=data?data[1].map(project):[],pins=path.length?path:ids.map(i=>project(Array.isArray(i)?i:loc[i])),cx=W/2,cy=H/2,scale=1,overlay=0,step=-1,drag,timer
el.innerHTML=`<div class="geo"><div class="paper"><img draggable="false" alt="Картографическая основа Берлина" src="${asset(key)}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"></svg></div><div class="markers"></div><div class="bearing">↑ С</div><div class="scale"></div><div class="tools"><button aria-label="Уменьшить">−</button><button aria-label="Увеличить">+</button><button aria-label="Исходный вид">⟲</button></div></div><div class="layers">${['Стена','Оба ограждения','Граница','Без линий'].map((l,j)=>`<button class="small" data-l="${j}">${l}</button>`).join('')}</div><div class="mapnote"></div><div class="route"></div>`
let area=el.firstChild,paper=area.firstChild,svg=paper.lastChild,holder=area.querySelector('.markers')
let d=charts[key]??=lines.map(set=>set.map(line=>line.map(project)).filter(line=>line.some(([x,y])=>x>-50&&y>-50&&x<W+50&&y<H+50)).map(line=>'M'+line.map(v=>v.map(z=>z.toFixed(2)).join(',')).join('L')).join(''))
function layer(j){
overlay=j;el.querySelectorAll('[data-l]').forEach((b,k)=>{b.classList.toggle('sel',j===k);b.onclick=()=>layer(k)})
el.querySelector('.mapnote').innerHTML=['Красным обозначена внешняя стена в 1989 г. Разрывы соответствуют данным съёмки.','Красный — внешняя стена, синий — тыловая линия. Состояние на 1989 г.','Красным показана стена. Фиолетовым выделены отдельно нанесённые участки политической границы в 1989 г.','Современная топографическая основа.'][j]+' <a href="https://daten.berlin.de/datensaetze/verlauf-der-berliner-mauer-1989-wfs-3dcda64c" target="_blank" rel="noopener">Geoportal Berlin ↗</a>'
svg.innerHTML=(j===3?[]:j===2?[0,2]:j===1?[0,1]:[0]).map(i=>`<path d="${d[i]}" fill="none" stroke="${i===1?'#0058b5':i===2?'#5034b3':'#db241d'}" stroke-width="3" vector-effect="non-scaling-stroke"/>`).join('')+(path.length&&routeId!==23?`<polyline points="${path.join(' ')}" fill="none" stroke="#092b20" stroke-dasharray="6 4" stroke-width="4" vector-effect="non-scaling-stroke"/><polyline id="journey" points="${path.slice(0,step+1).join(' ')}" fill="none" stroke="#00664e" stroke-width="5" vector-effect="non-scaling-stroke"/>`:'')}
const buttons=pins.map((_,i)=>{let b=document.createElement('button');b.className='point';b.textContent=i+1;b.title=path.length?data[i+2]:quiz?'Точка '+(i+1):places[ids[i]];b.setAttribute('aria-label',b.title);holder.append(b);b.onclick=()=>{if(path.length)follow(i);else if(choose)choose(i)};return b})
function draw(){
let w=area.clientWidth,h=area.clientHeight,a=Math.min(w/W,h/H)*(key==='center'?.86:1)*scale
cx=Math.max(0,Math.min(W,cx));cy=Math.max(0,Math.min(H,cy));paper.style.cssText=`width:${W*a}px;height:${H*a}px;left:${w/2-cx*a}px;top:${h/2-cy*a}px`
let taken=[]
pins.forEach(([x,y],i)=>{let b=buttons[i],u=w/2+(x-cx)*a,v=h/2+(y-cy)*a,U=u,V=v
for(let k=1;k<100&&taken.some(([x0,y0])=>Math.hypot(x0-U,y0-V)<31);k++){U=u+15*Math.sqrt(k)*Math.cos(2.4*k);V=v+15*Math.sqrt(k)*Math.sin(2.4*k)}
taken.push([U,V]);b.classList.toggle('chosen',Array.isArray(selected)?selected.includes(i):i===selected)
b.style.cssText=`left:${U}px;top:${V}px;--len:${Math.hypot(U-u,V-v)}px;--angle:${Math.atan2(v-V,u-U)}rad`})
let m=(east-west)*67700/(W*a),bar=([10,20,50,100,200,500,1000,2000,5000,10000].filter(n=>n/m<100).pop()||5),label=area.querySelector('.scale');label.style.width=bar/m+'px';label.textContent=bar>=1000?bar/1000+' км':bar+' м'}
function reset(){
cx=W/2;cy=H/2;scale=1
if(Array.isArray(ids[0])&&key!=='berlin'){cx=pins.reduce((s,p)=>s+p[0],0)/pins.length;cy=pins.reduce((s,p)=>s+p[1],0)/pins.length;scale=key==='bridge'?2:key==='train'?1.8:2.55}
if(path.length&&routeId!==23){cx=pins.reduce((s,p)=>s+p[0],0)/pins.length;cy=pins.reduce((s,p)=>s+p[1],0)/pins.length;scale=routeId===27?1.6:routeId===9?2:routeId===12?2.6:3.4}
draw()}
function advance(){follow(step+1);if(step<path.length-1)timer=setTimeout(advance,1350)}
function follow(i){clearInterval(timer);selected=step=i;layer(overlay);draw();el.querySelectorAll('.route button').forEach((b,j)=>b.classList.toggle('sel',j===i))}
if(path.length){el.querySelector('.route').innerHTML=`<div class="row">${path.map((_,i)=>`<button class="small">${i+1}. ${data[i+2]}</button>`).join('')}</div><p>${data.at(-1)}</p>`;el.querySelectorAll('.route button').forEach((b,i)=>b.onclick=()=>follow(i));follow(0);timer=setInterval(()=>{advance()},1500)}
function zoom(r){scale=Math.min(10,Math.max(1,scale*r));draw()}
area.querySelectorAll('.tools button').forEach((b,i)=>b.onclick=()=>i===2?reset():zoom(i?1.45:1/1.45))
area.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX,e.clientY];area.setPointerCapture(e.pointerId)}
area.onpointermove=e=>{if(!drag)return;let a=paper.clientWidth/W;cx-=(e.clientX-drag[0])/a;cy-=(e.clientY-drag[1])/a;drag=[e.clientX,e.clientY];draw()}
area.onlostpointercapture=()=>drag=null
layer(overlay);reset();let ro=new ResizeObserver(draw);ro.observe(area)
activeChart=(i,connect=false)=>{
 selected=i;draw()
 if(Array.isArray(i)){
  let seq=i.map(n=>pins[n].join(',')).join(' ')
  let trace=()=>{svg.querySelector('.trace')?.remove();if(connect&&i.length>1)svg.insertAdjacentHTML('beforeend','<polyline class="trace" fill="none" stroke="#00634f" stroke-width="5" stroke-dasharray="9 4" vector-effect="non-scaling-stroke" points="'+seq+'"/>')}
  trace();el.querySelectorAll('[data-l]').forEach((b,k)=>b.onclick=()=>{layer(k);trace()})
 }
};stopScene=()=>{clearInterval(timer);ro.disconnect();activeChart=null;stopScene=()=>{}}
}
function atlas(i=0,k='center'){
page(`<div class="wrap"><div class="stamp">Историческая география</div><h2>Граница в Берлине</h2><div class="layout"><div class="visual"><div class="tabs"><button class="${k==='center'?'sel':''}" onclick="atlas(0,'center')">Центр</button><button class="${k==='berlin'?'sel':''}" onclick="atlas(0,'berlin')">Весь город</button><button class="${k==='sector'?'sel':''}" onclick="atlas(0,'sector')">Сектора</button></div><div id="citymap"></div><p class="muted">${k!=='sector'?'Перемещайте карту и меняйте масштаб. Уличная сеть показана по современной карте. Слой 1989 г. не воспроизводит расположение отдельных заграждений в начале 1960-х.':'Сектора оккупации Берлина в 1945–1990 гг.'}</p></div><div id="where"></div></div></div>`,1)
let ids=k==='center'?sites.filter(n=>[15,3,10,0,4,9,11,14,17,16,6,7,2,8].includes(n)):sites
function focus(j){let id=ids[j];document.querySelector('#where').innerHTML=`<h3 style="margin-top:0">${j+1}. ${places[id]}</h3><div class="options">${stories.map((s,l)=>s.p===id||s.path?.includes(id)?entry(l):'').join('')}</div><div class="maplist">${ids.map((n,l)=>`<button class="small ${l===j?'sel':''}">${l+1}. ${places[n]}</button>`).join('')}</div>`;document.querySelectorAll('.maplist button').forEach((b,l)=>b.onclick=()=>focus(l));activeChart?.(j)}
if(k==='sector'){document.querySelector('#citymap').innerHTML=photo(41);document.querySelector('#where').innerHTML='<h3>Статус Берлина после 1945 года</h3><p class="copy">Французский, британский и американский сектора образовали Западный Берлин. На карте видно, что западная часть города граничила как с советским сектором, так и с советской зоной оккупации Германии, позднее с ГДР.</p>'+entry(0)+entry(2);return}
mountMap(document.querySelector('#citymap'),k,ids,focus,i);focus(i)}
function map(ids,quiz){return '<div id="examMap"></div>'}
function episodeMap(i){
let s=stories[i],r=routes[i],key=r?r[0]:[1,5,12,13,21,22].includes(s.p)?'berlin':'center'
mountMap(document.querySelector('#citymap'),key,[s.p],null,0,i)}


