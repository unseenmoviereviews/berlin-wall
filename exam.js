const many=['multi','edit','film'],ordered=['photos','order','plan','path','chart'],grids=['matrix','pairs'],pinKinds=['spot','plan'],picKinds=['photos','pictures']
const testKey='berlin-exam-40-v1',storeExam=()=>{try{localStorage.setItem(testKey,JSON.stringify({ids,answers,qi,choice,locked,mode,previous}))}catch{}}
let answers=[],ids=[],qi=0,choice=[],locked=false,mode='',previous=null,slot=0,metric=0
try{let s=JSON.parse(localStorage.getItem(testKey));if(s&&!/[<>]/.test(JSON.stringify(s))&&s.ids.every(i=>bank[i])&&s.qi<=s.ids.length)({ids,answers,qi,choice,locked,mode,previous}=s)}catch{}
const task=()=>bank[ids[qi]],points=()=>answers.filter(a=>a.ok).length,score=()=>points()+' / '+ids.length
function examTitle(){return mode==='full'?'Итоговый тест':mode==='retry'?'Работа над ошибками':blocks[mode][1]}
function testIntro(){
let resume=ids.length>0,done=resume&&qi===ids.length
page(`<div class="wrap quiz exam">
<div class="stamp">Берлинская стена · 1945–1990</div><h2>Итоговый тест</h2>
<div class="examStart"><div><strong>40 заданий · 15 форматов</strong>
<p>Восстановите ход событий по фотографиям, отметьте маршруты побегов, изучите схему пограничной полосы и проверьте выводы по архивной записи.</p>
<div class="actions">${resume?btn(done?'Открыть результат':`Продолжить · ${num(qi+1)} / ${ids.length}`,done?'result()':'question()',true):''}${btn(resume?'Новый тест · 40 заданий':'Начать тест →',"launch('full')",!resume)}</div>
${resume?`<p class="muted">${examTitle()} · ${answers.length} из ${ids.length} проверено · ${points()} верно</p>`:''}</div>
<aside><div class="meta">Порядок работы</div><p>За полностью верное решение начисляется один балл. После проверки откроется пояснение. В конце можно скачать разбор и повторить задания с ошибками.</p><span class="muted">Прогресс сохраняется в этом браузере, если разрешено локальное хранилище. Для задания с видео доступен текст.</span></aside></div>
<h3>Тренировка по разделам</h3><div class="examBlocks">${blocks.map(([date,name,i],b)=>{
let k=timelineOrder.indexOf(i)
return `<button onclick="launch(${b})" style="--scene:url('${asset('panels'+Math.floor(k/6))}');--sx:${k%2*100}%;--sy:${Math.floor(k%6/2)*50}%"><span class="meta">${date} · 10 заданий</span><strong>${name} ↗</strong></button>`}).join('')}</div></div>`,3)}
function launch(m){
if(ids.length&&qi<ids.length&&(answers.length||choice.length)){
let d=document.createElement('dialog');d.className='replaceTest';d.innerHTML=`<h3>Начать новую попытку?</h3><p>Текущие ответы будут заменены.</p><div class="row"><button class="btn">Отмена</button><button class="btn primary">Начать заново</button></div>`
document.body.append(d);d.onclose=()=>d.remove();let [a,b]=d.querySelectorAll('button');a.onclick=()=>d.close();b.onclick=()=>{d.close();startTest(m)};d.showModal()
}else startTest(m)}
function startTest(m='full'){
if(m==='retry'){
 if(!previous)previous={ids,answers,mode}
 ids=ids.filter((_,i)=>!answers[i].ok)
}else{previous=null;ids=bank.map((_,i)=>i).filter(i=>m==='full'||Math.floor(i/10)===m)}
mode=m;answers=[];qi=0;resetChoice();question()}
function resetChoice(){choice=[];locked=false;metric=0;slot=0}
function promptFor(type,n){
return ({pairs:'Перетащите варианты к именам или выберите строку и нажмите на ответ. При повторном использовании варианта ответы поменяются местами.',matrix:'Оцените каждую строку.',edit:'Отметьте два ошибочных предложения.',order:'Нажимайте события по порядку. Можно перетащить их в ячейки или поменять местами.',photos:'Нажимайте снимки по порядку. Для увеличения используйте кнопку в углу.',pictures:'Выберите одну фотографию.',chart:'Выберите столбец с наибольшим значением. Диаграмма переключится на второй показатель. Для изменения ответа нажмите название показателя.',number:'Введите число. Допустимы запятая и точка.',map:'Выберите точку на карте или её номер.',spot:'Выберите метку на фотографии или её номер.',plan:'Укажите три метки по порядку.',path:`Выберите точки по порядку. Всего ${n}.`,multi:'Выберите два ответа.',film:'Посмотрите запись или прочтите изложение. Выберите два ответа.'})[type]||'Выберите один ответ.'}
function borderTask(type){
let scene=type==='spot'?'spotPhoto':'stripPlan'
let diagram=type==='spot'?`<img alt="Пограничная полоса в 1977 году" src="${asset(46)}">`:`<div class="borderEnd">Восточный Берлин</div>
<div class="planFence">Сигнальное ограждение</div>
<div class="planTower">Вышка</div>
<div class="planRoad">Патрульная дорога</div>
<div class="planSand">Контрольная полоса</div>
<div class="planWall">Наружная стена</div>
<div class="borderEnd westSide">Западный Берлин</div>`
let positions=type==='spot'?[[59,49],[33,81],[27,15],[69,61.5]]:[[78,37],[26,80],[65,21],[19,51]]
return `<div class="${scene}">${diagram}${positions.map(([x,y],i)=>`<button aria-label="Метка ${i+1}" class="hot" style="left:${x}%;top:${y}%" onclick="pick(${i})">${i+1}</button>`).join('')}</div>${type==='spot'?credit(46):'<p class="muted">Условная схема одного участка. Масштаб и ориентация по сторонам света не соблюдены.</p>'}`}
function question(){
let [type,q,items,right,ref]=task(),mapMode=['path','map'].includes(type),hot=pinKinds.includes(type),visual=hot||mapMode||type==='film',block=Math.floor(ids[qi]/10)
slot=Math.max(0,right.findIndex((_,i)=>choice[i]==null))
let side=!visual?'':mapMode?'<div id="examMap"></div><p class="muted">Современная карта. Линии ограждений показаны на 1989 год. Положение точек приблизительное.</p>':hot?borderTask(type):videoBox(ref)+`<details class="box"><summary>Краткое изложение на русском</summary><p>${stories[26].lead} ${stories[26].body}</p></details>`
page(`<div class="wrap quiz exam"><div class="between"><div class="stamp">Задание ${num(qi+1)} / ${ids.length}</div><button class="small" onclick="testIntro()">К разделам</button></div>
<progress max="${ids.length}" value="${qi+1}"></progress><div class="between"><span class="meta">${blocks[block][0]} · ${formats[type]}</span><span class="meta" id="points">Баллы · ${points()}</span></div>
<h2>${q}</h2><div class="${visual?'layout':''}">${visual?`<div>${side}</div>`:''}<div><p class="hint">${promptFor(type,right.length)}</p><div id="choices"></div><div id="feedback" aria-live="polite"></div></div></div></div>`,3)
if(mapMode)mountMap(document.querySelector('#examMap'),type==='path'?items[0]:ids[qi]===1?'berlin':'center',type==='path'?items[1]:items,pick,-1,-1,true)
paint()}
function label(t,i){
let [type,,items]=t
if(type==='map')return places[items[i]]
if(type==='path')return items[2][i]
if(picKinds.includes(type))return photos[items[i]][0]
if(type==='chart')return month(items[i])
if(type==='number')return i.toLocaleString('ru-RU',{maximumFractionDigits:8})+' '+items[1]
return grids.includes(type)?items[1][i]:items[i]}
function formatChoice(t,list){
let [type,,items]=t
return list.map((i,j)=>(grids.includes(type)?items[0][j]+' — ':type==='chart'?['Рейсы — ','Масса — '][j]:'')+label(t,i)).join(ordered.includes(type)&&type!=='chart'?' → ':' • ')}
function ready(){
let [type,,,right]=task()
return choice.length===right.length&&right.every((_,j)=>Number.isFinite(choice[j]))}
function pick(i){
if(locked)return
let [type,,,right]=task()
if(type==='chart'){choice[metric]=i;if(choice[1-metric]==null)metric=1-metric}
else if(type==='pairs')return assign(slot,i)
else if(ordered.includes(type)||many.includes(type)){
 if(choice.includes(i))choice=choice.filter(v=>v!==i)
 else if(Array.from(choice).some(v=>v==null))choice[Array.from(choice).findIndex(v=>v==null)]=i
 else if(choice.length<right.length)choice.push(i)
 else return
}else choice=[i]
paint()}
function assign(row,i){
if(locked)return
let type=task()[0],old=choice.indexOf(i)
if(type!=='matrix'&&old!==-1&&old!==row)choice[old]=choice[row]??null
choice[row]=i
slot=task()[3].findIndex((_,j)=>choice[j]==null);if(slot<0)slot=row
paint()}
function enterNumber(v){
if(locked)return
let s=v.trim().replace(',','.')
choice=/^\d{1,8}(\.\d{1,8})?$/.test(s)?[Number(s)]:[]
document.querySelector('#submitExam').disabled=!ready();storeExam()}
function plot(items){
let values=items.map(i=>metric?Math.round(airTons[i]*.90718474):flights[i])
return `<div class="row">${['Число рейсов','Масса, т'].map((m,j)=>`<button class="small ${metric===j?'sel':''}" onclick="metric=${j};paint()">${m}</button>`).join('')}</div><div class="chartScroll"><div class="examChart">${values.map((v,i)=>`<button onclick="pick(${i})" class="${choice[metric]===i?'marked':''}"><b>${v.toLocaleString('ru-RU')}</b><i style="height:${v/Math.max(...values)*70}%"></i><span>${month(items[i]).slice(0,3)}.</span></button>`).join('')}</div></div><div class="meta">1949 год · по данным Д. Харрингтона</div>
<div class="row chartAnswer">${['Рейсы','Масса'].map((m,j)=>`<button class="small" onclick="metric=${j};paint()">${m} · ${choice[j]!=null?label(task(),choice[j]):'…'}</button>`).join('')}</div>`}
function gridView(type,items){
let pair=type==='pairs'
return `<div class="${pair?'pairGrid':''}"><div>${items[0].map((row,r)=>`<div class="examRow ${pair&&slot===r?'focusRow':''} ${locked?task()[3][r]===choice[r]?'goodRow':'badRow':''}" data-drop="${r}">
${pair?`<button class="pairName" onclick="slot=${r};paint()"><b>${row}</b><span>${items[1][choice[r]]||'Выберите соответствие'}</span></button>`:`<b>${row}</b><div class="row">${items[1].map((v,i)=>`<button class="small ${choice[r]===i?'sel':''}" aria-pressed="${choice[r]===i}" onclick="assign(${r},${i})">${v}</button>`).join('')}</div>`}
</div>`).join('')}</div>${pair?`<div class="pairList">${items[1].map((v,i)=>`<button draggable="true" data-drag="${i}" class="option ${choice.includes(i)?'used':''}" onclick="pick(${i})">${choice.includes(i)?'✓':'⠿'} ${v}</button>`).join('')}</div>`:''}</div>`}
function answerView(t){
let [type,q,items,right]=t,visual=['path','map','spot','plan'].includes(type)
if(grids.includes(type))return gridView(type,items)
if(type==='chart')return plot(items)
if(type==='number')return `<div class="box numberTask"><p>${items[0]}</p><label><input inputmode="decimal" maxlength="17" aria-label="Числовой ответ" autocomplete="off" value="${choice[0]??''}" oninput="enterNumber(this.value)" onkeydown="if(event.key==='Enter')checkAnswer()"> ${items[1]}</label></div>`
let html=ordered.includes(type)?`<div class="seq">${right.map((_,j)=>`<button data-drop="${j}" ${choice[j]!=null?`draggable="true" data-drag="${choice[j]}" onclick="pick(${choice[j]})"`:'aria-disabled="true"'}><b>${j+1}</b>${choice[j]==null?'…':type==='order'?items[choice[j]]:'№ '+(choice[j]+1)}</button>`).join('')}</div>`:''
if(picKinds.includes(type))return html+`<div class="photoGrid">${items.map((id,i)=>`<div><button class="qPhoto ${choice.includes(i)?'marked':''}" onclick="pick(${i})" aria-pressed="${choice.includes(i)}"><img src="${asset(id)}" alt="Архивный снимок № ${i+1}"><span>№ ${i+1}</span>${choice.includes(i)?`<b>${type==='photos'?choice.indexOf(i)+1:'✓'}</b>`:''}</button><button class="small enlarge" aria-label="Увеличить снимок ${i+1}" onclick="zoomExam(${id})">⤢</button>${credit(id)}</div>`).join('')}</div>`
if(type==='edit')return html+`<div class="editText">${items.map((v,i)=>`<button aria-pressed="${choice.includes(i)}" onclick="pick(${i})">${v}</button>`).join(' ')}</div>`
return html+`<div class="${visual?'row examPins':'options'}">${(visual?[1,2,3,4]:items).map((v,i)=>`<button class="${visual?'small':'option'} ${choice.includes(i)?'sel':''}" ${type==='order'?`draggable="true" data-drag="${i}"`:''} aria-pressed="${choice.includes(i)}" onclick="pick(${i})">${visual?v:`<b>${choice.includes(i)?type==='order'?choice.indexOf(i)+1:'✓':type==='order'?'⠿':'○'}</b> ${v}`}</button>`).join('')}</div>`}
function zoomExam(id){
let d=document.createElement('dialog');d.innerHTML=`<button class="small" onclick="this.parentNode.close()">Закрыть ×</button><img src="${asset(id)}" alt="Архивный снимок">${credit(id)}`;document.body.append(d);d.onclose=()=>d.remove();d.showModal()}
function paint(){
let t=task(),[type,q,items,right,ref,why]=t
storeExam()
if(type==='path'||type==='map')activeChart?.(choice,type==='path'&&!items[3])
document.querySelectorAll('.hot').forEach((e,j)=>e.classList.toggle('sel',choice.includes(j)))
let panel=document.querySelector('#choices')
panel.innerHTML=answerView(t)+(locked?'':`<div class="actions"><button class="btn primary" id="submitExam" ${ready()?'':'disabled'} onclick="checkAnswer()">Проверить →</button><button class="small" onclick="resetChoice();paint()">Сбросить</button></div>`)
if(locked){
document.querySelectorAll('#choices button:not(.enlarge),#choices input').forEach(el=>el.disabled=true)
let a=answers[qi]
document.querySelector('#feedback').innerHTML=`<div class="box ${a.ok?'ok':'bad'}"><b>${a.ok?'Верно · +1':'Есть ошибка · 0'}</b><p>${why}</p>${a.ok?'':`<p>Правильный ответ — ${a.correct}</p>`}</div><div class="actions">${btn(qi===ids.length-1?'Результат →':'Далее →','nextQuestion()',true)}</div>`
}else{
document.querySelectorAll('[data-drag]').forEach(el=>el.ondragstart=e=>{e.dataTransfer.setData('text/plain',el.dataset.drag);e.dataTransfer.effectAllowed='move'})
document.querySelectorAll('[data-drop]').forEach(el=>{
el.ondragover=e=>{e.preventDefault();el.classList.add('dropHere')};el.ondragleave=()=>el.classList.remove('dropHere')
el.ondrop=e=>{e.preventDefault();el.classList.remove('dropHere');let v=e.dataTransfer.getData('text/plain');if(/^[0-9]$/.test(v)&&+v<right.length)assign(+el.dataset.drop,+v)}})
}}
function checkAnswer(){
if(locked||!ready())return
let t=task(),ok=t[3].every((v,i)=>many.includes(t[0])?choice.includes(v):choice[i]===v)
answers.push({ok,given:formatChoice(t,choice),correct:formatChoice(t,t[3])})
locked=true;document.querySelector('#points').textContent='Баллы · '+points();paint();document.querySelector('#feedback').scrollIntoView({block:'nearest'})}
function nextQuestion(){if(!locked)return;qi++;resetChoice();if(qi===ids.length)result();else question()}
function backToScore(){({ids,answers,mode}=previous);previous=null;qi=ids.length;resetChoice();result()}
function result(){
storeExam()
let errors=answers.length-points()
page(`<div class="wrap quiz exam"><div class="stamp">${examTitle()} · результат</div><h2>${score()} баллов · ${Math.round(100*points()/ids.length)} %</h2>
<div class="breakdown">${blocks.map((b,j)=>{let a=answers.filter((_,i)=>Math.floor(ids[i]/10)===j),n=a.filter(v=>v.ok).length;return a.length?`<div><b>${b[1]}</b><span>${n} / ${a.length}</span><progress max="${a.length}" value="${n}"></progress></div>`:''}).join('')}</div>
<div class="actions">${errors?btn('Повторить ошибки · '+errors,"startTest('retry')",true):''}${btn('Скачать разбор','downloadResult()',!errors)}${previous?btn('Первый результат','backToScore()'):''}${btn('К разделам','testIntro()')}</div>
<h3>Разбор заданий</h3>${answers.map((a,i)=>{let t=bank[ids[i]];return `<div class="box res ${a.ok?'ok':'bad'}"><strong>${i+1}. ${t[1]}</strong><p>${a.ok?'✓':'×'} Ваш ответ — ${a.given}</p>${a.ok?'':`<p>Верный ответ — ${a.correct}</p>`}<p class="muted">${t[5]}</p><button class="small" onclick="story(${t[4]})">К эпизоду →</button></div>`}).join('')}</div>`,3)}
function downloadResult(){
let a=document.createElement('a'),txt=['Берлинская стена · '+new Date().toLocaleString('ru'),examTitle(),'Баллы '+score(),...answers.map((v,i)=>{let t=bank[ids[i]];return [i+1+'. '+t[1],(v.ok?'✓ ':'× ')+v.given,'Верно — '+v.correct,t[5],stories[t[4]].title].join('\n')})].join('\n\n')
a.href=URL.createObjectURL(new Blob(['\ufeff'+txt],{type:'text/plain;charset=utf-8'}));a.download='Берлин — разбор теста.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
