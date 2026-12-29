# SPDX-License-Identifier: CERN-OHL-S-2.0
import json,xml.etree.ElementTree as E,shutil,math
W='work/'; M=json.load(open(W+'m.json')); H=json.load(open(W+'holes.json')); R={(p['link'],p['id']):p for p in json.load(open(W+'raw.json'))}
r=E.parse('asimov-1/sim-model/asimov_1_25dof/urdf/asimov_1_25dof.urdf').getroot()
joints=[]
sh=lambda s:s.replace('left_','').replace('_link','')
for j in r.findall('joint'):
    c=j.find('child').get('link')
    if c.startswith('right'): continue
    f=lambda s:[round(float(x),6) for x in s.split()]
    joints.append(dict(link=sh(c),parent=sh(j.find('parent').get('link')),at=f(j.find('origin').get('xyz')),rpy=f(j.find('origin').get('rpy')),axis=[round(x) for x in f(j.find('axis').get('xyz'))],side=1 if c.startswith('left') else 0))
parts=[]
for p in M:
    k=f"{p['link']}/{p['id']}"; q=R[(p['link'],p['id'])]; h=[] if p['id']==110518 else [x['a']+x['b'] for x in H.get(k,[]) if x['r']>1.4 and x['l']>1.9][:14]
    d=dict(n=sh(p['link'])+'/'+str(p['id']),v=p['v'],i=p['i'],c=p['c'],s=p['s'],d=[round(b-a,1) for a,b in zip(q['lo'],q['hi'])],o=p['o'])
    if h: d['h']=h
    parts.append(d)
N=json.load(open(W+'notice.json')) if False else None
out=dict(notice=["Asimov 1, by Menlo Research. Source: https://github.com/asimovinc/asimov-1 (commit 844a6e625fb89bb0abe45617a141c32793efdbc1).",
"Licensed under CERN-OHL-S-2.0. Licence text: HARDWARE-LICENSE.txt next to this file. Provided as is, without warranty.",
"Modified by HCITExpert on 29 December 2026: the 16 simulation meshes of the body and the left limbs were split into 109 separate parts, simplified to within 0.6 mm and stored as compact numbers; screw positions were measured from the holes; the right limbs are drawn as mirror images of the left; board outlines and connector positions were read from the KiCad files.",
"Source Location of this modified version: https://github.com/msharmas-yajur/hcitexpert-com/tree/main/robot-on-the-ward"],
joints=joints,boards=json.load(open(W+'boards.json')),parts=parts)
s=json.dumps(out,separators=(',',':')); D='hcitexpert-com/'
open(D+'assets/robot-on-the-ward/asimov-1.json','w').write(s); shutil.copy(W+'m.bin',D+'assets/robot-on-the-ward/asimov-1.bin'); shutil.copy('asimov-1/HARDWARE-LICENSE.txt',D+'assets/robot-on-the-ward/HARDWARE-LICENSE.txt'); shutil.copy('asimov-1/HARDWARE-LICENSE.txt',D+'robot-on-the-ward/LICENSE.txt')
print(len(s),len(parts),sum(len(p.get('h',[])) for p in parts)); print([(j['link'],j['at']) for j in joints])
