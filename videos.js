const movieIds=["6Or45B7CGfY","2R8WoOE_jn0","lkYJ5A-jVw8","Asw9Najy7sU","iV1e8H2J2pE","LeC21GxlHco","4wf9D3f3ieE","Bo39LA3jX94","qdjc856hce8","CgcYAkLvdWI","EHN4VvRoWGI","EENAltnuEhA","s0gTnmrZ74Y","O8lMRgy8OO4","dgd4QoY0bnI","SoY0jj32vzU","jSwbcCx8rfQ","iXtJ53lNHmw","jlbAUFvh04k","-2CDodwx1Ao","WX00QkvK-mQ","k2Dy22O1Rvc","CwFD6q4-ar0","ghrLCT--XHU","Gxy3AHGIVY0","M3EO_8st0tM","5VoGmSTWdxw","2qDSky8x6Mk","ShO_KaGxOXo","_Gbq3Zdd2JE","FUkxR8P8rcw","IiOEAumyrRo","CCCbsztMAlk"]
const captions=[
'Кинохроника · Размещение союзных войск в Берлине в 1945 году',
'Кинохроника · Снабжение Западного Берлина по воздуху, 1948 год',
'Исторический обзор · Причины образования двух германских государств',
'Кинохроника · Советская бронетехника на улицах Восточного Берлина, июнь 1953 года',
'Кинохроника · Переговоры Кеннеди и Хрущёва в Вене',
'Кинохроника · События в Берлине в 1961 году',
'Телевизионный репортаж · Бернауэр-штрассе и побег Конрада Шумана',
'Архивная съёмка · Бернауэр-штрассе и церковь Примирения в 1961 году. На записи виден район событий. Сам прыжок Зикман не показан.',
'Архивная съёмка · Танки США и проверка автомобилей на Фридрихштрассе',
'Исторический обзор · Как Гарри Детерлинг вывел поезд в Западный Берлин',
'Архивная съёмка · Гибель Петера Фехтера. Внимание, в репортаже есть тяжёлые кадры с раненым человеком.',
'Репортаж · Тоннель № 29 и воспоминания участников',
'Краткий исторический обзор · Побег на бронетранспортёре',
'Запись выступления · Джон Кеннеди в Западном Берлине, 26 июня 1963 года',
'Телевизионный сюжет · Первое соглашение о пропусках',
'Современный рассказ о событиях · Строительство тоннеля № 57',
'Ретроспектива · Закрытые станции в разделённом Берлине',
'Телевизионный сюжет · Переговоры четырёх держав о Берлине',
'Компьютерная реконструкция · Пограничная система Берлина и внутригерманской границы',
'Документальный фильм · Протесты у Бранденбургских ворот в июне 1987 года',
'Фрагмент выступления · Рональд Рейган обращается к Михаилу Горбачёву',
'Интервью · Спрингстин и молодёжь ГДР в Восточном Берлине, 1988 год',
'Ретроспектива · Последняя попытка Криса Геффроя пересечь границу',
'Репортаж · Обстоятельства гибели Винфрида Фройденберга',
'Ретроспектива · Открытие венгерской границы в сентябре 1989 года',
'Запись демонстрации · Александерплац, 4 ноября 1989 года',
'Архивная съёмка · Пресс-конференция Гюнтера Шабовски',
'Архивная съёмка · Борнхольмер-штрассе и Зонненаллее в ночь открытия границы',
'Репортаж · Открытие прохода у Бранденбургских ворот',
'Любительская съёмка · Состояние стены в центре Берлина в июне 1990 года',
'Пресс-конференция · Роджер Уотерс о подготовке постановки на Потсдамской площади',
'Выпуск новостей · Объединение Германии, 3 октября 1990 года',
'Репортаж · История East Side Gallery']
function videoBox(i){
let id=movieIds[i],j=timelineOrder.indexOf(i)
return `<div class="screen"><button aria-label="Воспроизвести видео" style="--scene:url('${asset('panels'+Math.floor(j/6))}');--sx:${j%2*100}%;--sy:${Math.floor(j%6/2)*50}%" onclick="playFilm(this,${i})"><span>▶</span></button></div><div class="caption"><div class="meta">YouTube · ${channels[i]}</div><p>${captions[i]}</p><a href="https://www.youtube.com/watch?v=${id}" rel="noopener" target="_blank">Открыть на YouTube ↗</a></div>`}
function playFilm(btn,i){
if(location.protocol==='file:'){window.open('https://www.youtube.com/watch?v='+movieIds[i],'_blank','noopener');return}
let frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+movieIds[i]+'?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=ru';frame.title=captions[i];frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';btn.replaceWith(frame)}


const channels=["CHRONOS-MEDIA History", "British Pathé", "East Germany Investigated", "British Pathé", "PublicDomainFootage", "British Pathé", "footage berlin - rbb media", "footage berlin - rbb media", "footage berlin - rbb media", "rewboss", "footage berlin - rbb media", "euronews (in Italiano)", "Schulwissen2go", "BERLIN CHANNEL", "footage berlin - rbb media", "Hidden WTF", "Christopher Otto", "footage berlin - rbb media", "DW Deutsch", "Filme zum Mauerfall", "C-SPAN", "Dietmar Schultke - Publizist", "Kalenderblatt", "euronews (deutsch)", "Kalenderblatt", "BERLIN CHANNEL", "footage berlin - rbb media", "footage berlin - rbb media", "footage berlin - rbb media", "videohai02", "Cleveland Live Music ", "tagesschau", "DW News"]
