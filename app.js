'use strict';
(() => {
 const headline=document.getElementById('headline');
 headline.setAttribute('aria-label','на своей волне');
 let letterIndex=0;
 for(const part of [headline,headline.querySelector('.hero-line')]){
  for(const node of [...part.childNodes]){
   if(node.nodeType!==Node.TEXT_NODE)continue;
   const fragment=document.createDocumentFragment();
   for(const letter of node.textContent){
    if(/\s/.test(letter)){fragment.append(document.createTextNode(letter));continue;}
    const span=document.createElement('span');span.className='headline-letter';span.textContent=letter;
    span.setAttribute('aria-hidden','true');span.style.animationDelay=(letterIndex++*.12)+'s';fragment.append(span);
   }
   node.replaceWith(fragment);
  }
 }
 const tracks=[
  {id:'distant-knocks',title:'37 - Distant Knocks',file:'audio/distant-knocks.mp3',cover:'distant-knocks',trackNumber:37,word:'',tag:'makanna · TRACK 37 · ОПЕРА ВСЕЛЕННОЙ',description:'Звук далёких ударов в пространстве ночного коридора.',duration:308.573500},
  {id:'dva-derevyannyh-udara',title:'36 - Два деревянных удара',file:'audio/dva-derevyannyh-udara.mp3',cover:'dva-derevyannyh-udara',trackNumber:36,group:'experiments',word:'',tag:'makanna · TRACK 36 · ОПЕРА ВСЕЛЕННОЙ',description:'Два стука в дверь и ожидание встречи в тишине.',duration:223.613500},
  {id:'ya-tvoya-zarya',title:'35 - Я твоя заря — Тихий берег света',file:'audio/ya-tvoya-zarya.mp3',cover:'ya-tvoya-zarya',trackNumber:35,group:'experiments',word:'',tag:'makanna · TRACK 35 · ОПЕРА ВСЕЛЕННОЙ',description:'Рассвет над тихим берегом и свет, отражённый в воде.',duration:253.213500},
  {id:'svet-u-okna',title:'34 - Свет у окна',file:'audio/svet-u-okna.mp3',cover:'svet-u-okna',trackNumber:34,word:'',tag:'makanna · TRACK 34 · ОПЕРА ВСЕЛЕННОЙ',description:'Тёплый свет лампы и звёздное небо над городом. Композиция из проекта «Опера Вселенной».',duration:274.613500},
  {id:'ya-poranshe-ee5ab504',title:'33 - Я пораньше (Progressive Trip-Hop Remix)',file:'audio/ya-poranshe-ee5ab504.mp3',cover:'ya-poranshe',trackNumber:33,word:'',tag:'makanna · TRACK 33 · PROGRESSIVE TRIP-HOP REMIX',description:'Два стука перед рассветом. На пороге стоит Завтра, а за дверью ждёт пустой трамвай. Версия из «Оперы Вселенной».',duration:145.933500},
  {id:'ya-poranshe-e64a3d3d',title:'32 - Я пораньше (Progressive Trip-Hop Mix)',file:'audio/ya-poranshe-e64a3d3d.mp3',cover:'ya-poranshe',trackNumber:32,word:'',tag:'makanna · TRACK 32 · PROGRESSIVE TRIP-HOP',description:'Кофе на тёплой кухне, разные кроссовки у порога и город, который ещё спит. Версия из «Оперы Вселенной».',duration:151.573500},
  {id:'unfamiliar-window-progressive-mix',title:'31 - Незнакомое окно — Progressive Mix',file:'audio/unfamiliar-window-progressive-mix.mp3',cover:'unfamiliar-window-progressive-mix',trackNumber:31,word:'',tag:'makanna · TRACK 31 · PROGRESSIVE MIX',description:'Ночной двор, мокрая мостовая и тёплый свет в незнакомом окне. Композиция из проекта «Опера Вселенной».',duration:248.640000},
  {id:'december-enters-home',title:'30 - Декабрь входит в дом — Дар зимы (Winter Trance 108 BPM)',file:'audio/december-enters-home.mp3',cover:'december-enters-home',trackNumber:30,word:'',tag:'makanna · TRACK 30 · WINTER TRANCE · 108 BPM',description:'Зимний транс с атмосферой праздничного города и тёплого света в окнах.',duration:227.973500,sourceUrl:'https://suno.com/s/XtdKSfHopuKkmszt'},
  {id:'december-warm-lights',title:'29 - Декабрь (женский вокал)',file:'audio/december-warm-lights.mp3',cover:'december-warm-lights',trackNumber:29,word:'',tag:'makanna · TRACK 29 · WINTER TRANCE · 108 BPM',description:'Зимняя композиция о декабре, тёплом свете окон и вечернем Петербурге.',duration:247.013500},
  {id:'december-awaits',title:'28 - Декабрь (мужской вокал)',file:'audio/december-awaits.mp3',cover:'december-awaits',trackNumber:28,group:'experiments',word:'',tag:'makanna · TRACK 28 · WINTER TRANCE · 108 BPM',description:'Зимний транс с настроением ожидания декабря, светом окон и атмосферой вечернего города.',duration:244.213500},
  {id:'30-november-sister',title:'27 - С днём рождения, сестрёнка (30 ноября)',file:'audio/30-november-sister.mp3',cover:'30-november-sister',trackNumber:27,word:'',tag:'makanna · TRACK 27 · TRANCE · 110 BPM',description:'Поздравление сестрёнке на русском языке. Вечерний Петербург, снег над Невой и тёплые слова в ритме транса.',duration:338.413500},
  {id:'happy-birthday-sister',title:'26 - Happy Birthday, Sister!',file:'audio/happy-birthday-sister.mp3',cover:'happy-birthday-sister',trackNumber:26,word:'',tag:'makanna · TRACK 26',description:'Поздравление сестре на английском языке. За окном снежный Петербург, а дома горят свечи на праздничном торте.',duration:297.773500},
  {id:'long-winter-remix',title:'25 - Эта долгая зима (Зимний вечер) — Vocal Trance Remix · 108 BPM',file:'audio/long-winter-remix-108.mp3',cover:'long-winter-remix',trackNumber:25,word:'',tag:'makanna · TRACK 25 · VOCAL TRANCE · 108 BPM',description:'Ритмичный ремикс «Зимнего вечера» из альбома «Опера Вселенной»: атмосферные синтезаторы, глубокий бас и мужской вокал.',duration:294.49},
  {id:'01-winter-evening-light',title:'24 - COVER По мотивам — «Зимний вечер» Vocal Trance 13 — ОПЕРА ВСЕЛЕННОЙ ЛАЙТ',file:'audio/01-winter-evening-light.mp3',cover:'01-winter-evening-light',trackNumber:24,group:'experiments',word:'',tag:'makanna · TRACK 24 · VOCAL TRANCE',description:'Лёгкая версия песни «Зимний вечер» — зимняя атмосфера и мелодия в новом звучании.',duration:389.61},
  {id:'23-side-window',title:'23 - side Window 1 Thank You, Universe',file:'audio/23-side-window-thank-you-universe.mp3',cover:'23-side-window',trackNumber:23,word:'',tag:'makanna · TRACK 23',description:'Композиция из проекта «Опера Вселенной» — музыкальное размышление о благодарности.',duration:339.85},
  {id:'21-the-mark-remains',title:'21 - The Mark Remains My ideas',file:'audio/21-the-mark-remains.mp3',cover:'21-the-mark-remains',trackNumber:21,word:'',tag:'makanna · TRACK 21',description:'Музыкальная история о следе, который остаётся с нами.',duration:217.61},
  {id:'20-quiet-gratitude',title:'20 - Тихая благодарность медляк',file:'audio/20-quiet-gratitude.mp3',cover:'20-quiet-gratitude',trackNumber:20,word:'',tag:'makanna · TRACK 20',description:'Тихая мелодия благодарности для спокойного вечера и неспешного танца.',duration:219.17},
  {"id":"winter-evening-vocal-trance","title":"Зимний вечер (Vocal Trance)","file":"audio/winter-evening-vocal-trance.mp3","cover":"winter-evening-vocal-trance","word":"Зимний вечер.","tag":"VOCAL TRANCE · ELECTRONIC","description":"Вокальный транс с зимним настроением и мелодичным электронным звучанием.","duration":387.21},
  {"id":"servants-of-earth","title":"Слуги Земли","file":"audio/servants-of-earth.mp3","cover":"servants-of-earth","word":"Слуги Земли","tag":"makanna · ORIGINAL SOUND","description":"Композиция из проекта «Опера Вселенной», посвящённая Земле и природе.","duration":356.37},
  {"id":"this-quiet-hour-deep-slap-house-mix","title":"This Quiet Hour (Deep Slap House Mix)","file":"audio/this-quiet-hour-deep-slap-house-mix.mp3","cover":"this-quiet-hour-deep-slap-house-mix","word":"Quiet hour.","tag":"DEEP SLAP HOUSE · VOCAL","description":"Новая глубокая slap house-версия тихого часа: упругий бас, ночной ритм и вокальная атмосфера.","duration":266.48},
  {"id": "measured-groove", "title": "Measured Groove", "file": "audio/measured-groove.mp3", "cover": "measured-groove", "word": "Groove.", "tag": "MINIMAL GROOVE · ELECTRONIC", "description":"Ровный электронный грув для движения в собственном темпе.", "duration": 227.24},
  {"id":"silent-house-trance","title":"Тихий Дом — Trance of the Instruments (Trance RU)","file":"audio/silent-house-trance.mp3","cover":"silent-house-trance","word":"Сирени.","tag":"PROGRESSIVE TRANCE · DARK R&B · DUET","description":"Тёмный утренний дуэт: тишина дома, сирень и свет после ночи.","duration":343.76},
  {"id": "wake-thanks-violin", "title": "I Wake Up and Give Thanks++Скрипка припев", "file": "audio/wake-thanks-violin.mp3", "cover": "wake-thanks-violin", "word": "Thanks.", "tag": "CINEMATIC ELECTRONIC · VIOLIN", "description":"Светлая электронная композиция с ведущей скрипкой в припеве.", "duration": 333.6},
  {"id": "wake-thanks-ru-1", "title": "I Wake Up Я просыпаюсь и Благодарю 1", "file": "audio/wake-thanks-ru-1.mp3", "cover": "wake-thanks-ru-1", "word": "Благодарю.", "tag": "AMBIENT POP · GRATITUDE", "description":"Мягкая песня благодарности о новом утре и внутреннем свете.", "duration": 289.6},
  {"id": "own-wave-trance-v9", "title": "На своей волне (Melodic Trance • 76 BPM • 5-Minute Edit • v9)", "file": "audio/own-wave-trance-v9.mp3", "cover": "own-wave-trance-v9", "word": "Волна.", "tag": "MELODIC TRANCE · 76 BPM", "description":"Неспешный мелодичный trance-поток: пространство, дыхание и волна.", "duration": 314},
  {"id":"quiet-hour","title":"Благодарю за этот тихий час","file":"audio/quiet-hour.mp3","cover":"quiet-hour","word":"Тихий час.","tag":"ATMOSPHERIC ELECTRONIC · SOFT VOCAL","description":"Тёплая пауза среди дня — музыка благодарности и домашнего покоя.","duration":233.84},

  {id:'pulse',title:'Пульс Вакума (Vocal)',file:'audio/pulse.mp3',cover:'pulse',word:'Пульс.',tag:'VOCAL · SOUND EXPLORATIONS',description:'Вокальная электронная композиция о внутреннем импульсе и движении.',duration:217.88},
  {id:'chrono',title:'Chrono Loop Anomaly',file:'audio/chrono.mp3',cover:'chrono',word:'Chrono.',tag:'MINIMAL ELECTRONIC · SOUND EXPLORATIONS',description:'Короткая звуковая аномалия: петля времени, ритм и цифровое эхо.',duration:123.04}
 ];
 function trackGroup(t){return t&&t.group==='experiments'?'experiments':'main';}
function groupIndexes(index){const g=trackGroup(tracks[index]);const out=[];tracks.forEach((t,i)=>{if(trackGroup(t)===g)out.push(i)});return out;}
function stepInGroup(index,dir,wrap){const idx=shuffleOrder||groupIndexes(index);const pos=idx.indexOf(index);if(pos<0)return index;if(!wrap&&pos===idx.length-1)return -1;return idx[(pos+dir+idx.length)%idx.length];}
let queueGroup='';
let shuffleOrder=null;
function shuffledIndexes(){
  const order=tracks.map((_,index)=>index);
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return order;
}
function renderQueue(){
  const g=shuffleOrder||trackGroup(tracks[current]);
  if(g===queueGroup)return;
  queueGroup=g;
  const host=$('queue-tracks');
  if(!host)return;
  host.replaceChildren();
  let n=0;
  (shuffleOrder||groupIndexes(current)).forEach(index=>{
    const t=tracks[index];
    n++;
    const q=document.createElement('button');
    q.className='queue-track';
    q.dataset.play=t.id;
    q.innerHTML='<span>'+String(n).padStart(2,'0')+'</span><span></span>'+icon('play');
    q.children[1].textContent=t.title;
    host.append(q);
  });
}
const coverImages={
  'distant-knocks':'assets/covers/distant-knocks.webp',
  'dva-derevyannyh-udara':'assets/covers/dva-derevyannyh-udara.webp',
  'ya-tvoya-zarya':'assets/covers/ya-tvoya-zarya.webp',
  'svet-u-okna':'assets/covers/svet-u-okna.webp',
  'ya-poranshe-ee5ab504':'assets/covers/ya-poranshe-remix-wide.webp',
  'ya-poranshe-e64a3d3d':'assets/covers/ya-poranshe.webp',
  'unfamiliar-window-progressive-mix':'assets/covers/unfamiliar-window-progressive-mix.webp',
  'december-enters-home':'assets/covers/december-enters-home-wide.webp',
  'december-warm-lights':'assets/covers/december-awaits.webp',
  'december-awaits':'assets/covers/december-warm-lights.webp',
  '30-november-sister':'assets/covers/30-november-sister.webp',
  'happy-birthday-sister':'assets/covers/happy-birthday-sister.webp',
  'long-winter-remix':'assets/covers/long-winter-remix.webp',
  '01-winter-evening-light':'assets/covers/24-winter-evening-light.webp',
  '23-side-window':'assets/covers/brand-23-side-window.svg',
  '21-the-mark-remains':'assets/covers/brand-21-the-mark-remains.svg',
  '20-quiet-gratitude':'assets/covers/brand-20-quiet-gratitude.svg',
  'winter-evening-vocal-trance':'assets/covers/brand-winter-evening-vocal-trance.svg','servants-of-earth':'assets/covers/brand-servants-of-earth.svg','this-quiet-hour-deep-slap-house-mix':'assets/covers/quiet-hour-wide.webp','measured-groove':'assets/covers/brand-measured-groove.svg','silent-house-trance':'assets/covers/silent-house-trance.jpg','wake-thanks-violin':'assets/covers/brand-wake-thanks-violin.svg','wake-thanks-ru-1':'assets/covers/wake-thanks-pencil-wide.webp','own-wave-trance-v9':'assets/covers/own-wave-trance-v10.webp','quiet-hour':'assets/covers/quiet-hour-v2.webp',pulse:'assets/aurora-coast-mobile.webp',chrono:'assets/landscape-kamchatka-stars-v3.webp'
 };
 const sessionArtwork={ '23-side-window':'assets/covers/brand-23-side-window.svg', '21-the-mark-remains':'assets/covers/brand-21-the-mark-remains.svg', '20-quiet-gratitude':'assets/covers/brand-20-quiet-gratitude.svg', 'long-winter-remix':'assets/covers/media-session/long-winter-remix.webp', '01-winter-evening-light':'assets/covers/media-session/24-winter-evening-light.webp', 'winter-evening-vocal-trance':'assets/covers/brand-winter-evening-vocal-trance.svg','servants-of-earth':'assets/covers/brand-servants-of-earth.svg','this-quiet-hour-deep-slap-house-mix':'assets/covers/media-session/this-quiet-hour-deep-slap-house-mix.webp','measured-groove':'assets/covers/brand-measured-groove.svg','silent-house-trance':'assets/covers/media-session/silent-house-trance.webp','wake-thanks-violin':'assets/covers/brand-wake-thanks-violin.svg','wake-thanks-ru-1':'assets/covers/media-session/wake-thanks-ru-1.webp','own-wave-trance-v9':'assets/covers/media-session/own-wave-trance-v9.webp','quiet-hour':'assets/covers/media-session/quiet-hour.webp',pulse:'assets/covers/media-session/explorations.webp',chrono:'assets/covers/media-session/explorations.webp' };
 const $=id=>document.getElementById(id),audio=$('audio'),list=$('tracks'),toggle=$('toggle'),seek=$('seek'),queue=$('queue-panel');
 let current=0,requestId=0,buffering=false,failed=false,sunoActive=false,activeLikedPlayer=null;
 let playbackState='idle',playIntent=false,recoveryAttempts=0,recoveryTimer=0,pendingSeek=null,repeatMode='all';
 const format=n=>Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'—:—';
 const icon=name=>'<svg aria-hidden="true"><use href="#i-'+name+'"/></svg>';
 // A native audio resource spans each mobile queue. Track boundaries require no JS.
 const chaptersById = new Map();
 const touchPlayer = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
 if (touchPlayer && audio.canPlayType('audio/mp4')) {
  for (const [group, queue] of Object.entries(window.mobileQueues || {})) {
   const members = tracks.filter(track => trackGroup(track) === group);
   if (members.length !== queue.chapters.length ||
       !members.every((track, i) => track.id === queue.chapters[i].id)) continue;
   queue.chapters.forEach((chapter, i) => chaptersById.set(chapter.id, {
    queue, start: chapter.start, end: queue.chapters[i + 1]?.start ?? queue.duration
   }));
  }
 }
 function chapterFor(index) { return shuffleOrder?undefined:chaptersById.get(tracks[index].id); }
 function fileFor(index) { return chapterFor(index)?.queue.file || tracks[index].file; }
 function elapsedInTrack() { return Math.max(0, audio.currentTime - (chapterFor(current)?.start || 0)); }
 function trackDuration() {
  const chapter = chapterFor(current);
  if (chapter) return chapter.end - chapter.start;
  return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : tracks[current].duration;
 }
 function seekTrack(seconds) {
  audio.currentTime = (chapterFor(current)?.start || 0) + Math.min(trackDuration(),Math.max(0,seconds));
 }
 function syncChapter() {
  const chapter = chapterFor(current);
  if (!chapter || !audio.readyState || pendingSeek || audio.seeking ||
      audio.currentSrc !== new URL(chapter.queue.file,document.baseURI).href) return;
  if (audio.currentTime >= chapter.start && audio.currentTime < chapter.end) return;
  const next = chapter.queue.chapters.findLast(entry => entry.start <= audio.currentTime);
  if (next && next.id !== tracks[current].id) {
   current = tracks.findIndex(track => track.id === next.id);
   updateMedia();
   update();
  }
 }
 const cards=new Map();
 let pendingBackgroundTrack=null;
 function message(text,retry=false,next=false){$('status-text').textContent=text;$('status').hidden=!text;$('retry').hidden=!retry;$('error-next').hidden=!next;if(text)showPlayer();}
 function clearRecovery(){clearTimeout(recoveryTimer);recoveryTimer=0;}
 function mediaErrorText(error){if(error?.name==='NotAllowedError')return 'Автозапуск запрещён браузером. Нажмите «Воспроизвести».';const code=audio.error?.code;if(code===2)return 'Передача MP3 прервалась. Можно повторить или перейти дальше.';if(code===3)return 'Не удалось декодировать MP3. Можно повторить или перейти дальше.';if(code===4||error?.name==='NotSupportedError')return 'Не удалось открыть MP3. Файл недоступен или формат не поддерживается. Можно повторить или перейти дальше.';if(error?.name==='TimeoutError')return 'Трек не загрузился вовремя. Можно повторить или перейти дальше.';return 'Не удалось включить трек. Проверьте соединение или перейдите дальше.';}
 function failPlayback(text){clearRecovery();playIntent=false;failed=true;playbackState='error';audio.pause();window.AnnaAtmosphere?.setAudioPlaying(false);setBuffer(false);message(text,true,true);update();}
 function armRecovery(token){
  if(recoveryTimer||!playIntent||audio.paused||audio.ended)return;
  const observedTime=audio.currentTime;
  recoveryTimer=setTimeout(()=>{
   recoveryTimer=0;
   if(token!==requestId||!playIntent||audio.paused||audio.ended)return;
   if(audio.seeking||audio.currentTime>observedTime+0.05){
    if(audio.seeking||audio.readyState<audio.HAVE_FUTURE_DATA)armRecovery(token);
    return;
   }
   if(recoveryAttempts){
    failPlayback('Связь с треком потеряна после одной попытки восстановления. Можно повторить или перейти дальше.');
    return;
   }
   recoveryAttempts++;
   const retryToken=++requestId;
   playbackState='recovering';
   pendingSeek={token:retryToken,position:audio.currentTime};
   message('Связь прервалась. Восстанавливаем воспроизведение…');
   setBuffer(true);
   update();
   audio.load();
   const retry=audio.play();
   armRecovery(retryToken);
   retry.catch(error=>{
    if(retryToken!==requestId||!playIntent)return;
    if(error.name==='NotAllowedError'){
     clearRecovery();playIntent=false;playbackState='blocked';
     setBuffer(false);message(mediaErrorText(error),true,true);update();
    }else failPlayback(mediaErrorText(error));
   });
  },10000);
 }
 function setRepeatMode(mode){repeatMode=mode;audio.loop=Boolean(chapterFor(current))&&mode==='all';$('repeat').setAttribute('aria-pressed',String(mode==='all'));$('repeat').setAttribute('aria-label',mode==='all'?'Выключить повтор плейлиста':'Включить повтор плейлиста');$('repeat').title=mode==='all'?'Повтор плейлиста включён':'Повтор плейлиста выключен';}
 function setBuffer(value){buffering=value;document.querySelector('.player').classList.toggle('is-buffering',value);toggle.setAttribute('aria-busy',String(value));}
 function shareUrl(trackId){
  const url=new URL(location.pathname,location.origin);
  if(trackId)url.searchParams.set('track',trackId);
  return url.href;
 }
 async function share(title,url){
  if(navigator.share){try{await navigator.share({title,url});return;}catch(error){if(error.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(url);announceShare('Ссылка скопирована');}
  catch{announceShare('Скопируйте ссылку вручную');window.prompt('Скопируйте ссылку',url);}
 }
 function announceShare(text){
  const toast=$('share-toast'),note=$('share-status');
  if(note)note.textContent=text;
  if(toast){toast.textContent=text;toast.classList.add('is-visible');}
  clearTimeout(announceShare.timer);
  announceShare.timer=setTimeout(()=>{if(note)note.textContent='';if(toast)toast.classList.remove('is-visible');},3000);
 } $('share-site').addEventListener('click',()=>share('makanna Music Studio',shareUrl()));
 const radioMount=$('vk-radio-mount'),radioButton=$('vk-radio-toggle');
 function closeVkRadio(){radioMount.replaceChildren();radioMount.hidden=true;radioButton.setAttribute('aria-expanded','false');radioButton.textContent='Открыть радио VK';$('vk-radio-status').textContent='';}
 radioButton.addEventListener('click',()=>{
  if(!radioMount.hidden){closeVkRadio();return;}
  stopLikedPlayer();pauseLocalForSuno();
  radioMount.hidden=false;radioButton.setAttribute('aria-expanded','true');radioButton.textContent='Закрыть радио VK';
  const frame=document.createElement('iframe');frame.title='Радио makanna ВКонтакте';frame.loading='lazy';frame.allow='autoplay; encrypted-media';
  frame.srcdoc='<!doctype html><html lang="ru"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:transparent}</style></head><body><div id="vk_playlist_6028933_4"></div><script src="https://vk.ru/js/api/openapi.js"><\/script><script>try{VK.Widgets.Playlist("vk_playlist_6028933_4",6028933,4,"",{})}catch(e){document.body.textContent="Не удалось открыть радио VK"}<\/script></body></html>';
  radioMount.append(frame);
 });
 function render(){
  list.replaceChildren();$('experiments-tracks').replaceChildren();$('queue-tracks').replaceChildren();
  tracks.forEach((t,i)=>{
   const card=document.createElement('article');card.className='track reveal';card.dataset.id=t.id;
   const cover=document.createElement('div');cover.className='cover '+t.cover;
   cover.innerHTML='<span class="cover-number" aria-hidden="true">'+String(t.trackNumber||i+1).padStart(2,'0')+'</span><span class="cover-note" aria-hidden="true">makanna / ORIGINAL SOUND</span>'+(['december-enters-home','unfamiliar-window-progressive-mix'].includes(t.id)?'<span class="cover-orbit" aria-hidden="true"></span>':'');
   const artwork=document.createElement('img');artwork.className='cover-art';artwork.alt='';artwork.setAttribute('aria-hidden','true');artwork.width=1200;artwork.height=686;artwork.loading='lazy';artwork.decoding='async';artwork.fetchPriority='low';artwork.src=coverImages[t.id]||'assets/aurora-coast-mobile.webp';cover.prepend(artwork);const view=document.createElement('button');view.type='button';view.className='cover-view';view.setAttribute('aria-label','Открыть обложку: '+t.title);view.addEventListener('click',()=>openCover(t.id==='svet-u-okna'?'assets/covers/svet-u-okna.webp':t.id==='ya-poranshe-ee5ab504'?'assets/covers/ya-poranshe-remix.webp':artwork.src,t.title));cover.append(view);
   const word=document.createElement('span');word.className='cover-word';word.textContent=t.word;word.setAttribute('aria-hidden','true');cover.append(word);
   const playingLabel=document.createElement('span');
   playingLabel.className='track-playing-label';
   playingLabel.setAttribute('aria-hidden','true');
   playingLabel.textContent='Сейчас играет';
   const play=document.createElement('button');play.className='cover-play';play.dataset.play=t.id;cover.append(play);
   const info=document.createElement('div');info.className='track-info';
   const names=document.createElement('div'),tag=document.createElement('p'),title=document.createElement('h3'),description=document.createElement('p'),artist=document.createElement('p');
   tag.className='eyebrow';tag.textContent=t.tag;title.textContent=t.title;description.className='track-description';description.textContent=t.description;artist.className='track-artist';artist.textContent='makanna';
   const eq=document.createElement('span');eq.className='track-equalizer';eq.setAttribute('aria-hidden','true');eq.innerHTML='<i></i><i></i><i></i>';eq.hidden=true;artist.append(eq);names.append(tag,title,playingLabel,description,artist);
   const tail=document.createElement('div');tail.className='track-tail';const duration=document.createElement('span');duration.className='track-duration';duration.textContent=format(t.duration)+' / MP3';
   const download=document.createElement('a');download.className='download';download.href=t.file;download.download=t.title+'.mp3';download.setAttribute('aria-label','Скачать '+t.title+' в MP3');download.title='Скачать MP3';download.innerHTML=icon('down');const shareButton=document.createElement('button');shareButton.type='button';shareButton.className='share-track';shareButton.textContent='Поделиться';shareButton.setAttribute('aria-label','Поделиться: '+t.title);shareButton.addEventListener('click',()=>share(t.title,shareUrl(t.id)));tail.append(duration,download,shareButton);if(t.sourceUrl){const sourceLink=document.createElement('a');sourceLink.href=t.sourceUrl;sourceLink.target='_blank';sourceLink.rel='noopener noreferrer';sourceLink.className='share-track';sourceLink.textContent='Слушать в Suno';sourceLink.setAttribute('aria-label','Открыть '+t.title+' в Suno');tail.append(sourceLink);}
   info.append(names,tail);card.append(cover,info);(t.group==='experiments'?$('experiments-tracks'):list).append(card);cards.set(t.id,{card,play,eq});
  });
  $('collection-count').textContent=$('track-count').textContent=$('nav-count').textContent=String(list.childElementCount).padStart(2,'0');$('experiments-count').textContent=String($('experiments-tracks').childElementCount).padStart(2,'0');
  window.AnnaAtmosphere?.observe();
 }
 function update(){
  renderQueue();
  const playing=playbackState==='playing',pending=playIntent&&!playing,t=tracks[current];
  document.body.classList.toggle('is-playing',playing);
  toggle.innerHTML=icon(playing||pending?'pause':'play');toggle.setAttribute('aria-label',playing||pending?'Пауза':'Воспроизвести');
  $('now-title').textContent=t.title;$('now-label').textContent=playing?'СЕЙЧАС ИГРАЕТ':failed?'ОШИБКА ВОСПРОИЗВЕДЕНИЯ':pending?'ЗАГРУЗКА ТРЕКА':'ВЫБРАННЫЙ ТРЕК';
  $('player-cover').className='mini-cover '+t.cover;
  $('player-cover').style.backgroundImage=coverImages[t.id]?'url("'+coverImages[t.id]+'")':'';
  $('object-state').textContent=playing?'ВЫ НА СВОЕЙ ВОЛНЕ':pending?'ТРЕК ЗАГРУЖАЕТСЯ':'ВАША ВОЛНА ЖДЁТ';
  document.querySelector('.sound-button').setAttribute('aria-label',playing||pending?'Пауза: '+t.title:'Слушать песни в случайном порядке');
  document.querySelector('.core-play-icon').innerHTML=icon(playing||pending?'pause':'play');
  document.querySelector('.core-play-label').textContent=playing||pending?'Пауза':'Слушать';
  for(const track of tracks){const c=cards.get(track.id),active=track===t;c.card.classList.toggle('active',active);c.play.innerHTML=icon(active&&(playing||pending)?'pause':'play');c.play.setAttribute('aria-label',(active&&(playing||pending)?'Пауза: ':'Слушать: ')+track.title);c.eq.hidden=!active;}
  document.querySelectorAll('.queue-track').forEach(q=>{q.classList.toggle('active',q.dataset.play===t.id);q.setAttribute('aria-label',(q.dataset.play===t.id&&(playing||pending)?'Пауза: ':'Слушать: ')+tracks.find(x=>x.id===q.dataset.play).title);});
  if('mediaSession'in navigator){
   if(playing)navigator.mediaSession.playbackState='playing';
   else if(!playIntent)navigator.mediaSession.playbackState=
    playbackState==='idle'||playbackState==='ended'||sunoActive?'none':'paused';
  }
 }
 function pauseLocalForSuno(){sunoActive=true;playIntent=false;requestId++;clearRecovery();playbackState='paused';audio.pause();setBuffer(false);message('Локальный MP3 приостановлен перед открытием внешнего плеера.');update();}
 function stopLikedPlayer(){
  if(!activeLikedPlayer)return;
  activeLikedPlayer.frame.remove();
  activeLikedPlayer.card.classList.remove('is-active');
  activeLikedPlayer.button.textContent='Слушать в Suno';
  activeLikedPlayer.button.setAttribute('aria-pressed','false');
  activeLikedPlayer=null;
 }
 function updateTime(){
  syncChapter();
  const duration=trackDuration(),elapsed=elapsedInTrack();
  $('elapsed').textContent=format(elapsed);$('duration').textContent=format(duration);
  if(chapterFor(current)&&audio.readyState&&navigator.mediaSession?.setPositionState){
   navigator.mediaSession.setPositionState({duration,position:Math.min(duration,elapsed),playbackRate:audio.playbackRate});
  }
  seek.disabled=!Number.isFinite(audio.duration)||audio.duration<=0;
  seek.value=String(duration?Math.round(elapsed/duration*1000):0);
  seek.style.setProperty('--fill',(+seek.value/10)+'%');seek.setAttribute('aria-valuetext',format(elapsed)+' из '+format(duration));
 }
 function updateMedia(){
  audio.dataset.trackId=tracks[current].id;
  if(!('mediaSession'in navigator)||!('MediaMetadata'in window))return;
  const image=sessionArtwork[tracks[current].id]||'assets/covers/media-session/explorations.webp';navigator.mediaSession.metadata=new MediaMetadata({title:tracks[current].title,artist:'makanna',album:'makanna Originals',artwork:[{src:new URL(image,location.href).href,sizes:image.endsWith('.svg')?'1200x686':'512x512',type:image.endsWith('.svg')?'image/svg+xml':'image/webp'}]});
 }
 async function playTrack(index,{automatic=false}={}){
  if(index<0||index>=tracks.length)return;
  pendingBackgroundTrack=null;
  stopLikedPlayer();closeVkRadio();clearRecovery();
  const id=++requestId;failed=false;sunoActive=false;playIntent=true;recoveryAttempts=0;pendingSeek=null;playbackState='loading';message('');setBuffer(true);
  const src=new URL(fileFor(index),document.baseURI).href;
  const changedSource=audio.src!==src;
  const changedTrack=current!==index;
  current=index;
  const chapter=chapterFor(index);
  audio.loop=Boolean(chapter)&&repeatMode==='all';
  if(changedSource)audio.src=src;
  else if(audio.error)audio.load();
  if(chapter&&(changedTrack||changedSource||audio.ended)){
   if(!audio.readyState)pendingSeek={token:id,position:chapter.start};
   audio.currentTime=chapter.start;
  }
  updateTime();
  updateMedia();
  update();
  try{
   let route=window.AnnaAtmosphere?.connectAudio(audio);
   if(route?.then)route=await route;
   if(id!==requestId)return;
   if(route?.mode==='blocked'){
    playIntent=false;playbackState='blocked';setBuffer(false);
    window.AnnaAtmosphere?.setAudioPlaying(false);
    message('Аудиосистема прервала звук. Нажмите «Воспроизвести», чтобы продолжить.',true,true);
    update();
    return;
   }
   const started=audio.play();
   armRecovery(id);
   await started;
   if(id!==requestId)return;
   if(!audio.paused&&audio.readyState>=audio.HAVE_CURRENT_DATA){
    clearRecovery();playbackState='playing';setBuffer(false);message('');
   }
  }catch(error){
   if(id!==requestId)return;
   if(error.name==='NotAllowedError'){
    if(automatic&&document.hidden)pendingBackgroundTrack=index;
    clearRecovery();playIntent=false;playbackState='blocked';setBuffer(false);
    window.AnnaAtmosphere?.setAudioPlaying(false);
    message(mediaErrorText(error),true,true);
   }else failPlayback(mediaErrorText(error));
  }
  update();
 }
 function pausePlayback(){pendingBackgroundTrack=null;requestId++;playIntent=false;clearRecovery();audio.pause();setBuffer(false);if(playbackState!=='error')playbackState='paused';message('');update();}
 function setupClip(openId,dialogId,clipId,small,large){
  const clip=document.getElementById(clipId),dialog=document.getElementById(dialogId),open=document.getElementById(openId);
  if(!clip||!dialog||!open)return null;
  const hd=dialog.querySelector('.video-hd');
  function setSource(src,time,play){clip.src=src;clip.load();clip.addEventListener('loadedmetadata',()=>{if(Number.isFinite(time)&&time>0)clip.currentTime=Math.min(time,clip.duration||time);if(play)clip.play().catch(()=>{});},{once:true});}
  open.addEventListener('click',()=>{dialog.showModal();clip.play().catch(()=>{});});
  if(hd)hd.addEventListener('click',()=>{const time=clip.currentTime;setSource(large,time,true);hd.hidden=true;if(dialog.requestFullscreen)dialog.requestFullscreen().catch(()=>{});});
  dialog.querySelector('.video-dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{clip.pause();if(document.fullscreenElement===dialog)document.exitFullscreen().catch(()=>{});setSource(small,0,false);if(hd)hd.hidden=false;});
  clip.addEventListener('play',()=>{if(!audio.paused)pausePlayback();});
  return clip;
 }
 const winterClip=setupClip('winter-video-open','winter-video-dialog','winter-clip','assets/video/winter-evening-720.mp4','assets/video/winter-evening-1080-web.mp4');
 const darClip=setupClip('dar-video-open','dar-video-dialog','dar-clip','assets/video/dar-zimy-star-720.mp4','assets/video/dar-zimy-star-1080-web.mp4');
 audio.addEventListener('play',()=>{[winterClip,darClip].forEach(clip=>{if(clip&&!clip.paused)clip.pause();});});
 function togglePlay(){if(playbackState==='blocked'){playTrack(current);return;}if(playIntent||!audio.paused&&!audio.ended)pausePlayback();else playTrack(current);}
 $('repeat').addEventListener('click',()=>setRepeatMode(repeatMode==='all'?'off':'all'));$('error-next').addEventListener('click',()=>playTrack(stepInGroup(current,1,true)));
 document.querySelector('.sound-button').addEventListener('click',()=>{
  if(playIntent||!audio.paused){pausePlayback();return;}
  if(shuffleOrder&&playbackState!=='ended'){playTrack(current);return;}
  shuffleOrder=shuffledIndexes();
  playTrack(shuffleOrder[0]);
 });
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-play]');
  if(!button)return;
  const index=tracks.findIndex(t=>t.id===button.dataset.play);
  if(index===current&&!audio.paused){togglePlay();return;}
  if(!button.classList.contains('queue-track'))shuffleOrder=null;
  playTrack(index);
 });
 toggle.addEventListener('click',togglePlay);
 $('prev').addEventListener('click',()=>{if(elapsedInTrack()>3){seekTrack(0);updateTime();}else{playTrack(stepInGroup(current,-1,true));}});
 $('next').addEventListener('click',()=>playTrack(stepInGroup(current,1,true)));
 $('hero-prev').addEventListener('click',()=>{if(elapsedInTrack()>3){seekTrack(0);updateTime();}else{playTrack(stepInGroup(current,-1,true));}});
 $('hero-next').addEventListener('click',()=>playTrack(stepInGroup(current,1,true)));
 $('retry').addEventListener('click',()=>playTrack(current));
 seek.addEventListener('input',()=>{if(!seek.disabled){seekTrack((+seek.value/1000)*trackDuration());updateTime();}});
 $('volume').addEventListener('input',()=>{audio.volume=+$('volume').value;audio.muted=false;});
 $('mute').addEventListener('click',()=>{audio.muted=!audio.muted;});
 audio.addEventListener('volumechange',()=>{const muted=audio.muted||audio.volume===0;$('mute').innerHTML=icon(muted?'muted':'volume');$('mute').setAttribute('aria-label',muted?'Включить звук':'Выключить звук');$('volume').value=String(audio.muted?0:audio.volume);});
 audio.addEventListener('loadedmetadata',()=>{if(pendingSeek?.token===requestId){const {position}=pendingSeek;pendingSeek=null;if(Number.isFinite(position)&&position>0)audio.currentTime=position;}updateTime();setBuffer(false);});
 audio.addEventListener('timeupdate',updateTime);
  audio.addEventListener('waiting',()=>{if(!audio.paused){setBuffer(true);if(playIntent){message('Загружаем музыку…');armRecovery(requestId);}}});
 audio.addEventListener('pause',()=>{
  const atTrackEnd=audio.ended||(Number.isFinite(audio.duration)&&audio.duration-audio.currentTime<=.15);
  if(!audio.paused||(playIntent&&atTrackEnd))return;
  setBuffer(false);if(!failed&&!sunoActive&&playbackState!=='blocked'&&playbackState!=='loading'&&playbackState!=='recovering'){if(playIntent&&!audio.ended){playIntent=false;clearRecovery();message('Воспроизведение приостановлено системой. Нажмите «Воспроизвести», чтобы продолжить.');}else if(!playIntent)message('');playbackState='paused';}else if(!failed&&!sunoActive&&playbackState!=='blocked')message('');window.AnnaAtmosphere?.setAudioPlaying(false);update();});
 audio.addEventListener('playing',()=>{if(!playIntent||audio.paused)return;clearRecovery();playbackState='playing';window.AnnaAtmosphere?.setAudioPlaying(true);failed=false;setBuffer(false);message('');update();});
 window.addEventListener('anna-audio-context-state',event=>{if(event.detail?.state!=='running'&&playIntent&&playbackState==='playing'){requestId++;playIntent=false;clearRecovery();audio.pause();playbackState='blocked';setBuffer(false);message('Аудиосистема прервала звук. Нажмите «Воспроизвести», чтобы продолжить.');update();}});
 audio.addEventListener('play',update);
 function advanceEndedTrack(){
  if(!audio.ended||!playIntent)return false;
  clearRecovery();
  const next=stepInGroup(current,1,repeatMode==='all');
  if(next>=0)playTrack(next,{automatic:true});
  else{
   playIntent=false;
   playbackState='ended';
   setBuffer(false);
   window.AnnaAtmosphere?.setAudioPlaying(false);
   update();
   updateTime();
  }
  return true;
 }
 audio.addEventListener('ended',advanceEndedTrack);
 audio.addEventListener('error',()=>{if(!playIntent)return;failPlayback(mediaErrorText(audio.error));});
 audio.addEventListener('abort',()=>{if(playIntent&&playbackState==='loading')armRecovery(requestId);});
 audio.addEventListener('stalled',()=>{if(playIntent&&!audio.paused)armRecovery(requestId);});
 function reconcilePlayback(){
  if(document.hidden||advanceEndedTrack())return;
  if(pendingBackgroundTrack!==null)playTrack(pendingBackgroundTrack);
  else updateTime();
 }
 document.addEventListener('visibilitychange',reconcilePlayback);
 window.addEventListener('pageshow',reconcilePlayback);
 const coverDialog=document.createElement('dialog');coverDialog.className='cover-dialog';coverDialog.setAttribute('aria-label','Просмотр обложки');coverDialog.innerHTML='<button type="button" class="cover-close" aria-label="Закрыть">×</button><img alt="">';document.body.append(coverDialog);coverDialog.querySelector('button').addEventListener('click',()=>coverDialog.close());coverDialog.addEventListener('click',e=>{if(e.target===coverDialog)coverDialog.close();});function openCover(src,title){coverDialog.querySelector('img').src=src;coverDialog.querySelector('img').alt='Обложка: '+title;coverDialog.showModal();}
 const player=document.querySelector('.player');
 let hidePlayerTimer;
 function hidePlayer(){
  clearTimeout(hidePlayerTimer);
  if(!$('status').hidden||!queue.hidden||player.contains(document.activeElement))return;
  player.classList.add('player-hidden');
 }
 function showPlayer(){
  player.classList.remove('player-hidden');clearTimeout(hidePlayerTimer);
  hidePlayerTimer=setTimeout(()=>{
   if(!(matchMedia('(hover: hover)').matches&&player.matches(':hover')))hidePlayer();
  },4000);
 }
 document.addEventListener('pointerup',event=>{if(event.target.closest('.share-track,.site-share'))return;showPlayer();},{passive:true});
 player.addEventListener('pointerenter',()=>clearTimeout(hidePlayerTimer));
 player.addEventListener('pointerleave',showPlayer);
 player.addEventListener('focusin',showPlayer);
 player.addEventListener('focusout',()=>setTimeout(showPlayer,0));
 audio.addEventListener('playing',showPlayer);
 hidePlayer();

 const homeShortcut=document.querySelector('.floating-home');function syncHomeShortcut(){homeShortcut.classList.toggle('is-visible',document.querySelector('.hero').getBoundingClientRect().bottom<=0);}addEventListener('scroll',syncHomeShortcut,{passive:true});addEventListener('resize',syncHomeShortcut);syncHomeShortcut();
 const heroSphere=document.querySelector('.sound-object');
 const sphereSlot=document.createElement('div');
 sphereSlot.className='sphere-placeholder';sphereSlot.hidden=true;heroSphere.before(sphereSlot);
 function syncFloatingSphere(){
  const floating=heroSphere.classList.contains('sphere-floating');
  const anchor=floating?sphereSlot:heroSphere;
  const shouldFloat=anchor.getBoundingClientRect().top<=16;
  if(floating===shouldFloat)return;
  const before=heroSphere.getBoundingClientRect();
  if(shouldFloat){
   const style=getComputedStyle(heroSphere);
   sphereSlot.style.width=before.width+'px';sphereSlot.style.height=before.height+'px';
   sphereSlot.style.margin=style.margin;sphereSlot.hidden=false;
   document.body.append(heroSphere);heroSphere.classList.add('sphere-floating');
  }else{
   sphereSlot.after(heroSphere);heroSphere.classList.remove('sphere-floating');sphereSlot.hidden=true;
  }
  const after=heroSphere.getBoundingClientRect();
  if(before.width&&after.width&&heroSphere.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   heroSphere.animate([{translate:(before.left-after.left)+'px '+(before.top-after.top)+'px',scale:String(before.width/after.width),transformOrigin:'top left'},{translate:'0px 0px',scale:'1',transformOrigin:'top left'}],{duration:800,easing:'cubic-bezier(.22,1,.36,1)'});
  }
 }
 addEventListener('scroll',syncFloatingSphere,{passive:true});addEventListener('resize',syncFloatingSphere);syncFloatingSphere();
 const search=$('search');
 function setFolder(folder, open) {
  if (open) {
   const previous=folder.parentElement.querySelector('.media-folder.is-open');
   if (previous && previous!==folder) setFolder(previous,false);
  }
  const toggle = folder.querySelector('.folder-toggle');
  toggle.setAttribute('aria-expanded', String(open));
  folder.querySelector('.folder-panel').inert = !open;
  folder.classList.toggle('is-open', open);
 }
 document.querySelectorAll('.media-folder').forEach(folder => {
  const toggle = folder.querySelector('.folder-toggle');
  toggle.addEventListener('click', () => setFolder(folder, !folder.classList.contains('is-open')));
  folder.querySelector('.folder-close').addEventListener('click', () => {
   toggle.focus({preventScroll:true});
   setFolder(folder, false);
   toggle.scrollIntoView({block:'center', behavior:'instant'});
  });
 });
 function revealFolderAnchor() {
  const target = document.getElementById(location.hash.slice(1));
  const folder = target?.closest('.media-folder');
  if (folder) {
   setFolder(folder, true);
   if (target===folder) folder.querySelector('.folder-toggle').scrollIntoView({block:'center'});
  }
 }
 window.addEventListener('hashchange', revealFolderAnchor);
 document.querySelectorAll('a[href="#catalog"]').forEach(link=>link.addEventListener('click',()=>{
  const folder=$('catalog');
  setFolder(folder,true);
  folder.querySelector('.folder-toggle').scrollIntoView({block:'center'});
 }));
 $('experiment-results').addEventListener('click', () => {
  setFolder($('experiments'), true);
  $('experiments').querySelector('.folder-toggle').scrollIntoView({block:'center'});
 });
 revealFolderAnchor();
 function filter(){const query=search.value.trim().toLocaleLowerCase();let count=0;tracks.forEach(t=>{const card=cards.get(t.id).card;card.hidden=!t.title.toLocaleLowerCase().includes(query);if(!card.hidden){count++;card.classList.remove('waiting');}});$('empty').hidden=count>0;$('experiment-results').hidden=!query || !$('experiments-tracks').querySelector('.track:not([hidden])');}
 search.addEventListener('input',filter);
 $('clear-search').addEventListener('click',()=>{search.value='';filter();search.focus();});
 function showQueue(open){queue.hidden=!open;$('queue').setAttribute('aria-expanded',String(open));$('queue').setAttribute('aria-label',open?'Закрыть очередь треков':'Открыть очередь треков');}
 async function renderLiked(){
  const target=$('liked-grid');
  try{
   const response=await fetch('liked-tracks.json');if(!response.ok)throw new Error('HTTP '+response.status);
   const data=await response.json();const items=Array.isArray(data.tracks)?data.tracks:[];
   $('liked-note').textContent='Локальная очередь охватывает MP3. Встроенные плееры Suno и VK работают отдельно.';
   $('liked-count').textContent=String(items.length).padStart(2,'0');
   $('liked-count').setAttribute('aria-label',items.length+' композиций');
   $('liked-nav-count').textContent=String(items.length).padStart(2,'0');
   target.replaceChildren();
   for(const item of items){
    if(!/^[0-9a-f-]{36}$/i.test(item.id)||!item.embedUrl?.startsWith('https://suno.com/embed/'))continue;
    const card=document.createElement('article');card.className='liked-card reveal';card.id='liked-track-'+item.id;
    const head=document.createElement('div');head.className='liked-track-head';
    const preview=document.createElement('img');
    preview.className='liked-cover';
    preview.alt='Обложка: '+item.title;
    preview.decoding='async';
    preview.loading='lazy';preview.width=180;preview.height=180;
    preview.fetchPriority='low';
    preview.src=item.cover;
    const info=document.createElement('div'),tag=document.createElement('p'),title=document.createElement('h3'),artist=document.createElement('span');
    tag.className='eyebrow';tag.textContent='SUNO · ВСТРОЕННЫЙ ПЛЕЕР';title.textContent=item.title;artist.textContent=item.artist||'makanna';info.append(tag,title,artist);
    const actions=document.createElement('div');actions.className='liked-actions';
    const listen=document.createElement('button');listen.className='liked-play';listen.type='button';listen.textContent='Слушать в Suno';listen.setAttribute('aria-pressed','false');listen.setAttribute('aria-label','Открыть плеер: '+item.title);
    const link=document.createElement('a');link.href=item.sourceUrl;link.target='_blank';link.rel='noopener noreferrer';link.textContent='↗';link.setAttribute('aria-label','Открыть '+item.title+' на Suno');link.addEventListener('click',()=>{stopLikedPlayer();pauseLocalForSuno();closeVkRadio();});const shareButton=document.createElement('button');shareButton.type='button';shareButton.className='share-track liked-share';shareButton.textContent='Поделиться';shareButton.setAttribute('aria-label','Поделиться: '+item.title);shareButton.addEventListener('click',()=>share(item.title,shareUrl('liked-'+item.id)));actions.append(listen,link,shareButton);head.append(info,actions);
    const mount=document.createElement('div');mount.className='liked-player';
    listen.addEventListener('click',()=>{
     if(activeLikedPlayer?.id===item.id){stopLikedPlayer();return;}
     stopLikedPlayer();pauseLocalForSuno();closeVkRadio();
     const frame=document.createElement('iframe');frame.title=item.title+' — плеер Suno';frame.src=item.embedUrl;frame.loading='lazy';frame.allow='autoplay; encrypted-media';frame.referrerPolicy='strict-origin-when-cross-origin';
     mount.append(frame);card.classList.add('is-active');listen.textContent='Закрыть плеер';listen.setAttribute('aria-pressed','true');activeLikedPlayer={id:item.id,card,button:listen,frame};
    });
    const source=document.createElement('p');source.className='liked-source';source.textContent='Источник: Suno. Воспроизведение и доступность контролирует Suno.';
    head.prepend(preview);card.append(head,mount,source);target.append(card);
   }
   const likedId=new URL(location.href).searchParams.get('track');
   if(likedId&&likedId.startsWith('liked-'))document.getElementById('liked-track-'+likedId.slice(6))?.scrollIntoView({block:'center'});
   window.AnnaAtmosphere?.observe();
  }catch(error){$('liked-note').textContent='Не удалось загрузить избранное. Обновите страницу или откройте треки в Suno.';}
 }
 $('queue').addEventListener('click',()=>showQueue(queue.hidden));
 $('close-queue').addEventListener('click',()=>{showQueue(false);$('queue').focus();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!queue.hidden){showQueue(false);$('queue').focus();}});
 document.addEventListener('click',e=>{if(!queue.hidden&&!queue.contains(e.target)&&!$('queue').contains(e.target))showQueue(false);});
 if('mediaSession'in navigator){const actions={play:()=>playTrack(current),pause:pausePlayback,previoustrack:()=>playTrack(stepInGroup(current,-1,true)),nexttrack:()=>playTrack(stepInGroup(current,1,true)),seekto:d=>{if(Number.isFinite(d.seekTime))seekTrack(d.seekTime);}};Object.entries(actions).forEach(([key,handler])=>{try{navigator.mediaSession.setActionHandler(key,handler);}catch{}});}
 setRepeatMode('all');
 render();
 const sharedTrack=new URL(location.href).searchParams.get('track');
 const sharedIndex=tracks.findIndex(track=>track.id===sharedTrack);
 if(sharedIndex>=0){
  current=sharedIndex;
  const card=cards.get(tracks[current].id).card;
  const folder=$(trackGroup(tracks[current])==='experiments'?'experiments':'catalog');
  setFolder(folder,true);
  // Measure the shared track once the folder has finished expanding.
  const panel=folder.querySelector('.folder-panel');
  panel.getBoundingClientRect();
  Promise.allSettled(panel.getAnimations().map(animation=>animation.finished))
   .then(()=>card.scrollIntoView({block:'center'}));
 }
 audio.src=fileFor(current);
 if(chapterFor(current)){audio.loop=repeatMode==='all';audio.currentTime=chapterFor(current).start;}
 renderLiked();update();updateTime();updateMedia();document.body.classList.add('enhanced');
})();
