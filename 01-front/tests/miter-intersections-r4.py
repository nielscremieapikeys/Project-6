"""Diagnostic only: actual Float32 triangle buffers, strict/coplanar/self and sampled containment."""
import sys,json
from pathlib import Path
import numpy as np
from scipy.spatial import cKDTree
from numba import njit
root=Path(sys.argv[1]); EPS=1e-7
@njit
def hit(p,d,t):
    e=t[1]-t[0];f=t[2]-t[0];h=np.cross(d,f);det=np.dot(e,h)
    if abs(det)<1e-14:return -1.,-1.,-1.
    s=p-t[0];u=np.dot(s,h)/det;q=np.cross(s,e);return u,np.dot(d,q)/det,np.dot(f,q)/det
@njit
def strict(a,b):
    for i in range(3):
        u,v,t=hit(a[i],a[(i+1)%3]-a[i],b)
        if u>1e-6 and v>1e-6 and u+v<1-1e-6 and t>1e-6 and t<1-1e-6:return True
    return False
@njit
def coplanar(a,b):
    n=np.cross(a[1]-a[0],a[2]-a[0]);n=n/np.linalg.norm(n);m=np.cross(b[1]-b[0],b[2]-b[0]);m=m/np.linalg.norm(m)
    if np.linalg.norm(np.cross(n,m))>1e-5:return False
    for p in b:
        if abs(np.dot(p-a[0],n))>EPS:return False
    for t in (a,b):
        for i in range(3):
            d=np.cross(n,t[(i+1)%3]-t[i]);d=d/np.linalg.norm(d);x=a@d;y=b@d
            if min(np.max(x),np.max(y))-max(np.min(x),np.min(y))<=EPS:return False
    return True
@njit
def scan(a,b,pairs):
    out=np.zeros((len(pairs),2),np.uint8)
    for k in range(len(pairs)):
        i,j=pairs[k];x=a[i];y=b[j];out[k,0]=strict(x,y) or strict(y,x);out[k,1]=coplanar(x,y)
    return out
@njit
def parity(p,a,d):
    count=0
    for t in a:
        u,v,q=hit(p,d,t)
        if q>1e-8 and u>=-1e-8 and v>=-1e-8 and u+v<=1+1e-8:
            if min(u,v,1-u-v)<1e-8:return -1
            count+=1
    return count%2
@njit
def inside(p,a):
    return parity(p,a,np.array([.317,.719,.617]))==1 and parity(p,a,np.array([-.589,.269,.761]))==1

def load(n):return np.fromfile(root/(n+'.bin'),dtype='<f4').reshape(-1,3,7)[:,:,:3].astype(np.float64).copy()
def pairs(a,b,self=False):
    ac=a.mean(1);bc=b.mean(1);ar=np.linalg.norm(a-ac[:,None],axis=2).max(1);br=np.linalg.norm(b-bc[:,None],axis=2).max(1);lo=a.min(1);hi=a.max(1);bl=b.min(1);bh=b.max(1);tree=cKDTree(bc);out=[]
    for i,js in enumerate(tree.query_ball_point(ac,ar+br.max()+EPS)):
        j=np.asarray(js,dtype=np.int64);j=j[(bl[j]<=hi[i]+EPS).all(1)&(bh[j]>=lo[i]-EPS).all(1)];j=j[j>i] if self else j
        if len(j):out.append(np.column_stack((np.full(len(j),i),j)))
    return np.concatenate(out) if out else np.empty((0,2),np.int64)
def role(n,i):
    n=n.replace('miter-','');N,M={'003-r3':(98,24),'004-r2':(98,24),'005-r2':(98,36),'006':(98,36),'002':(48,40)}[n];k=4*N*M
    if i<k:return 'outer' if i%4<2 else 'inner'
    if i<k+4*N:return 'wall-v0' if (i-k)%4<2 else 'wall-v1'
    return 'wall-u0' if (i-k-4*N)%4<2 else 'wall-u1'
def check(x,y,self=False):
    a,b=load(x),load(y);ij=pairs(a,b,self);flags=scan(a,b,ij);r={'aabbPairs':len(ij),'strict':int(flags[:,0].sum()),'coplanarPositiveArea':int(flags[:,1].sum()),'strictRoles':{},'coplanarRoles':{}}
    for c,name in enumerate(['strictRoles','coplanarRoles']):
        for i,j in ij[flags[:,c]>0]:
            k=role(x,i)+'/'+role(y,j);r[name][k]=r[name].get(k,0)+1
    return r
out={'method':'AABB candidates, strict edge/triangle and tolerance-based coplanar positive area; no robust exact predicates','epsilonM':EPS,'pairs':{},'self':{},'containment':{}}
for a,b in [('003-r3','005-r2'),('004-r2','006'),('003-r3','miter-005-r2'),('004-r2','miter-006'),('002','003-r3'),('002','004-r2'),('002','miter-005-r2'),('002','miter-006')]:
    out['pairs'][a+'/'+b]=check(a,b)
for a in ['003-r3','004-r2','005-r2','006','miter-005-r2','miter-006']:
    out['self'][a]=check(a,a,True)
for x,y,s in [('003-r3','005-r2',-1),('004-r2','006',1),('003-r3','miter-005-r2',-1),('004-r2','miter-006',1)]:
    a,b=load(x),load(y);p=np.array([s*.9857498947251844,.7393028824648692,-1.605040995425237]);r={'oldWitnessInsideBoth':bool(inside(p,a) and inside(p,b)),'sampledInwardCentroids':0,'sharedInteriorWitnesses':0}
    for aa,bb in [(a,b),(b,a)]:
        for t in aa[::137]:
            n=np.cross(t[1]-t[0],t[2]-t[0]);n=n/np.linalg.norm(n);q=t.mean(0)-n*.0001;r['sampledInwardCentroids']+=1
            if inside(q,aa) and inside(q,bb):r['sharedInteriorWitnesses']+=1
    out['containment'][x+'/'+y]=r
print(json.dumps(out,indent=2))
