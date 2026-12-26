// Flights, sums only. Run: node tests/flights.test.cjs
const A=require('node:assert/strict'),F=require('../src/flights.js'),D=require('../flights.json');let n=0;const eq=(a,b,m)=>{A.deepEqual(a,b,m);n++},ok=(c,m)=>{A(c,m);n++};
eq(F.clean({home:'<b>',via:'XXX',fare:-4,land:'25:00'}),{home:'',via:'HND',fare:null,land:'',hop:'',off:''});eq(F.clean({home:'SEA',via:'KIX',fare:'1500',land:'09:30'}).fare,1500);
const f=F.clean({home:'SEA',via:'KIX'});eq(F.route(f,'HND',true,true),[['SEA','OKA'],['OKA','KIX'],['HND','SEA']]);eq(F.route(f,'HND',true,false),[['SEA','KIX'],['HND','SEA']]);eq(F.route(f,'OKA',true,true),[['SEA','OKA'],['OKA','SEA']]);eq(F.route(F.clean(),'HND',true,true),[]);
for(const h in D.airports)for(const via of F.VIA)for(const out of ['HND','NRT','KIX']){if(!D.groups[D.airports[h][1]])continue;const x=F.clean({home:h,via}),e=F.estimate(D,x,F.route(x,out,true,true),true);ok(e&&e.low>300&&e.low<e.mid&&e.mid<e.high&&e.high<6000,h+via+out)}
eq(F.estimate(D,F.clean({home:'QQQ'}),[['QQQ','OKA'],['OKA','HND'],['HND','QQQ']]),null);
const L=F.route(f,'HND',true,true);ok(F.room(F.clean({...f,land:'09:00'}),L).arrive===2.5&&F.room(F.clean({...f,land:'21:30'}),L).arrive===0);eq(F.side(F.clean({hop:'19:00'})),'before');eq(F.side(F.clean({hop:'09:00'})),'after');ok(F.room(F.clean({...f,off:'11:00'}),L).leave===0);
console.log(n+' flight checks passed, 0 failed');
