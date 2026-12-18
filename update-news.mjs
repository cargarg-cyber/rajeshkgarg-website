const income='https://www.incometax.gov.in/iec/foportal/latest-news';
const gst='https://gstcouncil.gov.in/';
const mca='https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/circulars.html';
const relevant=(title,topic)=>topic==='Company Law'?/\b(company|companies act|corporate affairs|MCA|ROC|registrar of companies|LLP|AOC-4|MGT-7A?|DPT-3|DIR-3|CRA-4|MSME Form|NCLT)\b/i.test(title):/\b(GSTN?|CGST|IGST|GSTR|CBIC|CBDT|ITR|TDS|income.tax|goods and services tax)\b/i.test(title);
function plain(s){
 return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&#0?39;|&rsquo;/g,"'").replace(/&#(\d{1,5});/g,(_,n)=>String.fromCharCode(+n)).replace(/\s+/g,' ').trim();
}
async function read(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(14000),headers:{'Accept-Language':'en-IN,en;q=0.9','User-Agent':'RajeshGargNews/1.0 (+https://rajeshkgarg.com/)'}});
 if(!r.ok)throw Error('HTTP '+r.status);
 return r.text();
}
export function cbdt(s){
 const body=plain(s).split(/\b(\d{1,2}-[a-z]{3}-20\d\d)\b/i),rows=[];
 for(let i=1;i<body.length;i+=2){
  const title=body[i+1].split(/click here|read more|last reviewed/i)[0].trim();
  if(title.length<24)continue;
  rows.push({date:Date.parse(body[i]+' 00:00:00 GMT'),topic:'Income Tax',source:'Income Tax Department',title:title.length>175?title.slice(0,175).replace(/\s+\S*$/,'')+'…':title,url:income});
 }
 return rows;
}
export function council(s){
 const rows=[];
 for(const m of s.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)){
  const title=plain(m[2]),dt=title.match(/\b(\d{1,2})[.\/-](\d{1,2})[.\/-](20\d\d)\b/);
  if(!dt||!/GST|goods and services tax/i.test(title)||/vacancy|appointment|tender|recruit|consultant|invitation/i.test(title))continue;
  let url;try{url=new URL(m[1],gst)}catch{continue}
  if(url.origin!==new URL(gst).origin)continue;
  rows.push({date:Date.UTC(+dt[3],+dt[2]-1,+dt[1]),title,url:url.href,topic:'GST',source:'GST Council'});
 }
 return rows;
}
const field=(item,key)=>item.match(new RegExp('<'+key+'(?: [^>]*)?>([\\s\\S]*?)</'+key+'>','i'))?.[1]||'';
export function rss(s,topic){
 const rows=[];
 for(const [item] of s.matchAll(/<item>[\s\S]*?<\/item>/gi)){
  const source=plain(field(item,'source')),url=plain(field(item,'link')),date=Date.parse(field(item,'pubDate'));
  let title=plain(field(item,'title'));
  if(title.endsWith(' - '+source))title=title.slice(0,-source.length-3);
  if(!source||!url.startsWith('https://news.google.com/')||!title||!relevant(title,topic))continue;
  rows.push({source,title,url,date,topic});
 }
 return rows;
}
export function corporate(s){
 const rows=[];
 for(const [row] of s.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)){
  const cells=Array.from(row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi),m=>plain(m[1]));
  const title=cells[0]||'',dt=cells.join(' ').match(/\b(\d{1,2})[\/.\-](\d{1,2})[\/.\-](20\d\d)\b/);
  if(!dt||!title||!/circular|notification|compliance|filing/i.test(title))continue;
  rows.push({date:Date.UTC(+dt[3],+dt[2]-1,+dt[1]),title,topic:'Company Law',source:'Ministry of Corporate Affairs',url:mca});
 }
 return rows;
}
const tasks=[['CBDT',income,cbdt],['Council',gst,council],['MCA',mca,corporate]];
for(const topic of ['GST','Income Tax','Company Law']){
 const terms=topic==='GST'?'(GST OR GSTN OR CBIC)':topic==='Company Law'?'("Companies Act" OR "Ministry of Corporate Affairs" OR "ROC filing" OR "MCA circular" OR LLP)':'("income tax" OR CBDT OR ITR)';
 const q=terms+' (notification OR advisory OR deadline OR circular OR filing OR rules) (site:mca.gov.in OR site:pib.gov.in OR site:gst.gov.in OR site:incometax.gov.in OR site:cbic.gov.in OR site:thehindubusinessline.com OR site:financialexpress.com OR site:economictimes.indiatimes.com) when:30d';
 tasks.push([topic,'https://news.google.com/rss/search?hl=en-IN&gl=IN&ceid=IN:en&q='+encodeURIComponent(q),s=>rss(s,topic)]);
}
for(const [topic,term] of [['GST','GST India'],['Income Tax','CBDT India'],['Company Law','("Ministry of Corporate Affairs" OR "Companies Act" OR "ROC filing") India']]){
 const q=term+' when:14d';
 tasks.push([topic+' press','https://news.google.com/rss/search?hl=en-IN&gl=IN&ceid=IN:en&q='+encodeURIComponent(q),s=>rss(s,topic).filter(x=>/economic times|business standard|financial express|the hindu|mint|moneycontrol|businessline|pib.gov.in|press information bureau|indian express|taxmann/i.test(x.source)&&/notification|deadline|filing|advisory|rules?|circular|refund|compliance|returns?|gstn|gstr|cbic|cbdt|invoic|assessment|company|companies|corporate|roc|llp/i.test(x.title))]);
}
const cache=new Map();
export function current(){return [...cache.values()].flat().sort((a,b)=>b.date-a.date)}
export async function refresh(){
 await Promise.all(tasks.map(async ([key,url,parse])=>{
  try{
   const checked=Date.now();
   const rows=parse(await read(url)).filter(x=>Number.isFinite(x.date)&&x.date<=Date.now()+19800000&&x.date>checked-180*86400000).slice(0,10);
   if(rows.length)cache.set(key,rows.map(x=>({...x,checked})));
   console.log(key,rows.length);
  }catch(e){console.warn(key,e.message)}
 }));
}
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
export function mergeNews(prior,fresh=current()){
 const merged=[],seen=new Set();
 for(const x of [...fresh,...prior].sort((a,b)=>b.date-a.date)){
  const k=x.title.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,80);
  if(!k||seen.has(k)||merged.filter(y=>y.topic===x.topic).length>=15)continue;
  merged.push(x);seen.add(k);
 }
 return merged;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 await refresh();
 const prior=fs.existsSync('public/updates.js')?JSON.parse(fs.readFileSync('public/updates.js','utf8')):[];
 if(!current().length)throw Error('Sources unavailable. Keeping previous edition.');
 const merged=mergeNews(prior);
 fs.writeFileSync('public/updates.js',JSON.stringify(merged,null,2)+'\n');
}
