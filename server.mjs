import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('./public/', import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon'};
const server = http.createServer(async (req,res)=>{
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405,{Allow:'GET, HEAD'});return res.end();}
  const send = (status,headers,body='')=>{res.writeHead(status,{'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',...headers});res.end(req.method==='HEAD'?undefined:body);};
  try {
    let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(pathname==='/healthz')return send(200,{'Content-Type':'text/plain'},'ok');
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
