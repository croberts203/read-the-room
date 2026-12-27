// Checks research.js before a push. Usage: node tools/check-research.js [--online]
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');global.window={};
eval(fs.readFileSync(path.join(root,'research.js'),'utf8'));
const R=window.RESEARCH,html=fs.readFileSync(path.join(root,'index.html'),'utf8'),bad=[];
const ids=t=>new Set([...html.matchAll(t)].map(m=>m[1]));
const lessons=ids(/^\['([a-z]+)','[^']+',"/gm),guides=ids(/^\[["']([a-z]+)["'], ?["'](?:Work|Money|People|Everyday|Helping others)["']/gm);
const T=['Negotiation','Reading people','Staying calm','Conversation','Helping','Learning'],S=['strong','good','early','doubt'],K=['id','topic','strength','claim','found','use','limit','cite','doi','lessons','guides','added'];
const seen={id:{},doi:{},claim:{}};
for(const r of R){const e=m=>bad.push(`${r.id}: ${m}`);
 for(const k of K)if(!(k in r))e('missing '+k);
 for(const k of Object.keys(r))if(!K.includes(k))e('unknown field '+k);
 for(const k of['id','doi','claim']){const v=String(r[k]).toLowerCase();if(seen[k][v])e('duplicate '+k);seen[k][v]=1}
 if(!/^[a-z0-9-]+$/.test(r.id))e('bad id');if(!T.includes(r.topic))e('bad topic');if(!S.includes(r.strength))e('bad strength');
 if(!/^10\.\d{4,}\/\S+$/.test(r.doi))e('bad doi');if(!/^\d{4}-\d\d-\d\d$/.test(r.added))e('bad date');if(!/, (19|20)\d\d, /.test(r.cite))e('cite needs "Authors, year, journal"');
 for(const k of['claim','found','use','limit'])if(!r[k]||/[<>]/.test(r[k]))e('empty or markup in '+k);
 if(r.claim.length>90)e('claim over 90 characters');if(r.found.length>420)e('found over 420 characters');
 for(const l of r.lessons)if(!lessons.has(l))e('no such lesson '+l);for(const g of r.guides)if(!guides.has(g))e('no such guide '+g)}
(async()=>{if(process.argv.includes('--online'))for(const r of R){try{const j=JSON.parse(execFileSync('curl',['-sSf','--retry','3','--max-time','30','https://api.crossref.org/works/'+encodeURIComponent(r.doi)],{maxBuffer:3e7})),m=j.message,y=r.cite.match(/, (\d{4}), /)[1],a=(m.author?.[0]?.family||'').toLowerCase();
 const years=['published','published-print','published-online','issued'].map(k=>m[k]?.['date-parts']?.[0]?.[0]).filter(Boolean);
 if(!r.cite.toLowerCase().includes(a))bad.push(`${r.id}: first author on record is ${a}`);if(!years.some(v=>Math.abs(v-y)<=1))bad.push(`${r.id}: year on record is ${years}`);
 if((m['updated-by']||[]).some(u=>/retract|withdraw|removal/.test(u.type)))bad.push(`${r.id}: RETRACTION NOTICE`)}catch(e){bad.push(`${r.id}: could not check online (${e.message})`)}await new Promise(s=>setTimeout(s,250))}
console.log(`${R.length} studies, ${lessons.size} lessons, ${guides.size} situations`);if(bad.length){console.log(bad.map(b=>'ERROR '+b).join('\n'));process.exit(1)}console.log('All checks passed')})();
