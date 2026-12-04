import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const version='12.4.1';
const themes={light:{background:'#F6F0E5',primaryColor:'#EDE4D5',primaryTextColor:'#29231D',primaryBorderColor:'#843600',lineColor:'#843600',secondaryColor:'#EDE4D5',tertiaryColor:'#F6F0E5'},dark:{background:'#17121F',primaryColor:'#282036',primaryTextColor:'#FFF0F2',primaryBorderColor:'#FFAA70',lineColor:'#FFAA70',secondaryColor:'#282036',tertiaryColor:'#17121F'}};
export function validateDiagramSource(source) {
  if(typeof source!=='string'||source.length>12000||!source.trim())throw new Error('Diagram requires 1–12000 characters.');
  if(!/^(?:flowchart\s|sequenceDiagram\b|stateDiagram-v2\b|classDiagram\b|erDiagram\b)/.test(source.trim()))throw new Error('Diagram type is not qualified.');
  if(/%%\{|^\s*---|\b(?:style|classDef|linkStyle|click)\s|<|>|https?:|javascript:|data:|file:/im.test(source.replace(/<<--|-->>|<\|--|<\|\.\.|-->|->>|<--|->/g,'')))throw new Error('Diagram configuration, styling overrides, HTML, external resources and click actions are unsupported.');
}
export function validateDiagramSvg(svg) {
  const unsafe=svg.match(/<(?:script|foreignObject|iframe|object|embed|image|animate\w*|set|feImage|link|audio|video)\b|\bon\w+\s*=|(?:href|src)\s*=\s*["'](?!#)|@import/i);
  const resource=[...svg.matchAll(/url\(([^)]*)\)/gi)].some(m=>!/^#[\w-]+$/.test(m[1].trim().replace(/^["']|["']$/g,'')));
  if(!/^<svg\b/.test(svg)||unsafe||resource)throw new Error('Unsafe or unsupported diagram SVG output: '+(unsafe?.[0]??(resource?'external CSS resource':'missing root')));
  return svg;
}
export async function renderDiagram(source,appearance,namespace='diagram') {
  validateDiagramSource(source);if(!themes[appearance])throw new Error('Invalid diagram appearance.');
  const renderer=await readFile(new URL(import.meta.url));
  const key=createHash('sha256').update(source+appearance+namespace+version+renderer).digest('hex');
  const cache=resolve('.cache/diagrams');await mkdir(cache,{recursive:true});
  try{return validateDiagramSvg(await readFile(resolve(cache,key+'.svg'),'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
  process.env.PLAYWRIGHT_BROWSERS_PATH=resolve('.cache/browsers');
  const { chromium } = await import('@playwright/test');
  const browser=await chromium.launch({headless:true});
  try {
    const page=await browser.newPage();const requests=[];
    await page.route('**/*',route=>{requests.push(route.request().url());return route.abort();});
    await page.setContent('<!doctype html><html><head></head><body></body></html>');
    const font=(await readFile('public/fonts/inter/InterVariable.woff2')).toString('base64');
    await page.evaluate(async font=>{const face=new FontFace('Inter',`url(data:font/woff2;base64,${font})`,{weight:'100 900'});await face.load();document.fonts.add(face);},font);
    await page.addScriptTag({content:await readFile('node_modules/mermaid/dist/mermaid.min.js','utf8')});
    const job=page.evaluate(async ({source,theme,key})=>{
      window.mermaid.initialize({
        startOnLoad:false, securityLevel:'strict', htmlLabels:false, theme:'base',
        deterministicIds:true, deterministicIDSeed:key, handDrawnSeed:42,
        fontFamily:'Inter', flowchart:{curve:'linear'},
        themeVariables:{
          ...theme, fontFamily:'Inter', fontSize:'16px',
          textColor:theme.primaryTextColor, nodeTextColor:theme.primaryTextColor,
          actorTextColor:theme.primaryTextColor, actorBkg:theme.primaryColor,
          actorBorder:theme.primaryBorderColor, signalColor:theme.lineColor,
          signalTextColor:theme.primaryTextColor, labelBoxBkgColor:theme.primaryColor,
          labelBoxBorderColor:theme.primaryBorderColor, labelTextColor:theme.primaryTextColor,
          noteBkgColor:theme.primaryColor, noteTextColor:theme.primaryTextColor,
          noteBorderColor:theme.primaryBorderColor,
          attributeBackgroundColorOdd:theme.primaryColor,
          attributeBackgroundColorEven:theme.primaryColor,
          rowOdd:theme.primaryColor, rowEven:theme.primaryColor,
          edgeLabelBackground:theme.primaryColor, labelBackground:theme.primaryColor,
        },
      });
      const output=await window.mermaid.render('phoxel-'+key.slice(0,16),source);
      const doc=new DOMParser().parseFromString(output.svg,'image/svg+xml');
      doc.documentElement.setAttribute('aria-hidden','true');doc.documentElement.setAttribute('focusable','false');
      const ids=new Map([...doc.querySelectorAll('[id]')].map(e=>[e.id,'d'+key.slice(0,16)+'-'+e.id]));
      if([...ids.keys()].some(id=>!/^[A-Za-z_][\w-]*$/.test(id)))throw new Error('Diagram produced unsupported SVG identities.');
      const refs=value=>value.replace(/url\(["']?#([^)'"\s]+)["']?\)/g,(all,id)=>ids.has(id)?`url(#${ids.get(id)})`:all);
      for(const el of doc.querySelectorAll('*'))for(const attr of [...el.attributes]){
        if(attr.name==='id')el.id=ids.get(attr.value);
        else if(['aria-labelledby','aria-describedby'].includes(attr.name))el.setAttribute(attr.name,attr.value.split(/\s+/).map(id=>ids.get(id)??id).join(' '));
        else if(['href','xlink:href'].includes(attr.name)&&attr.value.startsWith('#'))el.setAttribute(attr.name,'#'+(ids.get(attr.value.slice(1))??attr.value.slice(1)));
        else if(attr.value.includes('url('))el.setAttribute(attr.name,refs(attr.value));
      }
      for(const style of doc.querySelectorAll('style')){
        const sheet=new CSSStyleSheet();sheet.replaceSync(style.textContent);
        const walk=rules=>{for(const rule of rules){if('selectorText' in rule){let selector=rule.selectorText;for(const [id,prefix] of ids)selector=selector.replace(new RegExp('#'+id+'(?![\\w-])','g'),'#'+prefix);rule.selectorText=selector;}
          if('style' in rule)for(const property of [...rule.style])rule.style.setProperty(property,refs(rule.style.getPropertyValue(property)),rule.style.getPropertyPriority(property));
          if('cssRules' in rule)walk(rule.cssRules);
        }};walk(sheet.cssRules);style.textContent=[...sheet.cssRules].map(r=>r.cssText).join('\n');
      }
      return new XMLSerializer().serializeToString(doc.documentElement);
    },{source,theme:themes[appearance],key});
    let timer;const svg=await Promise.race([job,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Diagram rendering exceeded 20 seconds.')),20000);})]).finally(()=>clearTimeout(timer));
    if(requests.length)throw new Error('Diagram attempted a resource request.');
    validateDiagramSvg(svg);await writeFile(resolve(cache,key+'.svg'),svg);return svg;
  } finally {await browser.close();}
}
