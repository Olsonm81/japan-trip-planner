/* Where to stay in Okinawa: hotel areas, prices and the best one for a plan. Pure sums, no page access.
   stay: {area, hotel, tier}. An empty area means nothing is chosen yet. */
const Stay=(()=>{
  const TIERS=['low','mid','high'],int=(v,a,b)=>{const n=Math.round(+v);return v===''||v==null||!Number.isFinite(n)?null:Math.min(b,Math.max(a,n))};
  function create(D){
    const list=D&&D.areas||[],by=new Map(list.map(a=>[a.key,a])),area=s=>s&&by.get(s.area)||null,hotel=s=>{const a=area(s);return a&&a.hotels.find(h=>h.key===s.hotel)||null};
    function clean(o){o=o&&typeof o==='object'?o:{};const s={area:by.has(o.area)?o.area:'',hotel:'',tier:TIERS.includes(o.tier)?o.tier:'mid'};if(hotel({...s,hotel:o.hotel}))s.hotel=o.hotel;return s}
    const price=s=>{const a=area(s),h=hotel(s);return h&&h.price||(a?a[s.tier]:null)};
    // Rides start at the hotel. From the islands they start at the port on the main island.
    function base(s){const a=area(s),h=hotel(s);if(!a)return null;const p=a.start||(h||a).at;return{label:a.port||(h?h.name:a.short),lat:p[0],lng:p[1]}}
    const pin=s=>{const a=area(s),h=hotel(s);return a?{label:h?h.name:a.short,at:(h||a).at}:null};
    const park=s=>{const a=area(s),h=hotel(s);return h&&h.park!=null?h.park:a?a.park||0:0};
    // Part of the setup link. The nightly price and rooms travel too.
    const pack=(s,y,rooms)=>area(s)?{area:s.area,...(s.hotel?{hotel:s.hotel}:{}),tier:s.tier,price:y,rooms}:null;
    // Lowest hotel plus rides. rides(area) gives the ride cost for the whole stay. Islands need a boat each way, so they are left out.
    function rank(tier,rooms,nights,rides){return list.map(a=>{const hotel=a[tier]*rooms*nights,r=a.port?null:Math.round(rides(a));return{key:a.key,hotel,rides:r,total:r==null?null:hotel+r}}).sort((x,y)=>(x.total==null)-(y.total==null)||x.total-y.total)}
    return{list,area,hotel,clean,price,park,base,pin,pack,rank}}
  const word=v=>typeof v==='string'&&/^[a-z0-9-]{2,24}$/.test(v);
  // Checks what a setup link says, without knowing the areas.
  function fromSetup(o){if(!o||typeof o!=='object'||!word(o.area))return null;return{area:o.area,...(word(o.hotel)?{hotel:o.hotel}:{}),tier:TIERS.includes(o.tier)?o.tier:'mid',price:int(o.price,0,999999),rooms:int(o.rooms,1,6)||1}}
  return{create,fromSetup,TIERS};
})();
if(typeof module!=='undefined')module.exports=Stay;
