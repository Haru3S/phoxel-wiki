import { wikiMedia } from '../../src/config/media.ts';
const key=value=>value.normalize('NFC').trim().toLowerCase();
export function resolveMedia(identity,dimensions='',registry=wikiMedia){
 if(identity.includes('#'))throw new Error('Article-section transclusion is deferred; use a wikilink or explicit Figure.');
 const matches=registry.filter(m=>[m.id,m.src,m.src.split('/').at(-1)].some(alias=>key(alias)===key(identity)));
 if(matches.length!==1)throw new Error(`${matches.length?'Ambiguous':'Unresolved'} wiki media: ${identity}`);
 const media=matches[0];
 if(!media.alt?.trim()||!media.src.startsWith('/media/')||media.src.includes('..')||!Number.isInteger(media.width)||!Number.isInteger(media.height)||media.width<1||media.height<1)throw new Error('Wiki media requires a local path, explicit alternative and intrinsic dimensions.');
 if(dimensions&&!/^[1-9]\d{0,3}(?:x[1-9]\d{0,3})?$/.test(dimensions))throw new Error('Wiki image alias must be a width or width x height bounding box; use Figure for custom metadata.');
 const [width,height]=dimensions?dimensions.split('x').map(Number):[media.width];
 if(width>4096||(height&&height>4096))throw new Error('Wiki image bounds exceed 4096 pixels.');
 return {...media,displayWidth:width,displayHeight:height};
}
