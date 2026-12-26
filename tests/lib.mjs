// Opens the built page in Chrome over a tiny local server. CHROME=/path/to/chrome to use another browser.
import {createRequire} from 'node:module';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
export const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const load=n=>{for(const d of ['','tools/'])try{return createRequire(path.join(root,d,'package.json'))(n)}catch{}throw Error('Run npm install first')};
export const {chromium}=load('playwright-core');
export const SIZES=(process.env.SIZES||'1440x900,820x1180,390x844').split(',').map(s=>s.split('x').map(Number));
export async function serve(){const dist=path.join(root,'docs'),page=fs.readFileSync(path.join(dist,process.env.PAGE||'index.html'));const s=http.createServer((q,r)=>{const f=path.join(dist,decodeURIComponent(q.url.split('?')[0]));if(f.startsWith(path.join(dist,'photos')+path.sep)){r.setHeader('content-type','image/webp');return fs.createReadStream(f).on('error',()=>{r.statusCode=404;r.end()}).pipe(r)}r.setHeader('content-type','text/html; charset=utf-8');r.end(page)});await new Promise(r=>s.listen(0,'127.0.0.1',r));return{url:`http://127.0.0.1:${s.address().port}/`,stop:()=>s.close()}}
export const launch=()=>chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
export async function open(b,[w,h],o={}){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<900,isMobile:w<900,reducedMotion:o.calm===false?'no-preference':'reduce',acceptDownloads:true});await c.grantPermissions(['clipboard-read','clipboard-write']).catch(()=>{});await c.route(/^https:/,r=>r.abort());
  // Tests start past the welcome and the tour unless they ask for them.
  if(!o.first)await c.addInitScript(()=>{localStorage.setItem('japan-planner-tour-seen',localStorage.getItem('japan-planner-tour-seen')||'1');delete Navigator.prototype.share});
  if(o.init)await c.addInitScript(o.init,o.arg);
  const p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&p.errors.push(m.text()));return p}

// Opens the full list of ideas with nothing hidden, and unfolds the panels on the trip page.
export const prep=async p=>{if(await p.locator('dialog[open]').count())return;await p.evaluate(()=>{const v=document.body.dataset.view;for(const k of['fly','stay','cars'])TripPlanner.tuck.add(k);App.go('discover');const f=document.querySelector('[data-f=fits]');if(f.getAttribute('aria-pressed')==='true')f.click();document.querySelector('.fmore').open=true;document.querySelector('#nmore').open=true;if(v!=='day')App.go(v)});await p.waitForTimeout(250)};
