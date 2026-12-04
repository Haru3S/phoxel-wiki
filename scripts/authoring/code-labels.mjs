import {createHash} from 'node:crypto';
// Expressive Code dynamically makes overflowing <pre>s keyboard regions.
// Supply their names through its supported AST hook before that enhancement.
export function codeLabels(){return {name:'Phoxel code region names',hooks:{postprocessRenderedBlock({codeBlock,renderData}){
 const position=codeBlock.parentDocument?.positionInDocument?.groupIndex;
 const identity=position===undefined?createHash('sha256').update(codeBlock.code).digest('hex').slice(0,8):position+1;
 const label=`Code sample ${identity}: ${codeBlock.props.title??codeBlock.language??'plain text'}`;
 const walk=node=>{if(node.type==='element'&&node.tagName==='pre'){node.properties.ariaLabel=label;node.properties.tabIndex=0;node.properties.role='region';}for(const child of node.children??[])walk(child);};walk(renderData.blockAst);
}}};}
