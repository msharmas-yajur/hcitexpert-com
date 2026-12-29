# SPDX-License-Identifier: CERN-OHL-S-2.0
import numpy as np,json,glob,os
out=[];buf=[];off=0
for fn in sorted(glob.glob('c/*.npz')):
    k=os.path.basename(fn)[:-4]; d=np.load(fn); u,f,l=d['u'],d['f'],d['l']; ids,cnt=np.unique(l,return_counts=True); n=0
    for i,c in zip(ids,cnt):
        t=f[l==i]; p=u[t]; lo=p.min((0,1));hi=p.max((0,1)); s=hi-lo; ar=np.linalg.norm(np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]),axis=1).sum()/2*1e4
        if c<60 or s.max()<.0045 or ar<.25: continue
        vi,inv=np.unique(t,return_inverse=True); a=u[vi].astype('<f4').tobytes(); b=inv.reshape(-1).astype('<u4').tobytes()
        out.append(dict(link=k,id=int(i),v=len(vi),t=int(c),area=round(float(ar),1),lo=(lo*1e3).round(1).tolist(),hi=(hi*1e3).round(1).tolist(),o=off)); buf+= [a,b]; off+=len(a)+len(b); n+=1
    print(k,n)
open('raw.bin','wb').write(b''.join(buf)); json.dump(out,open('raw.json','w')); print(len(out),off/1e6)
