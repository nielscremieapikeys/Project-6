// Caller owns trusted fixture manifest and synchronous SHA-256 provider. Review only, not auth.
export function createRegistry(fixtures,digest){
 if(typeof digest!=='function')throw TypeError('digest required');
 const allowed=new Map(fixtures.map(f=>[f.key,Object.freeze({...f})]));if(allowed.size!==fixtures.length)throw Error('duplicate fixture');
 const entries=new WeakMap();
 const valid=(draw,b)=>{try{const f=allowed.get(b.key),a=draw.vertices;return !!f&&b.enabled===true&&b.prevalidated===true&&b.vertices===a&&a instanceof Float32Array&&a.length>0&&a.length%21===0&&a.every(Number.isFinite)&&['sourceId','variant','zone','materialId','sourceBlob','meshSha256'].every(k=>b[k]===f[k])&&digest(a)===f.meshSha256;}catch{return false}};
 return Object.freeze({register(draw,proposal){if(!draw||typeof draw!=='object')return null;entries.delete(draw);const b=Object.freeze({...proposal});if(!valid(draw,b))return null;entries.set(draw,b);return b;},verify(draw,b){if(!draw||entries.get(draw)!==b)return false;if(!valid(draw,b)){entries.delete(draw);return false;}return true;},invalidate(draw){entries.delete(draw);}});
}
// For unchanged 128/129 resolvers: external validation first, then exact legacy resolver contract.
export function guardedPaint(resolve,draw,binding,registry){if(!registry.verify(draw,binding))return {path:'legacy',draw};return resolve(draw,binding,new WeakMap([[draw,binding]]));}
