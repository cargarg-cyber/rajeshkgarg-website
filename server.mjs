import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {refresh as refreshNews,current as currentNews,mergeNews} from './update-news.mjs';
const root = fileURLToPath(new URL('./public/', import.meta.url));
let newsEdition=JSON.parse(await readFile(path.join(root,'updates.js'),'utf8'));
let refreshing=false;
async function updateEdition(){if(refreshing)return;refreshing=true;try{await refreshNews();newsEdition=mergeNews(newsEdition,currentNews());}catch(e){console.warn('News refresh:',e.message)}finally{refreshing=false}}
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon'};
const server = http.createServer(async (req,res)=>{
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405,{Allow:'GET, HEAD'});return res.end();}
  const send = (status,headers,body='')=>{res.writeHead(status,{'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',...headers});res.end(req.method==='HEAD'?undefined:body);};
  try {
    let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(pathname==='/healthz')return send(200,{'Content-Type':'text/plain'},'ok');
    if(pathname==='/updates.js'){const body=JSON.stringify(newsEdition);return send(200,{'Content-Type':'application/json; charset=utf-8','Content-Length':Buffer.byteLength(body),'Cache-Control':'no-store'},body)}
    if(pathname==='/')pathname='/index.html';
    const target=path.resolve(root,'.'+pathname);
    if(!target.startsWith(root)||!types[path.extname(target)])return send(404,{'Content-Type':'text/plain'},'Not found');
    const info=await stat(target);if(!info.isFile())return send(404,{'Content-Type':'text/plain'},'Not found');
    const data=await readFile(target);
    const jsonFile=['updates.js','tax-dates.js'].includes(path.basename(target));
    send(200,{'Content-Type':jsonFile?'application/json; charset=utf-8':types[path.extname(target)],'Content-Length':data.length,'Cache-Control':jsonFile?'no-store':(path.extname(target)==='.html'||['rg-logo.png','ca-india-logo.png'].includes(path.basename(target)))?'no-cache, must-revalidate':'public, max-age=300'},data);
  } catch {send(404,{'Content-Type':'text/plain'},'Not found');}
});
server.listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('Rajesh Garg website running.'));

// Refresh official and press headlines at startup and every hour; retain the last readable edition.
void updateEdition();setInterval(updateEdition,60*60*1000).unref();
