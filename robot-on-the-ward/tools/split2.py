# SPDX-License-Identifier: CERN-OHL-S-2.0
import numpy as np,sys,os
from split import load,D
def comps(v):
    q=np.round(v.reshape(-1,3)*1e6).astype(np.int64); u,inv=np.unique(q,axis=0,return_inverse=True); f=inv.reshape(-1,3)
    ok=(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2]); f=f[ok]; n=len(f)
    e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); e.sort(1); t=np.tile(np.arange(n),3); k=e[:,0]*len(u)+e[:,1]; o=np.argsort(k,kind='stable'); k=k[o];t=t[o]
    st=np.flatnonzero(np.r_[True,k[1:]!=k[:-1]]); c=np.diff(np.r_[st,len(k)]); s=st[c==2]; A=t[s];B=t[s+1]
    p=np.arange(n)
    while True:
        a=p[A];b=p[B];m=np.minimum(a,b);q2=p.copy();np.minimum.at(q2,a,m);np.minimum.at(q2,b,m)
        while True:
            d=q2[q2]
            if (d==q2).all(): break
            q2=d
        if (q2==p).all(): break
        p=q2
    return u*1e-6,f,p,(c>2).sum(),(c==1).sum()
if __name__=='__main__':
    for fn in sys.argv[1:]:
        k=os.path.basename(fn)[:-4]; u,f,l,nm,op=comps(load(fn)); ids,cnt=np.unique(l,return_counts=True); L=[]
        for i,c in zip(ids,cnt):
            t=u[f[l==i]]; lo=t.min((0,1));hi=t.max((0,1)); vol=np.einsum('ij,ij->i',t[:,0],np.cross(t[:,1],t[:,2])).sum()/6; ar=np.linalg.norm(np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]),axis=1).sum()/2
            L.append((c,vol*1e6,ar*1e4,lo*1e3,hi*1e3,i))
        L.sort(key=lambda x:-x[2]); np.savez('c/'+k+'.npz',u=u,f=f,l=l)
        print(f'== {k} tris {len(f)} comps {len(L)} nonmanifold {nm} open {op}')
        if not k.startswith('right'):
            for c,vol,ar,lo,hi,i in L[:26]:
                if (hi-lo).max()<9: continue
                print('   #%d %6d tris vol %7.2f area %6.0f size %s at %s'%(i,c,vol,ar,np.round(hi-lo,1).tolist(),np.round((hi+lo)/2,1).tolist()))
