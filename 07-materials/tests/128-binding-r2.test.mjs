import assert from 'node:assert/strict';
import {resolveDraw} from '../parts/128-binding-r2.mjs';
import {geometry as nose} from '../../01-front/parts/001.js';
import {geometry as hood} from '../../01-front/parts/002.js';
const mk=vertices=>({vertices}),entry=(draw,extra={})=>Object.freeze({enabled:true,prevalidated:true,zone:'silver-paint',materialId:'silver_metallic',sourceId:'test-only',vertices:draw.vertices,...extra});
export function exercise(meshes){
 let count=0;const check=(ok)=>{assert.ok(ok);count++};
 for(const [id,vertices,paint] of meshes){const draw=mk(vertices),before=vertices.slice(),binding=entry(draw,{sourceId:id,zone:paint?'silver-paint':'rim'}),registry=new WeakMap([[draw,binding]]);check(resolveDraw(draw,binding,registry).path===(paint?'candidate':'legacy'));check(resolveDraw(draw,binding,registry).draw===draw);check(before.every((x,i)=>Object.is(x,vertices[i])));check(resolveDraw(draw,binding).path==='legacy');check(resolveDraw(draw,{...binding},registry).path==='legacy');}
 const draw=mk(nose()),b=entry(draw),r=new WeakMap([[draw,b]]);check(resolveDraw(draw,b,r).path==='candidate');
 for(const patch of [{zone:undefined},{zone:'rim'},{zone:7},{enabled:1},{prevalidated:false},{prevalidated:1},{materialId:undefined},{sourceId:''},{vertices:draw.vertices.slice()}]){const v=entry(draw,patch);check(resolveDraw(draw,v,new WeakMap([[draw,v]])).path==='legacy')}
 check(resolveDraw(draw,null,r).path==='legacy');check(resolveDraw(draw,b,new WeakMap()).path==='legacy');check(resolveDraw(draw,b,{}).path==='legacy');check(resolveDraw(mk(draw.vertices),b,r).path==='legacy');const old=draw.vertices;draw.vertices=old.slice();check(resolveDraw(draw,b,r).path==='legacy');draw.vertices=old;draw.wire=true;check(resolveDraw(draw,b,r).path==='legacy');delete draw.wire;draw.clay=true;check(resolveDraw(draw,b,r).path==='legacy');delete draw.clay;const t=old[6];old[6]=NaN;check(resolveDraw(draw,b,r).path==='legacy');old[6]=t;
 return count;
}
if(process.argv[1]?.endsWith('128-binding-r2.test.mjs'))console.log(JSON.stringify({checks:exercise([['001',nose(),true],['002',hood(),true]])}));
