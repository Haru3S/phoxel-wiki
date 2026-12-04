import {expect,type Page} from '@playwright/test';
// SVG reading labels are visually rendered but have a prose equivalent and are
// aria-hidden. Inspect their actual painted shape fills separately from HTML text.
export async function checkDiagramContrast(page:Page){
 const samples=await page.locator('.technical-diagram svg').evaluateAll(svgs=>{
  const rgb=(value:string)=>{const n=value.match(/[\d.]+/g)!.map(Number);return n.slice(0,3);};
  const luminance=(c:number[])=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const probe=document.createElement('span');probe.style.color='var(--wiki-bg)';document.body.append(probe);const base=rgb(getComputedStyle(probe).color);probe.remove();
  const results=[];
  for(const element of svgs){const svg=element as SVGSVGElement;if(!svg.getClientRects().length)continue;
   const shapes=[...svg.querySelectorAll<SVGGeometryElement>('rect,polygon,path,ellipse,circle')].filter(s=>!s.closest('defs,marker'));
   for(const text of svg.querySelectorAll('text')){if(!text.textContent?.trim())continue;const box=text.getBoundingClientRect();if(!box.width||!box.height)continue;const point=new DOMPoint(box.x+box.width/2,box.y+box.height/2);let background=base;
    for(const shape of shapes){if(!(shape.compareDocumentPosition(text)&Node.DOCUMENT_POSITION_FOLLOWING))continue;const fill=getComputedStyle(shape).fill;if(fill==='none'||fill==='rgba(0, 0, 0, 0)')continue;const matrix=shape.getScreenCTM();if(matrix&&shape.isPointInFill(point.matrixTransform(matrix.inverse())))background=rgb(fill);}
    const fg=luminance(rgb(getComputedStyle(text).fill)),bg=luminance(background);results.push({text:text.textContent,ratio:(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)});
   }
  }return results;
 });
 expect(samples.length).toBeGreaterThan(15);expect(samples.filter(s=>s.ratio<7),JSON.stringify(samples,null,2)).toEqual([]);return samples;
}
