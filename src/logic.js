/* Pure planning logic. No page access, so it can be tested on its own. */
const Logic=(()=>{
  const StayRules=typeof Stay!=='undefined'?Stay:require('./stay.js'),FlightRules=typeof Flights!=='undefined'?Flights:require('./flights.js');
  const FULL=7,MAIN=['Tochigi','Tokyo','Fuji','Kyoto','Osaka','Hiroshima'],REGIONS=[...MAIN,'Okinawa'];
  // Bases close enough for a day trip without changing hotel.
  const NEAR={Tokyo:['Tochigi','Fuji'],Tochigi:['Tokyo'],Fuji:['Tokyo'],Kyoto:['Osaka'],Osaka:['Kyoto','Hiroshima'],Hiroshima:['Osaka'],Okinawa:[]};
  // Nights that suit each region, used to stop a few picks from filling the whole trip.
  const IDEAL={Tochigi:2,Tokyo:5,Fuji:2,Kyoto:3,Osaka:3,Hiroshima:2,Okinawa:6},SPARE=['Tokyo','Kyoto','Osaka','Hiroshima','Fuji','Tochigi'];
  // Used until every stop has its own travel time.
  const DEFAULT={Tochigi:1.5,Tokyo:.8,Fuji:1.5,Kyoto:.9,Osaka:.7,Hiroshima:1,Okinawa:1.2};
  // Nights to hand out when nothing is picked yet.
  const SAMPLE=['Tokyo','Kyoto','Tokyo','Hiroshima','Fuji','Osaka','Tochigi','Tokyo','Kyoto','Osaka','Fuji','Tokyo','Hiroshima','Tochigi'];
  const AIRPORTS={HND:['Tokyo Haneda','Tokyo'],NRT:['Tokyo Narita','Tokyo'],KIX:['Osaka Kansai','Osaka'],HIJ:['Hiroshima','Hiroshima'],OKA:['Naha','Okinawa']};
  const isMain=r=>r!=='Okinawa';
  const dist=(a,b)=>{const k=Math.PI/180,x=(b.lng-a.lng)*k*Math.cos((a.lat+b.lat)/2*k),y=(b.lat-a.lat)*k;return 6371*Math.hypot(x,y)};
  const isAirport=s=>/airport/i.test(s.query+' '+s.area);
  const parseDay=t=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(t||'');if(!m)return null;const d=new Date(Date.UTC(+m[1],m[2]-1,+m[3]));return d.getUTCMonth()===m[2]-1&&+m[1]>=2024&&+m[1]<2100?d:null};
  const iso=d=>d.toISOString().slice(0,10);

  // opts.travel(id): hours there and back from the town a place belongs to. opts.trip(id,day): the same from where you
  // sleep that day, or the detour on a train day. opts.hop(a,b): minutes by train between two bases.
  function create(stops,opts={}){
    const by=new Map(stops.map(s=>[s.id,s])),parent=new Map(),hopMin=opts.hop||(()=>120),ideal={...IDEAL,...opts.ideal};
    for(const s of stops)if(s.cost==='Included'){
      const c=stops.filter(p=>p.cost!=='Included'&&p.fee>0&&p.region===s.region&&p.area===s.area&&dist(p,s)<1.5).sort((a,b)=>dist(a,s)-dist(b,s))[0];
      if(c)parent.set(s.id,c.id);
    }
    const travelOf=s=>{const t=opts.travel&&opts.travel(s.id);return t!=null?t:s.travel!=null?s.travel:DEFAULT[s.region]};
    const tripOf=(s,day)=>{if(!day||!isMain(s.region)||!isMain(day.base))return travelOf(s);const t=opts.trip&&opts.trip(s.id,day);if(t!=null)return t;return travelOf(s)+(day.type==='full'&&day.base!==s.region?2*hopMin(day.base,s.region)/60:0)};
    const isBig=s=>s.cat==='stay'||s.hours+travelOf(s)>=FULL;
    let N=13,DAYS=[],end='Tokyo',tripKey='',CAP={};const memo=new Map();
    function setTrip(t){N=t.nights;CAP=t.caps||{};end=t.end||'Tokyo';const a=parseDay(t.start)||new Date(Date.UTC(2027,4,10));DAYS=Array.from({length:N+1},(_,i)=>new Date(a.getTime()+i*864e5));tripKey=[iso(a),N,end,CAP.arrive,CAP.fly,CAP.leave].join();memo.clear()}
    setTrip({start:'2027-05-10',nights:13});
    // Closed on that weekday, or outside the only dates it runs. "warn" means many shops shut, not all.
    function closed(s,date){if(!date)return'';const d=iso(date);if(s.season&&(d.slice(5)<s.season[0]||d.slice(5)>s.season[1])||s.firstDate&&d<s.firstDate||s.lastDate&&d>s.lastDate||s.months&&!s.months.includes(date.getUTCMonth()+1))return'dates';
      if((s.closedDays||[]).includes(date.getUTCDay()))return s.closedWarn?'warn':'day';return''}
    const openOn=(s,date)=>{const c=closed(s,date);return!c||c==='warn'};
    // Real hours for a set of activities in one day: time there, the longest trip out, a hop between areas.
    function hours(ids,day){
      const set=new Set(ids),areas=new Map();let h=0;
      for(const id of ids){const s=by.get(id);if(!s||parent.has(id)&&set.has(parent.get(id)))continue;
        h+=s.hours;areas.set(s.area,Math.max(areas.get(s.area)||0,tripOf(s,day)))}
      let t=0;for(const v of areas.values())t=Math.max(t,v);
      return h+t+.5*Math.max(0,areas.size-1);
    }
    const mains=ids=>ids.filter(id=>by.has(id)&&!(parent.has(id)&&ids.includes(parent.get(id))));
    const nextTo=(a,b)=>a!==b&&a.region===b.region&&dist(a,b)<3;
    // Short stops a few minutes from a far place are worth a longer day, so nobody makes the long trip twice.
    function riders(m,day){
      const at=m.map(id=>by.get(id)).sort((a,b)=>b.hours-a.hours||a.id-b.id),core=[],small=[];
      for(const s of at)(s.hours<=2.1&&core.some(c=>nextTo(c,s)&&tripOf(c,day)>=1.8)?small:core).push(s);
      return small.reduce((t,s)=>t+s.hours,0)<=2.1?small.map(s=>s.id):[];
    }
    // Neighbours may share a long day, and one full-day outing always fills a normal day.
    function fits(ids,cap,day,alone){
      const m=mains(ids);if(!m.length)return true;const h=hours(ids,day);if(h<=cap+.01)return true;if(cap<FULL)return false;
      if(m.length===1)return true;
      if(!alone&&h<=12.1){const r=riders(m,day);if(r.length&&fits(m.filter(id=>!r.includes(id)),cap,day,true))return true}
      const one=new Set(m.map(id=>by.get(id).area)).size===1;if(!one)return false;
      const big=Math.max(...m.map(id=>hours([id],day)));
      return h<=9.1||h<=big+2.1&&h<=11.6||h<=big+3.5&&h<=11;
    }
    // One base per night. Tochigi to Hiroshima ("north"), or the other way round ("south").
    function nights(k,alloc,order){
      const seq=(order==='south'?[...MAIN].reverse():MAIN).filter(r=>alloc[r]>0),list=seq.map(r=>[r,alloc[r]]);
      const i=list.findIndex(x=>x[0]===end);
      if(i>=0&&i<list.length-1){const after=list.slice(i+1).map(x=>x[0]),e=list[i];
        if(e[1]<2||after.every(r=>r==='Tochigi'&&end==='Tokyo'||r==='Hiroshima'&&end==='Osaka')){list.splice(i,1);list.push(e)}
        else{e[1]--;list.push([end,1])}}
      const main=list.flatMap(([r,n])=>Array(n).fill(r)),oki=Array(k).fill('Okinawa');
      return end==='Okinawa'?[...main,...oki]:[...oki,...main];
    }
    function skeleton(n){
      return DAYS.map((date,i)=>{
        const prev=i?n[i-1]:null,base=i<N?n[i]:prev;let type='full',cap=FULL;
        if(!i){type='arrive';cap=CAP.arrive??2.5}
        else if(i===N){type='leave';cap=base===end?CAP.leave??(base==='Okinawa'?1.5:2):0}
        else if(prev!==base){type=prev==='Okinawa'||base==='Okinawa'?'fly':'train';cap=type==='fly'?CAP.fly??3:Math.min(5.5,Math.max(2.5,6-hopMin(prev,base)/60*.8))}
        return{i,date,base,from:prev,type,cap,ids:[]};
      });
    }
    const near=(day,s)=>day.type==='full'&&isMain(day.base)&&(NEAR[day.base]||[]).includes(s.region);
    // A stop between two towns, on the day you change hotel.
    const onWay=(day,s)=>day.type==='train'&&isMain(s.region)&&day.base!==s.region&&(day.from===s.region||!!opts.trip&&tripOf(s,day)<=2.2);
    const ctx=day=>day.type==='fly'?null:day;
    const dayHours=d=>hours(d.ids,ctx(d));
    const over=d=>{if(fits(d.ids,d.cap,ctx(d)))return 0;return Math.max(.5,dayHours(d)-d.cap)};
    // picks: [{id,score}] ; pins: {id: dayIndex or -1}
    function plan(picks,n,pins){
      const days=skeleton(n),left=[],todo=[],why={};pins=pins||{};
      const has=new Set(picks.map(p=>p.id)),where={};
      const put=(id,d)=>{days[d].ids.push(id);where[id]=d};
      for(const p of picks){const s=by.get(p.id);if(!s)continue;const pin=pins[p.id];
        if(pin!=null){pin<0||pin>N?(left.push(p.id),why[p.id]='out'):put(p.id,pin)}else todo.push({...p,s})}
      const children=todo.filter(p=>parent.has(p.id)&&has.has(parent.get(p.id)));
      const main=todo.filter(p=>!children.includes(p));
      const sum={};for(const p of main)sum[p.s.area]=(sum[p.s.area]||0)+p.score;
      const rare=s=>s.lastDate?1:0;
      main.sort((a,b)=>rare(b.s)-rare(a.s)||b.score-a.score||isBig(b.s)-isBig(a.s)||sum[b.s.area]-sum[a.s.area]||(a.s.area<b.s.area?-1:a.s.area>b.s.area?1:0)||b.s.hours-a.s.hours||a.id-b.id);
      for(const p of main){
        const s=p.s;let best=-1,bs=-1e9,shut=0,seen=0;
        for(const d of days){
          const way=onWay(d,s),away=d.base!==s.region&&!way;if(away&&!near(d,s))continue;
          seen++;if(!openOn(s,d.date)){shut++;continue}
          if(!fits([...d.ids,p.id],d.cap,ctx(d)))continue;
          const at=d.ids.map(x=>by.get(x));let v=away?-14-3*Math.max(0,tripOf(s,d)-travelOf(s)):way?-3:0;
          if(at.some(x=>nextTo(x,s)))v+=6;
          if(at.some(x=>x.area===s.area))v+=12;else if(at.length)v-=4;
          if(at.some(x=>x.region!==s.region))v-=8;
          const long=hours([...d.ids,p.id],ctx(d));v-=Math.max(0,d.cap-long)*.4;
          // A very long day is for close neighbours, or when nothing else is free.
          if(at.length&&long>9.1&&!at.some(x=>nextTo(x,s)))v-=12*(long-9.1);
          const next=days[d.i+1],flyNext=next&&(next.type==='fly'||next.type==='leave');
          if(flyNext&&(s.area==='Kerama Islands'||/\bdiv(e|ing)\b|ferry|boat|Kudaka|Tsuken/i.test(s.name)))v-=20;
          if(isAirport(s))v+=(s.region==='Okinawa'&&end!=='Okinawa'?d.type==='arrive':d.type==='leave')?20:d.type==='fly'?8:0;
          else if(d.type==='leave'||d.type==='arrive')v-=3;
          if(closed(s,d.date)==='warn')v-=9;
          v-=d.i*.05;
          if(v>bs){bs=v;best=d.i}
        }
        if(best<0){left.push(p.id);why[p.id]=!seen?'region':shut===seen?'closed':'room'}else put(p.id,best);
      }
      // A stop left on another day than its neighbour joins it when that saves the trip there.
      const mate=(a,b)=>a!==b&&(nextTo(a,b)||a.area===b.area);
      for(const p of main){const s=p.s,i=where[p.id];if(i==null||isBig(s)||days[i].ids.some(x=>mate(by.get(x),s)))continue;const from=days[i];
        const rest=from.ids.filter(x=>x!==p.id),was=dayHours(from)-hours(rest,ctx(from));
        const to=days.filter(d=>d!==from&&openOn(s,d.date)&&closed(s,d.date)!=='warn'&&(d.base===s.region||onWay(d,s)||d.base===from.base)&&d.ids.some(x=>mate(by.get(x),s))&&fits([...d.ids,p.id],d.cap,ctx(d))).map(d=>({d,add:hours([...d.ids,p.id],ctx(d))-dayHours(d)})).sort((a,b)=>a.add-b.add)[0];
        if(to&&to.add<was-.2){from.ids=rest;put(p.id,to.d.i)}}
      // A far day trip gives way to a stop on a train day that passes the place, even if a smaller stop has to move.
      for(const p of main){const s=p.s,i=where[p.id];if(i==null||days[i].type!=='full'||days[i].base===s.region)continue;const d=days[i],far=tripOf(s,d);
        const t=days.find(t=>onWay(t,s)&&openOn(s,t.date)&&tripOf(s,t)<far-1);if(!t)continue;
        for(const out of [[],...t.ids.filter(x=>where[x]===t.i&&!(x in pins)).map(x=>[x]),t.ids.filter(x=>!(x in pins))]){const kept=t.ids.filter(x=>!out.includes(x));if(!fits([...kept,p.id],t.cap,ctx(t)))continue;
          const rest=d.ids.filter(x=>x!==p.id);if(!out.every(x=>openOn(by.get(x),d.date)&&(d.base===by.get(x).region||near(d,by.get(x))))||!fits([...rest,...out],d.cap,ctx(d)))continue;
          t.ids=[...kept];d.ids=rest;put(p.id,t.i);for(const x of out)put(x,d.i);break}}
      for(const p of children){const w=where[parent.get(p.id)];if(w==null){left.push(p.id);why[p.id]='room'}else put(p.id,w)}
      for(const d of days)d.ids.sort((a,b)=>{const x=by.get(a),y=by.get(b);return x.area<y.area?-1:x.area>y.area?1:a-b});
      return{days,left,why,nights:n};
    }
    // A pick is worth its votes, and longer outings count for more so big days are not dropped for small stops.
    const worth=(id,sc)=>{const s=by.get(id);return sc*(1+(parent.has(id)?0:Math.min(FULL,s.hours+travelOf(s)))/3)};
    function needDays(picks,region){
      const list=picks.filter(p=>{const s=by.get(p.id);return s&&s.region===region&&DAYS.some(d=>openOn(s,d))});if(!list.length)return 0;
      const bins=[],ids=new Set(list.map(p=>p.id));
      for(const p of [...list].sort((a,b)=>{const x=by.get(a.id),y=by.get(b.id);return isBig(y)-isBig(x)||(x.area<y.area?-1:x.area>y.area?1:0)||y.hours-x.hours})){
        if(parent.has(p.id)&&ids.has(parent.get(p.id)))continue;
        const area=by.get(p.id).area,ok=bins.filter(b=>fits([...b,p.id],FULL)),b=ok.find(b=>b.some(i=>by.get(i).area===area))||ok[0];b?b.push(p.id):bins.push([p.id])}
      return bins.length;
    }
    const empty=()=>Object.fromEntries(MAIN.map(r=>[r,0]));
    // Share m nights by the days each region needs. The last night stays by the airport.
    const capOf=(r,need)=>need[r]?Math.max(need[r]+1,ideal[r]):r===end?1:0;
    const spareOf=(m,need)=>MAIN.some(r=>need[r])||need.any?Math.max(0,m-MAIN.reduce((t,r)=>t+capOf(r,need),0)):0;
    function quick(m,need){
      const a=empty();if(m<=0)return a;
      // More nights than the picks can use: give each region what suits it, then a sample route for the rest.
      let spare=spareOf(m,need);if(spare){for(const r of MAIN)a[r]=capOf(r,need);
        for(const r of SPARE)while(spare&&a[r]<ideal[r]){a[r]++;spare--}
        for(let i=0;spare;i++,spare--)a[SAMPLE[i%SAMPLE.length]]++;return a}
      const tot=MAIN.reduce((t,r)=>t+need[r],0),last=isMain(end)?end:null;
      if(!tot){if(last&&need.any){a[last]=m;return a}const use=last&&m===1?[last]:SAMPLE;for(let i=0;i<m;i++)a[use[i%use.length]]++;return a}
      let left=m;if(last){a[last]=1;left--}
      const q=MAIN.map(r=>({r,want:need[r]/tot*m}));
      while(left-->0){const full=r=>a[r]>=capOf(r,need);q.sort((x,y)=>full(x.r)-full(y.r)||(y.want-a[y.r])-(x.want-a[x.r])||MAIN.indexOf(x.r)-MAIN.indexOf(y.r));a[q[0].r]++}
      return a;
    }
    // Keep hand-set region nights, stretched or trimmed to the nights available.
    function fitAlloc(set,m){const a=empty();let t=0;for(const r of MAIN){a[r]=Math.max(0,Math.round(set[r]||0));t+=a[r]}
      const last=isMain(end)?end:'Tokyo';while(t>m){const r=[...MAIN].sort((x,y)=>a[y]-a[x]||(x===last)-(y===last))[0];a[r]--;t--}
      while(t<m){a[a[last]||!t?last:[...MAIN].sort((x,y)=>a[y]-a[x])[0]]++;t++}return a}
    const needsOf=picks=>{const k='need|'+picks.map(p=>p.id).join();let n=memo.get(k);if(!n){n={any:picks.length>0};for(const r of REGIONS)n[r]=needDays(picks,r);memo.set(k,n)}return n};
    function evalAt(k,picks,order,a){
      const pl=plan(picks,nights(k,a,order)),score=new Map(picks.map(p=>[p.id,p.score])),placed=new Set();
      const total=picks.reduce((t,p)=>t+(by.has(p.id)?worth(p.id,p.score):0),0)||1;let w=0;
      for(const d of pl.days)for(const id of d.ids){w+=worth(id,score.get(id));if(!(parent.has(id)))placed.add(by.get(id).region)}
      pl.alloc=a;pl.k=k;pl.w=w/total;let idle=0,bases=0,missed=0;
      for(const r of MAIN)if(a[r]){bases++;if(!placed.has(r)&&r!==end)idle+=a[r]}
      const need=needsOf(picks),tot=MAIN.reduce((t,r)=>t+need[r],0)||1,m=N-k,spare=spareOf(m,need),aim=spare?quick(m,need):null;pl.spare=spare;if(spare)idle=0;let off=0;for(const r of MAIN){off+=Math.abs(a[r]-(aim?aim[r]:need[r]/tot*m));if(need[r]&&!placed.has(r))missed++}
      pl.v=pl.w-.05*idle-.01*bases-.012*off-.05*missed;return pl;
    }
    // Best plan at a given number of Okinawa nights. "set" holds region nights chosen by hand.
    function at(k,picks,order,set,fast){
      const key=[tripKey,k,order,set?JSON.stringify(set):'',fast?1:0,picks.map(p=>p.id+':'+p.score).join()].join('|');
      if(memo.has(key))return memo.get(key);
      const m=N-k,need=needsOf(picks);let best=evalAt(k,picks,order,set?fitAlloc(set,m):quick(m,need));
      if(!set&&!fast&&picks.length&&m>0){
        const seen=new Set([JSON.stringify(best.alloc)]);
        for(let round=0;round<6;round++){let up=null;
          for(const from of MAIN)if(best.alloc[from])for(const to of MAIN)if(to!==from&&(need[to]||to===end)){
            for(const n of best.alloc[from]>1?[1,best.alloc[from]]:[1]){const a={...best.alloc};a[from]-=n;a[to]+=n;const s=JSON.stringify(a);if(isMain(end)&&!a[end]||seen.has(s))continue;seen.add(s);
              const p=evalAt(k,picks,order,a);if(p.v>(up||best).v+1e-6)up=p}}
          if(!up)break;best=up}}
      if(memo.size>900)memo.clear();memo.set(key,best);return best;
    }
    function suggest(picks,order,set){
      if(!picks.length)return{k:Math.min(N,Math.max(end==='Okinawa'?1:0,Math.round(N*.46))),empty:true,ok:0,main:0};
      const need=needsOf(picks),ok=need.Okinawa,main=MAIN.reduce((t,r)=>t+need[r],0);
      const target=N*(ok+.9)/(ok+main+1.95);let best=null;
      const a=end==='Okinawa'?1:0,z=Math.max(a,Math.min(end==='Okinawa'?N:Math.max(0,N-1),capOf('Okinawa',need)||N));
      for(let k=a;k<=z;k++){const v=at(k,picks,order,set,true).w-.015*(13/N)**2*(k-target)**2;if(!best||v>best.v+1e-9)best={k,v}}
      return{k:best.k,ok,main,plan:at(best.k,picks,order,set)};
    }
    function rainSwaps(day,used,score){
      const out=day.ids.map(i=>by.get(i)).filter(s=>s.setting==='outside');if(!out.length)return[];
      const at=out[0];
      return stops.filter(s=>(s.setting==='inside'||s.setting==='covered')&&s.region===at.region&&s.cat!=='stay'&&s.cost!=='Included'&&!s.advance&&openOn(s,day.date)&&!isBig(s)&&!isAirport(s)&&!used.has(s.id)&&dist(s,at)<25)
        .map(s=>({s,v:(score(s.id)||0)*3+(s.top?2:0)-dist(s,at)*.25+Math.min(s.hours,3)*.5})).sort((a,b)=>b.v-a.v).slice(0,2).map(x=>x.s);
    }
    return{ctx,by,parent,travelOf,isBig,hours,dayHours,fits,over,nights,plan,at,suggest,needDays,rainSwaps,skeleton,setTrip,closed,near,onWay,fitAlloc,reset:()=>memo.clear(),get N(){return N},get DAYS(){return DAYS},get end(){return end}};
  }

  /* Share codes: name + 2 bits per activity, with a check so typos are caught. */
  const PRE='JAPAN1';
  const check=b=>{let h=2166136261;for(const x of b){h^=x;h=Math.imul(h,16777619)>>>0}return h.toString(36).padStart(7,'0').slice(-4)};
  const b64=b=>btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');
  const un64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
  function encode(name,votes){
    const nm=[...new TextEncoder().encode([...name].slice(0,24).join(''))].slice(0,60),ids=Object.keys(votes).map(Number).filter(i=>i>0&&i<2000),max=Math.max(0,...ids);
    const b=new Uint8Array(1+nm.length+2+Math.ceil(max/4));b[0]=nm.length;b.set(nm,1);let o=1+nm.length;b[o++]=max>>8;b[o++]=max&255;
    for(const i of ids)b[o+((i-1)>>2)]|=({l:1,m:2,s:3}[votes[i]]||0)<<(((i-1)&3)*2);
    return PRE+b64(b)+check(b);
  }
  function decode(text){
    const one=raw=>{const c=raw.slice(-4).toLowerCase();let b;try{b=un64(raw.slice(0,-4))}catch(e){return null}
      let o=1+b[0];if(b.length<o+2||check(b)!==c)return null;
      const name=new TextDecoder().decode(b.slice(1,o)).slice(0,24),max=b[o]<<8|b[o+1];o+=2;if(b.length!==o+Math.ceil(max/4))return null;const votes={};
      for(let i=1;i<=max;i++){const v=(b[o+((i-1)>>2)]||0)>>(((i-1)&3)*2)&3;if(v)votes[i]=['','l','m','s'][v]}
      return{name,votes}};
    text=String(text||'');let found=false;
    // as sent, then with line breaks removed, then without anything a phone stuck on the end
    for(const t of [text,text.replace(/\s+/g,'')]){let i=-1;while((i=t.indexOf(PRE,i+1))>=0){found=true;const raw=(t.slice(i+PRE.length).match(/^[\w-]+/)||[''])[0];
      for(let n=raw.length;n>=8;n--){const r=one(raw.slice(0,n));if(r)return r}}}
    return{error:found?'bad':'none'};
  }

  /* Trip setup carried in a link or a small file. */
  const text=(v,n)=>[...String(v??'').replace(/[\u0000-\u001f<>]/g,'').trim()].slice(0,n).join('');
  // How many take the long flights and how many are in Okinawa. null means everyone.
  function cleanPart(o){o=o&&typeof o==='object'?o:{};const n=(v,b)=>{v=Math.round(+v);return v>=1&&v<=b?v:null};return{fly:n(o.fly,11),oki:n(o.oki,11),rooms:n(o.rooms,6)}}
  function cleanSetup(o){
    if(!o||typeof o!=='object'||o.v!==1||!parseDay(o.start))return null;const int=(v,a,b,d)=>{v=Math.round(+v);return Number.isFinite(v)?Math.min(b,Math.max(a,v)):d};
    const seen=new Set(),voters=(Array.isArray(o.voters)?o.voters:[]).map(v=>text(v,24)).filter(v=>v&&!seen.has(v.toLowerCase())&&seen.add(v.toLowerCase())).slice(0,12);
    const b=o.base,lat=b&&+b.lat,lng=b&&+b.lng,okb=b&&Number.isFinite(lat)&&Number.isFinite(lng)&&lat>25.98&&lat<26.95&&lng>127.6&&lng<128.35;
    const stay=StayRules.fromSetup(o.stay);
    const fly=o.fly?FlightRules.clean(o.fly):null;
    const part=cleanPart(o.part);
    return{v:1,...(fly&&fly.home?{fly}:{}),...(part.fly||part.oki?{part}:{}),...(stay?{stay}:{}),title:text(o.title,40)||'Japan trip',start:o.start,nights:int(o.nights,1,30,13),outAirport:AIRPORTS[o.outAirport]?o.outAirport:'HND',adults:int(o.adults,1,12,2),voters:voters.length?voters:['Me'],base:okb?{label:text(b.label,30)||'Start',lat:Math.round(lat*1e4)/1e4,lng:Math.round(lng*1e4)/1e4,free:b.free===true}:null};
  }
  const packSetup=o=>b64(new TextEncoder().encode(JSON.stringify(cleanSetup(o))));
  function readSetup(t){t=String(t||'');const m=/#setup=([\w-]+)/.exec(t);try{return cleanSetup(JSON.parse(m||!/^\s*\{/.test(t)?new TextDecoder().decode(un64(m?m[1]:t.trim())):t))}catch(e){return null}}
  return{FULL,MAIN,REGIONS,NEAR,AIRPORTS,isMain,dist,isAirport,parseDay,iso,create,encode,decode,cleanPart,cleanSetup,packSetup,readSetup};
})();
if(typeof module!=='undefined')module.exports=Logic;
