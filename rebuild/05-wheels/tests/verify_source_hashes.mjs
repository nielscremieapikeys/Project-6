import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,"../../..");
const matrix=JSON.parse(fs.readFileSync(path.join(here,"..","EVIDENCE_MATRIX.json"),"utf8"));
const parseManifest=text=>Object.fromEntries(text.replace(/\\n/g,"\n").split(/\r?\n/).filter(Boolean).map(line=>{const m=line.match(/^([a-f0-9]{64})\s+(.+)$/);return m?[m[2],m[1]]:[]}));
const v3Root=path.join(root,"shared/references/component-visibility-v3");
const v3=parseManifest(fs.readFileSync(path.join(v3Root,"SHA256SUMS.txt"),"utf8"));
const original=parseManifest(fs.readFileSync(path.join(root,"shared/references/original/SHA256SUMS"),"utf8"));
const hash=file=>createHash("sha256").update(fs.readFileSync(file)).digest("hex");
let count=0;
for(const photo of matrix.source_hashes.original_photos){
 const relative=path.basename(photo.path),expected=original[relative],actual=hash(path.join(root,photo.path));
 assert.ok(expected,"missing original manifest entry: "+relative);
 assert.equal(actual,expected,"original photo hash mismatch: "+relative);
 assert.equal(actual,photo.sha256,"evidence matrix hash mismatch: "+relative);
 count++;
}
for(const crop of matrix.source_hashes.v3_feature_crops){
 const prefix="shared/references/component-visibility-v3/";
 assert.ok(crop.path.startsWith(prefix),"unexpected V3 crop path: "+crop.path);
 const relative=crop.path.slice(prefix.length),expected=v3[relative],actual=hash(path.join(root,crop.path));
 assert.ok(expected,"missing V3 manifest entry: "+relative);
 assert.equal(actual,expected,"V3 crop hash mismatch: "+relative);
 assert.equal(actual,crop.sha256,"evidence matrix hash mismatch: "+relative);
 count++;
}
assert.equal(count,42);
console.log("SHA-256 verified: "+count+" files (6 original photos + 36 V3 feature crops).");
