/* Trains, flights and taxis on the mainland. Data comes from trains.json and taxi.json.
   Without those files everything still works, only prices are missing. No page access. */
const Trains=(()=>{
  // Station keys that can stand for a base, best first.
  const HUBS={Tochigi:['utsunomiya','nikko','tobu_nikko'],Tokyo:['tokyo'],Fuji:['kawaguchiko','odawara','hakone_yumoto','hakone','mishima'],Kyoto:['kyoto'],Osaka:['osaka','shin_osaka','shinosaka'],Hiroshima:['hiroshima'],Okinawa:['naha','oka','naha_airport','nahaairport']};
  const PORTS={HND:['haneda','hnd','haneda_airport'],NRT:['narita','nrt','narita_airport'],KIX:['kix','kansai_airport','kansai'],HIJ:['hij','hiroshima_airport'],OKA:HUBS.Okinawa};
  const CENTRE={Tochigi:[36.56,139.9],Tokyo:[35.68,139.767],Fuji:[35.5,138.77],Kyoto:[34.986,135.759],Osaka:[34.702,135.496],Hiroshima:[34.398,132.475],Okinawa:[26.206,127.65]};
  const TAXI={Tokyo:'tokyo',Tochigi:'tochigi',Fuji:'fuji',Kyoto:'kyoto',Osaka:'osaka',Hiroshima:'hiroshima'};
  const km=(a,b)=>{const k=Math.PI/180;return 6371*Math.hypot((b[1]-a[1])*k*Math.cos((a[0]+b[0])/2*k),(b[0]-a[0])*k)};
  function create(T,X,stops,cityTaxi){
    T=T&&T.legs?T:null;const st=T?T.stations||{}:{},access=T?T.access||{}:{},adj={},by=new Map(stops.map(s=>[s.id,s]));
    const kind=l=>l.kind||'local';
    if(T)for(const l of T.legs){if(!st[l.from]||!st[l.to])continue;(adj[l.from]??=[]).push({...l,rev:0,a:l.from,b:l.to});(adj[l.to]??=[]).push({...l,rev:1,a:l.to,b:l.from})}
    const used={};for(const id in access){const s=by.get(+id),h=access[id].fromHub;if(s&&st[h])(used[s.region]??={})[h]=(used[s.region][h]||0)+1}
    const hub={};for(const r in HUBS)hub[r]=HUBS[r].find(k=>st[k])||Object.entries(used[r]||{}).sort((a,b)=>b[1]-a[1])[0]?.[0]||null;
    const at=k=>st[k]?[+st[k].lat,+st[k].lng]:null,name=k=>st[k]?st[k].name:k;
    const memo=new Map();
    // Quickest way between two stations. Every change costs ten minutes, flights cost check-in time.
    function path(a,b,o={}){
      if(!a||!b)return null;const key=a+'|'+b+'|'+(o.fly?1:0);if(memo.has(key))return memo.get(key);if(a===b)return{legs:[],minutes:0,fare:0};
      const D={[a]:{c:0}},done=new Set();let out=null;
      for(;;){let u=null;for(const k in D)if(!done.has(k)&&(u===null||D[k].c<D[u].c))u=k;if(u===null)break;if(u===b){const legs=[];for(let k=b;D[k].leg;k=D[k].leg.a)legs.unshift(D[k].leg);out={legs,minutes:legs.reduce((t,l)=>t+l.minutes,0)+10*(legs.length-1),fare:legs.reduce((t,l)=>t+(l.fare||0),0),est:legs.some(l=>l.est),unknown:legs.some(l=>l.fare==null)};break}
        done.add(u);for(const l of adj[u]||[]){if(kind(l)==='flight'&&!o.fly)continue;const c=D[u].c+l.minutes+(kind(l)==='flight'?90:10);if(!D[l.b]||c<D[l.b].c)D[l.b]={c,leg:l}}}
      memo.set(key,out);return out}
    const guess=(a,b)=>{const d=km(CENTRE[a],CENTRE[b]);return Math.round(d>150?25+d*1.2/210*60:20+d*1.2/75*60)};
    const hop=(a,b)=>{const p=path(hub[a],hub[b]);return p||{legs:[],minutes:guess(a,b),fare:null,est:true}};
    const fly=(a,b)=>path(hub[a],hub[b],{fly:1});
    // Between Okinawa and a mainland base through one airport. The flight itself is on the plane ticket, so only the ground part has a price.
    function flyBy(a,b,port){const oki=a==='Okinawa',air=airport(port),f=oki?path(hub.Okinawa,air,{fly:1}):path(air,hub.Okinawa,{fly:1}),g=oki?path(air,hub[b]):path(hub[a],air);if(!f||!g)return null;const F=f.legs.map(l=>({...l,fare:0})),legs=oki?[...F,...g.legs]:[...g.legs,...F];return{legs,minutes:f.minutes+g.minutes+(g.legs.length?30:0),fare:g.fare,est:true,unknown:g.unknown,ticket:true}}
    // Fuji has two sides. Sleep on the side where the picks are.
    function setHub(r,k){if(!st[k]||hub[r]===k)return false;hub[r]=k;ways.clear();return true}
    const ways=new Map();
    // One way to a stop from any station: through its usual hub, or straight to its station.
    function one(x,id){const key=x+'|'+id;if(ways.has(key))return ways.get(key);const s=by.get(+id),a=access[id];if(!s||!a)return null;const h=st[a.fromHub]?a.fromHub:hub[s.region];let v;
      if(x===h)v={minutes:a.minutes,fare:a.fare||0};else{const p=path(x,h),own=path(h,a.station),q=own&&own.minutes<=a.minutes?path(x,a.station):null,c=[];
        if(p)c.push({minutes:p.minutes+10+a.minutes,fare:p.fare+(a.fare||0)});if(q)c.push({minutes:q.minutes+a.minutes-own.minutes,fare:q.fare+Math.max(0,(a.fare||0)-own.fare)});
        v=c.sort((m,n)=>m.minutes-n.minutes)[0]||null}
      ways.set(key,v);return v}
    // There and back from where you sleep. On a train day it can be a stop on the way instead.
    function there(id,d){const s=by.get(+id),b=d&&hub[d.base],B=b&&one(b,id);if(!s||!B)return null;const back={minutes:2*B.minutes,fare:2*B.fare,from:b};
      if(d.type!=='train'||!hub[d.from])return back;const f=hub[d.from],A=one(f,id),h=path(f,b);if(!A||!h)return back;
      const c=[{minutes:Math.max(0,A.minutes+B.minutes-h.minutes),fare:Math.max(0,A.fare+B.fare-h.fare),way:true},back,...(s.region===d.from?[{minutes:2*A.minutes,fare:2*A.fare,from:f}]:[])];
      const best=c.sort((m,n)=>m.minutes-n.minutes)[0],same=c.find(x=>!x.way&&x.minutes<=best.minutes+5);return same||best}
    const trip=(id,d)=>{const t=there(id,d);return t?Math.round(t.minutes/60*10)/10:null};
    const fromAirport=(r,c)=>path(airport(c),hub[r]);
    const airport=c=>(PORTS[c]||[]).find(k=>st[k])||null;
    const toAirport=(r,c)=>path(hub[r],airport(c));
    const line=l=>{const p=(l.path&&l.path.length>1?l.path:[at(l.from),at(l.to)]).map(q=>[+q[0],+q[1]]);return l.rev?[...p].reverse():p};
    const taxiOf=id=>{const s=by.get(id),a=access[id];if(!s||!a||!(a.taxiKm>0)||!X)return null;const t=X[TAXI[s.region]];return t?{km:a.taxiKm,fare:cityTaxi(t,a.taxiKm),uber:t.uberNote||'',only:a.mode==='taxi'||a.last==='taxi'}:null};
    // One stop, from the usual station of its base town.
    function get(id){const s=by.get(+id),a=access[id];if(!s||s.region==='Okinawa'||!a)return null;
      const h=st[a.fromHub]?a.fromHub:hub[s.region],p=st[a.station]&&h&&h!==a.station?path(h,a.station):null;
      const track=p&&p.legs.length?p.legs.flatMap(line):[at(h),at(a.station)].filter(Boolean),end=[s.lat,s.lng];if(!track.length||km(track[track.length-1],end)>.05)track.push(end);
      return{id:+id,minutes:Math.round(a.minutes),fare:Math.round(a.fare||0),mode:a.mode||'train',last:a.last||'',from:name(h),to:st[a.station]?name(a.station):s.name,est:a.est!==false,taxi:taxiOf(+id),path:track.filter((q,i,r)=>!i||km(q,r[i-1])>.02)}}
    // From one stop to the next: on foot, through the stations, or a taxi where trains are slow.
    function between(a,b){
      const A=by.get(a),B=by.get(b),x=access[a],y=access[b],d=km([A.lat,A.lng],[B.lat,B.lng]),line2=[[A.lat,A.lng],[B.lat,B.lng]];if(d<1.2)return{minutes:Math.max(2,d*1.3/4.5*60),fare:0,kind:'walk',path:line2};
      const h=k=>st[k.fromHub]?k.fromHub:null,opts=[],hx=h(x)||hub[A.region],hy=h(y)||hub[B.region],mid=path(hx,hy);
      const viaA=one(hx,a),viaB=one(hy,b),cap=viaA&&viaB&&mid?{minutes:viaA.minutes+mid.minutes+viaB.minutes,fare:viaA.fare+mid.fare+viaB.fare,kind:y.mode==='bus'?'bus':'train',path:line2}:null;if(cap)opts.push(cap);
      const last=k=>{const p=path(h(k),k.station);return p?{m:Math.max(2,k.minutes-p.minutes),f:Math.max(0,(k.fare||0)-p.fare)}:null};
      if(st[x.station]&&st[y.station]){const p=path(x.station,y.station),u=last(x),v=last(y);if(p&&u&&v)opts.push({minutes:p.minutes+u.m+v.m,fare:p.fare+u.f+v.f,kind:y.mode==='bus'?'bus':'train',path:line2})}
      // Inside a big city there is nearly always a more direct line than back through the main station.
      if(d<25&&['Tokyo','Osaka','Kyoto','Hiroshima'].includes(A.region)&&A.region===B.region&&!(taxiOf(b)||{}).only&&!(taxiOf(a)||{}).only)opts.push({minutes:14+d*1.3/28*60,fare:d<4?200:d<9?260:200+16*d,kind:'train',path:line2,est:true});
      opts.sort((m,n)=>m.minutes-n.minutes||m.fare-n.fare);let best=opts[0];if(!best)return{minutes:20+d*2,fare:null,kind:'train',path:line2};
      const t=X&&X[TAXI[B.region]],car=5+d*1.35/28*60;if(t&&d<12&&best.minutes>car*2.2)return{minutes:car,fare:0,taxi:cityTaxi(t,d*1.35),kind:'taxi',path:line2};
      return{...best,fare:Math.round(best.fare/10)*10}}
    const lineTo=(x,id)=>{const g=get(id),h=st[access[id].fromHub]?access[id].fromHub:hub[by.get(id).region],p=x===h?null:path(x,h),q=[...(p?p.legs.flatMap(line):[]),...g.path];return q.filter((v,i)=>!i||km(v,q[i-1])>.02)};
    // One mainland day as a single loop: from where you woke up, stop by stop, to where you sleep.
    // start and end are stations. The trip straight from start to end is priced elsewhere, so fare and minutes only hold what the stops add.
    function day(d,o={}){
      const a=o.start||hub[d.type==='train'?d.from:d.base],z=o.end||hub[d.base],ids=d.ids.filter(id=>access[id]&&by.get(id).region!=='Okinawa');if(!ids.length||!a||!z)return null;
      const legs=[],pass=new Set(ids.filter(id=>access[id].pass).map(id=>access[id].fromHub)),inPass=id=>pass.has(access[id].fromHub),own=id=>inPass(id)?access[id].fare||0:0;
      const add=(from,to,at,v,ends)=>{let taxi=v.taxi||0;for(const id of ends){const t=taxiOf(id);if(t&&t.only&&v.kind!=='walk'&&v.kind!=='taxi')taxi+=t.fare}legs.push({from,to,at,text:`${from} to ${to}`,fare:v.fare,minutes:v.minutes,kind:v.kind,taxi,path:v.path})};
      const nm=id=>by.get(id).name,near=(x,id)=>access[id].mode!=='walk'?access[id].mode||'train':x===access[id].fromHub?'walk':'train';
      const edge=(x,id)=>{const v=one(x,id)||{minutes:get(id).minutes,fare:get(id).fare};return{minutes:v.minutes,fare:Math.max(0,v.fare-own(id)),kind:near(x,id),path:lineTo(x,id)}};
      add(name(a),nm(ids[0]),ids[0],edge(a,ids[0]),[ids[0]]);
      for(let i=1;i<ids.length;i++){const v=between(ids[i-1],ids[i]);add(nm(ids[i-1]),nm(ids[i]),ids[i],inPass(ids[i-1])&&inPass(ids[i])&&!v.taxi?{...v,fare:0}:v,[ids[i-1],ids[i]])}
      const l=ids[ids.length-1],e=edge(z,l);add(nm(l),name(z),null,{...e,path:[...e.path].reverse()},[l]);
      for(const h of pass)legs.push({from:'',to:'',at:null,text:`Day pass around ${name(h)}`,fare:2*Math.max(...ids.filter(id=>access[id].pass&&access[id].fromHub===h).map(id=>access[id].fare||0)),minutes:0,kind:'pass',taxi:0});
      const sum=k=>legs.reduce((t,l)=>t+(l[k]||0),0),direct=a===z?null:path(a,z);
      return{legs,direct:!!direct,fare:Math.max(0,sum('fare')-(direct?direct.fare:0)),minutes:Math.max(0,sum('minutes')-(direct?direct.minutes:0)),taxi:sum('taxi'),start:a,end:z}}
    const hours=id=>{const a=access[id];return a?Math.round(a.minutes*2/60*10)/10:null};
    return{flyBy,airport,between,on:!!T,hub:r=>hub[r],hubName:r=>name(hub[r]),at,name,hop,fly,path,line,toAirport,fromAirport,setHub,there,trip,get,day,hours,centre:r=>at(hub[r])||CENTRE[r],sources:T&&T.sources||[],taxi:X||{}};
  }
  return{create,CENTRE};
})();
if(typeof module!=='undefined')module.exports=Trains;
