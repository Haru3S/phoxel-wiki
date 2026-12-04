import {test,expect} from '@playwright/test';
import {url} from './base';
import {checkReadingContrast} from './reading-contrast';
for(const theme of ['light','dark'])test(`${theme}: shared authoring in a temporary documentation space`,async({page})=>{
 await page.addInitScript(t=>localStorage.setItem('starlight-theme',t),theme);
 await page.goto(url('/temporary-space/'));await expect(page.locator('main mark')).toHaveCount(1);await expect(page.locator('main u')).toHaveCount(1);await expect(page.locator('.katex-mathml')).toHaveCount(2);await expect(page.locator('.starlight-aside--caution')).toHaveCount(1);
 await expect(page.getByRole('link',{name:'Local heading',exact:true})).toHaveAttribute('href',url('/temporary-space/guides/sample/#example'));
 await expect(page.getByRole('link',{name:'Cross-space tools',exact:true})).toHaveAttribute('href',url('/phoxel/authoring/'));
 await checkReadingContrast(page);
 await page.goto(url('/temporary-space/guides/sample/'));await expect(page.locator('.article-notice')).toHaveCount(2);await expect(page.locator('.infobox')).toHaveCount(1);await expect(page.locator('.color-scale.vertical')).toHaveCount(1);await checkReadingContrast(page);
 await page.setViewportSize({width:320,height:800});expect(await page.locator('.align-left,.align-right').evaluateAll(es=>es.every(e=>getComputedStyle(e).float==='none'))).toBeTruthy();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
