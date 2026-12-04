// Use the same parser instance/version as Astro's installed Markdown adapter.
// Other extensions may retain a different compatible Satteri version in the lockfile.
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
const adapterRequire=createRequire(import.meta.resolve('@astrojs/markdown-satteri'));
export const {markdownToHtml,mdxToJs,markdownToMdast,mdxToMdast}=await import(/* @vite-ignore */ pathToFileURL(adapterRequire.resolve('satteri')).href);
