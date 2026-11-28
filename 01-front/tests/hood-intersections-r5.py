"""Tolerance-based actual triangle diagnostics; not exact solid certification."""
import sys,json,numpy as np
from pathlib import Path
from scipy.spatial import cKDTree
root=Path(sys.argv[1]); EPS=1e-7

def load(n):return np.fromfile(root/(n+'.bin'),dtype='<f4').reshape(-1,3,7)[:,:,:3].astype(float)
def candidates(a,b,self=False):
    ac=a.mean(1);bc=b.mean(1);ar=np.linalg.norm(a-ac[:,None],axis=2).max(1);br=np.linalg.norm(b-bc[:,None],axis=2).max(1);lo=a.min(1);hi=a.max(1);bl=b.min(1);bh=b.max(1);out=[]
    for i,js in enumerate(cKDTree(bc).query_ball_point(ac,ar+br.max()+EPS)):
        j=np.asarray(js,dtype=int);j=j[(bl[j]<=hi[i]+EPS).all(1)&(bh[j]>=lo[i]-EPS).all(1)];j=j[j>i] if self else j
        if len(j):out.append(np.column_stack((np.full(len(j),i),j)))
    return np.concatenate(out) if out else np.empty((0,2),int)
def dot(a,b):return np.sum(a*b,axis=-1)
def unit(a):return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-30)
def hit(p,d,t):
    e=t[:,1]-t[:,0];f=t[:,2]-t[:,0];h=np.cross(d,f);det=dot(e,h);s=p-t[:,0];q=np.cross(s,e);den=np.where(abs(det)>1e-14,det,1);return dot(s,h)/den,dot(d,q)/den,dot(f,q)/den,abs(det)>1e-14
def strict(a,b):
    out=np.zeros(len(a),bool)
    for i in range(3):
        u,v,t,ok=hit(a[:,i],a[:,(i+1)%3]-a[:,i],b);out|=ok&(u>1e-6)&(v>1e-6)&(u+v<1-1e-6)&(t>1e-6)&(t<1-1e-6)
    return out
def coplanar(a,b):
    n=unit(np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]));m=unit(np.cross(b[:,1]-b[:,0],b[:,2]-b[:,0]));ok=(np.linalg.norm(np.cross(n,m),axis=1)<=1e-5)&(abs(dot(b-a[:,0,None],n[:,None])).max(1)<=EPS)
    for t in [a,b]:
        for i in range(3):
            d=unit(np.cross(n,t[:,(i+1)%3]-t[:,i]));x=dot(a,d[:,None]);y=dot(b,d[:,None]);ok&=(np.minimum(x.max(1),y.max(1))-np.maximum(x.min(1),y.min(1))>EPS)
    return ok
def inside(p,a):
    for d in [[.317,.719,.617],[-.589,.269,.761]]:
        u,v,t,ok=hit(p,np.array(d),a);k=ok&(t>1e-8)&(u>=-1e-8)&(v>=-1e-8)&(u+v<=1+1e-8)
        if np.any(k&(np.minimum(np.minimum(u,v),1-u-v)<1e-8)) or k.sum()%2!=1:return False
    return True
def role(n,i):
    n=n.replace('miter-','').replace('bevel-','');N,M={'003-r3':(98,24),'004-r2':(98,24),'005-r2':(98,36),'006':(98,36),'002':(48,40)}[n];k=4*N*M
    if i<k:return 'outer' if i%4<2 else 'inner'
    if i<k+4*N:return 'wall-v0' if (i-k)%4<2 else 'wall-v1'
    return 'wall-u0' if (i-k-4*N)%4<2 else 'wall-u1'
def check(x,y,self=False):
    a,b=load(x),load(y);ij=candidates(a,b,self);p,q=a[ij[:,0]],b[ij[:,1]];s=strict(p,q)|strict(q,p);c=coplanar(p,q);r={'aabbPairs':len(ij),'strict':int(s.sum()),'coplanarPositiveArea':int(c.sum()),'strictRoles':{},'coplanarRoles':{}}
    for flags,name in [(s,'strictRoles'),(c,'coplanarRoles')]:
        for i,j in ij[flags]:
            k=role(x,i)+'/'+role(y,j);r[name][k]=r[name].get(k,0)+1
    if x.startswith('bevel-002') and s.any():
        a,b=p[s],q[s];points=[]
        for aa,bb in [(a,b),(b,a)]:
            for i in range(3):
                d=aa[:,(i+1)%3]-aa[:,i];u,v,t,ok=hit(aa[:,i],d,bb);k=ok&(u>1e-6)&(v>1e-6)&(u+v<1-1e-6)&(t>1e-6)&(t<1-1e-6);points.extend((aa[:,i]+d*t[:,None])[k])
        pts=np.array(points);t=(pts[:,2]+2.19)/.71;edge=np.stack([np.sign(pts[:,0])*(.62-.04*t),.488+.169*t,pts[:,2]],axis=1);r['strictHitCount']=len(pts);r['maxDistanceToAnalyticSeamM']=float(np.linalg.norm(pts-edge,axis=1).max());r['maxVerticalDepthFromSeamM']=float(np.max(edge[:,1]-pts[:,1]))
    return r
flat=np.array([[[0.,0,0],[1,0,0],[0,1,0]]]);cut=np.array([[[.2,.2,-1],[.2,.2,1],[.7,.2,1]]]);touch=np.array([[[0.,0,0],[1,0,0],[0,-1,0]]]);assert strict(cut,flat)[0] and not strict(touch,flat)[0] and not coplanar(flat,touch)[0] and coplanar(flat,flat)[0]
out={'method':'AABB, strict edge-triangle, tolerance-based positive-area coplanar SAT, dual ray parity samples; not exact predicates','epsilonM':EPS,'pairs':{},'self':{},'containment':{}}
for a,b in [('002','003-r3'),('002','004-r2'),('bevel-002','bevel-003-r3'),('bevel-002','bevel-004-r2'),('003-r3','005-r2'),('004-r2','006'),('bevel-003-r3','miter-005-r2'),('bevel-004-r2','miter-006')]:out['pairs'][a+'/'+b]=check(a,b)
for a in ['002','003-r3','004-r2','005-r2','006','bevel-002','bevel-003-r3','bevel-004-r2','miter-005-r2','miter-006']:out['self'][a]=check(a,a,True)
for x,y in [('002','003-r3'),('002','004-r2'),('bevel-002','bevel-003-r3'),('bevel-002','bevel-004-r2'),('bevel-003-r3','miter-005-r2'),('bevel-004-r2','miter-006')]:
    a,b=load(x),load(y);r={'sampledInwardCentroids':0,'sharedInteriorWitnesses':0}
    for aa,bb in [(a,b),(b,a)]:
        for t in aa[::137]:
            n=unit(np.cross(t[1]-t[0],t[2]-t[0]));q=t.mean(0)-n*.0001;r['sampledInwardCentroids']+=1
            if inside(q,aa) and inside(q,bb):r['sharedInteriorWitnesses']+=1
    out['containment'][x+'/'+y]=r
print(json.dumps(out,indent=2))
