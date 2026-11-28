// node 09-assembly/tests/review-r3.test.mjs <snapshot-root> <main-snapshot-root>
// snapshot-root/<reviewedHead>/<source path>; main-snapshot-root/00-coordinator/*.json.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {validateReview} from '../parts/review-validator.js';
const [root,mainRoot]=process.argv.slice(2);if(!root||!mainRoot)throw Error('snapshot roots required');
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');const digest=x=>createHash('sha256').update(x).digest('hex');
const inv=JSON.parse(read('09-assembly/REVIEW_INVENTORY_R3.json')),mText=read('09-assembly/MANIFEST.json');if(digest(mText)!==inv.manifestSha256)throw Error('manifest changed');
const u=JSON.parse(readFileSync(resolve(mainRoot,'00-coordinator/USER_APPROVALS_R1.json'),'utf8')),a=JSON.parse(readFileSync(resolve(mainRoot,'00-coordinator/APPROVALS.json'),'utf8'));
function tests(inv,u,a,m,read,digest,validateReview){
 const passed=[],clone=x=>JSON.parse(JSON.stringify(x)),test=(n,b)=>{if(!b)throw Error("FAIL "+n);passed.push(n)},v=(i=inv,z=u,b=a,c=m,reader=read)=>validateReview(i,z,b,c,reader,digest);
 const res=v();test("nine reviewed snapshots, thirteen unique, five locked, no activation",!res.errors.length&&!res.active.length&&!res.productionReady);
 for(const [name,mut] of [["duplicate review",x=>x.entries[1]=x.entries[0]],["missing review",x=>x.entries.pop()],["new head cannot inherit approval",x=>x.entries[0].observedHead="f".repeat(40)],["wrong reviewed head",x=>x.entries[0].reviewedHead="f".repeat(40)],["variant selection rejected",x=>x.entries[2].variantSelected="A"],["technical acceptance rejected",x=>x.entries[0].technicalAcceptance=true],["activation rejected",x=>x.entries[0].active=true],["technical release rejected",x=>x.entries[0].technicalRelease=true],["re-review not precondition",x=>x.entries[0].reReviewIsPrecondition=true],["missing user approval",x=>x.entries[0].userApproval=false],["source tamper",x=>x.entries[0].sha256="0".repeat(64)],["malformed source path",x=>x.entries[0].path="../bad.js"],["dependency tamper",x=>x.entries.find(z=>z.id==="128").dependencies[0].sha256="0".repeat(64)],["double count 004",x=>x.uniqueUserApprovedPartIds=14]]){const x=clone(inv);mut(x);const y=v(x);test(name,y.errors.length>0&&!y.active.length&&!y.productionReady)}
 const bad=clone(m);bad.slots[5].status="approved";bad.slots[5].active={revision:1};test("active manifest promotion refused",v(inv,u,a,bad).errors.length>0);
 const badR=clone(u);badR.entries[0].technicalRelease=true;test("invalid central user register rejected",v(inv,badR).errors.length>0);test("null schema",v(null).errors.length>0);test("missing source",v(inv,u,a,m,()=>{throw Error("missing")}).errors.length>0);return passed
}
for(const t of tests(inv,u,a,JSON.parse(mText),(h,p)=>readFileSync(resolve(root,h,p),'utf8'),digest,validateReview))console.log('PASS '+t);
