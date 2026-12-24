// "How plywood is made" film. node making.mjs            renders making-master.mp4
//                             node making.mjs 1.5 4 ...  saves single frames
import fs from 'fs';import {spawn} from 'child_process';import ffmpeg from 'ffmpeg-static';import {open} from './libp.mjs';
const {p,close}=await open('?w=1200&h=900');const at=process.argv.slice(2);
if(at.length)for(const t of at)fs.writeFileSync(`mk-${t}.jpg`,Buffer.from(await p.evaluate(t=>frame(+t),t),'base64'));
else{const n=await p.evaluate('LEN')*30;const ff=spawn(ffmpeg,['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-crf','12','-pix_fmt','yuv420p','making-master.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<n;i++)if(!ff.stdin.write(Buffer.from(await p.evaluate(t=>frame(t,.95),i/30),'base64')))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await close();
