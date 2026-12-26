// "Play our trip" must not swap the map background on and off. Street tiles are faked. Run: node tests/flicker.mjs
import A from 'node:assert/strict';import {serve,launch} from './lib.mjs';
const S=await serve(),B=await launch(),PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==','base64');let fails=0;
async function run(ids,size,sat){
  const c=await B.newContext({viewport:size}),p=await c.newPage();let asked=0;await c.route(/^https:/,async r=>{if(!/cyberjapandata/.test(r.request().url()))return r.abort();asked++;await new Promise(z=>setTimeout(z,60));r.fulfill({contentType:'image/png',body:PNG}).catch(()=>{})});
  await c.addInitScript(()=>localStorage.setItem('japan-planner-tour-seen','1'));await p.goto(S.url);await p.waitForTimeout(500);await p.click('#w3');
  await p.evaluate(([ids,sat])=>{const s=TripPlanner.state;s.people[0].votes=Object.fromEntries(ids.map(i=>[i,'l']));s.sample=false;s.sat=sat;s.view='map';localStorage.setItem('japan-trip-planner-v2',JSON.stringify(TripPlanner.store))},[ids,sat]);await p.reload();await p.waitForTimeout(700);
  await p.click('[data-playtrip]');
  const r=await p.evaluate(ms=>new Promise(done=>{const t0=performance.now(),log=[];let was=null;const f=()=>{const n=[...document.querySelectorAll('#map .leaflet-tile-loaded')].filter(e=>+getComputedStyle(e).opacity>.3).length>0;if(n!==was){log.push([Math.round(performance.now()-t0),+TripPlanner.map.getZoom().toFixed(3),n?'street':'drawn']);was=n}performance.now()-t0<ms?requestAnimationFrame(f):done(log)};f()}),+process.env.MS||24000);
  await p.click('.mo-cap [data-m=x]');await p.evaluate(()=>TripPlanner.map.setView([35.0,135.76],13,{animate:false}));await p.waitForTimeout(900);const back=await p.locator('#map .leaflet-tile-loaded').count();
  await c.close();return{r,back,asked}}
const cases=[[[79,85,48],{width:1374,height:742},false],[[79,85,53,101],{width:390,height:844},false],[[79,85,48],{width:1024,height:768},true]];
const out=await Promise.all(cases.map(c=>run(...c)));
out.forEach(({r,back},i)=>{const ok=r.length===1&&back>0;if(!ok)fails++;console.log(ok?'ok':'FAIL',`${cases[i][1].width}${cases[i][2]?' satellite':''}`,`${r.length-1} background changes, tiles after closing: ${back}`,ok?'':JSON.stringify(r.slice(0,30)))});
// Dragging at in-between zoom levels.
await Promise.all([9.75,10.25,10.5,10.75,11.25].flatMap(z=>[[z,false],[z,true]]).map(async([z,sat])=>{const c=await B.newContext({viewport:{width:1000,height:700}}),p=await c.newPage();await c.route(/^https:/,async r=>{await new Promise(z=>setTimeout(z,60));r.fulfill({contentType:'image/png',body:PNG}).catch(()=>{})});await c.addInitScript(()=>localStorage.setItem('japan-planner-tour-seen','1'));await p.goto(S.url);await p.waitForTimeout(800);await p.click('#w3');await p.evaluate(()=>App.go('map'));await p.waitForTimeout(700);if(sat)await p.click('#map [data-sat]');await p.evaluate(z=>TripPlanner.map.setView([34.9,135.6],z,{animate:false}),z);await p.waitForTimeout(1500);
  const r=p.evaluate(()=>new Promise(d=>{const t0=performance.now(),l=[];const f=()=>{l.push([...document.querySelectorAll('#map .leaflet-tile-loaded')].some(e=>+getComputedStyle(e).opacity>.3));performance.now()-t0<3000?requestAnimationFrame(f):d(l.filter((x,i)=>i&&x!==l[i-1]).length)};f()}));
  await p.mouse.move(800,400);await p.mouse.down();for(let i=0;i<30;i++){await p.mouse.move(800-i*12,400);await p.waitForTimeout(30)}await p.mouse.up();const n=await r;if(n)fails++;console.log(n?'FAIL':'ok','drag at zoom',z,sat?'satellite':'streets',n+' background changes');await c.close()}));
await B.close();S.stop();process.exit(fails?1:0);
