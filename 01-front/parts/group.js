// Group review uses approved part geometry in its existing vehicle coordinates.
export function groupEntries(reg,start){
 if(!Number.isInteger(start)||start<1||(start-1)%5||start+4>reg.total)return null;
 const byId=new Map(reg.approved.map(a=>[a.id,a]));
 const entries=Array.from({length:5},(_,i)=>byId.get(String(start+i).padStart(3,'0')));
 return entries.every(Boolean)?entries:null;
}
export function combine(meshes){
 if(meshes.length!==5||meshes.some(m=>!(m instanceof Float32Array)||m.length%21))throw Error('Five valid meshes required');
 const out=new Float32Array(meshes.reduce((n,m)=>n+m.length,0));let offset=0;
 for(const m of meshes){out.set(m,offset);offset+=m.length;}
 return out;
}
export async function loadGroup(reg,start,loader=entry=>import('./'+entry)){
 const entries=groupEntries(reg,start);
 if(!entries)throw Error('Deze groep is nog niet volledig goedgekeurd.');
 const meshes=[];
 for(const a of entries){
  const entry=a.activeEntry||a.entry||a.id+'.js';
  if(!/^\d{3}(?:-approved|-r[0-9]+)?\.js$/.test(entry))throw Error('Ongeldig onderdeelbestand');
  const mod=await loader(entry);meshes.push(mod.geometry());
 }
 return combine(meshes);
}

// A group correction never replaces approved geometry until explicitly accepted.
export async function loadCandidate(reg,start,loader=entry=>import('./'+entry)){
 const entries=groupEntries(reg,start),candidate=reg.groupReview?.candidate;
 if(!entries||reg.groupReview.start!==start||!candidate)throw Error('Geen correctieversie beschikbaar.');
 const meshes=[];
 for(const a of entries){
  const name=candidate.entries[a.id]||a.entry||a.id+'.js';
  if(!new RegExp('^'+a.id+'(?:-approved|-r[0-9]+)?\\.js$').test(name))throw Error('Ongeldig revisiebestand');
  const mod=await loader(name);meshes.push(mod.geometry());
 }
 return combine(meshes);
}
