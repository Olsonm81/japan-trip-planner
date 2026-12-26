/* Uber or rental car on Okinawa main island. Pure sums, no page access, so it can be tested on its own.
   days: [{date:"YYYY-MM-DD", chain: result of Rides.chain or null, stops:[ids]}], one for each day that touches Okinawa. */
const Drive=(()=>{
  const KEYS={compact:[0,99999],van:[0,99999],cover:[0,9999],gas:[50,500],kmlCompact:[4,40],kmlVan:[4,40],town:[0,9999],port:[0,9999],night:[0,9999],seats:[0,6],seat:[0,9999],drivers:[1,6],permit:[0,200]};
  function clean(o,D){
    o=o&&typeof o==='object'?o:{};const a={};for(const k in KEYS){const v=(o.a||{})[k];if(v!==''&&v!=null&&Number.isFinite(+v)&&(+v!==D[k]||k==='night'))a[k]=Math.min(KEYS[k][1],Math.max(KEYS[k][0],+v))}
    const strs=(l,re,n)=>Array.isArray(l)?[...new Set(l.filter(x=>typeof x==='string'&&re.test(x)))].slice(0,n):[];
    const days=strs(o.days,/^\d{4}-\d\d-\d\d$/,31);
    return{mode:o.mode==='rent'?'rent':'uber',van:o.van===true?true:o.van===false?false:null,days:days.length?days:null,done:strs(o.done,/^[a-z]{2,8}$/,60),a}}
  function create(D,R,by){
    const box=D.townBox,isTown=id=>{const s=by.get(id);return!!s&&s.lat>box[0]&&s.lat<box[1]&&s.lng>box[2]&&s.lng<box[3]};
    const vals=o=>({...D.defaults,...o.a}),size=(o,people)=>o.van==null?people>4:o.van;
    // A compact seats 5, but 4 with bags. A minivan takes 7 with small bags.
    const cars=(o,people)=>Math.max(1,Math.ceil(people/(size(o,people)?7:5)));
    const fuel=(o,people,km)=>{const v=vals(o);return km/(size(o,people)?v.kmlVan:v.kmlCompact)*v.gas};
    const park=(o,ids)=>{const v=vals(o);let port=0,t=0;for(const id of ids){const f=R.ferry(id);if(f)port=v.port;else if(isTown(id))t++}return port+t*v.town};
    // One way to a single place: fuel and toll.
    function trip(o,people,id){const q=R.get(id);if(!q)return null;const c=cars(o,people);return{cars:c,km:q.roadKm,minutes:q.minutes,fuel:Math.round(fuel(o,people,q.roadKm)/10)*10*c,toll:q.tollYen*c,park:park(o,[id])*c,yen:(Math.round(fuel(o,people,q.roadKm)/10)*10+q.tollYen)*c,ferry:q.ferry}}
    const rented=(o,days)=>{const all=days.map(d=>d.date);if(!o.days)return new Set(all);const s=new Set(all.filter(d=>o.days.includes(d)));return s.size?s:new Set(all)};
    const uberDay=(d,people)=>d.chain?(d.chain.mid+d.chain.toll)*R.cars(people):0;
    function rentDay(o,people,d,last){const v=vals(o),c=cars(o,people),x={hire:(size(o,people)?v.van:v.compact)*c,cover:v.cover*c,fuel:d.chain?Math.round(fuel(o,people,d.chain.km)/10)*10*c:0,toll:d.chain?d.chain.toll*c:0,park:(park(o,d.stops)+(last?0:v.night))*c,km:d.chain?d.chain.km:0};
      x.running=x.fuel+x.toll+x.park;x.yen=x.hire+x.cover+x.running;return x}
    function compare(o,people,days,rate){
      const v=vals(o),on=rented(o,days),sum={hire:0,cover:0,fuel:0,toll:0,park:0,km:0},by$={};let uber=0,rest=0,rent=0,runs=0,prev=false;
      days.forEach((d,i)=>{const u=uberDay(d,people);uber+=u;const r=on.has(d.date);if(r){const x=rentDay(o,people,d,i===days.length-1);for(const k in sum)sum[k]+=x[k];rent+=x.yen;by$[d.date]=x;if(!prev)runs++}else rest+=u;prev=r});
      const seat=v.seats*v.seat*runs,permit=Math.round(v.drivers*v.permit*rate),once=days.length?seat+permit:0;
      return{uber,rest,n:on.size,of:days.length,runs,cars:cars(o,people),van:size(o,people),sum,seat,permit,once,rental:rent+once,total:rent+once+rest,save:uber-(rent+once+rest),days:by$,on}}
    // Days where Uber would cost more than keeping the car.
    const worth=(o,people,days)=>days.filter((d,i)=>uberDay(d,people)>rentDay(o,people,d,i===days.length-1).yen).map(d=>d.date);
    const run=(o,people,km)=>Math.round(fuel(o,people,km)/10)*10*cars(o,people);
    return{vals,size,cars,trip,run,rented,compare,worth,uberDay,rentDay,park}}
  // Dates for the permit, counted back from the first drive.
  function timeline(first){const d=new Date(first+'T00:00:00Z'),m=n=>{const x=new Date(d),k=x.getUTCDate();x.setUTCDate(1);x.setUTCMonth(x.getUTCMonth()+n);x.setUTCDate(Math.min(k,new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+1,0)).getUTCDate()));return x},w=n=>new Date(d.getTime()-n*7*864e5);
    return{open:m(-6),mail:w(8),online:w(4),branch:w(2),first:d}}
  return{clean,create,timeline,KEYS};
})();
if(typeof module!=='undefined')module.exports=Drive;
