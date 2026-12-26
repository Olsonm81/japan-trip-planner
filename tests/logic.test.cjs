// Planning, codes, setup links and any-start rides, without a browser. Run: node tests/logic.test.cjs
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const L=require('../src/logic.js'),Rides=require('../src/rides.js'),Trains=require('../src/trains.js');
const html=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),D=JSON.parse(html.match(/<script type="application\/json" id="data">(.*?)<\/script>/s)[1]),S=D.stops,by=new Map(S.map(s=>[s.id,s]));
let n=0;const ok=(c,m)=>{A(c,m);n++},eq=(a,b,m)=>{A.deepEqual(a,b,m);n++};
const R=Rides.create(D.rides,D.roads,S),T=Trains.create(D.trains,D.taxi,S,Rides.cityTaxi),mk=()=>L.create(S,{travel:id=>R.hours(id)??T.hours(id),trip:(id,d)=>T.trip(id,d),hop:(a,b)=>T.hop(a,b).minutes});
let E=mk();const P=ids=>ids.map(id=>({id,score:2})),dayOf=(pl,id)=>pl.days.find(d=>d.ids.includes(id));
/* suggestions */
eq(E.suggest([],'north').k,6,'neutral start');
const beach=E.suggest(P([4,9,17,18,24,89,90,91,11]),'north'),city=E.suggest(P([53,56,67,79,85,81,64,63,70,47,50,84,49]),'north');ok(beach.k>7,'beach '+beach.k);ok(city.k<4,'city '+city.k);
const top=P(S.filter(s=>s.top).map(s=>s.id));let t=Date.now();const all=E.suggest(top,'north');ok(Date.now()-t<1500,'fast enough');
for(let k=0;k<=13;k++)for(const o of ['north','south']){const p=E.at(k,top,o);eq(p.nights.length,13);if(k<13)eq(p.nights[12],'Tokyo','last night by the airport');for(const d of p.days){ok(E.over(d)===0,'day fits');for(const id of d.ids)ok(!['day','dates'].includes(E.closed(by.get(id),d.date)),by.get(id).name+' open')}eq(p.days.reduce((x,d)=>x+d.ids.length,0)+p.left.length,top.length)}
/* T02 sumo only May 9 to 23 */
E.setTrip({start:'2027-05-20',nights:13,end:'Tokyo'});
let p=E.suggest(P([135,18,24,101,90,11,119,31,9]),'north').plan,d=dayOf(p,135);ok(!d||L.iso(d.date)<='2027-05-23','sumo in time');ok(d||p.left.includes(135));
p=E.at(9,P([135,79]),'north');ok(p.left.includes(135),'sumo does not fit late');
E.setTrip({start:'2027-11-01',nights:14,end:'Osaka'});p=E.suggest(P([135,79,67]),'north').plan;ok(p.left.includes(135)&&p.why[135]==='closed','no sumo in November');eq(p.nights.at(-1),'Osaka','ends in Osaka');
/* T03 closing days */
for(const start of ['2027-05-08','2027-05-10','2027-05-12','2027-05-14'])for(const set of [[14,143,144,50,59,133,136,141],[192,191,162,166],[133,143,144,136,192,162,126,14,11]]){E.setTrip({start,nights:13,end:'Tokyo'});const p=E.suggest(P(set),'north').plan;for(const d of p.days)for(const id of d.ids)ok(!(by.get(id).closedDays||[]).includes(d.date.getUTCDay())||by.get(id).closedWarn,`${by.get(id).name} closed on ${d.date}`)}
E.setTrip({start:'2027-05-10',nights:13,end:'Tokyo'});
/* T07 neighbours share a day */
for(const [a,b] of [[101,102],[91,110],[151,152],[146,147]]){const p=E.suggest(P([a,b]),'north').plan;ok(dayOf(p,a)&&dayOf(p,a)===dayOf(p,b),`${by.get(a).name} with ${by.get(b).name}`)}
/* T08 no pointless base */
p=E.suggest(P([17,18,24,25,26,27,30,90,91,56,131,146,148,150,151,67]),'north').plan;for(const r of L.MAIN)if(r!=='Tokyo'&&p.nights.includes(r))ok(p.days.some(d=>d.ids.some(i=>by.get(i).region===r)),'something to do in '+r);
/* T09 rain swaps */
{const day={...E.skeleton(E.nights(3,{Tokyo:10,Tochigi:0,Fuji:0,Kyoto:0,Osaka:0,Hiroshima:0},'north'))[9],ids:[79,80]};for(let i=0;i<14;i++){const sw=E.rainSwaps({...day,date:E.DAYS[i]},new Set,()=>0);for(const s of sw)ok(![135,133,192].includes(s.id)&&E.closed(s,E.DAYS[i])!=='day','swap can be entered')}}
/* nights by hand */
eq(E.fitAlloc({Tokyo:3,Kyoto:3},4),{Tochigi:0,Tokyo:2,Fuji:0,Kyoto:2,Osaka:0,Hiroshima:0},'trim');ok(Object.values(E.fitAlloc({Kyoto:2},9)).reduce((a,b)=>a+b)===9,'stretch');
E.setTrip({start:'2027-05-10',nights:7,end:'Okinawa'});p=E.suggest(P([79,53,11]),'north').plan;eq(p.nights.at(-1),'Okinawa','Naha last when you fly home from there');
/* codes */
const v={1:'l',4:'m',91:'s',160:'l',233:'l'},c=L.encode('Zoë',v);eq(L.decode('My picks: '+c+' ok'),{name:'Zoë',votes:v});
eq(L.decode(c.slice(0,20)+'\n '+c.slice(20)).votes,v,'wrapped');eq(L.decode(c.slice(0,20)+'\n'+c.slice(20)+' love grandma').votes,v,'T20 words after');eq(L.decode(c+'love').votes,v,'T20 joined word');eq(L.decode('JAP\nAN1'+c.slice(6)).votes,v,'T20 broken start');
ok(L.decode(c.slice(0,-3)).error==='bad');ok(L.decode('hello').error==='none');
/* setup round trip */
const su={v:1,title:'Spring <b>trip</b>',start:'2027-05-11',nights:9,outAirport:'KIX',adults:4,voters:['Ana','Bo','ana'],base:{label:'Beach flat',lat:26.45,lng:127.8,free:true}},back=L.readSetup('https://x.test/p#setup='+L.packSetup(su));
eq(back,{v:1,title:'Spring btrip/b',start:'2027-05-11',nights:9,outAirport:'KIX',adults:4,voters:['Ana','Bo'],base:{label:'Beach flat',lat:26.45,lng:127.8,free:true}},'setup');eq(L.readSetup(JSON.stringify(su)),back,'setup file');
for(const bad of ['','#setup=abc','{}','{"v":1,"start":"2027-13-40"}'])eq(L.readSetup(bad),null,'bad setup '+bad);eq(L.cleanSetup({...su,base:{label:'x',lat:35,lng:139}}).base,null,'start must be on Okinawa');
/* rides from any start */
eq([1,1.65,1.66,2,2.01].map(R.meter),[650,650,750,750,850],'meter steps');for(const [km,real] of [[6,2386],[25,8242],[25,9446],[94,28090]]){const q=R.fare(km);ok(q.low<=real&&real<=q.high,`Uber average ${real} for ${km} km`)}
const km=(a,b)=>R.route(a,b).km,town=k=>D.rides.towns.find(t=>t.key===k).at,AIR=D.rides.airport,near=(x,y,tol,m)=>ok(Math.abs(x-y)<=y*tol,`${m}: ${x.toFixed(1)} against ${y}`);
near(km(AIR,town('okinawa-city')),28,.12,'airport to Okinawa City');near(km(AIR,[by.get(101).lat,by.get(101).lng]),90,.08,'airport to Churaumi');near(km(town('naha'),town('nago')),65,.08,'Naha to Nago');
ok(Object.keys(D.roads.nodes).length>=60,'road graph');let r1=0;for(const t of [...D.rides.towns.map(x=>x.at),[26.1,127.7],[26.85,128.25],[26.45,127.8]]){R.setStart(t,'Here');for(const s of S.filter(s=>s.region==='Okinawa')){const q=R.get(s.id);ok(q&&q.minutes>0&&q.roadKm>=.5&&q.roadKm<140&&q.low<q.mid&&q.mid<q.high&&q.night.mid>=q.mid,s.name+' from '+t);const w=q.waypoints;eq(w[0],t);const e=q.ferry?q.ferry.at:w.at(-1);ok(q.ferry||Math.hypot(e[0]-s.lat,e[1]-s.lng)<.004,'ends at '+s.name);const crow=Rides.km(t,e);ok(q.roadKm>=crow*.95-.5&&q.roadKm<=crow*3+6,`${s.name}: road ${q.roadKm} km, straight ${crow.toFixed(1)}`)}r1++}
R.setStart(town('naha'),'Naha');const a=R.get(101).mid;R.setStart(town('nago'),'Nago');ok(R.get(101).mid<a*.6,'price follows the start');
const ch=R.chain([11,13]);ok(ch.legs.length===3&&ch.legs[0].from==='Nago'&&ch.legs[2].to==='Nago','day chain');eq(R.chain([]),null);ok(R.chain([],'home','airport').legs[0].to==='Naha Airport');
eq([[1,0],[0,-1],[-1,0],[0,1],[1,-1]].map(a=>Rides.frame(...a)),[0,4,8,12,2],'frame by heading');
/* trains */
if(T.on){for(const s of S.filter(s=>s.region!=='Okinawa')){const g=T.get(s.id);ok(g,'train data for '+s.id+' '+s.name);ok(g.minutes>=0&&g.minutes<240&&g.fare>=0&&g.fare<12000,s.name+' '+g.fare);ok(g.path.length>=1&&g.path.every(q=>q.every(Number.isFinite)),'path '+s.name)}
  const h=T.hop('Tokyo','Kyoto');ok(h.fare>11000&&h.fare<17000&&h.minutes>110&&h.minutes<200,`Tokyo to Kyoto ${h.fare} ${h.minutes}`);for(const a of L.MAIN)for(const b of L.MAIN)if(a!==b)ok(T.hop(a,b).fare>0,`${a} to ${b} priced`);
  for(const r of ['Tokyo','Osaka'])ok(T.fly('Okinawa',r),'flight to '+r)}
else console.log('no trains.json yet, train checks skipped');
/* data */
ok(!by.has(10)&&!by.has(45),'duplicates merged');for(const i of [118,141,187,137,88])eq(by.get(i).cost,'Food');ok(by.get(125).fee>0,'Kudaka is not free');ok(!/\u2014/.test(JSON.stringify([D.rides,S.map(s=>({...s,video:0}))])),'plain punctuation');ok(!/mean[s]? May|May 1[4-9]-20|first island choice/i.test(JSON.stringify(S)),'no leftovers');
console.log(n,'logic checks passed',{beach:beach.k,city:city.k,top:all.plan.nights.join(' ')});
