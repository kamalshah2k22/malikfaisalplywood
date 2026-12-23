import fs from 'fs';import {open} from './libp.mjs';const {p,close}=await open();
for(const n of await p.evaluate('names')){if(process.argv[2]&&!process.argv.slice(2).includes(n))continue;fs.writeFileSync(`prod-${n}.jpg`,Buffer.from(await p.evaluate(n=>shot(n),n),'base64'))}await close();
