// Repository-authored neutral fixture, not a recording of a desktop or product.
// Optional maintenance tool; requires the same pinned Chromium as diagram builds.
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
process.env.PLAYWRIGHT_BROWSERS_PATH=resolve('.cache/browsers');
const {chromium}=await import('@playwright/test');
const browser=await chromium.launch();
try {
 const page=await browser.newPage();
 const font=(await readFile('public/fonts/inter/InterVariable.woff2')).toString('base64');
 const bytes=await page.evaluate(async font=>{
  const face=new FontFace('Inter',`url(data:font/woff2;base64,${font})`,{weight:'100 900'});await face.load();document.fonts.add(face);
  const canvas=document.createElement('canvas');canvas.width=640;canvas.height=360;document.body.append(canvas);
  const context=canvas.getContext('2d');
  const draw=()=>{context.fillStyle='#F6F0E5';context.fillRect(0,0,640,360);context.fillStyle='#29231D';context.font='32px Inter';context.textAlign='center';context.fillText('Static sample — no audio',320,190);};
  draw();const stream=canvas.captureStream(10);const recorder=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8'});const chunks=[];
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  const ended=new Promise(resolve=>recorder.onstop=resolve);recorder.start();
  const timer=setInterval(draw,100);await new Promise(resolve=>setTimeout(resolve,1200));recorder.stop();clearInterval(timer);await ended;stream.getTracks().forEach(t=>t.stop());
  return [...new Uint8Array(await new Blob(chunks).arrayBuffer())];
 },font);
 await writeFile('public/media/silent-example.webm',new Uint8Array(bytes));
 await writeFile('public/media/silent-example.vtt','WEBVTT\n\n00:00.000 --> 00:05.000\nStatic sample — no audio. No speech or other sounds.\n');
 console.log(`Neutral static VP8/WebM example generated locally: ${bytes.length} bytes.`);
} finally {await browser.close();}
