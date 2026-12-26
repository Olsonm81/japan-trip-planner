/* Tour: a friendly walkthrough. Load after motion.js; styles are in motion.css.
   Tour.start({steps?,onDone(finished)}) -> {stop}   Tour.stop()   Tour.seen()   Tour.reset()   Tour.steps
   Rings the first VISIBLE [data-tour="split|heart|deck|filters|map|ride|plan|hotels|cars|votes|costs|share|setup"]; a step without one (0.7 s) is dropped.
   Step: {name,title,text,view,hand:'tap'|'drag'|'swipe',kind}. Open dialogs are closed when the tour starts.
   Tour.before(name,step) may return a promise; by default it calls App.go(step.view) when the target is not on screen.
   The app opens it on the first visit (if(!Tour.seen())Tour.start()) and from a help button. */
(()=>{'use strict';
const KEY='japan-planner-tour-seen',calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const STEPS=[
  {name:'welcome',title:'Let’s plan Japan together',text:'This short tour shows how to pick places, see what rides cost and share your choices. It takes about a minute.',kind:'shinkansen'},
  {name:'split',view:'discover',hand:'drag',kind:'plane',title:'Share out your nights',text:'This picture is your whole trip, night by night. Drag the red sun to spend more nights in Okinawa or more on the mainland.'},
  {name:'heart',view:'discover',hand:'tap',kind:'car',title:'Tap a heart to say yes',text:'Heart every place you like. The planner uses your hearts to suggest how many nights to spend in each part of Japan.'},
  {name:'deck',view:'discover',hand:'swipe',kind:'localtrain',title:'Not sure? Swipe',text:'This shows one place at a time. Swipe right for love, left to skip, or up for maybe. There are buttons too.'},
  {name:'filters',view:'discover',kind:'bus',title:'Find what you fancy',text:'Search by name, choose an area, or show only things like food, free places and good ideas for a rainy day.'},
  {name:'map',view:'map',kind:'ferry',title:'See where everything is',text:'Each picture on the map is a place to go. Tap one to learn more. Pinch, or use plus and minus, to look closer.'},
  {name:'ride',view:'map',hand:'tap',kind:'car',title:'Check the ride and the price',text:'Tap here to see what it costs to reach each place by train or car. Open a place to see how long it takes.'},
  {name:'plan',view:'plan',kind:'shinkansen',title:'Your days, planned for you',text:'The places you heart are sorted into days here. Move anything you like, and check the total cost at the end.'},
  {name:'hotels',view:'plan',hand:'tap',kind:'shinkansen',title:'Pick hotels city by city',text:'Open a city to compare areas and typical prices a night. What you choose goes into the total cost.'},
  {name:'cars',view:'plan',hand:'tap',kind:'car',title:'Uber or a rental car?',text:'This compares both for your Okinawa days. The guide below it shows how to drive there with a US license.'},
  {name:'votes',view:'family',kind:'localtrain',title:'Everyone gets a vote',text:'Tap your own name before you start, so your hearts count as yours. The favourites everyone shares rise to the top.'},
  {name:'share',view:'family',hand:'tap',kind:'plane',title:'Send your votes',text:'All done? Tap here and send your picks in a text message. The person collecting them adds your votes to theirs.'},
  {name:'costs',view:'split',kind:'car',title:'Split what you spend',text:'Add what someone paid and see who owes whom. It also suggests who should pay for each ride.'},
  {name:'setup',kind:'bus',title:'Make it your own trip',text:'Set your dates, how many people are going and their names. You can keep a separate plan for each trip.'},
  {name:'finish',title:'You are ready to go',text:'Start by tapping a few hearts. Nothing gets booked, so you can change your mind as often as you like.',kind:'shinkansen'}];
const vis=e=>{if(!e||!e.isConnected||e.closest('dialog:not([open]),[hidden]'))return false;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&getComputedStyle(e).visibility!=='hidden'};
const find=n=>[...document.querySelectorAll(`[data-tour~="${n}"]`)].find(vis)||null;
const HAND='<svg viewBox="0 0 44 52" width="44" height="52"><path d="M14 27V8a4.5 4.5 0 0 1 9 0v13l11 3q6 2 5 9l-2 9q-1.5 7-8 7h-8q-4.5 0-7.5-4L4 32q-1.5-4 2-5 3-1 5 2z" fill="#fff" stroke="#171E4B" stroke-width="2.6" stroke-linejoin="round"/><path d="M23 21v7M28.5 23v6" stroke="#171E4B" stroke-width="2" stroke-linecap="round"/></svg>';
let now=null;
function start(o={}){
  if(now)now.stop();
  const list=(o.steps||Tour.steps).map(s=>({...s})),back=document.activeElement,d=document.createElement('dialog');
  document.querySelectorAll('dialog[open]').forEach(x=>x.close&&x.close());
  d.className='tr';d.setAttribute('aria-labelledby','tr-h');d.setAttribute('aria-describedby','tr-p');
  d.innerHTML=`<div class="tr-hole none"></div><div class="tr-hand" aria-hidden="true" hidden>${HAND}</div><div class="tr-card"><div class="tr-pic"></div><div class="tr-in"><h2 id="tr-h" tabindex="-1"></h2><p id="tr-p"></p></div><div class="tr-prog" aria-hidden="true"><div class="tr-veh"><span></span></div></div><div class="tr-btns"><button type="button" class="s">Skip the tour</button><button type="button" class="b">Back</button><button type="button" class="n">Next</button></div></div>`;
  document.body.append(d);if(d.showModal)d.showModal();else d.setAttribute('open','');
  const q=s=>d.querySelector(s),hole=q('.tr-hole'),card=q('.tr-card'),hand=q('.tr-hand'),pic=q('.tr-pic'),h=q('h2'),p=q('p'),prog=q('.tr-prog'),veh=q('.tr-veh'),next=q('.n'),prev=q('.b'),skip=q('.s');
  let i=-1,el=null,raf=0,key=0,dead=false,hk='',ck='',side='',swipe=null,art=null,anim=null,busy=false;
  const dots=()=>{prog.querySelectorAll('i').forEach(x=>x.remove());list.forEach((s,n)=>{const x=document.createElement('i');x.style.left=n/(list.length-1||1)*100+'%';x.className=n<=i?'on':'';prog.append(x)});prog.append(veh);veh.style.transform=`translateX(${i/(list.length-1||1)*100}%)`};
  // follow the target every frame, so scrolling, turning the phone and late layout all just work
  function track(){
    if(dead)return;if(!d.isConnected)return close(false);raf=requestAnimationFrame(track);const W=d.clientWidth,H=d.clientHeight,m=12;if(el&&!vis(el))el=find(list[i].name);
    let r=null;if(el){const b=el.getBoundingClientRect(),pad=6,x=Math.max(9,b.left-pad),y=Math.max(9,b.top-pad);r={x,y,w:Math.max(20,Math.min(W-9,b.right+pad)-x),h:Math.max(20,Math.min(H-9,b.bottom+pad)-y)}}
    const s=r?[r.x,r.y,r.w,r.h].map(Math.round).join():'none'+W+H;if(s!==hk){hk=s;const z=r||{x:W/2,y:H*.4,w:0,h:0};hole.style.transform=`translate(${Math.round(z.x)}px,${Math.round(z.y)}px)`;hole.style.width=Math.round(z.w)+'px';hole.style.height=Math.round(z.h)+'px'}hole.classList.toggle('none',!r);
    const cw=card.offsetWidth,ch=card.offsetHeight;let x=(W-cw)/2,y=(H-ch)/2;
    if(r){const room={below:H-r.y-r.h-ch-26,above:r.y-ch-26,right:W-r.x-r.w-cw-26,left:r.x-cw-26},order=W<700?['below','above']:['below','right','left','above'];if(!(room[side]>=-2))side=order.find(k=>room[k]>=0)||(r.y+r.h/2>H/2?'top':'bottom');
      x=r.x+r.w/2-cw/2;if(side==='below')y=r.y+r.h+18;else if(side==='above')y=r.y-ch-18;else if(side==='right'){x=r.x+r.w+18;y=r.y+r.h/2-ch/2}else if(side==='left'){x=r.x-cw-18;y=r.y+r.h/2-ch/2}else y=side==='top'?m:H-ch-m}
    x=Math.round(Math.max(m,Math.min(W-cw-m,x)));y=Math.round(Math.max(m,Math.min(H-ch-m,y)));const c=x+','+y;if(c!==ck){ck=c;if(!swipe)card.style.transform=`translate(${x}px,${y}px)`;card._x=x;card._y=y}
    if(!hand.hidden&&r){hand.style.left=Math.round(r.x+r.w/2-16)+'px';hand.style.top=Math.round(r.y+Math.min(r.h/2,H-60)-6)+'px'}}
  function gesture(t){anim&&anim.cancel();anim=null;hand.hidden=!t||!el;if(hand.hidden)return;if(calm()){hand.style.transform='none';return}const w=Math.min(70,el.offsetWidth/3);
    const f=t==='tap'?[{transform:'translate(10px,16px)',opacity:0},{transform:'translate(4px,6px)',opacity:1,offset:.3},{transform:'translate(0,0) scale(.86)',opacity:1,offset:.5},{transform:'translate(4px,6px)',opacity:1,offset:.68},{transform:'translate(10px,16px)',opacity:0}]
      :t==='drag'?[{transform:'none',opacity:0},{transform:'scale(.9)',opacity:1,offset:.15},{transform:`translateX(${w}px) scale(.9)`,opacity:1,offset:.42},{transform:`translateX(${-w}px) scale(.9)`,opacity:1,offset:.78},{transform:'none',opacity:0}]
      :[{transform:`translateX(${-w/2}px)`,opacity:0},{transform:`translateX(${-w/2}px) scale(.9)`,opacity:1,offset:.2},{transform:`translateX(${w}px) rotate(14deg) scale(.9)`,opacity:1,offset:.6},{transform:`translateX(${w*1.3}px) rotate(18deg)`,opacity:0,offset:.78},{transform:`translateX(${w}px)`,opacity:0}];
    anim=hand.animate(f,{duration:t==='tap'?1500:2600,iterations:Infinity,easing:'ease-in-out'})}
  async function show(n,dir=1){
    if(dead||n<0)return;if(n>=list.length)return close(true);const k=++key,s=list[n],plain=s.name==='welcome'||s.name==='finish';busy=true;let t=null;
    try{await Tour.before(s.name,s)}catch(e){}if(dead||k!==key)return;
    if(!plain){for(let a=0;!(t=find(s.name))&&a<9;a++){await wait(80);if(dead||k!==key)return}
      if(!t){list.splice(n,1);if(n<=i)i--;return show(dir>0?n:n-1,dir)}
      const b=t.getBoundingClientRect(),H=innerHeight;if(b.top<90||b.bottom>H-90){t.scrollIntoView({block:b.height>H*.55?'start':H<760&&b.height<H*.4?'start':'center',inline:'nearest',behavior:'instant'});const c=t.getBoundingClientRect();if(c.top<100&&b.height<H*.8)scrollBy({top:c.top-Math.min(150,H*.18),behavior:'instant'})}
      if(b.left<0||b.right>innerWidth)t.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'})}
    const first=i<0;veh.classList.toggle('back',n<i);i=n;el=t;side='';h.textContent=s.title;p.textContent=s.text;
    art&&art.destroy();art=null;pic.innerHTML='';const M=window.Motion;if(plain&&M)art=M.strip(pic,{kind:s.kind});
    if(M)veh.firstChild.innerHTML=M.vehicle(s.kind||'car',1);else veh.firstChild.innerHTML='<b style="display:block;width:16px;height:16px;border-radius:50%;background:#F04A2E"></b>';
    prev.hidden=n===0;skip.hidden=n===list.length-1;next.textContent=n===0?'Show me':n===list.length-1?'Start planning':'Next';
    if(first){dots();track();requestAnimationFrame(()=>requestAnimationFrame(()=>{hole.classList.add('go');card.classList.add('go')}))}else dots();
    if(!calm())q('.tr-in').animate([{opacity:0,transform:`translateX(${dir*22}px)`},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
    gesture(plain?'':s.hand);h.focus({preventScroll:true});busy=false}
  const go=v=>{if(!busy)show(i+v,v)};
  function close(finished){if(dead)return;dead=true;key++;cancelAnimationFrame(raf);anim&&anim.cancel();art&&art.destroy();removeEventListener('keydown',keys,true);if(d.open&&d.close)d.close();d.remove();if(now===api)now=null;try{localStorage.setItem(KEY,'1')}catch(e){}
    if(back&&back.isConnected&&back.focus)back.focus({preventScroll:true});if(finished&&window.Motion)Motion.confetti();if(o.onDone)o.onDone(!!finished)}
 
  function keys(e){if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(k==='Escape')close(false);else if(k==='ArrowRight'||k==='Enter'&&e.target.tagName!=='BUTTON')go(1);else if(k==='ArrowLeft')go(-1);else{return}e.preventDefault();e.stopPropagation()}
  addEventListener('keydown',keys,true);d.addEventListener('cancel',e=>{e.preventDefault();close(false)});
  next.onclick=()=>go(1);prev.onclick=()=>go(-1);skip.onclick=()=>close(false);
  d.addEventListener('click',e=>{e.stopPropagation();if(card.contains(e.target)||!el)return;const r=el.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)go(1)});
  card.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.target.closest('button'))return;swipe={x:e.clientX,y:e.clientY,d:0};card.classList.remove('go');card.setPointerCapture(e.pointerId)});
  card.addEventListener('pointermove',e=>{if(!swipe)return;swipe.d=e.clientX-swipe.x;const lim=i===0&&swipe.d>0?.2:.9;card.style.transform=`translate(${card._x+swipe.d*lim}px,${card._y}px) rotate(${swipe.d/45}deg)`});
  const up=e=>{if(!swipe)return;const v=swipe.d;swipe=null;card.classList.add('go');card.style.transform=`translate(${card._x}px,${card._y}px)`;if(e.type==='pointerup'&&Math.abs(v)>55)go(v<0?1:-1)};card.addEventListener('pointerup',up);card.addEventListener('pointercancel',up);
  const api={stop:()=>close(false)};now=api;show(0);return api}
const Tour=window.Tour={start,steps:STEPS,stop(){now&&now.stop()},seen(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}},reset(){try{localStorage.removeItem(KEY)}catch(e){}},
  before(name,step){const v=step&&step.view;if(v&&!find(name)&&window.App&&App.go)return App.go(v)}};
})();
