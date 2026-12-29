# SPDX-License-Identifier: CERN-OHL-S-2.0
import numpy as np,glob,os,json,sys
from collections import defaultdict
out={}
def cc(n,A,B):
    p=np.arange(n)
    while True:
        a=p[A];b=p[B];m=np.minimum(a,b);c=p.copy();np.minimum.at(c,a,m);np.minimum.at(c,b,m)
        while True:
            d=c[c]
            if (d==c).all():break
            c=d
        if (c==p).all():return p
        p=c
for fn in sys.argv[1:]:
    k=os.path.basename(fn)[:-4]; d=np.load(fn); u,F,l=d['u'],d['f'],d['l']; ids,cnt=np.unique(l,return_counts=True)
    for i,c in zip(ids,cnt):
        if c<200: continue
        f=F[l==i]; P=u[f]; n=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); a=np.linalg.norm(n,axis=1); ok=a>1e-14; f=f[ok];P=P[ok];n=n[ok]/a[ok,None];a=a[ok]/2; N=len(f)
        e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);e.sort(1);t=np.tile(np.arange(N),3);key=e[:,0]*len(u)+e[:,1];o=np.argsort(key,kind='stable');key=key[o];t=t[o];st=np.flatnonzero(np.r_[True,key[1:]!=key[:-1]]);cn=np.diff(np.r_[st,len(key)]);s=st[cn==2];A=t[s];B=t[s+1];g=(n[A]*n[B]).sum(1)>.64
        p=cc(N,A[g],B[g]); q,ct=np.unique(p,return_counts=True); mid=(u[f.reshape(-1)].min(0)+u[f.reshape(-1)].max(0))/2; L=[]
        for j,c2 in zip(q,ct):
            if c2<8 or c2>900: continue
            w=p==j; nn=n[w]; aa=a[w]; pts=u[f[w].reshape(-1)]; ext=pts.max(0)-pts.min(0)
            if ext.max()>.045: continue
            U,S,V=np.linalg.svd((nn*aa[:,None]**.5),full_matrices=False)
            if S[2]>.06*S[0] or S[1]<.6*S[0]: continue
            ax=V[2]; b1=V[0];b2=V[1]; x=pts@b1;y=pts@b2; M=np.c_[x,y,np.ones(len(x))]; sol=np.linalg.lstsq(M,x*x+y*y,rcond=None)[0]; cx,cy=sol[0]/2,sol[1]/2; r=np.sqrt(max(0,sol[2]+cx*cx+cy*cy)); rr=np.hypot(x-cx,y-cy)
            if not(.0009<r<.0036) or rr.std()>.12*r: continue
            ce=P[w].mean(1); rad=np.c_[ce@b1-cx,ce@b2-cy]; nr=np.c_[nn@b1,nn@b2]
            if (rad*nr).sum()>0: continue # a pin, not a hole
            z=pts@ax; lo,hi=z.min(),z.max(); o3=b1*cx+b2*cy; e1=o3+ax*lo;e2=o3+ax*hi
            L.append((r,hi-lo,e1,e2,ax))
        if not L: continue
        # one screw per axis line, keep the widest mouth; head end is the one farther from the middle of the part's link axis
        keep=[]
        for h in sorted(L,key=lambda h:-h[0]):
            m=(h[2]+h[3])/2
            if any(np.linalg.norm(np.cross(m-(g2[2]+g2[3])/2,h[4]))<.0025 and abs(h[4]@g2[4])>.97 for g2 in keep): continue
            keep.append(h)
        out[f'{k}/{i}']=[dict(r=round(h[0]*1e3,2),l=round(h[1]*1e3,1),a=(h[2]*1e3).round(1).tolist(),b=(h[3]*1e3).round(1).tolist()) for h in keep]
json.dump(out,open('holes_%s.json'%os.getpid(),'w'))
