import fs from 'fs';
function parseCSV(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==','){r.push(f);f=''}else if(c=='\n'){r.push(f);rows.push(r);r=[];f=''}else if(c!='\r')f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows}
for(const dir of ['data']){
 const nc=parseCSV(fs.readFileSync(dir+'/nachcodierung.csv','utf8')).slice(1).filter(r=>r.length>3);
 const ps=parseCSV(fs.readFileSync(dir+'/persons.csv','utf8')).slice(1).filter(r=>r.length>4);
 const g={};for(const p of ps){const k=p[0]+'|'+p[1];(g[k]??=[]).push(p[4])}
 for(const mode of ['Erhebungen','Artikel']){
  const seen=new Set();const T={};const P={};
  for(const r of nc){if(mode=='Artikel'){if(seen.has(r[2]))continue;seen.add(r[2])}
   const bb=r[4];const gs=g[r[0]+'|'+r[1]]||[];
   const w=gs.includes('weiblich'),m=gs.includes('maennlich');
   const cat=!gs.length?'keine Person':w&&m?'gemischt':w?'nur Frauen':m?'nur Männer':'Geschlecht n. erkennbar';
   (T[bb]??={})[cat]=(T[bb][cat]||0)+1;
   for(const x of gs)(P[bb]??={})[x]=(P[bb][x]||0)+1;}
  console.log('\n'+dir,mode);for(const bb of ['zwingend','naheliegend','frei']){const t=T[bb];const n=Object.values(t).reduce((a,b)=>a+b,0);console.log(bb,n,JSON.stringify(t),'| Personen:',JSON.stringify(P[bb]))}
 }}
