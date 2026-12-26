// Looks for private words in everything that could be published.
// The word list lives outside this folder: ../private/banned.json, or BANNED=/path/to/file.json
// {"terms":["regular expression", ...]}. Run: node tests/privacy.mjs
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),list=process.env.BANNED||path.join(root,'../private/banned.json');
if(!fs.existsSync(list)){console.error('No word list found. Set BANNED=/path/to/banned.json');process.exit(2)}
const terms=JSON.parse(fs.readFileSync(list,'utf8')).terms.map(t=>new RegExp(t,'gi')),SKIP=new Set(['tools','.cache','node_modules','.git']);
let files=0,bad=0;const hit=(f,where,t,x)=>{bad++;console.error(`FOUND ${f} ${where}: …${t.slice(Math.max(0,x.index-30),x.index+x[0].length+30).replace(/\s+/g,' ')}…`)};
const scan=(f,where,text)=>{for(const r of terms){r.lastIndex=0;let x,n=0;while((x=r.exec(text))&&n++<5)hit(f,where,text,x)}};
const media=/\.(webp|png|jpe?g|gif|woff2?|ico|pdf)$/i;
// Inside pictures only the readable runs matter: names, comments, camera data.
const words=b=>(b.toString('latin1').match(/[\x20-\x7e]{9,}/g)||[]).join('\n');
(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){if(SKIP.has(e.name))continue;const p=path.join(d,e.name),f=path.relative(root,p);scan(f,'file name',f);if(e.isDirectory()){walk(p);continue}files++;const b=fs.readFileSync(p);
  if(media.test(p)){scan(f,'picture data',words(b));continue}
  const t=b.toString('utf8');scan(f,'text',t.replace(/base64,[A-Za-z0-9+/=]{40,}/g,'base64,'));
  // also look inside embedded pictures and percent-encoded or base64 text
  let i=0;for(const m of t.matchAll(/data:([\w/+.-]+);base64,([A-Za-z0-9+/=]{40,})/g))if(!/font/.test(m[1]))scan(f,'embedded '+m[1]+' '+ ++i,words(Buffer.from(m[2],'base64')));
  if(/%[0-9a-f]{2}/i.test(t))try{scan(f,'encoded text',decodeURIComponent(t.replace(/base64,[A-Za-z0-9+/=]{40,}/g,'').replace(/%(?![0-9a-f]{2})/gi,'%25')))}catch{}
}})(root);
if(bad){console.error(`${bad} private matches in ${files} files`);process.exit(1)}console.log(`privacy ok: ${files} files, ${terms.length} patterns`);
