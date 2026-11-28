import {writeFileSync,mkdirSync} from 'node:fs';
import {vertexShader,fragmentShader} from '../../shared/baseline/roadster-material.js';
import {shade} from '../parts/128-cpu-preview.mjs';
import {exercise} from './128-binding-r2.test.mjs';
import {geometry as nose} from '../../01-front/parts/001.js';
import {geometry as hood} from '../../01-front/parts/002.js';
const out=process.argv[2];if(!out)throw Error('output directory required');mkdirSync(out,{recursive:true});
const meshes=[['001',nose(),true],['002',hood(),true]];
for(const [id,path,paint] of [['057','../../04-rear-and-spoiler/parts/057-candidate.js',true],['095','../../05-wheels/parts/095.js',false]]){try{meshes.push([id,(await import(path)).geometry(),paint])}catch(e){console.warn('optional candidate missing',id,String(e))}}
const checks=exercise(meshes);const samples=[];
for(const candidate of [false,true])for(const lighting of [0,1])for(const tone of [.82,1])for(let j=0;j<9;j++)for(let i=0;i<9;i++){const x=(i-4)/5,y=(j-4)/5,q=x*x+y*y;if(q>=1)continue;const n=[x,y,Math.sqrt(1-q)];samples.push({candidate,lighting,tone,n,rgb:shade(n,tone,Boolean(lighting),candidate).map(z=>Math.round(z*255))})}
function replace(s,a,b){if(s.split(a).length!==2)throw Error('baseline anchor changed');return s.replace(a,b)}
let candidate=replace(fragmentShader,'vec3 base=vec3(.56,.58,.60);float metal=.40,rough=.29,coat=.70,alpha=1.;','vec3 base=vec3(.58,.60,.62);float metal=.65,rough=.28,coat=.75,alpha=1.;');
candidate=replace(candidate,'col+=env(r,.09)*fresnel(nv,vec3(.04))*coat*.70;','col*=1.-coat*fresnel(nv,vec3(.04));\n col+=env(r,.12)*fresnel(nv,vec3(.04))*coat*.70;');
for(const [id,v] of meshes)writeFileSync(out+'/'+id+'.bin',Buffer.from(v.buffer,v.byteOffset,v.byteLength));
writeFileSync(out+'/inputs.json',JSON.stringify({checks,samples,meshes:meshes.map(([id,v,paint])=>({id,paint,triangles:v.length/21})),vertexShader,fragmentShader,candidate}));console.log(JSON.stringify({checks,samples:samples.length,meshes:meshes.map(([id,v])=>[id,v.length/21])}));
