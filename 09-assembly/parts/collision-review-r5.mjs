function collisionReview(source,exterior,digest){const bytes=b=>new Uint8Array(b.buffer,b.byteOffset,b.byteLength),hash=digest(bytes(source));if(exterior.sourceSha256!==hash||exterior.renderOnly!==true||exterior.collision!==null||exterior.surface===source||digest(bytes(exterior.surface))!==exterior.exteriorSha256)throw Error("untrusted review exterior");const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<source.length;i+=7)for(let j=0;j<3;j++){min[j]=Math.min(min[j],source[i+j]);max[j]=Math.max(max[j],source[i+j])}return {kind:"source-bound-AABB-broadphase-study",sourceSha256:hash,min,max,collisionGeometry:null,physicalClearance:null,productionReady:false}}

function overlap(a,b){if(a.kind!=="source-bound-AABB-broadphase-study"||b.kind!==a.kind)throw Error("invalid proxy");return a.min.every((x,i)=>x<=b.max[i]&&b.min[i]<=a.max[i])}

function collisionGate(render,proxy){return {reviewRenderable:render?.renderOnly===true&&proxy?.kind==="source-bound-AABB-broadphase-study"&&proxy.sourceSha256===render.sourceSha256&&proxy.collisionGeometry===null,collisionAllowed:false,productionReady:false}}
export {collisionReview,overlap,collisionGate};
