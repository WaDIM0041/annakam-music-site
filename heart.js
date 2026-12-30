(()=>{
const box=document.querySelector('#catalog'),gate=document.querySelector('.cloud-head .chest')||box.querySelector('.chest'),dialog=document.querySelector('#universe'),button=dialog.querySelector('button'),canvas=dialog.querySelector('canvas'),ctx=canvas.getContext('2d'),cards=[...box.querySelectorAll('#tracks .track')];
const footer=document.querySelector('.site-footer');
const footerAnchor=document.createComment('site footer');
footer.before(footerAnchor);
const scene=document.createElement('div');
scene.className='universe-scene';
scene.append(canvas,button);
dialog.prepend(scene);
function openUniverse(){
 dialog.append(footer);
 dialog.showModal();
 document.documentElement.classList.add('universe-ready');
 document.documentElement.classList.remove('intro-boot');
 button.focus({preventScroll:true});
}
document.querySelectorAll('.footer-home,.floating-home,.studio-brand[href="#"]').forEach(link=>link.addEventListener('click',event=>{
 if(dialog.open){
  if(!link.closest('#universe'))return;
  event.preventDefault();
  button.focus({preventScroll:true});
  return;
 }
 event.preventDefault();
 if(location.hash) history.replaceState(null,'',location.pathname+location.search);
 window.scrollTo({top:0,behavior:quiet()?'auto':'smooth'});
}));
const tau=2*Math.PI,reduce=matchMedia('(prefers-reduced-motion: reduce)'),quiet=()=>reduce.matches||document.body.classList.contains('motion-off');
const n=cards.length;
dialog.querySelector('.tally').textContent=n+' '+(n%100>=11&&n%100<=14?'треков':n%10===1?'трек':n%10>=2&&n%10<=4?'трека':'треков');
let W,H,R,X,Y,px=0,py=0,tx=0,ty=0,seed=12,raf,last=0,start=null,sky,galaxy;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
function layer(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function glow(c,x,y,r,color,strength=1){
 const g=c.createRadialGradient(x,y,0,x,y,r);
 for(const [p,a] of [[0,1],[.08,.75],[.24,.32],[.56,.09],[1,0]])g.addColorStop(p,'rgba('+color+','+a*strength+')');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function flare(c,x,y,r,gold){
 c.save();c.translate(x,y);
 glow(c,0,0,r*6,gold?'255,155,48':'75,191,255',.8);
 c.fillStyle=gold?'#fff5ce':'#dfffff';
 c.beginPath();c.arc(0,0,r*.62,0,tau);c.fill();
 for(let i=0;i<4;i++){c.beginPath();c.moveTo(-r*.36,0);c.lineTo(0,-r*(i%2?3:4));c.lineTo(r*.36,0);c.fill();c.rotate(Math.PI/2)}
 c.restore()
}
const rings=[[1,.28,-.26],[.84,.39,.39],[.68,.46,-.62],[.48,.61,.2]];
function orbit(i,t){let [r,b,a]=rings[i],x=r*Math.cos(t),y=r*b*Math.sin(t);return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]}
function resize(){
 seed=15;W=scene.clientWidth;H=scene.clientHeight;X=W/2;Y=H*(W<600?.515:.494);R=Math.min(W*.46,H*.49);
 const d=Math.min(devicePixelRatio,1.7);canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 sky=layer(W,H);let c=sky.getContext('2d');
 for(let i=0;i<W*H/600;i++){let x=W*rand(),y=H*rand();c.fillStyle='rgba(200,232,255,'+(.15+rand()*.65)+')';let s=rand()**3*1.6+.45;c.fillRect(x,y,s,s)}
 galaxy=layer(1800,1200);c=galaxy.getContext('2d');c.translate(900,600);c.globalCompositeOperation='lighter';
 for(let i=0;i<27000;i++){
  const t=rand()**.85,a=t*5.65+(i%2)*Math.PI+(rand()+rand()+rand()-1.5)*.49;
  let x=t*Math.cos(a),y=t*Math.sin(a)*.37;
  const u=(x*.961+y*.276)*750,v=(y*.961-x*.276)*750;
  const gold=rand()<.48;
  if(i<520)glow(c,u,v,25+rand()*95,gold?'247,125,41':'22,104,219',.019);
  let s=.5+rand()**6*2.7;
  c.fillStyle=(gold?'rgba(255,191,108,':'rgba(145,215,255,')+rand()**2*.72+')';c.fillRect(u,v,s,s);
 }
 draw(performance.now())
}
function draw(now){
 if(!dialog.open||document.hidden)return;
 cancelAnimationFrame(raf);
 if(now-last<30&&!quiet()){raf=requestAnimationFrame(draw);return}
 last=now;px+=(tx-px)*.055;py+=(ty-py)*.055;
 const t=quiet()?0:now/1000,progress=start===null?0:Math.min(1,Math.max(0,(now-start)/1480)),p=gathering?1-progress:progress,gather=Math.min(1,p/.46),burst=Math.max(0,(p-.46)/.54);
 const k=(1-gather*gather)+burst*2.8;
 ctx.clearRect(0,0,W,H);ctx.drawImage(sky,0,0);
 ctx.save();ctx.translate(X+px*10,Y+py*8);ctx.globalCompositeOperation='lighter';
 ctx.save();ctx.rotate(Math.sin(t*.16)*.09);ctx.scale(k,k);ctx.globalAlpha=1-burst;
 ctx.drawImage(galaxy,-R*1.2,-R*.8,R*2.4,R*1.6);
 for(let i=0;i<4;i++){
  let [r,b,a]=rings[i];ctx.lineWidth=.85;ctx.strokeStyle=i%2?'#ffcd8299':'#8de6ff88';ctx.beginPath();ctx.ellipse(0,0,R*r,R*r*b,a,0,tau);ctx.stroke();
 }
 const points=[];
 for(let j=0;j<n;j++){
  const i=j%4,m=Math.ceil((n-i)/4),angle=(Math.floor(j/4)+.19*i)*tau/m+t*(i%2?-.048:.034)*(1+i*.36);
  const [x,y]=orbit(i,angle);points.push([x*R,y*R])
 }
 ctx.strokeStyle='#aeecff38';ctx.lineWidth=.8;
 points.forEach(([x,y],j)=>{if(j%4===3)return;let [u,v]=points[j+1]||[0,0];if(Math.hypot(u-x,v-y)<R*.53){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}});
 points.forEach(([x,y],j)=>flare(ctx,x,y,(Math.min(R/110,4.6)+1.2)*(.76+.25*Math.sin(j*3.7)+.18*Math.sin(t*1.8+j*4)),j%2));
 ctx.restore();
 let pulse=1+.07*Math.sin(t*2),size=Math.max(36,R*.166)*pulse;
 glow(ctx,0,0,size*4.7,'255,146,49',.69);glow(ctx,0,0,size*2,'255,179,73');
 ctx.save();ctx.scale(1,.035);glow(ctx,0,0,size*5.7,'255,164,68');ctx.restore();
 ctx.save();ctx.scale(.065,1);glow(ctx,0,0,size*2.8,'255,222,132');ctx.restore();
 for(let j=0;j<16;j++){
  const a=j*tau/16,r=j%2?.185:j%4?.54:1;
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*r*size,Math.sin(a)*r*size);
  let b=a+tau/16,q=(j+1)%2?.185:(j+1)%4?.54:1;
  ctx.lineTo(Math.cos(b)*q*size,Math.sin(b)*q*size);ctx.fillStyle=j%2?'#ffda88':'#fffbea';ctx.fill()
 }
 if(p)glow(ctx,0,0,Math.max(W,H)*.8,'255,224,166',Math.exp(-((p-.48)**2)/.005));
 ctx.restore();
 if(progress===1){
  start=null;
  if(!gathering){dialog.close();return}
  gathering=false;
 }
 if(!quiet()||start!==null)raf=requestAnimationFrame(draw)
}
let gathering=false;
function gather(event){
 if(dialog.open || !box.classList.contains('is-open'))return;
 // Only an explicit close returns to the stars. Switching folders stays inline.
 const fromBottom=event.currentTarget!==gate;
 if(fromBottom)event.stopImmediatePropagation();
 const instant=quiet();
 const covers=instant?[]:cards.flatMap(card=>{
  if(card.hidden)return [];
  const img=card.querySelector('.cover-art');
  if(!img)return [];
  const rect=img.getBoundingClientRect();
  return rect.width && rect.bottom>0 && rect.top<innerHeight && img.naturalWidth ? [{img,rect}] : [];
 });
 px=py=tx=ty=0;
 gathering=!instant;
 start=instant?null:performance.now();
 dialog.classList.remove('depart','revealing');
 openUniverse();
 resize();
 // Close the original folder behind the modal, without its scroll-to-toggle.
 if(fromBottom)gate.click();
 window.scrollTo({top:0,behavior:'instant'});
 if(instant)return;
 canvas.animate([{opacity:0},{opacity:1}],{duration:420});
 button.animate([{opacity:0},{offset:.55,opacity:0},{opacity:1}],{duration:1360});
 covers.forEach(({img,rect},i)=>{
  const ghost=img.cloneNode(false);
  ghost.className='returning-cover';
  ghost.loading='eager';
  Object.assign(ghost.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});
  dialog.append(ghost);
  const x=X-rect.left-rect.width/2,y=Y-rect.top-rect.height/2;
  const flight=ghost.animate([
   {transform:'none',opacity:1},
   {offset:.67,transform:'translate('+(x*.73+(i%2?34:-34))+'px,'+y*.73+'px) scale(.24) rotate('+(i%2?14:-14)+'deg)',opacity:.95},
   {transform:'translate('+x+'px,'+y+'px) scale(.015)',opacity:0}
  ],{duration:710,delay:Math.min(90,i*35),easing:'cubic-bezier(.36,0,.62,1)',fill:'both'});
  flight.finished.finally(()=>ghost.remove());
 });
}
gate.addEventListener('click',gather,true);
box.querySelector('.folder-close').addEventListener('click',gather,true);
function enter(){
 if(start!==null)return;
 start=performance.now();
 dialog.classList.add('depart');
 const reveal=()=>{
  dialog.classList.add('revealing');
  if(!box.classList.contains('is-open'))gate.click();
  window.scrollTo({top:0,behavior:'instant'});
 };
 if(quiet()){reveal();dialog.close();start=null;return}
 scene.animate([{opacity:1},{offset:.46,opacity:1},{opacity:0}],{duration:1480});
 setTimeout(reveal,650);draw(start)
}
button.addEventListener('click',enter);
dialog.addEventListener('cancel',e=>{e.preventDefault();enter()});
button.addEventListener('pointermove',e=>{tx=e.clientX/W*2-1;ty=e.clientY/H*2-1});
dialog.addEventListener('close',()=>{
 cancelAnimationFrame(raf);
 footerAnchor.after(footer);
 if(location.hash==='#about') document.getElementById('about')?.scrollIntoView({behavior:'instant'});
});
window.addEventListener('resize',()=>{if(dialog.open)resize()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&dialog.open)draw(performance.now())});
function showIntro(){
 if(dialog.open || new URLSearchParams(location.search).has('track') || !['', '#about', '#main', '#top'].includes(location.hash))return;
 dialog.classList.remove('depart','revealing');
 openUniverse();
 resize();
}
try{showIntro()}finally{
 document.documentElement.classList.add('universe-ready');
 document.documentElement.classList.remove('intro-boot');
}
})();
