// One command: node build.mjs  ->  docs/Japan Trip Planner.html
// Also writes the same page to docs/index.html for web hosting.
// Reads whatever exists: stops_old.json (required), new_stops.json, route_stops.json, kayak_stops.json, patches.json, route_patches.json,
// regions.json, trains.json, taxi.json, videos.json, hotels.json, mainland_hotels.json, assets/, photos/<id>.jpg, credits.json.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
const here=path.dirname(fileURLToPath(import.meta.url)),R=(...p)=>path.join(here,...p);
const mod=fs.existsSync(R('node_modules/sharp'))?R('node_modules'):R('tools/node_modules');
const require=createRequire(path.join(path.dirname(mod),'package.json'));
const sharp=require('sharp'),subsetFont=require('subset-font');
const LEAF=R('src/vendor');
const read=f=>fs.readFileSync(f,'utf8');
const json=(f,d)=>{try{return JSON.parse(read(R(f)))}catch(e){if(e.code!=='ENOENT')console.warn('WARNING skipped',f,e.message);return d}};
const REG=['Tochigi','Tokyo','Fuji','Kyoto','Osaka','Hiroshima','Okinawa'],CATS=['water','nature','culture','food','theme','shopping','views','stay'];
const url=u=>typeof u==='string'&&/^https?:\/\//i.test(u)?u:'';
const num=(v,d=0)=>Number.isFinite(+v)&&v!==null&&v!==''?+v:d;
const list=f=>{const j=json(f,[]);return Array.isArray(j)?j:j.stops||[]},table=f=>{const j=json(f,{});return Array.isArray(j)?Object.fromEntries(j.map(x=>[x.id,x])):j.patches||j};
const old=list('stops_old.json'),extra=[...list('new_stops.json'),...list('route_stops.json'),...list('kayak_stops.json')],patches=table('patches.json');
{const rp=table('route_patches.json');for(const id in rp)patches[id]={...patches[id],...rp[id]}}
// Two places that moved base before route_patches.json existed. The file wins when it is there.
const MOVES={Nikko:'Tochigi',Hakone:'Fuji','Mt. Fuji':'Fuji',Hiroshima:'Hiroshima'};
const byId=new Map();
for(const s of [...old,...extra]){
  const p=patches[s.id];const m={...s,...(MOVES[s.area]?{region:MOVES[s.area],travel:undefined}:{}),...(p||{}),id:+s.id};if(p&&p.region&&p.travel===undefined)m.travel=undefined;
  if(m.remove||m.hide){continue}
  if(!REG.includes(m.region)||!Number.isFinite(+m.lat)||!Number.isFinite(+m.lng)){console.warn('WARNING dropped stop',m.id,m.name,m.region);continue}
  if(!CATS.includes(m.cat))m.cat='culture';
  const v=m.video&&url(m.video.url)?{url:m.video.url,title:m.video.title||'Watch',channel:m.video.channel||''}:undefined;
  byId.set(m.id,{id:m.id,name:String(m.name),region:m.region,area:m.area||m.region,lat:+m.lat,lng:+m.lng,hours:num(m.hours,1),
    cat:m.cat,setting:m.setting||'mixed',fee:num(m.fee),cost:m.cost||'Entry',perRoom:!!m.perRoom,top:!!m.top,blurb:m.blurb||'',how:m.how||'',
    source:url(m.source),sourceLabel:m.sourceLabel||'',query:m.query||m.name,travel:m.travel==null||m.region==='Okinawa'?undefined:num(m.travel),closedDays:Array.isArray(m.closedDays)&&m.closedDays.length?m.closedDays.map(Number):undefined,closedWarn:m.closedWarn||undefined,closedMost:m.closedMost||undefined,season:Array.isArray(m.season)&&m.season.length===2?m.season:undefined,firstDate:m.firstDate||undefined,lastDate:m.lastDate||undefined,months:Array.isArray(m.months)&&m.months.length?m.months.map(Number):undefined,advance:m.advance||undefined,
    mayNote:m.mayNote||undefined,tip:m.tip||undefined,feeNote:m.feeNote||undefined,feeUnknown:!!m.feeUnknown||(!num(m.fee)&&/not (been )?(verified|confirmed|found)|unconfirmed/i.test(m.feeNote||''))||undefined,video:v,
    ferryFee:num(m.ferryFee)||undefined,boatLike:m.boatLike||undefined,kayak:m.kayak?{type:['tour','rental','both'].includes(m.kayak.type)?m.kayak.type:'tour',guideRequired:m.kayak.guideRequired!==false,minAge:num(m.kayak.minAge)||undefined}:undefined});
}
const stops=[...byId.values()];
const more=json('descriptions.json',{});
for(const s of stops){const x=more[s.id];if(!x||!x.about){console.warn('WARNING no description',s.id,s.name);continue}s.about=x.about;s.todo=x.do||[];s.know=x.know||[]}
for(const s of stops)for(const k of ['name','blurb','about','how','tip','mayNote','feeNote'])if(s[k])s[k]=s[k].replace(/\s*\u2014\s*/g,', ').replace(/(\d)\s*\u2013\s*(?=\d)/g,'$1 to ');
// photos: shrink until the whole set fits the budget
const photos={},thumbs={},raw={},dir=R('photos');
const have=fs.existsSync(dir)?stops.map(s=>[s.id,['jpg','jpeg','png','webp'].map(x=>path.join(dir,s.id+'.'+x)).find(f=>fs.existsSync(f))]).filter(x=>x[1]):[];
// Tall photos where the automatic crop cuts off the subject.
const CROP={34:'south',14:'north',133:'centre',182:'centre',113:'centre'};
const cache=R('.cache');fs.mkdirSync(cache,{recursive:true});
const BUDGET=6.2e6;
for(const [w,q] of [[560,74],[560,66],[540,58],[520,50],[480,44]]){
  let total=0;const out={};
  for(const [id,f] of have){
    const c=path.join(cache,`${id}-${Math.round(fs.statSync(f).mtimeMs)}-${w}-${q}${CROP[id]||''}.webp`);
    try{if(!fs.existsSync(c))fs.writeFileSync(c,await sharp(f).rotate().resize({width:w,height:Math.round(w*.75),fit:'cover',position:CROP[id]||'attention',withoutEnlargement:false}).webp({quality:q}).toBuffer());
      out[id]=fs.readFileSync(c);total+=out[id].length}catch(e){console.warn('WARNING bad photo',f,e.message)}
  }
  if(total<BUDGET||w===480){for(const id in out){const t=await sharp(out[id]).resize(132,132,{fit:'cover',position:'attention'}).webp({quality:62}).toBuffer();raw[id]=[out[id],t];photos[id]='data:image/webp;base64,'+out[id].toString('base64');thumbs[id]='data:image/webp;base64,'+t.toString('base64')}
    if(have.length)console.log(`photos: ${Object.keys(out).length} at ${w}px q${q}, ${(total/1e6).toFixed(1)} MB`);break}
}
const rawCredits=({...json('photos/credits.json',{}),...json('credits.json',{})}),credits={};
for(const s of stops){const c=rawCredits[s.id];if(c&&photos[s.id])credits[s.id]={title:c.title||'',author:c.author||'',license:c.license||'',licenseUrl:url(String(c.licenseUrl||'').replace(/^http:/,'https:')),url:url(c.url)}}
let videos=json('videos.json',[]);if(!Array.isArray(videos))videos=videos.videos||Object.values(videos);
// link videos to the places they show
videos.forEach((v,i)=>{if(!v||!url(v.url))return;for(const id of v.places||[]){const s=byId.get(+id);if(!s)continue;if(!s.video)s.video={url:v.url,title:v.title||'Watch',channel:v.channel||''}}});
videos=videos.filter(v=>v&&url(v.url)).map(v=>({url:v.url,title:v.title||'Watch',channel:v.channel||'',why:v.why||v.note||v.summary||''}));
// little car and landmark miniatures, used only when the files are there
const art=json('assets/assets.json',{});
const mime=f=>/\.png$/i.test(f)?'image/png':/\.svg$/i.test(f)?'image/svg+xml':/\.jpe?g$/i.test(f)?'image/jpeg':'image/webp';
const file=f=>{const p=R('assets',path.basename(String(f||'')));return f&&fs.existsSync(p)?`data:${mime(p)};base64,`+fs.readFileSync(p).toString('base64'):''};
// moving vehicles: {car,shinkansen,localtrain,plane,ferry,bus}, listed on their own or under "sprites" or "vehicles"
const sprites={},pool={...art,...art.sprites,...art.vehicles};
for(const k of ['car','shinkansen','localtrain','plane','ferry','bus']){const v=pool[k],src=v&&file(v.file);if(src)sprites[k]={src,frame:num(v.frame,128),frames:num(v.frames,16),...(v.size?{size:num(v.size)}:{})}}
const scenes={};for(const[k,v]of Object.entries(art.scenes||{})){const r=REG.find(r=>r.toLowerCase()===String(v.region||k).toLowerCase()),src=file(v.file||v);if(r&&src)scenes[r]=src}
const plain=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
const landmarks=[];for(const [key,l] of Object.entries(art.landmarks||{})){const src=file(l.file);if(key==='home'){if(src)landmarks.push({key,src});continue}if(!src||!Number.isFinite(+l.lat)||!Number.isFinite(+l.lng)){console.warn('WARNING skipped landmark',key);continue}
  const n=plain(l.stopName),s=n&&(stops.find(s=>plain(s.name)===n)||stops.find(s=>plain(s.name).includes(n)||n.includes(plain(s.name))));landmarks.push({key,src,lat:+l.lat,lng:+l.lng,label:String(l.label||key),id:s?s.id:undefined})}
const rides=JSON.parse(read(R('src/rides.json'))),roads=JSON.parse(read(R('src/roads.json')));delete roads.about;
// Kayak trips on the islands use the same boat as the island itself
for(const s of stops)if(s.boatLike){if(rides.boats[s.boatLike])rides.boats[s.id]={...rides.boats[s.boatLike]};delete s.boatLike}
for(const id of Object.keys(rides.boats))if(!byId.has(+id))delete rides.boats[id];
const trains=json('trains.json',null),taxi=json('taxi.json',null);
if(trains&&trains.access){for(const id of Object.keys(trains.access))if(!byId.has(+id))delete trains.access[id];
  const miss=stops.filter(s=>s.region!=='Okinawa'&&!trains.access[s.id]).map(s=>s.id);if(miss.length)console.warn('WARNING no train data for',miss.join())}
const drive=JSON.parse(read(R('src/drive.json')));
const hotels=json('hotels.json',{areas:[],notes:[],sources:{}});
const flights=json('flights.json',{groups:{},airports:{},domestic:{},sources:[],busy:1});
const inns=json('mainland_hotels.json',{regions:{},notes:[],sources:{}});
const data={flights,drive,hotels,inns,rides,roads,trains,taxi,sprites,scenes,landmarks,stops,regions:json('regions.json',{}),videos,credits,thumbs,photos,geo:JSON.parse(read(R('src/japan.json'))),leafletLicence:read(path.join(LEAF,'leaflet-license.txt'))};
// fonts
const F=mod;
const b64=b=>b.toString('base64');
const KANJI='沖縄東京大阪都日本旅海山食文化遊買眺宿島城月火水木金土雨栃木富士広島箱根止まれ免許証国際運転旅券';
const dela=b64(fs.readFileSync(F+'/@fontsource/dela-gothic-one/files/dela-gothic-one-latin-400-normal.woff2'));
const kanji=b64(await subsetFont(fs.readFileSync(F+'/@fontsource/dela-gothic-one/files/dela-gothic-one-japanese-400-normal.woff2'),KANJI,{targetFormat:'woff2'}));
const text=b64(fs.readFileSync(F+'/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2'));
const ff=(n,b,w,r)=>`@font-face{font-family:"${n}";src:url(data:font/woff2;base64,${b}) format("woff2");font-weight:${w};font-display:block${r?';unicode-range:'+r:''}}`;
const fonts=ff('Dela',dela,400,'U+0000-02FF,U+2000-20FF')+ff('Dela',kanji,400,'U+3000-9FFF')+ff('Instrument',text,'400 700');
const safe=o=>JSON.stringify(o).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
const js=s=>s.replace(/<\/script/gi,'<\\/script');
const leafCss=read(path.join(LEAF,'leaflet.css')).replace(/url\((?!["']?data:)[^)]*\)/g,'none');
const opt=f=>fs.existsSync(R('src',f))?'\n'+read(R('src',f)):(console.warn('note: no src/'+f+' yet'),'');
const parts={FONTS:fonts,LEAFLET_CSS:leafCss,CSS:read(R('src/style.css'))+opt('motion.css'),DATA:'%%DATA%%',
  LEAFLET_JS:js(read(path.join(LEAF,'leaflet.js')).replace(/\/\/# sourceMappingURL.*$/m,'')),
  JS:js(['flights.js','stay.js','logic.js','rides.js','trains.js','drive.js','split.js','art.js','motion.js','tour.js','app.js'].map(opt).join('\n'))};
const html=read(R('src/template.html')).replace(/\/\*%%(\w+)%%\*\//g,(m,k)=>{if(!(k in parts))throw Error('unknown slot '+k);return parts[k]});
fs.mkdirSync(R('docs'),{recursive:true});
// Two copies of the same page: one offline file with everything inside, and a light one for hosting with its photos beside it.
const fill=(h,d)=>h.replace('%%DATA%%',()=>safe(d)),out=R('docs/Japan Trip Planner.html');fs.writeFileSync(out,fill(html,data));
fs.rmSync(R('docs/photos'),{recursive:true,force:true});fs.mkdirSync(R('docs/photos/small'),{recursive:true});
const pick=(o,d,i)=>Object.fromEntries(Object.keys(o).map(id=>{const f=`photos/${d}${id}.webp`;fs.writeFileSync(R('docs',f),raw[id][i]);return[id,f]}));
const web=fill(html,{...data,photos:pick(photos,'',0),thumbs:pick(thumbs,'small/',1)});
fs.writeFileSync(R('docs/index.html'),web);fs.writeFileSync(R('docs/.nojekyll'),'');
const bad=web.replace(/base64,[A-Za-z0-9+/=]+/g,'').match(/.{0,40}(korea|busan).{0,40}/gi);
if(bad){console.error('ERROR: unwanted place names found:',bad);process.exitCode=1}
console.log(`sprites ${Object.keys(sprites).join()||'none'}, scenes ${Object.keys(scenes).join()||'none'}, landmarks ${landmarks.length}, trains ${trains?trains.legs.length+' legs, '+Object.keys(trains.access||{}).length+' places':'none yet'}`);
console.log(`stops ${stops.length} (${old.length} old), photos ${Object.keys(photos).length}, videos ${videos.length}\n${path.relative(here,out)} ${(fs.statSync(out).size/1e6).toFixed(2)} MB, docs/index.html ${(fs.statSync(R('docs/index.html')).size/1e6).toFixed(2)} MB`);
