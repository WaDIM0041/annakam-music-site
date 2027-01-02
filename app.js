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
 const note=document.querySelector('.hero-note > span:last-child');
 const noteText=note.textContent;
 note.setAttribute('aria-label',noteText);
 note.replaceChildren();
 noteText.split(' ').forEach((word,wordIndex)=>{
  if(wordIndex)note.append(' ');
  const group=document.createElement('span');
  group.className='note-word';
  for(const letter of word){
   const character=document.createElement('span');
   character.className='note-letter';
   character.textContent=letter;
   character.setAttribute('aria-hidden','true');
   character.style.animationDelay=(letterIndex++*.12)+'s';
   group.append(character);
  }
  note.append(group);
 });
 const tracks=[
  {"id":"moya-upavshaya-zvezda-english-version","title":"59 - Моя упавшая звезда — English Version","file":"audio/moya-upavshaya-zvezda-english-version.mp3","cover":"moya-upavshaya-zvezda-english-version","fullCover":"assets/covers/moya-upavshaya-zvezda-english-version.webp","trackNumber":59,"word":"","tag":"makanna · TRACK 59 · ОПЕРА ВСЕЛЕННОЙ","description":"Англоязычная версия песни «Моя упавшая звезда» — история о дороге, воспоминаниях и словах, которые остались невысказанными.\n\nНочной вокзал, уходящий поезд и свет в окне становятся частью неспешного музыкального путешествия. Мужской вокал и электронное звучание создают атмосферу ночи на границе с рассветом.\n\nАльбом: «Опера Вселенной»\nПроект: makanna Music Studio\nВерсия: English Version","duration":363.0935},
  {"id":"a-zhelaniya-vse-letyat","title":"58 - А желания всё летят","file":"audio/a-zhelaniya-vse-letyat.mp3","cover":"a-zhelaniya-vse-letyat","fullCover":"assets/covers/a-zhelaniya-vse-letyat.webp","trackNumber":58,"word":"","tag":"makanna · TRACK 58 · ОПЕРА ВСЕЛЕННОЙ","description":"Первое января. Светает. Дворник звёзды с крыльца сметает, а желания всё летят…\n\nТе желания, что мы загадали в Новогоднюю ночь! А может, желания там, над заснеженными крышами, уже встретились.\n\nМы с вами отвели чуду всего одну ночь в году. А может, у него первого января всё только начинается? Послушайте «А желания всё летят» — и пусть у каждого из нас в этом году всё случится.\n\nОпера Вселенной / Opera of the Universe","duration":273.2135},
  {"id":"na-dvortsovoy-sneg-idet","title":"56 - На Дворцовой снег идёт — версия 1.1","file":"audio/na-dvortsovoy-sneg-idet.mp3","cover":"na-dvortsovoy-sneg-idet","fullCover":"assets/covers/na-dvortsovoy-sneg-idet.webp","trackNumber":56,"word":"","tag":"makanna · TRACK 56 · ОПЕРА ВСЕЛЕННОЙ","description":"Новогодний электронный вальс о мгновении, когда время замирает. Мелодия баяна, чистая гитара, атмосферные синтезаторы и праздничный финал переносят слушателя на заснеженную Дворцовую площадь.","duration":279.7335},
  {"id":"spoy-ey-ryzhiy-kot-remix","title":"55 - Спой ей, рыжий кот — Remix","file":"audio/spoy-ey-ryzhiy-kot-remix.mp3","cover":"spoy-ey-ryzhiy-kot-remix","fullCover":"assets/covers/spoy-ey-ryzhiy-kot-remix.webp?v=8960d783","trackNumber":55,"word":"","tag":"makanna · TRACK 55 · ОПЕРА ВСЕЛЕННОЙ","description":"Альтернативная версия той же зимней истории с более выразительной вокальной подачей. От одиночества и ожидания волшебства к маленькому чуду в канун Нового года.","duration":223.1735},
  {"id":"davay-molcha-pogovorim","title":"57 - Давай молча поговорим","file":"audio/davay-molcha-pogovorim.mp3","cover":"davay-molcha-pogovorim","fullCover":"assets/covers/davay-molcha-pogovorim.webp","trackNumber":57,"word":"","tag":"makanna · TRACK 57 · ОПЕРА ВСЕЛЕННОЙ","description":"«Давай молча поговорим» — история о двух людях на разных концах Петербурга. У неё за окном идёт снег, у него — дождь. Они открывают окна и слушают город через пространство и мысли, которые их связывают. Новый год соединяет их дворы одной тихой ночью.\n\nМелодичная электроника, бас-гитара и тёплое звучание аккордеона сопровождают эту встречу на расстоянии.","duration":207.6135},
  {"id":"ty-odna-v2","title":"51 - Ты одна во всей вселенной — звезда в2","file":"audio/ty-odna-v2.mp3","cover":"ty-odna-v2","fullCover":"assets/covers/ty-odna-v2.webp","trackNumber":51,"word":"","tag":"makanna · TRACK 51 · ОПЕРА ВСЕЛЕННОЙ","description":"Рассвет скользит по краю одеяла, и город просыпается для нас. Сквозь сотни версий и сотни лет я узнаю твой тихий, лёгкий свет: ты одна во всей Вселенной, звезда, что озаряет путь издалека. Утренняя песня makanna о надежде, поиске и ожидании встречи.","duration":332.3335},
  {"id":"moya-upavshaya-zvezda-zhenskiy-vokal-remix","title":"60 - Моя упавшая звезда — Женский вокал (Remix)","file":"audio/moya-upavshaya-zvezda-zhenskiy-vokal-remix.mp3","cover":"moya-upavshaya-zvezda-zhenskiy-vokal-remix","fullCover":"assets/covers/moya-upavshaya-zvezda-zhenskiy-vokal-remix.webp","trackNumber":60,"group":"experiments","word":"","tag":"makanna · TRACK 60 · ОПЕРА ВСЕЛЕННОЙ","description":"Женский вокал и обновлённое звучание песни «Моя упавшая звезда»: годы идут, меняются будни и города, а героиня всё смотрит в ночное небо и ждёт свою звезду.\n\nУпавшая звезда хранит ожидание и ведёт через расстояния к долгожданной встрече — той самой искре, что соединяет две судьбы среди сотен незнакомых лиц.\n\nАльбом: «Опера Вселенной»\nПроект: makanna Music Studio\nВерсия: Женский вокал (Remix)","duration":316.0135},
  {"id":"novyy-god-v-oknakh-vadim-remix","title":"50 - Новый год. Вот-вот… от Вадима","file":"audio/novyy-god-v-oknakh-vadim-remix.mp3","cover":"novyy-god-vot-vot-ot-vadima","fullCover":"assets/covers/novyy-god-vot-vot-ot-vadima.webp","trackNumber":50,"group":"experiments","word":"","tag":"makanna · TRACK 50 · ОПЕРА ВСЕЛЕННОЙ","description":"Друзья, поздравляю всех с наступающим Новым годом! 🎄✨ Желаю всем здоровья и любви ❤️ Это самое главное, а всё остальное придёт. Давайте верить, как в детстве, в чудо и Деда Мороза 🎅, загадывать желания в новогоднюю ночь 🌟 И всё у нас будет отлично и хорошо! С праздником! 🎉 Вадим","duration":280.0135},
  {"id":"december-warm-lights","title":"29 - Декабрь (женский вокал)","file":"audio/december-warm-lights.mp3","cover":"december-warm-lights","trackNumber":29,"group":"experiments","word":"","tag":"makanna · TRACK 29 · WINTER TRANCE · 108 BPM","description":"Зимняя композиция о декабре, тёплом свете окон и вечернем Петербурге.","duration":247.0135},
  {"id":"novyy-god-idet-remix","title":"49 - Новый год идет (Remix)","file":"audio/novyy-god-idet-remix.mp3","cover":"novyy-god-idet-remix","fullCover":"assets/covers/novyy-god-idet-remix.webp","trackNumber":49,"group":"experiments","word":"","tag":"makanna · TRACK 49 · ОПЕРА ВСЕЛЕННОЙ","description":"За ночь снег укрыл наш двор, в витринах блестят следы, под пальто — свёрток в ленте. Праздничная песня makanna о даре зимы, тёплом свете в окнах и ожидании Нового года.","duration":254.4135},
  {"id":"novyy-god-vot-vot-ot-vadima","title":"50 - Новый год. Вот-вот… от Вадима","file":"audio/novyy-god-vot-vot-ot-vadima.mp3","cover":"novyy-god-vot-vot-ot-vadima","fullCover":"assets/covers/novyy-god-vot-vot-ot-vadima.webp","trackNumber":50,"group":"experiments","word":"","tag":"makanna · TRACK 50 · ОПЕРА ВСЕЛЕННОЙ","description":"Друзья, поздравляю всех с наступающим Новым годом! 🎄✨ Желаю всем здоровья и любви ❤️ Это самое главное, а всё остальное придёт. Давайте верить, как в детстве, в чудо и Деда Мороза 🎅, загадывать желания в новогоднюю ночь 🌟 И всё у нас будет отлично и хорошо! С праздником! 🎉 Вадим","duration":216.3335},
  {"id":"radio-rassvet-ya-tvoya-zarya","title":"44 - Радио Рассвет — Я твоя заря","file":"audio/radio-rassvet-ya-tvoya-zarya.mp3","cover":"radio-rassvet-ya-tvoya-zarya","fullCover":"assets/covers/radio-rassvet-ya-tvoya-zarya.svg","trackNumber":44,"group":"experiments","word":"","tag":"makanna · TRACK 44 · ОПЕРА ВСЕЛЕННОЙ","description":"Рассвет над Невой, огни просыпающегося города и музыкальная волна «Радио Рассвет».","duration":242.6935},
  {"id":"dobroe-utro-moya-zvezda","title":"43 - С добрым утром, моя звезда","file":"audio/dobroe-utro-moya-zvezda.mp3","cover":"dobroe-utro-moya-zvezda","fullCover":"assets/covers/dobroe-utro-moya-zvezda.webp","trackNumber":43,"group":"experiments","word":"","tag":"makanna · TRACK 43 · ОПЕРА ВСЕЛЕННОЙ","description":"Зимнее утро, солнце и снежинка на ресницах любимой. В «С добрым утром, моя звезда» тихому мужскому голосу отвечает озорная мелодия саксофона. Ближе к финалу танцевальный ритм на мгновение стихает, и почти шёпотом звучит обещание обнять её сегодня.","duration":199.2135},
  {"id":"skolko-mirov","title":"38 - Сколько миров-Столько вселенных","file":"audio/skolko-mirov.mp3","cover":"skolko-mirov","trackNumber":38,"word":"","tag":"makanna · TRACK 38 · ОПЕРА ВСЕЛЕННОЙ","description":"Кто-то торопится к любимым, кто-то звонит родителям, кто-то молча смотрит в окно трамвая.","duration":368.56},
  {"id":"skolko-mirov-remix","title":"61 - Сколько миров-Столько вселенных (Remix)","file":"audio/skolko-mirov-remix.mp3","cover":"skolko-mirov-remix","fullCover":"assets/covers/skolko-mirov-remix.webp","trackNumber":61,"word":"","tag":"makanna · TRACK 61 · ОПЕРА ВСЕЛЕННОЙ","description":"Кто-то торопится к любимым, кто-то звонит родителям, кто-то молча смотрит в окно трамвая.","duration":402.9735},
  {"id":"navsegda-bass-wave","title":"39 - Навсегда — Басовая волна Транс","file":"audio/navsegda-bass-wave.mp3","cover":"navsegda-bass-wave","trackNumber":39,"word":"","tag":"makanna · TRACK 39 · ТРАНС","description":"Песня по мотивам стихотворения Зельвина Горна «Как хорошо быть чьей-то навсегда». Авторство части строк оспаривается.","lyricsUrl":"https://stihi.ru/2009/11/29/1873","disputeUrl":"https://stihi.ru/avtor/helgashar","duration":223.76},
  {"id":"chashka-u-okna","title":"40 - Чашка у окна","file":"audio/chashka-u-okna.mp3","cover":"chashka-u-okna","fullCover":"assets/covers/chashka-u-okna.webp?v=03db8246","trackNumber":40,"group":"experiments","word":"","tag":"makanna · TRACK 40 · ОПЕРА ВСЕЛЕННОЙ","description":"«Чашка у окна» — песня из альбома makanna «Опера Вселенной». Мягкая электроника, глубокий бас и близкий мужской голос. Чашка на подоконнике и засохший листок сирени в тетради напоминают о человеке, для которого всё ещё хочется оставить свет.","duration":213.984},
  {"id":"svet-u-okna","title":"34 - Свет у окна","file":"audio/svet-u-okna.mp3","cover":"svet-u-okna","trackNumber":34,"word":"","tag":"makanna · TRACK 34 · ОПЕРА ВСЕЛЕННОЙ","description":"Тёплый свет лампы и звёздное небо над городом. Композиция из проекта «Опера Вселенной».","duration":274.6135},
  {"id":"teplo-chto-stalo-rodnym","title":"54 - Тепло, что стало родным","file":"audio/teplo-chto-stalo-rodnym.mp3","cover":"teplo-chto-stalo-rodnym","fullCover":"assets/covers/teplo-chto-stalo-rodnym.webp","trackNumber":54,"word":"","tag":"makanna · TRACK 54 · ОПЕРА ВСЕЛЕННОЙ","description":"Живой сон подарил ощущение, будто любимый человек рядом: тихое дыхание, рассвет над головой и тепло ладоней. Песня makanna о нежности, которую хочется уберечь, и о голосе, что каждое утро напоминает о самом родном тепле.","duration":152.8135},
  {"id":"ya-poranshe-ee5ab504","title":"33 - Я пораньше (Progressive Trip-Hop Remix)","file":"audio/ya-poranshe-ee5ab504.mp3","cover":"ya-poranshe","trackNumber":33,"word":"","tag":"makanna · TRACK 33 · PROGRESSIVE TRIP-HOP REMIX","description":"Два стука перед рассветом. На пороге стоит Завтра, а за дверью ждёт пустой трамвай. Версия из «Оперы Вселенной».","duration":145.9335},
  {"id":"winter-evening-vocal-trance","title":"Это долгая зима, пусть немного задержится","file":"audio/winter-evening-vocal-trance.mp3","cover":"winter-evening-vocal-trance","word":"Зимний вечер.","tag":"VOCAL TRANCE · ELECTRONIC","description":"Вокальный транс с зимним настроением и мелодичным электронным звучанием.","duration":387.21},
  {"id":"za-eto-utro","title":"52 - За это утро","file":"audio/za-eto-utro.mp3","cover":"za-eto-utro","fullCover":"assets/covers/za-eto-utro.webp","trackNumber":52,"word":"","tag":"makanna · TRACK 52 · ОПЕРА ВСЕЛЕННОЙ","description":"Утренний рассвет за окном, дождь и тихий шёпот благодарности: «За это утро, за этот свет, за звёзды в небе». Песня makanna о том, как начать сначала и снова поверить в свет.","duration":304.5735},
  {"id":"mezhdu-strok","title":"41 - Между строк секунда времени зависла","file":"audio/mezhdu-strok.mp3","cover":"mezhdu-strok","fullCover":"assets/covers/mezhdu-strok.webp","trackNumber":41,"word":"","tag":"makanna · TRACK 41 · ОПЕРА ВСЕЛЕННОЙ","description":"Чашка с трещинкой на подоконнике, раскрытая тетрадь и свет, оставленный до утра.","duration":217.4935},
  {"id":"unfamiliar-window-progressive-mix","title":"31 - Незнакомое окно — Progressive Mix","file":"audio/unfamiliar-window-progressive-mix.mp3","cover":"unfamiliar-window-progressive-mix","trackNumber":31,"word":"","tag":"makanna · TRACK 31 · PROGRESSIVE MIX","description":"Ночной двор, мокрая мостовая и тёплый свет в незнакомом окне. Композиция из проекта «Опера Вселенной».","duration":248.64},
  {"id":"na-yavu","title":"53 - На Яву","file":"audio/na-yavu.mp3","cover":"na-yavu","fullCover":"assets/covers/na-yavu.webp","trackNumber":53,"word":"","tag":"makanna · TRACK 53 · ОПЕРА ВСЕЛЕННОЙ","description":"За окном идут дожди, а в комнате — тёплый плед, две чашки чая и свет свечи. Песня makanna о тихом счастье быть для кого-то светом, слышать нежный шёпот поутру и по-настоящему чувствовать себя наяву.","duration":290.0135},
  {"id":"dva-derevyannyh-udara","title":"36 - Параллельные миры","file":"audio/dva-derevyannyh-udara.mp3","cover":"dva-derevyannyh-udara","trackNumber":36,"word":"","tag":"makanna · TRACK 36 · ОПЕРА ВСЕЛЕННОЙ","description":"Два стука в дверь и ожидание встречи в тишине.","duration":223.6135},
  {"id":"ya-tvoya-zarya","title":"35 - Я твоя заря — Тихий берег света","file":"audio/ya-tvoya-zarya.mp3","cover":"ya-tvoya-zarya","trackNumber":35,"group":"experiments","word":"","tag":"makanna · TRACK 35 · ОПЕРА ВСЕЛЕННОЙ","description":"Рассвет над тихим берегом и свет, отражённый в воде.","duration":253.2135},
  {"id":"ya-poranshe-e64a3d3d","title":"32 - Я пораньше (Progressive Trip-Hop Mix)","file":"audio/ya-poranshe-e64a3d3d.mp3","cover":"ya-poranshe","trackNumber":32,"group":"experiments","word":"","tag":"makanna · TRACK 32 · PROGRESSIVE TRIP-HOP","description":"Кофе на тёплой кухне, разные кроссовки у порога и город, который ещё спит. Версия из «Оперы Вселенной».","duration":151.5735},
  {"id":"december-enters-home","title":"30 - Декабрь входит в дом — Дар зимы (Winter Trance 108 BPM)","file":"audio/december-enters-home.mp3","cover":"december-enters-home","trackNumber":30,"word":"","tag":"makanna · TRACK 30 · WINTER TRANCE · 108 BPM","description":"Зимний транс с атмосферой праздничного города и тёплого света в окнах.","duration":227.9735},
  {"id":"december-awaits","title":"28 - Декабрь (мужской вокал)","file":"audio/december-awaits.mp3","cover":"december-awaits","trackNumber":28,"group":"experiments","word":"","tag":"makanna · TRACK 28 · WINTER TRANCE · 108 BPM","description":"Зимний транс с настроением ожидания декабря, светом окон и атмосферой вечернего города.","duration":244.2135},
  {"id":"happy-birthday-sister","title":"26 - Happy Birthday, Sister!","file":"audio/happy-birthday-sister.mp3","cover":"happy-birthday-sister","trackNumber":26,"word":"","tag":"makanna · TRACK 26","description":"Поздравление сестре на английском языке. За окном снежный Петербург, а дома горят свечи на праздничном торте.","duration":297.7735},
  {"id":"01-winter-evening-light","title":"24 - COVER По мотивам — «Зимний вечер» Vocal Trance 13 — ОПЕРА ВСЕЛЕННОЙ ЛАЙТ","file":"audio/01-winter-evening-light.mp3","cover":"01-winter-evening-light","trackNumber":24,"group":"experiments","word":"","tag":"makanna · TRACK 24 · VOCAL TRANCE","description":"Лёгкая версия песни «Зимний вечер» — зимняя атмосфера и мелодия в новом звучании.","duration":389.61},
  {"id":"distant-knocks","title":"37 - Distant Knocks","file":"audio/distant-knocks.mp3","cover":"distant-knocks","trackNumber":37,"word":"","tag":"makanna · TRACK 37 · ОПЕРА ВСЕЛЕННОЙ","description":"Звук далёких ударов в пространстве ночного коридора.","duration":308.5735},
  {"id":"moya-vselennaya-moya-dusha-remix","title":"48 - Моя вселенная, моя душа — С добрым утром (Remix)","file":"audio/moya-vselennaya-moya-dusha-remix.mp3","cover":"moya-vselennaya-moya-dusha-remix","fullCover":"assets/covers/moya-vselennaya-moya-dusha-remix.webp","trackNumber":48,"word":"","tag":"makanna · TRACK 48 · ОПЕРА ВСЕЛЕННОЙ","description":"✨ С добрым утром, моя звезда…\n\nВсе с наступающим Новым Годом!!!\n\n🌌\nГде-то среди миллионов людей живёт та, с которой нам ещё только предстоит встретиться.\n\n❤ С добрым утром, моя звезда.\nЯ дождусь тебя…\n\n🎧\n\n🌠 Альбом «Опера Вселенной»","duration":293.0135},
  {"id":"mezhdu-strok-dozhdus","title":"42 - Между строк — Дождусь тебя","file":"audio/mezhdu-strok-dozhdus.mp3","cover":"mezhdu-strok-dozhdus","fullCover":"assets/covers/mezhdu-strok-dozhdus.webp","trackNumber":42,"word":"","tag":"makanna · TRACK 42 · ОПЕРА ВСЕЛЕННОЙ","description":"Ночной перрон, два человека по разные стороны путей и свет, оставленный в ожидании встречи.","duration":271.5735},
  {"id":"s-dobrym-utrom-luchik","title":"46 - С добрым утром, мой светлый лучик","file":"audio/s-dobrym-utrom-luchik.mp3","cover":"s-dobrym-utrom-luchik","fullCover":"assets/covers/s-dobrym-utrom-luchik.webp","trackNumber":46,"word":"","tag":"makanna · TRACK 46 · ОПЕРА ВСЕЛЕННОЙ","description":"Вчера они прощались до завтра. Сегодня среди сотен лиц он узнаёт её глаза и замечает, как на ресницах замерла снежинка. Утренняя песня makanna о том, как два слова «до завтра» наконец превращаются в объятие.","duration":305.2935},
  {"id":"radio-rassvet-ya-poranshe","title":"45 - Радио Рассвет — Я пораньше","file":"audio/radio-rassvet-ya-poranshe.mp3","cover":"radio-rassvet-ya-poranshe","fullCover":"assets/covers/radio-rassvet-ya-poranshe.svg","trackNumber":45,"word":"","tag":"makanna · TRACK 45 · ОПЕРА ВСЕЛЕННОЙ","description":"Трамвай встречает рассвет на пустых улицах Петербурга. Новая версия «Я пораньше» в эфире «Радио Рассвет».","duration":259.9335},
  {"id":"23-side-window","title":"23 - side Window 1 Thank You, Universe","file":"audio/23-side-window-thank-you-universe.mp3","cover":"23-side-window","fullCover":"assets/covers/brand-23-side-window.svg","trackNumber":23,"word":"","tag":"makanna · TRACK 23","description":"Композиция из проекта «Опера Вселенной» — музыкальное размышление о благодарности.","duration":339.85},
  {"id":"21-the-mark-remains","title":"21 - The Mark Remains My ideas","file":"audio/21-the-mark-remains.mp3","cover":"21-the-mark-remains","fullCover":"assets/covers/brand-21-the-mark-remains.svg","trackNumber":21,"word":"","tag":"makanna · TRACK 21","description":"Музыкальная история о следе, который остаётся с нами.","duration":217.61},
  {"id":"20-quiet-gratitude","title":"20 - Тихая благодарность медляк","file":"audio/20-quiet-gratitude.mp3","cover":"20-quiet-gratitude","trackNumber":20,"word":"","tag":"makanna · TRACK 20","description":"Тихая мелодия благодарности для спокойного вечера и неспешного танца.","duration":219.17},
  {"id":"long-winter-remix","title":"25 - Эта долгая зима (Зимний вечер) — Vocal Trance Remix · 108 BPM","file":"audio/long-winter-remix-108.mp3","cover":"long-winter-remix","trackNumber":25,"word":"","tag":"makanna · TRACK 25 · VOCAL TRANCE · 108 BPM","description":"Ритмичный ремикс «Зимнего вечера» из альбома «Опера Вселенной»: атмосферные синтезаторы, глубокий бас и мужской вокал.","duration":294.49},
  {"id":"servants-of-earth","title":"Слуги Земли","file":"audio/servants-of-earth.mp3","cover":"servants-of-earth","fullCover":"assets/covers/servants-of-earth.png","word":"Слуги Земли","tag":"makanna · ORIGINAL SOUND","description":"Композиция из проекта «Опера Вселенной», посвящённая Земле и природе.","duration":356.37},
  {"id":"ty-vselennaya-moy-mir","title":"47 - Ты вселенная ты мой мир","file":"audio/ty-vselennaya-moy-mir.mp3","cover":"ty-vselennaya-moy-mir","fullCover":"assets/covers/ty-vselennaya-moy-mir.svg","trackNumber":47,"word":"","tag":"makanna · TRACK 47 · ОПЕРА ВСЕЛЕННОЙ","description":"Утреннее признание любимому человеку — о свете, голосе и близости, которые становятся целым миром.","duration":219.0535},
  {"id":"30-november-sister","title":"27 - С днём рождения, сестрёнка (30 ноября)","file":"audio/30-november-sister.mp3","cover":"30-november-sister","trackNumber":27,"word":"","tag":"makanna · TRACK 27 · TRANCE · 110 BPM","description":"Поздравление сестрёнке на русском языке. Вечерний Петербург, снег над Невой и тёплые слова в ритме транса.","duration":338.4135},
  {"id":"this-quiet-hour-deep-slap-house-mix","title":"This Quiet Hour (Deep Slap House Mix)","file":"audio/this-quiet-hour-deep-slap-house-mix.mp3","cover":"this-quiet-hour-deep-slap-house-mix","fullCover":"assets/covers/quiet-hour-wide.webp","word":"Quiet hour.","tag":"DEEP SLAP HOUSE · VOCAL","description":"Новая глубокая slap house-версия тихого часа: упругий бас, ночной ритм и вокальная атмосфера.","duration":266.48},
  {"id":"measured-groove","title":"Measured Groove","file":"audio/measured-groove.mp3","cover":"measured-groove","fullCover":"assets/covers/brand-measured-groove.svg","word":"Groove.","tag":"MINIMAL GROOVE · ELECTRONIC","description":"Ровный электронный грув для движения в собственном темпе.","duration":227.24},
  {"id":"silent-house-trance","title":"Тихий Дом — Trance of the Instruments (Trance RU)","file":"audio/silent-house-trance.mp3","cover":"silent-house-trance","word":"Сирени.","tag":"PROGRESSIVE TRANCE · DARK R&B · DUET","description":"Тёмный утренний дуэт: тишина дома, сирень и свет после ночи.","duration":343.76},
  {"id":"wake-thanks-violin","title":"I Wake Up and Give Thanks++Скрипка припев","file":"audio/wake-thanks-violin.mp3","cover":"wake-thanks-violin","word":"Thanks.","tag":"CINEMATIC ELECTRONIC · VIOLIN","description":"Светлая электронная композиция с ведущей скрипкой в припеве.","duration":333.6},
  {"id":"wake-thanks-ru-1","title":"I Wake Up Я просыпаюсь и Благодарю 1","file":"audio/wake-thanks-ru-1.mp3","cover":"wake-thanks-ru-1","word":"Благодарю.","tag":"AMBIENT POP · GRATITUDE","description":"Мягкая песня благодарности о новом утре и внутреннем свете.","duration":289.6},
  {"id":"own-wave-trance-v9","title":"На своей волне (Melodic Trance • 76 BPM • 5-Minute Edit • v9)","file":"audio/own-wave-trance-v9.mp3","cover":"own-wave-trance-v9","word":"Волна.","tag":"MELODIC TRANCE · 76 BPM","description":"Неспешный мелодичный trance-поток: пространство, дыхание и волна.","duration":314},
  {"id":"quiet-hour","title":"Благодарю за этот тихий час","file":"audio/quiet-hour.mp3","cover":"quiet-hour","word":"Тихий час.","tag":"ATMOSPHERIC ELECTRONIC · SOFT VOCAL","description":"Тёплая пауза среди дня — музыка благодарности и домашнего покоя.","duration":233.84},
  {"id":"pulse","title":"Пульс Вакума (Vocal)","file":"audio/pulse.mp3","cover":"pulse","word":"Пульс.","tag":"VOCAL · SOUND EXPLORATIONS","description":"Вокальная электронная композиция о внутреннем импульсе и движении.","duration":217.88},
  {"id":"chrono","title":"Chrono Loop Anomaly","file":"audio/chrono.mp3","cover":"chrono","word":"Chrono.","tag":"MINIMAL ELECTRONIC · SOUND EXPLORATIONS","description":"Короткая звуковая аномалия: петля времени, ритм и цифровое эхо.","duration":123.04}
 ];
 function trackGroup(t){return t&&t.group==='experiments'?'experiments':'main';}
function groupIndexes(index){const g=trackGroup(tracks[index]);const out=[];tracks.forEach((t,i)=>{if(trackGroup(t)===g)out.push(i)});return out;}
function stepInGroup(index,dir,wrap){const idx=groupIndexes(index);const pos=idx.indexOf(index);if(pos<0)return index;if(!wrap&&pos===idx.length-1)return -1;return idx[(pos+dir+idx.length)%idx.length];}
let queueGroup='';

function renderQueue(){
  const g=trackGroup(tracks[current]);
  if(g===queueGroup)return;
  queueGroup=g;
  const host=$('queue-tracks');
  if(!host)return;
  host.replaceChildren();
  let n=0;
  groupIndexes(current).forEach(index=>{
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
  'skolko-mirov-remix':'assets/covers/skolko-mirov-remix.webp',
  'moya-upavshaya-zvezda-zhenskiy-vokal-remix':'assets/covers/moya-upavshaya-zvezda-zhenskiy-vokal-remix.webp',
  'moya-upavshaya-zvezda-english-version':'assets/covers/moya-upavshaya-zvezda-english-version.webp',
  'a-zhelaniya-vse-letyat':'assets/covers/a-zhelaniya-vse-letyat.webp',
  'davay-molcha-pogovorim':'assets/covers/davay-molcha-pogovorim.webp',
  'spoy-ey-ryzhiy-kot-remix':'assets/covers/spoy-ey-ryzhiy-kot-remix.webp?v=8960d783',
  'na-dvortsovoy-sneg-idet':'assets/covers/na-dvortsovoy-sneg-idet.webp',
  'teplo-chto-stalo-rodnym':'assets/covers/teplo-chto-stalo-rodnym.webp',
  'na-yavu':'assets/covers/na-yavu.webp',
  'za-eto-utro':'assets/covers/za-eto-utro.webp',
  'ty-odna-v2':'assets/covers/ty-odna-v2.webp',
  'novyy-god-v-oknakh-vadim-remix':'assets/covers/novyy-god-vot-vot-ot-vadima.webp',
  'novyy-god-vot-vot-ot-vadima':'assets/covers/novyy-god-vot-vot-ot-vadima.webp',
  'novyy-god-idet-remix':'assets/covers/novyy-god-idet-remix.webp',
  'moya-vselennaya-moya-dusha-remix':'assets/covers/moya-vselennaya-moya-dusha-remix.webp',
  'ty-vselennaya-moy-mir':'assets/covers/ty-vselennaya-moy-mir.svg',
  's-dobrym-utrom-luchik':'assets/covers/s-dobrym-utrom-luchik.webp',
  'radio-rassvet-ya-poranshe':'assets/covers/radio-rassvet-ya-poranshe.svg',
  'radio-rassvet-ya-tvoya-zarya':'assets/covers/radio-rassvet-ya-tvoya-zarya.svg',
  'dobroe-utro-moya-zvezda':'assets/covers/dobroe-utro-moya-zvezda.webp',
  'mezhdu-strok-dozhdus':'assets/covers/mezhdu-strok-dozhdus.webp',
  'mezhdu-strok':'assets/covers/mezhdu-strok.webp',
  'chashka-u-okna':'assets/covers/chashka-u-okna.webp?v=03db8246',
  'navsegda-bass-wave':'assets/covers/navsegda-bass-wave.webp',
  'skolko-mirov':'assets/covers/skolko-mirov.webp',
  'distant-knocks':'assets/covers/distant-knocks.webp',
  'dva-derevyannyh-udara':'assets/covers/dva-derevyannyh-udara.webp',
  'ya-tvoya-zarya':'assets/covers/ya-tvoya-zarya.webp',
  'svet-u-okna':'assets/covers/svet-u-okna.webp',
  'ya-poranshe-ee5ab504':'assets/covers/ya-poranshe-remix.webp',
  'ya-poranshe-e64a3d3d':'assets/covers/ya-poranshe-mix.webp',
  'unfamiliar-window-progressive-mix':'assets/covers/unfamiliar-window-progressive-mix.webp',
  'december-enters-home':'assets/covers/december-enters-home.webp',
  'december-warm-lights':'assets/covers/december-awaits.webp',
  'december-awaits':'assets/covers/december-warm-lights.webp',
  '30-november-sister':'assets/covers/30-november-sister.webp',
  'happy-birthday-sister':'assets/covers/happy-birthday-sister.webp',
  'long-winter-remix':'assets/covers/long-winter-remix.webp',
  '01-winter-evening-light':'assets/covers/24-winter-evening-light.webp',
  '23-side-window':'assets/covers/23-side-window-square.webp',
  '21-the-mark-remains':'assets/covers/21-the-mark-remains-square.webp',
  '20-quiet-gratitude':'assets/covers/brand-20-quiet-gratitude.svg',
  'winter-evening-vocal-trance':'assets/covers/brand-winter-evening-vocal-trance.svg','servants-of-earth':'assets/covers/servants-of-earth-square.webp','this-quiet-hour-deep-slap-house-mix':'assets/covers/this-quiet-hour-square.webp','measured-groove':'assets/covers/measured-groove-square.webp','silent-house-trance':'assets/covers/silent-house-trance.jpg','wake-thanks-violin':'assets/covers/brand-wake-thanks-violin.svg','wake-thanks-ru-1':'assets/covers/wake-thanks-pencil-wide.webp','own-wave-trance-v9':'assets/covers/own-wave-trance-v10.webp','quiet-hour':'assets/covers/quiet-hour-v2.webp',pulse:'assets/aurora-coast-mobile.webp',chrono:'assets/landscape-kamchatka-stars-v3.webp'
 };
 const sessionArtwork={ '23-side-window':'assets/covers/brand-23-side-window.svg', '21-the-mark-remains':'assets/covers/brand-21-the-mark-remains.svg', '20-quiet-gratitude':'assets/covers/brand-20-quiet-gratitude.svg', 'long-winter-remix':'assets/covers/media-session/long-winter-remix.webp', '01-winter-evening-light':'assets/covers/media-session/24-winter-evening-light.webp', 'winter-evening-vocal-trance':'assets/covers/brand-winter-evening-vocal-trance.svg','servants-of-earth':'assets/covers/brand-servants-of-earth.svg','this-quiet-hour-deep-slap-house-mix':'assets/covers/media-session/this-quiet-hour-deep-slap-house-mix.webp','measured-groove':'assets/covers/brand-measured-groove.svg','silent-house-trance':'assets/covers/media-session/silent-house-trance.webp','wake-thanks-violin':'assets/covers/brand-wake-thanks-violin.svg','wake-thanks-ru-1':'assets/covers/media-session/wake-thanks-ru-1.webp','own-wave-trance-v9':'assets/covers/media-session/own-wave-trance-v9.webp','quiet-hour':'assets/covers/media-session/quiet-hour.webp',pulse:'assets/covers/media-session/explorations.webp',chrono:'assets/covers/media-session/explorations.webp' };
 const $=id=>document.getElementById(id),audio=$('audio'),list=$('tracks'),toggle=$('toggle'),seek=$('seek'),queue=$('queue-panel');
 let current=Math.max(0,tracks.findIndex(track=>!track.standalone)),requestId=0,buffering=false,failed=false;
 let playbackState='idle',playIntent=false,recoveryAttempts=0,recoveryTimer=0,pendingSeek=null,repeatMode='all';
 const TRACK_GAP_MS=2000;
 let gapTimer=0,gapNext=-1,queueGap=false;
 const format=n=>Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'—:—';
 const icon=name=>'<svg aria-hidden="true"><use href="#i-'+name+'"/></svg>';
 // A native audio resource spans each mobile queue. Track boundaries require no JS.
 const chaptersById = new Map();
 const touchPlayer = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
 const audioEnabled = location.hostname === 'music.annakam.ru';
 if (audioEnabled && touchPlayer && audio.canPlayType('audio/mp4')) {
  for (const [group, queue] of Object.entries(window.mobileQueues || {})) {
   const members = tracks.filter(track => trackGroup(track) === group && !track.standalone);
   if (members.length !== queue.chapters.length ||
       !members.every((track, i) => track.id === queue.chapters[i].id)) continue;
   queue.chapters.forEach((chapter, i) => chaptersById.set(chapter.id, {
    queue, start: chapter.start, end: queue.chapters[i + 1]?.start ?? queue.duration
   }));
  }
 }
 function chapterFor(index) { return chaptersById.get(tracks[index].id); }
 function fileFor(index) { return chapterFor(index)?.queue.file || tracks[index].file; }
 function elapsedInTrack() { return Math.min(trackDuration(), Math.max(0, audio.currentTime - (chapterFor(current)?.start || 0))); }
 function trackDuration() {
  const chapter = chapterFor(current);
  if (chapter) return Math.max(0, chapter.end - chapter.start - (chapter.queue.gap || 0));
  return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : tracks[current].duration;
 }
 function inQueueGap() {
  const chapter = chapterFor(current), gap = chapter?.queue.gap || 0;
  return Boolean(gap && chapter && audio.readyState && playIntent && !audio.paused && audio.currentTime >= chapter.end - gap && audio.currentTime < chapter.end);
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
 function cardEntry(t){return t?(t.id==='skolko-mirov-remix'?cards.get('skolko-mirov'):cards.get(t.id)):null;}
 let pendingBackgroundTrack=null;
 function message(text,retry=false,next=false){$('status-text').textContent=text;$('status').hidden=!text;$('retry').hidden=!retry;$('error-next').hidden=!next;}
 function clearRecovery(){clearTimeout(recoveryTimer);recoveryTimer=0;}
 function mediaErrorText(error){if(error?.name==='NotAllowedError')return 'Автозапуск запрещён браузером. Нажмите «Воспроизвести».';const code=audio.error?.code;if(code===2)return 'Передача MP3 прервалась. Можно повторить или перейти дальше.';if(code===3)return 'Не удалось декодировать MP3. Можно повторить или перейти дальше.';if(code===4||error?.name==='NotSupportedError')return 'Не удалось открыть MP3. Файл недоступен или формат не поддерживается. Можно повторить или перейти дальше.';if(error?.name==='TimeoutError')return 'Трек не загрузился вовремя. Можно повторить или перейти дальше.';return 'Не удалось включить трек. Проверьте соединение или перейдите дальше.';}
 function failPlayback(text){clearRecovery();clearGap();queueGap=false;playIntent=false;failed=true;playbackState='error';audio.pause();window.AnnaAtmosphere?.setAudioPlaying(false);setBuffer(false);message(text,true,true);update();}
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
 let descriptionResizeObserver;
 function syncDescriptionToggles(){
  document.querySelectorAll('.track').forEach(card=>{
   const d=card.querySelector('.track-description'),b=card.querySelector('.track-description-more');
   if(!d||!b)return;
   if(d.classList.contains('is-expanded')){b.hidden=false;return;}
   b.hidden=d.scrollHeight<=d.clientHeight+1;
  });
 }
 function render(){
  list.replaceChildren();$('experiments-tracks').replaceChildren();$('queue-tracks').replaceChildren();
  tracks.forEach((t,i)=>{
   const card=document.createElement('article');card.className='track reveal'+(t.id==='skolko-mirov-remix'?' version-hidden':'');card.dataset.id=t.id;
   const cover=document.createElement('div');cover.className='cover '+t.cover;
   cover.innerHTML='<span class="cover-number" aria-hidden="true">'+String(t.trackNumber||i+1).padStart(2,'0')+'</span><span class="cover-note" aria-hidden="true">makanna / ORIGINAL SOUND</span>'+(['december-enters-home','unfamiliar-window-progressive-mix'].includes(t.id)?'<span class="cover-orbit" aria-hidden="true"></span>':'');
   const artwork=document.createElement('img');artwork.className='cover-art';artwork.alt='';artwork.setAttribute('aria-hidden','true');artwork.width=1200;artwork.height=1200;artwork.loading='lazy';artwork.decoding='async';artwork.fetchPriority='low';artwork.src=coverImages[t.id]||'assets/aurora-coast-mobile.webp';cover.prepend(artwork);const view=document.createElement('button');view.type='button';view.className='cover-view';view.setAttribute('aria-label','Открыть обложку: '+t.title);view.addEventListener('click',()=>openCover(t.fullCover||(t.id==='navsegda-bass-wave'?'assets/covers/navsegda-bass-wave.webp':t.id==='skolko-mirov'?'assets/covers/skolko-mirov.webp':t.id==='svet-u-okna'?'assets/covers/svet-u-okna.webp':t.id==='ya-poranshe-ee5ab504'?'assets/covers/ya-poranshe-remix.webp':t.id==='ya-poranshe-e64a3d3d'?'assets/covers/ya-poranshe-mix.webp':artwork.src),t.title));cover.append(view);
   const word=document.createElement('span');word.className='cover-word';word.textContent=t.word;word.setAttribute('aria-hidden','true');cover.append(word);
   const playingLabel=document.createElement('span');
   playingLabel.className='track-playing-label';
   playingLabel.setAttribute('aria-hidden','true');
   playingLabel.textContent='Сейчас играет';
   const pairCard=t.id==='skolko-mirov';
   let play=null,versions=null;
   if(pairCard){
    versions=[];
    const group=document.createElement('div');group.className='cover-play-group';group.setAttribute('role','group');group.setAttribute('aria-label','Слушать оригинал или ремикс');
    for(const [vid,vlabel] of [['skolko-mirov','Оригинал'],['skolko-mirov-remix','Ремикс']]){
     const vt=tracks.find(x=>x.id===vid)||t;
     const item=document.createElement('div');item.className='cover-play-item';
     const lab=document.createElement('span');lab.className='cover-play-label';lab.textContent=vlabel;lab.setAttribute('aria-hidden','true');item.append(lab);
     const vb=document.createElement('button');vb.type='button';vb.className='cover-play';vb.dataset.play=vid;vb.dataset.versionId=vid;vb.dataset.label=vlabel;vb.dataset.title=vt.title;vb.setAttribute('aria-label','Слушать '+vlabel.toLowerCase()+' — '+vt.title);vb.innerHTML=icon('play');
     item.append(vb);group.append(item);versions.push(vb);
    }
    cover.append(group);play=versions[0];
   }else{
    play=document.createElement('button');play.className='cover-play';play.dataset.play=t.id;cover.append(play);
   }
   const info=document.createElement('div');info.className='track-info';
   const names=document.createElement('div'),tag=document.createElement('p'),title=document.createElement('h3'),description=document.createElement('p'),artist=document.createElement('p');
   tag.className='eyebrow';tag.textContent=t.tag;title.textContent=t.title;description.className='track-description';description.textContent=t.description;const descMore=document.createElement('button');descMore.type='button';descMore.className='track-description-more';descMore.textContent='Читать полностью';descMore.setAttribute('aria-expanded','false');descMore.hidden=true;descMore.addEventListener('click',()=>{const opened=description.classList.toggle('is-expanded');descMore.textContent=opened?'Свернуть':'Читать полностью';descMore.setAttribute('aria-expanded',String(opened));syncDescriptionToggles();});
   if(t.lyricsUrl){
    const links=document.createElement('span');
    links.className='lyrics-links';
    for(const [label,url] of [['Стихотворение на Стихи.ру',t.lyricsUrl],['Об авторстве строк',t.disputeUrl]]){
     const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;links.append(link);
    }
    description.append(' ',links);
   }
   artist.className='track-artist';artist.textContent='makanna';
   const eq=document.createElement('span');eq.className='track-equalizer';eq.setAttribute('aria-hidden','true');eq.innerHTML='<i></i><i></i><i></i>';eq.hidden=true;artist.append(eq);
   names.append(tag,title,playingLabel,description,descMore,artist);
   const tail=document.createElement('div');tail.className='track-tail';const duration=document.createElement('span');duration.className='track-duration';duration.textContent=format(t.duration)+' / MP3';
   const download=document.createElement('a');download.className='download';download.href=t.file;download.download=t.title+'.mp3';download.setAttribute('aria-label','Скачать '+t.title+' в MP3');download.title='Скачать MP3';download.innerHTML=icon('down');const shareButton=document.createElement('button');shareButton.type='button';shareButton.className='share-track';shareButton.textContent='Поделиться';shareButton.setAttribute('aria-label','Поделиться: '+t.title);shareButton.addEventListener('click',()=>share(t.title,shareUrl(t.id)));tail.append(duration,shareButton);if(audioEnabled)tail.append(download);
   info.append(names,tail);card.append(cover,info);(t.group==='experiments'?$('experiments-tracks'):list).append(card);cards.set(t.id,{card,play,eq,versions});
  });
  const mainCount=tracks.filter(track=>trackGroup(track)==='main').length;$('collection-count').textContent=$('track-count').textContent=$('nav-count').textContent=String(mainCount).padStart(2,'0');$('experiments-count').textContent=String($('experiments-tracks').childElementCount).padStart(2,'0');
  if(!descriptionResizeObserver&&'ResizeObserver'in window){descriptionResizeObserver=new ResizeObserver(syncDescriptionToggles);}
  document.querySelectorAll('.track-description').forEach(d=>descriptionResizeObserver?.observe(d));
  requestAnimationFrame(syncDescriptionToggles);
  window.AnnaAtmosphere?.observe();
 }
 function update(){
  renderQueue();
  const playing=playbackState==='playing',gapping=playbackState==='gap'||queueGap,pending=playIntent&&!playing&&!gapping,t=tracks[current];
  const active=playing||gapping||pending;
  document.body.classList.toggle('is-playing',playing||gapping);
  toggle.innerHTML=icon(active?'pause':'play');toggle.setAttribute('aria-label',active?'Пауза':'Воспроизвести');
  $('now-title').textContent=t.title;$('now-label').textContent=gapping?'ПАУЗА ПЕРЕД СЛЕДУЮЩЕЙ':playing?'СЕЙЧАС ИГРАЕТ':failed?'ОШИБКА ВОСПРОИЗВЕДЕНИЯ':pending?'ЗАГРУЗКА ТРЕКА':'ВЫБРАННЫЙ ТРЕК';
  $('player-cover').className='mini-cover '+t.cover;
  $('player-cover').style.backgroundImage=coverImages[t.id]?'url("'+coverImages[t.id]+'")':'';
  $('object-state').textContent=gapping?'ТИХАЯ ПАУЗА':playing?'ВЫ НА СВОЕЙ ВОЛНЕ':pending?'ТРЕК ЗАГРУЖАЕТСЯ':'ВАША ВОЛНА ЖДЁТ';
  document.querySelector('.sound-button').setAttribute('aria-label',active?'Пауза: '+t.title:'Слушать песни');
  document.querySelector('.core-play-icon').innerHTML=icon(active?'pause':'play');
  document.querySelector('.core-play-label').textContent=active?'Пауза':'Слушать';
  for(const track of tracks){
    const c=cards.get(track.id);if(!c)continue;
    const isActive=track===t||(Boolean(c.versions)&&(t.id==='skolko-mirov'||t.id==='skolko-mirov-remix'));
    c.card.classList.toggle('active',isActive);
    if(c.versions){
     for(const vb of c.versions){
      const vActive=vb.dataset.versionId===t.id;
      const vPlaying=vActive&&active;
      vb.classList.toggle('is-current',vActive);
      vb.classList.toggle('is-playing',vPlaying);
      vb.innerHTML=icon(vPlaying?'pause':'play');
      vb.setAttribute('aria-label',(vPlaying?'Пауза: ':'Слушать ')+vb.dataset.label.toLowerCase()+' — '+vb.dataset.title);
     }
    }else{
     c.play.innerHTML=icon(isActive&&active?'pause':'play');
     c.play.setAttribute('aria-label',(isActive&&active?'Пауза: ':'Слушать: ')+track.title);
    }
    c.eq.hidden=!isActive;
   }
  document.querySelectorAll('.queue-track').forEach(q=>{q.classList.toggle('active',q.dataset.play===t.id);q.setAttribute('aria-label',(q.dataset.play===t.id&&active?'Пауза: ':'Слушать: ')+tracks.find(x=>x.id===q.dataset.play).title);});
  if('mediaSession'in navigator){
   if(playing||gapping)navigator.mediaSession.playbackState='playing';
   else if(!playIntent)navigator.mediaSession.playbackState=
    playbackState==='idle'||playbackState==='ended'?'none':'paused';
  }
 }

 function updateTime(){
  syncChapter();
  const gapNow=inQueueGap();
  if(gapNow!==queueGap){queueGap=gapNow;update();}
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
  if (!audioEnabled) {
   const dialog = $('listen-on-site');
   $('listen-title').textContent = tracks[index].title;
   $('listen-link').href = 'https://music.annakam.ru/?track=' + encodeURIComponent(tracks[index].id);
   if (!dialog.open) dialog.showModal();
   return;
  }
  pendingBackgroundTrack=null;
  clearRecovery();
  clearGap();
  queueGap=false;
  const id=++requestId;failed=false;playIntent=true;recoveryAttempts=0;pendingSeek=null;playbackState='loading';message('');setBuffer(true);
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
 function pausePlayback(){pendingBackgroundTrack=null;requestId++;playIntent=false;clearRecovery();clearGap();queueGap=false;audio.pause();setBuffer(false);if(playbackState!=='error')playbackState='paused';message('');update();}
 function clearGap(){
  if(gapTimer){clearTimeout(gapTimer);gapTimer=0;}
  gapNext=-1;
 }
 function startGap(next){
  clearGap();
  gapNext=next;
  playbackState='gap';
  window.AnnaAtmosphere?.setAudioPlaying(false);
  setBuffer(false);
  gapTimer=setTimeout(()=>{
   const target=gapNext;
   gapTimer=0;gapNext=-1;
   if(target>=0&&playIntent)playTrack(target,{automatic:true});
  },TRACK_GAP_MS);
  update();
 }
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
  playTrack(current);
 });
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-play]');
  if(!button)return;
  const index=tracks.findIndex(t=>t.id===button.dataset.play);
  if(index===current&&!audio.paused){togglePlay();return;}
  playTrack(index);
 });
 toggle.addEventListener('click',togglePlay);
 $('prev').addEventListener('click',()=>{if(elapsedInTrack()>3){seekTrack(0);updateTime();}else{playTrack(stepInGroup(current,-1,true));}});
 $('next').addEventListener('click',()=>playTrack(stepInGroup(current,1,true)));
 $('hero-prev').addEventListener('click',()=>playTrack(stepInGroup(current,-1,true)));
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
  setBuffer(false);if(!failed&&playbackState!=='blocked'&&playbackState!=='loading'&&playbackState!=='recovering'){if(playIntent&&!audio.ended){playIntent=false;clearRecovery();message('Воспроизведение приостановлено системой. Нажмите «Воспроизвести», чтобы продолжить.');}else if(!playIntent)message('');playbackState='paused';}else if(!failed&&playbackState!=='blocked')message('');window.AnnaAtmosphere?.setAudioPlaying(false);update();});
 audio.addEventListener('playing',()=>{if(!playIntent||audio.paused)return;clearRecovery();playbackState='playing';window.AnnaAtmosphere?.setAudioPlaying(true);failed=false;setBuffer(false);message('');update();});
 window.addEventListener('anna-audio-context-state',event=>{if(event.detail?.state!=='running'&&playIntent&&playbackState==='playing'){requestId++;playIntent=false;clearRecovery();audio.pause();playbackState='blocked';setBuffer(false);message('Аудиосистема прервала звук. Нажмите «Воспроизвести», чтобы продолжить.');update();}});
 audio.addEventListener('play',update);
 function advanceEndedTrack(){
  if(!audio.ended||!playIntent)return false;
  if(gapTimer)return true;
  clearRecovery();
  const next=stepInGroup(current,1,repeatMode==='all');
  if(next>=0)startGap(next);
  else{
   playIntent=false;
   playbackState='ended';
   queueGap=false;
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
 function revealCurrentTrack(){
  const t=tracks[current];if(!t)return;
  const entry=cardEntry(t);if(!entry)return;
  const {card}=entry;
  if(card.hidden){search.value='';filter();}
  if(!queue.hidden)showQueue(false);
  const folder=$(trackGroup(t)==='experiments'?'experiments':'catalog');
  const scrollToCard=()=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const playerOpen=!player.classList.contains('player-hidden');
   const playerTop=playerOpen?player.getBoundingClientRect().top:window.innerHeight;
   const rect=card.getBoundingClientRect();
   const usable=Math.max(180,playerTop);
   const top=Math.max(0,window.scrollY+rect.top-Math.max(16,(usable-rect.height)/2));
   window.scrollTo({top,behavior:reduce?'auto':'smooth'});
   card.classList.remove('is-return-target');
   void card.offsetWidth;
   card.classList.add('is-return-target');
   clearTimeout(revealCurrentTrack.timer);
   revealCurrentTrack.timer=setTimeout(()=>card.classList.remove('is-return-target'),1900);
  };
  if(!folder.classList.contains('is-open')){
   setFolder(folder,true);
   const panel=folder.querySelector('.folder-panel');
   if(panel){panel.getBoundingClientRect();Promise.allSettled(panel.getAnimations().map(a=>a.finished)).then(scrollToCard);return;}
  }
  scrollToCard();
 }

 const playerDock=document.querySelector('.floating-player-dock');
 const playerShortcut=document.querySelector('.floating-player');
 const floatingReturn=document.querySelector('.floating-player-return');
 function closePlayerMenu(){if(playerDock)playerDock.classList.remove('is-menu-open');}
 function hidePlayer(){
  player.classList.add('player-hidden');
  playerShortcut.setAttribute('aria-expanded','false');
  playerShortcut.setAttribute('aria-label','Открыть плеер');
  closePlayerMenu();
  if(!queue.hidden)showQueue(false);
 }
 function showPlayer(){
  player.classList.remove('player-hidden');
  playerShortcut.setAttribute('aria-expanded','true');
  playerShortcut.setAttribute('aria-label','Свернуть плеер');
  closePlayerMenu();
 }
 playerShortcut.addEventListener('click',()=>{
  if(player.classList.contains('player-hidden')){
   if(matchMedia('(hover: none), (pointer: coarse)').matches&&!playerDock.classList.contains('is-menu-open')){playerDock.classList.add('is-menu-open');return;}
   showPlayer();
  }else hidePlayer();
 });
 function clearFloatingAfterAction(){if(playerDock)playerDock.classList.remove('is-after-action');}
 if(floatingReturn)floatingReturn.addEventListener('click',()=>{
  closePlayerMenu();
  if(playerDock)playerDock.classList.add('is-after-action');
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  revealCurrentTrack();
 });
 playerDock.addEventListener('pointerenter',clearFloatingAfterAction);
 playerDock.addEventListener('pointerleave',clearFloatingAfterAction);
 const playerReturn=$('player-return');
 if(playerReturn)playerReturn.addEventListener('click',revealCurrentTrack);
 document.addEventListener('click',event=>{
  if(!playerDock.classList.contains('is-menu-open')||playerDock.contains(event.target))return;
  closePlayerMenu();
 });
 $('player-collapse').addEventListener('click',()=>{hidePlayer();playerDock.classList.add('is-after-action');playerShortcut.focus({preventScroll:true});});
 let playerSwipe=null;
 player.addEventListener('pointerdown',event=>{
  if(event.pointerType==='mouse'&&event.button!==0)return;
  if(event.target.closest('button,a,input,select,textarea,.queue-panel'))return;
  playerSwipe={id:event.pointerId,y:event.clientY};
 });
 addEventListener('pointermove',event=>{
  if(!playerSwipe||event.pointerId!==playerSwipe.id)return;
  if(event.clientY-playerSwipe.y>=64){playerSwipe=null;hidePlayer();}
 },{passive:true});
 addEventListener('pointerup',()=>{playerSwipe=null;});
 addEventListener('pointercancel',()=>{playerSwipe=null;});
 hidePlayer();

 const homeShortcut=document.querySelector('.floating-home');function syncHomeShortcut(){homeShortcut.classList.toggle('is-visible',document.querySelector('.hero').getBoundingClientRect().bottom<=0);}addEventListener('scroll',syncHomeShortcut,{passive:true});addEventListener('resize',syncHomeShortcut);syncHomeShortcut();
 const heroSphere=document.querySelector('.sound-object');
 const sphereSlot=document.createElement('div');
 sphereSlot.className='sphere-placeholder';sphereSlot.hidden=true;heroSphere.before(sphereSlot);
 function syncFloatingSphere(){
  const floating=heroSphere.classList.contains('sphere-floating');
  const anchor=floating?sphereSlot:heroSphere;
  const shouldFloat=anchor.getBoundingClientRect().top<=16;
  playerDock.classList.toggle('is-visible',shouldFloat);
  if(!shouldFloat)closePlayerMenu();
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
 // Свайп по шару: вправо — следующий трек, влево — предыдущий.
 let sphereSwipe=null,sphereSwipeClickUntil=0;
 const sphereSwipeThreshold=width=>Math.max(32,Math.min(72,width*.2));
 const clearSphereSwipe=()=>{heroSphere.classList.remove('is-swiping','swipe-ready','swipe-next','swipe-prev');heroSphere.style.removeProperty('--sphere-swipe');sphereSwipe=null;};
 heroSphere.addEventListener('pointerdown',event=>{
  if(sphereSwipe||event.pointerType==='mouse'&&event.button!==0)return;
  sphereSwipeClickUntil=0;
  sphereSwipe={id:event.pointerId,startX:event.clientX,startY:event.clientY,dx:0,dy:0,width:heroSphere.getBoundingClientRect().width||200,horizontal:false,vertical:false};
 });
 addEventListener('pointermove',event=>{
  const swipe=sphereSwipe;
  if(!swipe||event.pointerId!==swipe.id)return;
  swipe.dx=event.clientX-swipe.startX;swipe.dy=event.clientY-swipe.startY;
  const ax=Math.abs(swipe.dx),ay=Math.abs(swipe.dy);
  if(!swipe.horizontal){
   if(swipe.vertical||Math.max(ax,ay)<7)return;
   if(ax<ay*1.2){swipe.vertical=true;return;}
   swipe.horizontal=true;heroSphere.classList.add('is-swiping');
  }
  const limit=Math.max(14,Math.min(34,swipe.width*.12));
  heroSphere.style.setProperty('--sphere-swipe',Math.max(-limit,Math.min(limit,swipe.dx*.34)).toFixed(1)+'px');
  heroSphere.classList.toggle('swipe-ready',ax>=sphereSwipeThreshold(swipe.width));
  heroSphere.classList.toggle('swipe-next',swipe.dx>0);
  heroSphere.classList.toggle('swipe-prev',swipe.dx<0);
 },{passive:true});
 const finishSphereSwipe=event=>{
  const swipe=sphereSwipe;
  if(!swipe||event.pointerId!==swipe.id)return;
  if(event.type==='pointerup'){swipe.dx=event.clientX-swipe.startX;swipe.dy=event.clientY-swipe.startY;}
  const swiped=event.type==='pointerup'&&swipe.horizontal&&Math.abs(swipe.dx)>=sphereSwipeThreshold(swipe.width)&&Math.abs(swipe.dx)>=Math.abs(swipe.dy)*1.2;
  const direction=swipe.dx>0?1:-1;
  clearSphereSwipe();
  if(swiped){sphereSwipeClickUntil=Date.now()+600;playTrack(stepInGroup(current,direction,true));}
 };
 addEventListener('pointerup',finishSphereSwipe,{passive:true});
 addEventListener('pointercancel',finishSphereSwipe,{passive:true});
 addEventListener('blur',()=>{if(sphereSwipe)clearSphereSwipe();});
 heroSphere.addEventListener('click',event=>{
  if(Date.now()>sphereSwipeClickUntil)return;
  sphereSwipeClickUntil=0;event.preventDefault();event.stopImmediatePropagation();
 },true);
 const search=$('search');
 const folderToggle=folder=>folder.id==='catalog'?(document.querySelector('.cloud-head .chest')||folder.querySelector('.folder-toggle')):folder.querySelector('.folder-toggle');
 function setFolder(folder, open) {
  if (open) {
   const previous=folder.parentElement.querySelector('.media-folder.is-open');
   if (previous && previous!==folder) setFolder(previous,false);
  }
  const toggle = folderToggle(folder);
  toggle.setAttribute('aria-expanded', String(open));
  folder.querySelector('.folder-panel').inert = !open;
  if(folder.id==='catalog' && !open && folder.classList.contains('is-open'))folder.classList.add('chest-closing');
  folder.classList.toggle('is-open', open);
  if(folder.id==='catalog')folder.dispatchEvent(new CustomEvent('chest-toggle',{detail:open}));
 }
 document.querySelectorAll('.media-folder').forEach(folder => {
  const toggle = folderToggle(folder);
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
   if (target===folder) folderToggle(folder).scrollIntoView({block:'center'});
  }
 }
 window.addEventListener('hashchange', revealFolderAnchor);
 document.querySelectorAll('a[href="#catalog"]').forEach(link=>link.addEventListener('click',()=>{
  const folder=$('catalog');
  setFolder(folder,true);
  folderToggle(folder).scrollIntoView({block:'center'});
 }));
 $('experiment-results').addEventListener('click', () => {
  setFolder($('experiments'), true);
  $('experiments').querySelector('.folder-toggle').scrollIntoView({block:'center'});
 });
 revealFolderAnchor();
 function filter(){const query=search.value.trim().toLocaleLowerCase();let count=0;tracks.forEach(t=>{const entry=cardEntry(t);if(!entry||t.id==='skolko-mirov-remix'||entry.card.dataset.id!==t.id)return;const card=entry.card;const check=t.id==='skolko-mirov'?[t,...tracks.filter(x=>x.id==='skolko-mirov-remix')]:[t];card.hidden=!check.some(x=>x.title.toLocaleLowerCase().includes(query));if(!card.hidden){count++;card.classList.remove('waiting');}});$('empty').hidden=count>0;$('experiment-results').hidden=!query || !$('experiments-tracks').querySelector('.track:not([hidden])');}
 search.addEventListener('input',filter);
 $('clear-search').addEventListener('click',()=>{search.value='';filter();search.focus();});
 function showQueue(open){queue.hidden=!open;$('queue').setAttribute('aria-expanded',String(open));$('queue').setAttribute('aria-label',open?'Закрыть очередь треков':'Открыть очередь треков');}

 $('queue').addEventListener('click',()=>showQueue(queue.hidden));
 $('close-queue').addEventListener('click',()=>{showQueue(false);$('queue').focus();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!queue.hidden){showQueue(false);$('queue').focus();}});
 document.addEventListener('click',e=>{if(!queue.hidden&&!queue.contains(e.target)&&!$('queue').contains(e.target))showQueue(false);});
 if('mediaSession'in navigator){const actions={play:()=>playTrack(current),pause:pausePlayback,previoustrack:()=>playTrack(stepInGroup(current,-1,true)),nexttrack:()=>playTrack(stepInGroup(current,1,true)),seekto:d=>{if(Number.isFinite(d.seekTime))seekTrack(d.seekTime);}};Object.entries(actions).forEach(([key,handler])=>{try{navigator.mediaSession.setActionHandler(key,handler);}catch{}});}
 addEventListener('resize',syncDescriptionToggles);
 setRepeatMode('all');
 render();
 const sharedTrack=new URL(location.href).searchParams.get('track');
 const sharedIndex=tracks.findIndex(track=>track.id===sharedTrack);
 if(sharedIndex>=0){
  current=sharedIndex;
  const card=cardEntry(tracks[current]).card;
  const folder=$(trackGroup(tracks[current])==='experiments'?'experiments':'catalog');
  setFolder(folder,true);
  // Measure the shared track once the folder has finished expanding.
  const panel=folder.querySelector('.folder-panel');
  panel.getBoundingClientRect();
  Promise.allSettled(panel.getAnimations().map(animation=>animation.finished))
   .then(()=>card.scrollIntoView({block:'center'}));
 }
 if(audioEnabled) audio.src=fileFor(current);
 if(chapterFor(current)){audio.loop=repeatMode==='all';audio.currentTime=chapterFor(current).start;}
 update();updateTime();updateMedia();document.body.classList.add('enhanced');
})();
