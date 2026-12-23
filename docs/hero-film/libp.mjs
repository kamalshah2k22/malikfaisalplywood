import http from 'http';import fs from 'fs';import { chromium } from 'playwright';
export async function open(){const s=http.createServer((q,r)=>{const p='.'+q.url.split('?')[0];fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':p.endsWith('.js')?'text/javascript':'text/html'});r.end(d)})}).listen(0);
 const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']});const p=await b.newPage();p.on('console',m=>m.type()!=='log'&&console.log(m.text().slice(0,300)));p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto(`http://localhost:${s.address().port}/product.html`);await p.waitForFunction('window.ready',null,{timeout:20000});return{p,close:async()=>{await b.close();s.close()}}}
