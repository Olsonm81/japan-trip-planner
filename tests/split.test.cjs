// Sums for shared costs. Run: node tests/split.test.cjs
const S=require('../src/split.js'),assert=require('assert');let n=0;const eq=(a,b,m)=>{assert.deepStrictEqual(a,b,m);n++},ok=(v,m)=>{assert(v,m);n++};
eq(S.shares(10000,['a','b','c']),{a:3334,b:3333,c:3333});eq(S.shares(80000,['a','b']),{a:40000,b:40000});
const hotel={id:'1',what:'Hotel',amt:90000,cur:'y',by:'a',for:['a','b','c']};
let b=S.balances([hotel],['a','b','c'],150);eq(b.net,{a:60000,b:-30000,c:-30000});eq(S.settle(b.net),[{from:'b',to:'a',yen:30000},{from:'c',to:'a',yen:30000}]);
b=S.balances([{...hotel,amt:100.5,cur:'d',for:['b']}],['a','b'],150);eq(b.net,{a:15075,b:-15075});
b=S.balances([hotel,{...hotel,by:'b',amt:30000},{...hotel,by:'c',amt:60000}],['a','b','c'],150);eq(b.net,{a:30000,b:-30000,c:0});eq(S.settle(b.net).length,1);
let a=S.assign([{key:'x',yen:5000},{key:'y',yen:3000},{key:'z',yen:2000}],['a','b']);eq(a.pay.a,5000);eq(a.pay.b,5000);eq(S.settle(a.net),[]);
a=S.assign([{key:'x',yen:5000},{key:'y',yen:3000}],['a','b'],{x:'b',y:'b'});eq(a.pay,{a:0,b:8000});eq(S.settle(a.net),[{from:'a',to:'b',yen:4000}]);
a=S.assign([{key:'x',yen:5000},{key:'y',yen:3000}],['a','b'],{},{a:9000,b:-9000});eq(a.pay,{a:0,b:8000});
eq(S.assign([],['a','b']).total,0);
let seed=7;const rnd=k=>(seed=seed*16807%2147483647)%k;
for(let t=0;t<400;t++){const ids=['a','b','c','d'].slice(0,2+rnd(3)),rides=Array.from({length:rnd(16)},(_,i)=>({key:'r'+i,yen:500+rnd(200)*100}));a=S.assign(rides,ids);const sum=o=>Object.values(o).reduce((x,y)=>x+y,0),max=Math.max(0,...rides.map(r=>r.yen)),v=Object.values(a.pay);
  ok(sum(a.pay)===a.total&&sum(a.net)===0&&rides.every(r=>ids.includes(a.of[r.key])));ok(Math.max(...v)-Math.min(...v)<=max,'spread is at most one ride');
  const net={...a.net};for(const p of S.settle(a.net)){net[p.from]+=p.yen;net[p.to]-=p.yen}ok(Object.values(net).every(x=>x===0));ok(S.settle(a.net).length<ids.length)}
const dirty=S.clean({costs:[hotel,{...hotel,by:'zz'},{...hotel,amt:-5},{...hotel,amt:'x'},{...hotel,for:['q']},null,hotel],ridePay:{k:'a',j:'nobody'},rideAll:1},['a','b','c']);
eq(dirty.costs.length,2);ok(dirty.costs[0].id!==dirty.costs[1].id);eq(dirty.ridePay,{k:'a'});eq(S.clean({},['a']),{costs:[],ridePay:{},rideAll:false});
console.log(n+' split sums passed, 0 failed');
