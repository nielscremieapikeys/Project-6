import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const read=p=>readFileSync(resolve(process.cwd(),p));
const sha=b=>createHash('sha256').update(b).digest('hex');
const gitBlob=b=>createHash('sha1').update(Buffer.concat([Buffer.from('blob '+b.length+'\\0'),b])).digest('hex');
const lines=(p)=>read(p).toString('utf8').trim().split(/\\r?\\n/).filter(Boolean);
const original=JSON.parse(read('shared/references/ATLAS.json'));
const originalSums=lines('shared/references/original/SHA256SUMS');
let originalVerified=0;
for(const line of originalSums){const [expected,file]=line.trim().split(/\\s+/);const b=read('shared/references/original/'+file);if(sha(b)!==expected)throw Error('original SHA256 mismatch '+file);const im=original.images.find(x=>x.file===file);if(im&&gitBlob(b)!==im.sourceBlob)throw Error('original Git blob mismatch '+file);originalVerified++;}
const raw=read('shared/references/component-visibility-v3/SHA256SUMS.txt').toString('utf8');
const manifestLines=raw.replace(/\\\\n/g,'\\n').split(/\\r?\\n/).filter(Boolean);
let v3Verified=0,readmeSkipped=false;
for(const line of manifestLines){const m=line.match(/^([a-f0-9]{64})\\s+(.+)$/);if(!m)throw Error('invalid V3 checksum line');if(m[2]==='README.md'){readmeSkipped=true;continue;}const b=read('shared/references/component-visibility-v3/'+m[2]);if(sha(b)!==m[1])throw Error('V3 SHA256 mismatch '+m[2]);v3Verified++;}
const v2=JSON.parse(read('shared/references/angle-atlas-v2/measurements.json'));
const v3=JSON.parse(read('shared/references/component-visibility-v3/component_visibility_index.json'));
const cropRows=lines('shared/references/component-visibility-v3/component_visibility_index.csv').length-1;
const features=v2.frames.reduce((n,f)=>n+f.features.length,0);
const segments=v2.frames.reduce((n,f)=>n+f.features.reduce((s,x)=>s+(x.segments?.length||0),0),0);
const corners=v2.frames.reduce((n,f)=>n+f.features.reduce((s,x)=>s+(x.corners?.length||0),0),0);
const annotations=original.images.reduce((n,x)=>n+x.annotations.length,0);
if(originalVerified!==6||annotations!==113||features!==263||segments!==1220||corners!==1001||v3.frames.length!==16||Object.keys(v3.feature_index).length!==45||cropRows!==247||manifestLines.length!==319||v3Verified!==318||!readmeSkipped)throw Error('reference count mismatch');
console.log(JSON.stringify({originalPhotosVerified:originalVerified,originalAnnotations:annotations,v2Frames:v2.frames.length,v2Features:features,v2Segments:segments,v2Corners:corners,v3Frames:v3.frames.length,v3FeatureIds:Object.keys(v3.feature_index).length,v3CropRows:cropRows,v3ManifestEntries:manifestLines.length,v3AssetsVerified:v3Verified,canonicalReadmeSkipped:readmeSkipped},null,2));
