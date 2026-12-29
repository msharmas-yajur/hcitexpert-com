# SPDX-License-Identifier: CERN-OHL-S-2.0
import subprocess,re,json,math
def tok(s): return re.findall(r'"(?:[^"\\]|\\.)*"|\(|\)|[^\s()]+',s)
def parse(s):
    st=[[]]
    for t in tok(s):
        if t=='(': st.append([])
        elif t==')': x=st.pop(); st[-1].append(x)
        else: st[-1].append(t.strip('"'))
    return st[0][0]
def kids(n,k): return [c for c in n if isinstance(c,list) and c and c[0]==k]
R={}
for name,p in (('mcb','electrical/rpu/motion_control/board/board.kicad_pcb'),('pdb','electrical/rpu/power_distribution/board/board.kicad_pcb'),('hat','electrical/media/hat/board/board.kicad_pcb')):
    s=subprocess.run(['git','show','HEAD:'+p],capture_output=True,text=True,cwd='asimov-1').stdout; n=parse(s); X=[];Y=[]
    for t in ('gr_line','gr_rect','gr_arc'):
        for g in kids(n,t):
            if any('Edge.Cuts' in l for l in kids(g,'layer')):
                for q in ('start','end','mid'):
                    for a in kids(g,q): X.append(float(a[1]));Y.append(float(a[2]))
    x0,x1,y0,y1=min(X),max(X),min(Y),max(Y); F=[]
    for f in kids(n,'footprint'):
        at=[float(v) for v in kids(f,'at')[0][1:]]; r=math.radians(at[2] if len(at)>2 else 0); P=[]
        for pd in kids(f,'pad'):
            a=[float(v) for v in kids(pd,'at')[0][1:3]]; z=[float(v) for v in kids(pd,'size')[0][1:3]]; h=max(z)/2; P.append((a[0]-h,a[1]-h,a[0]+h,a[1]+h))
        if not P: continue
        bx=[min(p[0] for p in P),min(p[1] for p in P),max(p[2] for p in P),max(p[3] for p in P)]; cx,cy=(bx[0]+bx[2])/2,(bx[1]+bx[3])/2; w,h=bx[2]-bx[0],bx[3]-bx[1]
        X2=at[0]+cx*math.cos(r)+cy*math.sin(r); Y2=at[1]-cx*math.sin(r)+cy*math.cos(r)
        if abs(math.sin(r))>.7: w,h=h,w
        ref=[c[2] for c in kids(f,'property') if c[1]=='Reference']; top='F.Cu' in kids(f,'layer')[0][1]; F.append((w*h,ref[0] if ref else '',f[1].split(':')[-1][:28],top,round(X2-(x0+x1)/2,1),round((y0+y1)/2-Y2,1),round(w,1),round(h,1)))
    F.sort(key=lambda t:-t[0]); print(name,round(x1-x0,1),round(y1-y0,1),len(F)); 
    for t in F[:12]: print('  ',t[1:])
    R[name]=dict(w=round(x1-x0,1),h=round(y1-y0,1),f=[list(t[4:]) for t in F if t[3] and t[0]>3 and t[0]<(x1-x0)*(y1-y0)*.35][:46])
json.dump(R,open('boards.json','w')); print({k:len(v['f']) for k,v in R.items()})
