/* Motion: moving cars, trains, planes and ferries. Plain script; travel and journey need Leaflet.
   Uses window.SPRITES when present (frame 0 faces right, counter-clockwise), else drawings.
   The strip always uses drawings and so do trains in pick; sprites are for the map.
   kind: car taxi | shinkansen | limited local train | plane flight | ferry boat | bus | walk

   travel(map,{path,kind,label,color,duration,onDone, doneLabel,round,follow,delay}) -> {stop,pause,resume,settle,arrived}
     label: text, or label(u) for a running price (u 0..1, 0..2 with round:true). Fit the map first, or pass follow:true.
     Both stay until stop(); settle() keeps only the line. Two-point plane and ferry paths become an arc.
   journey(map,[{path,kind,from,to,minutes,price|fare (yen number or text),service,color}],{onLeg(i,leg),onDone,onStop}) -> {stop,pause,resume,next}
     Draws its own caption panel in the map container and adds class mo-playing there (hides .ctl .bl .jump).
     onDone runs at the summary card or on early close. With reduced motion the person taps Next for each ride.
   pick(el,{kind,text}): el is a card or button.
   strip(el,{kind,from,to,price,minutes}) -> {destroy}
   burst(el)  confetti()  count(el,from,to,fmt)  vehicle(kind,cars) -> HTML  time(minutes) -> "2 h 15 min"
   reveal(container): call after each render; children whose data-id was seen before do not animate again. */
(()=>{'use strict';
const INK='#171E4B',RED='#D2321A',calmQ=matchMedia('(prefers-reduced-motion: reduce)'),calm=()=>calmQ.matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KIND={taxi:'car',uber:'car',limited:'localtrain',local:'localtrain',train:'localtrain',subway:'localtrain',flight:'plane',boat:'ferry'};
const COL={car:RED,shinkansen:'#24407F',localtrain:'#1F8A4C',plane:'#4B5274',ferry:'#0A7F8F',bus:'#C9700A',walk:'#7A4E2A'};
const K=k=>{k=String(k||'').toLowerCase();return KIND[k]||(COL[k]?k:'car')};
const yen=p=>typeof p==='number'?(p?'¥'+Math.round(p).toLocaleString('en-US'):'Free'):String(p??'');
const time=n=>{n=Math.round(+n);if(!n)return'';const h=Math.floor(n/60),m=n%60;return[h?h+' h':'',m?m+' min':''].filter(Boolean).join(' ')};
const sprite=k=>{const s=(window.SPRITES||{})[k];return s&&s.src&&s.frames?s:null};
const div=(c,h)=>{const d=document.createElement('div');d.className=c;if(h!=null)d.innerHTML=h;return d};

/* ---------- vehicles, side view, facing right ---------- */
const svg=(w,h,b,c='')=>`<svg class="${c}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${b}</svg>`;
const wins=(x,n,step,y,w,h,f='#2A3766')=>{let s='';for(let i=0;i<n;i++)s+=`<rect x="${x+i*step}" y="${y}" width="${w}" height="${h}" rx="1.4" fill="${f}"/>`;return s};
const wheel=(x,y,r)=>`<g class="mo-w"><circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x}" cy="${y}" r="${r*.52}" fill="#F6F8F7"/><path d="M${x-r*.5} ${y}h${r}M${x} ${y-r*.5}v${r}" stroke="${INK}" stroke-width="1.1"/></g>`;
const ST=`stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"`,bog=(...x)=>x.map(a=>`<path d="M${a} 27h15v2.6h-15z" fill="${INK}"/><circle cx="${a+3.5}" cy="29" r="2.6" fill="#8791AD" stroke="${INK}"/><circle cx="${a+11.5}" cy="29" r="2.6" fill="#8791AD" stroke="${INK}"/>`).join('');
const P={
  shinH:svg(98,33,`<path d="M.8 4.5H44C62 4.5 78 12 93 22q4 3 1 5.5H.8z" fill="#fff" ${ST}/><path d="M1.6 18h84l4 3H1.6z" fill="#1F62C4"/><path d="M1.6 22.4h89.6l1.6 1.6H1.6z" fill="#1F62C4"/><path d="M57 7.6c8 1.4 13 4 18 7.2l-13 .6c-4-.4-6-4-5-7.8z" fill="#2A3766"/>${wins(7,5,8.4,9,5,5)}<path d="M81.5 18.6l7.6 3.6-7.6.4z" fill="#F2B233"/>${bog(10,58)}`),
  shinM:svg(72,33,`<path d="M.8 4.5h70.4v23H.8z" fill="#fff" ${ST}/><path d="M1.6 18h68.8v3H1.6zM1.6 22.4h68.8V24H1.6z" fill="#1F62C4"/>${wins(16,5,8.4,9,5,5)}<path d="M5 8h7v18H5zM60 8h7v18h-7z" fill="#E6ECF4" stroke="#A9B4C6"/><path d="M24 4l6-3h14l6 3z" fill="#A9B4C6" ${ST}/>${bog(6,51)}`),
  locH:svg(70,33,`<path d="M.8 3.5H60q7 0 8 8l1 16H.8z" fill="#EDF1F4" ${ST}/><path d="M1.6 4.3H60q3.4 0 5 3H1.6zM1.6 18.5h66.6l.3 4H1.6z" fill="#2FA35B"/><path d="M59 9.4h6.4l1 8H59z" fill="#2A3766"/>${wins(5,2,9,9.4,7,7)}${wins(41,1,9,9.4,7,7)}<path d="M25 8.6h12v18H25z" fill="#DCE3EA" stroke="#A9B4C6"/><path d="M31 8.6v18" stroke="#A9B4C6"/>${wins(26.6,2,5.6,10.4,3,6)}<circle cx="66" cy="24.4" r="1.8" fill="#F2B233"/>${bog(6,47)}`),
  locM:svg(72,33,`<path d="M20 4L30-1M52 4L42-1" stroke="${INK}"/><path d="M.8 3.5h70.4v24H.8z" fill="#EDF1F4" ${ST}/><path d="M1.6 4.3h68.8v3H1.6zM1.6 18.5h68.8v4H1.6z" fill="#2FA35B"/>${wins(4,1,9,9.4,7,7)}${wins(28,2,9,9.4,7,7)}${wins(61,1,9,9.4,7,7)}${[13.5,46].map(x=>`<path d="M${x} 8.6h12v18h-12z" fill="#DCE3EA" stroke="#A9B4C6"/><path d="M${x+6} 8.6v18" stroke="#A9B4C6"/>${wins(x+1.6,2,5.6,10.4,3,6)}`).join('')}${bog(4,53)}`),
  car:svg(74,36,`<path d="M3 27.5V19q0-4 5-5L16 5.4Q18.4 3 22 3h20q4 0 7 3l8 8 8.6 2.2Q70 17.4 70 21v6.5q0 2-2 2H5q-2 0-2-2z" fill="#fff" ${ST}/><path d="M3.8 20.4h65.4v4H3.8z" fill="${RED}"/><path d="M14.4 14l6-6.6q.8-1 2.4-1h8V14zM34 6.4h8q2.4 0 4.2 2L51.6 14H34z" fill="#2A3766"/><path d="M24 6.4L19 14" stroke="#8FB4DD" stroke-width="2"/><rect x="27" y="-.2" width="10" height="4" rx="1.4" fill="#F2B233" ${ST}/><path d="M65.6 17.4l3.6 1.2v1.6h-4.6z" fill="#F2B233"/>${wheel(18,29,6)}${wheel(55,29,6)}`),
  bus:svg(98,43,`<path d="M3 35V8q0-5 5-5h80q5 0 6 5l2 16v11z" fill="#fff" ${ST}/><path d="M3.8 24h91.5v4H3.8z" fill="#E8890C"/><path d="M3.8 29h91.6v2H3.8z" fill="${RED}"/>${wins(8,5,13,8,11,11)}<path d="M74 7.6h11v27H74z" fill="#DDE7EF" stroke="${INK}"/><path d="M79.5 8v26" stroke="${INK}"/><path d="M88 8h2.4l1.8 12H88z" fill="#2A3766"/><circle cx="93" cy="31" r="1.8" fill="#F2B233"/>${wheel(20,35.4,6.4)}${wheel(67,35.4,6.4)}`),
  ferry:svg(116,56,`<path d="M30 20h48l6 14H26z" fill="#fff" ${ST}/><path d="M38 10h30l4 10H36z" fill="#fff" ${ST}/><path d="M45 1h12v9H45z" fill="${RED}" ${ST}/><path d="M45 1h12v3H45z" fill="${INK}"/>${wins(41,4,7.4,13,4.6,4)}${wins(33,7,6.8,24,4.2,4)}<path d="M4 33h100l10-3q-5 14-14 22H15Q7 46 4 33z" fill="#24407F" ${ST}/><path d="M9.4 44q2.4 5.2 5.6 8h85q3.4-3.4 6-8z" fill="${RED}"/><path d="M8 37.4h99" stroke="#fff" stroke-width="2"/><path d="M92 32V16l11 4-11 4.4" fill="#F2B233" ${ST}/>`),
  plane:svg(116,52,`<path d="M52 25L66 12h7l-5 13z" fill="#C9D3E0" ${ST}/><path d="M9 25L3 4h12l14 17z" fill="${RED}" ${ST}/><circle cx="13" cy="12" r="3" fill="#fff"/><path d="M6 25q4-6 22-6h62q16 0 23 9 1.6 3-3 5-6 2-20 2H34Q14 35 6 25z" fill="#fff" ${ST}/><path d="M12 29.6Q20 34.2 34 34.2h56q12 0 19-1.6l2-2.2q-9 1.4-21 1.2H34q-14 0-22-2z" fill="#1F62C4"/><path d="M99 21.4q6 1.4 9 4.8l-9-.4z" fill="#2A3766"/>${wins(34,9,6.6,23,3,4)}<path d="M66 29L42 45h10l28-15z" fill="#C9D3E0" ${ST}/><rect x="52" y="36" width="15" height="7.6" rx="3.6" fill="#fff" ${ST}/>`),
  planeTop:svg(64,64,`<path d="M61.5 32q-3-4.6-11-4.6H40L27 5h-6l6 22.4-12 .8L8.6 20H4l3 12-3 12h4.6l6.4-8.2 12 .8L21 59h6l13-22.4h10.5q8 0 11-4.6z" fill="#fff" ${ST}/><path d="M8.6 20H4l1.7 7 6.6-2.2zM8.6 44H4l1.7-7 6.6 2.2z" fill="${RED}"/><path d="M53 28.6q3 1.4 4 3.4-1 2-4 3.4z" fill="#2A3766"/>`),
  walk:svg(34,46,`<path d="M27 20v24" stroke="#7A4E2A" stroke-width="2.2"/><g class="mo-leg"><path d="M16 30l-5 13" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g><g class="mo-leg b"><path d="M16 30l6 13" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g><path d="M9 34q0-16 5-19h6q5 4 4 19z" fill="#24407F" ${ST}/><path d="M9.3 28h14.8" stroke="${RED}" stroke-width="3"/><path d="M20 20l7 4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M6 17q-3-7 3-9 3 5 1 10z" fill="${RED}"/><circle cx="17" cy="11" r="4.6" fill="#F3D3B4"/><path d="M5 11Q12 5 17 2q6 3 13 9-12 3-25 0z" fill="#F2C76B" ${ST}/>`)
};
const spr=(s,size,cls='')=>`<span class="mo-spr ${cls}" style="width:${size}px;height:${size}px;background-image:url(${s.src});background-size:${s.frames*100}% 100%"></span>`;
const flip=h=>`<span class="mo-fl">${h}</span>`;
// a complete side view, used by the strip, the pick ride and the tour
function vehicle(kind,cars=3){
  const k=K(kind),tr=k==='shinkansen'||k==='localtrain',s=cars<(tr?2:3)&&sprite(k);if(s)return`<span class="mo-v mo-sp mv-${k}">${spr(s,96)}</span>`;
  let h=P[k];if(tr){const[a,b]=k==='shinkansen'?[P.shinH,P.shinM]:[P.locH,P.locM];h=cars<2?a:flip(a)+b.repeat(Math.max(0,cars-2))+a}
  return`<span class="mo-v mv-${k}">${h}</span>`}

/* ---------- geometry ---------- */
const Z=12;
function bend(a,b,h=.18){const p=[],mx=(a[0]+b[0])/2-(b[1]-a[1])*h*(b[1]>a[1]?-1:1),my=(a[1]+b[1])/2+(b[0]-a[0])*h*(b[1]>a[1]?-1:1);for(let i=0;i<=40;i++){const t=i/40,q=1-t;p.push([q*q*a[0]+2*t*q*mx+t*t*b[0],q*q*a[1]+2*t*q*my+t*t*b[1]])}return p}
const curve=w=>{const o=[];for(let i=0;i<w.length-1;i++){const a=w[i-1]||w[i],b=w[i],c=w[i+1],d=w[i+2]||c;for(let k=0;k<8;k++){const t=k/8,t2=t*t,t3=t2*t;o.push([0,1].map(j=>b[j]+.35*(c[j]-a[j])*(t3-2*t2+t)+(c[j]-b[j])*(3*t2-2*t3)+.35*(d[j]-b[j])*(t3-t2)))}}o.push(w[w.length-1]);return o};
function geo(map,path,kind){
  let p=(path||[]).map(q=>Array.isArray(q)?[+q[0],+q[1]]:[+q.lat,+q.lng]).filter(q=>Number.isFinite(q[0])&&Number.isFinite(q[1]));
  p=p.filter((q,i)=>!i||q[0]!==p[i-1][0]||q[1]!==p[i-1][1]);if(p.length<2)return null;
  if(p.length===2&&(kind==='plane'||kind==='ferry'))p=bend(p[0],p[1],kind==='plane'?.2:.1);else if(p.length>2&&p.length<60)p=curve(p);
  const pt=p.map(q=>map.project(q,Z)),cum=[0];for(let i=1;i<pt.length;i++)cum[i]=cum[i-1]+pt[i].distanceTo(pt[i-1]);
  const len=cum[cum.length-1];if(!(len>0))return null;let seg=0;
  const at=d=>{d=clamp(d,0,len);while(seg<pt.length-2&&cum[seg+1]<d)seg++;while(seg>0&&cum[seg]>d)seg--;const f=(d-cum[seg])/((cum[seg+1]-cum[seg])||1),a=pt[seg],b=pt[seg+1];return{x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f}};
  return{ll:p,pt,len,at,bounds:L.latLngBounds(p)}}
function pane(map,n){let p=map.getPane(n);if(!p){p=map.createPane(n);p.style.zIndex=n==='mo-line'?435:660;p.style.pointerEvents='none'}return p}
const NS='http://www.w3.org/2000/svg';
// One line drawn in map space. It is only rebuilt after a zoom, so panning and driving stay cheap.
function trail(map,g,kind,color,ghost){
  const s=document.createElementNS(NS,'svg');s.setAttribute('class','mo-line leaflet-zoom-animated'+(ghost?' ghost':'')+' mk-'+kind);s.setAttribute('width',1);s.setAttribute('height',1);s.style.setProperty('--mc',color);
  s.innerHTML=ghost?'<path class="g"/>':'<path class="a"/><path class="b"/><path class="p" pathLength="1"/><path class="d"/>';pane(map,'mo-line').append(s);
  const ps=[...s.children],prog=s.querySelector('.p');let dk=0,shown=-1;
  const put=(p,sc)=>{s.style.transform=`translate3d(${p.x}px,${p.y}px,0) scale(${sc})`};
  const draw=()=>{const k=dk=2**(map.getZoom()-Z),o=g.pt[0];let d='M0 0',lx=0,ly=0;g.pt.forEach((q,i)=>{const x=(q.x-o.x)*k,y=(q.y-o.y)*k;if(i===g.pt.length-1||Math.hypot(x-lx,y-ly)>2){d+=`L${x.toFixed(1)} ${y.toFixed(1)}`;lx=x;ly=y}});ps.forEach(p=>p.setAttribute('d',d));place()};
  const place=()=>{const k=2**(map.getZoom()-Z),o=map.getPixelOrigin();put({x:g.pt[0].x*k-o.x,y:g.pt[0].y*k-o.y},k/dk)};
  const anim=e=>{const k=2**(e.zoom-Z);put(map._latLngToNewLayerPoint(L.latLng(g.ll[0]),e.zoom,e.center),k/dk)};
  const ev={zoom:place,viewreset:draw,zoomend:draw,zoomanim:anim};map.on(ev);draw();
  return{progress(u){if(prog&&u!==shown){shown=u;prog.style.strokeDashoffset=1-u;prog.style.opacity=u>.001?1:0}},remove(){map.off(ev);s.remove()}}}

/* ---------- vehicles on the map ---------- */
function units(kind){
  const s=sprite(kind);
  if(s){const z=s.size||(kind==='car'?64:kind==='bus'?72:88);return[{h:spr(s,z),mode:'spr',n:s.frames,back:0,w:z}]}
  if(kind==='shinkansen'||kind==='localtrain'){const f=kind==='shinkansen',a=f?P.shinH:P.locH,b=f?P.shinM:P.locM,q=.52,W=(f?98:70)*q,M=72*q;
    return[{h:a,w:W,back:W/2},{h:b,w:M,back:W+M/2+1},{h:b,w:M,back:W+M*1.5+2},{h:flip(a),w:W,back:W*1.5+M*2+3}].map(u=>({...u,mode:'spin'}))}
  if(kind==='plane')return[{h:P.planeTop,w:46,mode:'spin',back:0,shadow:true},{h:P.planeTop,w:46,mode:'spin',back:0,lift:true}];
  return[{h:P[kind],w:{car:46,bus:58,ferry:60,walk:26}[kind],mode:'tilt',back:0}]}
function travel(map,o={}){
  const kind=K(o.kind),g=map&&map._loaded&&geo(map,o.path,kind),noop=()=>{};
  if(!g){const h=setTimeout(()=>o.onDone&&o.onDone(),0);return{stop(){clearTimeout(h)},pause:noop,resume:noop,settle:noop,arrived:true}}
  const color=o.color||COL[kind],line=trail(map,g,kind,color),host=pane(map,'mo-veh'),box=div('mo-trip'),us=units(kind);
  box.style.setProperty('--mc',color);host.append(box);
  const mk=(c,h)=>{const d=div(c+' leaflet-zoom-animated',h);box.append(d);return d};
  const start=mk('mo-dot','<i></i>'),end=mk('mo-dot end','<i></i>');
  for(const u of us){u.el=mk('mo-u '+u.mode+(u.shadow?' sh':''),`<div class="mo-r" style="width:${u.w}px"><div class="mo-b mk-${kind}">${u.h}</div></div>`);u.r=u.el.firstChild;u.s=u.r.querySelector('.mo-spr')}
  const bub=mk('mo-bub','<div><b></b><i></i></div>'),bb=bub.firstChild,bt=bb.firstChild,tip=bb.lastChild;if(o.label==null&&o.doneLabel==null)bub.style.display='none';
  let raf=0,last=0,t=0,u=0,dir=1,dead=false,paused=false,arrived=false,zooming=null,txt=null,half=40,follow=!!o.follow&&!calm(),panned=false,settled=false;
  const kz=z=>2**(z-Z),px=()=>g.len*kz(map.getZoom());
  const T=o.duration||clamp(1500+px()*5.5,1900,5200),wait=o.delay||0,turn=o.round?350:0,total=wait+T*(o.round?2:1)+turn;
  const ease=x=>x<.5?2*x*x:1-(2-2*x)**2/2;
  const say=(s,done)=>{s=String(s??'');if(s!==txt){txt=s;bt.textContent=s;half=bb.offsetWidth/2}bub.classList.toggle('arrived',!!done)};
  const pos=(p,k)=>{if(zooming){return map._latLngToNewLayerPoint(map.unproject(L.point(p.x,p.y),Z),zooming.zoom,zooming.center)}const c=map.getPixelOrigin();return{x:p.x*k-c.x,y:p.y*k-c.y}};
  const move=(el,p)=>{el.style.transform=`translate3d(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px,0)`};
  function pose(){
    const k=kz(zooming?zooming.zoom:map.getZoom()),d=u*g.len,look=4/k;move(start,pos(g.pt[0],k));move(end,pos(g.pt[g.pt.length-1],k));if(settled)return;
    const lead=pos(g.at(d),k);
    for(const n of us){
      const c=d-dir*n.back/k,p=pos(g.at(c),k),f=g.at(c+dir*look),b=g.at(c-dir*look);let dx=f.x-b.x,dy=f.y-b.y;n.el.style.opacity=c<-2/k||c>g.len+2/k?0:1;
      const lift=kind==='plane'&&!sprite(kind)?Math.sin(Math.PI*u):0;if(n.shadow){p.x+=lift*8;p.y+=lift*24}move(n.el,p);if(!dx&&!dy)continue;
      if(n.mode==='spr'){const a=Math.atan2(-dy,dx)/(2*Math.PI/n.n);if(n.f==null||Math.abs(((a-n.f)%n.n+n.n*1.5)%n.n-n.n/2)>.62){n.f=((Math.round(a)%n.n)+n.n)%n.n;n.s.style.backgroundPositionX=n.f/(n.n-1)*100+'%'}continue}
      let a=Math.atan2(dy,dx)*180/Math.PI;const left=n.mode==='spin'&&kind==='plane'?false:Math.abs(dx)<Math.abs(dy)*.08&&n.left!=null?n.left:dx<0;n.left=left;if(left)a=a>0?a-180:a+180;if(n.mode==='tilt')a=clamp(a,-24,24);
      n.r.style.transform=`rotate(${a.toFixed(1)}deg)${left?' scaleX(-1)':''}${n.lift?` scale(${(1+lift*.32).toFixed(3)})`:''}`}
    if(bub.style.display!=='none'){move(bub,lead);const s=map.getSize(),q=map.layerPointToContainerPoint([lead.x,lead.y]),lo=half+10,hi=Math.max(lo,s.x-half-10),dx=Math.round(clamp(q.x,lo,hi)-q.x);bb.style.transform=`translateX(${dx}px)`;tip.style.transform=`translateX(${clamp(-dx,12-half,half-12)}px)`;bub.classList.toggle('below',q.y<130)}
    return lead}
  function cam(lead,dt){
    if(!follow||zooming||!lead)return;const s=map.getSize(),c=map.layerPointToContainerPoint([lead.x,lead.y]),pb=o.padBottom||0,m=1-Math.exp(-dt/420);
    let v=L.point((c.x-s.x/2)*m,(c.y-(s.y-pb)/2)*m);if(Math.abs(v.x)+Math.abs(v.y)<.05)return;
    const mb=map.options.maxBounds;if(mb&&map._limitOffset){const w=map._limitOffset(v,L.latLngBounds(mb));if(Math.abs(w.x-v.x)>1)v.x=0;if(Math.abs(w.y-v.y)>1)v.y=0}
    if(!panned){panned=true;map.fire('movestart')}map._rawPanBy(v);map.fire('move')}
  const endPan=()=>{if(panned){panned=false;map.fire('moveend')}};
  function show(){const e=t-wait;let tot;if(e<=T||!o.round){u=ease(clamp(e/T,0,1));dir=1;tot=u}else if(e<T+turn){u=1;tot=1}else{dir=-1;u=1-ease(clamp((e-T-turn)/T,0,1));tot=2-u}
    line.progress(dir<0?1:u);if(typeof o.label==='function')say(o.label(tot))}
  function step(now){if(dead)return;if(!box.isConnected)return stop();raf=requestAnimationFrame(step);const dt=Math.min(64,last?now-last:16);last=now;if(paused||zooming)return;t+=dt;show();cam(pose(),dt);if(t>=total)arrive()}
  function arrive(){cancelAnimationFrame(raf);raf=0;arrived=api.arrived=true;t=total;show();line.progress(1);endPan();box.classList.add('there');
    if(o.doneLabel!=null)say(typeof o.doneLabel==='function'?o.doneLabel():o.doneLabel,1);else bub.classList.add('arrived');pose();if(o.onDone)o.onDone()}
  const ev={'zoom viewreset':pose,zoomend(){zooming=null;pose()},zoomanim(e){zooming={zoom:e.zoom,center:e.center};pose()},move(){if(!panned)pose()},dragstart(){follow=false;endPan()},unload:()=>stop()};
  function stop(){if(dead)return;dead=true;cancelAnimationFrame(raf);map.off(ev);line.remove();box.remove()}
  const api={arrived:false,stop(){if(!dead){const p=panned;stop();if(p&&map._loaded)map.fire('moveend')}},pause(){paused=true;box.classList.add('paused')},resume(){paused=false;last=0;box.classList.remove('paused')},
    settle(){if(dead)return;settled=true;cancelAnimationFrame(raf);line.progress(1);endPan();us.forEach(n=>n.el.remove());bub.remove();box.classList.add('there')}};
  map.on(ev);line.progress(0);say(typeof o.label==='function'?o.label(0):o.label);pose();
  if(calm()){t=total;raf=requestAnimationFrame(()=>{if(!dead)arrive()})}else raf=requestAnimationFrame(step);
  return api}

/* ---------- the whole trip ---------- */
const IC={pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',next:'<path d="M5 5v14l10-7zM19 5v14" fill="currentColor"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const ico=n=>`<svg viewBox="0 0 24 24" class="mo-ic" aria-hidden="true">${IC[n]}</svg>`;
let playing=null;
function journey(map,legs,o={}){
  if(playing)playing.stop();
  const list=(legs||[]).map((l,i)=>({l,i,kind:K(l.kind),g:map&&map._loaded&&geo(map,l.path,K(l.kind))})).filter(x=>x.g),still=calm();
  if(!list.length){const h=setTimeout(()=>o.onDone&&o.onDone(),0),n=()=>{};return{stop(){clearTimeout(h)},pause:n,resume:n,next:n}}
  const root=map.getContainer(),ui=div('mo-cap'),ghosts=list.map(x=>trail(map,x.g,x.kind,x.l.color||COL[x.kind],true));
  ui.setAttribute('role','group');ui.setAttribute('aria-label','Your trip, step by step');
  ui.innerHTML=`<div class="mo-seg">${list.map(()=>'<i><b></b></i>').join('')}</div><div class="mo-cr"><span class="mo-cv" aria-hidden="true"></span><div class="mo-ct" aria-live="polite"></div><div class="mo-cb"><button type="button" data-m="p"></button><button type="button" data-m="n" aria-label="Skip to the next ride">${ico('next')}</button><button type="button" data-m="x" aria-label="Close">${ico('x')}</button></div></div>`;
  root.append(ui);root.classList.add('mo-playing');L.DomEvent.disableClickPropagation(ui);L.DomEvent.disableScrollPropagation(ui);
  const segs=[...ui.querySelectorAll('.mo-seg b')],cap=ui.querySelector('.mo-ct'),cv=ui.querySelector('.mo-cv'),pb=ui.querySelector('[data-m=p]'),nb=ui.querySelector('[data-m=n]');
  let cur=-1,paused=false,dead=false,done=false,raf=0,last=0,todo=null,trips=[],ended=false;
  const icon=()=>{pb.innerHTML=ico(done?'play':paused?'play':'pause');pb.setAttribute('aria-label',done?'Play again':paused?'Play':'Pause')};
  const after=(ms,f)=>{todo={ms,f}};
  function tick(now){if(dead)return;if(!ui.isConnected)return stop();raf=requestAnimationFrame(tick);const dt=Math.min(64,last?now-last:16);last=now;if(!paused&&todo&&(todo.ms-=dt)<=0){const f=todo.f;todo=null;f()}}
  function view(b,extra=0,max=11){const s=map.getSize(),h=ui.offsetHeight+34,op={paddingTopLeft:[s.x<500?34:70,70],paddingBottomRight:[s.x<500?34:70,Math.min(h+20,s.y*.5)]};
    const pad=L.point(op.paddingTopLeft).add(op.paddingBottomRight);let z=map.getBoundsZoom(b,false,pad);if(!Number.isFinite(z))z=max;z=Math.min(z+extra,max);const sn=map.options.zoomSnap;if(sn)z=Math.floor(z/sn+.01)*sn;z=Math.max(z,map.getMinZoom());
    const c=map.project(b.getCenter(),z).add(L.point(op.paddingBottomRight).subtract(op.paddingTopLeft).divideBy(2)),ct=map.unproject(c,z);map.stop();still?map.setView(ct,z,{animate:false}):map.flyTo(ct,z,{duration:.95})}
  const facts=l=>[time(l.minutes),yen(l.price??l.fare)].filter(Boolean);
  function show(n){
    trips.forEach(t=>t.settle());if(n>=list.length)return finish();
    const x=list[n],l=x.l;cur=n;done=false;segs.forEach((s,i)=>{s.style.transform=`scaleX(${i<n?1:0})`});
    cv.innerHTML=vehicle(x.kind,1);cap.innerHTML=`<small>Ride ${n+1} of ${list.length}${l.service?', '+esc(l.service):''}</small><b>${l.from||l.to?`${esc(l.from)}${l.from&&l.to?' to ':''}${esc(l.to)}`:esc(l.label||'')}</b><span>${facts(l).map((f,i)=>`<em class="${i||!l.minutes?'pr':''}">${esc(f)}</em>`).join('')}</span>`;
    nb.hidden=false;icon();if(!still)ui.querySelector('.mo-cr').animate([{opacity:.2,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
    if(o.onLeg)try{o.onLeg(x.i,l)}catch(e){console.error(e)}if(dead)return;
    view(x.g.bounds,still?0:.5);
    const go=()=>{const t=travel(map,{path:x.g.ll,kind:x.kind,color:l.color,label:l.label||yen(l.price??l.fare)||time(l.minutes)||l.to||'',doneLabel:l.to||undefined,follow:true,padBottom:ui.offsetHeight+30,onDone:()=>{segs[n].style.transform='scaleX(1)';if(!still)after(1100,()=>show(n+1))}});trips.push(t);if(paused)t.pause()};
    if(still)go();else after(1050,go)}
  function finish(){
    done=true;todo=null;segs.forEach(s=>s.style.transform='scaleX(1)');const m=list.reduce((a,x)=>a+(+x.l.minutes||0),0),pr=list.map(x=>x.l.price??x.l.fare),sum=pr.every(p=>typeof p==='number')?pr.reduce((a,b)=>a+b,0):null;
    cv.innerHTML='<i class="mo-sun"></i>';cap.innerHTML=`<small>${list.length} ${list.length===1?'ride':'rides'}</small><b>That is the whole trip</b><span>${m?`<em>${time(m)} on the way</em>`:''}${sum?`<em class="pr">${yen(sum)}</em>`:''}</span>`;
    nb.hidden=true;icon();const b=L.latLngBounds([]);list.forEach(x=>b.extend(x.g.bounds));view(b,0);fin()}
  const fin=()=>{if(!ended){ended=true;if(o.onDone)o.onDone()}};
  function again(){trips.forEach(t=>t.stop());trips=[];paused=false;show(0)}
  function stop(){if(dead)return;dead=true;cancelAnimationFrame(raf);trips.forEach(t=>t.stop());ghosts.forEach(g=>g.remove());map.off('unload',stop);ui.remove();root.classList.remove('mo-playing');if(playing===api)playing=null;if(o.onStop)o.onStop()}
  const pause=()=>{if(done||dead)return;paused=true;const t=trips[trips.length-1];t&&t.pause();icon()},resume=()=>{paused=false;last=0;const t=trips[trips.length-1];t&&t.resume();icon()},next=()=>{if(done||dead)return;todo=null;if(paused)resume();show(cur+1)};
  ui.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;if(m==='x'){stop();fin()}else if(m==='n'){next();if(done)pb.focus({preventScroll:true})}else if(done)again();else paused?resume():pause()});
  ui.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();stop();fin()}});
  const api={stop,pause,resume,next};playing=api;map.on('unload',stop);if(still){pb.hidden=true;nb.setAttribute('aria-label','Next ride')}
  raf=requestAnimationFrame(tick);show(0);return api}

/* ---------- small moments ---------- */
function layer(el){
  const host=(el&&el.closest&&el.closest('dialog[open]'))||[...document.querySelectorAll('dialog[open]')].pop()||document.body,d=div('mo-layer');d.setAttribute('aria-hidden','true');host.append(d);
  const r=d.getBoundingClientRect(),sc=host===document.body?document.scrollingElement:host,y0=sc.scrollTop,f=()=>{d.style.transform=`translateY(${y0-sc.scrollTop}px)`};
  addEventListener('scroll',f,{passive:true,capture:true});return{d,ox:r.left,oy:r.top,done(){removeEventListener('scroll',f,{capture:true});d.remove()}}}
const END=a=>a.finished.catch(()=>{});
function pick(el,{kind,text}={}){
  if(!el||!el.isConnected)return;const tall=el.offsetHeight>130,tgt=tall&&(el.matches('.shot')?el:el.querySelector('.shot'))||el,r=tgt.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
  const Y=layer(el),k=K(kind),lane=div('mo-lane mk-'+k),run=div('mo-run',`${text?`<span class="mo-flag">${esc(text)}</span><i class="mo-rope"></i>`:''}${vehicle(k,2)}`);
  lane.append(div('mo-way'),run);Y.d.append(lane);const need=run.offsetWidth,vw=document.documentElement.clientWidth,w=Math.min(vw-8,Math.max(r.width,need+24)),x=clamp(r.left+r.width/2-w/2,4,vw-4-w),h=52,top=tall?r.bottom-h-6:r.top<h+8?r.bottom+2:r.top-h+2;
  lane.style.cssText=`left:${x-Y.ox}px;top:${top-Y.oy}px;width:${w}px`;const mid=(w-need)/2;
  if(calm()){run.style.transform=`translateX(${mid}px)`;setTimeout(Y.done,1150);return}
  const way=lane.firstChild,T=1150;
  way.animate([{transform:'scaleX(0)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.32},{transform:'scaleX(1)',opacity:1,offset:.8},{transform:'scaleX(1)',opacity:0}],{duration:T,fill:'both',easing:'linear'});
  END(run.animate([{transform:`translateX(${-need}px)`,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:`translateX(${mid-8}px)`,offset:.36,easing:'linear'},{transform:`translateX(${mid+8}px)`,offset:.72,easing:'cubic-bezier(.6,0,.9,.4)'},{transform:`translateX(${w+10}px)`}],{duration:T,fill:'both'})).then(Y.done)}
const PETAL='<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M10 19C3 14 1 7 6 1l4 3 4-3c5 6 3 13-4 18z" fill="currentColor"/></svg>',HEART='<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M10 18C4 13 1 10 1 6.5 1 2 7 .5 10 5c3-4.5 9-3 9 1.5C19 10 16 13 10 18z" fill="currentColor"/></svg>';
function burst(el){
  if(!el||!el.isConnected||calm())return;const r=el.getBoundingClientRect();if(!r.width)return;const Y=layer(el),x=r.left+r.width/2-Y.ox,y=r.top+r.height/2-Y.oy,all=[],C=['#F4A3B8',RED,'#F7C3CF','#F2B233'];
  const ring=div('mo-ring');ring.style.cssText=`left:${x}px;top:${y}px`;Y.d.append(ring);all.push(ring.animate([{transform:'scale(.3)',opacity:.9},{transform:'scale(1.7)',opacity:0}],{duration:520,easing:'ease-out',fill:'both'}));
  for(let i=0;i<12;i++){const p=div('mo-pt',i%4===1?HEART:PETAL),a=i/12*6.283+Math.random()*.4,d=38+Math.random()*34,s=8+Math.random()*8,q=Math.random()*360;p.style.cssText=`left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px;color:${C[i%4]}`;Y.d.append(p);
    const X=Math.cos(a)*d,V=Math.sin(a)*d;all.push(p.animate([{transform:`rotate(${q}deg) scale(.2)`,opacity:1,easing:'cubic-bezier(.1,.8,.3,1)'},{transform:`translate(${X}px,${V-8}px) rotate(${q+120}deg)`,opacity:1,offset:.5,easing:'ease-in'},{transform:`translate(${X*1.15}px,${V+34}px) rotate(${q+230}deg) scale(.7)`,opacity:0}],{duration:760+Math.random()*260,fill:'both'}))}
  Promise.all(all.map(END)).then(Y.done)}
function confetti(){
  if(calm())return;const Y=layer(null),c=document.createElement('canvas'),x=c.getContext('2d'),W=document.documentElement.clientWidth,H=innerHeight,D=Math.min(2,devicePixelRatio||1),C=['#F4A3B8',RED,'#F2B233','#0A9A9E','#24407F','#F7C3CF'];
  c.className='mo-cf';c.width=W*D;c.height=H*D;c.style.cssText=`left:${-Y.ox}px;top:${-Y.oy}px;width:${W}px;height:${H}px`;Y.d.append(c);x.scale(D,D);const n=Math.min(130,60+W/14),ps=[];
  for(let i=0;i<n;i++){const l=i%2;ps.push({x:l?-10:W+10,y:H*(.55+Math.random()*.25),vx:(l?1:-1)*(120+Math.random()*W*.75),vy:-(H*.55+Math.random()*H*.65),r:Math.random()*6,s:(Math.random()-.5)*9,z:6+Math.random()*7,c:C[i%6],k:i%3,w:Math.random()*6})}
  let last=0,t=0;const T=3.2;requestAnimationFrame(function f(now){if(!c.isConnected)return Y.done();const dt=Math.min(.04,last?(now-last)/1000:.016);last=now;t+=dt;if(t>T)return Y.done();x.clearRect(0,0,W,H);x.globalAlpha=clamp((T-t)/.7,0,1);
    for(const p of ps){p.vx*=1-1.5*dt;p.vy+=H*1.05*dt;if(p.vy>130)p.vy=130;p.x+=p.vx*dt+Math.sin(t*4+p.w)*28*dt;p.y+=p.vy*dt;p.r+=p.s*dt;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,.35+.65*Math.abs(Math.cos(t*5+p.w)));x.fillStyle=p.c;const z=p.z;x.beginPath();
      if(p.k)x.moveTo(0,z),x.bezierCurveTo(-z*1.2,z*.3,-z*.8,-z,0,-z*.55),x.bezierCurveTo(z*.8,-z,z*1.2,z*.3,0,z);else x.rect(-z*.6,-z*.35,z*1.2,z*.7);x.fill();x.restore()}
    requestAnimationFrame(f)})}
const counts=new WeakMap();
function count(el,from,to,fmt=v=>Math.round(v).toLocaleString('en-US')){
  if(!el)return;cancelAnimationFrame(counts.get(el));from=+from||0;to=+to||0;if(calm()||from===to){el.textContent=fmt(to);return}let t0=0;
  const f=now=>{t0=t0||now;const u=Math.min(1,(now-t0)/650);el.textContent=fmt(u<1?from+(to-from)*(1-(1-u)**3):to);if(u<1&&el.isConnected)counts.set(el,requestAnimationFrame(f));else counts.delete(el)};counts.set(el,requestAnimationFrame(f))}
const shown=new WeakMap();
function reveal(box,sel){
  if(!box)return{stop(){}};const m=shown.get(box)||{seen:new Set};m.io&&m.io.disconnect();shown.set(box,m);const stop=()=>{m.io&&m.io.disconnect();m.io=null};if(calm()||!('IntersectionObserver'in window))return{stop};
  const io=m.io=new IntersectionObserver(es=>{let i=0;for(const e of es)if(e.isIntersecting){const t=e.target,id=t.dataset.id;io.unobserve(t);if(id){if(m.seen.has(id))continue;m.seen.add(id)}
    if(e.boundingClientRect.top<0)continue;t.animate([{opacity:0,transform:'translateY(26px) rotate(.6deg)'},{opacity:1,transform:'none'}],{duration:480,delay:Math.min(i++,8)*55,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}},{rootMargin:'0px 0px -12px'});
  for(const c of sel?box.querySelectorAll(sel):box.children)if(!c.dataset.id||!m.seen.has(c.dataset.id))io.observe(c);return{stop}}

/* ---------- the scenery strip ---------- */
const uri=(w,h,b)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`)}")`;
const mist=(x,y,w,o=.85)=>`<path opacity="${o}" fill="#fff" d="M${x} ${y}h${w}a6 6 0 0 1 0 12h${-w*.24}a6 6 0 0 1 0 12h${-w*.52}a6 6 0 0 1 0-12h${-w*.24}a6 6 0 0 1 0-12z"/>`;
const pine=(x,y,s,c='#1B5A4B')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0q2-20-1-46h4Q-1-22 3 0z" fill="#4A3324"/><g fill="${c}"><path d="M-20-40q4-9 20-10 16 1 20 10z"/><path d="M-30-26q6-9 20-9 12 1 16 9zM0-18q4-9 16-9 12 1 16 9z"/></g></g>`;
const sakura=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0q3-16-8-28l3-1 8 10 5-14 3 1Q3-18 4 0z" fill="#5B3A2E"/><g fill="#F4A3B8"><circle cx="-12" cy="-34" r="12"/><circle cx="4" cy="-42" r="14"/><circle cx="16" cy="-30" r="11"/></g><g fill="#FAD0DA"><circle cx="-15" cy="-38" r="5"/><circle cx="2" cy="-47" r="6"/><circle cx="17" cy="-34" r="4"/></g></g>`;
const hut=(x,y,s,c='#3B4A78')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20-18h40V0h-40z" fill="#FBF3E0"/><path d="M-14-13h9V0h-9zM2-13h13v8H2z" fill="#5B3A2E"/><path d="M-29-17q8-3 13-16h32q5 13 13 16z" fill="${c}"/><path d="M-16-33h32" stroke="#fff" stroke-width="2.5"/></g>`;
const gate=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${RED}"><path d="M-30-50q30 7 60 0l-2 8q-28 5-56 0z"/><path d="M-30-50q30 7 60 0v-3q-30 7-60 0z" fill="${INK}"/><path d="M-24-34h48v5h-48zM-19-44h6l-1.5 44h-6zM13-44h6l1.5 44h-6z"/></g>`;
const pagoda=(x,y,s)=>{let g='';for(let i=0;i<5;i++){const h=-i*13,b=20-i*2;g+=`<path d="M${-b+7} ${h-11}h${2*b-14}v11h${14-2*b}z" fill="${RED}"/><path d="M${-b-4} ${h-9}q6-2 10-8h${2*b-12}q4 6 10 8l-2 2.5H${-b-2}z" fill="${INK}"/>`}return`<g transform="translate(${x} ${y}) scale(${s})">${g}<path d="M-1-69h2v-14h-2z" fill="${INK}"/></g>`};
const fuji=(x,y,s,c='#5674B3')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-170 0Q-60-22-22-98q22-6 44 0Q60-22 170 0z" fill="${c}"/><path d="M-22-98q22-6 44 0 7 14 15 25l-11-4-7 13-9-15-8 20-9-19-8 13-7-12-13 5q8-13 13-26z" fill="#fff"/></g>`;
const ridge=(w,h,pts,c)=>{const n=pts.length,s=w/n;let d=`M0 ${pts[0]}`;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];d+=`C${(i+.5)*s} ${a} ${(i+.5)*s} ${b} ${(i+1)*s} ${b}`}return`<path d="${d}V${h}H0z" fill="${c}"/>`};
const scales=(w,h,y,c,o)=>{let g='';for(let r=0;y+r*9<h+18;r++)for(let x=-18+(r%2)*18;x<w+18;x+=36)g+=`<g fill="${c}" stroke="${o}" stroke-width="1.2"><circle cx="${x}" cy="${y+18+r*9}" r="18"/><circle cx="${x}" cy="${y+18+r*9}" r="12"/><circle cx="${x}" cy="${y+18+r*9}" r="6"/></g>`;return g};
const poles=(w,h,wire)=>{let g='';for(const x of [w*.25,w*.75])g+=`<path d="M${x-2} ${h}V14h4v${h-14}zM${x-13} 20h26v3h-26zM${x-10} 29h20v2.5h-20z" fill="#39406B"/>`;if(wire)g+=`<path d="M${-w*.25} 20Q0 31 ${w*.25} 20T${w*.75} 20Q${w} 31 ${w*1.25} 20" fill="none" stroke="#39406B"/><path d="M${w*.25} 20Q${w*.5} 31 ${w*.75} 20" fill="none" stroke="#39406B"/>`;return g};
const cache={};
function scene(k){
  const t=k==='ferry'?'sea':k==='plane'?'air':k==='shinkansen'||k==='localtrain'?'rail':k==='walk'?'path':'road';if(cache[t])return cache[t];
  // [width, height, bottom, seconds, drawing, in front of the vehicle]
  const far=[[620,60,62,70,mist(40,8,120)+mist(330,28,170,.7)+mist(520,2,60,.6)]],A=[];
  if(t==='sea')A.push(...far,[900,90,38,80,ridge(900,90,[78,66,80,70,84,74],'#8FB6D6')+fuji(260,86,.62,'#7C9CCB')],[760,74,34,34,ridge(420,74,[74,40,30,74],'#3F8F7E')+gate(560,72,.95)+pine(150,44,.7)+pine(190,42,.55)],[360,46,8,20,scales(360,46,2,'#2FA7AE','#BDE6E2')],[360,30,-6,8,scales(360,30,2,'#0F7F8C','#8FD3D2'),1]);
  else if(t==='air')A.push(...far,[900,70,30,90,fuji(300,72,.66)+ridge(900,70,[60,52,64,48,62,56],'#6F9FBE')],[520,44,-4,50,scales(520,44,16,'#3FAFB6','#CDEDE9')+ridge(520,44,[40,30,24,42],'#4E9C77')],[700,110,0,14,mist(60,60,150,.9)+mist(420,20,110,.8)],[900,120,0,6,mist(120,88,200,.95)+mist(620,4,150,.75),1]);
  else{A.push(...far,[960,110,30,90,fuji(300,108,1)+ridge(960,110,[104,86,92,70,96,80],'#9DB7D9')],[760,70,24,38,ridge(760,70,[52,28,44,18,40,30],'#5C9C88')+pagoda(210,42,.62)+gate(560,42,.62)],[680,64,20,17,ridge(680,64,[52,42,50,38,50],'#2F7D62')+hut(90,54,.8)+hut(140,56,.62,'#7A3B2E')+sakura(210,56,.8)+pine(330,54,.8)+pine(372,56,.6)+sakura(470,52,.65)+hut(560,54,.9)+pine(630,56,.7)]);
    if(t==='rail')A.push([420,96,18,4.2,poles(420,96,1)],[60,20,0,.7,`<path d="M0 0h60v20H0z" fill="#8D8FA3"/><path d="M0 2h60" stroke="${INK}" stroke-width="3"/>${[4,24,44].map(x=>`<path d="M${x} 6h11l2 6h-15z" fill="#5B4A48"/>`).join('')}<path d="M0 13h60v7H0z" fill="#3F8F5E"/>`]);
    else if(t==='road')A.push([90,24,0,.9,`<path d="M0 0h90v24H0z" fill="#4A5270"/><path d="M0 1h90" stroke="#E9EDF2" stroke-width="2"/><path d="M8 12h44" stroke="#F2D27A" stroke-width="3"/>`]);
    else A.push([120,24,0,4,`<path d="M0 0h120v24H0z" fill="#E3CFA0"/><path d="M10 9h14M50 15h18M92 7h12" stroke="#B99C64" stroke-width="3" stroke-linecap="round"/>`]);
    A.push([560,34,-4,t==='path'?9:2.6,[20,60,190,330,372,500].map((x,i)=>`<path d="M${x} 34q-2-14-9-18 8 1 10 9 1-13 7-16-3 9-1 16 4-8 10-8-7 5-8 17z" fill="${i%2?'#1F5F49':'#2B7A59'}"/>`).join('')+`<g fill="${RED}"><circle cx="70" cy="17" r="3"/><circle cx="382" cy="16" r="3"/></g>`,1])}
  return cache[t]=A.map(([w,h,b,s,d,f])=>({f,st:`width:calc(100% + ${w}px);height:${h}px;bottom:${b}px;background-image:${uri(w,h,d)};--w:${-w}px;animation-duration:${s}s`}))}
function strip(el,o={}){
  if(!el)return{destroy(){}};el._mo&&el._mo.destroy();const k=K(o.kind),sc=scene(k),lay=f=>sc.filter(l=>!!l.f===f).map(l=>`<i class="mo-l" style="${esc(l.st)}"></i>`).join(''),cars=(el.clientWidth||320)<460?3:5,pr=yen(o.price),tm=time(o.minutes);
  const b=div('mo-strip mk-'+k);b.style.setProperty('--mc',COL[k]);b.innerHTML=`<div class="mo-sc" aria-hidden="true"><i class="mo-sunny"></i>${lay(false)}<div class="mo-ride"><div class="mo-b mk-${k}">${vehicle(k,cars)}</div></div>${lay(true)}</div>${pr?`<b class="mo-price">${esc(pr)}</b>`:''}${o.from||o.to?`<div class="mo-sign"><span>${esc(o.from)}</span><em><i></i>${tm?`<small>${tm}</small>`:''}</em><span>${esc(o.to)}</span></div>`:''}`;
  el.append(b);const io='IntersectionObserver'in window?new IntersectionObserver(e=>b.classList.toggle('off',!e[e.length-1].isIntersecting)):null;io&&io.observe(b);
  if(!calm())b.querySelector('.mo-ride').animate([{transform:'translateX(-105%)'},{transform:'none'}],{duration:1300,easing:'cubic-bezier(.12,.75,.25,1)',fill:'backwards'});
  const api={destroy(){io&&io.disconnect();b.remove();if(el._mo===api)el._mo=null}};return el._mo=api}

window.Motion={travel,journey,pick,strip,burst,count,confetti,reveal,vehicle,kind:K,time,colors:COL,calm};
})();
