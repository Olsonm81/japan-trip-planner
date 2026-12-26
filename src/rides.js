/* Ride estimates on Okinawa main island from any starting point.
   A small road graph (roads.json) gives distance and time, the taxi meter in rides.json gives the fare.
   No page access, so it can be tested on its own. */
const Rides=(()=>{
  const rad=Math.PI/180;
  const km=(a,b)=>{const x=(b[1]-a[1])*rad*Math.cos((a[0]+b[0])/2*rad),y=(b[0]-a[0])*rad;return 6371*Math.hypot(x,y)};
  const BOX=[25.98,26.95,127.6,128.35],onIsland=p=>p[0]>BOX[0]&&p[0]<BOX[1]&&p[1]>BOX[2]&&p[1]<BOX[3];
  function network(G){
    const N=G.nodes,adj={};for(const k in N)adj[k]=[];
    const edges=G.edges.map(([a,b,c],i)=>{const d=km(N[a],N[b])*G.bend[c],m=d/G.speed[c]*60;adj[a].push({to:b,d,m,c});adj[b].push({to:a,d,m,c});return{a,b,c,d,m}});
    // closest point on any ordinary road
    function snap(p){let best=null;const kx=Math.cos(p[0]*rad);
      for(const e of edges){if(e.c==='e')continue;const A=N[e.a],B=N[e.b],ax=A[1]*kx,bx=B[1]*kx,dx=bx-ax,dy=B[0]-A[0],t=Math.min(1,Math.max(0,((p[1]*kx-ax)*dx+(p[0]-A[0])*dy)/((dx*dx+dy*dy)||1))),q=[A[0]+dy*t,A[1]+(B[1]-A[1])*t],d=km(p,q);
        if(!best||d<best.off-1e-9)best={e,t,p:q,off:d}}return best}
    // shortest by time from a snapped point to every node; each expressway entry costs a few minutes
    function tree(s){const D={},open=new Map(),add=(k,st)=>{const o=open.get(k);if(D[k]||o&&o.m<=st.m)return;open.set(k,st)};
      add(s.e.a+'|n',{m:s.e.m*s.t,d:s.e.d*s.t,x:0,n:s.e.a,prev:null});add(s.e.b+'|n',{m:s.e.m*(1-s.t),d:s.e.d*(1-s.t),x:0,n:s.e.b,prev:null});
      while(open.size){let k=null,v=null;for(const[a,b]of open)if(!v||b.m<v.m){k=a;v=b}open.delete(k);D[k]=v;const on=k.endsWith('|e');
        for(const e of adj[v.n]){const ex=e.c==='e';add(e.to+(ex?'|e':'|n'),{m:v.m+e.m+(ex&&!on?G.gateMinutes:0),d:v.d+e.d,x:v.x+(ex?e.d:0),n:e.to,prev:k})}}
      return D}
    function route(a,b,cache){const s=snap(a),t=snap(b),off=(s.off+t.off)*1.25,om=off/20*60;const D=cache||tree(s);let best=null;
      if(s.e===t.e){const f=Math.abs(s.t-t.t);best={m:s.e.m*f,d:s.e.d*f,x:0,path:[]}}
      for(const[n,f]of[[t.e.a,t.t],[t.e.b,1-t.t]])for(const w of['|n','|e']){const v=D[n+w];if(!v)continue;const m=v.m+t.e.m*f;if(!best||m<best.m)best={m,d:v.d+t.e.d*f,x:v.x,end:n+w}}
      const mid=[];for(let k=best.end;k;k=D[k].prev)mid.unshift(N[D[k].n]);
      const path=[a,s.p,...mid,t.p,b].filter((p,i,r)=>!i||km(p,r[i-1])>.05);if(path.length<2)path.push(b);
      return{km:best.d+off,minutes:best.m+om,express:best.x,path}}
    return{snap,tree,route}
  }
  function create(R,roads,stops){
    const M=R.meter,by=new Map(stops.map(s=>[s.id,s])),r100=v=>Math.round(v/100)*100,net=network(roads),AIR=R.airport;
    // The regulated meter: a starting fare, then a fixed step for each part of the distance.
    const meter=d=>M.start+Math.max(0,Math.ceil((d*1000-M.startMeters)/M.stepMeters-1e-9))*M.step;
    const fare=(d,night)=>{const m=meter(d)*M.traffic*(night?M.night:1);return{low:r100(m*M.low),high:r100(m*M.high),mid:r100(m)}};
    const toll=x=>x<1?0:Math.round((R.toll.base+R.toll.perKm*x)/10)*10;
    let start={p:R.towns[0].at,label:R.towns[0].name},trunk=null,memo=new Map(),between=new Map(),trees=new Map();
    // Roads out of a point, worked out once. A leg can use the roads from either end.
    const from=p=>{const k=p.join();if(!trees.has(k))trees.set(k,net.tree(net.snap(p)));return trees.get(k)};
    function setStart(p,label){start={p:onIsland(p)?p:R.towns[0].at,label:label||'Start'};trunk=net.tree(net.snap(start.p));memo.clear();between.clear()}
    setStart(start.p,start.label);
    const covered=id=>{const s=by.get(id);return!!s&&s.region==='Okinawa'};
    const boat=id=>R.boats[id]||null;
    // Where the car stops. For islands that is the port on the main island.
    const place=id=>{const f=boat(id);if(f)return f.at;const s=by.get(id);return[s.lat,s.lng]};
    function get(id){id=+id;if(!covered(id))return null;if(memo.has(id))return memo.get(id);
      const r=net.route(start.p,place(id),trunk),roadKm=Math.max(.5,Math.round(r.km*2)/2),f=boat(id),q={...fare(roadKm),id,roadKm,minutes:Math.max(3,Math.round(r.minutes)),waypoints:r.path,tollYen:toll(r.express),far:roadKm>45,ferry:f||undefined,night:fare(roadKm,true)};
      q.tier=q.mid<4000?0:q.mid<=10000?1:2;memo.set(id,q);return q}
    const leg=(a,b)=>{const k=a+'|'+b;if(between.has(k))return between.get(k);const back=!trees.has(a.join())&&trees.has(b.join()),r=back?net.route(b,a,from(b)):net.route(a,b,from(a)),v={km:r.km,minutes:r.minutes,toll:toll(r.express),path:back?[...r.path].reverse():r.path};between.set(k,v);return v};
    // One day of rides as a single loop. from and to are "home" (where you sleep) or "airport". Short hops are walked.
    // asis keeps the stops in the order given. Without it the nearest stop comes next. at: the stop a leg arrives at.
    function chain(ids,from='home',to='home',asis=false){
      const todo=ids.filter(covered).map(id=>({id,p:place(id),name:boat(id)?boat(id).port:by.get(id).name})),legs=[];
      if(!todo.length&&from===to)return null;
      const end=n=>n==='airport'?{p:AIR,name:'Naha Airport'}:{p:start.p,name:start.label};let at=end(from);
      const go=n=>{const d=km(at.p,n.p);if(d<R.walkKm){if(asis&&d>.05)legs.push({from:at.name,to:n.name,at:n.id,walk:true,km:0,minutes:d*1.3/4.5*60,toll:0,low:0,high:0,mid:0,path:[at.p,n.p]});at=n;return}
        const l=leg(at.p,n.p);legs.push({from:at.name,to:n.name,at:n.id,km:l.km,minutes:l.minutes,toll:l.toll,path:l.path,...fare(l.km)});at=n};
      while(todo.length){if(!asis)todo.sort((a,b)=>km(at.p,a.p)-km(at.p,b.p));go(todo.shift())}
      go(end(to));if(!legs.length)return null;
      const sum=k=>legs.reduce((t,l)=>t+l[k],0);return{legs,low:sum('low'),high:sum('high'),mid:sum('mid'),toll:sum('toll'),km:sum('km'),minutes:sum('minutes')};
    }
    // Hours there and back from the start, with any boat, for the day planner.
    const hours=id=>{const q=get(id);if(!q)return null;const s=by.get(id);return Math.round((q.minutes*2/60+(q.ferry&&q.ferry.hours||0))*10)/10};
    const cars=n=>Math.max(1,Math.ceil(n/M.seats));
    return{get,fare,meter,chain,cars,setStart,hours,route:(a,b)=>net.route(a,b),get start(){return start}};
  }
  // Taxi on the mainland: meter from taxi.json, same traffic margin.
  const cityTaxi=(t,d)=>{if(!t||!(d>0))return null;const m=t.startFare+Math.max(0,Math.ceil((d-t.startKm)*1000/t.stepM-1e-9))*t.stepFare;return Math.round(m*1.1/100)*100};
  // Sprite frame for a screen heading. Frame 0 faces right and frames turn counter-clockwise. Screen y points down.
  const frame=(dx,dy,n=16)=>((Math.round(Math.atan2(-dy,dx)/(2*Math.PI/n))%n)+n)%n;
  return{create,network,km,onIsland,cityTaxi,frame};
})();
if(typeof module!=='undefined')module.exports=Rides;
