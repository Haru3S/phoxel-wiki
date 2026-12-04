import { markdownToMdast } from './parser.mjs';
import { createHash } from 'node:crypto';

const text = value => ({ type:'text', value });
const element = (name, children, properties={}) => ({ type:'phoxelInline', data:{hName:name,hProperties:properties}, children });
function plain(node){return node.value??(node.children??[]).map(plain).join('');}
function decodedLength(raw){const tree=markdownToMdast('Z'+raw+'Z',{features:{smartPunctuation:true}});return plain(tree).length-2;}

export function inlinePlugin() {
  return { name:'phoxel-inline', options:{position:true},
    text(node,ctx) {
      const start=node.position?.start.offset,end=node.position?.end.offset;
      if(start===undefined||end===undefined||!/[=+|]{2}/.test(node.value))return;
      const raw=ctx.source.slice(start,end);
      let parent=ctx.parent(node);
      while(parent){if(['link','linkReference'].includes(parent.type)&&raw.includes('||'))throw new Error('Spoiler controls cannot be nested inside links.');parent=ctx.parent(parent);}
      const escaped=index=>{let count=0;while(index>0&&raw[--index]==='\\')count++;return count%2===1;};
      const positions=new Map([[0,0],[raw.length,node.value.length]]);
      const position=index=>{if(!positions.has(index))positions.set(index,decodedLength(raw.slice(0,index)));return positions.get(index);};
      let count=0;
      function parse(from,to,depth=0){
        if(depth>8)throw new Error('Inline extension nesting exceeds eight levels.');
        const result=[];let cursor=from,literal=from;
        while(cursor<to-1){
          const marker=raw.slice(cursor,cursor+2);
          if(!['==','++','||'].includes(marker)||escaped(cursor)||/[\p{L}\p{N}]/u.test(raw[cursor-1]??'')||/\s/.test(raw[cursor+2]??'')){cursor++;continue;}
          let close=cursor+2;
          while(close<to-1&&(raw.slice(close,close+2)!==marker||escaped(close)||/\s/.test(raw[close-1]??'')))close++;
          if(close>=to-1||close===cursor+2||raw.slice(cursor+2,close).includes('\n')){cursor+=2;continue;}
          if(++count>64)throw new Error('Too many inline extension spans in one text run.');
          if(node.value.slice(position(cursor),position(cursor)+2)!==marker||node.value.slice(position(close),position(close)+2)!==marker)throw new Error('Inline source mapping mismatch; use native MDX markup for this composition.');
          if(cursor>literal)result.push(text(node.value.slice(position(literal),position(cursor))));
          const children=parse(cursor+2,close,depth+1);
          if(marker==='||'){
            const id='spoiler-'+createHash('sha256').update(String(ctx.fileURL)+':'+String(start+cursor)).digest('hex').slice(0,16);
            result.push(element('span',[element('button',[text('Reveal spoiler')],{type:'button',popoverTarget:id}),element('span',children,{id,popover:'auto',className:['author-spoiler']})],{className:['spoiler-control']}));
          }else result.push(element(marker==='=='?'mark':'u',children));
          cursor=close+2;literal=cursor;
        }
        if(literal<to)result.push(text(node.value.slice(position(literal),position(to))));
        return result;
      }
      const children=parse(0,raw.length);
      if(count)ctx.replaceNode(node,children);
    },
  };
}
