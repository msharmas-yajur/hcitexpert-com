# SPDX-License-Identifier: CERN-OHL-S-2.0
import numpy as np,sys,glob,os,json
D='asimov-1/sim-model/asimov_1_25dof/meshes/'
def load(f):
    b=open(f,'rb').read(); n=int.from_bytes(b[80:84],'little'); assert len(b)==84+50*n,(f,len(b),n)
    a=np.frombuffer(b,dtype=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]),offset=84,count=n); return a['v'].astype(np.float64)
def comps(v):
    q=np.round(v.reshape(-1,3)*1e6).astype(np.int64)  # micron weld
    u,inv=np.unique(q,axis=0,return_inverse=True); f=inv.reshape(-1,3)
    # label propagation with pointer jumping
    p=np.arange(len(u)); e=np.concatenate([f[:,[0,1]],f[:,[1,2]]])
    while True:
        a=p[e[:,0]];b=p[e[:,1]];m=np.minimum(a,b);c=p.copy();np.minimum.at(c,a,m);np.minimum.at(c,b,m)
        while True:
            d=c[c]
            if (d==c).all(): break
            c=d
        if (c==p).all(): break
        p=c
    return u*1e-6,f,p[f[:,0]]
if __name__=='__main__':
    os.makedirs('c',exist_ok=True); tot=0
    for fn in (sys.argv[1:] or sorted(glob.glob(D+'*.STL'))):
        k=os.path.basename(fn)[:-4]; v=load(fn); u,f,l=comps(v); ids,cnt=np.unique(l,return_counts=True); L=[]
        for i,c in zip(ids,cnt):
            t=u[f[l==i]]; lo=t.min((0,1));hi=t.max((0,1)); vol=np.einsum('ij,ij->i',t[:,0],np.cross(t[:,1],t[:,2])).sum()/6
            L.append((c,vol*1e6,lo*1e3,hi*1e3))
        L.sort(key=lambda x:-abs(x[1])); np.savez('c/'+k+'.npz',u=u,f=f,l=l)
        print(f'== {k} tris {len(v)} comps {len(L)}')
        if not k.startswith('right'):
            for c,vol,lo,hi in L[:16]: print('   %6d tris  vol %7.2f cc  size %s  at %s'%(c,vol,np.round(hi-lo,1).tolist(),np.round((hi+lo)/2,1).tolist()))
