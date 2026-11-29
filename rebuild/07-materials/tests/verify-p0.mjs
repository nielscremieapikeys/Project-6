import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=process.cwd(),read=p=>readFileSync(join(root,p)),sha=b=>createHash('sha256').update(b).digest('hex'),blob=b=>createHash('sha1').update(Buffer.concat([Buffer.from('blob '+b.length+'\\0'),b])).digest('hex');
function parse(buf,escaped=false){const t=buf.toString('utf8');const lines=escaped&&t.includes('\\\\n')&&!t.includes('\\n')?t.split('\\\\n'):t.split(/\\r?\\n/);return lines.map(x=>x.trim()).filter(Boolean).map(x=>{const a=x.split(/\\s+/);return {hash:a[0],path:a.slice(1).join(' ')}})}
const atlas=JSON.parse(read('shared/references/ATLAS.json')),orig=parse(read('shared/references/original/SHA256SUMS'));
assert.equal(atlas.images.length,6);
for(const im of atlas.images){const b=read('shared/references/original/'+im.file),sum=orig.find(x=>x.path===im.file);assert.ok(sum);assert.equal(sha(b),sum.hash);assert.equal(blob(b),im.sourceBlob)}
const idx=JSON.parse(read('shared/references/component-visibility-v3/component_visibility_index.json')),m=JSON.parse(read('shared/references/component-visibility-v3/measurements.json')),v3=parse(read('shared/references/component-visibility-v3/SHA256SUMS.txt'),true),map=new Map(v3.map(x=>[x.path,x.hash]));
const features=m.frames.flatMap(x=>x.features);
assert.equal(m.frames.length,16);assert.equal(idx.frames.length,16);assert.equal(Object.keys(idx.feature_index).length,45);assert.equal(Object.values(idx.feature_index).reduce((n,a)=>n+a.length,0),247);assert.equal(features.length,263);assert.equal(features.reduce((n,x)=>n+x.segments.length,0),1220);assert.equal(features.reduce((n,x)=>n+x.corners.length,0),1001);assert.equal(Object.keys(m.cross_view_index).length,46);
for(let i=0;i<16;i++){const p='source/frame_'+String(i+1).padStart(2,'0')+'.png',b=read('shared/references/component-visibility-v3/'+p);assert.equal(sha(b),m.frames[i].source_sha256);assert.equal(map.get(p),m.frames[i].source_sha256)}
for(const es of Object.values(idx.feature_index))for(const e of es){assert.ok(existsSync(join(root,'shared/references/component-visibility-v3',e.file)));assert.ok(map.has(e.file))}
assert.equal(v3.filter(x=>x.path==='README.md').length,1);
let verified=0;for(const x of v3){if(x.path==='README.md')continue;assert.equal(sha(read('shared/references/component-visibility-v3/'+x.path)),x.hash,x.path);verified++}assert.equal(verified,318);
const rows=p=>read(p).toString('utf8').trim().split(/\\r?\\n/).length-1;
assert.equal(rows('shared/references/component-visibility-v3/features.csv'),263);assert.equal(rows('shared/references/component-visibility-v3/segments.csv'),1220);assert.equal(rows('shared/references/component-visibility-v3/corners.csv'),1001);
console.log(JSON.stringify({originalPhotos:6,v3Frames:16,featureIds:45,crops:247,featureInstances:263,segments:1220,corners:1001,crossViewKeys:46,v3ManifestVerified:verified,archivedReadmeSkipped:1},null,2));
