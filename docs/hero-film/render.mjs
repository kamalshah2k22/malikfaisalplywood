import {spawn} from 'child_process';import ff from 'ffmpeg-static';import {open} from './lib.mjs';
const [w,h,out]=process.argv.slice(2);const {p,close}=await open(+w,+h,6);
const e=spawn(ff,['-y','-loglevel','error','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','10','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
const a=Date.now();for(let i=0;i<288;i++){const d=Buffer.from(await p.evaluate(t=>frame(t),i/24),'base64');if(!e.stdin.write(d))await new Promise(r=>e.stdin.once('drain',r))}
e.stdin.end();await new Promise(r=>e.on('close',r));console.log(out,Math.round((Date.now()-a)/1000)+'s');await close();
