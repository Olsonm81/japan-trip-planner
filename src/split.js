/* Splitting shared costs. Pure sums in whole yen, no page access, so it can be tested on its own.
   A cost: {id, what, amt, cur:'y'|'d', by:person id, for:[person ids], ride?:ride key}. A ride: {key, yen}. */
const Split=(()=>{
  const CUR=['y','d'];
  const yen=(c,rate)=>Math.round(c.cur==='d'?c.amt*rate:c.amt);
  // Equal shares that add up to the exact amount. The odd yen go to the first people.
  function shares(total,ids){const n=ids.length,b=Math.floor(total/n),x=total-b*n;return Object.fromEntries(ids.map((id,i)=>[id,b+(i<x?1:0)]))}
  const zero=ids=>Object.fromEntries(ids.map(i=>[i,0]));
  function balances(costs,ids,rate){
    const paid=zero(ids),owes=zero(ids),net=zero(ids);let total=0;
    for(const c of costs){const y=yen(c,rate),s=shares(y,ids.filter(i=>c.for.includes(i)));total+=y;paid[c.by]+=y;for(const i in s)owes[i]+=s[i]}
    for(const i of ids)net[i]=paid[i]-owes[i];return{paid,owes,net,total}}
  // Who pays whom, from the largest debt to the largest credit, so few payments are needed.
  function settle(net){
    const up=[],down=[],out=[];for(const id in net)if(net[id]>0)up.push({id,y:net[id]});else if(net[id]<0)down.push({id,y:-net[id]});
    const big=(a,b)=>b.y-a.y;while(up.length&&down.length){up.sort(big);down.sort(big);const a=down[0],b=up[0],y=Math.min(a.y,b.y);out.push({from:a.id,to:b.id,yen:y});a.y-=y;b.y-=y;if(!a.y)down.shift();if(!b.y)up.shift()}
    return out}
  /* Give each ride to one payer so everyone ends up close to even. fixed: {ride key: person} chosen by hand.
     start: what each person is already ahead by, or nothing to look at the rides alone. */
  function assign(rides,ids,fixed={},start){
    const sum={...zero(ids),...start},of={},free=[];
    for(const r of rides)if(ids.includes(fixed[r.key])){of[r.key]=fixed[r.key];sum[fixed[r.key]]+=r.yen}else free.push(r);
    free.sort((a,b)=>b.yen-a.yen);const low=()=>ids.reduce((a,b)=>sum[b]<sum[a]?b:a);
    for(const r of free){const p=low();of[r.key]=p;sum[p]+=r.yen}
    // Move or swap single rides while that brings two people closer together.
    for(let go=true,n=0;go&&n<200;n++){go=false;
      search:for(const a of ids)for(const b of ids){const gap=sum[a]-sum[b];if(gap<=0)continue;
        for(const r of free){if(of[r.key]!==a)continue;for(const s of [null,...free.filter(s=>of[s.key]===b)]){const d=r.yen-(s?s.yen:0);if(d>0&&Math.abs(gap-2*d)<gap){of[r.key]=b;if(s)of[s.key]=a;sum[a]-=d;sum[b]+=d;go=true;break search}}}}}
    const pay=zero(ids);for(const r of rides)pay[of[r.key]]+=r.yen;const total=rides.reduce((t,r)=>t+r.yen,0),fair=shares(total,ids),net=zero(ids);for(const i of ids)net[i]=pay[i]-fair[i];
    return{of,pay,fair,net,total}}
  function clean(o,ids){
    const text=(v,n)=>[...String(v??'').trim()].slice(0,n).join(''),used=new Set(),costs=[];
    for(const c of Array.isArray(o.costs)?o.costs.slice(0,500):[]){if(!c||typeof c!=='object')continue;
      const cur=CUR.includes(c.cur)?c.cur:'y',amt=Math.round(+c.amt*(cur==='d'?100:1))/(cur==='d'?100:1),who=ids.filter(i=>Array.isArray(c.for)&&c.for.includes(i));
      if(!(amt>0&&amt<=99999999)||!ids.includes(c.by)||!who.length)continue;let id=/^\w{1,16}$/.test(c.id)?c.id:'c'+costs.length;while(used.has(id))id+='x';used.add(id);
      costs.push({id,what:text(c.what,60)||'Shared cost',amt,cur,by:c.by,for:who,...(c.ride?{ride:text(c.ride,120)}:{})})}
    const pay={};if(o.ridePay&&typeof o.ridePay==='object')for(const k of Object.keys(o.ridePay).slice(0,300))if(ids.includes(o.ridePay[k]))pay[text(k,120)]=o.ridePay[k];
    return{costs,ridePay:pay,rideAll:!!o.rideAll}}
  return{yen,shares,balances,settle,assign,clean};
})();
if(typeof module!=='undefined')module.exports=Split;
