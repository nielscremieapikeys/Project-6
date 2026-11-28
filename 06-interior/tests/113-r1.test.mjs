import {geometry, variants, mockCabin, mockCheck} from "../parts/113-r1.js";
function runTests(){
 let count=0;const results=[];function check(c,m){if(!c)throw Error(m);count++;}
 for(const id of Object.keys(variants)){
 const g=geometry(id);check(g instanceof Float32Array&&g.length%21===0,id+" buffer");
 check(g.every(Number.isFinite),id+" finite");let vol=0;const edges=new Map();
 const key=p=>p.map(x=>x.toFixed(6)).join(",");
 for(let i=0;i<g.length;i+=21){
 const a=Array.from(g.slice(i,i+3)),b=Array.from(g.slice(i+7,i+10)),c=Array.from(g.slice(i+14,i+17));
 const u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 check(Math.hypot(...n)>1e-8,id+" area");const normal=Array.from(g.slice(i+3,i+6));check(Math.abs(Math.hypot(...normal)-1)<1e-6&&n.reduce((s,x,j)=>s+x*normal[j],0)>0,id+" normal");
 vol+=(a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6;
 for(const [p,q] of [[a,b],[b,c],[c,a]]){const p1=key(p),q1=key(q),k=[p1,q1].sort().join("|");const old=edges.get(k)||[0,0];old[0]++;old[1]+=p1<q1?1:-1;edges.set(k,old);}
 }
 check([...edges.values()].every(([n,d])=>n===2&&d===0),id+" closed manifold");check(vol>0,id+" outward volume");
 const m=mockCheck(id);check(!m.outside&&m.hits.length===0,id+" mock clear");
 check(mockCheck(id,mockCabin,[{name:"intrusion",min:[-.1,.26,-.2],max:[.1,.32,.2]}]).hits.includes("intrusion"),id+" detect planted overlap");
 check(mockCheck(id,{min:[-.4,.23,-1.08],max:[.4,1.08,1.08]},[]).outside,id+" reject narrow cabin");
 results.push({variant:id,triangles:g.length/21,vertices:g.length/7,volumeM3:+vol.toFixed(6),mock:m});
 }
 let threw=false;try{geometry("invalid")}catch(e){threw=true}check(threw,"invalid variant");return {assertions:count,results};
}
console.log(JSON.stringify(runTests(),null,2));
