import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {url} from './base';
import {checkReadingContrast} from './reading-contrast';
import {checkDiagramContrast} from './diagram-contrast';
const paths=['','markdown/','articles/','media/','technical/','templates/'];
for(const theme of ['light','dark']){
 test(`${theme}: authoring catalogue, local assets, semantics, contrast and reflow`,async({page},info)=>{
  test.setTimeout(120_000); // Six complete page/axe/contrast/screenshot passes.
  await page.addInitScript(t=>localStorage.setItem('starlight-theme',t),theme);
  const external:string[]=[],failed:string[]=[],errors:string[]=[];
  page.on('request',r=>{if(!['127.0.0.1','localhost'].includes(new URL(r.url()).hostname))external.push(r.url());});
  page.on('response',r=>{if(r.status()>=400)failed.push(r.url());});page.on('pageerror',e=>errors.push(e.message));
  const evidence=[];
  for(const path of paths){
   await page.goto(url('/phoxel/authoring/'+path));await page.evaluate(()=>document.fonts.ready);
   // Native EC observes font/viewport layout asynchronously, then removes unneeded
   // tab stops or restores keyboard regions. Assert readiness before the axe pass.
   await expect.poll(()=>page.locator('.expressive-code pre').evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth||e.getAttribute('tabindex')==='0'))).toBeTruthy();
   await expect(page.locator('main h1')).toHaveCount(1);
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze();
   expect(result.violations,JSON.stringify(result.violations,null,2)).toEqual([]);
   evidence.push({path,reading:await checkReadingContrast(page,true,true),interface:await checkReadingContrast(page,false),incomplete:result.incomplete});
   if(path==='technical/')await info.attach('diagram-label-contrast',{body:JSON.stringify(await checkDiagramContrast(page),null,2),contentType:'application/json'});
   const gradients=await page.locator('body *').evaluateAll(es=>es.filter(e=>e.getClientRects().length&&getComputedStyle(e).backgroundImage.includes('gradient(')&&!e.matches('.data-color-scale')).map(e=>e.className));expect(gradients).toEqual([]);
   const ids=await page.locator('[id]').evaluateAll(es=>es.map(e=>e.id));expect(new Set(ids).size).toBe(ids.length);
   await page.screenshot({path:`docs/reports/v0.2.0-${theme}-${path.replace('/','')||'catalogue'}-desktop.png`,fullPage:true});
   await page.setViewportSize({width:320,height:800});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
   await page.screenshot({path:`docs/reports/v0.2.0-${theme}-${path.replace('/','')||'catalogue'}-mobile.png`,fullPage:true});
   await page.setViewportSize({width:1280,height:900});
  }
  expect(external).toEqual([]);expect(failed).toEqual([]);expect(errors).toEqual([]);
  await info.attach('authoring-reading-network-and-axe',{body:JSON.stringify({evidence,external,failed,errors},null,2),contentType:'application/json'});
 });
 test(`${theme}: native authoring interactions, math, diagrams and media`,async({page})=>{
  await page.addInitScript(t=>localStorage.setItem('starlight-theme',t),theme);
  await page.goto(url('/phoxel/authoring/'));
  const spoiler=page.locator('.spoiler-control button').first();await spoiler.focus();await page.keyboard.press('Enter');await expect(page.locator('.author-spoiler:popover-open')).toBeVisible();await page.keyboard.press('Escape');await expect(spoiler).toBeFocused();
  const summary=page.locator('.author-disclosure summary').first();await summary.focus();await page.keyboard.press('Enter');await expect(summary.locator('..')).toHaveAttribute('open','');
  const collapsed=page.locator('.expressive-code details');await expect(collapsed).toHaveCount(1);await collapsed.locator('summary').focus();await page.keyboard.press('Enter');await expect(collapsed).toHaveAttribute('open','');await checkReadingContrast(page);
  await page.goto(url('/phoxel/authoring/media/'));const opener=page.locator('[data-enlarge]').first();await opener.focus();await page.keyboard.press('Enter');await expect(page.locator('dialog[open]')).toBeVisible();await expect(page.getByRole('button',{name:'Close image'})).toBeFocused();await page.keyboard.press('Escape');await expect(opener).toBeFocused();await opener.click();await page.getByRole('button',{name:'Close image'}).click();await expect(opener).toBeFocused();
  expect(await page.locator('audio,video').evaluateAll(es=>es.every(e=>e.hasAttribute('controls')&&!e.hasAttribute('autoplay')))).toBeTruthy();
  const video=page.locator('video');await video.evaluate(async element=>{const el=element as HTMLVideoElement;if(el.readyState<1)await new Promise<void>((resolve,reject)=>{el.addEventListener('loadedmetadata',()=>resolve(),{once:true});el.addEventListener('error',()=>reject(new Error('video failed')),{once:true});});});expect(await video.evaluate(el=>(el as HTMLVideoElement).videoWidth)).toBeGreaterThan(0);
  await expect.poll(()=>video.evaluate(el=>(el as HTMLVideoElement).textTracks[0]?.cues?.length??0)).toBeGreaterThan(0);
  expect(await video.evaluate(el=>Number.isFinite((el as HTMLVideoElement).duration)&&(el as HTMLVideoElement).duration>0)).toBeTruthy();
  expect(await video.evaluate(el=>{const media=el as HTMLVideoElement;return media.textTracks[0].cues![0].endTime>=media.duration;})).toBeTruthy();
  await page.goto(url('/phoxel/authoring/technical/'));await expect(page.locator('.technical-diagram')).toHaveCount(5);await expect(page.locator('.katex-mathml math')).toHaveCount(3);
  expect(await page.evaluate(async()=>{const faces=await document.fonts.load('16px KaTeX_Main','x1');return faces.length>0&&faces.every(f=>f.status==='loaded');})).toBeTruthy();
  expect(await page.locator('.technical-diagram svg').evaluateAll(es=>es.every(e=>!e.querySelector('script,foreignObject,image,a')))).toBeTruthy();
  expect(await page.locator('script[src]').evaluateAll(es=>es.every(e=>!/(mermaid|katex)/i.test(e.getAttribute('src')??'')))).toBeTruthy();
  await page.setViewportSize({width:320,height:800});await page.evaluate(()=>document.documentElement.style.fontSize='200%');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  const graphic=page.locator('.technical-diagram > div:visible').first();await graphic.focus();await page.keyboard.press('ArrowRight');await expect.poll(()=>graphic.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
 });
}
