(()=>{'use strict';
const D=JSON.parse(document.getElementById('data').textContent),STOPS=D.stops,RD=Rides.create(D.rides,D.roads,STOPS),TR=Trains.create(D.trains,D.taxi,STOPS,Rides.cityTaxi),
  E=Logic.create(STOPS,{travel:id=>okiHours(id)??TR.hours(id),trip:(id,d)=>TR.trip(id,d),ideal:Object.fromEntries(Object.entries(D.regions||{}).filter(([,r])=>r&&r.idealNights).map(([k,r])=>[k,r.idealNights])),hop:(a,b)=>TR.hop(a,b).minutes}),BY=E.by;
window.SPRITES=D.sprites||{};
const HS=Stay.create(D.hotels),isle=()=>{const a=S&&!S.free?HS.area(S.stay):null;return a&&a.port?a:null};
// From an island hotel, main island days need the boat and island days do not.
function okiHours(id){const h=RD.hours(id),a=h==null?null:isle();return a?D.rides.boats[id]?Math.max(0,h-a.hours):h+a.hours:h}
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=u=>/^https?:\/\//i.test(u||'')?esc(u):'#';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CATS={water:['Beach and water','#0A8FA6'],nature:['Nature','#3E8B45'],culture:['Culture','#A3336B'],food:['Food','#D97A06'],theme:['Rides and play','#6B4BB8'],shopping:['Shopping','#D14C86'],views:['Views','#2C62C4'],stay:['Overnight','#7B6852']};
const RC={Tochigi:'#8A5A00',Tokyo:'#24407F',Fuji:'#5B4BA3',Kyoto:'#4F6928',Osaka:'#C02F18',Hiroshima:'#A3336B',Okinawa:'#006D77'},KJ={Tochigi:'栃木',Tokyo:'東京',Fuji:'富士',Kyoto:'京都',Osaka:'大阪',Hiroshima:'広島',Okinawa:'沖縄'};
const IC={up:'<path d="M6 14l6-6 6 6"/>',dn:'<path d="M6 10l6 6 6-6"/>',car:'<path d="M3 16.5v-4l2-1 2.5-4.5h8l3 4.5 2.5 1v4zM5.5 11.5h13"/><circle cx="7.5" cy="17" r="2" fill="#fff"/><circle cx="16.5" cy="17" r="2" fill="#fff"/>',boat:'<path d="M3 15h18l-3 5H6zM6 15v-4h9l3 4M9 11V7h4v4"/>',heart:'<path d="M12 20.5S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 6.2-8.5 11.3-8.5 11.3z"/>',star:'<path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17.1 6.7 20l1.1-6L3.4 9.8l6-.8z"/>',map:'<path d="M9 4L3.5 6.5v13L9 17l6 3 5.5-2.5v-13L15 7 9 4zM9 4v13M15 7v13"/>',compass:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',cal:'<path d="M4 6h16v14H4zM4 10.5h16M8 3.5V8M16 3.5V8"/>',people:'<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5.3a3.3 3.3 0 0 1 0 6.4M18 14.5c2.2.8 3.5 2.7 3.5 5.5"/>',user:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c0-4.5 3.5-6.5 7.5-6.5s7.5 2 7.5 6.5"/>',rain:'<path d="M12 3v2M3.5 13a8.5 8.5 0 0 1 17 0zM12 13v5.5a2.2 2.2 0 0 1-4.4 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.5l3.5 2"/>',yen:'<path d="M6 4l6 8 6-8M12 12v8.5M7.5 13h9M7.5 16.5h9"/>',x:'<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>',check:'<path d="M4.5 12.5l5 5 10-11"/>',undo:'<path d="M8.5 5L4 9.5 8.5 14M4.5 9.5H14a5.5 5.5 0 0 1 0 11h-3"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',play:'<path d="M3 6h18v12H3z"/><path d="M10 9l5 3-5 3z"/>',pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',plane:'<path d="M10.5 13.5L3 11.5l1.5-1.5 7 .3L16 5.5c1-1 2.8-1.3 3.5-.8.5.7.2 2.5-.8 3.5l-4.8 4.5.3 7-1.5 1.5-2-7.5-3 2.8.3 2.5-1.2 1-1.3-3-3-1.3 1-1.2 2.5.3z"/>',train:'<path d="M6.5 4h11v12.5h-11zM6.5 11h11M9 16.5L6.5 21M15 16.5l2.5 4.5"/><path d="M9.5 13.8h.1M14.5 13.8h.1"/>',bed:'<path d="M3.5 6v13M3.5 16h17v3M20.5 16v-3.5a3 3 0 0 0-3-3H10V16M6.8 12.5h.1"/>',grip:'<path d="M9 6h.1M15 6h.1M9 12h.1M15 12h.1M9 18h.1M15 18h.1" stroke-width="3"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',copy:'<path d="M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4"/>',paste:'<path d="M8 5H5.5v15.5h13V5H16M8.5 3.5h7v3.5h-7zM9 12h6M9 16h4"/>',print:'<path d="M7 9V3.5h10V9M7 17H4V9h16v8h-3M7 14h10v6.5H7z"/>',down:'<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M4.5 20h15"/>',up:'<path d="M12 16V4.5M7.5 9L12 4.5 16.5 9M4.5 20h15"/>',layers:'<path d="M12 4l9 5-9 5-9-5zM3.5 13.5L12 18.5l8.5-5"/>',home:'<path d="M4 11.5L12 4.5l8 7M6 10v9.5h12V10"/>',cards:'<path d="M8 4.5l10.5 2-2.5 14-10.5-2z"/><path d="M5.5 8L3 17"/>',lr:'<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5"/>',question:'<path d="M8.5 9a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3M12 18v.1"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17"/>',link:'<path d="M13 5h6v6M19 5l-9 9M10 6H5v13h13v-5"/>',edit:'<path d="M4.5 19.5l1-4L16 5l3 3L8.5 18.5z"/>',
 kayak:'<path d="M2 15.5q10 4.6 20 0-3.4 4.6-10 4.6T2 15.5z"/><circle cx="12" cy="6" r="2.2"/><path d="M12 9v7M5.5 6.5l13 8.5M4 5l2.6.6L7.4 8zM20 16.500l-2.6-.6-.8-2.4z"/>',licence:'<path d="M3 5.500h18v13H3zM6 15.500q0-2.500 2.500-2.500T11 15.500M14 10h4M14 14h4"/><circle cx="8.500" cy="10" r="1.700"/>',
 water:'<path d="M3 9q2.2-3 4.5 0t4.5 0 4.5 0 4.5 0M3 14.5q2.2-3 4.5 0t4.5 0 4.5 0 4.5 0M3 20q2.2-3 4.5 0t4.5 0 4.5 0 4.5 0"/>',nature:'<path d="M5 19C4 9 10 4.5 20 4.5 20 14.5 15 20 5 19zM5 19L14 10.5"/>',culture:'<path d="M3 5.5c6 1.5 12 1.5 18 0M5 11h14M7.5 6.5V20M16.5 6.5V20"/>',food:'<path d="M3.5 11.5h17c0 4.5-3.5 8-8.5 8s-8.5-3.5-8.5-8zM10 11L20 4M13.5 11L21 7"/>',theme:'<circle cx="12" cy="10.5" r="6.5"/><path d="M12 4v13M5.5 10.5h13M12 10.5L8 21M12 10.5L16 21"/>',shopping:'<path d="M5 8.5h14l1 12H4zM8.5 11V7a3.5 3.5 0 0 1 7 0v4"/>',views:'<path d="M2.5 19L9 7l4 7 2.5-4 6 9z"/>',stay:'<path d="M3.5 6v13M3.5 16h17v3M20.5 16v-3.5a3 3 0 0 0-3-3H10V16M6.8 12.5h.1"/>'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${IC[n]||''}</svg>`;
const plural=(n,w,p)=>`${n} ${n===1?w:p||w+'s'}`;
const hrs=h=>h<1?`${Math.round(h*60/5)*5} min`:h>=7?'Full day':`${+h.toFixed(1)} h`;

/* ---------- trips and saved state ---------- */
const VIEWS=['day','nights','discover','map','plan','family','split'];
const KEY='japan-trip-planner-v2',KEY1='japan-trip-planner-v1',REG=Logic.REGIONS,MAIN=Logic.MAIN,TOWNS0=D.rides.towns;
let N=13,S=null;
const clamp=(v,a,b,d)=>{v=Math.round(+v);return Number.isFinite(v)?Math.min(b,Math.max(a,v)):d};
const uid=()=>'p'+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);
const hotels=y=>Object.fromEntries(REG.map(r=>[r,y]));
// Hotel areas on the mainland. inn: {Kyoto:{area,hotel,tier,one}}, where one means a single room for three.
const INNS=(D.inns&&D.inns.regions)||{},innArea=(r,v)=>v&&(INNS[r]||[]).find(a=>a.key===v.area)||null,innHotel=(r,v)=>{const a=innArea(r,v);return a&&a.hotels.find(h=>h.key===v.hotel)||null};
const innPrice=(r,v)=>{const a=innArea(r,v),h=innHotel(r,v);return!a?null:v.one&&a.triple?a.triple:h?h.price:a[v.tier]};
function cleanInn(o){const f={};if(o&&typeof o==='object')for(const r in INNS){const v=o[r];if(!v||typeof v!=='object')continue;const n={area:v.area,hotel:'',tier:Stay.TIERS.includes(v.tier)?v.tier:'mid',one:false},a=innArea(r,n);if(!a)continue;n.one=!!v.one&&!!a.triple;if(!n.one&&innHotel(r,{...n,hotel:v.hotel}))n.hotel=v.hotel;f[r]=n}return f}
const townBase=k=>{const t=TOWNS0.find(t=>t.key===k)||TOWNS0[0];return{town:t.key,label:t.name,lat:t.at[0],lng:t.at[1]}};
const fresh=()=>({id:uid(),title:'Two weeks in May',start:'2027-05-10',nights:13,outAirport:'HND',base:townBase('naha'),free:false,sample:true,stay:HS.clean(),home:null,people:[{id:'p1',name:'Me',votes:{}}],me:'p1',split:null,order:'north',kn:null,knAuto:false,byDay:true,pins:{},seq:[],day:0,note:null,fly:Flights.clean(),part:Logic.cleanPart(),scope:'all',hotel:hotels(30000),rooms:1,roomsHand:false,adults:2,rate:150,view:'day',sat:false,drive:Drive.clean(null,D.drive.defaults),costs:[],ridePay:{},rideAll:false,inn:{}});
const ALIAS={10:31,45:2}; // places that were merged into another
function clean(o){
  const f=fresh();if(!o||typeof o!=='object'||!Array.isArray(o.people)||!o.people.length)return null;const old=!o.start;
  const votes=v=>{const r={};for(const k in v||{}){const id=ALIAS[k]||+k;if('lms'.includes(v[k])&&v[k]&&BY.has(id)&&(r[id]!=='l'))r[id]=v[k]}return r};
  const used=new Set();
  f.people=o.people.slice(0,12).map((p,i)=>{let id=/^p\w{1,14}$/.test(p.id)?p.id:'p'+(i+1);while(used.has(id))id+='x';used.add(id);return{id,name:[...String(p.name||'Person '+(i+1))].slice(0,24).join(''),votes:votes(p.votes)}});
  f.me=f.people.some(p=>p.id===o.me)?o.me:f.people[0].id;
  const s=Logic.cleanSetup({v:1,title:o.title,start:o.start||f.start,nights:o.nights??13,outAirport:o.outAirport,adults:o.adults,voters:[],base:o.base&&!o.base.town?o.base:null});
  if(s){f.start=s.start;f.nights=s.nights;f.outAirport=s.outAirport;f.adults=s.adults;f.title=old?'My saved trip':s.title;if(s.base)f.base={label:s.base.label,lat:s.base.lat,lng:s.base.lng};else if(o.base)f.base=townBase(o.base.town)}
  if(/^p\w{1,14}$/.test(o.id))f.id=o.id;f.sample=old?false:!!o.sample;f.free=!!o.free;f.stay=HS.clean(o.stay);const n=f.nights;
  if(o.home&&typeof o.home==='object'){const h=Logic.cleanSetup({v:1,start:f.start,base:o.home});f.home=o.home.town?townBase(o.home.town):h&&h.base?{label:h.base.label,lat:h.base.lat,lng:h.base.lng}:null}
  if(!f.free&&HS.area(f.stay))f.base=HS.base(f.stay);
  f.split=o.split==null?null:clamp(o.split,0,n,null);f.order=o.order==='south'||o.order==='kansai'?'south':'north';f.scope=o.scope==='me'?'me':'all';
  if(!old&&o.kn&&typeof o.kn==='object')f.kn=Object.fromEntries(MAIN.map(r=>[r,clamp(o.kn[r],0,30,0)]));
  // pins: which day each place is on. -1 means it lost its day when the trip changed. Older saves have no byDay and are moved over by upgrade().
  f.byDay=o.byDay===true;f.knAuto=!!o.knAuto&&!!f.kn;f.fly=Flights.clean(o.fly);f.part=Logic.cleanPart(o.part);f.day=clamp(o.day,0,n,0);f.pins=null;
  if(!old&&o.pins&&typeof o.pins==='object'){f.pins={};for(const k in o.pins)if(BY.has(+k))f.pins[+k]=clamp(o.pins[k],-1,99,-1);if(f.byDay)for(const k in f.pins)if(f.pins[k]>n)f.pins[k]=-1}
  if(Array.isArray(o.seq))f.seq=[...new Set(o.seq.map(Number))].filter(i=>BY.has(i)).slice(0,400);
  if(f.byDay&&!f.pins)f.pins={};if(f.byDay&&o.note&&o.note.n>0)f.note={n:clamp(o.note.n,1,999,1),left:clamp(o.note.left,0,999,0)};
  f.hotel=typeof o.hotel==='number'?hotels(clamp(o.hotel,0,999999,30000)):Object.fromEntries(REG.map(r=>[r,clamp((o.hotel||{})[r],0,999999,30000)]));
  f.rooms=clamp(o.rooms,1,6,1);f.roomsHand=o.roomsHand===undefined?f.rooms>1:!!o.roomsHand;f.rate=clamp(o.rate,50,400,150);
  f.view=f.byDay&&VIEWS.includes(o.view)?o.view:'day';f.sat=!!o.sat;f.inn=cleanInn(o.inn);f.drive=Drive.clean(o.drive,D.drive.defaults);Object.assign(f,Split.clean(o,f.people.map(p=>p.id)));return f;
}
function cleanStore(o){if(!o||o.v!==2||!Array.isArray(o.trips))return null;const ids=new Set(),trips=o.trips.slice(0,30).map(clean).filter(Boolean);for(const t of trips){while(ids.has(t.id))t.id=uid();ids.add(t.id)}return trips.length?{v:2,cur:ids.has(o.cur)?o.cur:trips[0].id,trips}:null}
let ST=null,firstVisit=false;
try{ST=cleanStore(JSON.parse(localStorage.getItem(KEY)));if(!ST){const t=clean(JSON.parse(localStorage.getItem(KEY1)));if(t){ST={v:2,cur:t.id,trips:[t]};localStorage.setItem(KEY,JSON.stringify(ST));localStorage.removeItem(KEY1)}}}catch(e){}
if(!ST){firstVisit=true;const t=fresh();ST={v:2,cur:t.id,trips:[t]}}
S=ST.trips.find(t=>t.id===ST.cur);
let saveOK=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){if(saveOK){saveOK=false;toast('This browser will not remember your picks. Use Save backup on the Votes page.')}}};
// Everything that depends on the dates or the starting point.
const NIGHT0=D.drive.defaults.night,stayArea=()=>S.free?null:HS.area(S.stay);
function useTrip(){N=S.nights;D.drive.defaults.night=stayArea()?HS.park(S.stay):NIGHT0;RD.setStart([S.base.lat,S.base.lng],S.base.label);E.setTrip({start:S.start,nights:N,end:Logic.AIRPORTS[S.outAirport][1],caps:flying()?Flights.room(S.fly,Flights.route(S.fly,S.outAirport,E.end!=='Okinawa'&&S.outAirport!=='OKA',S.split!==0)):{}})}
const flying=()=>!!S.fly.home,flyLeg=(a,b)=>flying()&&TR.flyBy(a,b,S.fly.via)||TR.fly(a,b);
useTrip();
const portName=()=>Logic.AIRPORTS[S.outAirport][0],landing=()=>flying()?S.fly.via:S.outAirport==='OKA'?'HND':S.outAirport,landName=()=>Logic.AIRPORTS[landing()][0],touchesMay=()=>E.DAYS.some(d=>d.getUTCMonth()===4);
const F={fits:true,open:false,q:'',region:'',cats:new Set(),rain:false,free:false,top:false,mine:false,video:false,kayak:false,sort:'best'};
const me=()=>S.people.find(p=>p.id===S.me)||S.people[0];
const vote=(id,p=me())=>p.votes[id]||'';
// Not everyone has to be on every part. part: how many take the long flights, and how many are in Okinawa. null means everyone.
const some=k=>Math.min(S.part[k]||S.adults,S.adults),people=r=>r==='Okinawa'?some('oki'):S.adults,flyers=()=>some('fly'),uneven=()=>people('Okinawa')!==S.adults;
const roomsAt=r=>r!=='Okinawa'||!uneven()?S.rooms:S.part.rooms||Math.min(S.rooms,Math.ceil(people('Okinawa')/2));
// Who travels that day. Only the people on the long flights go to and from the airport.
const onDay=d=>flying()&&(d.type==='arrive'||d.type==='leave')?Math.min(flyers(),people(d.base)):people(d.base);
const actText=()=>uneven()?`${people('Okinawa')} in Okinawa, ${S.adults} on the mainland`:plural(S.adults,'person','people');
const forAll=y=>people()>1?`${yen(y*people())} for ${people()}`:yen(y);
const travStep=(t='Travelers')=>`<span class="ml">${t} <span class="step"><button data-ad="-1" aria-label="Fewer travelers" ${S.adults<2?'disabled':''}>${ic('minus')}</button><b>${S.adults}</b><button data-ad="1" aria-label="More travelers" ${S.adults>11?'disabled':''}>${ic('plus')}</button></span></span>`;
// Every price in the planner follows this number.
function setAdults(n){S.adults=clamp(n,1,12,2);if(S.adults!==3)for(const k in S.inn)if(S.inn[k].one){S.inn[k].one=false;S.hotel[k]=innPrice(k,S.inn[k])}drawTrip();drawGrid();refresh(false);if($('#detail').open&&cur!=null)openDetail(cur)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ad]'),s=e.target.closest('[data-setad]'),h=e.target.closest('[data-hotels]');
  if(b){const host=b.closest('#impact')?'#impact':'#plan',d=b.dataset.ad,i=$$('[data-ad]',$(host)).indexOf(b);setAdults(S.adults+ +d);const x=$$('[data-ad]',$(host))[i];(x&&!x.disabled?x:x&&x.parentElement.querySelector('button:not(:disabled)'))?.focus({preventScroll:true})}else if(s){setAdults(+s.dataset.setad);toast(`Prices are now for ${plural(S.adults,'traveller')}`)}
  else if(h){go('plan');const i=$('.inn');if(i){i.open=true;i.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});i.querySelector('summary').focus({preventScroll:true})}}});
const usd=y=>'$'+Math.round(y/S.rate).toLocaleString('en-US');
const yen=y=>'¥'+Math.round(y).toLocaleString('en-US');
const price=s=>s.feeUnknown?'Price not confirmed':s.cost==='Included'?'Included':s.fee?yen(s.fee)+(s.perRoom?' a room':''):s.cost==='Food'?'Pay for food':'Free';
const total=s=>s.fee*(s.perRoom?roomsAt(s.region):people(s.region));
const FMT=o=>new Intl.DateTimeFormat('en-US',{...o,timeZone:'UTC'}),wday=FMT({weekday:'short'}),wlong=FMT({weekday:'long'}),mday=FMT({month:'short',day:'numeric'}),mlong=FMT({month:'long',day:'numeric'});
const dname=i=>`${wday.format(E.DAYS[i])}, ${mday.format(E.DAYS[i])}`;
const span=t=>{const a=Logic.parseDay(t.start),b=new Date(a.getTime()+t.nights*864e5);return`${mday.format(a)} to ${mday.format(b)}, ${b.getUTCFullYear()}`};
// "Closed Mondays. During your trip that is May 10 and 17."
function closedText(s){
  const out=[];if(s.lastDate){const a=Logic.parseDay(s.firstDate||s.lastDate),b=Logic.parseDay(s.lastDate);out.push(`On from ${mlong.format(a)} to ${mlong.format(b)}, ${b.getUTCFullYear()} only.`)}
  if(s.season){const t=x=>{const[a,b]=x.split('-');return mlong.format(new Date(Date.UTC(2027,a-1,+b)))};out.push(`Runs from about ${t(s.season[0])} to ${t(s.season[1])}.`)}else if(s.months)out.push(`On in ${s.months.map(m=>FMT({month:'long'}).format(new Date(Date.UTC(2027,m-1,1)))).join(', ').replace(/, ([^,]*)$/,' and $1')} only.`);
  if((s.closedDays||[]).length){const n=s.closedDays.map(d=>wlong.format(new Date(Date.UTC(2023,0,1+d)))+'s'),hit=E.DAYS.filter(d=>s.closedDays.includes(d.getUTCDay())).map(d=>mday.format(d));
    out.push(`${s.closedWarn?'Many shops shut on':s.closedMost?'Mostly closed on':'Closed'} ${n.join(' and ')}.${hit.length?` In your trip that means ${hit.length>1?hit.slice(0,-1).join(', ')+' and '+hit[hit.length-1]:hit[0]}.`:''}`)}
  return out.join(' ')}
/* ---------- rides and trains, all estimates ---------- */
const ride=id=>RD.get(id),rail=id=>TR.get(id);
const yens=(a,b)=>`${yen(a)}-${Math.round(b).toLocaleString('en-US')}`,mins=n=>{n=Math.round(n);return n<60?`${n} min`:`${Math.floor(n/60)} h${n%60?` ${n%60} min`:''}`};
const fareText=(q,x=1)=>`${yens(q.low*x,q.high*x)} · about ${usd(q.mid*x)} · ${mins(q.minutes*x)}`;
const TIER=[['#2B7F4F','Under ¥4,000'],['#C96A00','¥4,000 to 10,000'],['#C02F18','Over ¥10,000']],DTIER=[['#2B7F4F','Under 30 min'],['#C96A00','30 to 60 min'],['#C02F18','Over an hour']],RTIER=[['#2B7F4F','Under ¥500'],['#C96A00','¥500 to 2,000'],['#C02F18','Over ¥2,000']],rtier=g=>g.fare<500?0:g.fare<=2000?1:2;
const cars=n=>RD.cars(n||people('Okinawa'));
// Where a mainland day starts and ends. On a day you change cities it ends at the new place.
const mends=d=>{if(d.type==='arrive')return{start:TR.airport(landing()),end:TR.hub(d.base)};if(d.type==='leave')return{start:TR.hub(d.base),end:TR.airport(S.outAirport)};
  if(d.type==='fly'){const l=((flyLeg(d.from,d.base)||{}).legs||[]).find(l=>l.kind==='flight');return d.base==='Okinawa'?{start:TR.hub(d.from),end:l&&l.a}:{start:l&&l.b,end:TR.hub(d.base)}}return{}};
const townDay=d=>TR.day(d,mends(d));
// Every day is one loop, in the order of the day: where you slept, stop 1, stop 2, and back or on to the next town.
const dayRide=(d,R=RD)=>{const ok=d.base==='Okinawa',out=d.type==='fly'&&d.from==='Okinawa';return ok||out?R.chain(d.ids,...oends(d),true):null};
const oends=d=>{const inn=d.type==='arrive'||d.type==='fly'&&d.base==='Okinawa',out=d.type==='leave'||d.type==='fly'&&d.from==='Okinawa';return[inn?'airport':'home',out?'airport':'home']};
// Uber or a rental car for Okinawa. The chosen way is used everywhere: cards, map, days and costs.
const DR=Drive.create(D.drive,{get:id=>RD.get(id),cars:n=>RD.cars(n),ferry:id=>D.rides.boats[id]},BY);
const okiDays=()=>X.plan.days.filter(d=>d.base==='Okinawa'||d.type==='fly'&&d.from==='Okinawa').map(d=>({i:d.i,date:Logic.iso(d.date),chain:dayRide(d),stops:d.ids.filter(id=>BY.get(id).region==='Okinawa')}));
const renting=()=>S.drive.mode==='rent',carDay=d=>renting()&&X.car.on.has(Logic.iso(d.date));
const drv=id=>{if(!renting())return null;const d=X.dayOf.get(+id);return d&&X.car.of&&!carDay(d)?null:DR.trip(S.drive,people('Okinawa'),id)};
const dkm=t=>`${mins(t.minutes)} drive, ${Math.round(t.km)} km`,tripYen=t=>`about ${yen(t.yen)} fuel${t.toll?' and toll':''}`;
const okiCar=(id,q,x=1)=>{const t=drv(id);return t?`${mins(t.minutes*x)} drive · ${Math.round(t.km*x)} km · ${tripYen({...t,yen:t.yen*x})}`:fareText(q,x)};
const vkind=k=>({limited:'localtrain',local:'localtrain',train:'localtrain',flight:'plane',taxi:'car'}[k]||k);
const gic=k=>({walk:'pin',car:'car',taxi:'car',ferry:'boat',boat:'boat',flight:'plane',plane:'plane'}[k]||'train');
// Ferry for island kayak trips, once a day, unless that day already has the boat ticket as a pick.
const ferryYen=ids=>{if(isle())return 0;const k=ids.map(id=>BY.get(id)).filter(s=>s.ferryFee);return!k.length||ids.some(id=>D.rides.boats[id]&&!BY.get(id).ferryFee)?0:Math.max(...k.map(s=>s.ferryFee))*people('Okinawa')};
// Boats between an island hotel and Tomari Port: there, back, and both ways on a main island day.
const isleTrips=d=>{if(!isle())return 0;const last=d.type==='leave'&&d.base==='Okinawa'||d.type==='fly'&&d.from==='Okinawa',first=d.type==='arrive'&&d.base==='Okinawa'||d.type==='fly'&&d.base==='Okinawa';return last||first?1:d.base==='Okinawa'&&d.ids.some(id=>BY.get(id).region==='Okinawa'&&!D.rides.boats[id])?2:0};
const isleYen=d=>{const a=isle();return a?Math.round(a.ferry/2)*isleTrips(d)*people('Okinawa'):0};
// Getting around, day by day: Okinawa car, trains between cities, local trains and the last stretch by taxi.
function moves(){
  return X.plan.days.map(d=>{
    const a=onDay(d),c=cars(a),r=dayRide(d),o={d,car:r,rent:carDay(d)?X.car.days[Logic.iso(d.date)]:null,uberYen:0,ferryYen:ferryYen(d.ids)+isleYen(d),local:townDay(d),move:null,out:null,inn:null,unknown:false};if(d.type==='arrive'&&d.base!=='Okinawa')o.inn=TR.fromAirport(d.base,landing());
    if(d.type==='train')o.move=TR.hop(d.from,d.base);if(d.type==='fly')o.move=flyLeg(d.from,d.base)||{legs:[],fare:null};if(d.type==='leave')o.out=TR.toAirport(d.base,S.outAirport);
    o.uberYen=o.rent||!r?0:(r.mid+r.toll)*c;o.carYen=o.rent?o.rent.yen:o.uberYen;o.moveYen=o.move&&o.move.fare?o.move.fare*a:0;o.outYen=((o.out?o.out.fare:0)+(o.inn?o.inn.fare:0))*a;o.localYen=o.local?o.local.fare*a:0;o.taxiYen=o.local?o.local.taxi*c:0;
    o.unknown=!!o.move&&(o.move.fare==null||o.move.unknown);o.yen=o.carYen+o.ferryYen+o.moveYen+o.outYen+o.localYen+o.taxiYen;return o})}

/* ---------- derived ---------- */
let X={};
const score=id=>{let t=0,l=0;for(const p of S.people){const v=p.votes[id];if(v==='l'){t+=2;l++}else if(v==='m')t+=1;else if(v==='s')t-=1}return{t,l}};
const closedOn=(s,d)=>{const c=E.closed(s,d.date);return c==='warn'?'':c};
// On a day with a flight inside Japan you have either the morning in one place or the evening in the other, never both.
const flySide=d=>d.type==='fly'&&flying()?Flights.side(S.fly):'';
const wrongCity=(d,s)=>flySide(d)==='before'?d.from!==s.region:d.base!==s.region&&flySide(d)!=='after'&&!((d.type==='fly'||d.type==='train')&&d.from===s.region)&&!E.near(d,s)&&!E.onWay(d,s)||flySide(d)==='after'&&d.base!==s.region;
const tally=ids=>[...ids].filter(i=>BY.has(i)).map(id=>({id,score:Math.max(.5,score(id).t)})).sort((a,b)=>a.id-b.id);
const favs=()=>{const ids=new Set();for(const p of S.people)for(const k in p.votes)if(p.votes[k]==='l')ids.add(+k);return tally(ids)};
// Hakone is reached from Odawara, the lakes from Kawaguchiko. Sleep on the side with more to do.
function fujiSide(list){const fuji={};for(const p of list){const s=BY.get(p.id),a=D.trains&&D.trains.access[p.id];if(s.region==='Fuji'&&a)fuji[a.fromHub]=(fuji[a.fromHub]||0)+s.hours}if(TR.setHub('Fuji',(fuji.odawara||0)>(fuji.kawaguchiko||0)?'odawara':'kawaguchiko'))E.reset()}
// Hearts suggest how to share out the nights. Only what someone put on a day is in the plan.
function derive(){
  const loved=favs(),all=tally(Object.keys(S.pins).map(Number));if(!S.roomsHand)S.rooms=Math.min(6,Math.max(1,Math.ceil(S.adults/2)));fujiSide(all.length?all:loved);
  const sug=E.suggest(loved,S.order,S.knAuto?null:S.kn),k=Math.min(N,S.split??sug.k),auto=E.at(k,loved,S.order,S.kn),plan=E.plan(all,auto.nights,S.pins);
  HR=new Map();for(const d of plan.days)if(d.ids.length)d.ids=arrange(d);{const on=plan.days.flatMap(d=>d.ids),s=new Set(on);S.seq=[...on,...S.seq.filter(i=>!s.has(i))].slice(0,400)}
  const bad=new Set(plan.left);for(const d of plan.days){for(const id of d.ids){const s=BY.get(id);if(wrongCity(d,s)||closedOn(s,d))bad.add(id)}
    const keep=d.ids.filter(id=>!bad.has(id));while(keep.length&&overOf({...d,ids:keep}))bad.add(keep.pop())}
  const picks=all.filter(p=>S.pins[p.id]>=0);
  X={loved,picks,ids:new Set(picks.map(p=>p.id)),sug,k,auto,plan,bad:[...bad],alloc:auto.alloc,maybes:Object.values(me().votes).filter(v=>v==='m').length,dayOf:new Map(plan.days.flatMap(d=>d.ids.map(id=>[id,d]))),freeDays:picks.length?plan.days.filter(d=>d.type==='full'&&!d.ids.length).length:0,opt:new Map(),fit:new Map()};
  X.oki=okiDays();X.car=DR.compare(S.drive,people('Okinawa'),X.oki,S.rate);S.day=Math.min(S.day,N);
}
// Trips saved before days were filled by hand had their hearts sorted into days. Keep that plan as it was shown.
function upgrade(){
  if(S.byDay)return;const old=S.pins,list=tally((S.scope==='me'?[me()]:S.people).flatMap(p=>Object.keys(p.votes).filter(k=>p.votes[k]==='l').map(Number)).filter((x,i,a)=>a.indexOf(x)===i));S.byDay=true;S.pins={};fujiSide(list);
  const sug=E.suggest(list,S.order,S.kn),k=Math.min(N,S.split??sug.k),auto=E.at(k,list,S.order,S.kn),plan=old?E.plan(list,auto.nights,old):auto;let n=0;
  for(const d of plan.days)for(const id of d.ids){const s=BY.get(id);S.pins[id]=wrongCity(d,s)||closedOn(s,d)?-1:d.i;n++}
  if(n){S.split=k;if(!S.kn){S.kn={...auto.alloc};S.knAuto=true}S.note={n,left:list.length-n}}
}

/* ---------- what fits on a day ---------- */
const mainIds=ids=>ids.filter(id=>!(E.parent.has(id)&&ids.includes(E.parent.get(id))));
let HR=new Map();
// Hours a day takes: time at each stop, plus the rides between them that the stops add. Boats count once for each port.
function dayH(d){
  const ids=mainIds(d.ids);if(!ids.length)return 0;const k=d.i+'|'+ids.join();if(HR.has(k))return HR.get(k);
  let h=ids.reduce((t,id)=>t+BY.get(id).hours,0);const c=dayRide({...d,ids}),l=townDay({...d,ids}),[a,z]=oends(d);if(c)h+=(c.minutes-(a===z?0:RD.chain([],a,z).minutes))/60;if(l)h+=l.minutes/60;
  const port=new Map(),is=isle();for(const id of ids){const f=D.rides.boats[id];if(f)port.set(f.port,Math.max(port.get(f.port)||0,is?Math.max(0,(f.hours||0)-is.hours):f.hours||0))}for(const v of port.values())h+=v;
  if(is&&ids.some(id=>BY.get(id).region==='Okinawa'&&!D.rides.boats[id]))h+=is.hours;
  HR.set(k,h);return h}
// One big outing may fill a whole day, however long it is.
const fitsDay=(d,ids)=>{const m=mainIds(ids);return!m.length||m.length===1&&d.cap>=7||dayH({...d,ids})<=d.cap+.01};
const overOf=d=>fitsDay(d,d.ids)?0:Math.max(0,dayH(d)-d.cap-.25);
// Put a stop where it makes the day's loop shortest, without changing the order of the others.
function placeIn(d,ids,id){if(E.parent.has(id)){const j=ids.indexOf(E.parent.get(id));return j<0?[...ids,id]:[...ids.slice(0,j+1),id,...ids.slice(j+1)]}
  let best=null,bh=1e9;for(let i=ids.length;i>=0;i--){if(i<ids.length&&E.parent.has(ids[i]))continue;const x=[...ids.slice(0,i),id,...ids.slice(i)],h=dayH({...d,ids:x});if(h<bh-.01){bh=h;best=x}}return best||[...ids,id]}
function arrange(d){const at=new Map(S.seq.map((id,i)=>[id,i])),kids=d.ids.filter(id=>E.parent.has(id));let L=d.ids.filter(id=>!E.parent.has(id)&&at.has(id)).sort((a,b)=>at.get(a)-at.get(b));for(const id of d.ids)if(!E.parent.has(id)&&!at.has(id))L=placeIn(d,L,id);for(const id of kids)L=placeIn(d,L,id);return L}
// The quickest order for a day, or null when it is already the quickest.
function bestOrder(d){const m=mainIds(d.ids);if(m.length<2||m.length>6)return null;const now=dayH(d);let best=null,bh=now-.08;const go=(done,rest)=>{if(!rest.length){const h=dayH({...d,ids:done});if(h<bh){bh=h;best=done}return}for(const id of rest)go([...done,id],rest.filter(x=>x!==id))};go([],m);return best&&{ids:best,saves:now-bh}}
const used=d=>dayH(d),room=d=>Math.max(0,d.cap-used(d)),h1=h=>h<.95?`${Math.round(h*60/5)*5} min`:`${+h.toFixed(1)} h`;
const withIt=(id,d)=>({...d,ids:placeIn(d,d.ids.filter(x=>x!==id),id)}),adds=(id,d)=>dayH(withIt(id,d))-(d.ids.includes(id)?0:used(d));
// Why a place cannot go on a day. An empty string means it can.
function block(id,d){
  const s=BY.get(id);if(!d)return'travel';if(d.ids.includes(id))return'here';if(!d.cap)return'travel';if(wrongCity(d,s))return'region';if(closedOn(s,d))return'closed';if(d.type==='fly'&&d.ids.some(i=>BY.get(i).region!==s.region))return'side';
  const p=E.parent.get(id);if(p)return d.ids.includes(p)?'':'parent';
  if(d.ids.length&&dayH(d)+BY.get(id).hours>d.cap)return'full';return fitsDay(d,d.ids.length?withIt(id,d).ids:[id])?'':'full'}
const blockText=(id,d)=>{const s=BY.get(id),b=block(id,d);return{here:'Already on this day',travel:'No time that day, you are travelling',region:d.type==='fly'&&(d.from===s.region||d.base===s.region)?d.from===s.region?`You fly out of ${RNAME[d.from]} too early that day`:`You land in ${RNAME[d.base]} too late that day`:`You are in ${RNAME[d.base]} that day`,side:`That day already has plans on the other side of your flight`,closed:s.lastDate||s.season||s.months?'Not open on that date':`Closed on ${wlong.format(d.date)}s`,parent:E.parent.has(id)?`Needs ${BY.get(E.parent.get(id)).name} on the same day`:'',full:d.ids.length?`Only ${h1(room(d))} left, and this needs ${h1(adds(id,d))}`:`Too long for this day`}[b]||''};
const daysFor=id=>{if(!X.fit.has(id))X.fit.set(id,X.plan.days.filter(d=>!block(id,d)));return X.fit.get(id)};
const lovers=id=>S.people.filter(p=>p.votes[id]==='l'),andList=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const lovedBy=id=>{const l=lovers(id);return!l.length?'':S.people.length<2?'Your favorite':l.length===S.people.length?'Everyone loves this':`${andList(l.map(p=>p.name==='Me'?'You':p.name))} ${l.length===1&&l[0].name!=='Me'?'loves':'love'} this`};
const boaty=s=>s.area==='Kerama Islands'||/\bdiv(e|ing)\b|ferry|boat|Kudaka|Tsuken/i.test(s.name);
// Everything that still fits a day, best first: favorites, then places close to what is already there.
function options(d){
  if(X.opt.has(d.i))return X.opt.get(d.i);const at=d.ids.map(i=>BY.get(i)),next=X.plan.days[d.i+1],flies=next&&['fly','leave'].includes(next.type)&&d.base==='Okinawa',L=[];
  for(const s of STOPS){if(s.id in S.pins&&S.pins[s.id]>=0||vote(s.id)==='s'||block(s.id,d))continue;const q=score(s.id);let v=q.t*4+(s.top?3:0)+(s.id*7919%97)/97;if(q.t<0)v-=8;
    if(E.parent.has(s.id))v+=6;if(at.some(a=>a.area===s.area))v+=5;else if(at.some(a=>Logic.dist(a,s)<4))v+=3;if(d.base!==s.region)v-=4;if(E.closed(s,d.date)==='warn')v-=4;if(flies&&boaty(s))v-=9;if(/airport/i.test(s.area))v+=['arrive','leave','fly'].includes(d.type)?3:-6;L.push({s,v})}
  // Mix the kinds, so the first six are not all beaches.
  L.sort((a,b)=>b.v-a.v);const out=[],seen={};while(L.length){let j=0,bv=-1e9;for(let i=0;i<Math.min(L.length,30);i++){const v=L[i].v-(seen[L[i].s.cat]||0)*1.3;if(v>bv){bv=v;j=i}}const x=L.splice(j,1)[0];seen[x.s.cat]=(seen[x.s.cat]||0)+1;out.push(x.s)}
  X.opt.set(d.i,out);return out}
const isFull=d=>!d.cap||!options(d).length;
// The nights stop moving by themselves once something is on a day.
function lock(){if(S.split==null)S.split=X.k;if(!S.kn){S.kn={...X.alloc};S.knAuto=true}S.sample=false}
const snap=()=>{const o={seq:[...S.seq],pins:{...S.pins},split:S.split,kn:S.kn&&{...S.kn},knAuto:S.knAuto,order:S.order,day:S.day,note:S.note,sample:S.sample};return()=>{Object.assign(S,o,{pins:{...o.pins}});useTrip();refresh(false)}};
// Nights, order or dates change: every day's plans move with the city they are in. What has no place left waits in "Needs a new day".
const planSrc=()=>({pins:{...S.pins},base:X.plan.days.map(d=>d.base)});
function reshape(change,src=planSrc()){
  change();useTrip();if(S.knAuto){S.kn=null;S.knAuto=false}S.pins={};derive();const ids=Object.keys(src.pins).map(Number).filter(i=>BY.has(i)).sort((a,b)=>E.parent.has(a)-E.parent.has(b)||src.pins[a]-src.pins[b]);if(!ids.length)return 0;
  const days=X.plan.days,put=(id,d)=>{const s=BY.get(id),p=E.parent.get(id);if(!d||!d.cap||wrongCity(d,s)||closedOn(s,d)||p&&!d.ids.includes(p)||!fitsDay(d,placeIn(d,d.ids,id)))return false;S.pins[id]=d.i;d.ids=placeIn(d,d.ids,id);return true};
  for(const id of ids){const i=src.pins[id],b=src.base&&src.base[i],same=b?days.filter(d=>d.base===b):[],at=b?src.base.slice(0,i).filter(x=>x===b).length:-1,first=b?same[at]:days[i];if(!(put(id,first)||same.some(d=>put(id,d))||days.some(d=>put(id,d))))S.pins[id]=-1}
  lock();derive();return X.plan.left.length}
const lostMsg=n=>n?` ${plural(n,'place needs','places need')} a new day.`:'';
const BN=r=>r==='Fuji'?TR.hubName('Fuji')+(TR.hub('Fuji')==='odawara'?' (for Hakone)':''):r;
const RNAME={Tochigi:'Tochigi and Nikko',Tokyo:'Tokyo',Fuji:'Mt. Fuji and Hakone',Kyoto:'Kyoto and Nara',Osaka:'Osaka',Hiroshima:'Hiroshima',Okinawa:'Okinawa'};

/* ---------- pictures ---------- */
// A photo that cannot load is replaced by its drawing.
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&t.dataset.pid){const s=BY.get(+t.dataset.pid);t.insertAdjacentHTML('afterend',Art.scene(s));t.remove()}},true);
const pic=(s,alt)=>D.photos[s.id]?`<img data-pid="${s.id}" src="${D.photos[s.id]}" alt="${alt?esc(s.name):''}" loading="lazy" decoding="async" draggable="false">`:Art.scene(s);
const thumb=s=>D.thumbs[s.id]?`<img data-pid="${s.id}" src="${D.thumbs[s.id]}" alt="" loading="lazy" decoding="async" draggable="false">`:Art.scene(s);

/* ---------- small helpers ---------- */
let toastT,toastAt=0;function toast(msg,act,fn){toastAt=Date.now();const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>${act?`<button>${esc(act)}</button>`:''}`;const host=$$('dialog[open]:not(.tr)').pop()||document.body;host.append(t);t.classList.add('on');if(act)t.querySelector('button').onclick=()=>{t.classList.remove('on');fn()};clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),act?6500:4200)}
// The phone Back button closes a card first, then goes back a page.
const H={wait:false,q:[],
  push(o){if(H.wait){H.q.push(o);return}try{history.pushState(o,'')}catch(e){}},
  back(){H.wait=true;history.back();setTimeout(H.flush,400)},
  flush(){if(!H.wait)return;H.wait=false;H.q.splice(0).forEach(H.push)}};
addEventListener('popstate',e=>{if(H.wait)return H.flush();const st=e.state||{},top=$$('dialog[open]:not(.tr)').pop();
  if(top){if(st.dlg===top.id)return;top._pop=true;top.close();return}
  if(st.dlg){H.wait=true;history.back();setTimeout(H.flush,400);return}
  if(st.view)go(st.view,true)});
function openDlg(d){if(!d.open){d._pop=false;d.showModal();H.push({dlg:d.id})}}
$$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{if($('#toast').parentNode===d)document.body.append($('#toast'));if(!d._pop&&!d.open&&history.state&&history.state.dlg===d.id)H.back();d._pop=false})});
function modal(title,body,cls=''){const m=$('#modal');if(m.contains($('#toast')))document.body.append($('#toast'));m.className=cls;m.setAttribute('aria-label',title);m.innerHTML=`<div class="mhead"><h2>${esc(title)}</h2><button class="round" data-close aria-label="Close">${ic('x')}</button></div><div class="mbody">${body}</div>`;openDlg(m);m.scrollTop=0;return m}
document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))e.target.closest('dialog').close()});
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const copyText=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){return false}};
// Redraw a part of the page and put the keyboard focus back where it was.
function keep(el,draw){const a=document.activeElement;let sel='';if(a&&a!==el&&el.contains(a)){if(a.id)sel='#'+CSS.escape(a.id);else sel=a.tagName.toLowerCase()+[...a.attributes].filter(x=>x.name.startsWith('data-')&&x.value!=='').map(x=>`[${x.name}="${CSS.escape(x.value)}"]`).join('')}
  draw();if(sel&&sel.length>6||sel[0]==='#'){const b=el.querySelector(sel);if(b&&!b.disabled)b.focus({preventScroll:true});else if(b)b.parentElement.querySelector('button:not(:disabled)')?.focus({preventScroll:true})}}

/* ---------- voting ---------- */
function setVote(id,v,quiet,el){
  const p=me(),old=p.votes[id]||'';if(v&&v!==old)p.votes[id]=v;else delete p.votes[id];
  if(p.votes[id]==='l'&&el)celebrate(id,el);
  refresh();
  if(!quiet){const s=BY.get(id),now=p.votes[id];toast(now==='l'?`${s.name} is one of ${p.name==='Me'?'your':p.name+"'s"} favorites`:now==='m'?`${s.name} marked maybe`:now==='s'?`${s.name} skipped`:`${s.name} vote removed`,'Undo',()=>{if(old)p.votes[id]=old;else delete p.votes[id];refresh()})}
}
function celebrate(id,el){if(!window.Motion)return;const q=ride(id),g=rail(id);
  try{Motion.pick(el.closest('.card,.dpic')||el,q?{kind:q.ferry?'ferry':'car',text:q.ferry?(q.ferry.cost?'Ferry '+yen(q.ferry.cost):'By boat'):drv(id)?dkm(drv(id)):'About '+yen(q.mid)}:{kind:g?vkind(g.mode):'localtrain',text:g?(g.fare?forAll(g.fare):`${mins(g.minutes)} on foot`):'On the list'});if(el.matches('.hrt'))Motion.burst(el)}catch(e){console.warn(e)}}

/* ---------- header and hero ---------- */
const TABS={day:['cal','Plan'],discover:['compass','Ideas'],family:['people','Votes'],plan:['plane','Trip']},PARENT={nights:'day',map:'discover',split:'plan'};
$$('[data-go]').forEach(b=>{if(!b.classList.contains('brand')){const[t,n]=TABS[b.dataset.go];b.innerHTML=ic(t)+`<span>${n}</span>`}b.addEventListener('click',()=>go(b.dataset.go))});
$$('i[data-i]').forEach(i=>i.outerHTML=ic(i.dataset.i));
document.body.insertAdjacentHTML('afterbegin',Art.defs);
$('#scOki').innerHTML=Art.sceneOki;$('#scMain').innerHTML=Art.sceneMain;
function drawTrip(){
  $('#folds').innerHTML='<i></i>'.repeat(N);$('#nights').classList.toggle('many',N>16);
  const last=E.end==='Okinawa';$('#nights').innerHTML=Array.from({length:N},(_,i)=>`<li>${last?'<b>·</b>':`<b>${E.DAYS[i].getUTCDate()}</b><small>${wday.format(E.DAYS[i])}</small>`}</li>`).join('');
  $('#thumb').setAttribute('aria-valuemax',N);
  const n=new Date(),d=Math.round((E.DAYS[0]-Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);
  $('#tripName').textContent=S.title;$('#countdown').innerHTML=(d>1?`${d} days<span class="tg"> to go</span>`:d===1?'Tomorrow!':d>=-N?'Happening now':mday.format(E.DAYS[0]))+`, ${plural(S.adults,'person','people')}`;
  const pre=[Math.round(N*.69),Math.round(N*.46),Math.round(N*.23)];$$('[data-split]').forEach((b,i)=>b.dataset.split=pre[i]);
  document.title=`${S.title} · Japan trip planner`;
}

let shown=null,anim=0;
function paintSplit(p){ // p is 0 to 1
  shown=p;const sc=$('#screen'),W=sc.clientWidth,H=$('.scenes').clientHeight;if(!W)return;
  sc.style.setProperty('--p',p*100+'%');sc.style.setProperty('--tx',Math.round(Math.min(W-34,Math.max(34,p*W))-p*W)+'px');
  const s=Math.max(W/1440,H/320);
  $$('[data-depth]',$('#scOki')).forEach(g=>g.setAttribute('transform',`translate(${((p-1)*W/2/s*g.dataset.depth).toFixed(1)} 0)`));
  $$('[data-depth]',$('#scMain')).forEach(g=>g.setAttribute('transform',`translate(${(p*W/2/s*g.dataset.depth).toFixed(1)} 0)`));
}
function slideTo(p){cancelAnimationFrame(anim);if(shown==null||calm)return paintSplit(p);const a=shown,t0=performance.now();const f=t=>{const u=Math.min(1,(t-t0)/420),e=1-(1-u)**3;paintSplit(a+(p-a)*e);if(u<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)}
new ResizeObserver(()=>paintSplit(shown??X.k/N)).observe($('#screen'));
function sides(k){
  const L=$('#sideL'),R=$('#sideR'),W=$('#screen').clientWidth||900;
  L.innerHTML=k?`<b>${k}</b><span>${k===1?'night':'nights'} Okinawa</span>`:'';R.innerHTML=N-k?`<b>${N-k}</b><span>${N-k===1?'night':'nights'} mainland</span>`:'';
  L.classList.toggle('tight',k/N*W<190);R.classList.toggle('tight',(N-k)/N*W<190);L.classList.toggle('gone',k/N*W<84);R.classList.toggle('gone',(N-k)/N*W<84);
  $$('#nights li').forEach((li,i)=>li.classList.toggle('ok',i<k));
  const t=$('#thumb');t.setAttribute('aria-valuenow',k);t.setAttribute('aria-valuetext',`${plural(k,'night')} in Okinawa, ${plural(N-k,'night')} on the mainland`);
}
function setSplit(k,animate=true){const back=src0?src0.back:snap(),was=src0?src0.was:X.plan.left.length,n=reshape(()=>S.split=clamp(k,0,N,6),src0?src0.src:undefined);src0=null;refresh(animate);if(n>was)toast(lostMsg(n).trim(),'Undo',back)}
let src0=null;
const scr=$('#screen');let drag=null;
scr.addEventListener('pointerdown',e=>{if(e.button)return;src0=null;drag={src:planSrc(),back:snap(),was:X.plan.left.length,id:e.pointerId,x:e.clientX,y:e.clientY,on:!!e.target.closest('#thumb')||e.pointerType==='mouse'};if(drag.on)scr.setPointerCapture(e.pointerId)});
scr.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
  if(!drag.on){if(Math.abs(e.clientX-drag.x)<8)return;drag.on=true;scr.setPointerCapture(e.pointerId)}
  drag.moved=drag.moved||Math.abs(e.clientX-drag.x)>3;if(!drag.moved)return;scr.classList.add('drag');
  const r=scr.getBoundingClientRect(),p=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));cancelAnimationFrame(anim);paintSplit(p);
  const k=Math.round(p*N);if(k!==X.k||S.split==null){src0=drag;reshape(()=>S.split=k,drag.src);sides(k);heroText()}});
const endDrag=e=>{if(!drag)return;const d=drag;drag=null;scr.classList.remove('drag');if(e.type==='pointercancel'&&!d.moved)return;
  if(!d.moved&&!e.target.closest('#thumb')){const r=scr.getBoundingClientRect();return setSplit(Math.round((e.clientX-r.left)/r.width*N))}
  if(d.moved)setSplit(X.k);$('#thumb').focus({preventScroll:true})};
scr.addEventListener('pointerup',endDrag);scr.addEventListener('pointercancel',endDrag);
$('#thumb').addEventListener('keydown',e=>{const m={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:3,PageDown:-3}[e.key];let k=m?X.k+m:e.key==='Home'?0:e.key==='End'?N:null;if(k==null)return;e.preventDefault();setSplit(k)});
$$('[data-split]').forEach(b=>b.onclick=()=>setSplit(+b.dataset.split));
$('#useSuggested').onclick=()=>{const back=snap(),n=reshape(()=>{S.split=null});refresh();toast('Using the suggested nights.'+lostMsg(n),'Undo',back)};

/* mainland nights, region by region */
const setNights=(r,d)=>{const a={...X.alloc},last=E.end;let o;if(d>0){o=MAIN.filter(x=>x!==r&&a[x]>0).sort((x,y)=>a[y]-a[x]||(x===last)-(y===last))[0];if(!o)return}else{if(!a[r])return;o=r!==last&&Logic.isMain(last)?last:MAIN.filter(x=>x!==r).sort((x,y)=>a[y]-a[x])[0]}
  const back=snap();a[r]+=d;a[o]-=d;const lost=reshape(()=>{S.kn=a;S.knAuto=false;S.split=X.k});S.knAuto=false;refresh();toast((d>0?`One night moved from ${o} to ${r}.`:`One night moved from ${r} to ${o}.`)+lostMsg(lost),'Undo',back)};
function drawStrip(){
  const m=N-X.k,a=X.alloc,el=$('#regionStrip');keep(el,()=>{el.innerHTML=m?`<div class="rsh"><h2>${plural(m,'mainland night')}, north to south</h2><p>${S.kn&&!S.knAuto?`Your own choice. <button class="link" data-rauto="1">Suggest for me</button>`:'Use + and − to change how long you stay in each place.'}</p></div>
   <ol class="rs">${MAIN.map(r=>`<li class="${a[r]?'':'zero'}" style="--c:${RC[r]};--n:${a[r]}"><button class="rsn" data-rgo2="${r}" aria-label="Show ${esc(RNAME[r])} on the map">${r}</button><div class="step"><button data-rn="${r}" data-d="-1" aria-label="Fewer nights in ${r}" ${a[r]?'':'disabled'}>${ic('minus')}</button><b aria-label="${plural(a[r],'night')} in ${r}">${a[r]}</b><button data-rn="${r}" data-d="1" aria-label="More nights in ${r}" ${a[r]>=m?'disabled':''}>${ic('plus')}</button></div></li>`).join('')}</ol>`:''});
}
$('#regionStrip').addEventListener('click',e=>{const b=e.target.closest('[data-rn]'),g=e.target.closest('[data-rgo2]');if(b)setNights(b.dataset.rn,+b.dataset.d);else if(e.target.closest('[data-rauto]')){const back=snap(),n=reshape(()=>{S.kn=null;S.knAuto=false;S.split=X.k});refresh();toast('Using the suggested nights in each city.'+lostMsg(n),'Undo',back)}
  else if(g){go('map');setTimeout(()=>Map1.region(g.dataset.rgo2),80)}});

const regInfo=r=>D.regions&&D.regions[r]&&typeof D.regions[r]==='object'?D.regions[r]:{};
const weather=r=>regInfo(r).mayWeather||'';
const bases=()=>MAIN.filter(r=>X.alloc[r]>0),bed=r=>r==='Okinawa'&&S.free?0:S.hotel[r]||0,roomsIn=r=>S.inn[r]&&S.inn[r].one?1:S.rooms,hotelYen=()=>X.k*bed('Okinawa')*roomsAt('Okinawa')+MAIN.reduce((t,r)=>t+X.alloc[r]*bed(r)*roomsIn(r),0);
function heroText(){
  const g=X.sug,k=X.k,all=S.scope==='all'&&S.people.length>1,flyHome=Logic.isMain(E.end)?`You fly home from ${portName()}, so the last night stays in ${E.end}.`:'You fly home from Naha, so Okinawa comes last.';
  $('#headline').innerHTML=`<em class="ok">${plural(k,'night')} Okinawa</em> <i>·</i> <em class="mn">${plural(N-k,'night')} mainland</em>`;
  $('#why').textContent='Each day belongs to the place where you sleep, so your nights decide what you can add to it.'+(g.empty?'':g.ok&&g.main?` ${all?'Everyone’s':'Your'} favorites point to ${plural(g.k,'night')} in Okinawa and ${N-g.k} on the mainland.`:g.ok?' All your favorites so far are in Okinawa.':g.main?' All your favorites so far are on the mainland.':'')+' '+flyHome;
  const u=$('#useSuggested'),same=S.split==null||S.split===g.k||g.empty;u.hidden=same;u.innerHTML=ic('undo')+`Use suggested split (${g.k} and ${N-g.k})`;
  $('#dragHint').textContent='Drag the sun, or tap one of these';
  $$('[data-split]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.split===k));
  const left=X.plan.left,m=N-k,cost=hotelYen(),may=touchesMay(),paid=(bed('Okinawa')?k:0)+m,same1=MAIN.every(r=>S.hotel[r]===S.hotel.Tokyo);
  $('#nwarn').innerHTML=`${left.length?`<p class="warn">${plural(left.length,'place needs','places need')} a new day after this change: ${left.slice(0,4).map(id=>esc(BY.get(id).name)).join(', ')}${left.length>4?` and ${left.length-4} more`:''}. They wait on the Plan page.</p>`:''}${k===N&&E.end!=='Okinawa'?`<p class="warn">You fly home from ${esc(portName())}. Keep at least the last night in ${E.end}, or fly there first on the last day.</p>`:''}${k===0&&E.end==='Okinawa'?'<p class="warn">You fly home from Naha, but no night is in Okinawa.</p>':''}`;
  $('#impact').innerHTML=`<div><h2>${yen(cost)} <small>${usd(cost)} in hotels</small></h2><p>${paid?`Estimate for ${plural(paid,'paid night')}.`:'No paid nights.'}${k&&S.free?` Okinawa nights are free at ${esc(S.base.label)}.`:''}</p><div class="set"><label>Room, per night <span class="inp">¥<input id="hotel" type="number" inputmode="numeric" min="0" step="1000" value="${same1?S.hotel.Tokyo:''}" placeholder="Mixed"></span></label><label>Rooms <span class="inp"><input id="rooms" type="number" inputmode="numeric" min="1" max="6" value="${S.rooms}"></span></label></div>${people()>2*S.rooms?`<p class="warn" id="crowd">${plural(S.rooms,'room')} for ${people()} people. Most rooms sleep 2.</p>`:''}<div class="iset">${travStep()}<button class="btn" data-hotels>${ic('bed')}Choose hotels by city</button></div></div>
   <div class="wx">${may?`<h2>May weather</h2>${k?`<p><b class="ok">Okinawa</b> ${esc(weather('Okinawa'))}</p>`:''}${m?`<p><b class="mn">Mainland</b> ${esc(weather(bases().includes('Tokyo')?'Tokyo':bases()[0]||'Tokyo'))}</p>`:''}`:`<h2>Weather</h2><p>May notes only so far. For ${esc(FMT({month:'long'}).format(E.DAYS[0]))}, check a climate guide before you pack.</p>`}</div>`;
  drawStrip();drawVideos();
}
$('#impact').addEventListener('change',e=>{if(e.target.id==='hotel'&&e.target.value!=='')S.hotel=hotels(clamp(e.target.value,0,999999,30000));if(e.target.id==='rooms')S.roomsHand=true,S.rooms=clamp(e.target.value,1,6,1);const id=e.target.id;refresh();$('#'+id)?.focus()});
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){openDetail(+o.dataset.open);return}const g=e.target.closest('[data-go2]');if(g){const m=g.closest('dialog');if(m){m.close();if($('#detail').open)$('#detail').close()}go(g.dataset.go2)}});

/* ---------- filters and cards ---------- */
const hasVideo=STOPS.some(s=>s.video);
const chip=(k,label,on,icon,extra='')=>`<button class="chip" data-f="${k}" aria-pressed="${!!on}" ${extra}>${icon?ic(icon):''}<span>${label}</span></button>`;
function drawFilters(){
  $('#filters').innerHTML=`<div class="frow"><label class="search"><span class="vh">Search</span>${ic('search')}<input id="q" type="search" placeholder="Search places, food, beaches" value="${esc(F.q)}"></label>
   <div class="seg regs" role="group" aria-label="Region"><button data-r="" aria-pressed="${!F.region}">All</button>${REG.map(r=>STOPS.some(s=>s.region===r)?`<button data-r="${r}" aria-pressed="${F.region===r}" style="--c:${RC[r]}">${r}</button>`:'').join('')}</div>
   <label class="sort"><span>Sort</span><select id="sort"><option value="best">Best for us</option><option value="area">Close together</option><option value="price">Lowest price</option><option value="short">Shortest first</option><option value="near">Shortest ride</option><option value="name">A to Z</option></select></label></div>
   <div class="frow fsm" role="group" aria-label="Filters">${chip('fits','Only what still fits',F.fits,'check')}${chip('mine','My favorites',F.mine,'heart')}<span class="lm seg" role="group" aria-label="Show as"><button data-go2="discover">List</button><button data-go2="map">Map</button></span></div>
   <details class="fmore" ${F.open?'open':''}><summary>More filters</summary><div class="frow scroll" role="group" aria-label="More filters">${chip('top','Top picks',F.top,'star')}${chip('rain','Good in rain',F.rain,'rain')}${chip('free','Free',F.free,'yen')}${STOPS.some(s=>s.kayak)?chip('kayak','Kayaking',F.kayak,'kayak'):''}${hasVideo?chip('video','Has a video',F.video,'play'):''}<span class="div"></span>${Object.entries(CATS).filter(([c])=>STOPS.some(s=>s.cat===c)).map(([c,[n,col]])=>chip('c:'+c,n,F.cats.has(c),c,`style="--c:${col}"`)).join('')}</div></details>`;$('.fmore').ontoggle=e=>F.open=e.target.open;
  $('#sort').value=F.sort;
}
// The map fills what is left under the filters.
new ResizeObserver(()=>{const h=$('#filters').offsetHeight;if(h)document.documentElement.style.setProperty('--fh',h+'px')}).observe($('#filters'));
$('#filters').addEventListener('click',e=>{const r=e.target.closest('[data-r]'),f=e.target.closest('[data-f]');
  if(r){F.region=r.dataset.r;$$('[data-r]').forEach(b=>b.setAttribute('aria-pressed',b===r));drawGrid();Map1.region(F.region)}
  if(f){const k=f.dataset.f;let on;if(k.startsWith('c:')){const c=k.slice(2);on=!F.cats.delete(c);if(on)F.cats.add(c)}else on=F[k]=!F[k];f.setAttribute('aria-pressed',on);drawGrid()}});
$('#filters').addEventListener('input',e=>{if(e.target.id==='q'){F.q=e.target.value;drawGrid()}});
$('#filters').addEventListener('change',e=>{if(e.target.id==='sort'){F.sort=e.target.value;drawGrid()}});
const rainy=s=>s.setting==='inside'||s.setting==='covered';
const isFree=s=>!s.fee&&!s.feeUnknown&&s.cost!=='Included'&&s.cost!=='Food';
// ignore accents and doubled letters, so "cafe" and "snorkelling" both work
const plain=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/([a-z])\1/g,'$1');
const also=t=>(/hot spring|onsen/i.test(t)?' hot spring onsen bath':'')+(/\bmt\b/i.test(t)?' mount mountain':'')+(/shinkansen|bullet train/i.test(t)?' shinkansen bullet train':'');
const hay=new Map(STOPS.map(s=>[s.id,plain([also([s.name,s.area,s.blurb,s.how,s.tip].join(' ')),s.name,s.area,s.region,s.blurb,s.about,(s.todo||[]).join(' '),CATS[s.cat][0],s.query,s.kayak?'kayak kayaking canoe paddle':''].join(' '))]));
const away=s=>{const q=ride(s.id)||rail(s.id);return q?q.minutes+(q.ferry?q.ferry.hours*60:0):1e4};
function filtered(all){
  const q=plain(F.q.trim()).split(/\s+/).filter(Boolean),v=me().votes;
  const L=STOPS.filter(s=>(!F.region||s.region===F.region)&&(!F.cats.size||F.cats.has(s.cat))&&(!F.rain||rainy(s))&&(!F.free||isFree(s))&&(!F.top||s.top)&&(!F.mine||v[s.id]==='l')&&(all||!F.fits||S.pins[s.id]>=0||daysFor(s.id).length)&&(!F.video||s.video)&&(!F.kayak||s.kayak)&&(!q.length||q.every(w=>hay.get(s.id).includes(w))));
  const by={best:(a,b)=>score(b.id).t-score(a.id).t||b.top-a.top||(b.id*7919%97)-(a.id*7919%97),area:(a,b)=>REG.indexOf(a.region)-REG.indexOf(b.region)||(a.area<b.area?-1:a.area>b.area?1:a.id-b.id),price:(a,b)=>!!a.feeUnknown-!!b.feeUnknown||a.fee-b.fee||a.id-b.id,near:(a,b)=>away(a)-away(b)||a.id-b.id,short:(a,b)=>a.hours-b.hours||a.id-b.id,name:(a,b)=>a.name.localeCompare(b.name)};
  return L.sort(by[F.sort]);
}
const initial=n=>([...String(n).trim()][0]||'?').toUpperCase();
const heartLabel=s=>`${vote(s.id)==='l'?'Remove from':'Add to'} favorites: ${s.name}`;
// The one button that puts a place on a day.
const putBtn=s=>{const d=X.dayOf.get(s.id),w=!d&&!daysFor(s.id).length;return`<button class="addb${d?' on':w?' no':''}" data-put="${s.id}" data-tour="choose" aria-label="${esc(d?`${s.name} is on ${dname(d.i)}. Change the day`:w?`No day has room for ${s.name}. See why`:`Add ${s.name} to a day`)}">${d?`${ic('check')}${wday.format(d.date)} ${d.date.getUTCDate()}`:w?'No day has room':`${ic('plus')}Add to a day`}</button>`};
const votesDots=id=>{if(S.people.length<2)return'';const l=S.people.filter(p=>p.votes[id]==='l');return l.length?`<span class="dots">${l.slice(0,5).map(p=>`<b title="${esc(p.name)}">${esc(initial(p.name))}</b>`).join('')}</span>`:''};
const railText=g=>!g.fare&&g.mode==='walk'?`${mins(g.minutes)} walk from ${g.from}`:`${g.mode==='bus'?'Bus':g.mode==='taxi'?'Taxi':'Train'} ${g.fare?forAll(g.fare):'fare included'}, ${mins(g.minutes)} from ${g.from}`;
const rideLine=s=>{const q=ride(s.id),g=rail(s.id),t=q&&drv(s.id);return t?`<p class="rl" title="Estimated drive in a rental car from ${esc(S.base.label)}, one way">${ic('car')}<span>${dkm(t)}${t.ferry?', then boat':''}</span></p>`:q?`<p class="rl" title="Estimated taxi or Uber from ${esc(S.base.label)}, one way for the car">${ic('car')}<span>${yen(q.mid)} one way, ${mins(q.minutes)}${q.ferry?', then boat':''}</span></p>`:g?`<p class="rl" title="Estimated fare, one way for one adult">${ic(gic(g.mode))}<span>${esc(railText(g))}</span></p>`:''};
const card=s=>`<article class="card" data-id="${s.id}" style="--c:${CATS[s.cat][1]}"><button class="shot" data-open="${s.id}" aria-label="${esc(s.name)}, details">${pic(s)}<span class="tag">${ic(s.kayak?'kayak':s.cat)}</span>${s.top?`<span class="best">${ic('star')}Top pick</span>`:''}</button>
  <button class="hrt" data-heart="${s.id}" data-tour="heart" aria-pressed="${vote(s.id)==='l'}" aria-label="${esc(heartLabel(s))}">${ic('heart')}</button>
  <div class="ct"><h3><button data-open="${s.id}" tabindex="-1">${esc(s.name)}</button></h3><p class="where" style="color:${RC[s.region]}">${esc(s.region)}<span>, ${esc(s.area)}</span></p><p class="meta"><span>${hrs(s.hours)}</span><span>${price(s)}</span>${rainy(s)?`<span title="Good in rain">${ic('rain')}<span class="vh">Good in rain</span></span>`:''}</p>${rideLine(s)}<div class="vd">${votesDots(s.id)}</div></div>${putBtn(s)}</article>`;
let LIST=[];
function drawGrid(){
  LIST=filtered();const any=F.q||F.region||F.cats.size||F.rain||F.free||F.top||F.mine||F.video||F.kayak,more=F.fits?filtered(true).length-LIST.length:0;
  $('#count').innerHTML=`${plural(LIST.length,'idea')}${F.fits?' with room on one of your days':''}${more?`. <button class="link" id="showAll">Show ${more} more that do not fit</button>`:''}${any?` <button class="link" id="clear">Clear filters</button>`:''}`;
  $('#grid').innerHTML=LIST.length?LIST.map(card).join(''):`<div class="empty"><h3>${F.mine&&!X.loved.length?'No favorites yet':more?'Nothing here still fits':'Nothing matches'}</h3><p>${F.mine&&!X.loved.length?'Tap the heart on any place you like.':more?'Your days have no room for these. Take something out, or change your nights.':'Try fewer filters or a different word.'}</p><button class="btn" id="clear2">Clear filters</button></div>`;
  $$('#clear,#clear2').forEach(b=>b.onclick=clearF);if($('#showAll'))$('#showAll').onclick=()=>{F.fits=false;drawFilters();drawGrid()};if(window.Motion)Motion.reveal($('#grid'));Map1.draw();
}
function clearF(){Object.assign(F,{fits:true,q:'',region:'',rain:false,free:false,top:false,mine:false,video:false,kayak:false});F.cats.clear();drawFilters();drawGrid();Map1.region('')}
document.addEventListener('click',e=>{const h=e.target.closest('[data-heart]');if(h){const id=+h.dataset.heart;setVote(id,vote(id)==='l'?'':'l',0,h);if(vote(id)==='l'&&!calm)h.classList.add('pop'),setTimeout(()=>h.classList.remove('pop'),450)}});
$('#grid').addEventListener('pointerover',e=>{const c=e.target.closest('.card');Map1.glow(c?+c.dataset.id:null)});
$('#grid').addEventListener('pointerleave',()=>Map1.glow(null));
function syncCards(){$$('.card').forEach(c=>{const s=BY.get(+c.dataset.id),b=c.querySelector('.hrt');b.setAttribute('aria-pressed',vote(s.id)==='l');b.setAttribute('aria-label',heartLabel(s));c.classList.toggle('no',vote(s.id)==='s');c.querySelector('.vd').innerHTML=votesDots(s.id);c.querySelector('.addb').outerHTML=putBtn(s);if(s.region==='Okinawa'){const l=c.querySelector('.rl');if(l)l.outerHTML=rideLine(s)}})}
function drawVideos(){const vs=D.videos.filter(v=>touchesMay()||!/\bmay\b/i.test(v.title));$('#videos').innerHTML=!vs.length?'':`<h2>Videos worth watching</h2><ul>${vs.map(v=>`<li><a href="${href(v.url)}" target="_blank" rel="noopener">${ic('play')}<span><b>${esc(v.title)}</b>${v.channel?`<small>${esc(v.channel)}</small>`:''}${v.why?`<small>${esc(v.why)}</small>`:''}</span></a></li>`).join('')}</ul>`}

/* ---------- detail ---------- */
let cur=null,strip1=null;
const voteBtns=id=>[['s','x','Skip'],['m','question','Maybe'],['l','heart','Love']].map(([v,i,n])=>`<button class="v ${v}" data-v="${v}" aria-pressed="${vote(id)===v}">${ic(i)}<span>${n}</span></button>`).join('');
const FAR='Long, costly ride, and a car back can be hard to find up north. Compare a rental car.';
const ferryText=q=>q.ferry?q.ferry.tour?'Then the tour boat. Check where it leaves from before you order the car.':`The car goes to ${q.ferry.port}, then ferry. ${q.ferry.cost?`Ferry about ${yen(q.ferry.cost)} return per adult.`:'Ferry fare not confirmed.'}`:'';
const tollText=q=>q.tollYen?`Expressway toll, about ${yen(q.tollYen)} each way, is extra.`:'';
function rideBlock(s){
  const q=ride(s.id),g=rail(s.id),n=people(s.region),c=cars();
  const t=q&&drv(s.id);
  if(t){const more=t.park?`<tr><th scope="row">Parking</th><td>${yen(t.park)}</td><td>${usd(t.park)}</td></tr>`:'';
  return`<section class="rideb"><h3>Drive from ${esc(S.base.label)}</h3><div class="strip" id="dstrip" aria-hidden="true"></div>
  <p><b>About ${mins(t.minutes)}</b> in your rental car, roughly ${t.km} km${q.ferry?` to ${esc(q.ferry.port)}`:''}.</p><table><tbody><tr><th scope="row">Fuel there and back</th><td>${yen(t.fuel*2)}</td><td>${usd(t.fuel*2)}</td></tr>${t.toll?`<tr><th scope="row">Tolls there and back</th><td>${yen(t.toll*2)}</td><td>${usd(t.toll*2)}</td></tr>`:''}${more}</tbody></table>
  ${t.cars>1?`<p>For ${t.cars} cars.</p>`:''}${q.ferry?`<p>${ferryText(q).replace('The car goes to','Leave the car at').replace(', then ferry.',' and take the ferry.')}</p>`:''}${q.far?'<p class="warn">A long drive. Share the driving, take a break on the way and start back before dark.</p>':''}<p class="dim">Estimate. The day price of the car is in your trip cost. By Uber this ride is about ${yen(q.mid*c)} each way.</p>
  <button class="btn" id="rideGo">${ic('car')}Drive there on the map</button><button class="btn ghost" data-carcmp>${ic('yen')}Uber or rental car?</button></section>`}
  if(q){const line=(t,x,k=q)=>`<tr><th scope="row">${t}</th><td>${yens(k.low*x*c,k.high*x*c)}</td><td>${usd(k.mid*x*c)}</td></tr>`;
  return`<section class="rideb"><h3>Ride from ${esc(S.base.label)}</h3><div class="strip" id="dstrip" aria-hidden="true"></div>
  <p><b>About ${mins(q.minutes)}</b> by taxi or Uber, roughly ${q.roadKm} km${q.ferry?` to ${esc(q.ferry.port)}`:''}.</p><table><tbody>${line('One way',1)}${line('Round trip',2)}</tbody></table>
  <p>${n>1?`Split by ${n}, a round trip is about ${yen(q.mid*2*c/n)} each. `:''}${c>1?`${n} people need ${c} cars, included above. `:''}From 10 pm to 5 am expect about 20% more.</p>${q.tollYen?`<p>${tollText(q)}</p>`:''}${q.ferry?`<p>${ferryText(q)}</p>`:''}${q.far?`<p class="warn">${FAR}</p>`:''}<p class="dim">Estimate. The app shows the real price.</p>
  <button class="btn" id="rideGo">${ic('car')}Drive there on the map</button><button class="btn ghost" data-carcmp>${ic('yen')}Uber or rental car?</button></section>`}
  if(!g)return'';const row=(t,x)=>`<tr><th scope="row">${t}</th><td>${yen(g.fare*x*n)}</td><td>${usd(g.fare*x*n)}</td></tr>`,w=g.mode==='walk';
  return`<section class="rideb"><h3>${w?'On foot':'Getting there'} from ${esc(g.from)}</h3><div class="strip" id="dstrip" aria-hidden="true"></div>
  <p><b>About ${mins(g.minutes)}</b>${w?' on foot':g.mode==='bus'?' by bus':g.mode==='taxi'?' by taxi':' by train'}${g.fare?`, ${forAll(g.fare)} one way${n>1?` (${yen(g.fare)} each)`:''}`:''}${g.to&&g.to!==s.name&&g.to!==g.from?` to ${esc(g.to)}`:''}${g.last&&!w&&g.last!=='taxi'?`, then ${esc(g.last)}`:''}.</p>
  ${g.fare?`<table><tbody>${row(`One way, ${plural(n,'adult')}`,1)}${row(`Round trip, ${plural(n,'adult')}`,2)}</tbody></table>`:''}
  ${g.taxi?`<p>${g.taxi.only?'The last stretch needs a taxi':'A taxi or Uber for the last stretch'}: about ${yen(g.taxi.fare)} for ${+g.taxi.km.toFixed(1)} km, one car. ${esc(g.taxi.uber)}</p>`:''}<p class="dim">${g.est?'Estimate. ':''}Check a route app on the day.</p>
  <button class="btn" id="rideGo">${ic(gic(g.mode))}${w?'Walk':'Ride'} there on the map</button></section>`;
}
let pend=null;$('#detail').addEventListener('close',()=>{strip1&&strip1.destroy();strip1=null;const id=pend;pend=null;if(id&&$('#slot').offsetWidth)Map1.ride(id,{soft:1})});
const lic=c=>c.license?', '+(c.licenseUrl?`<a href="${href(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>`:esc(c.license)):'';
function openDetail(id){
  const s=BY.get(id);if(!s)return;cur=id;const d=$('#detail'),c=D.credits[id],par=E.parent.get(id),fee=total(s),shut=closedText(s);
  const row=(i,t,b)=>b?`<div class="row">${ic(i)}<div><h3>${t}</h3>${b}</div></div>`:'';
  strip1&&strip1.destroy();strip1=null;d.setAttribute('aria-label',s.name);
  d.innerHTML=`<div class="dpic">${pic(s,1)}<button class="round" data-close aria-label="Close">${ic('x')}</button>${c?`<small>Photo: ${c.url?`<a href="${href(c.url)}" target="_blank" rel="noopener" title="${esc(c.title)}">${esc(c.author||'source')}</a>`:esc(c.author)}${lic(c)}</small>`:D.photos[id]?'':'<small>Illustration</small>'}</div>
  <div class="dbody"><p class="where" style="color:${RC[s.region]}">${esc(s.region)}, ${esc(s.area)}</p><h2>${esc(s.name)}</h2>
  <div class="facts"><span>${ic(s.cat)}${CATS[s.cat][0]}</span><span>${ic('clock')}${hrs(s.hours)}</span><span>${ic(rainy(s)?'rain':'sun')}${{inside:'Inside',outside:'Outside',covered:'Under cover',mixed:'Inside and out'}[s.setting]||'Inside and out'}</span>${s.kayak?`<span>${ic('kayak')}${{tour:'Guided tour',rental:'Rental',both:'Tour or rental'}[s.kayak.type]}</span>`:''}${s.top?`<span>${ic('star')}Top pick</span>`:''}</div>
  <p class="blurb">${esc(s.about||s.blurb)}</p>
  <div class="dput">${putBtn(s)}</div><p class="vlab">${S.people.length>1?`Vote as ${esc(me().name)}`:'Your vote'}</p><div class="votes" role="group" aria-label="Your vote">${voteBtns(id)}</div><div id="others"></div>
  ${(s.todo||[]).length?`<h3 class="dh">What you'll do</h3><ul class="todo">${s.todo.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  ${par?`<div class="note">This is part of <button class="link" data-open="${par}">${esc(BY.get(par).name)}</button>. You need that ticket.</div>`:''}
  ${row('kayak','Kayaking here',s.kayak?`<p>${s.kayak.guideRequired?'You go with a guide.':'You can rent without a guide, close to the beach.'}${s.kayak.minAge?` From age ${s.kayak.minAge}.`:''}${s.area==='Kerama Islands'?' Never cross open water between islands without a guide.':''}</p>`:'')}${row('clock','Open days',shut?`<p>${esc(shut)}${s.lastDate&&!E.DAYS.some(x=>!E.closed(s,x))?' That is outside your trip.':''}</p>`:'')}${row('star','Good to know',[s.tip,...(s.know||[])].filter(Boolean).map(x=>`<p>${esc(x)}</p>`).join(''))}${touchesMay()?row('cal','In May',s.mayNote?`<p>${esc(s.mayNote)}</p>`:''):''}
  ${row('yen','Price',`<p><b>${price(s)}</b>${s.feeUnknown?'. We could not find a current price.':''}${s.fee&&!s.perRoom?` per adult, about ${yen(fee)} (${usd(fee)}) for ${people(s.region)}`:s.fee?` a night (${usd(s.fee)})`:''}</p>${s.feeNote?`<p>${esc(s.feeNote)}</p>`:''}${!touchesMay()&&/\bMay\b/.test(s.feeNote||'')?'<p class="warn">This is a price for May. It may differ on your dates.</p>':''}${s.ferryFee?`<p>The ferry is extra, about ${yen(s.ferryFee)} return for each adult. Your trip cost counts it once a day.</p>`:''}${s.fee?'<p class="dim">Estimate. Check before you book.</p>':''}`)}
  ${rideBlock(s)}${row('train','Getting there',s.how?`<p>${esc(s.how)}</p>`:'')}
  <div class="links"><a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.query)}">${ic('pin')}Google Maps</a>${s.video?`<a class="btn ghost" target="_blank" rel="noopener" href="${href(s.video.url)}" title="${esc(s.video.title+(s.video.channel?' by '+s.video.channel:''))}">${ic('play')}Watch</a>`:''}${s.source?`<a class="btn ghost" target="_blank" rel="noopener" href="${href(s.source)}">${ic('link')}${esc(s.sourceLabel||'Visitor info')}</a>`:''}<button class="btn ghost" id="onMap">${ic('map')}See on our map</button></div></div>`;
  d.querySelector('.votes').onclick=e=>{const b=e.target.closest('[data-v]');if(b){setVote(id,b.dataset.v,1,b.dataset.v==='l'?b:null);syncDetail()}};
  const toMap=f=>{pend=null;d.close();if($('#modal').open)$('#modal').close();if($('#deck').open)$('#deck').close();if(S.view!=='map'&&!(S.view==='discover'&&innerWidth>=1024))go('map');else for(const t of [0,120,500])setTimeout(()=>{if(S.view!=='discover'||$('dialog[open]'))return;const r=$('#slot').getBoundingClientRect(),top=$('.top').offsetHeight;if(r.top<top||r.bottom>innerHeight)scrollTo(0,scrollY+$('.cols').getBoundingClientRect().top-top-$('#filters').offsetHeight)},t);f(id)};
  $('#onMap').onclick=()=>toMap(Map1.show);if($('#rideGo'))$('#rideGo').onclick=()=>toMap(Map1.ride);
  syncDetail();openDlg(d);d.scrollTop=0;
  const st=$('#dstrip'),q=ride(id),g=rail(id);if(st){if(window.Motion)strip1=q?Motion.strip(st,{kind:'car',from:S.base.label,to:q.ferry?q.ferry.port:s.name,price:drv(id)?drv(id).yen>=100?drv(id).yen:'':q.mid,minutes:q.minutes}):Motion.strip(st,{kind:vkind(g.mode),from:g.from,to:s.name,price:g.fare?g.fare*people():'',minutes:g.minutes});else st.remove()}
}
function syncDetail(){if(cur==null)return;const d=$('#detail');if(d.querySelector('.dput'))d.querySelector('.dput').innerHTML=putBtn(BY.get(cur));$$('.votes [data-v]',d).forEach(b=>b.setAttribute('aria-pressed',vote(cur)===b.dataset.v));
  const o=S.people.filter(p=>p.id!==S.me&&p.votes[cur]);const el=$('#others');if(el)el.innerHTML=o.length?`<p class="dim">${o.map(p=>`${esc(p.name)}: ${{l:'love',m:'maybe',s:'skip'}[p.votes[cur]]}`).join(', ')}</p>`:''}

/* ---------- map ---------- */
const Map1=(()=>{
  let m,pins,route,country,labels,minis,rideL,later,homeM,pale,sat,cur=null,byPin=new Map(),started=false;
  const C=r=>TR.centre(r),HOME=()=>[S.base.lat,S.base.lng],AIR=D.rides.airport;
  const BOX={'':[[25.6,126.4],[38.1,141.6]],all:[[25.6,126.4],[45.4,146]],Okinawa:[[26.06,127.6],[26.88,128.2]],Kerama:[[26.12,127.24],[26.26,127.42]],Tokyo:[[35.53,139.62],[35.75,139.9]],Osaka:[[34.63,135.41],[34.725,135.54]],Kyoto:[[34.94,135.66],[35.06,135.8]],Tochigi:[[36.5,139.4],[36.98,139.98]],Fuji:[[35.17,138.68],[35.55,139.12]],Hiroshima:[[34.27,132.27],[34.43,132.5]]};
  const TOWNS=[['Naha',26.2125,127.679],['Chatan',26.32,127.764],['Nago',26.592,127.977],['Yomitan',26.396,127.744],['Zamami',26.229,127.303],['Tokashiki',26.197,127.364],['Itoman',26.124,127.666],['Shibuya',35.662,139.704],['Shinjuku',35.692,139.7],['Asakusa',35.713,139.797],['Odaiba',35.626,139.776],['Ueno',35.71,139.774],['Haneda Airport',35.549,139.78],['Tokyo Bay parks',35.633,139.881],['Namba',34.6655,135.5],['Umeda',34.703,135.496],['Osaka Bay',34.66,135.432],['Gion',35.003,135.775],['Arashiyama',35.013,135.677],['Kyoto Station',34.986,135.759],['Nikko',36.745,139.62],['Utsunomiya',36.559,139.898],['Hakone',35.24,139.05],['Kawaguchiko',35.5,138.765],['Hiroshima',34.392,132.46],['Miyajima',34.28,132.31],['Nara',34.682,135.82],['Kobe',34.69,135.19],['Himeji',34.83,134.69],['Kamakura',35.319,139.55]];
  const inBoxes=(lat,lng)=>(lat>25.7&&lat<27.4&&lng>126.6&&lng<128.7)||(lat>34.8&&lat<37&&lng>138.4&&lng<141)||(lat>33.8&&lat<35.9&&lng>131.8&&lng<136.8);
  const Tiles=()=>L.TileLayer.extend({_isValidTile(c){if(!L.TileLayer.prototype._isValidTile.call(this,c))return false;const b=this._tileCoordsToBounds(c).getCenter();return inBoxes(b.lat,b.lng)}});
  function decode(t){
    const {scale:[sx,sy],translate:[tx,ty]}=t.transform,use=[];
    const arcs=t.arcs.map(a=>{let x=0,y=0;return a.map(([dx,dy])=>{x+=dx;y+=dy;return[x*sx+tx,y*sy+ty]})});
    const ring=r=>{const o=[];r.forEach((i,n)=>{const k=i<0?~i:i;use[k]=(use[k]||0)+1;const a=i<0?[...arcs[k]].reverse():arcs[k];o.push(...(n?a.slice(1):a))});return o};
    const land=Object.values(t.objects)[0].geometries.filter(g=>g.arcs).map(g=>({type:'Feature',properties:{p:g.id||(g.properties||{}).p||''},geometry:{type:'MultiPolygon',coordinates:(g.type==='Polygon'?[g.arcs]:g.arcs).map(p=>p.map(ring))}}));
    return{land,coast:arcs.filter((_,i)=>use[i]===1).map(a=>a.map(([x,y])=>[y,x])),inner:arcs.filter((_,i)=>use[i]>1).map(a=>a.map(([x,y])=>[y,x]))};
  }
  const arc=(a,b,h)=>{const p=[],mx=(a[0]+b[0])/2-(b[1]-a[1])*h,my=(a[1]+b[1])/2+(b[0]-a[0])*h;for(let i=0;i<=40;i++){const t=i/40;p.push([(1-t)**2*a[0]+2*t*(1-t)*mx+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*my+t*t*b[1]])}return p};
  function start(){
    if(started)return;started=true;
    m=L.map('map',{zoomSnap:.25,minZoom:4,maxZoom:18,maxBounds:[[21,119],[48,153]],maxBoundsViscosity:.8,zoomControl:false,attributionControl:true,fadeAnimation:!calm,zoomAnimation:!calm,markerZoomAnimation:!calm,wheelPxPerZoomLevel:90});
    m.attributionControl.setPrefix(false).addAttribution('<a href="#" id="mapCredits">Map credits</a>');
    for(const[n,z]of[['glow',140],['land',150],['ink',160],['route',430],['ride',440]]){const p=m.createPane(n);p.style.zIndex=z;p.style.pointerEvents='none'}
    m.setView([31,134],5);
    const g=decode(D.geo),R=p=>L.svg({pane:p,padding:.6}),rg=R('glow'),rl=R('land'),ri=R('ink'),off={interactive:false};
    const bigc=g.coast.filter(a=>{let n=90,x=-90,e=180,f=-180;for(const[p,q]of a){n=Math.min(n,p);x=Math.max(x,p);e=Math.min(e,q);f=Math.max(f,q)}return x-n+f-e>.12});
    for(const[w,c]of[[26,'#C3E6E6'],[15,'#AEDDDE'],[6,'#8CCDD0']])L.polyline(w>10?bigc:g.coast,{...off,pane:'glow',renderer:rg,color:c,weight:w,lineJoin:'round',smoothFactor:1.5}).addTo(m);
    const TN={Okinawa:'#BFE5D3',Tokyo:'#BCCFEA',Osaka:'#F8C9BA',Kyoto:'#D5E3B2',Tochigi:'#EBD6A6',Fuji:'#D2C9EA',Hiroshima:'#F0C3D9'},PF={Okinawa:['Okinawa'],Tokyo:['Tokyo'],Osaka:['Osaka','Hyogo'],Kyoto:['Kyoto','Nara'],Tochigi:['Tochigi'],Fuji:['Yamanashi','Kanagawa'],Hiroshima:['Hiroshima']},tint={};for(const r in PF)for(const p of PF[r])tint[p]=TN[r];
    const LT={Hokkaido:['Hokkai'],Tohoku:['Aomori','Iwate','Miyagi','Akita','Yamagata','Fukushima'],Chubu:['Niigata','Toyama','Ishikawa','Fukui','Nagano','Gifu','Aichi'],Shikoku:['Tokushima','Kagawa','Ehime','Kochi'],Kyushu:['Fukuoka','Saga','Nagasaki','Kumamoto','Oita','Miyazaki','Kagoshima']},soon=new Set(Object.values(LT).flat());
    L.geoJSON({type:'FeatureCollection',features:g.land},{...off,pane:'land',renderer:rl,style:f=>({fillColor:tint[f.properties.p]||'#FBFAF3',fillOpacity:1,color:tint[f.properties.p]||'#FBFAF3',weight:.6}),smoothFactor:.6}).addTo(m);
    L.geoJSON({type:'FeatureCollection',features:g.land.filter(f=>soon.has(f.properties.p))},{...off,pane:'land',renderer:rl,style:()=>({fillColor:'#E9ECEA',fillOpacity:1,color:'#8D97AE',weight:1,dashArray:'3 4'}),smoothFactor:.6}).addTo(m);
    L.polyline(g.inner,{...off,pane:'ink',renderer:ri,color:'#24407F',weight:.7,opacity:.28,dashArray:'2 3'}).addTo(m);
    L.polyline(g.coast,{...off,pane:'ink',renderer:ri,color:'#1D2F6B',weight:1.1,smoothFactor:.6}).addTo(m);
    const T=Tiles(),att='<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル (GSI)</a>';
    // Leaflet rounds the zoom to load tiles but not to drop them, so a whole number here makes them flash half a step below it.
    pale=new T('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',{minZoom:10.5,maxZoom:18,attribution:att,className:'pale'});
    sat=new T('https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg',{minZoom:9.5,maxZoom:18,attribution:att});
    (S.sat?sat:pale).addTo(m);
    route=L.layerGroup().addTo(m);country=L.layerGroup();labels=L.layerGroup();pins=L.layerGroup().addTo(m);
    const deco=(ll,cls,html,w,h)=>L.marker(ll,{interactive:false,keyboard:false,icon:L.divIcon({className:'deco '+cls,html,iconSize:[w,h]})}).addTo(country);
    deco([31.2,138.6],'','<svg viewBox="-50 -84 104 98">'+Art.boat(0,0)+'</svg>',44,42);
    deco([28.4,137.4],'wave','<svg viewBox="0 0 160 40"><path d="M0 0h160v40H0z" fill="url(#sg)"/></svg>',160,40);deco([33,142.8],'wave','<svg viewBox="0 0 120 40"><path d="M0 0h120v40H0z" fill="url(#sg)"/></svg>',120,40);
    deco([26.3,136.2],'sea','Pacific Ocean',160,24);
    later=L.layerGroup().addTo(country);for(const[n,a,b]of[['Hokkaido',43.4,142.9],['Tohoku',39.4,140.7],['Chubu',36.75,137.6],['Shikoku',33.55,133.4],['Kyushu',32.3,130.9]])L.marker([a,b],{interactive:false,keyboard:false,icon:L.divIcon({className:'later'+(a<37?' mid':''),html:`<span><b>${n}</b><em>coming later</em></span>`,iconSize:[0,0]})}).addTo(country);
    for(const[n,a,b]of TOWNS)L.marker([a,b],{interactive:false,keyboard:false,icon:L.divIcon({className:'town',html:`<span>${n}</span>`,iconSize:[0,0]})}).addTo(labels);
    home();
    minis=L.layerGroup().addTo(m);rideL=L.layerGroup().addTo(m);
    m.getContainer().insertAdjacentHTML('beforeend',`<div class="jump" role="group" aria-label="Jump to">${[['','This trip'],...REG.filter(r=>STOPS.some(s=>s.region===r)).map(r=>[r,r]),['Kerama','Kerama Islands'],['all','All Japan']].map(([k,n])=>`<button data-j="${k}">${n}</button>`).join('')}</div><div class="bl"><div class="legend" hidden></div><div class="ridebox" hidden></div>${window.Motion?`<button data-playtrip>${ic('play')}<span>Play our trip</span></button>`:''}</div><div class="ctl"><button data-costs data-tour="ride" aria-pressed="false">${ic('yen')}<span>Ride costs</span></button><button data-z="1" aria-label="Zoom in">${ic('plus')}</button><button data-z="-1" aria-label="Zoom out">${ic('minus')}</button><button data-sat aria-pressed="${S.sat}" aria-label="Satellite photos">${ic('layers')}<span>Satellite</span></button></div>`);
    $$('.jump,.ctl,.bl',m.getContainer()).forEach(el=>{L.DomEvent.disableClickPropagation(el);L.DomEvent.disableScrollPropagation(el)});
    m.getContainer().addEventListener('click',e=>{const j=e.target.closest('[data-j]'),z=e.target.closest('[data-z]'),s=e.target.closest('[data-sat]');
      if(e.target.closest('[data-costs]')){costs=!costs;e.target.closest('[data-costs]').setAttribute('aria-pressed',costs);if(costs&&big())fly('Okinawa');draw()}
      if(e.target.closest('[data-playtrip]'))play();
      if(e.target.closest('[data-rgo]'))ride_(RIDE.id);if(e.target.closest('[data-rx]'))endRide();
      if(e.target.closest('[data-rt]')){RIDE.round=!RIDE.round;ride_(RIDE.id)}
      if(j)fly(j.dataset.j);if(z)m.setZoom(Math.round(m.getZoom())+ +z.dataset.z);
      if(s){S.sat=!S.sat;save();s.setAttribute('aria-pressed',S.sat);m.removeLayer(S.sat?pale:sat);(S.sat?sat:pale).addTo(m);if(S.sat&&m.getZoom()<10)toast('Satellite photos show when you zoom in, and need internet')}
      if(e.target.id==='mapCredits'){e.preventDefault();credits()}});
    m.on('moveend',()=>{if(RIDE.id&&!RIDE.wait&&(big()||ride(RIDE.id)&&!inOki()))endRide()});m.on('click',e=>{if(!PIN)return;const p=[e.latlng.lat,e.latlng.lng];if(!Rides.onIsland(p))return toast('Tap somewhere on Okinawa main island.');const f=PIN;stopPin();f(p)});m.on('zoomend',draw);m.on('zoomstart',()=>byPin.forEach(k=>k.closeTooltip()));
    fit('',false);draw();
  }
  // where you start from in Okinawa
  function home(){if(!labels)return;if(homeM)labels.removeLayer(homeM);const hm=D.landmarks.find(l=>l.key==='home');const sp=stayArea()&&HS.pin(S.stay);homeM=L.marker(sp?sp.at:HOME(),{keyboard:false,interactive:false,zIndexOffset:4000,icon:L.divIcon({className:'homepin'+(hm?' pic':''),html:(hm?`<img src="${hm.src}" alt="">`:ic('home'))+`<span>${esc(sp?sp.label:S.base.label)}</span>`,iconSize:hm?[54,54]:[34,34],iconAnchor:hm?[27,36]:[17,17]})}).addTo(labels)}
  let PIN=null;const stopPin=()=>{PIN=null;m.getContainer().classList.remove('pinning');m.getContainer().querySelector('.pinbar')?.remove()};
  // hotel areas as buttons on the map
  let SM=null;const stopStays=()=>{if(!SM)return;SM.remove();SM=null;const c=m.getContainer();c.classList.remove('pinning','staying');c.querySelector('.staybar')?.remove()};
  function stays(){start();stopPlay();endRide();stopPin();stopStays();const c=m.getContainer();c.classList.add('pinning','staying');
    SM=L.layerGroup(HS.list.map(a=>{const k=L.marker(a.at,{keyboard:true,title:a.name,zIndexOffset:6000,icon:L.divIcon({className:'spin'+(stayArea()===a?' on':''),html:`<b>${esc(a.short)}</b><span>${yen(a[S.stay.tier])}</span>`,iconSize:[104,44],iconAnchor:STAYA[a.key]||[52,22]})});k.on('click',()=>{stopStays();areaPick(a.key);toast(`Staying in ${a.name}. Rides start from ${S.base.label}.`,'See the cost',()=>go('plan'))});return k})).addTo(m);
    c.insertAdjacentHTML('beforeend','<div class="pinbar staybar" role="status"><b>Tap an area to stay there</b><span>Guesses for one room, one night.</span><button class="btn">Done</button></div>');const b=c.querySelector('.staybar');L.DomEvent.disableClickPropagation(b);b.querySelector('button').onclick=()=>{stopStays();go('plan')};const aim=()=>{if(!SM)return;m.stop();m.invalidateSize({animate:false,pan:false});const sm=m.getSize().x<700;m.fitBounds(L.latLngBounds(HS.list.map(a=>a.at)),{animate:false,paddingTopLeft:[sm?50:120,sm?215:225],paddingBottomRight:[120,sm?75:70]})};setTimeout(aim,80);setTimeout(aim,420)}
  // keeps the two Naha labels, and the island one, clear of each other
  const STAYA={kokusai:[-6,26],asahibashi:[52,-16],kerama:[30,8],chatan:[110,30],koza:[-6,30],nago:[-6,10],motobu:[104,34],onna:[110,30]};
  function pickPin(f){start();endRide();PIN=f;m.getContainer().classList.add('pinning');m.getContainer().insertAdjacentHTML('beforeend',`<div class="pinbar" role="status"><b>Tap the map where you start from</b><span>The pin goes only in setup links, setup files and backups. Street maps come from Japan’s map agency, which can see the area you look at.</span><button class="btn">Cancel</button></div>`);const b=m.getContainer().querySelector('.pinbar');L.DomEvent.disableClickPropagation(b);b.querySelector('button').onclick=stopPin;const aim=()=>{if(PIN!==f)return;m.stop();m.invalidateSize({animate:false,pan:false});fit('Okinawa',false)};aim();setTimeout(aim,120);const t=setTimeout(aim,600);m.getContainer().addEventListener('pointerdown',()=>clearTimeout(t),{once:true})}

  function fit(k,anim=true){const b=BOX[k]||BOX[''],sz=m.getSize(),o=k===''||k==='all'?{paddingTopLeft:[40,90],paddingBottomRight:[70,60]}:{padding:[24,40]};if(sz.x<500&&(k===''||k==='all'))Object.assign(o,{paddingTopLeft:[24,84],paddingBottomRight:[52,70]});
    if(k===''||k==='all')o.maxZoom=7;if(anim&&!calm)m.flyToBounds(b,{...o,duration:1.3});else m.fitBounds(b,{...o,animate:false})}
  const fly=k=>{if(started)fit(k)};
  const big=()=>m.getZoom()<8;
  function draw(){
    if(!started)return;pins.clearLayers();minis.clearLayers();byPin.clear();hover();const z=m.getZoom();
    m.getContainer().classList.toggle('far',big());big()?(m.removeLayer(labels),country.addTo(m)):(m.removeLayer(country),labels.addTo(m));
    m.getContainer().classList.toggle('near',z>=10.5);
    drawRoute();
    legend();if(big()){regions();return m.getSize().x<700?0:miniatures([],z)}
    const all=LIST.map(s=>({s,p:m.project([s.lat,s.lng],z)})).sort((a,b)=>X.ids.has(b.s.id)-X.ids.has(a.s.id)||b.s.top-a.s.top),out=[],R=z>=16?30:58;
    for(const a of all){const c=out.find(c=>Math.hypot(c.p.x-a.p.x,c.p.y-a.p.y)<R);c?c.list.push(a.s):out.push({p:a.p,list:[a.s]})}
    for(const c of out)if(c.list.length>1)c.p=m.project(L.latLngBounds(c.list.map(s=>[s.lat,s.lng])).getCenter(),z);
    const tags=[];for(const c of out){if(costs)c.tag=tagFor(c,out,tags);c.list.length>1?stack(c):pin(c.list[0],c.tag)}miniatures(out,z);
    labels.eachLayer(l=>{const e=l.getElement();if(!e)return;const q=m.project(l.getLatLng(),z);if(e.classList.contains('homepin')){e.classList.toggle('crowded',out.some(o=>Math.abs(o.p.x-q.x)<90&&Math.abs(o.p.y-q.y)<72));return}e.style.display=out.some(o=>Math.abs(o.p.x-q.x)<72&&q.y-o.p.y>-72&&q.y-o.p.y<34)?'none':''});
    if(cur!=null)glow(cur);
  }
  const railNear=()=>!big()&&!inOki();
  const inOki=()=>{const c=m.getCenter();return!big()&&c.lng<130.5&&c.lat<28.5};
  const cost=s=>{const q=ride(s.id),t=q&&drv(s.id);if(t)return{y:t.yen,c:DTIER[t.minutes<30?0:t.minutes<=60?1:2][0]};if(q)return{y:q.mid,c:TIER[q.tier][0]};const g=rail(s.id);return g?{y:g.fare*people(),c:RTIER[rtier(g)][0]}:null};
  const ring=s=>{const q=costs&&cost(s);return q?q.c:CATS[s.cat][1]};
  // a price tag under each pin, skipped where it would cover a neighbour
  function tagFor(c,out,tags){const q=c.list.map(cost).filter(Boolean).sort((a,b)=>a.y-b.y);if(!q.length)return'';
    const a=c.p,many=c.list.length>1,hw=many?46:32,y=a.y+(many?43:13);if(out.some(o=>{const st=o.list.length>1;return o!==c&&Math.abs(o.p.x-a.x)<hw+(st?36:28)&&o.p.y+(st?36:0)>y-11&&o.p.y-(st?34:58)<y+11})||tags.some(t=>Math.abs(t.x-a.x)<94&&Math.abs(t.y-y)<24))return'';
    tags.push({x:a.x,y});return`<span class="fare" style="--c:${q[0].c}">${q.length>1&&q[0].y!==q[q.length-1].y?'from ':''}${q[0].y?yen(q[0].y):'Walk'}</span>`}
  function legend(){const l=m.getContainer().querySelector('.legend');l.hidden=!costs||big()||railNear()&&!TR.on;if(!l.hidden)l.innerHTML=inOki()&&renting()?`<b>Rental car from ${esc(S.base.label)}, one way</b>${DTIER.map(([c,t])=>`<span><i style="--c:${c}"></i>${t}</span>`).join('')}<small>Price tags show fuel and toll</small>`:inOki()?`<b>Taxi or Uber from ${esc(S.base.label)}, one way</b>${TIER.map(([c,t])=>`<span><i style="--c:${c}"></i>${t}</span>`).join('')}<small>Estimates for the car</small>`:`<b>Train or bus from the main station</b>${RTIER.map(([c,t])=>`<span><i style="--c:${c}"></i>${t}</span>`).join('')}<small>Estimates for ${plural(people(),'person','people')}, one way</small>`}
  // landmark miniatures stand under the pins; the first ones that fit are shown
  function miniatures(out,z){const far=big(),w=far?44:z<11?58:76,sz=m.getSize();if(z>14||far&&sz.x<500)return;const used=[],o=m.project(m.getCenter(),z);
    if(far)pins.eachLayer(l=>{const e=l.getElement()?.querySelector('.rb');if(!e)return;const p=m.project(l.getLatLng(),z);used.push({x:p.x+parseFloat(e.style.left),y:p.y+parseFloat(e.style.top),r:78})});
    else{const h=m.project(HOME(),z);used.push({x:h.x,y:h.y-10,r:62})}
    for(const l of D.landmarks){if(l.key==='home')continue;const p=m.project([l.lat,l.lng],z);if(used.some(u=>Math.hypot(u.x-p.x,u.y-p.y)<(u.r||w*.95))||out.some(q=>{const dy=q.p.y-(q.list.length>1?6:32)-p.y;return Math.hypot(q.p.x-p.x,dy)<(q.list.length>1?w*.75:w*.5)}))continue;
      used.push({x:p.x,y:p.y});const s=BY.get(l.id),mk=L.marker([l.lat,l.lng],{keyboard:false,interactive:!!s,zIndexOffset:-900,icon:L.divIcon({className:'mini3',html:`<img src="${l.src}" alt="" draggable="false">`,iconSize:[w,w],iconAnchor:[w/2,w*.55]})});if(s){mk.on('click',()=>choose(s.id));mk.bindTooltip(esc(l.label),{direction:'bottom',offset:[0,w*.3]})}mk.addTo(minis)}}
  function choose(id){if(ride(id)||rail(id))pend=id;openDetail(id)}
  let hv=0;const canHover=matchMedia('(hover:hover) and (pointer:fine)').matches;
  // resting the pointer on an Okinawa idea sends the car there without moving the map
  function hover(id){clearTimeout(hv);if(id&&canHover&&started&&!PIN&&!m.getContainer().classList.contains('mo-playing')&&(inOki()&&ride(id)||railNear()&&rail(id))&&RIDE.id!==id)hv=setTimeout(()=>{if(!$('dialog[open]'))ride_(id,{still:1})},320)}

  /* the little car, train, bus or boat */
  const RIDE={id:null,round:false,key:0,wait:false,trip:null};let costs=false;
  function endRide(){RIDE.key++;RIDE.trip&&RIDE.trip.stop();RIDE.sea&&RIDE.sea.stop();RIDE.trip=RIDE.sea=null;RIDE.id=null;RIDE.wait=false;if(!started)return;rideL.clearLayers();const b=m.getContainer().querySelector('.ridebox');b.hidden=true;b.innerHTML='';m.getContainer().classList.remove('riding')}
  function rideBox(id,q,g){const b=m.getContainer().querySelector('.ridebox'),s=BY.get(id);b.hidden=false;m.getContainer().classList.add('riding');
    b.innerHTML=`<div class="rh"><b>To ${esc(q&&q.ferry?q.ferry.port:s.name)}</b><button class="round" data-rx aria-label="Close ride">${ic('x')}</button></div>${q?`${q.ferry?`<p>For ${esc(s.name)}. ${ferryText(q).replace(/^The car.*?then ferry\. /,'Then ferry. ')}</p>`:''}${q.far&&!drv(id)?`<p class="warn">${FAR}</p>`:''}<p class="tl">${drv(id)?`${RIDE.round?'Round trip':'One way'} in your rental car, estimate for fuel and tolls.`:`${RIDE.round?'Round trip':'One way'} for the car, estimate. ${tollText(q)}`}</p>`:`<p class="tl">${esc(railText(g))}. ${RIDE.round?'Round trip':'One way'}, estimate.${g.fare&&people()>1?` ${yen(g.fare*(RIDE.round?2:1))} each.`:''}${g.last&&g.last!=='taxi'?` Then ${esc(g.last)}.`:''}${g.taxi?` Taxi for the last stretch about ${yen(g.taxi.fare)}.`:''}</p>`}<div class="rbt"><button data-rgo>${ic(q?'car':gic(g.mode))}${q?'Drive there':'Go again'}</button><button data-rt aria-pressed="${RIDE.round}">Round trip</button></div>`}
  function ride_(id,o={}){stopPlay();
    const q=ride(id),g=q?null:rail(id);if(!q&&!g)return;start();if(o.soft&&RIDE.id===id&&!RIDE.wait)return;
    const round=RIDE.round;endRide();RIDE.round=round;const key=++RIDE.key;RIDE.id=id;RIDE.wait=true;rideBox(id,q,g);
    const path=q?q.waypoints:g.path,sea=q&&q.ferry&&[q.waypoints[q.waypoints.length-1],...q.ferry.line],x=round?2:1;
    const all=L.latLngBounds(path);if(sea)all.extend(sea);
    const roll=()=>{if(key!==RIDE.key)return;RIDE.wait=false;if(!window.Motion){L.polyline(path,{pane:'ride',weight:5,color:'#D9341C',interactive:false}).addTo(rideL);return}
      const boat=()=>{if(key!==RIDE.key||!sea||round)return;RIDE.trip.settle();RIDE.sea=Motion.travel(m,{path:sea,kind:'ferry',label:q.ferry.tour?'Then the tour boat':`Then ferry${q.ferry.cost?', '+yen(q.ferry.cost)+' return':', fare not confirmed'}`,doneLabel:`${q.ferry.tour?'Tour boat':q.ferry.cost?yen(q.ferry.cost)+' return, per adult':'Fare not confirmed'}`})};
      RIDE.trip=Motion.travel(m,q?{path,kind:'car',round,label:u=>drv(id)?Math.round(q.roadKm*u)+' km':'Meter '+yen(RD.meter(q.roadKm*(u>1?u-1:u))+(u>1?RD.meter(q.roadKm):0)),doneLabel:okiCar(id,q,x),onDone:()=>sea&&setTimeout(boat,1300)}
        :{path,kind:vkind(g.mode),round,label:`${mins(g.minutes)}, ${g.fare?forAll(g.fare):'no fare'}`,doneLabel:g.fare?`${yen(g.fare*x)} each · ${yen(g.fare*x*people())} for ${people()} · ${mins(g.minutes*x)}`:`${mins(g.minutes*x)} on foot`})};
    const sz=m.getSize(),box=m.getContainer().querySelector('.bl').offsetHeight,z=m.getZoom(),view=m.getBounds();
    if(o.still||(!big()&&view.pad(-.12).contains(all)&&z>=m.getBoundsZoom(all)-1.6))return roll();
    const opt={paddingTopLeft:[34,110],paddingBottomRight:[sz.x<500?60:110,Math.min(sz.y*.5,box+58)],maxZoom:14};
    if(calm){m.fitBounds(all,{...opt,animate:false});return roll()}
    m.once('moveend',()=>setTimeout(roll,120));m.flyToBounds(all,{...opt,duration:.9});
  }
  // one day's loop, the same legs as the list
  function dayPath(i,mv=moves()){const a=onDay(mv[i].d),out=[],seen=new Set();for(const l of loopOf(mv[i])){if(l.path&&l.path.length>1&&l.kind!=='walk')out.push({path:l.path,kind:vkind(l.kind),from:l.from,to:l.to,minutes:l.minutes,price:l.yen==null?undefined:l.yen});
      const q=l.at&&ride(l.at);if(q&&q.ferry){const k=q.ferry.port+q.ferry.line.join();if(!seen.has(k)){seen.add(k);const e=l.path[l.path.length-1];out.push({path:[e,...q.ferry.line],kind:'ferry',from:q.ferry.port,to:BY.get(l.at).name,minutes:q.ferry.minutes||undefined,price:q.ferry.cost?q.ferry.cost*a:undefined})}}}return out}
  // the whole trip, base by base
  function journeyLegs(){
    const out=[],P=X.plan,mv=moves(),a=people(),c=cars();
    const tl=(l,s)=>({path:TR.line(l),kind:l.kind,from:TR.name(l.a||l.from),to:TR.name(l.b||l.to),minutes:l.minutes,price:l.fare==null?undefined:l.fare*a,service:l.service});
    const add=(p,x,y)=>{if(p&&p.legs&&p.legs.length)p.legs.forEach(l=>out.push(tl(l)));else if(x!==y)out.push({path:[C(x),C(y)],kind:x==='Okinawa'||y==='Okinawa'?'plane':'shinkansen',from:x,to:y,minutes:p&&p.minutes})};
    const drive=(p,q,f,t)=>{const r=RD.route(p,q);out.push({path:r.path,kind:'car',from:f,to:t,minutes:r.minutes,price:renting()?DR.run(S.drive,a,r.km):RD.fare(r.km).mid*c})};
    // The fullest day in each area, driven as one loop, and the first day on each boat.
    const boats=d=>d.ids.map(i=>ride(i)).filter(q=>q&&q.ferry).map(q=>q.ferry.port+q.ferry.line.join()),outing=r=>{const L=P.days.filter(d=>d.type==='full'&&d.base===r&&d.ids.length).sort((x,y)=>loopMins(loopOf(mv[y.i]))-loopMins(loopOf(mv[x.i])));if(!L.length)return;const seen=new Set(boats(L[0]));out.push(...dayPath(L[0].i,mv));for(const d of L.slice(1))if(boats(d).some(b=>!seen.has(b))){boats(d).forEach(b=>seen.add(b));out.push(...dayPath(d.i,mv))}};
    if(P.nights[0]!=='Okinawa'){const p=TR.fromAirport(P.nights[0],landing());if(p)p.legs.forEach(l=>out.push(tl(l)))}
    let was=null;const been=new Set();P.nights.forEach((b,i)=>{if(b===was)return;if(was===null){if(b==='Okinawa')drive(AIR,HOME(),'Naha Airport',S.base.label)}else{if(was==='Okinawa')drive(HOME(),AIR,S.base.label,'Naha Airport');b==='Okinawa'||was==='Okinawa'?add(TR.fly(was,b),was,b):add(TR.hop(was,b),was,b);if(b==='Okinawa')drive(AIR,HOME(),'Naha Airport',S.base.label)}
      if(!been.has(b)){been.add(b);outing(b)}was=b});
    const e=was==='Okinawa'?(S.outAirport==='OKA'?null:flyLeg(was,E.end)):TR.toAirport(was,S.outAirport);if(was==='Okinawa')drive(HOME(),AIR,S.base.label,'Naha Airport');if(e&&e.legs)e.legs.forEach(l=>out.push(tl(l)));
    return out.filter(l=>l.path&&l.path.length>1&&l.path.every(Boolean))}
  function play(){if(!window.Motion)return;stopPlay();endRide();if(costs){costs=false;m.getContainer().querySelector('[data-costs]').setAttribute('aria-pressed',false);draw()}clearTimeout(hv);const legs=journeyLegs();if(!legs.length)return toast('Heart a few places first, then play the trip.');toast('A short version: one full day in each area, and every boat day.');streets(false);JR=Motion.journey(m,legs,{onStop:()=>streets(true)})}
  function playDay(i){if(!window.Motion)return;stopPlay();endRide();clearTimeout(hv);const l=dayPath(i);if(!l.length)return;streets(false);JR=Motion.journey(m,l,{onStop:()=>streets(true)})}
  // The camera crosses the zoom where street maps start, again and again. One drawn background for the whole film keeps it from flashing.
  const streets=on=>{if(on)(S.sat?sat:pale).addTo(m);else{m.removeLayer(pale);m.removeLayer(sat)}}
  let JR=null;const stopPlay=()=>{if(JR){JR.stop();JR=null}};
  const keys=(mk,f)=>{const e=mk.getElement();if(e)e.addEventListener('keydown',v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();v.stopPropagation();f()}})};
  // Pins are rebuilt on every zoom, so their pictures must be there at once.
  const pinPic=s=>thumb(s).replace('loading="lazy" decoding="async"','decoding="sync"');
  function pin(s,tag){
    const on=X.ids.has(s.id),mk=L.marker([s.lat,s.lng],{title:'',alt:s.name,riseOnHover:true,zIndexOffset:on?500:0,icon:L.divIcon({className:'pin'+(on?' on':''),iconSize:[52,52],iconAnchor:[26,58],html:`<div class="pi" style="--c:${ring(s)}">${pinPic(s)}</div>${on?`<b class="hb">${ic('check')}</b>`:''}${tag||''}`})});
    mk.bindTooltip(`<div class="tip">${pic(s)}<div><b>${esc(s.name)}</b><span>${hrs(s.hours)}, ${price(s)}</span>${ride(s.id)?`<span class="tr">${ic('car')}${okiCar(s.id,ride(s.id))}</span>`:rail(s.id)?`<span class="tr">${ic(gic(rail(s.id).mode))}${esc(railText(rail(s.id)))}</span>`:''}</div></div>`,{direction:'top',offset:[0,-56],className:'tipbox',opacity:1});
    const open=()=>{if(PIN)return;mk.closeTooltip();choose(s.id)};mk.on('click',open);mk.on('mouseover',()=>hover(s.id));mk.on('mouseout',()=>hover());mk.addTo(pins);mk.getElement()?.setAttribute('aria-label',s.name);keys(mk,open);byPin.set(s.id,mk);
  }
  function stack({list,tag}){
    const b=L.latLngBounds(list.map(s=>[s.lat,s.lng])),n=list.filter(s=>X.ids.has(s.id)).length,h=list.slice(0,3);
    const mk=L.marker(b.getCenter(),{alt:`${list.length} ideas here`,riseOnHover:true,zIndexOffset:n?400:100,icon:L.divIcon({className:'pin stack'+(n?' on':''),iconSize:[64,60],iconAnchor:[32,34],html:h.reverse().map((s,i)=>`<div class="pi s${i+3-h.length}" style="--c:${ring(s)}">${pinPic(s)}</div>`).join('')+`<em>${list.length}</em>${n?`<b class="hb">${ic('heart')}</b>`:''}${tag||''}`})});
    const open=()=>{const far=b.getSouthWest().distanceTo(b.getNorthEast());if(far<70||m.getZoom()>=16)return listOf(list);
      const zz=Math.min(17,Math.max(m.getZoom()+1.5,m.getBoundsZoom(b,false,L.point(120,140))));calm?m.setView(b.getCenter(),zz):m.flyTo(b.getCenter(),zz,{duration:.8})};mk.on('click',open);
    mk.addTo(pins);mk.getElement()?.setAttribute('aria-label',`${list.length} ideas: ${list.slice(0,4).map(s=>s.name).join(', ')}`);keys(mk,open);for(const s of list)byPin.set(s.id,mk);
  }
  function listOf(list){modal(plural(list.length,'idea')+' here',`<ul class="rows">${list.map(s=>`<li><button data-open="${s.id}"><span class="th">${thumb(s)}</span><span><b>${esc(s.name)}</b><small>${hrs(s.hours)}, ${price(s)}</small></span></button></li>`).join('')}</ul>`)}
  function regions(){
    const sz=m.getSize().x,small=sz<700,z=m.getZoom(),o={Tochigi:[56,-62],Tokyo:[118,16],Fuji:[34,112],Kyoto:[-44,-86],Osaka:[-34,92],Hiroshima:[-112,-40],Okinawa:[74,14]},t={Tochigi:[-6,-40],Tokyo:[44,-2],Fuji:[36,46],Kyoto:[-30,-66],Osaka:[6,62],Hiroshima:[-46,-34],Okinawa:[52,-20]};
    for(const r of REG){if(!STOPS.some(s=>s.region===r))continue;const n=LIST.filter(s=>s.region===r).length,mine=X.picks.filter(p=>BY.get(p.id).region===r).length,nights=r==='Okinawa'?X.k:X.alloc[r];
      const[dx,dy]=(small?t:o)[r],ll=r==='Okinawa'?[26.45,127.9]:C(r);
      const mk=L.marker(ll,{alt:`${r}, ${plural(n,'idea')}`,riseOnHover:true,icon:L.divIcon({className:'region'+(small?' small':''),iconSize:[0,0],html:`<svg class="lead" width="1" height="1"><path d="M0 0L${dx} ${dy}"/><circle r="5" fill="${RC[r]}"/></svg><div class="rb" style="left:${dx}px;top:${dy}px;--c:${RC[r]}">${small?'':`<div class="ra">${Art.regionBadge(r)}</div>`}${mine?`<i>${ic('heart')}${mine}</i>`:''}<b>${r}</b><small>${small?(nights?plural(nights,'night'):plural(n,'idea')):`${plural(n,'idea')}${nights?`, ${plural(nights,'night')}`:''}`}</small></div>`})});
      const open=()=>fly(r);mk.on('click',open);mk.addTo(pins);keys(mk,open);mk.getElement()?.setAttribute('aria-label',`${r}, ${plural(n,'idea')}, ${plural(mine,'pick')}. Zoom in`)}
  }
  function drawRoute(){
    route.clearLayers();const ns=X.plan.nights,seq=ns.filter((b,i)=>!i||ns[i-1]!==b);
    const line=(pts,cls,w,c)=>L.polyline(pts,{pane:'route',interactive:false,className:cls,weight:w,color:c,smoothFactor:1}).addTo(route);
    if(seq.includes('Okinawa')&&m.getZoom()>9)line(RD.route(AIR,HOME()).path,'road',3,'#D9341C');
    for(let i=1;i<seq.length;i++){const a=seq[i-1],b=seq[i];
      if(a==='Okinawa'||b==='Okinawa'){const q=arc(a==='Okinawa'?AIR:C(a),b==='Okinawa'?AIR:C(b),b==='Okinawa'?-.2:.2);line(q,'flight',3,'#D9341C');if(big()&&m.getSize().x>=700)L.marker(q[20],{interactive:false,keyboard:false,icon:L.divIcon({className:'plane',html:ic('plane'),iconSize:[34,34]})}).addTo(route)}
      else{const h=TR.hop(a,b),p=h.legs.length?h.legs.flatMap(TR.line):[C(a),C(b)];line(p,'rail0',5,'#171E4B');line(p,'rail1',2.4,'#fff')}}
  }
  function glow(id){hover(id);$$('.pin.hot').forEach(e=>e.classList.remove('hot'));cur=id;if(id!=null)byPin.get(id)?.getElement()?.classList.add('hot')}
  function show(id){start();stopPlay();const s=BY.get(id);if(!LIST.includes(s))clearF();setTimeout(()=>{m.invalidateSize();cur=id;calm?m.setView([s.lat,s.lng],15):m.flyTo([s.lat,s.lng],15,{duration:1.4});m.once('moveend',()=>{draw();glow(id)})},60)}
  function visible(){const el=$('#slot');if(!el.offsetWidth)return;if(!started)start();else{const c=m.getCenter(),z=m.getZoom();const w=m.getSize().x;m.invalidateSize({animate:false,pan:false});m.setView(c,z,{animate:false});if(m.getSize().x!==w)draw()}}
  return{stays,stopStays,draw,glow,show,visible,stopPlay,ride:(id,o)=>setTimeout(()=>{start();if(!LIST.includes(BY.get(id)))clearF();m.invalidateSize();ride_(id,o)},60),play:()=>setTimeout(()=>{start();m.invalidateSize();play()},80),dayPath,playDay:i=>setTimeout(()=>{start();m.invalidateSize();playDay(i)},120),pickPin:f=>setTimeout(()=>pickPin(f),80),home:()=>{if(started){endRide();stopPlay();home();draw()}},riding:()=>RIDE,legs:()=>journeyLegs(),region:r=>started&&fly(r),refit:()=>started&&!PIN&&fit('',false),get map(){return m}};
})();

/* ---------- plan ---------- */
const TYPE=d=>d.type==='arrive'?`Landing day${d.base==='Okinawa'?'':` at ${landName()}`}, keep it light`:d.type==='leave'?(d.base===E.end?`Fly home from ${portName()}`:`Travel to ${portName()} and fly home`):{fly:'Flight day',train:'Train day'}[d.type]||'';
function legs(){const out=[];for(const d of X.plan.days){const l=out[out.length-1];if(l&&l.base===d.base&&d.type!=='fly'&&d.type!=='train')l.days.push(d);else out.push({base:d.base,days:[d]})}return out}
const legList=p=>p&&p.legs&&p.legs.length>1?` ${p.legs.map(l=>`${esc(l.service||'Train')} to ${esc(TR.name(l.b))}`).join(', then ')}.`:'';
function transit(d,mv){
  const p=mv.move,cost=p&&p.ticket&&!p.fare?' <span>The flight is on your plane ticket.</span>':p&&p.fare?` <b class="tp">${yen(p.fare)} each${p.unknown?', part not priced':''}, ${yen(mv.moveYen)} for ${onDay(d)}</b>${p.ticket?' <span>for the train. The flight is on your plane ticket.</span>':''}`:' <span>Price not included.</span>';
  if(d.type==='fly')return`${ic('plane')}<span><b>Fly from ${esc(d.from==='Okinawa'?'Naha':d.from)} to ${esc(d.base==='Okinawa'?'Naha':d.base)}.</b> ${p&&p.minutes?`About ${mins(p.minutes)} on the way`:'About 2 to 3 hours in the air'}, so half the day goes to travel.${legList(p)}${cost}</span>`;
  if(d.type==='train')return`${ic('train')}<span><b>Train from ${esc(BN(d.from))} to ${esc(BN(d.base))}.</b> About ${mins(p.minutes)}, plus getting to the station.${legList(p)}${cost}</span>`;
  return'';
}
const legWhy=(l,i)=>{const w=regInfo(l.base).why;return w&&legs().findIndex(x=>x.base===l.base)===i?`<p class="lwhy">${esc(w)}</p>`:''};
const moveOpts=(id,at)=>`<option value="" selected disabled>Move to…</option>${X.plan.days.map(d=>{const b=block(id,d);return`<option value="${d.i}" ${b?'disabled':''}>${dname(d.i)}, ${esc(d.base)}${{full:' (full)',closed:' (closed)'}[b]||''}</option>`}).join('')}<option value="-1">Take it out</option>`;
const item=(id,at)=>{const s=BY.get(id),d=X.plan.days[at],bad=at>=0&&wrongCity(d,s),shut=at>=0&&closedOn(s,d),half=at>=0&&!shut&&E.closed(s,d.date)==='warn',trip=at>=0&&!bad&&d.base!==s.region&&d.type==='full',note=at<0?'Its old day no longer works':'';return`<li class="it${bad||shut?' bad':''}" data-it="${id}"><span class="grip" aria-hidden="true">${ic('grip')}</span><button class="itb" data-open="${id}"><span class="th">${thumb(s)}</span><span><b>${esc(s.name)}</b><small>${s.setting==='outside'?'Outside, ':''}${hrs(s.hours)}, ${at<0||trip?esc(s.region):esc(s.area)}${trip?' day trip':''}</small>${note?`<small class="warn">${note}</small>`:''}${bad?`<small class="warn">This is in ${esc(s.region)}, but you are in ${esc(d.base)}</small>`:''}${shut?`<small class="warn">${shut==='dates'?'Not on that day':'Closed on '+wlong.format(d.date)+'s'}</small>`:''}${half?`<small class="warn">Many shops shut on ${wlong.format(d.date)}s</small>`:''}</span></button><label class="mv"><span class="vh">Move ${esc(s.name)}</span><select data-move="${id}">${moveOpts(id,at)}</select></label></li>`};
// The day's loop, leg by leg: what each ride costs everyone and how long it takes.
function loopOf(m){
  const a=onDay(m.d),c=cars(a),out=[],oki=m.car?m.car.legs.map(l=>({from:l.from,to:l.to,at:l.at,kind:l.walk?'walk':'car',minutes:l.minutes,km:l.km,yen:l.walk?0:m.rent?null:(l.mid+l.toll)*c,path:l.path,fly:l.to==='Naha Airport'})):[];
  const land=m.local?m.local.legs.map(l=>({from:l.from,to:l.to,at:l.at,text:l.text,kind:l.kind,minutes:l.minutes,yen:l.fare==null?null:l.fare*a+(l.taxi||0)*c,path:l.path})):[];
  const town=(p,x,y,yen$)=>p&&(p.minutes||p.legs&&p.legs.length)?[{from:x,to:y,at:null,kind:p.legs.length?p.legs.reduce((u,v)=>v.minutes>u.minutes?v:u).kind:'train',minutes:p.minutes,yen:p.fare==null?null:yen$,ticket:p.ticket&&!p.fare,path:p.legs.length>0&&p.legs.every(l=>l.kind!=='flight')?p.legs.flatMap(TR.line):null}]:[],d=m.d;
  const go=m.local&&m.local.direct&&d.type!=='fly'?[]:m.move?d.type==='fly'?[{from:d.from==='Okinawa'?'Naha':BN(d.from),to:d.base==='Okinawa'?'Naha':BN(d.base),at:null,kind:'flight',minutes:m.move.minutes,yen:m.local&&m.local.direct?0:m.move.fare==null?null:m.moveYen,ticket:!!m.move.ticket}]:town(m.move,BN(d.from),BN(d.base),m.moveYen):m.inn?town(m.inn,landName(),BN(d.base),m.outYen):m.out?town(m.out,BN(d.base),portName(),m.outYen):[];
  if(d.type==='fly')return d.from==='Okinawa'?[...oki,...go,...land]:[...land,...go,...oki];return d.type==='leave'?[...oki,...land,...go]:d.type==='arrive'&&d.base!=='Okinawa'?[...go,...land]:[...oki,...go,...land]}
const legFare=l=>l.kind==='walk'?'Walk':l.ticket?'On your plane ticket':l.yen==null?l.km!=null?`${Math.round(l.km)} km`:'Not priced':l.yen?yen(l.yen):l.kind==='flight'?'':'Included';
const legTime=l=>l.minutes?mins(Math.max(1,l.minutes)):'';
function aroundExtra(m){const rows=[],R=m.rent;if(R){if(R.fuel)rows.push(['Fuel',yen(R.fuel)]);if(R.toll)rows.push(['Expressway tolls',yen(R.toll)]);if(R.park)rows.push(['Parking',yen(R.park)]);rows.push(['Rental car and cover, one day',yen(R.hire+R.cover)])}
  if(m.ferryYen)rows.push([isle()?'Boat to or from the islands':'Ferry for the kayak trip',yen(m.ferryYen)]);return rows}
const loopMins=L=>L.reduce((t,l)=>t+(l.minutes||0),0);
function getAround(m){
  if(!m.yen&&!(m.car||m.rent||m.local||m.out||m.inn))return'';const a=onDay(m.d),c=cars(a),R=m.rent,L=loopOf(m),t=loopMins(L);
  return`<details class="uber"><summary>${ic((m.car||m.rent)&&!m.local?'car':'train')}<span>Getting around: about ${yen(m.yen)}${t?`, ${mins(t)}`:''}</span></summary><ol>${L.map(l=>`<li><span>${esc(l.text||`${l.from} to ${l.to}`)}${legTime(l)?` <small>${legTime(l)}</small>`:''}</span><b>${legFare(l)}</b></li>`).concat(aroundExtra(m).map(([x,y])=>`<li><span>${esc(x)}</span><b>${y}</b></li>`)).join('')}</ol><p class="dim">Estimate for ${plural(a,'person','people')}${R?', in your rental car':m.car?`, ${plural(c,'car')}`:''}. Uber and taxi prices include tolls.</p></details>`}
let pstrips=[];
function drawPlan(){
  const P=X.plan,n=X.picks.length,used=X.ids,el=$('#plan'),a=people(),act=X.picks.reduce((t,p)=>t+total(BY.get(p.id)),0),hotel=hotelYen(),mv=moves(),sum=k=>mv.reduce((t,m)=>t+m[k],0);
  const cr=cars(),car=sum('uberYen'),rental=renting()&&X.car.of?sum('carYen')-car+X.car.once:0,boats=sum('ferryYen'),train=sum('moveYen')+sum('outYen'),local=sum('localYen'),taxi=sum('taxiYen'),go$=car+rental+boats+train+local+taxi,unk=X.picks.filter(p=>BY.get(p.id).feeUnknown),noFare=mv.some(m=>m.unknown),nOf=r=>r==='Okinawa'?X.k:X.alloc[r]||0;
  const dayCard=d=>{const real=dayH(d),over=overOf(d),sw=E.rainSwaps(d,X.ids,id=>score(id).t),l=d.ids.length?real:0;
    return`<article class="day ${d.type}" data-day="${d.i}"><header><b class="num">${d.date.getUTCDate()}</b><div><h4>${wday.format(d.date)}, ${mday.format(d.date)}</h4>${TYPE(d)?`<small>${esc(TYPE(d))}</small>`:''}</div></header>
    <div class="load${over?' over':''}" role="img" aria-label="About ${l.toFixed(1)} hours planned"><i style="width:${d.cap?Math.min(100,l/d.cap*100):l?100:0}%"></i></div><small class="lh">${l?`${l>=9?'Long day, about':'About'} ${+l.toFixed(1)} h with travel`:d.cap?`Free, about ${h1(d.cap)} for plans`:'Travel only'}</small>
    ${d.type==='leave'&&d.base==='Okinawa'&&E.end!=='Okinawa'?`<p class="warn">Fly Naha to ${esc(portName())} first, then home. Leave plenty of time.</p>`:''}
    <ul class="drop">${d.ids.map(id=>item(id,d.i)).join('')}</ul>${getAround(mv[d.i])}
    ${over?`<p class="warn">Too full by about ${+over.toFixed(1)} h. Move something to another day.</p>`:''}
    ${sw.length?`<details class="rainy"><summary>${ic('rain')}If it rains</summary><ul>${sw.map(s=>`<li><button class="link" data-open="${s.id}">${esc(s.name)}</button>${block(s.id,d)?'':`<button class="mini" data-add="${s.id}" data-to="${d.i}" aria-label="Add ${esc(s.name)} to this day">${ic('plus')}Add</button>`}</li>`).join('')}</ul></details>`:''}<button class="mini fillb" data-fill="${d.i}">${ic(d.ids.length?'edit':'plus')}${d.ids.length?'Change this day':d.cap?'Fill this day':'See this day'}</button></article>`};
  const tr=(t,y,id='')=>`<tr${id?` data-row="${id}"`:''}><th scope="row">${t}</th><td>${yen(y)}</td><td>${usd(y)}</td></tr>`,LL=legs();
  pstrips.forEach(s=>s.destroy());pstrips=[];
  keep(el,()=>{el.innerHTML=`<div class="phead" data-tour="plan"><div><h2>Your whole trip, ${esc(span(S))}</h2><p>${n?`${plural(n,'activity','activities')} on ${plural(P.days.filter(d=>d.ids.length).length,'day')}. Flights, hotels, cars and the total cost are here too.`:'Nothing is on a day yet. Flights, hotels, cars and the total cost are here for when you need them.'}</p></div>
   <div class="pact">${window.Motion?`<button class="btn love" id="playTrip">${ic('play')}Play our trip</button>`:''}<button class="btn" data-go2="split">${ic('yen')}Split costs</button><button class="btn ghost" id="print">${ic('print')}Print or PDF</button><button class="btn ghost" id="csv">${ic('down')}Spreadsheet</button>${n?`<button class="btn ghost" id="rebuild">${ic('x')}Empty all days</button>`:''}</div></div>
   <div class="opts">
   <fieldset><legend>Prices are for</legend>${travStep('Travelers')}${flyers()<S.adults||uneven()?`<small>${[flying()&&flyers()<S.adults?`${flyers()} on the long flights`:'',X.k&&uneven()?`${people('Okinawa')} in Okinawa`:''].filter(Boolean).join(', ')}. <button class="link" data-flights>Change</button></small>`:''}</fieldset>
   ${bases().length>1?`<fieldset><legend>Mainland direction</legend><div class="seg"><button data-order="north" aria-pressed="${S.order==='north'}">North to south</button><button data-order="south" aria-pressed="${S.order==='south'}">South to north</button></div><small>${S.order==='north'?`South to north can save the ride back to ${esc(portName())}`:'Hiroshima end first'}</small></fieldset>`:''}</div>
   ${P.left.length?`<section class="left"><h3>${plural(P.left.length,'place needs','places need')} a new day</h3><p>Your nights or dates changed. Choose another day for these, or take them out.</p><ul class="drop" data-day="-1">${P.left.map(id=>item(id,-1)).join('')}</ul></section>`:''}
   ${tuck('fly','plane','Flights',flySum(),flyPanel(),'flights')}
   ${LL.map((l,li)=>{const nn=l.days.filter(d=>d.i<N).length,t=transit(l.days[0],mv[l.days[0].i]),sc=D.scenes[l.base];return`<section class="leg" style="--c:${RC[l.base]}">${t?`<div class="transit">${t}</div><div class="tstrip" data-strip="${l.days[0].i}" aria-hidden="true"></div>`:''}${sc?`<div class="scene"><img src="${sc}" alt="" loading="lazy"></div>`:''}<h3><span class="kj" aria-hidden="true">${KJ[l.base]}</span>${esc(RNAME[l.base])}<small>${plural(nn,'night')}${l.base==='Okinawa'&&S.free?`, free at ${esc(S.base.label)}`:l.base==='Okinawa'&&stayArea()?`, hotel in ${esc(stayArea().short)}`:', hotel'}</small></h3>${legWhy(l,li)}${l.base==='Okinawa'&&LL.findIndex(x=>x.base==='Okinawa')===li?(X.k?tuck('stay','bed','Where to stay in Okinawa',S.free?`Free at ${esc(S.base.label)}`:stayArea()?`${esc(stayArea().name)}, ${yen(S.hotel.Okinawa)} a night`:`Not chosen yet. We use ${yen(S.hotel.Okinawa)} a night`,stayPanel()):'')+tuck('cars','car','Uber or a rental car?',renting()?'Using a rental car':'Using Uber or taxi',carPanel()):LL.findIndex(x=>x.base===l.base)===li?innPanel(l.base):''}<div class="days">${l.days.map(dayCard).join('')}</div></section>`}).join('')}
   <section class="money"><h3>What it might cost</h3><div class="mrow">${travStep()}<label>Yen for one dollar <span class="inp">¥<input id="rate" type="number" inputmode="numeric" min="50" max="400" value="${S.rate}"></span></label></div>
   <details class="hot"><summary>${ic('bed')}Hotel price per room in each city</summary><p class="dim">Pick areas and hotels under each city above, or type your own price.</p><div class="hotg">${REG.filter(r=>nOf(r)).map(r=>`<label>${r}<small>${plural(nOf(r),'night')}</small>${r==='Okinawa'&&S.free?'<b>Free</b>':`<span class="inp">¥<input type="number" inputmode="numeric" min="0" step="1000" data-hot="${r}" value="${S.hotel[r]}"></span>`}</label>`).join('')}</div></details>
   <table><tbody>${tr(`Activities, ${actText()}, ${plural(n,'pick')}`,act)}${flyYen()?tr(`Flights, ${plural(flyers(),'person','people')}${S.fly.fare==null?', estimate':''}`,longYen(),'flights'):''}${hopYen()?tr(`${hopName()}, ${plural(joiners(),'other person','other people')}, estimate`,hopYen(),'hop'):''}${tr(`Hotels, ${plural(X.k*(bed('Okinawa')?1:0)+N-X.k,'paid night')}${S.rooms>1&&!bases().some(r=>S.inn[r]?.one)?X.k&&bed('Okinawa')&&roomsAt('Okinawa')!==S.rooms?`, ${plural(roomsAt('Okinawa'),'room')} in Okinawa, ${S.rooms} after`:', '+plural(S.rooms,'room'):''}`,hotel)}${car?tr(`Okinawa taxi or Uber, ${plural(cr,'car')}`,car,'car'):''}${rental?tr(`Okinawa rental car, ${plural(X.car.n,'day')}, fuel, tolls and parking`,rental,'rent'):''}${boats?tr(isle()?'Boats to and from the islands':'Ferries for the kayak trips',boats,'boats'):''}${train||noFare?tr(`Trains and flights between cities${noFare?', not all priced':''}`,train,'train'):''}${local?tr('Local trains and buses',local,'local'):''}${taxi?tr('Mainland taxis for the last stretch',taxi,'taxi'):''}<tr class="sum"><th scope="row">Estimated total</th><td>${yen(act+hotel+go$+flyYen())}</td><td>${usd(act+hotel+go$+flyYen())}</td></tr></tbody></table><p class="dim">Estimates only. Getting around comes to about ${yen(go$)}. ${flying()?flyYen()?'Meals are not included.':'Your flights have no price yet, and meals are not included.':'Flights to and from Japan and meals are not included. Add your flights above.'}${unk.length?` Price not confirmed for ${unk.map(p=>esc(BY.get(p.id).name)).join(', ')}, so it is left out.`:''}</p></section>`});
  if(window.Motion)$$('.tstrip',el).forEach(x=>{const m=mv[+x.dataset.strip],p=m.move,k=p&&p.legs.length?p.legs.reduce((a,b)=>b.minutes>a.minutes?b:a).kind:m.d.type==='fly'?'plane':'shinkansen';pstrips.push(Motion.strip(x,{kind:vkind(k),from:m.d.from,to:m.d.base,price:p&&p.fare?m.moveYen:'',minutes:p&&p.minutes||undefined}))});
}

/* ---------- where to stay in Okinawa ---------- */
const TNAME={low:'Budget',mid:'Middle',high:'High'},RD2=Rides.create(D.rides,D.roads,STOPS),nightP=a=>a.park==null?NIGHT0:a.park;
let stayMemo=['',null];
// Ride cost of the whole stay from each area, with the days as they are now.
function stayRank(){
  const key=JSON.stringify([S.stay.tier,roomsAt('Okinawa'),X.k,people('Okinawa'),S.rate,S.drive,S.outAirport,X.oki.map(d=>[d.date,d.stops])]);if(stayMemo[0]===key)return stayMemo[1];
  const save=D.drive.defaults.night,r=HS.rank(S.stay.tier,roomsAt('Okinawa'),X.k,a=>{RD2.setStart(a.at,a.short);D.drive.defaults.night=nightP(a);const c=DR.compare(S.drive,people('Okinawa'),X.oki.map(d=>({...d,chain:dayRide(X.plan.days[d.i],RD2)})),S.rate);return renting()?c.total:c.uber});
  D.drive.defaults.night=save;stayMemo=[key,r];return r}
// A new place to sleep moves the start of every ride, so everything is worked out again.
function restay(f){f(S);const s=S.stay;if(!S.free&&HS.area(s))S.base=HS.base(s);useTrip();drawGrid();refresh(false);Map1.home()}
function setStay(t,s,y){const was=HS.area(t.stay)&&!t.free;if(!was)t.home=t.base;t.free=false;t.stay=HS.clean(s);t.hotel.Okinawa=y??HS.price(t.stay);if(t.drive.a)delete t.drive.a.night;t.base=HS.base(t.stay)}
function setFree(t){if(!t.free&&HS.area(t.stay)){t.base=t.home||townBase('naha');delete t.drive.a.night}t.home=null;t.free=true}
const areaPick=(k,h='')=>restay(t=>setStay(t,{...t.stay,area:k,hotel:h}));
const mapsHotels=a=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('hotels in '+a.find);
function stayPanel(){
  if(!HS.list.length||!X.k)return'';
  const s=S.stay,a=stayArea(),head=`<section class="stay"><h3>Where to stay in Okinawa</h3><div class="seg sseg" role="group" aria-label="Where you stay"><button data-lodge="free" aria-pressed="${S.free}">With family or friends (free)</button><button data-lodge="hotel" aria-pressed="${!S.free}">Hotel</button></div>`;
  if(S.free)return head+`<p>Your ${plural(X.k,'night')} cost nothing. Rides start from <b>${esc(S.base.label)}</b>.</p><button class="mini" data-trips>${ic('pin')}Change where rides start</button></section>`;
  const R=stayRank(),best=R[0],used=X.oki.some(d=>d.stops.length),of=new Map(R.map(r=>[r.key,r])),b=HS.area({area:best.key}),t=s.tier,way=renting()?'a rental car':'Uber rides';
  const card=x=>{const r=of.get(x.key),on=a===x,top=used&&x===b;return`<li class="sa${on?' on':''}${top?' cheap':''}"><h4>${esc(x.name)}</h4>${top?`<p class="sbest">${ic('star')}Best for your picks</p>`:''}<p class="sp"><b>${yen(x[t])}</b> a night</p><p class="srange">${yens(x.low,x.high)}, budget to high</p><p class="su">${esc(x.suits)}</p><dl><dt>${plural(X.k,'night')}${roomsAt('Okinawa')>1?`, ${roomsAt('Okinawa')} rooms`:''}</dt><dd>${yen(r.hotel)}</dd><dt>${renting()?'Rental car':'Uber rides'}</dt><dd>${r.rides==null?'Boat needed':yen(r.rides)}</dd><dt>Together</dt><dd>${r.total==null?'Not compared':yen(r.total)}</dd></dl><button class="btn${on?'':' ghost'}" data-area="${x.key}" aria-pressed="${on}" aria-label="${on?'Staying in':'Stay in'} ${esc(x.name)}">${on?ic('check')+'Staying here':'Stay here'}</button></li>`};
  const h=HS.hotel(s),more=a?`<div class="sd"><h4>${esc(a.name)}</h4><div class="mrow"><label>Your price a night, per room <span class="inp">¥<input id="stayP" type="number" inputmode="numeric" min="0" step="500" value="${S.hotel.Okinawa}"></span></label><label>Rooms <span class="inp"><input id="stayR" type="number" inputmode="numeric" min="1" max="6" value="${roomsAt('Okinawa')}"></span></label></div>
    ${people('Okinawa')>2*roomsAt('Okinawa')?`<p class="note">These prices are for 2 adults in a room. For ${people('Okinawa')} travelers, add rooms or look for a room that sleeps more.</p>`:''}
    <p>${a.port?`Boats leave from ${esc(a.port)} in Naha. We add about ${yen(a.ferry)} there and back for each adult, and again for each day out on the main island.`:`<b>Parking:</b> ${HS.park(s)?`about ${yen(HS.park(s))} a night. `:'we count ¥0. '}${esc(a.parkNote)}${renting()?' It is in your rental car cost.':''}`}</p>
    <p><b>Example hotels.</b> Pick one to use its price and start rides there.</p><ul class="sh">${a.hotels.map(x=>`<li class="${h===x?'on':''}"><div><b>${esc(x.name)}</b><span>${TNAME[x.tier]}, about ${yen(x.price)}. ${esc(x.seen)}.</span><span>${x.family?esc(x.familyNote)+'.':'Rooms for 3 or more: not confirmed.'}${x.parkNote?' '+esc(x.parkNote)+'.':''} <a href="${href(x.url)}" target="_blank" rel="noopener">Price source</a></span></div><button class="mini" data-hotel="${x.key}" aria-pressed="${h===x}">${h===x?ic('check')+'Using this':'Use this'}</button></li>`).join('')}</ul>
    <a class="btn ghost" href="${href(mapsHotels(a))}" target="_blank" rel="noopener">${ic('map')}Find hotels here on Google Maps</a></div>`:`<p class="note">Pick an area below. Until then we use ${yen(S.hotel.Okinawa)} a night, and rides start from ${esc(S.base.label)}.</p>`;
  return head+`<p class="svd" role="status">${used?`Best for your picks: ${esc(b.name)}. About ${yen(best.total)} for ${plural(X.k,'night')}, with ${way}.`:'Heart some places in Okinawa and we will show the area that costs least with rides.'}</p>${a?more:''}
   <div class="sbar"><div class="seg" role="group" aria-label="Price level">${Stay.TIERS.map(k=>`<button data-tier="${k}" aria-pressed="${t===k}">${TNAME[k]}</button>`).join('')}</div><button class="mini" data-staymap>${ic('map')}See areas on the map</button></div>${a?'':more}
   <ul class="sas">${R.map(r=>card(HS.area({area:r.key}))).join('')}</ul>
   <details class="cass2"><summary>${ic('question')}How we got these prices</summary><ul class="cr">${D.hotels.notes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>Checked ${esc(D.hotels.checked)}. Sources: ${staySrc()}.</p></details></section>`}
/* ---------- hotels in the mainland cities ---------- */
const innOpen=new Set();
function innPanel(r){
  const L=INNS[r];if(!L)return'';const v=S.inn[r]||{tier:'mid'},a=innArea(r,v),h=innHotel(r,v),n=X.alloc[r]||0,ppl=people(),one=!!v.one&&ppl===3,rooms=one?1:S.rooms,t=v.tier,price=S.hotel[r],sum=price*rooms*n,rm=k=>k>1?`${k} rooms`:'1 room',each=y=>ppl>1?`, ${yen(y/ppl)} each`:'',low=L.reduce((x,y)=>y[t]<x[t]?y:x);
  const card=x=>{const on=a===x,y=x[t]*S.rooms*n;return`<li class="sa${on?' on':''}"><h4>${esc(x.name)}</h4>${x===low?`<p class="sbest">${ic('yen')}Lowest price here</p>`:''}<p class="sp"><b>${yen(x[t])}</b> a night</p><p class="srange">${yens(x.low,x.high)}, budget to high</p><p class="su">${esc(x.suits)}</p><dl><dt>${plural(n,'night')}, ${rm(S.rooms)}</dt><dd>${yen(y)}</dd>${ppl>1?`<dt>Each person</dt><dd>${yen(y/ppl)}</dd>`:''}</dl><button class="btn${on?'':' ghost'}" data-iarea="${x.key}" data-ir="${r}" aria-pressed="${on}" aria-label="${on?'Staying in':'Stay in'} ${esc(x.name)}">${on?ic('check')+'Staying here':'Stay here'}</button></li>`};
  const more=a?`<div class="sd"><h4>${esc(a.name)}</h4><div class="mrow"><label>Your price a night, per room <span class="inp">¥<input type="number" inputmode="numeric" min="0" step="500" data-iprice="${r}" value="${price}"></span></label>${ppl===3&&a.triple?`<div class="seg" role="group" aria-label="Rooms in ${r}"><button data-ione="0" data-ir="${r}" aria-pressed="${!one}">${rm(S.rooms)}</button><button data-ione="1" data-ir="${r}" aria-pressed="${one}">One room for 3</button></div>`:''}</div>
    <p><b>${plural(n,'night')}, ${rm(rooms)}: ${yen(sum)}</b>${each(sum)}.</p>${ppl===3?`<p>${a.triple?`<b>Room for 3:</b> about ${yen(a.triple)} a night. `:'<b>Room for 3:</b> no price found. '}${esc(a.tripleNote||'')}</p>`:ppl>2*S.rooms?`<p class="note">These prices are for 2 adults in a room. For ${ppl} travelers, add rooms.</p>`:''}${a.tax?`<p><b>Local tax, not included:</b> ${esc(a.tax)}</p>`:''}
    <p><b>Example hotels.</b> Pick one to use its price.</p><ul class="sh">${a.hotels.map(x=>`<li class="${h===x?'on':''}"><div><b>${esc(x.name)}</b><span>${TNAME[x.tier]}, about ${yen(x.price)}. ${esc(x.seen)}.</span><span>${x.family?esc(x.familyNote)+'.':'Rooms for 3 or more: not confirmed.'} <a href="${href(x.url)}" target="_blank" rel="noopener">Price source</a></span></div><button class="mini" data-ihotel="${x.key}" data-ir="${r}" aria-pressed="${h===x}">${h===x?ic('check')+'Using this':'Use this'}</button></li>`).join('')}</ul>
    <a class="btn ghost" href="${href(mapsHotels(a))}" target="_blank" rel="noopener">${ic('map')}Find hotels here on Google Maps</a></div>`:'';
  return`<details class="stay inn" data-tour="hotels" data-inn="${r}" ${innOpen.has(r)?'open':''}><summary>${ic('bed')}<span><b>${a?`Hotel: ${esc(h?h.name:a.name)}`:`Choose a hotel area in ${esc(r==='Fuji'?'the Mt. Fuji area':r)}`}</b><small>${a?`${yen(price)} a night, ${rm(rooms)}. ${yen(sum)} for ${plural(n,'night')}${each(sum)}`:`${L.map(x=>esc(x.short)).join(', ')}. We use ${yen(price)} a night until you pick`}</small></span></summary>
   <div class="sbar"><div class="seg" role="group" aria-label="Price level in ${r}">${Stay.TIERS.map(k=>`<button data-itier="${k}" data-ir="${r}" aria-pressed="${t===k}">${TNAME[k]}</button>`).join('')}</div>${ppl>1?`<label class="ml">Rooms <span class="inp"><input type="number" inputmode="numeric" min="1" max="6" data-irooms="${r}" value="${S.rooms}"></span></label>`:''}</div>${more}
   <ul class="sas">${L.map(card).join('')}</ul>
   <details class="cass2"><summary>${ic('question')}How we got these prices</summary><ul class="cr">${D.inns.notes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>Checked ${esc(D.inns.checked)}. Sources: ${[...new Set(L.flatMap(x=>x.src))].map(k=>D.inns.sources[k]).filter(Boolean).map(x=>`<a href="${href(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(', ')}.</p></details></details>`}
function setInn(r,f){const v={area:'',hotel:'',tier:'mid',one:false,...S.inn[r]};f(v);innOpen.add(r);if(!innArea(r,v)){S.inn[r]=v;return refresh(false)}S.inn[r]=v;S.hotel[r]=innPrice(r,v);refresh(false)}
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList?.contains('inn')&&d.isConnected)innOpen[d.open?'add':'delete'](d.dataset.inn)},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-ir]');if(!b)return;const r=b.dataset.ir,o=b.dataset;
  if(o.iarea){setInn(r,v=>{v.area=o.iarea;v.hotel='';v.one=v.one&&!!innArea(r,v).triple});toast(`Staying in ${innArea(r,S.inn[r]).name}. About ${yen(S.hotel[r])} a night.`)}
  else if(o.ihotel){setInn(r,v=>{v.hotel=o.ihotel;v.one=false});toast(`${innHotel(r,S.inn[r]).name}, about ${yen(S.hotel[r])} a night`)}
  else if(o.itier)setInn(r,v=>{v.tier=o.itier;v.hotel='';v.one=false});
  else if(o.ione)setInn(r,v=>{v.one=o.ione==='1';if(v.one)v.hotel=''})});
document.addEventListener('change',e=>{const d=e.target.dataset||{};if(d.iprice){S.hotel[d.iprice]=clamp(e.target.value,0,999999,30000);refresh(false)}else if(d.irooms){S.roomsHand=true;S.rooms=clamp(e.target.value,1,6,1);refresh(false)}});
const staySrc=()=>Object.values(D.hotels.sources).map(x=>`<a href="${href(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(', ');
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-lodge]')){const fr=b.dataset.lodge==='free';if(fr===S.free)return;restay(t=>fr?setFree(t):HS.area(t.stay)?setStay(t,t.stay):t.free=false);toast(fr?`Okinawa nights are free. Rides start from ${S.base.label}.`:'Pick an area for your hotel.')}
  else if(b=q('[data-area]')){const k=b.dataset.area;if(stayArea()&&S.stay.area===k&&!S.stay.hotel)return;areaPick(k);toast(`Staying in ${stayArea().name}. Rides start from ${S.base.label}.`)}
  else if(b=q('[data-hotel]')){areaPick(S.stay.area,b.dataset.hotel);toast(`${HS.hotel(S.stay).name}. Rides start from ${S.base.label}.`)}
  else if(b=q('[data-tier]')){const k=b.dataset.tier;restay(t=>stayArea()?setStay(t,{...t.stay,tier:k,hotel:''}):t.stay.tier=k)}
  else if(q('[data-staymap]')){go('map');Map1.stays()}
  else if(q('[data-trips]'))openTrips()});
document.addEventListener('change',e=>{const i=e.target.id;if(i==='stayP')S.hotel.Okinawa=clamp(e.target.value,0,999999,30000);else if(i==='stayR'){const v=clamp(e.target.value,1,6,1);if(uneven())S.part.rooms=v;else{S.roomsHand=true;S.rooms=v}}else return;refresh(false)});

/* ---------- Uber or rental car ---------- */
let carOpen=false;
const VEH=()=>window.Motion?Motion.vehicle('car',3):ic('car');
function carPanel(inDialog){
  const v=DR.vals(S.drive),c=X.car,o=S.drive,used=X.oki.reduce((t,d)=>t+d.stops.length,0),part=c.n<c.of,diff=Math.abs(c.save),near=yen(diff>=1e4?Math.round(diff/1000)*1000:Math.round(diff/100)*100),same=diff<Math.max(1500,c.uber*.05),n=people('Okinawa');
  if(!c.of)return`<section class="cars"><p>You have no nights in Okinawa yet. Slide the sun to add some, then compare Uber and a rental car here.</p></section>`;
  const say=!used?'Heart some places in Okinawa first. Then this compares both for your own days.':same?'For your picks, both cost about the same.':c.save>0?`For your picks, a rental car${part?` on ${plural(c.n,'day')}`:''} is about ${near} cheaper.`:`For your picks, Uber is about ${near} cheaper.`;
  const li=(t,y)=>`<li><span>${t}</span><b>${yen(y)}</b></li>`,s=c.sum,num=(k,t,pre='¥',post='',step=100)=>`<label>${t}<span class="inp">${pre}<input type="number" inputmode="numeric" min="0" step="${step}" data-ca="${k}" value="${v[k]}">${post}</span></label>`;
  const col=(m,title,y,body,extra)=>`<div class="cc m-${m}${o.mode===m?' on':''}"><div class="cv" aria-hidden="true">${VEH()}</div><h4>${title}</h4><p class="cy"><b>${yen(y)}</b> <span>${usd(y)}</span></p><ul>${body}</ul><p class="cx">${extra}</p><button class="btn${o.mode===m?'':' ghost'}" data-car="${m}" aria-pressed="${o.mode===m}">${o.mode===m?ic('check')+'Using this':m==='rent'?'Use a rental car':'Use Uber'}</button></div>`;
  return`<section class="cars" ${inDialog?'':'data-tour="cars"'}><h3>${inDialog?'':'Uber or a rental car?'}</h3><p class="verdict" role="status">${say}</p>
  <div class="cmp">${col('uber','Uber or taxi',c.uber,li(`Rides on ${plural(X.oki.filter(d=>d.chain).length,'day')}`,c.uber),`${RD.cars(n)>1?`${RD.cars(n)} cars for ${n} people. `:''}No permit needed. Cars can be hard to find up north and late at night.`)}
  ${col('rent',`Rental car, ${plural(c.n,'day')}`,c.total,li(`${c.van?'Minivan':'Compact car'}${c.cars>1?` × ${c.cars}`:''}`,s.hire)+li('Extra damage cover',s.cover)+li(`Fuel, about ${Math.round(s.km)} km`,s.fuel)+li('Tolls',s.toll)+li('Parking',s.park)+(c.seat?li('Child seats',c.seat):'')+(c.permit?li(`Permit, ${plural(v.drivers,'driver')}`,c.permit):'')+(c.rest?li('Uber on the other days',c.rest):''),'Needs a permit from home. The driver cannot drink any alcohol.')}</div>
  <button class="btn gbtn" data-guide>${ic('licence')}Can I drive with a US license?</button>
  <fieldset class="cdays"><legend>Which days do you want the car?</legend><div class="chips">${X.oki.map(d=>`<button class="mini" data-cday="${d.date}" aria-pressed="${c.on.has(d.date)}">${dname(d.i)}</button>`).join('')}</div><div class="chips"><button class="link" data-calldays>All days</button><button class="link" data-cworth>Only days that save money</button></div>${c.runs>1?`<p class="dim">That is ${c.runs} separate rentals, so ${c.runs} pickups.</p>`:''}</fieldset>
  <details class="cass" ${carOpen?'open':''}><summary>${ic('edit')}Change the prices we used</summary><div class="seg" role="group" aria-label="Car size"><button data-csize="0" aria-pressed="${!c.van}">Compact</button><button data-csize="1" aria-pressed="${c.van}">Minivan</button></div>
   <div class="cag">${num(c.van?'van':'compact','Car, per day')}${num('cover','Extra cover, per day')}${num('gas','Fuel, per litre','¥','',1)}${num(c.van?'kmlVan':'kmlCompact','Fuel use','',' km/l',1)}${num('town','Parking, each Naha stop')}${num('port','Parking at a ferry port')}${num('night','Hotel parking, per night')}${num('seats','Child seats','','',1)}${num('seat','Child seat, per rental')}${num('drivers','Drivers','','',1)}${num('permit','Permit and photos, each','$','',1)}</div><ul class="cr">${D.drive.notes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
  <p class="dim">All prices are estimates for the places that have a day in your plan.</p></section>`}
const drawCars=()=>{const m=$('#modal');if(m.open&&m.classList.contains('carm'))keep(m.querySelector('.mbody'),()=>{m.querySelector('.mbody').innerHTML=carPanel(true)})};
function carChange(f){f(S.drive);refresh(false);drawCars()}
document.addEventListener('toggle',e=>{if(e.target.classList?.contains('cass')&&e.target.isConnected)carOpen=e.target.open},true);
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-car]')){const m=b.dataset.car;if(S.drive.mode===m)return;const box=b.closest('.cc');if(window.Motion)Motion.pick(box,{kind:'car',text:m==='rent'?'Rental car it is':'Uber it is'});carChange(d=>d.mode=m);if(F.sort==='price')drawGrid();toast(m==='rent'?'Your plan now uses a rental car in Okinawa. Check the license steps.':'Your plan now uses Uber or taxi in Okinawa.')}
  else if(b=q('[data-cday]')){const d=b.dataset.cday,on=new Set(X.car.on);on.delete(d)||on.add(d);if(!on.size)return toast('Keep at least one day, or choose Uber.');carChange(x=>x.days=on.size===X.oki.length?null:[...on].sort())}
  else if(q('[data-calldays]'))carChange(x=>x.days=null);
  else if(q('[data-cworth]')){const w=DR.worth(S.drive,people('Okinawa'),X.oki);if(!w.length)return toast('On these prices, no single day is cheaper with a rental car.');carChange(x=>x.days=w.length===X.oki.length?null:w)}
  else if(b=q('[data-csize]'))carChange(x=>x.van=b.dataset.csize==='1');
  else if(q('[data-carcmp]'))modal('Uber or a rental car?',carPanel(true),'carm');
  else if(b=q('[data-guide]')){if($('#detail').open)$('#detail').close();guide(0)}});
document.addEventListener('change',e=>{const k=e.target.dataset?.ca;if(k)carChange(d=>{const v=e.target.value,o={...d,a:{...d.a,[k]:v}};if(v==='')delete o.a[k];d.a=Drive.clean(o,D.drive.defaults).a})});

/* the license guide, one small step at a time */
const GA={
  docs:()=>`<svg viewBox="0 0 360 190"><path d="M-300 0h960v190h-960z" fill="#D9EFEC"/><g transform="rotate(-7 80 100)"><rect x="24" y="38" width="96" height="126" rx="5" fill="#B9BEC9" stroke="#171E4B" stroke-width="3"/><path d="M36 54h72M36 66h72" stroke="#171E4B" stroke-width="4"/><circle cx="72" cy="108" r="22" fill="none" stroke="#171E4B" stroke-width="4"/><path d="M50 108h44M72 86c-14 14-14 30 0 44 14-14 14-30 0-44" fill="none" stroke="#171E4B" stroke-width="3"/></g><g><rect x="118" y="66" width="130" height="82" rx="8" fill="#fff" stroke="#171E4B" stroke-width="3"/><path d="M118 74q0-8 8-8h114q8 0 8 8v10H118z" fill="#24407F"/><circle cx="146" cy="110" r="10" fill="#F0B99A"/><path d="M130 138q2-16 16-16t16 16z" fill="#D2321A"/><path d="M174 102h60M174 116h60M174 130h38" stroke="#8D97AE" stroke-width="5"/></g><g transform="rotate(6 296 96)"><rect x="246" y="30" width="92" height="124" rx="5" fill="#1B2A5E" stroke="#171E4B" stroke-width="3"/><circle cx="292" cy="84" r="22" fill="none" stroke="#F2B233" stroke-width="4"/><path d="M270 126h44M278 138h28" stroke="#F2B233" stroke-width="5"/></g></svg><div class="gl"><span>Permit</span><span>US license</span><span>Passport</span></div>`,
  permit:()=>`<svg viewBox="0 0 360 190"><path d="M-300 0h960v190h-960z" fill="#FBF3E0"/><path d="M96 32h84v128H96zM180 32h84v128h-84z" fill="#fff" stroke="#171E4B" stroke-width="3"/><path d="M110 52h56M110 66h56M110 80h40" stroke="#8D97AE" stroke-width="5"/><rect x="198" y="48" width="42" height="50" fill="#D9EFEC" stroke="#171E4B" stroke-width="2.500"/><circle cx="219" cy="66" r="9" fill="#F0B99A"/><path d="M204 96q2-16 15-16t15 16z" fill="#24407F"/><path d="M196 114h52M196 128h34" stroke="#8D97AE" stroke-width="5"/><g class="gst"><circle cx="244" cy="130" r="25" fill="none" stroke="#D2321A" stroke-width="5"/><path d="M230 131l10 10 19-22" fill="none" stroke="#D2321A" stroke-width="6"/></g><g transform="rotate(-10 60 100)"><path d="M30 74h44v54H30z" fill="#fff" stroke="#171E4B" stroke-width="2.500"/><circle cx="52" cy="94" r="9" fill="#F0B99A"/><path d="M36 124q2-16 16-16t16 16z" fill="#D2321A"/></g><circle cx="312" cy="106" r="24" fill="#F2B233" stroke="#171E4B" stroke-width="3"/><path d="M319 97q-7-5-13 0t6 9 6 10-14 0M312 88v36" fill="none" stroke="#171E4B" stroke-width="3"/></svg>`,
  car:()=>`<div class="gsc"><i></i><span class="gc">${VEH()}</span></div>`,
  shuttle:()=>`<div class="gsc"><i></i><span class="gc">${window.Motion?Motion.vehicle('bus',3):ic('car')}</span></div>`,
  left:()=>{const s=D.sprites.car,car=(f,c)=>s?`<b class="${c}" style="background-image:url(${s.src});background-size:${s.frames*100}% 100%;background-position:${f/(s.frames-1)*100}% 0"></b>`:`<b class="${c} plain"></b>`;return`<div class="groad" role="img" aria-label="Your car drives up the left lane. Other cars come down the right lane."><span class="gline"></span>${car(4,'you')}${car(12,'them')}<em class="t1">You: left lane</em><em class="t2">Others</em></div>`},
  stop:()=>`<svg viewBox="0 0 360 190"><path d="M-300 0h960v190h-960z" fill="#BFE3EA"/><path d="M-300 146q160-22 300-4 90-26 180-10t180-8q150-14 300 6v60h-960z" fill="#4F9C76"/><path d="M85 110v80" stroke="#8D97AE" stroke-width="9"/><path d="M20 20h130q10 0 5 9L93 124q-8 10-16 0L15 29q-5-9 5-9z" fill="#D2321A" stroke="#fff" stroke-width="5"/><text x="85" y="58" text-anchor="middle" font-family="Dela" font-size="27" fill="#fff">止まれ</text><text x="85" y="78" text-anchor="middle" font-family="Instrument" font-weight="700" font-size="15" fill="#fff">STOP</text><path d="M268 104v86" stroke="#8D97AE" stroke-width="7"/><rect x="200" y="50" width="136" height="46" rx="22" fill="#2A3049"/><circle cx="226" cy="73" r="14" fill="#24584A"/><circle cx="268" cy="73" r="14" fill="#6A5526"/><circle class="gred" cx="310" cy="73" r="14" fill="#F04A2E"/><text x="268" y="122" text-anchor="middle" font-family="Instrument" font-weight="700" font-size="15" fill="#171E4B" stroke="#fff" stroke-width="4" paint-order="stroke">No turn on red</text></svg>`,
  rain:()=>`<div class="gsc wet"><i></i><u></u><span class="gc">${VEH()}</span></div>`,
  fuel:()=>`<svg viewBox="0 0 360 190"><path d="M-300 0h960v190h-960z" fill="#FBF3E0"/><path d="M-300 156h960v34h-960z" fill="#C9CEDA"/><path d="M40 24h280v20H40z" fill="#D2321A" stroke="#171E4B" stroke-width="3"/><path d="M58 44v112M302 44v112" stroke="#8D97AE" stroke-width="8"/><rect x="96" y="66" width="60" height="92" rx="5" fill="#fff" stroke="#171E4B" stroke-width="3"/><path d="M108 78h36v22h-36z" fill="#24407F"/><path d="M156 96h12q8 0 8 8v24q0 8 8 8t8-8V96l-10-12" fill="none" stroke="#171E4B" stroke-width="4"/><path d="M176 84l12-6 8 12-10 8z" fill="#D2321A" stroke="#171E4B" stroke-width="2.500"/><g transform="translate(258 104)"><path d="M-46 24A46 46 0 0 1 46 24" fill="none" stroke="#171E4B" stroke-width="7"/><path class="gneedle" d="M0 24L26-8" stroke="#D2321A" stroke-width="6" stroke-linecap="round"/><text x="-46" y="46" font-family="Instrument" font-weight="700" font-size="16" fill="#171E4B" text-anchor="middle">E</text><text x="46" y="46" font-family="Instrument" font-weight="700" font-size="16" fill="#171E4B" text-anchor="middle">F</text></g></svg>`};
const firstDrive=()=>{const d=X.oki.find(d=>X.car.on.has(d.date));return d?d.date:S.start};
const fday=d=>`${mday.format(d)}, ${d.getUTCFullYear()}`;
const srcs=k=>k.map(x=>D.drive.sources[x]).map(x=>`<a href="${href(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(', ');
function guide(i,focus){
  const G=D.drive.guide,all=G.flatMap(g=>g.checks.map(c=>c[0])),done=new Set(S.drive.done.filter(x=>all.includes(x))),last=i>=G.length,g=G[i],ph=last?99:g.phase,m=$('#modal'),c=X.car,v=DR.vals(S.drive);
  const bar=`<ol class="gph" aria-label="Your progress">${D.drive.phases.map((p,k)=>`<li class="${k<ph?'past':k===ph?'now':''}"${k===ph?' aria-current="step"':''}><button data-gp="${G.findIndex(x=>x.phase===k)}">${esc(p)}</button></li>`).join('')}</ol>`;
  const chk=l=>`<ul class="gck">${l.map(([k,t])=>`<li><label><input type="checkbox" data-gk="${k}" ${done.has(k)?'checked':''}><span>${esc(t)}</span></label></li>`).join('')}</ul>`;
  const nav=`<div class="gnav"><button class="btn ghost" data-gs="${i-1}" ${i?'':'disabled'}>Back</button><span id="gdone">${done.size} of ${all.length} done</span>${last?'<button class="btn love" data-close>Close</button>':`<button class="btn" data-gs="${i+1}">${i===G.length-1?'Finish':'Next'}</button>`}</div>`;
  let body;
  if(last){const left=G.flatMap((g,k)=>g.checks.filter(x=>!done.has(x[0])).map(x=>[k,x[1]]));
    body=`<h3 class="gh" tabindex="-1">${left.length?`${plural(left.length,'thing')} still to do`:'You are ready to drive'}</h3>${left.length?`<ul class="gleft">${left.map(([k,t])=>`<li><button class="link" data-gs="${k}">${esc(t)}</button></li>`).join('')}</ul>`:'<p>Everything on the list is ticked. Drive slowly and keep left.</p>'}
     <h4>All sources</h4><p class="gsrc">${srcs(Object.keys(D.drive.sources))}. Checked ${esc(D.drive.checked)}.</p><p class="note">Rules can change, so check again before you fly. These steps are for US licenses. Licenses from other countries follow other rules. Some need a Japanese translation instead of a permit.</p>`}
  else{const t=g.timeline&&Drive.timeline(firstDrive()),now=new Date(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())),tl=t&&[[t.open,'First day you can apply'],[t.mail,'Apply by now if you use the mail'],[t.online,'Apply online by now'],[t.branch,'Last safe week to visit a branch'],[t.first,'First day you drive']];
    body=`<div class="gart">${GA[g.art]?GA[g.art]():''}</div><h3 class="gh" tabindex="-1">${esc(g.title)}</h3><p class="gt">${esc(g.text)}</p><ul class="gpt">${g.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
     ${tl?`<h4>Your dates</h4><ol class="gtl">${tl.map(([d,x],k)=>`<li class="${d<=now?'past':''}"><b>${fday(d)}</b><span>${x}</span></li>`).join('')}</ol>${t.mail<=now&&t.first>now?`<p class="warn" id="late">${t.online>now?'Too late for mail. Apply online or go to an AAA branch now.':'Too late for mail or online. Go to an AAA branch now, and ask for the permit the same day.'}</p>`:''}`:''}
     ${g.costs&&c.of?`<h4>What it might cost you</h4><table class="gcost"><tbody>${[[`${c.van?'Minivan':'Compact car'}, ${plural(c.n,'day')}`,c.sum.hire],['Extra damage cover',c.sum.cover],['Fuel, tolls and parking',c.sum.fuel+c.sum.toll+c.sum.park],...(c.seat?[['Child seats',c.seat]]:[]),...(c.permit?[[`Permit and photos, ${plural(v.drivers,'driver')}`,c.permit]]:[])].map(([t,y])=>`<tr><th scope="row">${t}</th><td>${yen(y)}</td></tr>`).join('')}<tr class="sum"><th scope="row">Rental car in all</th><td>${yen(c.rental)}</td></tr></tbody></table><p class="dim">Estimate. We found day rates from ${esc(D.drive.ranges.compact)} for a compact and ${esc(D.drive.ranges.van)} for a minivan.</p>`:''}
     <h4>Tick when it is done</h4>${chk(g.checks)}<p class="gsrc">Sources: ${srcs(g.src)}. Checked ${esc(D.drive.checked)}. Rules can change.</p>`}
  const html=`${bar}<div class="gbody">${body}</div>${nav}`;
  if(m.open&&m.classList.contains('guide'))m.querySelector('.mbody').innerHTML=html;else modal('Can I drive with a US license?',html,'guide');
  m.scrollTop=0;if(focus)m.querySelector('.gh').focus({preventScroll:true});if(!calm)m.querySelector('.gbody').animate([{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'})}
$('#modal').addEventListener('click',e=>{const b=e.target.closest('[data-gs],[data-gp]');if(b)guide(+(b.dataset.gs??b.dataset.gp),1)});
$('#modal').addEventListener('change',e=>{const k=e.target.dataset.gk;if(!k)return;const s=new Set(S.drive.done);e.target.checked?s.add(k):s.delete(k);S.drive.done=[...s];save();const all=D.drive.guide.flatMap(g=>g.checks.map(c=>c[0]));$('#gdone').textContent=`${all.filter(x=>s.has(x)).length} of ${all.length} done`;if(e.target.checked&&all.every(x=>s.has(x))&&window.Motion)Motion.confetti()});

function addTo(id,day,how){const back=snap(),d=X.plan.days[day],was=X.dayOf.get(id),s=BY.get(id),b=block(id,d);if(b){toast(`${s.name}: ${blockText(id,d)}`);return false}
  // What comes with a ticket moves along with it.
  const kids=was?was.ids.filter(k=>E.parent.get(k)===id):[];S.pins[id]=day;S.seq=S.seq.filter(x=>x!==id);for(const k of kids)S.pins[k]=day;if(S.note)S.note=null;lock();S.day=day;refresh(false);const n=X.plan.days[day],nx=nextOpen(day);
  toast(`${s.name} is on ${dname(day)}. ${isFull(n)?`That day is full now.${nx?` ${wlong.format(nx.date)} is next.`:''}`:`About ${h1(room(n))} left.`}`,'Undo',back);if(!was&&isFull(n)&&how!=='quiet'&&window.Motion&&!calm)Motion.confetti();return true}
function takeOut(id){const back=snap(),s=BY.get(id);for(const k of [id,...Object.keys(S.pins).map(Number).filter(k=>E.parent.get(k)===id&&S.pins[k]===S.pins[id])])delete S.pins[k];refresh(false);toast(`${s.name} is off your days`,'Undo',back)}
const moveTo=(id,day)=>day<0?takeOut(id):addTo(id,day,'quiet');
const nextOpen=i=>[...X.plan.days.slice(i+1),...X.plan.days.slice(0,i)].find(d=>!isFull(d));
function emptyAll(){const back=snap();S.pins={};S.note=null;S.day=0;if(S.knAuto){S.kn=null;S.knAuto=false}refresh(false);toast('All days are empty. Your favorites are still saved.','Undo',back)}
// Things that belong to the whole trip stay folded until they are needed.
const tuckOpen=new Set(),tuck=(k,i,t,sub,body,tour='')=>`<details class="tuck" data-tuck="${k}"${tour?` data-tour="${tour}"`:''} ${tuckOpen.has(k)?'open':''}><summary>${ic(i)}<span><b>${t}</b><small>${sub}</small></span></summary>${body}</details>`;
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList?.contains('tuck')&&d.isConnected)tuckOpen[d.open?'add':'delete'](d.dataset.tuck)},true);

/* ---------- flights ---------- */
const FD=D.flights,flyLegs=()=>Flights.route(S.fly,S.outAirport,X.plan.nights[0]==='Okinawa',X.k>0),flyEst=()=>Flights.estimate(FD,S.fly,flyLegs(),touchesMay()),flyFare=()=>{if(!flying())return 0;const e=flyEst();return S.fly.fare??(e?e.mid:0)},longYen=()=>Math.round(flyFare()*S.rate*flyers());
// People who are not on the long flights still need the flight between Okinawa and the mainland.
const joiners=()=>S.adults-flyers(),hopFare=()=>flying()&&joiners()&&flyLegs().length>2?FD.domestic[S.fly.via][1]:0,hopYen=()=>Math.round(hopFare()*S.rate*joiners()),flyYen=()=>longYen()+hopYen(),hopName=()=>`${cityOf(flyLegs()[1][0])} to ${cityOf(flyLegs()[1][1])} flight`;
const airName=c=>Logic.AIRPORTS[c]?Logic.AIRPORTS[c][0]:FD.airports[c]?FD.airports[c][0]:c,cityOf=c=>({HND:'Tokyo',NRT:'Tokyo',KIX:'Osaka',HIJ:'Hiroshima',OKA:'Okinawa'}[c]||airName(c)),usd$=x=>'$'+Math.round(x).toLocaleString('en-US');
const flySum=()=>{if(!flying())return'Not added yet. Tap to choose where you fly from';const L=flyLegs(),f=flyFare();return`${[L[0][0],...L.flatMap((l,i)=>i&&L[i-1][1]!==l[0]?[l[0],l[1]]:[l[1]])].join(' to ')}. ${f?`${S.fly.fare==null?'About ':''}${usd$(f)} each, ${usd$(f*flyers())} for ${flyers()}`:'No price yet'}${hopFare()?`. Plus ${usd$(hopFare()*joiners())} for ${joiners()} on the ${hopName()}`:''}`};
const clock=t=>{const[h,m]=t.split(':').map(Number);return`${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`};
function flyPanel(){
  const f=S.fly,on=flying(),L=on?flyLegs():[],e=on?flyEst():null,a=flyers(),fare=flyFare(),opt=(c,x)=>`<option value="${c}" ${c===x?'selected':''}>${esc(airName(c))} (${c})</option>`,three=L.length>2,known=Object.entries(FD.airports).sort((x,y)=>x[1][0].localeCompare(y[1][0])),t=(k,l,v,ph)=>`<label>${l}<input type="time" data-ft="${k}" value="${v}">${v?'':`<small>${ph}</small>`}</label>`,mid=E.end==='Okinawa'&&S.outAirport==='OKA';
  const st=(k,l,v)=>`<span class="ml">${l} <span class="step"><button data-part="${k}" data-d="-1" aria-label="Fewer, ${l}" ${v<2?'disabled':''}>${ic('minus')}</button><b>${v}</b><button data-part="${k}" data-d="1" aria-label="More, ${l}" ${v>=S.adults?'disabled':''}>${ic('plus')}</button></span></span>`;
  const who=S.adults>1&&(on||X.k)?`<details class="cass2" data-who ${flyers()<S.adults||uneven()||whoOpen?'open':''}><summary>${ic('people')}Is someone joining later?</summary><p>Everyone is counted unless you lower a number here.</p><div class="fg">${on?st('fly','On the long flights',flyers()):''}${X.k?st('oki','In Okinawa',people('Okinawa')):''}</div></details>`:'';
  return`<div class="fly"><p>One ticket with ${three||!on?'three flights':'two flights'}, often sold as “multi-city”.</p><div class="fg">
   <label>You leave from<select data-fh><option value="">Choose your airport</option>${known.map(([c])=>opt(c,f.home)).join('')}${on&&!FD.airports[f.home]?`<option value="${f.home}" selected>${f.home}</option>`:''}<option value="?">Another airport…</option></select></label>
   ${on?`${X.k?`<label>${mid?'You land in Japan at':'From Okinawa you fly to'}<select data-fv>${opt('HND',f.via)}${opt('KIX',f.via)}</select></label>`:''}<label>You fly home from<select data-fo>${Object.keys(Logic.AIRPORTS).map(c=>opt(c,S.outAirport)).join('')}</select></label>`:''}</div>
   ${on?`<ol class="fl3">${L.map(([x,y],i)=>`<li><b>${x} to ${y}</b><span>${esc(cityOf(x))} to ${esc(cityOf(y))}${i===0?`, you land ${dname(0)}`:i===L.length-1?`, ${dname(N)}`:''}</span></li>`).join('')}</ol>
   <div class="fp"><h4>${fare?`${usd$(fare*a)} <small>${yen(longYen())} for ${plural(a,'person','people')}, ${usd$(fare)} each</small>`:'No price yet'}</h4>
   ${e?`<p>${f.fare!=null?'Your own price. Our estimate was':'Estimate for economy. Expect'} ${usd$(e.low)} to ${usd$(e.high)} each, most likely about ${usd$(e.mid)}.</p>`:'<p>We have no fares for this airport. Type the price you find.</p>'}
   <label>Real price per person, once you have it <span class="inp">$<input type="number" inputmode="numeric" min="0" max="20000" step="10" data-ff value="${f.fare??''}" placeholder="${e?e.mid:''}"></span></label>${hopFare()?`<p><b>${esc(hopName())} for ${plural(joiners(),'other person','other people')}:</b> about ${usd$(hopFare())} each, on a separate ticket. How they reach ${esc(cityOf(L[0][1]))} and get home is not counted.</p>`:''}</div>
   ${who}<details class="cass2"><summary>${ic('clock')}Flight times, so travel days have the right room</summary><div class="fg">${t('land',`Landing in ${esc(cityOf(L[0][1]))}`,f.land,`We assume ${clock(Flights.TYPICAL[L[0][1]]||'15:30')}`)}${three?t('hop',`${esc(cityOf(L[1][0]))} to ${esc(cityOf(L[1][1]))} leaves`,f.hop,'We assume 10:00 AM'):''}${t('off','Flight home leaves',f.off,'Not set')}</div><p>Room for plans: ${h1(X.plan.days[0].cap)} on landing day${X.plan.days.some(d=>d.type==='fly')?`, ${h1(X.plan.days.find(d=>d.type==='fly').cap)} on the day you fly inside Japan`:''} and ${h1(X.plan.days[N].cap)} on the last day.</p></details>
   ${e?`<details class="cass2"><summary>${ic('question')}How we got this price</summary><p>Fares for late May 2027 were only partly on sale, so this is an estimate from ${esc(e.label)}. We take half of a usual round trip to the first airport, half of one from the last, ${three?'and add the short flight inside Japan':'and nothing else'}.${touchesMay()?' May costs more, so we add about 20%.':''} A real multi-city ticket can cost less or more. Bags and seats may be extra.</p><p>Checked ${esc(FD.checked)}. Sources: ${FD.sources.map(x=>`<a href="${href(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(', ')}.</p></details>`:''}
   <a class="btn ghost" href="https://www.google.com/travel/flights" target="_blank" rel="noopener">${ic('plane')}Look up real fares</a><button class="btn ghost" data-foff>Remove flights</button>`:who}</div>`}
let whoOpen=false;
document.addEventListener('click',e=>{const b=e.target.closest('[data-part]');if(!b)return;const k=b.dataset.part,v=clamp(some(k)+ +b.dataset.d,1,S.adults,S.adults);whoOpen=true;S.part={...S.part,[k]:v>=S.adults?null:v,rooms:k==='oki'?null:S.part.rooms};S.sample=false;refresh(false);const x=$(`#plan [data-part="${k}"][data-d="${b.dataset.d}"]`);(x&&!x.disabled?x:x&&x.parentElement.querySelector('button:not(:disabled)'))?.focus({preventScroll:true})});
// The way the trip runs follows the airports: into Osaka and home from Tokyo means south to north.
function flyChange(f){const back=snap(),fo={...S.fly},out=S.outAirport,n=reshape(()=>{f();const via=S.fly.via,o=S.outAirport;if(flying()&&S.outAirport!=='OKA'){if(via==='KIX'&&(o==='HND'||o==='NRT'))S.order='south';else if(via==='HND'&&(o==='KIX'||o==='HIJ'))S.order='north'}});refresh(false);if(n)toast(lostMsg(n).trim(),'Undo',()=>{S.fly=fo;S.outAirport=out;back()})}
document.addEventListener('change',e=>{const d=e.target.dataset||{},v=e.target.value;
  if('fh'in d){if(v==='?'){refresh(false);askName('Which airport?','',n=>{n=n.toUpperCase();if(!/^[A-Z]{3}$/.test(n))return'Type the 3-letter airport code.';flyChange(()=>S.fly.home=n)},'Type its 3-letter code, like the one on your ticket.')}else flyChange(()=>S.fly.home=v)}
  else if('fv'in d)flyChange(()=>S.fly.via=v);else if('fo'in d)flyChange(()=>S.outAirport=v);
  else if('ff'in d){S.fly=Flights.clean({...S.fly,fare:v});refresh(false)}
  else if(d.ft){S.fly=Flights.clean({...S.fly,[d.ft]:v});useTrip();refresh(false)}});
document.addEventListener('click',e=>{if(e.target.closest('[data-foff]'))flyChange(()=>S.fly=Flights.clean());else if(e.target.closest('[data-flights]')){tuckOpen.add('fly');go('plan');const x=$('[data-tuck=fly]');if(x){x.scrollIntoView({block:'start'});scrollBy(0,-80)}}});

/* ---------- one day at a time ---------- */
let shownPk=6,pkCat='';
const DAY1=d=>d.type==='arrive'?(flying()?`You land about ${clock(S.fly.land||Flights.TYPICAL[flyLegs()[0][1]]||'15:30')}`:'You land this day'):d.type==='leave'?(d.base===E.end?`You fly home from ${portName()}`:`You travel to ${portName()} and fly home`):d.type==='fly'?`You fly to ${d.base==='Okinawa'?'Okinawa':cityOf(flying()?S.fly.via:'HND')}`:d.type==='train'?`Train from ${BN(d.from)} to ${BN(d.base)}`:'';
// What a place adds to the day's rides, not a separate trip there and back.
const dayYen=d=>{const a=onDay(d),c=cars(a),r=renting()?null:dayRide(d),l=townDay(d);return(r?(r.mid+r.toll)*c:0)+(l?l.fare*a+l.taxi*c:0)};
const addYen=(id,d)=>{const s=BY.get(id);if(s.region==='Okinawa'&&renting())return'';const y=Math.round((dayYen(withIt(id,d))-dayYen(d))/100)*100;return y>0?`${ic(s.region==='Okinawa'?'car':'train')}Adds ${yen(y)}`:`${ic('pin')}No extra fare`};
const pk=(s,d)=>{const L=lovedBy(s.id),x=adds(s.id,d);return`<li class="pk" style="--c:${CATS[s.cat][1]}"><button class="pkp" data-open="${s.id}" aria-label="${esc(s.name)}, details">${thumb(s)}</button><div class="pkt"><h3><button data-open="${s.id}" tabindex="-1">${esc(s.name)}</button></h3>${L?`<p class="pkl">${ic('heart')}${esc(L)}</p>`:''}<p class="pkb">${esc(s.blurb)}</p><p class="pkm"><span>${ic('clock')}${E.parent.has(s.id)?'Part of your ticket':`Takes ${h1(x)} with travel`}</span><span>${price(s)}</span>${E.parent.has(s.id)?'':`<span>${addYen(s.id,d)}</span>`}${d.base!==s.region?`<span>${d.from===s.region?'Before you leave':'Trip to'} ${esc(s.region)}</span>`:''}</p></div><button class="btn pkc" data-put="${s.id}" data-tour="choose" aria-label="Choose ${esc(s.name)}">Choose</button></li>`};
let sorting=false;
const legRow=l=>`<li class="lg">${ic(gic(l.kind))}<span>${l.at?'':`${l.text?esc(l.text):`To ${esc(l.to)}`} `}${legTime(l)}</span><b>${legFare(l)}</b></li>`;
// The day as you will travel it: a ride, a stop, a ride, a stop, and the way back.
function dayList(d){
  if(!d.ids.length)return d.cap&&!isFull(d)?'<p class="dim">Nothing here yet.</p>':'';const m=moves()[d.i],L=loopOf(m),x=aroundExtra(m),rows=[],best=bestOrder(d),mains=mainIds(d.ids),done=new Set();
  const stop=id=>{const s=BY.get(id),bad=wrongCity(d,s)?`This is in ${s.region}`:closedOn(s,d)?blockText(id,{...d,ids:[]}):'',kid=!mains.includes(id),i=mains.indexOf(id);done.add(id);
    return`<li class="st"><button class="itb" data-open="${id}"><span class="th">${thumb(s)}</span><span><b>${esc(s.name)}</b><small>${kid?'Part of your ticket':hrs(s.hours)}, ${price(s)}</small>${bad?`<small class="warn">${esc(bad)}</small>`:''}</span></button>${sorting?kid?'':`<button class="round" data-up="${id}" ${i?'':'disabled'} aria-label="${esc(s.name)} earlier">${ic('up')}</button><button class="round" data-down="${id}" ${i<mains.length-1?'':'disabled'} aria-label="${esc(s.name)} later">${ic('dn')}</button>`:`<button class="mini" data-put="${id}" aria-label="Change the day of ${esc(s.name)}">Move</button><button class="round" data-out="${id}" aria-label="Take out ${esc(s.name)}">${ic('x')}</button>`}</li>`};
  const kidsOf=id=>d.ids.filter(k=>E.parent.get(k)===id&&!mains.includes(k)),upTo=id=>{for(const k of d.ids){if(done.has(k)||!mains.includes(k))continue;if(k===id||id==null){rows.push(stop(k),...kidsOf(k).map(stop))}else if(d.ids.indexOf(k)<d.ids.indexOf(id))rows.push(stop(k),...kidsOf(k).map(stop))}};
  // A stop without its own ride is next door to the one before it.
  const lastAt=Math.max(-1,...L.map((l,i)=>l.at?i:-1));L.forEach((l,i)=>{if(l.at){const j=d.ids.indexOf(l.at);for(const k of mains)if(!done.has(k)&&d.ids.indexOf(k)<j)rows.push(stop(k),...kidsOf(k).map(stop))}else if(i>lastAt)upTo(null);rows.push(legRow(l));if(l.at)rows.push(stop(l.at),...kidsOf(l.at).map(stop))});upTo(null);
  return`<ol class="dits" data-loop>${rows.join('')}</ol>${x.length?`<ul class="lx">${x.map(([n,y])=>`<li><span>${esc(n)}</span><b>${y}</b></li>`).join('')}</ul>`:''}<p class="ltot"><span>Getting around, ${plural(onDay(d),'person','people')}</span><b>About ${yen(m.yen)}, ${mins(loopMins(L))}</b></p>
   <p class="lbt">${mains.length>1?`<button class="link" data-sort1>${sorting?'Done':'Change the order'}</button>`:''}${L.some(l=>l.path)?`<button class="link" data-playday="${d.i}">Play this day on the map</button>`:''}</p>${best?`<p class="lbest">A different order saves about ${h1(best.saves)}. <button class="mini" data-best>Use the quickest order</button></p>`:''}`}
function reorder(ids,msg){const back=snap(),d=X.plan.days[S.day],s=new Set(d.ids);S.seq=[...ids,...S.seq.filter(i=>!s.has(i))];refresh(false);toast(`${msg} Getting around is now about ${yen(moves()[S.day].yen)}.`,'Undo',back)}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s),d=X.plan.days[S.day];let b;
  if(b=q('[data-up],[data-down]')){const up='up'in b.dataset,id=+(b.dataset.up||b.dataset.down),m=mainIds(d.ids),i=m.indexOf(id),j=i+(up?-1:1);[m[i],m[j]]=[m[j],m[i]];reorder(m,'Order changed.');const x=$(`#day [data-${up?'up':'down'}="${id}"]`);(x&&!x.disabled?x:$(`#day [data-${up?'down':'up'}="${id}"]`))?.focus({preventScroll:true})}
  else if(q('[data-sort1]')){sorting=!sorting;drawDay();$('#day [data-sort1]')?.focus({preventScroll:true})}
  else if(q('[data-best]')){const x=bestOrder(d);if(x)reorder(x.ids,'Quickest order.')}
  else if(b=q('[data-playday]')){go('map');Map1.playDay(+b.dataset.playday)}});
function drawDay(){
  const el=$('#day'),d=X.plan.days[S.day],P=X.plan,all=options(d),full=isFull(d),left=room(d),cats=[...new Set(all.map(s=>s.cat))];if(pkCat&&pkCat!=='fav'&&!cats.includes(pkCat))pkCat='';const fav=all.filter(s=>lovers(s.id).length);if(pkCat==='fav'&&!fav.length)pkCat='';
  const list=!pkCat?all:pkCat==='fav'?fav:all.filter(s=>s.cat===pkCat),nx=nextOpen(S.day),filled=P.days.filter(x=>x.ids.length).length,line=DAY1(d);
  keep(el,()=>{el.innerHTML=`<div class="dtop"><div><h1>Fill one day at a time</h1><p>Choose an activity, pick its day, and repeat until the day is full.</p></div><button class="btn ghost" data-go2="nights" data-tour="nights">${ic('bed')}<span>${plural(X.k,'night')} Okinawa, ${N-X.k} mainland</span><b>Change</b></button></div>
  ${S.note?`<div class="note keepn"><p><b>We kept your earlier plan.</b> ${plural(S.note.n,'activity is','activities are')} on your days.${S.note.left?` ${S.note.left} more did not fit, and are still saved as favorites.`:''}</p><div><button class="btn" data-keep>Keep it</button><button class="btn ghost" data-empty>Start with empty days</button></div></div>`:''}
  ${P.left.length?`<section class="needs"><h2>${plural(P.left.length,'place needs','places need')} a new day</h2><ul>${P.left.map(id=>`<li><button class="link" data-open="${id}">${esc(BY.get(id).name)}</button><span>${daysFor(id).length?`<button class="mini" data-put="${id}">Pick a day</button>`:'<small>No day has room</small>'}<button class="mini" data-out="${id}" aria-label="Take out ${esc(BY.get(id).name)}">Take out</button></span></li>`).join('')}</ul></section>`:''}
  <ol class="days14" data-tour="days" aria-label="Your days">${P.days.map(x=>{const f=isFull(x),p=x.cap?Math.min(100,used(x)/x.cap*100):0,o=overOf(x)>0;return`<li><button data-day1="${x.i}" style="--c:${RC[x.base]}" class="${f?'full':''}${o?' over':''}" ${x.i===S.day?'aria-current="date"':''} aria-label="${dname(x.i)}, ${esc(x.base)}, ${o?'too full':!x.cap?'travel day':f&&x.ids.length?'full':x.ids.length?h1(room(x))+' left':'empty'}"><small>${wday.format(x.date)}</small><b>${x.date.getUTCDate()}</b><i><u style="width:${p}%"></u></i><em>${esc(x.base)}</em>${f&&x.ids.length&&!o?ic('check'):''}</button></li>`}).join('')}</ol>
  <div class="dcols"><section class="dnow" data-tour="room" style="--c:${RC[d.base]}"><p class="dno">Day ${d.i+1} of ${N+1}, ${esc(RNAME[d.base])}</p><h2>${wlong.format(d.date)}, ${mlong.format(d.date)}</h2>${line?`<p class="dln">${ic({arrive:'plane',leave:'plane',fly:'plane',train:'train'}[d.type])}${esc(line)}${d.type!=='train'?` <button class="link" data-flights>${flying()?'Flight times':'Add your flights'}</button>`:''}</p>`:''}
   ${d.cap?`<div class="load${overOf(d)?' over':''}"><i style="width:${Math.min(100,used(d)/d.cap*100)}%"></i></div>`:''}<p class="dleft" role="status">${overOf(d)?`<b class="warn">Too full by about ${h1(overOf(d))}.</b> Take something out or move it.`:!d.cap?'<b>A travel day.</b> There is no time for plans.':full?`<b>${d.ids.length?'This day is full.':'Nothing fits this day.'}</b>`:d.ids.length?`<b>About ${h1(left)} left</b> of ${h1(d.cap)}`:`<b>About ${h1(d.cap)} for plans</b>, with travel`}</p>
   ${dayList(d)}
   <div class="dnav"><button class="btn ghost" data-day1="${S.day-1}" ${S.day?'':'disabled'}>Day before</button>${S.day<N?`<button class="btn${full?' love':' ghost'}" data-day1="${S.day+1}">${full||d.ids.length?'Next day':'Leave it free, next day'}</button>`:`<button class="btn love" data-go2="plan">See the whole trip</button>`}</div></section>
  <section class="dpick">${full?`<div class="fullc"><h2>${!d.cap?'Nothing to plan here':d.ids.length?`${wlong.format(d.date)} is done`:'No plans fit today'}</h2><p>${overOf(d)?'Take something out first.':d.ids.length?'To add something else, take something out first.':'It is a short day with travel.'}</p>${nx?`<button class="btn love" data-day1="${nx.i}">Plan ${dname(nx.i)}</button>`:`<button class="btn love" data-go2="plan">See the whole trip</button>`}<p class="dim">${filled} of ${N+1} days have plans.</p></div>`
   :`<div class="pkh"><h2>What still fits</h2><label><span class="vh">Show</span><select id="pkCat"><option value="">Best for this day</option>${fav.length?`<option value="fav" ${pkCat==='fav'?'selected':''}>Favorites (${fav.length})</option>`:''}${cats.map(c=>`<option value="${c}" ${pkCat===c?'selected':''}>${CATS[c][0]}</option>`).join('')}</select></label></div>
   <ul class="pks">${list.slice(0,shownPk).map(s=>pk(s,d)).join('')}</ul><div class="pkf">${list.length>shownPk?`<button class="btn ghost" id="pkMore">Show ${Math.min(6,list.length-shownPk)} more</button>`:''}<button class="link" data-allday="${esc(d.base)}">Search all ideas</button></div>`}</section></div>
  <p class="dfoot"><button class="link" data-go2="plan">Whole trip, flights, hotels and cost</button></p>`});
  const c=$('.days14 [aria-current]'),o=$('.days14');if(c&&o.scrollWidth>o.clientWidth)o.scrollLeft=c.parentElement.offsetLeft-o.clientWidth/2+c.offsetWidth/2}
function toDay(i,view){sorting=false;S.day=clamp(i,0,N,0);shownPk=6;pkCat='';if(view||S.view!=='day')go('day');else{drawDay();save();const t=$('#day .dnow');if(t&&t.getBoundingClientRect().top<60||innerWidth<1024)scrollTo(0,Math.max(0,$('.days14').offsetTop-80))}}
// Which day? Only days with room can be chosen. The day you are on comes first.
function askDay(id){
  const s=BY.get(id),was=X.dayOf.get(id),ok=daysFor(id),cur=X.plan.days[S.day],f=S.view==='day'||S.view==='nights'?ok.find(d=>d.i===cur.i):null,rest=ok.filter(d=>d!==f),no=X.plan.days.filter(d=>!ok.includes(d)&&d!==was),here=no.filter(d=>block(id,d)==='full');
  const row=(d,big)=>{const a=room(d)-adds(id,d),flies=X.plan.days[d.i+1]&&['fly','leave'].includes(X.plan.days[d.i+1].type)&&d.base==='Okinawa'&&boaty(s);return`<li><button class="dch${big?' now':''}" data-pday="${d.i}" style="--c:${RC[d.base]}"><span class="dcd"><small>${wday.format(d.date)}</small><b>${d.date.getUTCDate()}</b></span><span><b>${big?'This day, ':''}${dname(d.i)}</b><small>${esc(d.base)}${d.base!==s.region?`, ${d.from===s.region?'before you leave':'trip to'} ${esc(s.region)}`:''}. ${d.ids.length?`${h1(room(d))} left now`:'Empty'}, ${a<.3?'full after this':h1(Math.max(0,a))+' after this'}</small>${flies?'<small class="warn">You fly the next day. Boats can be cancelled, and you must not dive the day before a flight.</small>':''}${E.closed(s,d.date)==='warn'?`<small class="warn">Many shops shut on ${wlong.format(d.date)}s</small>`:''}</span></button></li>`};
  const m=modal(was?`Move ${s.name}`:`Which day for ${s.name}?`,`${ok.length?`<ul class="dchs">${f?row(f,1):''}${rest.map(d=>row(d)).join('')}</ul>`:`<p><b>${was?'No other day has room for this.':'No day has room for this.'}</b> ${here.length?`Take something out of ${andList(here.slice(0,4).map(d=>dname(d.i)))} first.`:Logic.isMain(s.region)||X.k===0?X.plan.nights.includes(s.region)?'It is closed on the days you are there.':`You have no nights near ${esc(RNAME[s.region])}. You can change your nights.`:'It is not open on your days there.'}</p>${here.length?'':'<button class="btn ghost" data-go2="nights">Change my nights</button>'}`}
   ${was?`<button class="btn ghost" data-out="${id}">${ic('x')}Take it off ${dname(was.i)}</button>`:''}
   ${no.length&&ok.length?`<details class="cass2"><summary>${ic('question')}Why not the other days?</summary><ul class="cr">${no.map(d=>`<li><b>${dname(d.i)}:</b> ${esc(blockText(id,d))}</li>`).join('')}</ul></details>`:''}`,'small dask');
  m.dataset.id=id;m.querySelector('.dch')?.focus({preventScroll:true})}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-put]'))askDay(+b.dataset.put);
  else if(b=q('[data-pday]')){const id=+$('#modal').dataset.id;$('#modal').close();if($('#detail').open)$('#detail').close();shownPk=6;if(addTo(id,+b.dataset.pday)&&S.view==='day')$('#day [data-put]:not(.mini)')?.focus({preventScroll:true})}
  else if(b=q('[data-out]')){if($('#modal').open)$('#modal').close();takeOut(+b.dataset.out)}
  else if(b=q('[data-day1]')){if(!b.disabled)toDay(+b.dataset.day1)}
  else if(b=q('[data-fill]'))toDay(+b.dataset.fill,1);
  else if(q('#pkMore')){shownPk+=6;drawDay()}
  else if(b=q('[data-allday]')){F.region=b.dataset.allday;F.fits=true;drawFilters();go('discover')}
  else if(q('[data-keep]')){S.note=null;refresh(false)}
  else if(q('[data-empty]'))emptyAll();
  else if(q('[data-deck]'))openDeck()});
document.addEventListener('change',e=>{if(e.target.id==='pkCat'){pkCat=e.target.value;shownPk=6;drawDay();$('#pkCat')?.focus()}});

$('#plan').addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(q('#rebuild'))emptyAll();
  else if(q('#playTrip')){go('map');Map1.play()}
  else if(q('#print'))window.print();else if(q('#csv'))csv();
  else if(b=q('[data-order]')){const back=snap(),o=b.dataset.order,n=reshape(()=>S.order=o);refresh();if(n)toast(lostMsg(n).trim(),'Undo',back)}
  else if(b=q('[data-add]'))addTo(+b.dataset.add,+b.dataset.to,'quiet')});
$('#plan').addEventListener('change',e=>{const t=e.target;if(t.dataset.move)moveTo(+t.dataset.move,+t.value);if(t.dataset.hot){S.hotel[t.dataset.hot]=clamp(t.value,0,999999,30000);const o=$('.hot').open;refresh();$('.hot').open=o}if(t.id==='rate'){S.rate=clamp(t.value,50,400,150);refresh()}});
{ // drag between days, works with mouse and touch
  let g=null;
  const zone=(x,y)=>{const e=document.elementFromPoint(x,y);const z=e&&e.closest('.day,.left');return z&&{el:z,day:z.classList.contains('left')?-1:+z.dataset.day}};
  const stop=()=>{if(!g)return;g.ghost?.remove();g.el.classList.remove('lift');$$('.over2').forEach(x=>x.classList.remove('over2'));cancelAnimationFrame(g.raf);document.body.classList.remove('dragging');g=null};
  $('#plan').addEventListener('pointerdown',e=>{const el=e.target.closest('.it');if(!el||e.button||e.target.closest('select'))return;if(e.pointerType!=='mouse'&&!e.target.closest('.grip'))return;g={el,id:+el.dataset.it,x:e.clientX,y:e.clientY,pid:e.pointerId}});
  addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.pid)return;g.cx=e.clientX;g.cy=e.clientY;
    if(!g.ghost){if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<6)return;const r=g.el.getBoundingClientRect();g.dx=g.x-r.left;g.dy=g.y-r.top;g.ghost=g.el.cloneNode(true);g.ghost.classList.add('dragghost');g.ghost.style.width=r.width+'px';document.body.append(g.ghost);g.el.classList.add('lift');document.body.classList.add('dragging');
      const tick=()=>{if(!g)return;const h=innerHeight,v=g.cy<110?-(110-g.cy)/7:g.cy>h-110?(g.cy-h+110)/7:0;if(v)scrollBy(0,v);const z=zone(g.cx,g.cy);$$('.over2').forEach(x=>x!==z?.el&&x.classList.remove('over2'));z?.el.classList.add('over2');g.raf=requestAnimationFrame(tick)};tick()}
    e.preventDefault();g.ghost.style.transform=`translate(${e.clientX-g.dx}px,${e.clientY-g.dy}px) rotate(1.5deg)`},{passive:false});
  addEventListener('pointerup',e=>{if(!g||e.pointerId!==g.pid)return;if(!g.ghost)return stop();const z=zone(e.clientX,e.clientY),id=g.id,from=X.plan.days.find(d=>d.ids.includes(id))?.i??-1;stop();
    addEventListener('click',ev=>{ev.stopPropagation();ev.preventDefault()},{capture:true,once:true});setTimeout(()=>dispatchEvent(new Event('click')),0);if(z&&z.day!==from&&z.day>=0)moveTo(id,z.day)});
  addEventListener('pointercancel',stop);addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
}

function csv(){const q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'},rows=[['Date','Staying in','Activity','Region','Area','Hours','Price per adult (JPY)',`Total for ${uneven()?'the group':people()} (JPY)`,'Total (USD)','Map','Info','Getting there, one way (JPY estimate)','Getting around that day, everyone (JPY estimate)']],mv=moves();
  const add=(d,id,i)=>{const s=BY.get(id),x=ride(id),g=rail(id);rows.push([d?Logic.iso(d.date):'No day yet',d?d.base:'',s.name,s.region,s.area,s.hours,s.feeUnknown?'Not confirmed':s.fee,s.feeUnknown?'':total(s),s.feeUnknown?'':Math.round(total(s)/S.rate),'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.query),s.source,x?drv(s.id)?`${drv(s.id).yen} fuel and toll`:`${x.mid} per car`:g?`${g.fare} per adult`:'',d&&!i?mv[d.i].yen||'':''])};
  for(const d of X.plan.days){if(!d.ids.length)rows.push([Logic.iso(d.date),d.base,'Free','','','','','','','','','',mv[d.i].yen||'']);d.ids.forEach((id,i)=>add(d,id,i))}X.plan.left.forEach(id=>add(null,id));
  download('Japan day plan.csv','\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n'),'text/csv');toast('Saved. Look in your Downloads folder.')}
addEventListener('beforeprint',()=>drawPlan());

/* ---------- votes ---------- */
const webHome=()=>/^https?:$/.test(location.protocol)?location.href.split('#')[0]:'';
function drawFamily(){
  const all=STOPS.map(s=>({s,...score(s.id)})).filter(x=>x.l||x.t>0),rank=all.filter(x=>x.t>0).sort((a,b)=>b.t-a.t||b.l-a.l||a.s.id-b.s.id).slice(0,15);
  const voted=S.people.filter(p=>Object.keys(p.votes).length);
  const agree=voted.length>1?all.filter(x=>voted.every(p=>'lm'.includes(p.votes[x.s.id]||'-'))&&x.l).sort((a,b)=>b.t-a.t).slice(0,10):[],split=voted.length>1?STOPS.filter(s=>voted.some(p=>p.votes[s.id]==='l')&&voted.some(p=>p.votes[s.id]==='s')).slice(0,8):[];
  const mark=id=>S.people.map(p=>{const v=p.votes[id];return v?`<span class="vv ${v}" title="${esc(p.name)}: ${{l:'love',m:'maybe',s:'skip'}[v]}">${ic({l:'heart',m:'question',s:'x'}[v])}${esc(p.name)}</span>`:''}).join('');
  const row=s=>`<li><button data-open="${s.id}"><span class="th">${thumb(s)}</span><span><b>${esc(s.name)}</b><small>${esc(s.region)}, ${hrs(s.hours)}, ${price(s)}</small><span class="vvs">${mark(s.id)}</span></span></button></li>`;
  keep($('#family'),()=>{$('#family').innerHTML=`<div class="phead"><div><h2>Votes</h2><p>Everyone hearts what they love. Favorites come first when you fill a day, and nobody’s votes fill a day on their own.</p></div><div class="pact"><button class="btn love" data-deck>${ic('cards')}Vote on places</button></div></div>
  <ul class="ppl" data-tour="votes">${S.people.map(p=>{const c={l:0,m:0,s:0};for(const k in p.votes)c[p.votes[k]]++;return`<li class="${p.id===S.me?'me':''}"><button class="who" data-me="${p.id}" aria-pressed="${p.id===S.me}"><span class="av">${esc(initial(p.name))}</span><span><b>${esc(p.name)}</b><small>${plural(c.l,'love')}, ${c.m} maybe, ${plural(c.s,'skip')}</small></span></button><span class="pbt"><button class="round" data-ren="${p.id}" aria-label="Rename ${esc(p.name)}">${ic('edit')}</button>${S.people.length>1?`<button class="round" data-del="${p.id}" aria-label="Remove ${esc(p.name)}">${ic('x')}</button>`:''}</span></li>`}).join('')}
  ${S.people.length<12?`<li class="add"><button id="addP">${ic('plus')}<span>Add a person</span></button></li>`:''}</ul>
  <section class="share"><div><h3>Voting on different phones?</h3><p>Each person votes on their own phone, then sends their votes. Open the link you get, or paste the code here, and they join yours.</p></div><div class="sbtn"><button class="btn" id="sendV" data-tour="share">${ic('up')}Send my votes</button><button class="btn ghost" id="pasteP">${ic('paste')}Paste votes</button><button class="btn ghost" id="saveB">${ic('down')}Save backup</button><label class="btn ghost">${ic('up')}Load backup<input type="file" id="loadB" accept=".json,application/json" class="vh"></label></div></section>
  <div class="two"><section><h3>Group favorites</h3>${rank.length?`<ol class="rows rank">${rank.map(x=>row(x.s)).join('')}</ol>`:`<div class="empty"><p>No votes yet. Vote on a few places to start.</p><button class="btn love" id="deck2">${ic('cards')}Vote on places</button></div>`}</section>
  <section><h3>You all agree</h3>${agree.length?`<ul class="rows">${agree.map(x=>row(x.s)).join('')}</ul>`:`<p class="dim">${voted.length<2?'Shows up once two people have voted.':'Nothing yet that everyone likes. Keep voting.'}</p>`}${split.length?`<h3>Talk about these</h3><p class="dim">Someone loves it and someone would skip it.</p><ul class="rows">${split.map(row).join('')}</ul>`:''}</section></div>`});
}
const nameTaken=(n,not)=>S.people.some(p=>p.id!==not&&p.name.toLowerCase()===n.toLowerCase());
function askName(title,val,ok,hint=''){const m=modal(title,`<form>${hint?`<p>${esc(hint)}</p>`:''}<label>Name<input id="nm" maxlength="24" autocomplete="off" value="${esc(val)}" required></label><p class="warn" id="nmE" role="alert"></p><button class="btn">Save</button></form>`,'small');const i=$('#nm');i.focus();i.select();m.querySelector('form').onsubmit=e=>{e.preventDefault();const n=i.value.trim();const r=n?ok(n):'Type a name first.';if(r)$('#nmE').textContent=r;else m.close()}}

$('#family').addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-me]')){S.me=b.dataset.me;refresh();toast(`${me().name==='Me'?'You are':me().name+' is'} choosing now`)}
  else if(b=q('[data-ren]')){const p=S.people.find(x=>x.id===b.dataset.ren);askName('Rename',p.name,n=>{if(nameTaken(n,p.id))return'Someone already has that name.';p.name=n;refresh()})}
  else if(b=q('[data-del]')){const i=S.people.findIndex(x=>x.id===b.dataset.del),p=S.people[i],was=S.me;if(S.costs.some(c=>c.by===p.id||c.for.includes(p.id)))return toast(`${p.name} is part of a shared cost. Change that on the Costs page first.`);S.people.splice(i,1);if(S.me===p.id)S.me=S.people[0].id;refresh();toast(`${p.name} removed`,'Undo',()=>{S.people.splice(i,0,p);S.me=was;refresh()})}
  else if(q('#addP'))askName('Add a person',`Person ${S.people.length+1}`,n=>{if(nameTaken(n))return'Someone already has that name.';const p={id:uid(),name:n,votes:{}};S.people.push(p);S.me=p.id;S.sample=false;const more=S.people.length>S.adults;if(more)setAdults(S.people.length);else refresh();toast(`${n} is choosing now${more?`. Prices are for ${S.adults} travelers`:''}`)});
  else if(q('#sendV'))sendVotes();else if(q('#pasteP'))pastePicks();else if(q('#deck2'))openDeck();
  else if(q('#saveB')){download('Japan trip backup.json',JSON.stringify(ST,null,1),'application/json');toast('Backup saved. It holds all your trips. Look in your Downloads folder.')}});
$('#family').addEventListener('change',async e=>{if(e.target.id!=='loadB'||!e.target.files[0])return;let o=null,t='';try{t=await e.target.files[0].text();const j=JSON.parse(t);o=cleanStore(j);if(!o){const one=clean(j);if(one)o={v:2,cur:one.id,trips:[one,...ST.trips.filter(x=>x.id!==one.id&&!x.sample)]}}}catch(x){}
  e.target.value='';if(!o){const su=Logic.readSetup(t);if(su&&/^\s*\{/.test(t))return askSetup(su);return toast('That file is not a trip backup. Nothing was changed.')}const old=ST;ST=o;switchTo(ST.cur,'family');toast('Backup loaded','Undo',()=>{ST=old;switchTo(ST.cur,'family')})});

/* ---------- split costs ---------- */
const nameOf=id=>(S.people.find(p=>p.id===id)||{name:'Someone'}).name,pids=()=>S.people.map(p=>p.id);
const both=y=>`${yen(y)} <small>${usd(y)}</small>`;
// Every paid car ride in the plan, one row each. The same legs as the day's loop.
function planRides(){
  const out=[],seen={};for(const m of moves()){const day=Logic.iso(m.d.date),add=(from,to,y)=>{if(y<=0)return;let key=`${day} ${from} > ${to}`;seen[key]=(seen[key]||0)+1;if(seen[key]>1)key+=' '+seen[key];out.push({key,i:m.d.i,from,to,yen:y})};
    if(m.uberYen&&m.car)for(const l of m.car.legs)add(l.from,l.to,Math.round((l.mid+l.toll)*cars(onDay(m.d))));
    if(m.taxiYen)for(const l of m.local.legs)add(l.from,l.to,Math.round((l.taxi||0)*cars(onDay(m.d))))}
  return out}
// Name, yen and how many people it is for.
function planCosts(){const mv=moves(),t=k=>mv.reduce((a,m)=>a+m[k],0),n=S.adults,o=people('Okinawa'),act=f=>X.picks.map(p=>BY.get(p.id)).filter(f).reduce((a,s)=>a+total(s),0),rent=renting()&&X.car.of?t('carYen')-t('uberYen')+X.car.once:0,inn=X.k*bed('Okinawa')*roomsAt('Okinawa'),u=uneven();
  return[['Flights',longYen(),flyers()],...(hopYen()?[[hopName(),hopYen(),joiners()]]:[]),...(u?[['Okinawa hotel',inn,o],['Mainland hotels',hotelYen()-inn,n],['Okinawa activities',act(s=>s.region==='Okinawa'),o],['Mainland activities',act(s=>s.region!=='Okinawa'),n]]:[['Hotels',hotelYen(),n],['Activities',act(()=>true),n]]),['Trains and flights',t('moveYen')+t('outYen')+t('localYen'),n],['Rental car',rent,o]].map(([k,y,c])=>[k,Math.round(y),c]).filter(x=>x[1]>0)}
function splitNow(){const ids=pids(),bal=Split.balances(S.costs,ids,S.rate),done=new Set(S.costs.map(c=>c.ride).filter(Boolean)),rides=planRides().filter(r=>!done.has(r.key)),as=Split.assign(rides,ids,S.ridePay,S.rideAll?bal.net:undefined);
  const net=Object.fromEntries(ids.map(i=>[i,as.net[i]+(S.rideAll?bal.net[i]:0)]));return{ids,bal,rides,as,ridePays:Split.settle(net),pays:Split.settle(bal.net)}}
const payList=l=>`<ul class="pays">${l.map(p=>`<li><span><b>${esc(nameOf(p.from))}</b> pays <b>${esc(nameOf(p.to))}</b></span><strong>${both(p.yen)}</strong></li>`).join('')}</ul>`;
function drawSplit(){
  const el=$('#split');if(S.people.length<2){el.innerHTML=`<div class="phead" data-tour="costs"><div><h2>Split costs</h2><p>See who paid, who owes whom and who should pay for which ride.</p></div></div><div class="empty"><p>Add the other people on your trip first. Costs are split between everyone on the Votes page.</p><button class="btn love" data-sadd>${ic('plus')}Add a person</button></div>`;return}
  const Z=splitNow(),n=Z.ids.length,B=Z.bal,plan=planCosts(),opts=S.people.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
  const person=p=>{const y=B.net[p.id];return`<li><span class="av">${esc(initial(p.name))}</span><div><b>${esc(p.name)}</b><small>Paid ${yen(B.paid[p.id])}, share ${yen(B.owes[p.id])}</small><strong class="${y>0?'up':y<0?'down':''}">${y>0?'Gets back '+yen(y):y<0?'Owes '+yen(-y):'Even'}</strong></div></li>`};
  const cost=c=>{const y=Split.yen(c,S.rate),s=Math.round(y/c.for.length);return`<li><div><b>${esc(c.what)}</b><small>${esc(nameOf(c.by))} paid. ${c.for.length===n?'Split between everyone':'Split between '+c.for.map(i=>esc(nameOf(i))).join(', ')}, ${yen(s)} each</small></div><strong>${both(y)}</strong><span class="pbt"><button class="round" data-cedit="${c.id}" aria-label="Edit ${esc(c.what)}">${ic('edit')}</button><button class="round" data-cdel="${c.id}" aria-label="Remove ${esc(c.what)}">${ic('x')}</button></span></li>`};
  const ride1=r=>{const hand=S.ridePay[r.key],who=Z.as.of[r.key],label=`${r.from} to ${r.to}, ${dname(r.i)}`;return`<li><div><b>${esc(r.from)} to ${esc(r.to)}</b><small>${dname(r.i)}, about ${yen(r.yen)}</small></div><label><span class="vh">Who pays for ${esc(label)}</span><select data-rp="${esc(r.key)}"><option value="">${hand?'Choose for us':esc(nameOf(who))+' (suggested)'}</option>${S.people.map(p=>`<option value="${p.id}" ${hand===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label><button class="mini" data-rdone="${esc(r.key)}" aria-label="Add the real price of ${esc(label)}">${ic('check')}Paid</button></li>`};
  keep(el,()=>{el.innerHTML=`<div class="phead" data-tour="costs"><div><h2>Split costs</h2><p>Add what someone paid. It is shared equally between ${n===2?'the two of you, 50/50':`all ${n} of you`}, unless you untick someone.</p></div><div class="pact"><button class="btn love" id="addC">${ic('plus')}Add a cost</button>${S.costs.length||Z.rides.length?`<button class="btn ghost" id="copyC">${ic('copy')}Copy summary</button>`:''}</div></div>
  <ul class="bal">${S.people.map(person).join('')}</ul>
  <div class="two sp"><section><h3>Who owes whom</h3>${Z.pays.length?payList(Z.pays):`<p class="dim">${S.costs.length?'You are all even.':'Nothing paid yet. Add a hotel or another cost when someone buys it.'}</p>`}
  <h3>What was paid${S.costs.length?`, ${yen(B.total)}`:''}</h3>${S.costs.length?`<ul class="clist">${S.costs.map(cost).join('')}</ul>`:''}
  ${plan.length?`<h4>From your plan, estimates</h4><ul class="clist est">${plan.map(([w,y,k])=>`<li><div><b>${esc(w)}</b><small>About ${yen(y)}, ${k<S.adults?`for ${plural(k,'person','people')}, ${yen(y/k)} each. Untick the others when you add it`:`${yen(y/n)} each`}</small></div><button class="mini" data-cadd="${esc(w)}" data-y="${y}" aria-label="Add ${esc(w)} as paid">${ic('plus')}Add</button></li>`).join('')}</ul>`:''}
  ${S.adults!==n?`<p class="dim">Your plan prices are for ${plural(S.adults,'traveller')}, but ${n} people share costs here. Change people on the Votes page if that is wrong.</p><button class="mini" data-setad="${n}">${ic('people')}Make prices for ${n}</button>`:''}</section>
  <section><h3>Who pays for which ride</h3>${Z.rides.length?`<p class="dim">Rides in your plan come to about ${yen(Z.as.total)}, so a fair share is ${yen(Z.as.total/n)} each.${uneven()?` Only ${people('Okinawa')} of you are in Okinawa, so choose who pays for the rides there.`:''}</p>
  <div class="seg" role="group" aria-label="How to share the rides"><button data-rall="0" aria-pressed="${!S.rideAll}">Split rides evenly</button><button data-rall="1" aria-pressed="${S.rideAll}">Use rides to pay back</button></div>
  <p class="dim">${S.rideAll?'People who already paid more for other things get fewer rides.':'Looks at the rides alone.'}</p>
  <ul class="rtot">${S.people.map(p=>`<li><b>${esc(p.name)}</b><span>${plural(Z.rides.filter(r=>Z.as.of[r.key]===p.id).length,'ride')}, ${yen(Z.as.pay[p.id])}</span></li>`).join('')}</ul>
  <h4>${S.rideAll?'Left to settle after the rides and everything paid':'Left to settle after the rides'}</h4>${Z.ridePays.length?payList(Z.ridePays):'<p class="dim">Nothing. It comes out even.</p>'}
  <ul class="clist rides">${Z.rides.map(ride1).join('')}</ul><p class="dim">Prices are estimates. Tap Paid after a ride to add the real price.</p>`:`<p class="dim">${renting()?'You chose a rental car, so there are no Uber rides to share. Add the rental car as a cost.':S.costs.some(c=>c.ride)?'Every ride in your plan is paid.':'Heart some places first. The Uber rides in your plan show up here.'}</p>`}</section></div>
  <p class="dim">Costs stay in this browser and are not in setup or votes links. One person can keep the list and send the summary.</p>`});
}
function costForm(c,done){
  const isNew=!c.id,m=modal(isNew?'Add a cost':'Change cost',`<form id="cf"><label>What was it for?<input name="what" maxlength="60" autocomplete="off" required value="${esc(c.what||'')}" placeholder="Hotel in Kyoto"></label>
  <div class="f2"><label>Amount<input name="amt" type="number" inputmode="decimal" min="0" step="any" required value="${c.amt||''}"></label><label>Currency<select name="cur"><option value="y">Yen ¥</option><option value="d" ${c.cur==='d'?'selected':''}>US dollars $</option></select></label></div>
  <label>Who paid?<select name="by">${S.people.map(p=>`<option value="${p.id}" ${p.id===(c.by||S.me)?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
  <fieldset><legend>Split between</legend>${S.people.map(p=>`<label class="tick"><input type="checkbox" name="for" value="${p.id}" ${!c.for||c.for.includes(p.id)?'checked':''}>${esc(p.name)}</label>`).join('')}</fieldset>
  <p id="cE" role="status"></p><button class="btn love">Save</button></form>`,'small'),f=$('#cf'),E1=$('#cE');
  const read=()=>({what:f.what.value.trim(),amt:+f.amt.value,cur:f.cur.value,by:f.by.value,for:$$('[name=for]:checked',f).map(x=>x.value)});
  const show=()=>{const v=read();E1.className='';E1.textContent=v.amt>0&&v.for.length?`${yen(Split.yen(v,S.rate)/v.for.length)} (${usd(Split.yen(v,S.rate)/v.for.length)}) each`:''};
  f.oninput=show;show();f.what.focus();
  f.onsubmit=e=>{e.preventDefault();const v=read(),bad=!v.what?'Type what it was for.':!(v.amt>0&&v.amt<=99999999)||!(Split.yen(v,S.rate)>0)?'Type the amount that was paid.':!v.for.length?'Tick at least one person.':'';if(bad){E1.className='warn';E1.textContent=bad;return}
    const k={...c,...v,id:c.id||uid()},i=S.costs.findIndex(x=>x.id===k.id);i<0?S.costs.push(k):S.costs[i]=k;Object.assign(S,Split.clean(S,pids()));S.sample=false;m.close();refresh(false);toast(isNew?'Cost added':'Cost changed')}}
function splitText(){const Z=splitNow(),flat=y=>`${yen(y)} (${usd(y)})`,pay=l=>l.length?l.map(p=>`${nameOf(p.from)} pays ${nameOf(p.to)} ${flat(p.yen)}`):['All even'];
  return[S.title,...(S.costs.length?['','Paid so far',...S.costs.map(c=>`${c.what}: ${nameOf(c.by)} paid ${flat(Split.yen(c,S.rate))}, split between ${c.for.map(nameOf).join(', ')}`),'','Who owes whom',...pay(Z.pays)]:[]),
    ...(Z.rides.length?['','Who pays for which ride (estimates)',...Z.rides.map(r=>`${dname(r.i)}, ${r.from} to ${r.to}: ${nameOf(Z.as.of[r.key])}, about ${yen(r.yen)}`),'',S.rideAll?'Left to settle after the rides and everything paid':'Left to settle after the rides',...pay(Z.ridePays)]:[])].join('\n')}
$('#split').addEventListener('click',async e=>{const q=s=>e.target.closest(s);let b;
  if(q('[data-sadd]')){go('family');$('#addP')?.click()}
  else if(q('#addC'))costForm({});
  else if(b=q('[data-cadd]'))costForm({what:b.dataset.cadd,amt:+b.dataset.y});
  else if(b=q('[data-cedit]'))costForm(S.costs.find(c=>c.id===b.dataset.cedit));
  else if(b=q('[data-cdel]')){const i=S.costs.findIndex(c=>c.id===b.dataset.cdel),t=S,c=S.costs[i];S.costs.splice(i,1);refresh(false);toast(`${c.what} removed`,'Undo',()=>{t.costs.splice(i,0,c);refresh(false)})}
  else if(b=q('[data-rall]')){S.rideAll=b.dataset.rall==='1';refresh(false)}
  else if(b=q('[data-rdone]')){const Z=splitNow(),r=Z.rides.find(r=>r.key===b.dataset.rdone);if(r)costForm({what:`Ride, ${r.from} to ${r.to}`.slice(0,60),amt:r.yen,by:Z.as.of[r.key],ride:r.key})}
  else if(q('#copyC')){const t=splitText();if(await copyText(t))toast('Summary copied. It has names and amounts in it.');else{modal('Your summary',`<p>Copy this text. It has names and amounts in it.</p><textarea readonly rows="12" id="stx" aria-label="Summary">${esc(t)}</textarea>`,'small');$('#stx').select()}}});
$('#split').addEventListener('change',e=>{const k=e.target.dataset.rp;if(!k)return;if(e.target.value)S.ridePay[k]=e.target.value;else delete S.ridePay[k];refresh(false)});

/* send and receive votes without a server */
function votesText(){const p=me(),code=Logic.encode(p.name,p.votes),web=webHome();return{code,url:web?web+'#votes='+code:'',code_text:`${p.name==='Me'?'My':p.name+"'s"} Japan votes. Paste this whole message into the planner: ${code}`}}
function sendVotes(){
  const p=me();if(!Object.keys(p.votes).length)return toast('Vote on a few places first, then send.');
  if(p.name==='Me')return askName('What is your name?','',n=>{if(nameTaken(n,p.id))return'Someone already has that name.';p.name=n;refresh();setTimeout(sendVotes,60)},'So the others know whose votes these are.');
  const v=votesText(),what=`${p.name}'s votes for our Japan trip`;
  const show=async()=>{const text=v.url?`${what}: ${v.url}`:v.code_text,ok=await copyText(text);
    modal(ok?'Copied, ready to send':'Send your votes',`<p>${ok?'Paste it into a text message.':'Select the text, copy it and send it.'} ${v.url?'When they open the link, your votes join theirs.':'They paste it on their Votes page. To send a link instead, use the planner from its web address.'}</p><textarea id="${v.url?'vlink':'code'}" readonly rows="4" aria-label="Your votes to send">${esc(text)}</textarea>${v.url?`<details><summary>Send a code instead</summary><textarea id="code" readonly rows="4" aria-label="Your votes code">${esc(v.code_text)}</textarea></details>`:''}<div class="sbtn"><button class="btn ghost" data-close>Done</button></div>`,'small');
    if(!ok){const t=$('#modal textarea');t.focus();t.select()}};
  if(navigator.share)navigator.share(v.url?{title:what,text:what,url:v.url}:{title:what,text:v.code_text}).then(()=>toast('Votes sent'),e=>{if(!e||e.name!=='AbortError')show()});else show();
}
function addVotes(name,votes,tripId){const t=ST.trips.find(x=>x.id===tripId)||S,old=JSON.stringify(ST),p=t.people.find(x=>x.name.toLowerCase()===name.toLowerCase());
  if(!p&&t.people.length>=12)return'There is room for 12 people. Remove someone first.';
  if(p)p.votes=votes;else{t.people.push({id:uid(),name,votes});t.adults=Math.max(t.adults,t.people.length)}
  t.sample=false;t.id===S.id?setAdults(t.adults):switchTo(t.id);toast(`${name}'s votes are in`,'Undo',()=>{ST=cleanStore(JSON.parse(old));switchTo(ST.cur)});return''}
const known=v=>{const r={};for(const k in v){const id=ALIAS[k]||+k;if(BY.has(id))r[id]=v[k]}return r};
function askVotes(got){
  const votes=known(got.votes),n=Object.values(votes).filter(v=>v==='l').length,name=got.name&&got.name!=='Me'?got.name:'',mine=ST.trips.length>1;
  const m=modal(name?`${name}'s votes`:'Someone sent you votes',`<form id="vf"><p><b>${plural(Object.keys(votes).length,'vote')}, ${n} loved.</b> Add them to your trip? You can undo this.</p>${name?'':'<label>Whose votes are these?<input id="pw" maxlength="24" required placeholder="Their name"></label>'}${mine?`<label>Add to<select id="vt">${ST.trips.map(t=>`<option value="${t.id}" ${t.id===S.id?'selected':''}>${esc(t.title)}</option>`).join('')}</select></label>`:''}<p class="warn" id="pe" role="alert"></p><p class="dim">If the name is already here, their old votes are replaced.</p><div class="sbtn"><button class="btn love" id="pgo">Add these votes</button><button type="button" class="btn ghost" data-close>Not now</button></div></form>`,'small');
  $('#vf').onsubmit=e=>{e.preventDefault();const w=name||$('#pw').value.trim();if(!w){$('#pe').textContent='Type a name first.';return}m.close();const r=addVotes(w,votes,$('#vt')?.value);if(r)toast(r);else go('family')}}
function pastePicks(){
  const m=modal('Paste votes',`<form id="pf"><label>Paste the whole message you were sent<textarea id="pc" rows="5" autocomplete="off" spellcheck="false"></textarea></label><p class="warn" id="pe" role="alert"></p><div id="pn"></div><button class="btn" id="pgo">Read votes</button></form>`,'small');$('#pc').focus();let got=null;
  $('#pc').oninput=()=>{got=null;$('#pn').innerHTML='';$('#pe').textContent='';$('#pgo').textContent='Read votes'};
  $('#pf').onsubmit=e=>{e.preventDefault();
    if(!got){const r=Logic.decode($('#pc').value);if(r.error){$('#pe').textContent=r.error==='none'?'I could not find a votes code in there. It starts with JAPAN1.':'Part of that code is missing or changed. Ask them to copy and send it again.';return}
      got=r;got.votes=known(got.votes);$('#pe').textContent='';const n=Object.values(got.votes).filter(v=>v==='l').length,generic=!got.name||got.name==='Me';
      $('#pn').innerHTML=`<p><b>Found ${plural(Object.keys(got.votes).length,'vote')}, ${n} loved.</b></p><label>Whose votes are these?<input id="pw" maxlength="24" required value="${generic?'':esc(got.name)}" placeholder="Their name"></label><p class="dim">If the name is already here, their old votes are replaced.</p>`;$('#pgo').textContent='Add these votes';$('#pw').focus();return}
    const n=$('#pw').value.trim();if(!n){$('#pe').textContent='Type a name first.';return}m.close();const r=addVotes(n,got.votes);if(r)toast(r)};
}

/* ---------- trips and setup ---------- */
const setupOf=t=>({v:1,title:t.title,start:t.start,nights:t.nights,outAirport:t.outAirport,adults:t.adults,voters:t.people.map(p=>p.name),...(t.fly.home?{fly:t.fly}:{}),...(t.part.fly||t.part.oki?{part:t.part}:{}),...(!t.free&&HS.area(t.stay)?{stay:HS.pack(t.stay,t.hotel.Okinawa,t.rooms)}:{}),base:!t.free&&HS.area(t.stay)?null:t.free||t.base.town!=='naha'?{label:t.base.label,lat:t.base.lat,lng:t.base.lng,free:t.free}:null});
const baseFrom=b=>{const t=TOWNS0.find(t=>t.name===b.label&&Math.abs(t.at[0]-b.lat)<1e-3&&Math.abs(t.at[1]-b.lng)<1e-3);return t?townBase(t.key):{label:b.label,lat:b.lat,lng:b.lng}};
function switchTo(id,view){S=ST.trips.find(t=>t.id===id)||ST.trips[0];ST.cur=S.id;useTrip();upgrade();if(S.moved){const m=S.moved;delete S.moved;derive();reshape(()=>{},{pins:S.pins,base:m.base})}derive();drawTrip();shown=null;drawFilters();drawGrid();refresh(false);Map1.home();if(view||S.view!==document.body.dataset.view)go(view||document.body.dataset.view,true)}
const inCosts=(t,id)=>t.costs.some(c=>c.by===id||c.for.includes(id));
// Put a setup into a trip. Votes already there are kept; people are matched by name.
function applySetup(t,o,who){
  // Plans already on days stay, and move along when the dates change.
  const fl=Flights.clean(o.fly),far=fl.home&&/HND|NRT/.test(o.outAirport)&&fl.via==='KIX'?'south':fl.home&&/KIX|HIJ/.test(o.outAirport)&&fl.via==='HND'?'north':t.order;
  if(t.start!==o.start||t.nights!==o.nights||t.outAirport!==o.outAirport||t.order!==far){if(t.pins&&Object.keys(t.pins).length)t.moved={base:t===S?X.plan.days.map(d=>d.base):null}}
  t.order=far;if(o.fly)t.fly=Flights.clean(o.fly);t.part=Logic.cleanPart(o.part);
  Object.assign(t,{title:o.title,start:o.start,nights:o.nights,outAirport:o.outAirport,adults:o.adults,sample:false,free:!!(o.base&&o.base.free),base:o.base?baseFrom(o.base):townBase('naha'),stay:HS.clean(),home:null});
  if(o.stay&&HS.area(HS.clean(o.stay))){setStay(t,o.stay,o.stay.price);t.home=null;t.rooms=o.stay.rooms;t.roomsHand=true}
  const old=t.people,lone=old.length===1&&old[0].name==='Me'?old[0]:null,same=n=>old.find(p=>p.name.toLowerCase()===n.toLowerCase());
  t.people=o.voters.map(n=>same(n)||{id:uid(),name:n,votes:{}});
  if(lone&&!t.people.includes(lone)){const p=t.people.find(p=>p.name===who);if(p){Object.assign(p.votes,lone.votes);const sw=i=>i===lone.id?p.id:i;for(const c of t.costs){c.by=sw(c.by);c.for=c.for.map(sw)}}else if(Object.keys(lone.votes).length||inCosts(t,lone.id))t.people.push(lone)}
  for(const p of old)if(!t.people.includes(p)&&p!==lone&&(inCosts(t,p.id)||Object.keys(p.votes).length&&t.people.length<12))t.people.push(p);
  t.me=(t.people.find(p=>p.name===who)||t.people[0]).id;t.split=t.split==null?null:Math.min(t.split,t.nights);if(t.knAuto||!t.pins||!Object.keys(t.pins).length){t.kn=null;t.knAuto=false}}
function askSetup(o){
  const twin=ST.trips.find(t=>!t.sample&&t.title===o.title&&t.start===o.start),used=t=>Object.keys(t.pins||{}).length>0||t.people.some(p=>Object.keys(p.votes).length),cur0=S,choice=!twin&&!cur0.sample||!twin&&used(cur0);
  const m=modal('Set up this trip?',`<form id="sf"><p>Someone made this trip ready for you. Nothing is booked, and you can change it any time.</p><dl class="sum1"><dt>Trip</dt><dd>${esc(o.title)}</dd><dt>Dates</dt><dd>${esc(span(o))}, ${plural(o.nights,'night')}</dd><dt>Travelers</dt><dd>${o.adults}${o.part?`${o.part.fly?`, ${o.part.fly} on the long flights`:''}${o.part.oki?`, ${o.part.oki} in Okinawa`:''}`:''}</dd><dt>Voting</dt><dd>${o.voters.map(esc).join(', ')}</dd>${o.fly?`<dt>Flying from</dt><dd>${esc(airName(o.fly.home))}</dd>`:''}<dt>Home from</dt><dd>${esc(Logic.AIRPORTS[o.outAirport][0])}</dd>${o.base?`<dt>Okinawa start</dt><dd>${esc(o.base.label)}${o.base.free?', free lodging':''}</dd>`:''}${o.stay&&HS.area(HS.clean(o.stay))?`<dt>Okinawa hotel</dt><dd>${esc(HS.pin(HS.clean(o.stay)).label)}${o.stay.price==null?'':`, ${yen(o.stay.price)} a night`}</dd>`:''}</dl>
   ${o.voters.length>1?`<label>Who are you?<select id="sw" required><option value="" disabled selected>Choose your name</option>${o.voters.map(v=>`<option>${esc(v)}</option>`).join('')}</select></label>`:''}
   ${choice?`<fieldset class="pick2"><legend>Where should it go?</legend><label><input type="radio" name="w" value="new" ${cur0.title==='My saved trip'?'':'checked'}> Add it as a new trip</label><label><input type="radio" name="w" value="cur" ${cur0.title==='My saved trip'?'checked':''}> Use it for “${esc(cur0.title)}” and keep its votes</label></fieldset>`:''}
   ${twin?`<p class="dim">You already have this trip. Its votes stay, only the details are refreshed.</p>`:''}<p class="dim">It is saved only on this device.</p><div class="sbtn"><button class="btn love" id="sgo">Set up my trip</button><button type="button" class="btn ghost" data-close>Not now</button></div></form>`,'small');
  $('#sf').onsubmit=e=>{e.preventDefault();const who=$('#sw')?.value||o.voters[0],w=m.querySelector('[name=w]:checked')?.value;let t=twin||(choice&&w==='new'?null:cur0);
    if(!t){t=fresh();ST.trips.push(t)}applySetup(t,o,who);firstVisit=false;m.close();switchTo(t.id,'day');toast(`${o.title} is ready`);offerTour()}}
function tripForm(t,isNew){
  const hs=!t.free&&HS.area(t.stay),sb=hs?t.home||townBase('naha'):t.base,town=sb.town||'pin';
  return`<form id="tf" autocomplete="off"><label>Trip name<input name="title" maxlength="40" required value="${esc(t.title)}"></label>
   <div class="f2"><label>First night in Japan<input name="start" type="date" min="2024-01-01" max="2099-12-31" required value="${t.start}"></label><label>Nights<input name="nights" type="number" inputmode="numeric" min="1" max="30" required value="${t.nights}"></label></div>
   <div class="f2"><label>Travelers<input name="adults" type="number" inputmode="numeric" min="1" max="12" required value="${t.adults}"></label><label>You fly home from<select name="out">${Object.entries(Logic.AIRPORTS).map(([k,[n]])=>`<option value="${k}" ${k===t.outAirport?'selected':''}>${n}</option>`).join('')}</select></label></div>
   <fieldset><legend>Who votes</legend><div id="vl">${t.people.map(p=>`<div class="vr"><input data-pid="${p.id}" maxlength="24" aria-label="Voter name" value="${esc(p.name)}"></div>`).join('')}</div><button type="button" class="mini" id="vadd">${ic('plus')}Add a voter</button></fieldset>
   <fieldset id="lodgeF" class="${hs?'hot1':''}"><legend>Where to stay in Okinawa</legend><label class="tog"><input type="radio" name="lodge" value="free" ${t.free?'checked':''}><span>With family or friends (free)</span></label><label class="tog"><input type="radio" name="lodge" value="hotel" ${t.free?'':'checked'}><span>Hotel</span></label><select name="area" aria-label="Hotel area"><option value="">Choose the area later</option>${HS.list.map(a=>`<option value="${a.key}" ${hs===a?'selected':''}>${esc(a.name)}, about ${yen(a[t.stay.tier])}</option>`).join('')}</select><div class="tstart"><p>Rides start from</p><select name="town" aria-label="Town">${TOWNS0.map(x=>`<option value="${x.key}" ${x.key===town?'selected':''}>${x.name}</option>`).join('')}${town==='pin'?`<option value="pin" selected>${esc(sb.label)}</option>`:''}</select><button type="button" class="mini" id="droppin">${ic('pin')}Drop a pin on the map</button></div></fieldset>
   <p class="warn" id="tE" role="alert"></p><div class="sbtn"><button class="btn love">${isNew?'Create the trip':'Save'}</button>${isNew?'<button type="button" class="btn ghost" data-close>Cancel</button>':`<button type="button" class="btn ghost" id="cpS">${ic('link')}Copy my setup link</button><button type="button" class="btn ghost" id="svS">${ic('down')}Setup file</button>`}</div></form>`}
function readForm(t,isNew){const f=$('#tf'),E1=$('#tE'),d=f.start.value,n=+f.nights.value;if(!Logic.parseDay(d)){E1.textContent='Pick a start date.';return false}if(!(n>=1&&n<=30)){E1.textContent='Choose 1 to 30 nights.';return false}
  const ppl=[],seen=new Set();for(const i of $$('#vl input')){const v=i.value.trim();if(!v)continue;if(seen.has(v.toLowerCase())){E1.textContent='Two people have the same name.';return false}seen.add(v.toLowerCase());const p=t.people.find(p=>p.id===i.dataset.pid);ppl.push(p?{...p,name:v}:{id:uid(),name:v,votes:{}})}
  if(!ppl.length){E1.textContent='Add at least one voter.';return false}
  const was=t===S?X.plan.days.map(d=>d.base):null,moved=t.start!==d||t.nights!==n||t.outAirport!==f.out.value;Object.assign(t,{title:f.title.value.trim()||'Japan trip',start:d,nights:Math.round(n),adults:clamp(f.adults.value,1,12,2),outAirport:f.out.value,people:ppl,sample:false});if(!ppl.some(p=>p.id===t.me))t.me=ppl[0].id;
  const free=f.lodge.value==='free',k=free?'':f.area.value,hs=!t.free&&HS.area(t.stay),own=f.town.value!=='pin'?townBase(f.town.value):hs?t.home:t.base;
  if(k){if(!hs||hs.key!==k)setStay(t,{...t.stay,area:k,hotel:''});t.home=own}else{t.base=own;t.free=free;t.home=null;t.stay=HS.clean({tier:t.stay.tier})}
  if(moved){if(t.pins&&Object.keys(t.pins).length){t.moved={base:was};if(t.split!=null)t.split=Math.min(t.split,t.nights)}else{t.kn=null;t.knAuto=false;t.split=null}}return true}
function wireForm(t,isNew){
  const lf=()=>{const f=$('#tf'),h=f.lodge.value==='hotel';f.area.hidden=!h;$('.tstart').hidden=h&&!!f.area.value};$('#lodgeF').onchange=lf;lf();
  const done=v=>{if(isNew&&!ST.trips.includes(t))ST.trips.push(t);firstVisit=false;switchTo(t.id,v)};
  $('#vadd').onclick=()=>{if($$('#vl input').length>=12)return;$('#vl').insertAdjacentHTML('beforeend','<div class="vr"><input data-pid="" maxlength="24" aria-label="Voter name" placeholder="Name"></div>');$('#vl').lastElementChild.firstElementChild.focus()};
  $('#tf').onsubmit=e=>{e.preventDefault();if(readForm(t,isNew)){done();$('#modal').close();toast('Trip saved on this device');offerTour()}};
  $('#droppin').onclick=()=>{if(!readForm(t,isNew))return;done('map');$('#modal').close();Map1.pickPin(p=>{t.home=null;t.stay=HS.clean({tier:t.stay.tier});t.base={label:'My start',lat:Math.round(p[0]*1e4)/1e4,lng:Math.round(p[1]*1e4)/1e4};switchTo(t.id,'map');askName('Name this place',t.base.label,n=>{t.base.label=n;switchTo(t.id,'map');toast('Rides now start from '+n)},'Shown on the map and in ride prices, only on this device.')})};
  if($('#cpS'))$('#cpS').onclick=()=>{if(readForm(t)){done();copySetup()}};if($('#svS'))$('#svS').onclick=()=>{if(readForm(t)){done();download('Japan trip setup.json',JSON.stringify(Logic.cleanSetup(setupOf(S)),null,1),'application/json');toast('Setup file saved. Others load it with Load backup on the Votes page.')}}}
async function copySetup(){
  const web=webHome(),url=(web||'')+'#setup='+Logic.packSetup(setupOf(S)),ok=web&&await copyText(url);
  modal(ok?'Setup link copied':'Your setup link',`<p>Send it to the people on this trip. Opening it fills in the dates, names and settings, but not your votes.</p>${!S.base.town&&!stayArea()?`<p class="warn">It includes the place you pinned, “${esc(S.base.label)}”. Send it only to people who may know that.</p>`:''}${web?'':'<p class="warn">You opened the planner as a file, so add this after the web address of the planner, or send a setup file instead.</p>'}<textarea id="slink" readonly rows="5" aria-label="Setup link">${esc(url)}</textarea><div class="sbtn"><button class="btn ghost" data-close>Done</button></div>`,'small');
  if(!ok){$('#slink').focus();$('#slink').select()}}
function openTrips(){
  modal('Your trips',`<ul class="trips">${ST.trips.map(t=>`<li class="${t.id===S.id?'me':''}"><button class="who" data-trip="${t.id}" aria-pressed="${t.id===S.id}"><span><b>${esc(t.title)}</b><small>${esc(span(t))}, ${plural(t.nights,'night')}</small></span></button><span class="pbt"><button class="round" data-dup="${t.id}" aria-label="Duplicate ${esc(t.title)}">${ic('copy')}</button>${ST.trips.length>1?`<button class="round" data-rmt="${t.id}" aria-label="Delete ${esc(t.title)}">${ic('x')}</button>`:''}</span></li>`).join('')}</ul><div class="sbtn"><button class="mini" id="newT">${ic('plus')}Add a trip</button><button class="mini" id="tourB">${ic('question')}Show me how it works</button><button class="mini" data-guide>${ic('licence')}Driving in Okinawa</button></div><h3>Details of this trip</h3>${tripForm(S)}`,'trip');
  wireForm(S)}
function newTrip(){const t=fresh();t.title='New trip';t.people=S.people.map(p=>({id:p.id,name:p.name,votes:{}}));t.me=S.me;t.adults=S.adults;t.part={...S.part};t.base={...S.base};t.free=S.free;t.stay={...S.stay};t.home=S.home&&{...S.home};t.hotel={...S.hotel};t.inn=cleanInn(S.inn);t.rooms=S.rooms;t.roomsHand=S.roomsHand;t.rate=S.rate;t.fly=Flights.clean({home:S.fly.home,via:S.fly.via});const n=new Date();if(E.DAYS[0]<n)t.start=Logic.iso(new Date(n.getTime()+90*864e5));modal('Add a trip',tripForm(t,true),'trip');wireForm(t,true)}
$('#modal').addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-trip]')){if(b.dataset.trip===S.id)return;$('#modal').close();switchTo(b.dataset.trip);toast(`Now planning ${S.title}`)}
  else if(b=q('[data-dup]')){const t=clean(JSON.parse(JSON.stringify(ST.trips.find(t=>t.id===b.dataset.dup))));t.id=uid();t.title=[...('Copy of '+t.title)].slice(0,40).join('');t.sample=false;ST.trips.push(t);switchTo(t.id);openTrips();toast('Trip copied, with its votes')}
  else if(b=q('[data-rmt]')){const i=ST.trips.findIndex(t=>t.id===b.dataset.rmt),t=ST.trips[i],was=S.id;ST.trips.splice(i,1);switchTo(was===t.id?ST.trips[0].id:was);openTrips();toast(`${t.title} deleted`,'Undo',()=>{ST.trips.splice(i,0,t);switchTo(was);openTrips()})}
  else if(q('#newT'))newTrip();else if(q('#tourB')){$('#modal').close();startTour()}
  else if(q('#w1')){openTrips()}else if(q('#w2')){$('#modal').close();startTour()}else if(q('#w3')){$('#modal').close()}});
$('#tripBtn').onclick=openTrips;$$('[data-help]').forEach(b=>b.onclick=()=>startTour());
const startTour=()=>{if(window.Tour)Tour.start({onDone(){go('day')}})};
let offered=false;function offerTour(){if(offered||!window.Tour||Tour.seen())return;offered=true;setTimeout(()=>{if(!$('dialog[open]'))startTour()},700)}
function welcome(){modal('Plan a trip to Japan',`<div id="wpic" class="wpic" aria-hidden="true"></div><p>Fill your trip one day at a time. Choose an activity, pick its day, and repeat until the day is full. The planner only shows what still fits.</p><div class="wbtn"><button class="btn love" id="w1">${ic('cal')}Set up my trip</button><button class="btn" id="w2">${ic('question')}Show me how it works</button><button class="btn ghost" id="w3">Just look around</button></div><p class="dim">It opens with a sample trip, Two weeks in May. What you enter stays in this browser until you send a link or a file.</p>`,'small');if(window.Motion){const st=Motion.strip($('#wpic'),{kind:'shinkansen'});$('#modal').addEventListener('close',()=>st.destroy(),{once:true})}}
const dropHash=()=>{try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){location.hash=''}};
// Links that carry a setup or someone's votes. The part after # never leaves the browser.
function readHash(){const h=location.hash;if(!/^#(setup|votes)=/.test(h))return false;let d=h;try{d=decodeURIComponent(h)}catch(e){}
  if(d.startsWith('#setup=')){const o=Logic.readSetup(d);if(!o){dropHash();toast('That setup link is incomplete. Ask for it again.');return false}dropHash();askSetup(o);return true}
  const r=Logic.decode(d.slice(7));if(r.error){dropHash();toast('That votes link is incomplete. Ask them to send it again.');return false}dropHash();askVotes(r);return true}
addEventListener('hashchange',()=>readHash());

/* ---------- swipe deck ---------- */
const DK={region:'',list:[],i:0,hist:[],start:0};
function dealDeck(){const v=me().votes,pool=STOPS.filter(s=>!v[s.id]&&(!DK.region||s.region===DK.region)&&s.cost!=='Included');
  // mix it up: best ideas early, and avoid the same kind twice in a row
  const r=pool.map(s=>({s,k:(s.top?0:1)+Math.random()*1.1})).sort((a,b)=>a.k-b.k).map(x=>x.s),out=[];while(r.length){const p=out[out.length-1];let j=p?r.findIndex(s=>s.cat!==p.cat):0;if(j<0||j>8)j=0;out.push(r.splice(j,1)[0])}
  DK.list=out;DK.i=0;DK.hist=[]}
function openDeck(){DK.region=F.region;dealDeck();drawDeck();openDlg($('#deck'));$('#dkL')?.focus({preventScroll:true})}
function drawDeck(){
  const d=$('#deck'),left=DK.list.length-DK.i,p=me();
  d.innerHTML=`<div class="dk"><div class="dkh"><div><h2>Vote on places</h2><label>Choosing: <select id="dkP">${S.people.map(x=>`<option value="${x.id}" ${x.id===S.me?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label></div><button class="round" data-close aria-label="Close">${ic('x')}</button></div>
  <label class="dkr"><span>Places in</span><select id="dkR"><option value="">All of the trip</option>${REG.filter(r=>STOPS.some(s=>s.region===r)).map(r=>`<option value="${r}" ${DK.region===r?'selected':''}>${esc(RNAME[r])}</option>`).join('')}</select></label>
  <div class="stackd" id="stk"></div><div class="dkb"><button class="big un" id="dkU" aria-label="Undo last" ${DK.hist.length?'':'disabled'}>${ic('undo')}</button><button class="big s" id="dkS">${ic('x')}<span>Skip</span></button><button class="big m" id="dkM">${ic('question')}<span>Maybe</span></button><button class="big l" id="dkL">${ic('heart')}<span>Love</span></button></div><p class="dkf"><span id="dkn"></span><span class="keys">Arrow keys work too</span></p></div>`;
  $('#dkP').onchange=e=>{S.me=e.target.value;refresh();dealDeck();drawDeck()};
  $('#dkR').onchange=e=>{DK.region=e.target.value;dealDeck();drawDeck();$('#dkR').focus()};
  $('#dkL').onclick=()=>swipe('l');$('#dkS').onclick=()=>swipe('s');$('#dkM').onclick=()=>swipe('m');$('#dkU').onclick=undoDeck;fill();
}
const dcard=(s,z)=>`<article class="dc" data-z="${z}" data-id="${s.id}" style="--c:${CATS[s.cat][1]}">${pic(s)}<div class="stamp l">Love</div><div class="stamp s">Skip</div><div class="stamp m">Maybe</div><div class="dct"><p>${esc(s.region)}, ${esc(s.area)}</p><h3>${esc(s.name)}</h3><p class="b">${esc(s.blurb)}</p><p class="f"><span>${ic(s.cat)}${CATS[s.cat][0]}</span><span>${ic('clock')}${hrs(s.hours)}</span><span>${ic('yen')}${price(s)}</span></p></div></article>`;
function fill(){
  const k=$('#stk'),n=DK.list.slice(DK.i,DK.i+3);if(!k)return;
  if(!n.length){const l=Object.values(me().votes).filter(v=>v==='l').length;k.innerHTML=`<div class="done"><div class="sunb">${l}</div><h3>${l===1?'place loved':'places loved'}</h3><p>${l?`They will come first when you fill a day.`:'Nothing loved yet. Try another region or change a vote.'}</p><button class="btn" id="dkSee">${ic('cal')}Fill my days</button></div>`;$('#dkSee').onclick=()=>{$('#deck').close();go('day')}}
  else{k.innerHTML=n.map((s,i)=>dcard(s,i)).reverse().join('');grab(k.lastElementChild)}
  $$('#dkL,#dkS,#dkM').forEach(b=>b.disabled=!n.length);$('#dkU').disabled=!DK.hist.length;$('#dkn').textContent=n.length?`${DK.list.length-DK.i} to go`:'All done here';
}
let busy=0;
// A new tap finishes the running animation at once, so quick taps all count.
function settleDeck(){if(!busy)return;clearTimeout(busy);busy=0;fill()}
function swipe(v,dx,dy){
  settleDeck();const s=DK.list[DK.i],c=$('#stk .dc[data-z="0"]');if(!s||!c)return;DK.hist.push({id:s.id,old:vote(s.id),who:S.me});DK.i++;me().votes[s.id]=v;refresh();
  c.classList.add('fly',v);const W=innerWidth;c.style.transform=v==='l'?`translate(${W*.9}px,${(dy||0)-30}px) rotate(18deg)`:v==='s'?`translate(${-W*.9}px,${(dy||0)-30}px) rotate(-18deg)`:`translate(${dx||0}px,${-innerHeight}px) rotate(3deg)`;
  if(v==='l'&&!calm&&window.Motion)Motion.burst($('#dkL'));$('#dkU').disabled=false;
  $$('#stk .dc:not(.fly)').forEach(x=>x.dataset.z=x.dataset.z-1);busy=setTimeout(()=>{busy=0;fill()},calm?0:300);
}
function undoDeck(){settleDeck();const h=DK.hist.pop();if(!h)return;const p=S.people.find(x=>x.id===h.who);if(p){if(h.old)p.votes[h.id]=h.old;else delete p.votes[h.id]}DK.i--;refresh();fill();const c=$('#stk .dc[data-z="0"]');if(c&&!calm)c.animate([{transform:'translateY(-60%) rotate(-6deg)',opacity:0},{transform:'none',opacity:1}],{duration:280,easing:'ease-out'})}
function grab(c){
  let g=null;const set=(x,y)=>{c.style.transform=`translate(${x}px,${y}px) rotate(${x/18}deg)`;const v=dir(x,y),a=Math.min(1,Math.max(Math.abs(x),-y)/95);$$('.stamp',c).forEach(s=>s.style.opacity=s.classList.contains(v)?a:0)};
  const dir=(x,y)=>-y>Math.abs(x)*1.1?'m':x>0?'l':'s';
  c.onpointerdown=e=>{if(e.button)return;if(busy){settleDeck();return}g={x:e.clientX,y:e.clientY,t:e.timeStamp};c.setPointerCapture(e.pointerId);c.classList.add('held')};
  c.onpointermove=e=>{if(g)set(e.clientX-g.x,Math.min(60,e.clientY-g.y))};
  const up=e=>{if(!g)return;const x=e.clientX-g.x,y=Math.min(60,e.clientY-g.y),v=Math.hypot(x,y)/Math.max(1,e.timeStamp-g.t);g=null;c.classList.remove('held');const far=Math.max(Math.abs(x),-y);if(e.type!=='pointercancel'&&(far>95||far>40&&v>.6))swipe(dir(x,y),x,y);else{c.style.transform='';$$('.stamp',c).forEach(s=>s.style.opacity='')}};
  c.onpointerup=up;c.onpointercancel=up;
}
document.addEventListener('keydown',e=>{if(!$('#deck').open||$('#detail').open||e.target.tagName==='SELECT')return;const v={ArrowLeft:'s',ArrowRight:'l',ArrowUp:'m'}[e.key];if(v){e.preventDefault();swipe(v)}else if(e.key==='Backspace'||e.key==='ArrowDown'){e.preventDefault();undoDeck()}});


/* ---------- credits ---------- */
function credits(){
  const c=Object.entries(D.credits),src=l=>l.map(x=>typeof x==='string'?`<a href="${href(x)}" target="_blank" rel="noopener">${esc(x.replace(/^https?:\/\/(www\.)?/,'').split('/')[0])}</a>`:`<a href="${href(x.url)}" target="_blank" rel="noopener">${esc(x.label||x.title||x.name||x.url)}</a>`).join(', '),tx=Object.values(TR.taxi).flatMap(t=>t&&t.source?[t.source]:[]).filter((x,i,a)=>a.indexOf(x)===i);
  modal('Credits and sources',`<h3>Prices and times</h3><p>Prices, hours, travel times and hotel costs are estimates for planning. They can change before your trip. Check each place before you book.</p>
  <h3>Your privacy</h3><p>There is no server and no account. Trips, names and votes stay in this browser. Links you send carry only what they say they carry. Setup files and backups include your start pin and names. Shared costs are saved only in this browser, in backups and in the summary you copy. Street maps load from Japan’s map agency (GSI), which can see your internet address and the area you look at, but not your pin, names or dates.</p>
  <h3>Car rides in Okinawa</h3><ul class="cr">${D.rides.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><p>Sources: ${src(D.rides.sources)}.</p>
  <h3>Rental car and US license</h3><ul class="cr">${D.drive.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><p>Checked ${esc(D.drive.checked)}. Sources: ${srcs(Object.keys(D.drive.sources))}.</p>
  <h3>Hotels in Okinawa</h3><ul class="cr">${D.hotels.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><p>Checked ${esc(D.hotels.checked)}. Sources: ${staySrc()}.</p>
  ${TR.on?`<h3>Trains and mainland taxis</h3><p>Fares are one way for one adult in an ordinary reserved seat where there is one. Local fares are estimates.</p><p>Sources: ${src(TR.sources)}${tx.length?', '+src(tx.filter(x=>/^http/.test(x))):''}.</p>`:''}
  <h3>Map</h3><p>The Japan map is drawn from a Japan prefecture boundary file (GeoJSON), based on National Land Numerical Information from Japan's Ministry of Land, Infrastructure, Transport and Tourism (MLIT), simplified for this planner. Street detail and satellite photos: <a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル (GSI)</a>, Geospatial Information Authority of Japan. They need internet. Pins and route lines are approximate.</p>
  <h3>Photos</h3>${c.length?`<p>Photos were resized and cropped. All come from Wikimedia Commons.</p><ul class="cr">${c.map(([id,x])=>`<li><b>${esc(BY.get(+id)?.name)}</b>: ${x.url?`<a href="${href(x.url)}" target="_blank" rel="noopener">${esc(x.title||'photo')}</a>`:esc(x.title)}${x.author?' by '+esc(x.author):''}${lic(x)}</li>`).join('')}</ul>`:'<p>Pictures are illustrations made for this planner.</p>'}
  <h3>Fonts</h3><p>Dela Gothic One and Instrument Sans, SIL Open Font License 1.1.</p><h3>Map software: Leaflet</h3><pre>${esc(D.leafletLicence)}</pre>`)}
$('#openCredits').onclick=credits;

/* ---------- views ---------- */
function go(v,quiet){v={votes:'family'}[v]||v;if(!VIEWS.includes(v))v='day';if(v!==S.view&&Date.now()-toastAt>400)$('#toast').classList.remove('on');if(!quiet&&S.view!==v)H.push({view:v});S.view=v;document.body.dataset.view=v;if(v!=='map'){Map1.stopPlay();Map1.stopStays()}$$('[data-go]').forEach(b=>b.dataset.go===(PARENT[v]||v)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));$$('.lm [data-go2]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go2===v));save();if(v==='day')drawDay();if(v==='discover'||v==='map')drawGrid();if(v==='plan')drawPlan();if(v==='family')drawFamily();if(v==='split')drawSplit();
  scrollTo(0,0);if(v==='nights'){sides(X.k);paintSplit(shown??X.k/N)}const was=!!Map1.map;Map1.visible();if(was&&(v==='map'||v==='discover')&&Map1.map&&Map1.map.getZoom()<8)Map1.refit()}
$('#voter').onchange=e=>{if(e.target.value==='+'){drawVoter();go('family');$('#addP')?.click();return}S.me=e.target.value;refresh();if(F.mine)drawGrid()};
function drawVoter(){$('#voter').innerHTML=S.people.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')+'<option value="+">Add a person…</option>';$('#voter').value=S.me}
function refresh(animate=true){
  derive();drawVoter();sides(X.k);animate?slideTo(X.k/N):paintSplit(X.k/N);heroText();
  if(F.mine)drawGrid();else{syncCards();Map1.draw()}
  if(S.view==='day')drawDay();if(S.view==='plan')drawPlan();if(S.view==='family')drawFamily();if(S.view==='split')drawSplit();if($('#detail').open)syncDetail();save();
}
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;Map1.visible();sides(X.k)}});
window.App={go};
upgrade();derive();drawTrip();drawFilters();drawGrid();refresh(false);go(S.view,true);
try{history.scrollRestoration='manual';history.replaceState({view:S.view},'')}catch(e){}
if(!readHash()&&firstVisit)welcome();
window.TripPlanner={tuck:tuckOpen,filters:F,flights:{legs:flyLegs,estimate:flyEst,yen:flyYen,long:longYen,hop:hopYen},planCosts,options:i=>options(X.plan.days[i]).map(s=>s.id),block:(id,i)=>block(id,X.plan.days[i]),room:i=>room(X.plan.days[i]),addTo,takeOut,moves,loop:i=>loopOf(moves()[i]),hours:i=>dayH(X.plan.days[i]),rideCosts:planRides,hotelYen,inns:INNS,stay:HS,stayRank,get state(){return S},get store(){return ST},get derived(){return X},get map(){return Map1.map},engine:E,logic:Logic,rides:RD,trains:TR,drive:DR,split:Split,splitNow,moves,legs:()=>Map1.legs(),setupLink:()=>Logic.packSetup(setupOf(S)),get riding(){const r=Map1.riding();return{id:r.id,wait:r.wait,arrived:!!(r.trip&&r.trip.arrived)}}};
})();
