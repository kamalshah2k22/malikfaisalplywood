import fs from 'fs';import {open} from './lib.mjs';const {p,close}=await open(1600,1000,8);
const S={commercial:[9.8,[-1.1,4.45,2.6],[.55,4.0,-2.1],36],shuttering:[1.95,[-6.4,3.7,9.4],[-.5,1.35,0],27],marine:[9.8,[1.5,1.8,.05],[2.75,1.2,-2.1],62],flexible:[9.8,[2.3,2.7,7.6],[2.4,.85,.6],24],'block-board':[9.8,[-.1,1.75,2.3],[-1.45,1.3,-.9],40],veneers:[9.6,[-1.6,4.9,5.4],[-2.75,3.95,-2.3],28]};
for(const [n,[t,pp,l,f]] of Object.entries(S)){if(process.argv[2]&&!process.argv.slice(2).includes(n))continue;fs.writeFileSync(`cat-${n}.jpg`,Buffer.from(await p.evaluate(([t,p,l,f])=>{window.CAM={p,l,f};return frame(t)},[t,pp,l,f]),'base64'))}
await close();
