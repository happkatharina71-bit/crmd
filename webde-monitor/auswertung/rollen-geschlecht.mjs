import fs from 'fs';
function parseCSV(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==','){r.push(f);f=''}else if(c=='\n'){r.push(f);rows.push(r);r=[];f=''}else if(c!='\r')f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows}
const nc=parseCSV(fs.readFileSync('data/nachcodierung.csv','utf8')).slice(1).filter(r=>r.length>3);
const te=parseCSV(fs.readFileSync('data/teasers.csv','utf8'));const th=te[0];
const sym={};for(const r of te.slice(1)){if(r.length<th.length)continue;sym[r[0]+'|'+r[2]]=/symbolbild/i.test(r[th.indexOf('notiz')])}
const bb={};for(const r of nc)bb[r[0]+'|'+r[1]]=r[4];
const ps=parseCSV(fs.readFileSync('data/persons.csv','utf8'));const ph=ps[0];
const R={};
for(const p of ps.slice(1)){if(p.length<ph.length)continue;const k=p[0]+'|'+p[1];const b=bb[k];if(b=='zwingend')continue;const g=p[4];if(g=='nicht_erkennbar')continue;
 const o=(R[b+' '+g]??={n:0});o.n++;
 for(const f of ['bildrolle','headline_aktiv','status','agenda']){const v=f+':'+p[ph.indexOf(f)];o[v]=(o[v]||0)+1}
 if(sym[k])o.symbolbild=(o.symbolbild||0)+1;}
for(const[k,v]of Object.entries(R).sort())console.log(k,JSON.stringify(v));
