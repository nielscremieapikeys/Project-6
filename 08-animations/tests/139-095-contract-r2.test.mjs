import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
function checkContract(m){
 const rows=[];const test=(name,ok)=>rows.push({name,status:ok?"PASS":"FAIL"});
 const c=m.coordinateContract,p=m.profile;
 test("R2 remains proposed, source geometry R1 pinned",m.status==="proposed-not-approved"&&m.geometryCommit==="a6571c600b3f0aafd2f30d3a1802dfaf7fc83709");
 test("same local/vehicle translation rule",c.vehicle==="part.pivots[side] and no translation"&&c.local==="zero pivot and add part.pivots[side] exactly once; geometry already mirrored");
 test("same spin axis, rolling radius and caliper parent",JSON.stringify(c.axis)==="[1,0,0]"&&c.rollingRadius===.359&&c.caliper==="steering/suspension only");
 test("unresolved final dependencies remain null",["finalBeadSeat","finalOffset","finalRimWidth","hub","brakeClearance","archClearance"].every(k=>p[k]===null));
 return rows;
}
const cwd=fileURLToPath(new URL('../../',import.meta.url));
const raw=execFileSync('git',['show','fe016753fdedd7a8a1da264e36050325280cf6bd:05-wheels/parts/095-interface-r2.json'],{cwd});
const blob=createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');
if(blob!=='eaffac6b578a57b98fa8d7032e65542ab9a4be78')throw Error('Pinned interface blob mismatch');
const rows=checkContract(JSON.parse(raw.toString('utf8')));
console.log(JSON.stringify(rows,null,2));
if(rows.some(r=>r.status==='FAIL'))process.exitCode=1;
