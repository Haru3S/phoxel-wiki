// Native GFM emits disabled checkbox inputs without accessible names.
// Name them from their own list-item text without changing checked/disabled semantics.
export function taskLabels(){return {name:'phoxel-task-labels',element:{filter:['input'],visit(node,ctx){
 if(node.properties?.type!=='checkbox'||!node.properties.disabled)return;
 let parent=ctx.parent(node);while(parent&&parent.tagName!=='li')parent=ctx.parent(parent);
 const text=n=>n.type==='text'?n.value:(n.children??[]).map(text).join(' ');
 const label=parent&&text(parent).replace(/\s+/g,' ').trim();
 if(!label)throw new Error('Task-list items require meaningful text.');
 ctx.setProperty(node,'aria-label',label);
}}};}
