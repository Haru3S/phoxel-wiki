const mapping={NOTE:'note',TIP:'tip',IMPORTANT:'note',CAUTION:'caution',WARNING:'caution',DANGER:'danger'};
export function calloutsPlugin(){
 return {name:'phoxel-alerts',blockquote(node,ctx){
  const first=node.children[0],leading=first?.type==='paragraph'&&first.children[0];
  if(!leading||leading.type!=='text')return;
  const match=/^\[!([A-Z]+)\]([+-]?)([^\n]*)(?:\n|$)/i.exec(leading.value);
  if(!match)return;
  const category=match[1].toUpperCase();
  const variant=mapping[category];if(!variant)throw new Error(`Unsupported alert category: ${category}`);
  if(match[2])throw new Error('Collapsible Obsidian callout markers are not qualified. Wrap a native Aside in Disclosure instead.');
  if(!match[0].includes('\n')&&first.children.length>1)throw new Error('Alert titles must be plain text; use native Aside for rich titles.');
  const title=match[3].trim()||(category==='IMPORTANT'?'Important':category[0]+category.slice(1).toLowerCase());
  ctx.setProperty(leading,'value',leading.value.slice(match[0].length));
  const label={type:'paragraph',data:{directiveLabel:true},children:[{type:'text',value:title}]};
  ctx.replaceNode(node,{type:'containerDirective',name:variant,children:[label,...node.children]});
 }};
}
