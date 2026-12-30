(() => {
 const folder = document.getElementById('catalog');
 const chest = document.querySelector('.cloud-head .chest') || folder.querySelector('.chest');
 const chips = [...chest.querySelectorAll('.chest-chip')];
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const animated = () => !reduced.matches && !document.body.classList.contains('motion-off');
 let visible = false, frame = 0, pointer = null;
 function wake() {
  const awake = visible && !document.hidden;
  chest.classList.toggle('sky-awake', awake);
  chest.classList.toggle('chest-awake', awake && !folder.classList.contains('is-open'));
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(chest);
 document.addEventListener('visibilitychange',wake);
 function attract() {
  frame=0;
  const box=chest.getBoundingClientRect();
  for(const chip of chips){
   const dx=pointer ? pointer.x-box.left-chip.offsetLeft-chip.offsetWidth/2 : 0;
   const dy=pointer ? pointer.y-box.top-chip.offsetTop-chip.offsetHeight/2 : 0;
   const strength=Math.min(.28,16/Math.max(1,Math.hypot(dx,dy)));
   chip.style.setProperty('--pull-x',dx*strength+'px');
   chip.style.setProperty('--pull-y',dy*strength+'px');
  }
 }
 chest.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||!animated()||folder.classList.contains('is-open'))return;
  pointer={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(attract);
 });
 chest.addEventListener('pointerleave',()=>{pointer=null;if(!frame)frame=requestAnimationFrame(attract)});
 const flights=new Set();
 let closingTimer=0, revealTimer=0, openingTimer=0;
 function clearFlights(){for(const flight of flights){flight.cancel()}flights.clear()}
 folder.addEventListener('chest-toggle',e=>{
  clearFlights();
  clearTimeout(closingTimer);
  clearTimeout(revealTimer);
  clearTimeout(openingTimer);
  const open=e.detail;
  if(open){
   folder.classList.remove('chest-closing','chest-lowering','chest-opening');
   if(animated()){
    folder.getBoundingClientRect();
    folder.classList.add('chest-opening');
    openingTimer=setTimeout(()=>folder.classList.remove('chest-opening'),2200);
   }
  }else{
   folder.classList.remove('chest-opening');
   if(animated()){
    closingTimer=setTimeout(()=>{
     folder.classList.add('chest-lowering');
     revealTimer=setTimeout(()=>{
      folder.classList.remove('chest-closing','chest-lowering');
      wake();
     },850);
    },1250);
   }else folder.classList.remove('chest-closing','chest-lowering');
  }
  wake();
  chest.setAttribute('aria-label',open?'Закрыть Вселенную Звука':'Открыть Вселенную Звука');
  if(!animated())return;
  const cards=[...folder.querySelectorAll('#tracks .track:not([hidden]) .cover-art')];
  chips.forEach((chip,i)=>{
   const dest=cards[i]?.getBoundingClientRect(), src=chip.getBoundingClientRect();
   if(!dest||!dest.width||dest.top>innerHeight*1.8||dest.bottom<0)return;
   const ghost=chip.firstElementChild.cloneNode();
   ghost.className='chest-ghost';ghost.alt='';ghost.setAttribute('aria-hidden','true');
   Object.assign(ghost.style,{top:src.top+'px',left:src.left+'px',width:src.width+'px',height:src.height+'px'});
   document.body.append(ghost);
   const path=[{transform:'rotate('+chip.style.getPropertyValue('--r')+')',opacity:0},
    {offset:.18,opacity:.95},
    {transform:'translate('+(dest.left-src.left)+'px,'+(dest.top-src.top)+'px) scale('+dest.width/src.width+','+dest.height/src.height+')',opacity:0}];
   const flight=ghost.animate(path,{duration:open?760:740,delay:open?660+i*24:i*28,easing:'cubic-bezier(.25,.7,.25,1)',direction:open?'normal':'reverse',fill:'both'});
   flights.add(flight);
   flight.finished.catch(()=>{}).finally(()=>{ghost.remove();flights.delete(flight)});
  });
 });
 chest.setAttribute('aria-label', folder.classList.contains('is-open')?'Закрыть Вселенную Звука':'Открыть Вселенную Звука');

 const loader=document.querySelector('.chest-loader');
 const assetsReady=Promise.race([
  Promise.allSettled(chips.map(chip=>chip.firstElementChild.decode())),
  new Promise(resolve=>setTimeout(resolve,2500))
 ]);
 const minimumDisplay=new Promise(resolve=>setTimeout(resolve,reduced.matches?0:1500));
 Promise.all([assetsReady,minimumDisplay]).then(()=>{
  if(reduced.matches){loader.remove();return}
  loader.classList.add('flashing');
  setTimeout(()=>{
   loader.classList.add('ready');
   setTimeout(()=>loader.remove(),550);
  },580);
 });
})();
