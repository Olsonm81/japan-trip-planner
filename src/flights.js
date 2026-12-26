/* Flights to Japan, between Okinawa and the mainland, and home. Estimates only. No page access, so it can be tested on its own. */
const Flights=(()=>{
  const VIA=['HND','KIX'];
  const time=t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t||'')?t:'',hour=t=>+t.slice(0,2)+t.slice(3)/60;
  // home: airport code, or '' while no flights are set. via: mainland airport on the Okinawa flight. fare: real price per person in dollars, or null.
  function clean(o){o=o&&typeof o==='object'?o:{};const f=o.fare===''||o.fare==null?null:Math.round(+o.fare);
    return{home:/^[A-Z]{3}$/.test(o.home||'')?o.home:'',via:VIA.includes(o.via)?o.via:'HND',fare:Number.isFinite(f)&&f>=0&&f<=20000?f:null,land:time(o.land),hop:time(o.hop),off:time(o.off)}}
  const TYPICAL={OKA:'20:30',HND:'15:30',NRT:'15:30',KIX:'16:30',HIJ:'19:00'};
  // The airports in order. okiFirst: the trip starts in Okinawa. oki: any night there at all.
  function route(f,out,okiFirst,oki){
    if(!f.home)return[];if(!oki)return[[f.home,f.via],[out,f.home]];
    return okiFirst?[[f.home,'OKA'],...(out==='OKA'?[]:[['OKA',f.via]]),[out,f.home]]:[[f.home,f.via],[f.via,'OKA'],[out,f.home]]}
  // Half of each round trip, plus the short flight. Busy months cost more.
  function estimate(D,f,legs,busy){
    const a=D.airports[f.home],g=a&&D.groups[a[1]];if(!g||!legs.length)return null;const half=c=>g[c]||g.oka,x=busy?D.busy:1,long=[legs[0][1],legs[legs.length-1][0]].map(c=>half(c==='OKA'?'oka':c)),dom=legs.length>2?D.domestic[f.via]:[0,0,0];
    const at=(i,m)=>Math.round((long.reduce((t,r)=>t+r[i]/2,0)*m+dom[i])/10)*10;return{low:at(0,1),mid:at(1,x),high:at(2,x),label:g.label}}
  // Which end of the flight inside Japan has time for plans.
  const side=f=>{const h=f.hop?hour(f.hop):10;return h-2-9>18-h-4.3?'before':'after'};
  // Hours left for plans on the days you fly. null means nothing is known.
  function room(f,legs){
    if(!legs.length)return{arrive:null,fly:null,leave:null};const cut=(v,m)=>Math.round(Math.max(0,Math.min(m,v))*2)/2,land=hour(f.land||TYPICAL[legs[0][1]]||'15:30');
    const hop=f.hop?hour(f.hop):10;
    return{arrive:cut(21-land-2,2.5),fly:legs.length>2?cut(Math.max(hop-2-9,18-hop-4.3),5):null,leave:f.off?cut(hour(f.off)-3-9,4):null}}
  return{VIA,TYPICAL,clean,route,estimate,room,side};
})();
if(typeof module!=='undefined')module.exports=Flights;
